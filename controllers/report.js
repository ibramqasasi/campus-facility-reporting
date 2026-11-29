const ModelReport = require('../models/report')
const sendResponse = require('../utils/response-api')

class ReportController {
    static async index(req, res, next) {
        try {
            const rows = await ModelReport.getAll()
            return sendResponse(res, 200, rows)
        }
        catch(err) {
            next(err)
        }
    }

    static async show(req, res, next) {
        try {
            const id = req.params.id
            const rows = await ModelReport.getById(id)

            if(rows.length === 0) {
                return sendResponse(res, 404, null, 'Report not found')
            }

            return sendResponse(res, 200, rows[0])
        }
        catch(err) {
            next(err)
        }
    }

    static async store(req, res, next) {
        try {
            const {facility_id, title, description} = req.body
            const data = {
                reporter_id: req.user.id,
                facility_id,
                title,
                description
            }

            const rows = await ModelReport.storeData(data)
            return sendResponse(
                res, 201, rows[0], 'Report created successfully'
            )
        }
        catch(err) {
            next(err)
        }
    }

    static async update(req, res, next) {
        try {
            const id = req.params.id
            const {title, description, facility_id} = req.body

            const data = {}

            if(title !== undefined) data.title = title
            if(description !== undefined) data.description = description
            if(facility_id !== undefined) data.facility_id = facility_id

            const rows = await ModelReport.updateData(id, data)

            if(rows.length === 0) {
                return sendResponse(res, 404, null, 'Report not found')
            }

            return sendResponse(res, 200, rows[0])
        }
        catch(err) {
            next(err)
        }
    }

    static async delete(req, res, next) {
        try {
            const id = req.params.id
            const rows = await ModelReport.deleteData(id)

            if(rows.length === 0) {
                return sendResponse(res, 404, null, 'Report not found')
            }

            return sendResponse(
                res, 200, null, 'Report deleted successfully'
            )
        }
        catch(err) {
            next(err)
        }
    }
}
module.exports = ReportController