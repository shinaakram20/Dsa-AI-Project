import { Router } from "express";
import Task from '../models/Task.js';

const tasksRouter = Router();

tasksRouter.get('/', async (req, res) => {
    const filter = {};
    if(req.query.status){
        filter.status = req.query.status;
    }
    const tasks = await Task.find(filter).sort({createdAt: -1});
    res.json(tasks);
})

tasksRouter.get('/:id', async (req, res) => {
    const task = await Task.findById(req.params.id);
    if(!task) {
        return res.status(404).json({ error: "Task not found"})
    }
    res.json(task)
})

tasksRouter.post('/', async (req, res) => {
    const { title, description, status, dueDate } = req.body ?? {};
    const task = await Task.create({ title, description, status, dueDate });
    res.status(201).json(task)
})

tasksRouter.patch('/:id', async (req, res) => {
    const body = req.body ?? {};
    const allowed = ['title', 'description', 'status', 'dueDate'];
    const updates = {};
    for(const key of allowed){
        if(body[key] !== undefined){
            updates[key] = body[key]
        }
    }
    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
        returnDocument: 'after',
        runValidators: true
    });

    if(!task) {
        res.status(404).json({error: "Task not found"})
    }
    res.json(task);
})

tasksRouter.delete('/;id', async (req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
    return res.status(404).json({ error: 'Task not found' });
    }
    res.status(204).send();
})

export default tasksRouter;