import { Router } from "express";
import { CategoryController } from "../controllers/categories.controller.ts";
import { paginationValidator } from "../validators/pagination.ts";
import { createCategoryValidator, categoryIdValidator, updateCategoryValidator } from "../validators/category.ts";
import { validate } from "../middlewares/validateData.ts";


export class CategoryRoutes {
    static get router(): Router {
        const router = Router();
        const categoryController = new CategoryController();

        router.get('/', paginationValidator, validate, categoryController.getCategories);
        router.get('/:id', categoryIdValidator, validate, categoryController.getCategoryById);
        router.post('/', createCategoryValidator, validate, categoryController.createCategory);
        router.put('/:id', categoryIdValidator, updateCategoryValidator, validate, categoryController.updateCategoryById);
        router.delete('/:id', categoryIdValidator, validate, categoryController.deleteCategoryById);

        return router;
    }
}

