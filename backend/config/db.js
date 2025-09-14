import { Sequelize } from "sequelize";

const sequelize = new Sequelize("roxilar_db", "root", "Samruddhi@12", {
  host: "localhost",
  dialect: "mysql",
});

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("Database connected!");
  } catch (err) {
    console.error("Unable to connect to database:", err);
  }
}

connectDB(); // call it immediately

export default sequelize;
