const express = require('express');
const router = express.Router();
const ReportStatusHistoryController = require('../controllers/report-status-history');
const authenticate = require('../middlewares/authenticate');

router.get('/', authenticate, ReportStatusHistoryController.index);
router.get('/report/:reportId', authenticate, ReportStatusHistoryController.getByReport);
router.get('/:id', authenticate, ReportStatusHistoryController.show);

module.exports = router;
