import {
    processConversion,
    processComparison,
    processCalculation,
    saveUserFavorite,
    getHistory,
    getAllHistory
} from '../services/measurementService.js';

export async function convert(req, res) {
    try {
        const { value, fromUnit, toUnit } = req.body;
        const result = await processConversion(req.user.id, value, fromUnit, toUnit);
        res.json({ result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function compare(req, res) {
    try {
        const { value1, unit1, value2, unit2 } = req.body;
        const result = await processComparison(req.user.id, value1, unit1, value2, unit2);
        res.json({ result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function calculate(req, res) {
    try {
        const { value1, unit1, value2, unit2, operation, toUnit } = req.body;
        const result = await processCalculation(req.user.id, value1, unit1, value2, unit2, operation, toUnit);
        res.json({ result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function saveFavorite(req, res) {
    try {
        const { label, sourceUnit, targetUnit } = req.body;
        await saveUserFavorite(req.user.id, label, sourceUnit, targetUnit);
        res.json({ message: 'Favorite saved' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function getPersonalHistory(req, res) {
    try {
        const history = await getHistory(req.user.id);
        res.json(history);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

export async function getGlobalHistory(req, res) {
    try {
        const history = await getAllHistory();
        res.json(history);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}