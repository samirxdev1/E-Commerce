const { get_all_products } = require('../services/Products_Services.js');

const all_product_get = (req, res, next) => {
    get_all_products(req, res, next);
};

module.exports = { all_product_get };