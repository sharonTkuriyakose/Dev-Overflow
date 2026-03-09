const DiscussionPost = require('../models/DiscussionPost');

const getPosts = async (req, res) => {
    const posts = await DiscussionPost.find({}).populate('author', 'username');
    res.json(posts);
};

const createPost = async (req, res) => {
    const { title, body } = req.body;
    const post = new DiscussionPost({ title, body, author: req.user._id });
    const createdPost = await post.save();
    res.status(201).json(createdPost);
};

module.exports = { getPosts, createPost };