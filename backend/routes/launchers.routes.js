import express from 'express'
import { addLauncher, deleteLauncher, editLauncher, getAllLaunchers, getLauncher } from '../controllers/launchers.controllers.js'

const router = express.Router()

router.route('/')
    .get(getAllLaunchers)
    .post(addLauncher)

router.route('/:id')
    .get(getLauncher)
    .delete(deleteLauncher)
    .put(editLauncher)
    

export default router