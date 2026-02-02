
const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');

router.get('/', async (req, res) => {
  const { category, availability } = req.query;
  let filter = {};
  if (category) filter.category = category;
  if (availability) filter.isAvailable = availability === 'true';
  const items = await MenuItem.find(filter);
  res.json(items);
});

router.get('/search', async (req, res) => {
  const q = req.query.q || '';
  const items = await MenuItem.find({ $text: { $search: q } });
  res.json(items);
});

router.get('/:id', async (req, res) => {
  const item = await MenuItem.findById(req.params.id);
  res.json(item);
});

router.post('/', async (req, res) => {
  const item = await MenuItem.create(req.body);
  res.status(201).json(item);
});

router.put('/:id', async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});

router.delete('/:id', async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

router.patch('/:id/availability', async (req, res) => {
  const item = await MenuItem.findById(req.params.id);
  item.isAvailable = !item.isAvailable;
  await item.save();
  res.json(item);
});

module.exports = router;
