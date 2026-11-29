
const createSupabaseClient = require('../config/supabase')
const sendResponse = require('../utils/response-api')

const supabase = createSupabaseClient()

class AuthController {
    static async register(req, res, next) {
        try {
            const {email, full_name, password} = req.body

            const {data, error} = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name
                    }
                }
            })

            if(error){
                return sendResponse(res, 400, null, error.message)
            }

            return sendResponse(res, 201, {
                id: data.user.id,
                email: data.user.email,
                full_name: data.user.user_metadata.full_name
            }, 'Registration successful')
        }
        catch(err){
            next(err)
        }
    }
}
module.exports = AuthController