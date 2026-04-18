const express = require('express');
const router = express.Router();
const { User, Post } = require('../models');

// Create User
router.post('/', async (req, res) => {
    const user = await User.create(req.body);
    res.json(user);
});

// Get All Users (مع Posts)
router.get('/', async (req, res) => {
    const users = await User.findAll({
        include: Post
    });
    res.json(users);
});

// Get One User (مع Posts)
router.get('/:id', async (req, res) => {
    const user = await User.findByPk(req.params.id, {
        include: Post
    });
    res.json(user);
});

// Update User
router.put('/:id', async (req, res) => {
    await User.update(req.body, { where: { id: req.params.id } });
    res.json({ message: 'updated' });
});

// Delete User
router.delete('/:id', async (req, res) => {
    await User.destroy({ where: { id: req.params.id } });
    res.json({ message: 'deleted' });
});

module.exports = router;