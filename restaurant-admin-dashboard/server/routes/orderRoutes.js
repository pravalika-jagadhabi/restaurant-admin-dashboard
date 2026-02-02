
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.get('/', async (req, res) => {
  const { status, page = 1, limit = 5 } = req.query;
  let filter = {};
  if (status) filter.status = status;
  const orders = await Order.find(filter)
    .skip((page - 1) * limit)
    .limit(Number(limit));
  res.json(orders);
});

router.get('/:id', async (req, res) => {
  const order = await Order.findById(req.params.id).populate('items.menuItem');
  res.json(order);
});

router.post('/', async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
});

router.patch('/:id/status', async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(order);
});

module.exports = router;
