const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');

// Create a new expense
router.post('/expenses', async (req, res) => {
    try {
        const { title, amount, category, date } = req.body;
        if (!title || !amount || !category ) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        if (amount <= 0) {
            return res.status(400).json({ message: 'Amount must be greater than zero' });
        }
        const expense = new Expense({ title, amount, category, date });
        await expense.save();
        res.status(201).json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all expenses
router.get('/expenses', async (req, res) => {
    try {
        const filter = {};
        if (req.query.category) {
            filter.category = req.query.category;
        }
        const expenses = await Expense.find().sort({ date: -1 });
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get a single expense by ID
router.get('/expenses/:id', async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);
        if (!expense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update an expense by ID
router.put('/expenses/:id', async (req, res) => {
    try {
        const { title, amount, category, date } = req.body;
        const expense = await Expense.findByIdAndUpdate(
            req.params.id,
            { title, amount, category, date },
            { new: true }
        );
        if (!expense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete an expense by ID
router.delete('/expenses/:id', async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);
        if (!expense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.json({ message: 'Expense deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;