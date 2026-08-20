const router = require("express").Router();
const { OrderDetails, Product } = require("../../models");
// const withAuth = require("../../utils/auth");

router.post("/", async (req, res) => {
  try {
    // Get product to calculate subtotal
    const product = await Product.findByPk(req.body.product_id);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    const subtotal = parseFloat((parseFloat(product.price) * parseInt(req.body.quantity)).toFixed(2));

    // Check if product already exists in order details
    const existingOrderDetail = await OrderDetails.findOne({
      where: { product_id: req.body.product_id }
    });

    if (existingOrderDetail) {
      // Update quantity and subtotal by adding to existing values
      const newSubtotal = parseFloat((parseFloat(existingOrderDetail.subtotal) + subtotal).toFixed(2));
      const updatedOrderDetail = await existingOrderDetail.update({
        quantity: existingOrderDetail.quantity + req.body.quantity,
        subtotal: newSubtotal
      });
      res.status(200).json(updatedOrderDetail);
    } else {
      // Create new order detail if product doesn't exist
      const orderdetailData = await OrderDetails.create({
        product_id: req.body.product_id,
        quantity: req.body.quantity,
        subtotal: subtotal,
      });
      res.status(200).json(orderdetailData);
    }
  } catch (err) {
    res.status(400).json(err);
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await OrderDetails.update({ 
      quantity: req.body.quantity 
    }, {
      where: { product_id: req.params.id }
    });

    if (!updated[0])
      return res.status(404).json({ message: "No order detail found for this product." });
    res.status(200).json({ message: "Updated." });
  } catch (err) {
    res.status(400).json(err);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await OrderDetails.destroy({
      where: { product_id: req.params.id },
    });
    if (!deleted)
      return res.status(404).json({ message: "No order detail found for this product." });
    res.status(200).json({ message: "Deleted." });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
