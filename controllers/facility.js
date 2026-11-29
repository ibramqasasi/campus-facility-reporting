const ModelFacility = require('../models/facility')
const sendResponse = require('../utils/response-api')

class FacilityController {
    static async index(req, res, next) {
        try {
            const rows = await ModelFacility.getAll()
            return sendResponse(res, 200, rows)
        }
        catch(err) {
            next(err)
        }
    }

    static async show(req, res, next) {
        try {
            const id = req.params.id
            const rows = await ModelFacility.getById(id)

            if(rows.length === 0) {
                return sendResponse(res, 404, null, 'Facility not found')
            }

            return sendResponse(res, 200, rows[0])
        }
        catch(err) {
            next(err)
        }
    }

    static async store(req, res, next) {
        try {
            const {name, location, description} = req.body

            const data = {
                name,
                location,
                description
            }

            const rows = await ModelFacility.storeData(data)

            return sendResponse(
                res, 201, rows[0], 'Facility created successfully'
            )
        }
        catch(err) {
            next(err)
        }
    }

    static async update(req, res, next) {
        try {
            const id = req.params.id
            const {name, location, description} = req.body

            const data = {}

            if(name !== undefined) data.name = name
            if(location !== undefined) data.location = location
            if(description !== undefined) data.description = description

            if(Object.keys(data).length === 0) {
                return sendResponse(res, 400, null, 'No data to update')
            }

            const rows = await ModelFacility.updateData(id, data)

            if(rows.length === 0) {
                return sendResponse(res, 404, null, 'Facility not found')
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
            const rows = await ModelFacility.deleteData(id)

            if(rows.length === 0) {
                return sendResponse(res, 404, null, 'Facility not found')
            }

            return sendResponse(
                res, 200, null, 'Facility deleted successfully'
            )
        }
        catch(err) {
            next(err)
        }
    }
}
module.exports = FacilityController