const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: 'student'
    },
    college: {
        type: String,
        required: function() { return this.role === 'student'; }
    },
    phno: {
        type: String,
        required: false
    },
    regdno: {
        type: String,
        required: function() { return this.role === 'student'; }
    },
    interests: [{
        type: String
    }],
    friends: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
