import express from 'express'
import { getBookList, RegisterBook } from '../controller/books.Controller.js'
import { isAuthenticated } from '../middleware/authMiddleware.js'

const router = express.Router()
router.use(isAuthenticated)

router.post('/books/register',RegisterBook)
router.get('/books',getBookList)

export default router