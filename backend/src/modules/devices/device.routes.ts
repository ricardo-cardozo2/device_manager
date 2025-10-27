import { Router } from 'express';

import { validationMiddleware } from '../../core/middlewares/validation.middleware';

import * as controller from './device.controller';
import { createDeviceValidator } from './device.validators';

const router = Router();

router.post('/', createDeviceValidator, validationMiddleware, controller.create);
router.get('/', controller.list);

export default router;
