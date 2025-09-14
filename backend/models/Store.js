// models/store.js
import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Store = sequelize.define(
  "Store",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING, allowNull: false },
    ownerId: { type: DataTypes.INTEGER }
  },
  {
    timestamps: false, // disable createdAt and updatedAt
  }
);

export default Store;
