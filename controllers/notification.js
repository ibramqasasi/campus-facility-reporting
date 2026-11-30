const ModelNotification = require('../models/notification');
const sendResponse = require('../utils/response-api');

class NotificationController {
    static async index(req, res, next) {
        try {
            const userId = req.user.id;
            const rows = await ModelNotification.getByUserId(userId);
            return sendResponse(res, 200, rows, 'User notifications retrieved successfully');
        } catch (err) {
            next(err);
        }
    }

    static async show(req, res, next) {
        try {
            const id = req.params.id;
            const rows = await ModelNotification.getById(id);

            if (rows.length === 0) {
                return sendResponse(res, 404, null, 'Notification not found');
            }

            return sendResponse(res, 200, rows[0]);
        } catch (err) {
            next(err);
        }
    }

    static async markAsRead(req, res, next) {
        try {
            const id = req.params.id;
            const userId = req.user.id;
            const rows = await ModelNotification.markAsRead(id, userId);

            if (rows.length === 0) {
                return sendResponse(res, 404, null, 'Notification not found or unauthorized');
            }

            return sendResponse(res, 200, rows[0], 'Notification marked as read');
        } catch (err) {
            next(err);
        }
    }

    static async markAllAsRead(req, res, next) {
        try {
            const userId = req.user.id;
            const rows = await ModelNotification.markAllAsRead(userId);
            return sendResponse(res, 200, rows, 'All notifications marked as read');
        } catch (err) {
            next(err);
        }
    }
}

module.exports = NotificationController;
