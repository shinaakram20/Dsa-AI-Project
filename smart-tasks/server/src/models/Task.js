import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true, 
            maxlength: 200
        },
        description: {
            type: String,
            trim: true,
            default: ''
        },
        status: {
            type: String,
            enum: ['todo', 'in-progress', 'done'],
            default: 'todo'
        },
        dueDate: {
            type: Date
        }
    },
    {
        timestamps: true
    }
)

export default mongoose.model('Task', taskSchema);
