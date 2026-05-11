import express from 'express';
const router = express.Router();
import { 
    convert, 
    compare, 
    calculate, 
    saveFavorite, 
    getPersonalHistory, 
    getGlobalHistory 
} from '../controllers/measurementController.js';
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js';

router.use(verifyToken);

router.post('/convert', convert);
router.post('/compare', compare);
router.post('/calculate', calculate);
router.post('/favorite', saveFavorite);
router.get('/history/personal', getPersonalHistory);
router.get('/history/global', verifyAdmin, getGlobalHistory);

export default router;