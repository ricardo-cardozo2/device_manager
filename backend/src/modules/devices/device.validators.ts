import { body } from 'express-validator';

export const createDeviceValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 100 })
    .withMessage('Name max 100'),
  body('mac')
    .trim()
    .notEmpty()
    .withMessage('MAC is required')
    .isLength({ max: 32 })
    .withMessage('MAC max 32'),
];
