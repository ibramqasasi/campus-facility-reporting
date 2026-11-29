const { STATUS_CODES } = require('http');

function sendResponse(res, statusCode, data = null, message = null) {
    const defaultMessage = STATUS_CODES[statusCode] || 'Unknown Status';

    return res.status(statusCode).json({
        status: statusCode >= 200 && statusCode < 300
            ? 'success'
            : 'error',
        message: message || defaultMessage,
        data
    });
}
module.exports = sendResponse;