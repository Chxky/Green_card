const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    balance: {
      type: Number,
      default: 0,
    },
    cardNumber: {
      type: String,
      required: true,
      unique: true,
    },
    cvv: {
      type: String,
      required: true,
    },
    expiry: {
      type: String, // MM/YY format
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Wallet', walletSchema);
