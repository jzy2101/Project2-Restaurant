const router = require("express").Router();
const userRoutes = require("./userRoutes");
const OrderDetailsRoutes = require("./orderdetailsRoutes");

router.use("/users", userRoutes);
router.use("/orderdetails", OrderDetailsRoutes);

module.exports = router;
