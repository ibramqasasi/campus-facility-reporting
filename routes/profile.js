const express = require('express')
const router = express.Router()
const ProfileController = require('../controllers/profile')

router.get('/', ProfileController.index)
router.get('/show/:id', ProfileController.show)
router.patch('/update/:id', ProfileController.update)
router.delete('/delete/:id', ProfileController.delete)

module.exports = router