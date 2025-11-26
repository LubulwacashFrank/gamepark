const mongoose = require('mongoose');

const parkSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    entry_fee: {
        type: Number,
        required: true,
        default: 0
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: null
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

module.exports = mongoose.model('Park', parkSchema);
