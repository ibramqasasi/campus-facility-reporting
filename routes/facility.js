const express = require('express')
const router = express.Router()

const FacilityController = require('../controllers/facility')

router.get('/', FacilityController.index)
router.get('/show/:id', FacilityController.show)
router.post('/store', FacilityController.store)
router.patch('/update/:id', FacilityController.update)
router.delete('/delete/:id', FacilityController.delete)

module.exports = router