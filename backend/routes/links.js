import { Router } from 'express';
import {
  getLinks,
  createLink,
  updateLink,
  deleteLink,
  getTags
} from '../controllers/link.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const linkRouter = Router();

linkRouter.use(authenticateToken);

linkRouter.get('/', getLinks);

linkRouter.get('/tags', getTags);

linkRouter.post('/', createLink);

linkRouter.patch('/:id', updateLink);

linkRouter.delete('/:id', deleteLink);

export default linkRouter;
