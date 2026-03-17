import express from 'express'
import { addLauncher, deleteLauncher, editLauncher, getAllLaunchers, getLauncher } from '../controllers/launchers.controllers.js'
import { autheticateUser } from '../middlewares/auth.middlwares.js'

const router = express.Router()

router.route('/')
    .get(autheticateUser, getAllLaunchers)
    .post(autheticateUser, addLauncher)

router.route('/:id')
    .get(autheticateUser, getLauncher)
    .delete(autheticateUser, deleteLauncher)
    .put(autheticateUser, editLauncher)
    

export default router