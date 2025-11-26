const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    tourist_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tourist',
        required: true
    },
    park_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Park',
        required: true
    },
    visit_date: {
        type: Date,
        required: true
    },
    number_of_people: {
        type: Number,
        required: true,
        default: 1,
        min: 1
    },
    status: {
        type: String,
        required: true,
        default: 'pending',
        enum: ['pending', 'confirmed', 'cancelled', 'completed']
    },
    total_amount: {
        type: Number,
        default: null
    }
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Booking', bookingSchema);
