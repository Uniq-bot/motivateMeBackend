import express from 'express'
import { getProfile, loginUser, registerUser } from '../controller/authUser.controller.js'
import { authMiddleware } from '../middlewares/auth.middleware.js'
import { createPost } from '../controller/post.controller.js'
const router=express.Router()


router.post('/register', registerUser)
router.post('/login', loginUser )
router.get('/profile', authMiddleware, getProfile)


export default router