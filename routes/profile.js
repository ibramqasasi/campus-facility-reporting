const ModelProfile = require('../model/profile')
const sendResponse = require('../utils/response-api')
const express = require('express')
const router = express.Router()

router.get('/', async function(req, res, next){
    try{
        const rows = await ModelProfile.getAll()
        return sendResponse(res, 200, rows)
    }
    catch(err){
        next(err)
    }
})

router.get('/show/:id', async function(req, res, next){
    try{
        const id = req.params.id
        const rows = await ModelProfile.getById(id)
        if(rows.length === 0){
            return sendResponse(res, 404, { message: 'Profile not found' })
        }
        return sendResponse(res, 200, rows[0])
    }
    catch(err){
        next(err)
    }
})

router.post('/store', async function(req, res, next){
    try{
        const {full_name, role} = req.body
        const data = {
            full_name,
            role
        }
        const rows = await ModelProfile.storeData(data)
        return sendResponse(res, 201, rows[0])
    }
    catch(err){
        next(err)
    }
})

router.patch('/update/:id', async function(req, res, next){
    try{
        const id = req.params.id
        const {full_name, role} = req.body
        const data = {
            full_name,
            role
        }
        const rows = await ModelProfile.updateData(id, data)
        if(rows.length === 0){
            return sendResponse(res, 404, { message: 'Profile not found' })
        }
        return sendResponse(res, 200, rows[0])
    }
    catch(err){
        next(err)
    }
})

router.delete('/delete/:id', async function(req, res, next){
    try{
        const id = req.params.id
        const rows = await ModelProfile.deleteData(id)
        if(rows.length === 0){
            return sendResponse(res, 404, { message: 'Profile not found' })
        }
        return sendResponse(res, 200, { message: 'Profile deleted successfully' })
    }
    catch(err){
        next(err)
    }
})
module.exports = router