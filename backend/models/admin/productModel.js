const db = require("../../config/db");
const { FieldValue } = require('firebase-admin/firestore');

class ProductModel {
  static async create(data) {
    if (!data || !data.name) {
      throw new Error("Product name is required.");
    }
    const productSchema = {
      name: data.name,
      slug: data.name.toLowerCase().replace(/ /g, '-'), // Automatically makes a slug
      description: data.description || '',
      price: Number(data.price || 0),
      salePrice: data.salePrice ? Number(data.salePrice) : Number(data.price || 0),
      images: data.images || [],
      category: data.category || 'Uncategorized',
      sku: data.sku || '',
      stockCount: Number(data.stockCount || 0),
      inStock: Number(data.stockCount || 0) > 0,
      tags: data.tags || [],
      isFeatured: data.isFeatured || false,
      averageRating: 0,
      reviewCount: 0,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    };

    const docRef = await db.collection('products').add(productSchema);
    return docRef.id;
  }
}

module.exports = ProductModel;
