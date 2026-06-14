const ProductModel = require('../../models/admin/productModel');

const seedSingleProduct = async (req, res) => {
  try {
    const productData = req.body;
    
    if (!productData || Object.keys(productData).length === 0) {
      return res.status(400).json({ error: "Product data is required in request body" });
    }

    const id = await ProductModel.create(productData);

    res.status(201).json({
      message: "Successfully created product!",
      productId: id
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { seedSingleProduct };
