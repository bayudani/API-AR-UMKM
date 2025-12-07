import express from 'express';
import upload from '../middleware/uploadMiddleware.js'; 
import { 
    getProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} from '../controllers/productController.js';
import verifyToken from '../middleware/authMiddleware.js';

const router = express.Router();

const uploadFields = upload.fields([
    { name: 'image', maxCount: 1 }, 
    { name: 'video', maxCount: 1 }
]);

// === ROUTES ===

router.get('/product', getProducts);
router.get('/product/:id', getProductById);

router.post('/product/', verifyToken,uploadFields, createProduct); 

router.patch('/product/:id', verifyToken, uploadFields, updateProduct);

// DELETE: Gak butuh upload
router.delete('/product/:id', verifyToken, deleteProduct);

export default router;