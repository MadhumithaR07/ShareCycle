const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const User = require("./models/User");
const Item = require("./models/Item");
const Request = require("./models/Request");

dotenv.config();

const app = express();

const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`ShareCycle Backend running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed");
    console.log(error.message);
  });

app.get("/", (req, res) => {
  res.send("ShareCycle Backend is Running!");
});

app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const newUser = new User({
      name,
      email,
      password
    });

    await newUser.save();

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Registration failed"
    });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Login failed"
    });
  }
});

app.post("/api/items", async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      condition,
      location,
      image,
      donor
    } = req.body;

    if (
      !title ||
      !description ||
      !category ||
      !condition ||
      !location ||
      !donor
    ) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const user = await User.findById(donor);

    if (!user) {
      return res.status(404).json({
        message: "Donor not found"
      });
    }

    const newItem = new Item({
      title,
      description,
      category,
      condition,
      location,
      image: image || "",
      donor
    });

    await newItem.save();

    res.status(201).json({
      message: "Item added successfully",
      item: newItem
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to add item"
    });
  }
});

app.get("/api/items", async (req, res) => {
  try {
    const items = await Item.find()
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(items);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch items"
    });
  }
});

app.post("/api/requests", async (req, res) => {
  try {
    const { item, requester } = req.body;

    if (!item || !requester) {
      return res.status(400).json({
        message: "Item and requester are required"
      });
    }

    const selectedItem = await Item.findById(item);

    if (!selectedItem) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    if (selectedItem.status !== "Available") {
      return res.status(400).json({
        message: "This item is not available"
      });
    }

    if (selectedItem.donor.toString() === requester) {
      return res.status(400).json({
        message: "You cannot request your own item"
      });
    }

    const existingRequest = await Request.findOne({
      item,
      requester,
      status: {
        $in: ["Pending", "Approved"]
      }
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "You already requested this item"
      });
    }

    const newRequest = new Request({
      item,
      requester,
      donor: selectedItem.donor
    });

    await newRequest.save();

    selectedItem.status = "Requested";
    await selectedItem.save();

    res.status(201).json({
      message: "Item request submitted successfully",
      request: newRequest
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to submit request"
    });
  }
});

app.get("/api/requests/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const requests = await Request.find({
      requester: userId
    })
      .populate("item")
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(requests);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch requests"
    });
  }
});

app.get("/api/requests/donor/:donorId", async (req, res) => {
  try {
    const { donorId } = req.params;

    const requests = await Request.find({
      donor: donorId
    })
      .populate("item")
      .populate("requester", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(requests);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch incoming requests"
    });
  }
});

app.put("/api/requests/:requestId/approve", async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await Request.findById(requestId);

    if (!request) {
      return res.status(404).json({
        message: "Request not found"
      });
    }

    if (request.status !== "Pending") {
      return res.status(400).json({
        message: "This request has already been processed"
      });
    }

    request.status = "Approved";
    await request.save();

    const item = await Item.findById(request.item);

    if (item) {
      item.status = "Requested";
      await item.save();
    }

    res.status(200).json({
      message: "Request approved successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to approve request"
    });
  }
});

app.put("/api/requests/:requestId/reject", async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await Request.findById(requestId);

    if (!request) {
      return res.status(404).json({
        message: "Request not found"
      });
    }

    if (request.status !== "Pending") {
      return res.status(400).json({
        message: "This request has already been processed"
      });
    }

    request.status = "Rejected";
    await request.save();

    const item = await Item.findById(request.item);

    if (item) {
      item.status = "Available";
      await item.save();
    }

    res.status(200).json({
      message: "Request rejected successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to reject request"
    });
  }
});

app.put("/api/requests/:requestId/donate", async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await Request.findById(requestId);

    if (!request) {
      return res.status(404).json({
        message: "Request not found"
      });
    }

    if (request.status !== "Approved") {
      return res.status(400).json({
        message: "Only approved requests can be marked as donated"
      });
    }

    request.status = "Donated";
    await request.save();

    const item = await Item.findById(request.item);

    if (item) {
      item.status = "Donated";
      await item.save();
    }

    res.status(200).json({
      message: "Item marked as donated successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to mark item as donated"
    });
  }
});

app.put("/api/requests/:requestId/receive", async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await Request.findById(requestId);

    if (!request) {
      return res.status(404).json({
        message: "Request not found"
      });
    }

    if (request.status !== "Donated") {
      return res.status(400).json({
        message: "Only donated items can be marked as received"
      });
    }

    request.status = "Received";
    await request.save();

    const item = await Item.findById(request.item);

    if (item) {
      item.status = "Received";
      await item.save();
    }

    res.status(200).json({
      message: "Item marked as received successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to mark item as received"
    });
  }
});

app.get("/api/admin/stats", async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalItems = await Item.countDocuments();

    const totalRequests = await Request.countDocuments();

    const approvedRequests = await Request.countDocuments({
      status: "Approved"
    });

    const donatedItems = await Item.countDocuments({
      status: "Donated"
    });

    const receivedItems = await Item.countDocuments({
      status: "Received"
    });

    res.status(200).json({
      success: true,
      stats: {
        users: totalUsers,
        items: totalItems,
        requests: totalRequests,
        approved: approvedRequests,
        donated: donatedItems,
        received: receivedItems
      }
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to load admin statistics"
    });
  }
});

app.get("/api/impact", async (req, res) => {
  try {
    const completedStatuses = ["Donated", "Received"];

    const booksReused = await Item.countDocuments({
      category: "Books",
      status: { $in: completedStatuses }
    });

    const clothesReused = await Item.countDocuments({
      category: "Clothes",
      status: { $in: completedStatuses }
    });

    const mobilityAids = await Item.countDocuments({
      category: "Mobility Aids",
      status: { $in: completedStatuses }
    });

    const schoolSupplies = await Item.countDocuments({
      category: "School Supplies",
      status: { $in: completedStatuses }
    });

    const householdItems = await Item.countDocuments({
      category: { $in: ["Appliances", "Furniture"] },
      status: { $in: completedStatuses }
    });

    const peopleHelped = await Request.countDocuments({
      status: "Received"
    });

    const totalItemsSaved = await Item.countDocuments({
      status: { $in: completedStatuses }
    });

    res.status(200).json({
      success: true,
      impact: {
        booksReused,
        clothesReused,
        mobilityAids,
        schoolSupplies,
        householdItems,
        peopleHelped,
        totalItemsSaved
      }
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to load impact data"
    });
  }
});