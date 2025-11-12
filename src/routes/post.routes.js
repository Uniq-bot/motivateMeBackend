
import express from 'express'
import { authMiddleware } from '../middlewares/auth.middleware.js'
import { commentPost, createPost, fetchPosts, likePost } from '../controller/post.controller.js'
const router=express.Router()



router.post('/create', authMiddleware, createPost)
router.put('/:id/like', authMiddleware, likePost)
router.put('/:id/comment', authMiddleware, commentPost)
router.get('/', fetchPosts)

export default router