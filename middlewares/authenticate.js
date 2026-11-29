const createSupabaseClient = require('../config/supabase')

const supabase = createSupabaseClient()

async function authenticate(req, res, next) {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                status: 'error',
                message: 'Access token is required',
                data: null
            })
        }

        const token = authHeader.split(' ')[1]

        const { data, error } = await supabase.auth.getUser(token)

        if (error || !data.user) {
            return res.status(401).json({
                status: 'error',
                message: 'Invalid or expired access token',
                data: null
            })
        }

        req.user = {
            id: data.user.id,
            email: data.user.email
        }

        next()
    }
    catch (err) {
        next(err)
    }
}
module.exports = authenticate