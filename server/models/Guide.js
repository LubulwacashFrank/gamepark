const mongoose = require('mongoose');

const guideSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    experience: {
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
    specialization: {
        type: String,
        default: null
    },
    contact: {
        type: String,
        default: null
    }
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Guide', guideSchema);
