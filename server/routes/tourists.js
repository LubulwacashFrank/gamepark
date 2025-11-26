const express = require('express');
const router = express.Router();
const Tourist = require('../models/Tourist');

// GET all tourists
router.get('/', async (req, res) => {
    try {
        const tourists = await Tourist.find().sort({ created_at: -1 });
        res.json(tourists);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET single tourist
router.get('/:id', async (req, res) => {
    try {
        const tourist = await Tourist.findById(req.params.id);
        if (!tourist) return res.status(404).json({ error: 'Tourist not found' });
        res.json(tourist);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// CREATE tourist
router.post('/', async (req, res) => {
    try {
        const tourist = new Tourist(req.body);
        await tourist.save();
        res.status(201).json(tourist);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// UPDATE tourist
router.put('/:id', async (req, res) => {
    try {
        const tourist = await Tourist.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!tourist) return res.status(404).json({ error: 'Tourist not found' });
        res.json(tourist);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE tourist
router.delete('/:id', async (req, res) => {
    try {
        const tourist = await Tourist.findByIdAndDelete(req.params.id);
        if (!tourist) return res.status(404).json({ error: 'Tourist not found' });
        res.json({ message: 'Tourist deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
