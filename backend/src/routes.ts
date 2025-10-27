import { Router } from 'express';

import deviceRoutes from './modules/devices/device.routes';

const router = Router();
router.use('/devices', deviceRoutes);

export default router;
