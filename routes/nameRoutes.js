const express = require('express');
const router = express.Router();
const Name = require('../models/Name');

// ➕ Add name
router.post('/add', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    const newName = new Name({ name });
    await newName.save();

    res.status(201).json(newName);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 📄 Get all names
router.get('/', async (req, res) => {
  try {
    const names = await Name.find().sort({ createdAt: -1 });
    res.json(names);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
