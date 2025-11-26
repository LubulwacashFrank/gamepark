const express = require('express');
const router = express.Router();
const Park = require('../models/Park');

// GET all parks
router.get('/', async (req, res) => {
    try {
        const parks = await Park.find().sort({ rating: -1 });
        res.json(parks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET single park
router.get('/:id', async (req, res) => {
    try {
        const park = await Park.findById(req.params.id);
        if (!park) return res.status(404).json({ error: 'Park not found' });
        res.json(park);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// CREATE park
router.post('/', async (req, res) => {
    try {
        const park = new Park(req.body);
        await park.save();
        res.status(201).json(park);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// UPDATE park
router.put('/:id', async (req, res) => {
    try {
        const park = await Park.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!park) return res.status(404).json({ error: 'Park not found' });
        res.json(park);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE park
router.delete('/:id', async (req, res) => {
    try {
        const park = await Park.findByIdAndDelete(req.params.id);
        if (!park) return res.status(404).json({ error: 'Park not found' });
        res.json({ message: 'Park deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
