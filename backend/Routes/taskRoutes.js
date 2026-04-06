const router = require('express').Router();
const Task = require('../models/task');

// CREATE
router.post('/', async (req, res) => {
    const task = new Task(req.body);
    await task.save();
    res.json(task);
});

// READ
router.get('/', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// UPDATE
router.put('/:id', async (req, res) => {
    const updated = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updated);
});

// DELETE
router.delete('/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
});

module.exports = router;