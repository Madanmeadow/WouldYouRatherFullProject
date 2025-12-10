const express = require('express')
const router = express.Router()
const wyrQuestions = require('../models/wyr_questions')

router.get('/wyr', (req, res) => {
  const random = Math.floor(Math.random() * wyrQuestions.length)
  res.json(wyrQuestions[random])
})

module.exports = router
