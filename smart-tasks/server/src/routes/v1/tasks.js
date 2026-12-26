import { Router } from "express";
import Task from '../models/Task.js';

/**
 * @openapi
 * components:
 *   schemas:
 *     Task:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 665f1c2e8b3a4d0012345678
 *         title:
 *           type: string
 *           example: Learn Express
 *         description:
 *           type: string
 *           example: Build the CRUD routes
 *         status:
 *           type: string
 *           enum: [todo, in-progress, done]
 *         dueDate:
 *           type: string
 *           format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     TaskInput:
 *       type: object
 *       required: [title]
 *       properties:
 *         title:
 *           type: string
 *           example: Learn Express
 *         description:
 *           type: string
 *         status:
 *           type: string
 *           enum: [todo, in-progress, done]
 *         dueDate:
 *           type: string
 *           format: date-time
 *     TaskUpdate:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         status:
 *           type: string
 *           enum: [todo, in-progress, done]
 *         dueDate:
 *           type: string
 *           format: date-time
 *     Error:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 */

const router = Router();

/**
 * @openapi
 * /api/tasks:
 *   get:
 *     summary: List all tasks
 *     tags: [Tasks]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [todo, in-progress, done]
 *         description: Only return tasks with this status
 *     responses:
 *       200:
 *         description: A list of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 */

router.get('/', async (req, res) => {
    const filter = {};
    if(req.query.status){
        filter.status = req.query.status;
    }
    const tasks = await Task.find(filter).sort({createdAt: -1});
    res.json(tasks);
})
router.get('/stats', async (req, res) => {
    const date = new Date();
    const [total, done, overdue] = await Promise.all([
        Task.countDocuments({}),
        Task.countDocuments({status: 'done'}),
        Task.countDocuments({ status: { $ne: 'done' }, dueDate: { $lt: now } }),
    ])
    res.json([total, done, overdue]);
})

/**
 * @openapi
 * /api/tasks:
 *   get:
 *     summary: List all tasks
 *     tags: [Tasks]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [todo, in-progress, done]
 *         description: Only return tasks with this status
 *     responses:
 *       200:
 *         description: A list of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 */

router.get('/:id', async (req, res) => {
    const task = await Task.findById(req.params.id);
    if(!task) {
        return res.status(404).json({ error: "Task not found"})
    }
    res.json(task)
})

/**
 * @openapi
 * /api/tasks:
 *   post:
 *     summary: Create a task
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskInput'
 *     responses:
 *       201:
 *         description: The created task
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       400:
 *         description: Invalid input
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

router.post('/', async (req, res) => {
    const { title, description, status, dueDate } = req.body ?? {};
    const task = await Task.create({ title, description, status, dueDate });
    res.status(201).json(task)
})

/**
 * @openapi
 * /api/tasks/{id}:
 *   patch:
 *     summary: Update part of a task
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskUpdate'
 *     responses:
 *       200:
 *         description: The updated task
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       400:
 *         description: Invalid id or input
 *       404:
 *         description: Task not found
 */

router.patch('/:id', async (req, res) => {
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

/**
 * @openapi
 * /api/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Task deleted
 *       400:
 *         description: Invalid id
 *       404:
 *         description: Task not found
 */

router.delete('/;id', async (req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
    return res.status(404).json({ error: 'Task not found' });
    }
    res.status(204).send();
})

export default router;