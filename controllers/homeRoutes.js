const router = require('express').Router();
const { Product, OrderDetails } = require('../models');
const { sequelize } = require('../config/connection');

router.get('/', async (req, res) => {
  try {
    // Get all products, sorted by name
    const productData = await Product.findAll({
      attributes: ['id', 'name', 'price', 'description', 'image_url', 'members_only'],
      order: [['name', 'ASC']],
    });

    // Serialize product data so templates can read it
    let products = productData.map((product) => product.get({ plain: true }));

    console.log('All products:', products.map(p => ({ name: p.name, members_only: p.members_only })));
    console.log('Logged in?', req.session.logged_in);

    // Filter products based on login status
    // If not logged in, hide members-only products
    if (!req.session.logged_in) {
      products = products.filter((product) => !product.members_only);
      console.log('Filtered products (not logged in):', products.map(p => ({ name: p.name, members_only: p.members_only })));
    }

    // Pass serialized data into Handlebars.js template
    res.render('homepage', { products, logged_in: req.session.logged_in });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get('/cart', async (req, res) => {
  try {
    const orderdetailData = await OrderDetails.findAll({
      include: [{
        model: Product,
        attributes: ['id', 'name', 'price', 'image_url'],
      }],
      order: [[{ model : Product, as: 'Product'}, 'name', 'ASC'] ],
    });

    const orderdetails = orderdetailData.map((orderdetail) => orderdetail.get({ plain: true }));
    
        // Calculate total
    const orderTotal = orderdetails.reduce((sum, item) => sum + parseFloat(item.subtotal), 0).toFixed(2);

    console.log('Order Details Data:', JSON.stringify(orderdetails, null, 2));
    
    res.render('cart', { orderdetails, orderTotal });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get('/login', (req, res) => {
  // If the user is already logged in, redirect to home
  if (req.session.logged_in) {
    res.redirect('/');
    return;
  }
  res.render('login');
});

module.exports = router;
