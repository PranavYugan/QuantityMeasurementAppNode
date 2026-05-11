import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

export const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    first_name: { type: DataTypes.STRING(100) },
    last_name: { type: DataTypes.STRING(100) },
    email: { type: DataTypes.STRING(255), unique: true, allowNull: false },
    password: { type: DataTypes.STRING(255), allowNull: false },
    role: { type: DataTypes.STRING(50), defaultValue: 'USER' },
    refresh_token: { type: DataTypes.STRING(255) }
}, {
    tableName: 'users',
    timestamps: false
});

export const MeasurementHistory = sequelize.define('MeasurementHistory', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    action: { type: DataTypes.STRING(100) },
    details: { type: DataTypes.JSONB },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
    tableName: 'measurement_history',
    timestamps: false
});

export const FavoriteConversion = sequelize.define('FavoriteConversion', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    label: { type: DataTypes.STRING(100) },
    source_unit: { type: DataTypes.STRING(50) },
    target_unit: { type: DataTypes.STRING(50) }
}, {
    tableName: 'favorite_conversions',
    timestamps: false
});

User.hasMany(MeasurementHistory, { foreignKey: 'user_id' });
MeasurementHistory.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(FavoriteConversion, { foreignKey: 'user_id' });
FavoriteConversion.belongsTo(User, { foreignKey: 'user_id' });
