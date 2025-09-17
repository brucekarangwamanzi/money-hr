// src/models/AIJob.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const AIJob = sequelize.define('AIJob', {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    jobType: { type: DataTypes.STRING, allowNull: false }, // anomaly_check, suggestion, retrain
    payload: { type: DataTypes.JSONB, allowNull: false },
    status: { type: DataTypes.ENUM('queued','running','failed','done'), defaultValue: 'queued' },
    result: { type: DataTypes.JSONB, allowNull: true },
    error: { type: DataTypes.TEXT, allowNull: true }
  }, { tableName: 'ai_jobs', timestamps: true });

  return AIJob;
};
