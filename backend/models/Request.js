const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    item: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true
    },

    requester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Approved",
        "Rejected",
        "Donated",
        "Received"
      ],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

const Request = mongoose.model("Request", requestSchema);

module.exports = Request;