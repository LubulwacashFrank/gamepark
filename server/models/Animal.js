const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
    species: {
        type: String,
        required: true
    },
    count: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    park_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Park',
        required: true
    },
    description: {
        type: String,
        default: null
    },
    image_url: {
        type: String,
        default: null
    }
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Animal', animalSchema);
