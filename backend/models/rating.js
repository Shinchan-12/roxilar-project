import { DataTypes } from "sequelize";
import sequelize  from "../config/db.js";
import Store from "./store.js";
import User from "./user.js";

const Rating = sequelize.define("Rating", {
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1, max: 5 },
  },
  comment: {
    type: DataTypes.STRING,
  },
});

// Associations
Rating.belongsTo(Store, { foreignKey: "storeId", onDelete: "CASCADE" });
Rating.belongsTo(User, { foreignKey: "userId", onDelete: "CASCADE" });

export default Rating;
