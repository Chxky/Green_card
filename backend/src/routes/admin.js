const { Router } = require('express');
const adminAuth = require('../middleware/adminAuth');
const User = require('../models/User');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');

const router = Router();

// Get global stats
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const wallets = await Wallet.find();
    const totalFunds = wallets.reduce((acc, curr) => acc + curr.balance, 0);
    const totalTransactions = await Transaction.countDocuments();

    res.json({
      totalUsers,
      totalFunds,
      totalTransactions
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching stats' });
  }
});

// Get all users with wallets
router.get('/users', adminAuth, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    const wallets = await Wallet.find();

    const usersWithWallets = users.map(user => {
      const wallet = wallets.find(w => w.userId.toString() === user._id.toString());
      return {
        ...user.toObject(),
        wallet: wallet ? { balance: wallet.balance, cardNumber: wallet.cardNumber } : null
      };
    });

    res.json(usersWithWallets);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching users' });
  }
});

// Get global recent transactions
router.get('/transactions', adminAuth, async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate({ path: 'walletId', populate: { path: 'userId', select: 'name email' } })
      .sort({ date: -1 })
      .limit(50);
      
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching transactions' });
  }
});

module.exports = router;
