import express from 'express';
import { changePassword, forgetPassword, loginUser, logoutUser, registerUser, verification, verifyOTP } from '../controllers/usercontrollers.js';
import { isAuthentication } from '../middleware/Authentication.js';
import { userSchema, validateUser } from '../validators/userValidate.js';


const router = express.Router();

router.post('/register',validateUser(userSchema), registerUser)
router.post('/verify', verification)
router.post('/login', loginUser)
router.post('/logout', isAuthentication, logoutUser)
router.post('/forget-password', forgetPassword)
router.post('/verify-otp/:email', verifyOTP)
router.post('/change-password/:email', changePassword)

export default router;