const express = require('express');
const router = express.Router();
const ReportController = require('../controllers/report');
const authenticate = require('../middlewares/authenticate');

router.get('/', ReportController.index);
router.get('/show/:id', authenticate, ReportController.show);
router.post('/store', authenticate, ReportController.store);
router.patch('/status/:id', authenticate, ReportController.updateStatus);
router.patch('/:id/status', authenticate, ReportController.updateStatus);
router.patch('/update/:id', authenticate, ReportController.update);
router.delete('/delete/:id', authenticate, ReportController.delete);

module.exports = router;
