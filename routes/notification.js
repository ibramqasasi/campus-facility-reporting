const express = require('express');
const router = express.Router();
const NotificationController = require('../controllers/notification');
const authenticate = require('../middlewares/authenticate');

router.get('/', authenticate, NotificationController.index);
router.patch('/read-all', authenticate, NotificationController.markAllAsRead);
router.patch('/:id/read', authenticate, NotificationController.markAsRead);
router.get('/:id', authenticate, NotificationController.show);

module.exports = router;
