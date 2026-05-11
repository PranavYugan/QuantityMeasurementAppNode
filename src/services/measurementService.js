import { MeasurementHistory, FavoriteConversion, User } from '../model/index.js';

const units = {
    'INCH': 1,
    'FOOT': 12,
    'YARD': 36,
    'MILLILITER': 1,
    'LITER': 1000,
    'GALLON': 3785.41,
    'GRAM': 1,
    'KILOGRAM': 1000,
    'POUND': 453.592
};

function convertTemperature(value, from, to) {
    if (from === 'CELSIUS' && to === 'FAHRENHEIT') return (value * 9/5) + 32;
    if (from === 'FAHRENHEIT' && to === 'CELSIUS') return (value - 32) * 5/9;
    return value;
}

export async function processConversion(userId, value, fromUnit, toUnit) {
    let result;

    if (fromUnit === 'CELSIUS' || fromUnit === 'FAHRENHEIT') {
        result = convertTemperature(value, fromUnit, toUnit);
    } else {
        const baseValue = value * units[fromUnit];
        result = baseValue / units[toUnit];
    }

    await MeasurementHistory.create({
        user_id: userId,
        action: 'CONVERT',
        details: { value, fromUnit, toUnit, result }
    });
    return result;
}

export async function processComparison(userId, value1, unit1, value2, unit2) {
    const baseValue1 = value1 * units[unit1];
    const baseValue2 = value2 * units[unit2];

    const result = Math.abs(baseValue1 - baseValue2) < 0.01 ? 'Equal' : 'Not Equal';

    await MeasurementHistory.create({
        user_id: userId,
        action: 'COMPARE',
        details: { value1, unit1, value2, unit2, result }
    });
    return result;
}

export async function processCalculation(userId, value1, unit1, value2, unit2, operation, toUnit) {
    const baseValue1 = value1 * units[unit1];
    const baseValue2 = value2 * units[unit2];

    let baseResult;
    if (operation === 'ADD') baseResult = baseValue1 + baseValue2;
    if (operation === 'SUBTRACT') baseResult = baseValue1 - baseValue2;

    const result = baseResult / units[toUnit];

    await MeasurementHistory.create({
        user_id: userId,
        action: 'CALCULATE',
        details: { value1, unit1, value2, unit2, operation, toUnit, result }
    });
    return result;
}

export async function saveUserFavorite(userId, label, sourceUnit, targetUnit) {
    await FavoriteConversion.create({
        user_id: userId,
        label,
        source_unit: sourceUnit,
        target_unit: targetUnit
    });
}

export async function getHistory(userId) {
    return await MeasurementHistory.findAll({
        where: { user_id: userId },
        order: [['created_at', 'DESC']]
    });
}

export async function getAllHistory() {
    return await MeasurementHistory.findAll({
        include: [{ model: User, attributes: ['email'] }],
        order: [['created_at', 'DESC']]
    });
}