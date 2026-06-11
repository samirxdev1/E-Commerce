const supabase = require('../config/db.js');

const get_all_products = async (req, res, next) => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*');

        if (error) {
            throw new Error(error.message);
        }

        res.status(200).json(data);
    } catch (error) {
        next(error);
    }
};

module.exports = { get_all_products };