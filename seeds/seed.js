const sequelize = require("../config/connection");
const { Product, OrderDetails, User } = require("../models");

const productData = require("./productData.json");
const orderdetailsData = require("./orderdetailsData.json");

const seedDatabase = async () => {
  await sequelize.sync({ force: true });

  await Product.bulkCreate(productData, {
    individualHooks: true,
    returning: true,
  });

  await OrderDetails.bulkCreate(orderdetailsData, {
    individualHooks: true,
    returning: true,
  });

  await User.bulkCreate(require("./users.json"), {
    individualHooks: true,
    returning: true,
  });

  console.log("✅ Database seeded successfully!");
  process.exit(0);
};

seedDatabase();
