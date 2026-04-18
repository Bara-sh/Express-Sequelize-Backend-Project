const express = require('express');
const router = express.Router();
const { Post } = require('../models');

// Create Post
router.post('/', async (req, res) => {
    const post = await Post.create(req.body);
    res.json(post);
});

// Get All Posts
router.get('/', async (req, res) => {
    const posts = await Post.findAll();
    res.json(posts);
});

// Get One Post
router.get('/:id', async (req, res) => {
    const post = await Post.findByPk(req.params.id);
    res.json(post);
});

// Update Post
router.put('/:id', async (req, res) => {
    await Post.update(req.body, { where: { id: req.params.id } });
    res.json({ message: 'updated' });
});

// Delete Post
router.delete('/:id', async (req, res) => {
    await Post.destroy({ where: { id: req.params.id } });
    res.json({ message: 'deleted' });
});

module.exports = router;