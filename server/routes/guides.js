const express = require('express');
const router = express.Router();
const Guide = require('../models/Guide');

// GET all guides (with optional park filter)
router.get('/', async (req, res) => {
    try {
        const filter = req.query.park_id ? { park_id: req.query.park_id } : {};
        const guides = await Guide.find(filter).populate('park_id', 'name location');
        res.json(guides);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET single guide
router.get('/:id', async (req, res) => {
    try {
        const guide = await Guide.findById(req.params.id).populate('park_id', 'name location');
        if (!guide) return res.status(404).json({ error: 'Guide not found' });
        res.json(guide);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// CREATE guide
router.post('/', async (req, res) => {
    try {
        const guide = new Guide(req.body);
        await guide.save();
        res.status(201).json(guide);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// UPDATE guide
router.put('/:id', async (req, res) => {
    try {
        const guide = await Guide.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!guide) return res.status(404).json({ error: 'Guide not found' });
        res.json(guide);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE guide
router.delete('/:id', async (req, res) => {
    try {
        const guide = await Guide.findByIdAndDelete(req.params.id);
        if (!guide) return res.status(404).json({ error: 'Guide not found' });
        res.json({ message: 'Guide deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
