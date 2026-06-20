const Product = require("../models/product");

// CREATE
const createProduct = async (req, res) => {
  try {

    console.log(req.user);

    const product = await Product.create({
      name: req.body.name,
      price: req.body.price,
      user: req.user.id
    });

    res.status(201).json(product);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message
    });

  }
};


// GET ALL
const getProducts = async (req, res) => {

  try {

    console.log(req.user);

    const products = await Product.find({
      user: req.user.id
    });

    res.json(products);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: error.message
    });

  }

};


// UPDATE
const updateProduct = async (req, res) => {

  try {

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(product);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// DELETE
const deleteProduct = async (req, res) => {

  try {

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      message: "Product deleted"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

module.exports = {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct
};