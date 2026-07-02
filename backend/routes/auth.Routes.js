import express from 'express'
import { AdminLogin, AdminLogout, AdminRegister, AdminUpdate, changePassword, ForgetPassword, newPassword, RegisterStudent, ResetPassword, StudentUpdate, VerifyOTP } from '../controller/auth.Controller.js'
import { AdminRegistrationInput } from '../middleware/validateMiddleware.js'
import { isAuthenticated } from '../middleware/authMiddleware.js'
import { VerifyPWD } from '../utilits/note.js'

const router = express.Router()

router.post('/register',isAuthenticated,AdminRegistrationInput,AdminRegister)
router.post('/student',isAuthenticated,RegisterStudent)
router.put('/student/update/:id',StudentUpdate)
router.post('/login',AdminLogin)
router.post('/logout',AdminLogout)
router.put('/update/:id',AdminUpdate)
router.post('/reset-password/:id',ResetPassword)
router.post('/forget-password',ForgetPassword)
router.put('/new-password',newPassword)
router.post('/verify-otp',VerifyOTP)
router.put('/change-password/:id',changePassword)
router.post('/verify-password/:id',VerifyPWD)

export default router