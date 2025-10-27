import { Request, Response, NextFunction } from 'express';

import * as service from './device.service';

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const device = await service.create(req.body);
    res.status(201).json({
      success: true,
      data: device,
    });
  } catch (err) {
    next(err);
  }
}

export async function list(_req: Request, res: Response, next: NextFunction) {
  try {
    const devices = await service.list();
    res.status(200).json({
      success: true,
      data: devices.map((device) => device.dataValues),
    });
  } catch (err) {
    next(err);
  }
}
