import express from 'express'
import upload from '../middleware/multerMiddleware.js'
import { ImportExcelFile } from '../controller/fileupload.Controller.js'
import { isAuthenticated } from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(isAuthenticated)

router.post('/upload',upload.single("file"),ImportExcelFile)

export default router