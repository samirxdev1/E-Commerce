import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { FaShoppingCart } from 'react-icons/fa';
import getAllProducts from '../api/get_all_products';

const formatPrice = (value) => {
  if (value === null || value === undefined || value === '') return 'N/A';
  const number = Number(value);
  if (Number.isNaN(number)) return 'N/A';
  return `${String.fromCharCode(8377)}${number.toFixed(2)}`;
};

const getProductImage = (product) => {
  if (Array.isArray(product.images)) return product.images[0];
  return product.images;
};

// ─── Skeleton Card ────────────────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
    <Skeleton height={220} />
    <div className="p-3 space-y-2">
      <Skeleton height={12} width="40%" />
      <Skeleton height={16} width="80%" />
      <Skeleton height={18} width="35%" />
    </div>
  </div>
);

// ─── Product Card ─────────────────────────────────────────────────────────────
const ProductCard = ({ product }) => {
  const imageUrl = getProductImage(product);
  const productUrl = product.slug ? `/product/${product.slug}` : '#';

  const salePrice = Number(product.salePrice);
  const regularPrice = Number(product.price);
  const showOriginalPrice =
    !Number.isNaN(regularPrice) && !Number.isNaN(salePrice) && regularPrice > salePrice;

  return (
    <Link
      to={productUrl}
      className="group relative bg-white border border-gray-200 rounded-2xl overflow-hidden
                 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.10)]
                 hover:-translate-y-1 transition-all duration-200"
    >
      <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name || 'Product'}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">
            No image
          </div>
        )}
        {product.isFeatured && (
          <span className="absolute top-3 left-3 bg-white/90 border border-gray-200 rounded-full px-2.5 py-1 text-[11px] font-semibold text-gray-700">
            Featured
          </span>
        )}
      </div>

      <div className="p-3.5">
        <h5 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2 min-h-[2.6em]">
          {product.name || 'Untitled product'}
        </h5>

        <div className="mt-2 flex items-baseline gap-2 flex-wrap">
          <span className="text-base font-bold text-[#088178]">
            {formatPrice(product.salePrice)}
          </span>
          {showOriginalPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center justify-center gap-2 h-9 rounded-lg bg-gray-900 text-white text-xs font-semibold
                        group-hover:bg-[#088178] transition-colors">
          <FaShoppingCart className="text-[11px]" />
          View Product
        </div>
      </div>
    </Link>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllProducts();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Could not load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name?.toLowerCase().includes(q));
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => (a.salePrice ?? a.price ?? 0) - (b.salePrice ?? b.price ?? 0));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (b.salePrice ?? b.price ?? 0) - (a.salePrice ?? a.price ?? 0));
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }

    return result;
  }, [products, search, sortBy]);

  return (
    <SkeletonTheme baseColor="#e4e4e7" highlightColor="#f7f7f8">
      <div className="min-h-screen bg-gray-50">

        {/* ── Page Header Banner ───────────────────────────────────────────── */}
        <section
          className="relative w-full h-[32vh] bg-cover bg-center flex flex-col items-center
                     justify-center text-white text-center px-4"
          style={{ backgroundColor: '#088178' }}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">All Products</h2>
            <p className="mt-2 text-base text-white/85">
              Save more with coupons &amp; up to 60% off!
            </p>
          </div>
        </section>

        {/* ── Filters Bar ──────────────────────────────────────────────────── */}
        <section className="bg-white border-b border-gray-100 px-6 py-4">
          <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-center justify-between">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none
                         focus:border-[#088178] w-full sm:w-64 transition-colors"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none
                         focus:border-[#088178] cursor-pointer"
            >
              <option value="default">Sort By</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>

            {!loading && !error && (
              <span className="text-xs text-gray-400">
                {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
              </span>
            )}
          </div>
        </section>

        {/* ── Products Grid ────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-10">

          {loading && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">{error}</h3>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-5 py-2 bg-[#088178] text-white rounded-xl text-sm font-semibold
                           hover:bg-[#066b61] transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">No products found</h3>
              <p className="text-sm text-gray-400">Try a different search.</p>
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {filtered.map((product, index) => (
                <ProductCard
                  key={product.id || product._id || product.slug || index}
                  product={product}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </SkeletonTheme>
  );
};

export default AllProducts;
