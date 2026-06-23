const { Router } = require('express');
const auth = require('../middleware/auth');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');

const router = Router();

// Get Wallet
router.get('/', auth, async (req, res) => {
  try {
    const wallet = await Wallet.findOne({ userId: req.userId });
    if (!wallet) {
      return res.status(404).json({ error: 'Wallet not found' });
    }
    res.json(wallet);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching wallet' });
  }
});

// Fund Wallet
router.post('/fund', auth, async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount is required' });
    }

    const wallet = await Wallet.findOne({ userId: req.userId });
    if (!wallet) {
      return res.status(404).json({ error: 'Wallet not found' });
    }

    wallet.balance += amount;
    await wallet.save();

    const transaction = new Transaction({
      walletId: wallet._id,
      amount,
      type: 'deposit',
      description: 'Added funds to Virtual Card',
    });
    await transaction.save();

    res.json({ wallet, transaction });
  } catch (error) {
    res.status(500).json({ error: 'Server error funding wallet' });
  }
});

// Get Transactions
router.get('/transactions', auth, async (req, res) => {
  try {
    const wallet = await Wallet.findOne({ userId: req.userId });
    if (!wallet) {
      return res.status(404).json({ error: 'Wallet not found' });
    }

    const transactions = await Transaction.find({ walletId: wallet._id }).sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching transactions' });
  }
});

module.exports = router;
