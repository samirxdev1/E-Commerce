const db = require("../../config/db");
const { FieldValue } = require('firebase-admin/firestore');

class ProductModel {
  /**
   * Converts a name to a URL-friendly base slug.
   * e.g. "Red Running Shoes!" → "red-running-shoes"
   */
  static _baseSlug(name) {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')   // remove special chars
      .replace(/\s+/g, '-')           // spaces → hyphens
      .replace(/-+/g, '-');           // collapse multiple hyphens
  }

  /**
   * Ensures the slug is unique in the 'products' collection.
   * If "red-shoes" exists, tries "red-shoes-1", "red-shoes-2", …
   */
  static async _generateUniqueSlug(baseSlug, excludeId = null) {
    let slug = baseSlug;
    let counter = 1;

    while (true) {
      let query = db.collection('products').where('slug', '==', slug);
      const snapshot = await query.get();

      // No conflict found → slug is safe to use
      if (snapshot.empty) return slug;

      // If the only document with this slug is the one we're updating, it's fine
      if (excludeId && snapshot.docs.length === 1 && snapshot.docs[0].id === excludeId) {
        return slug;
      }

      // Conflict → try next suffix
      slug = `${baseSlug}-${counter}`;
      counter++;
    }
  }

  static async create(data) {
    if (!data || !data.name) {
      throw new Error("Product name is required.");
    }

    const baseSlug = ProductModel._baseSlug(data.name);
    const uniqueSlug = await ProductModel._generateUniqueSlug(baseSlug);

    const productSchema = {
      name: data.name,
      slug: uniqueSlug,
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
