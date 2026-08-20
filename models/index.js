const Product = require("./Product");
const OrderDetails = require("./OrderDetails");
const User = require("./User");

// Define relationships, sourceKey defaults to id from Product table
Product.hasMany(OrderDetails, {
  foreignKey: 'product_id',
});

OrderDetails.belongsTo(Product, {
  foreignKey: 'product_id',
});

module.exports = { Product, OrderDetails, User };
