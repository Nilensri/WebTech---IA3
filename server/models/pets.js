import mongoose from 'mongoose';
import commentSchema from './comments.js';

// petSchema

const petSchema = new mongoose.Schema({
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    name: {
        type: String,
        required: true
    },
    petType: {
        type: String,
        required: true,
        enum: ['dog', 'cat']
    },
    status: {
        type: String,
        required: true,
        enum: ['Alive', 'Deceased', 'Missing', 'Other'],
        default: 'Alive'
    },
    dob: {
        type: Date,
        required: true
    },
    doctorComments: [commentSchema],
    publicComments: [commentSchema]
});

const Pet = mongoose.model('Pet', petSchema);
export default Pet;
