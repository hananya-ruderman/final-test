import express from 'express'
import { autheticateUser, requireAdmin } from '../middlewares/auth.middlwares.js'
import { createUser, deleteUser, getUser, loginUser, updateUser } from '../controllers/users.controllers.js'


const router = express.Router()

router.route('/register/create')
    .post(autheticateUser, requireAdmin, createUser)

router.route('/register/update')
    .put(autheticateUser, requireAdmin, updateUser)
    
router.route('/register/delete/:id')
    .delete(autheticateUser, requireAdmin, deleteUser)
    
router.route('/login')
    .post(loginUser)

router.route('/getUser')
    .get(autheticateUser, getUser)
    

export default router