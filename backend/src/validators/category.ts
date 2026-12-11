import { body, param } from "express-validator";

export const createCategoryValidator = [
    body('name').isString().notEmpty({ ignore_whitespace: true }).withMessage('name is required'),
    body('description').isString().notEmpty({ ignore_whitespace: true }).withMessage('description is required'),
];

export const updateCategoryValidator = [
    body('name').optional().isString().notEmpty({ ignore_whitespace: true }).withMessage('invalid name'),
    body('description').optional().isString().notEmpty({ ignore_whitespace: true }).withMessage('invalid description'),
];

export const categoryIdValidator = param('id').isInt({ min: 1 }).withMessage('invalid category id');
