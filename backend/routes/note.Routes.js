import express from 'express'
import { getNotesList, RegisterNote } from '../controller/note.Controller.js'
import { isAuthenticated } from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(isAuthenticated)

router.post('/notes/register',RegisterNote)
router.get('/notes',getNotesList)

export default router