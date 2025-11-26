const express = require('express');
const router = express.Router();
const Animal = require('../models/Animal');

// GET all animals (with optional park filter)
router.get('/', async (req, res) => {
    try {
        const filter = req.query.park_id ? { park_id: req.query.park_id } : {};
        const animals = await Animal.find(filter).populate('park_id', 'name location');
        res.json(animals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET single animal
router.get('/:id', async (req, res) => {
    try {
        const animal = await Animal.findById(req.params.id).populate('park_id', 'name location');
        if (!animal) return res.status(404).json({ error: 'Animal not found' });
        res.json(animal);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// CREATE animal
router.post('/', async (req, res) => {
    try {
        const animal = new Animal(req.body);
        await animal.save();
        res.status(201).json(animal);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// UPDATE animal
router.put('/:id', async (req, res) => {
    try {
        const animal = await Animal.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!animal) return res.status(404).json({ error: 'Animal not found' });
        res.json(animal);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE animal
router.delete('/:id', async (req, res) => {
    try {
        const animal = await Animal.findByIdAndDelete(req.params.id);
        if (!animal) return res.status(404).json({ error: 'Animal not found' });
        res.json({ message: 'Animal deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
