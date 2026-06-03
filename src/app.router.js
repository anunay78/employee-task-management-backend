import express from 'express';
import authRouter from '../src/modules/auth/router/auth.router.js'
import taskRouter from '../src/modules/task/router/task.router.js'


const router = express.Router();

router.use('/auth', authRouter);
router.use('/tasks', taskRouter);

export default router;
