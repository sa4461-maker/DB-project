const express = require('express')
const Expense = require('../models/expense')
const auth = require('../middleware/auth')

const router = express.Router()

// Update expense
router.patch('/expenses/:id', auth, async (req, res) => {
  const updates = Object.keys(req.body)
  const allowed = ['title', 'amount', 'category', 'notes', 'isPaid']
  if (!updates.every((u) => allowed.includes(u))) {
    return res.status(400).send({ error: 'Invalid updates!' })
  }
  try {
    const expense = await Expense.findOne({ _id: req.params.id, owner: req.user._id })
    if (!expense) {
      return res.status(404).send()
    }
    updates.forEach((u) => (expense[u] = req.body[u]))
    await expense.save()
    res.send(expense)
  } catch (e) {
    res.status(400).send({ error: e.message })
  }
})

// Delete expense
router.delete('/expenses/:id', auth, async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({ _id: req.params.id, owner: req.user._id })
    if (!expense) {
      return res.status(404).send()
    }
    res.send(expense)
  } catch (e) {
    res.status(400).send({ error: e.message })
  }
})

module.exports = router