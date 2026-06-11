const supabase = require('../config/db');

/**
 * ================== AUTHENTICATION SERVICES ==================
 */

// Register new user with custom authentication
const registerUser = async (email, password, firstName, lastName) => {
    try {
        // Check if user already exists
        const { data: existingUser } = await supabase
            .from('users')
            .select('email')
            .eq('email', email)
            .single();

        if (existingUser) {
            return { success: false, message: 'Email already registered' };
        }

        // Hash password (use bcrypt in production)
        const bcrypt = require('bcryptjs');
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const { data, error } = await supabase
            .from('users')
            .insert([
                {
                    email,
                    password: hashedPassword,
                    first_name: firstName,
                    last_name: lastName,
                    created_at: new Date(),
                }
            ])
            .select();

        if (error) throw error;

        return { success: true, message: 'User registered successfully', data: data[0] };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Login user with custom authentication
const loginUser = async (email, password) => {
    try {
        const { data: user, error } = await supabase
            .from('users')
            .select('id, email, password, first_name, last_name')
            .eq('email', email)
            .single();

        if (error || !user) {
            return { success: false, message: 'Invalid email or password' };
        }

        // Verify password
        const bcrypt = require('bcryptjs');
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return { success: false, message: 'Invalid email or password' };
        }

        // Generate JWT token
        const jwt = require('jsonwebtoken');
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET || 'your_secret_key',
            { expiresIn: '24h' }
        );

        return {
            success: true,
            message: 'Login successful',
            token,
            user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name }
        };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Update user profile
const updateUserProfile = async (userId, firstName, lastName, phone, address) => {
    try {
        const { data, error } = await supabase
            .from('users')
            .update({
                first_name: firstName,
                last_name: lastName,
                phone,
                address,
                updated_at: new Date()
            })
            .eq('id', userId)
            .select();

        if (error) throw error;

        return { success: true, message: 'Profile updated successfully', data: data[0] };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Get user profile
const getUserProfile = async (userId) => {
    try {
        const { data, error } = await supabase
            .from('users')
            .select('id, email, first_name, last_name, phone, address, created_at')
            .eq('id', userId)
            .single();

        if (error) throw error;

        return { success: true, data };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

/**
 * ================== PRODUCT SERVICES ==================
 */

// Get all products with filters
const getProducts = async (page = 1, limit = 10, filters = {}) => {
    try {
        let query = supabase.from('products').select('*', { count: 'exact' });

        if (filters.category) {
            query = query.eq('category', filters.category);
        }
        if (filters.minPrice) {
            query = query.gte('price', filters.minPrice);
        }
        if (filters.maxPrice) {
            query = query.lte('price', filters.maxPrice);
        }
        if (filters.search) {
            query = query.ilike('name', `%${filters.search}%`);
        }

        const start = (page - 1) * limit;
        const { data, error, count } = await query
            .range(start, start + limit - 1)
            .order('created_at', { ascending: false });

        if (error) throw error;

        return {
            success: true,
            data,
            pagination: { page, limit, total: count, pages: Math.ceil(count / limit) }
        };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Get single product
const getProductById = async (productId) => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('id', productId)
            .single();

        if (error) throw error;

        return { success: true, data };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Create product (admin)
const createProduct = async (productData) => {
    try {
        const { data, error } = await supabase
            .from('products')
            .insert([{
                ...productData,
                created_at: new Date(),
                updated_at: new Date()
            }])
            .select();

        if (error) throw error;

        return { success: true, message: 'Product created successfully', data: data[0] };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Update product (admin)
const updateProduct = async (productId, updates) => {
    try {
        const { data, error } = await supabase
            .from('products')
            .update({
                ...updates,
                updated_at: new Date()
            })
            .eq('id', productId)
            .select();

        if (error) throw error;

        return { success: true, message: 'Product updated successfully', data: data[0] };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Delete product (admin)
const deleteProduct = async (productId) => {
    try {
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', productId);

        if (error) throw error;

        return { success: true, message: 'Product deleted successfully' };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

/**
 * ================== CART SERVICES ==================
 */

// Add product to cart
const addToCart = async (userId, productId, quantity) => {
    try {
        // Check if product already in cart
        const { data: existingItem } = await supabase
            .from('cart_items')
            .select('id, quantity')
            .eq('user_id', userId)
            .eq('product_id', productId)
            .single();

        if (existingItem) {
            // Update quantity
            const { data, error } = await supabase
                .from('cart_items')
                .update({ quantity: existingItem.quantity + quantity })
                .eq('id', existingItem.id)
                .select();

            if (error) throw error;
            return { success: true, message: 'Cart updated', data: data[0] };
        }

        // Add new item to cart
        const { data, error } = await supabase
            .from('cart_items')
            .insert([{
                user_id: userId,
                product_id: productId,
                quantity,
                created_at: new Date()
            }])
            .select();

        if (error) throw error;

        return { success: true, message: 'Product added to cart', data: data[0] };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Get user cart
const getCart = async (userId) => {
    try {
        const { data, error } = await supabase
            .from('cart_items')
            .select(`
                id,
                quantity,
                products (id, name, price, image)
            `)
            .eq('user_id', userId);

        if (error) throw error;

        const total = data.reduce((sum, item) => sum + (item.products.price * item.quantity), 0);

        return {
            success: true,
            data,
            total: total.toFixed(2),
            itemCount: data.length
        };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Remove item from cart
const removeFromCart = async (cartItemId) => {
    try {
        const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('id', cartItemId);

        if (error) throw error;

        return { success: true, message: 'Item removed from cart' };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Clear cart
const clearCart = async (userId) => {
    try {
        const { error } = await supabase
            .from('cart_items')
            .delete()
            .eq('user_id', userId);

        if (error) throw error;

        return { success: true, message: 'Cart cleared' };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

/**
 * ================== ORDER SERVICES ==================
 */

// Create order from cart
const createOrder = async (userId, shippingAddress, paymentMethod) => {
    try {
        // Get cart items
        const cart = await getCart(userId);
        if (!cart.success || cart.data.length === 0) {
            return { success: false, message: 'Cart is empty' };
        }

        // Create order
        const { data: order, error: orderError } = await supabase
            .from('orders')
            .insert([{
                user_id: userId,
                total_amount: parseFloat(cart.total),
                shipping_address: shippingAddress,
                payment_method: paymentMethod,
                status: 'pending',
                created_at: new Date()
            }])
            .select();

        if (orderError) throw orderError;

        // Create order items
        const orderItems = cart.data.map(item => ({
            order_id: order[0].id,
            product_id: item.products.id,
            quantity: item.quantity,
            price: item.products.price
        }));

        const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems);

        if (itemsError) throw itemsError;

        // Clear cart
        await clearCart(userId);

        return {
            success: true,
            message: 'Order created successfully',
            data: order[0]
        };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Get user orders
const getUserOrders = async (userId) => {
    try {
        const { data, error } = await supabase
            .from('orders')
            .select(`
                id,
                total_amount,
                status,
                created_at,
                order_items (quantity, price, products(name, image))
            `)
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;

        return { success: true, data };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Get order details
const getOrderById = async (orderId, userId) => {
    try {
        const { data, error } = await supabase
            .from('orders')
            .select(`
                id,
                total_amount,
                status,
                shipping_address,
                payment_method,
                created_at,
                order_items (quantity, price, products(name, image))
            `)
            .eq('id', orderId)
            .eq('user_id', userId)
            .single();

        if (error) throw error;

        return { success: true, data };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Update order status (admin)
const updateOrderStatus = async (orderId, status) => {
    try {
        const { data, error } = await supabase
            .from('orders')
            .update({ status, updated_at: new Date() })
            .eq('id', orderId)
            .select();

        if (error) throw error;

        return { success: true, message: 'Order status updated', data: data[0] };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

/**
 * ================== REVIEW SERVICES ==================
 */

// Create product review
const createReview = async (userId, productId, rating, comment) => {
    try {
        // Check if user has purchased this product
        const { data: purchaseCheck } = await supabase
            .from('order_items')
            .select('id')
            .eq('order_id', (
                await supabase
                    .from('orders')
                    .select('id')
                    .eq('user_id', userId)
            ).data[0]?.id);

        const { data, error } = await supabase
            .from('reviews')
            .insert([{
                user_id: userId,
                product_id: productId,
                rating,
                comment,
                created_at: new Date()
            }])
            .select();

        if (error) throw error;

        return { success: true, message: 'Review submitted', data: data[0] };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Get product reviews
const getProductReviews = async (productId) => {
    try {
        const { data, error } = await supabase
            .from('reviews')
            .select('id, rating, comment, created_at, users(first_name, last_name)')
            .eq('product_id', productId)
            .order('created_at', { ascending: false });

        if (error) throw error;

        const avgRating = data.length > 0
            ? (data.reduce((sum, r) => sum + r.rating, 0) / data.length).toFixed(1)
            : 0;

        return { success: true, data, averageRating: avgRating };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

/**
 * ================== WISHLIST SERVICES ==================
 */

// Add to wishlist
const addToWishlist = async (userId, productId) => {
    try {
        const { data, error } = await supabase
            .from('wishlist')
            .insert([{
                user_id: userId,
                product_id: productId,
                created_at: new Date()
            }])
            .select();

        if (error) throw error;

        return { success: true, message: 'Added to wishlist', data: data[0] };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Get user wishlist
const getWishlist = async (userId) => {
    try {
        const { data, error } = await supabase
            .from('wishlist')
            .select('id, products(id, name, price, image, category)')
            .eq('user_id', userId);

        if (error) throw error;

        return { success: true, data };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Remove from wishlist
const removeFromWishlist = async (wishlistId) => {
    try {
        const { error } = await supabase
            .from('wishlist')
            .delete()
            .eq('id', wishlistId);

        if (error) throw error;

        return { success: true, message: 'Removed from wishlist' };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

/**
 * ================== CATEGORY SERVICES ==================
 */

// Get all categories
const getCategories = async () => {
    try {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('name');

        if (error) throw error;

        return { success: true, data };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Create category (admin)
const createCategory = async (name, description) => {
    try {
        const { data, error } = await supabase
            .from('categories')
            .insert([{ name, description }])
            .select();

        if (error) throw error;

        return { success: true, message: 'Category created', data: data[0] };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

/**
 * ================== EXPORT ALL SERVICES ==================
 */

module.exports = {
    // Authentication
    registerUser,
    loginUser,
    updateUserProfile,
    getUserProfile,

    // Products
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,

    // Cart
    addToCart,
    getCart,
    removeFromCart,
    clearCart,

    // Orders
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrderStatus,

    // Reviews
    createReview,
    getProductReviews,

    // Wishlist
    addToWishlist,
    getWishlist,
    removeFromWishlist,

    // Categories
    getCategories,
    createCategory
};
