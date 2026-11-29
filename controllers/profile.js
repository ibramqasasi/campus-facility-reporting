const ModelProfile = require('../models/profile')
const sendResponse = require('../utils/response-api')

class ProfileController {
    static async index(req, res, next) {
        try {
            const rows = await ModelProfile.getAll()
            return sendResponse(res, 200, rows)
        }
        catch(err) {
            next(err)
        }
    }

    static async show(req, res, next) {
        try {
            const id = req.params.id
            const rows = await ModelProfile.getById(id)

            if(rows.length === 0) {
                return sendResponse(res, 404, null, 'Profile not found')
            }

            return sendResponse(res, 200, rows[0])
        }
        catch(err) {
            next(err)
        }
    }

    static async update(req, res, next) {
        try {
            const id = req.params.id
            const {full_name, role} = req.body

            const data = {}

            if(full_name !== undefined) data.full_name = full_name
            if(role !== undefined) data.role = role

            const rows = await ModelProfile.updateData(id, data)

            if(rows.length === 0) {
                return sendResponse(res, 404, null, 'Profile not found')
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
            const rows = await ModelProfile.deleteData(id)

            if(rows.length === 0) {
                return sendResponse(res, 404, null, 'Profile not found')
            }

            return sendResponse(res, 200, null, 'Profile deleted successfully')
        }
        catch(err) {
            next(err)
        }
    }
}
module.exports = ProfileController