import { useCallback, useEffect, useRef, useState } from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Link } from 'react-router-dom';
import getAllProducts from '../api/get_all_products';




const GAP = 20;
const SLIDE_INTERVAL = 3500;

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

const FeaturedCardSkeleton = ({ visible }) => (
  <div className="featured-carousel-track" style={{ gap: `${GAP}px` }}>
    {Array.from({ length: visible }).map((_, index) => (
      <article
        key={index}
        className="featured-product-card featured-product-card--skeleton"
        style={{ '--visible-items': visible, '--item-gap': `${GAP}px` }}
      >
        <Skeleton height="100%" borderRadius={8} className="featured-image-skeleton" />
        <div className="featured-card-body">
          <Skeleton height={18} width="84%" />
          <Skeleton height={14} width="52%" />
          <Skeleton height={36} borderRadius={8} style={{ marginTop: 8 }} />
        </div>
      </article>
    ))}
  </div>
);

const Card = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visible, setVisible] = useState(3);
  const touchStartX = useRef(null);

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 640) setVisible(1);
      else if (window.innerWidth < 1024) setVisible(2);
      else setVisible(3);
    };

    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        const featuredProducts = Array.isArray(data)
          ? data.filter((product) => product.isFeatured === true)
          : [];

        setProducts(featuredProducts);
      } catch (error) {
        console.error('Error fetching featured products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const total = products.length;
  const maxIndex = Math.max(total - visible, 0);
  const canSlide = maxIndex > 0;
  const activeIndex = Math.min(current, maxIndex);

  const next = useCallback(() => {
    if (!canSlide) return;
    setCurrent((previous) => (previous >= maxIndex ? 0 : previous + 1));
  }, [canSlide, maxIndex]);

  const prev = useCallback(() => {
    if (!canSlide) return;
    setCurrent((previous) => (previous <= 0 ? maxIndex : previous - 1));
  }, [canSlide, maxIndex]);

  useEffect(() => {
    if (isPaused || !canSlide) return undefined;

    const intervalId = window.setInterval(next, SLIDE_INTERVAL);
    return () => window.clearInterval(intervalId);
  }, [canSlide, isPaused, next]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const diff = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) next();
      else prev();
    }

    touchStartX.current = null;
  };

  return (
    <>
      <style>{`
        .featured-section {
          background: linear-gradient(180deg, #ffffff 0%, #f7f7f8 100%);
          box-sizing: border-box;
          padding: 64px 16px 72px;
        }

        .featured-shell {
          margin: 0 auto;
          max-width: 1180px;
        }

        .featured-header {
          align-items: end;
          display: flex;
          gap: 20px;
          justify-content: space-between;
          margin-bottom: 26px;
        }

        .featured-header h2 {
          color: #18181b;
          font-size: clamp(1.55rem, 2.5vw, 2.3rem);
          font-weight: 750;
          line-height: 1.1;
          margin: 0;
        }

        .featured-header p {
          color: #71717a;
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 8px 0 0;
          max-width: 520px;
        }

        .featured-count {
          border: 1px solid #e4e4e7;
          border-radius: 999px;
          color: #52525b;
          flex: 0 0 auto;
          font-size: 0.85rem;
          font-weight: 600;
          padding: 8px 14px;
        }

        .featured-carousel {
          position: relative;
        }

        .featured-viewport {
          overflow: hidden;
          padding: 4px;
        }

        .featured-carousel-track {
          display: flex;
          transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .featured-product-card {
          background: #ffffff;
          border: 1px solid #e4e4e7;
          border-radius: 8px;
          box-shadow: 0 18px 40px rgba(24, 24, 27, 0.08);
          color: inherit;
          display: flex;
          flex: 0 0 calc((100% - (var(--item-gap) * (var(--visible-items) - 1))) / var(--visible-items));
          flex-direction: column;
          min-width: 0;
          overflow: hidden;
          text-decoration: none;
          transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
        }

        .featured-product-card:hover {
          border-color: #c7c7cc;
          box-shadow: 0 22px 52px rgba(24, 24, 27, 0.13);
          transform: translateY(-3px);
        }

        .featured-image-wrap {
          aspect-ratio: 4 / 3;
          background: #f4f4f5;
          overflow: hidden;
          position: relative;
        }

        .featured-image-wrap img {
          display: block;
          height: 100%;
          object-fit: cover;
          transition: transform 260ms ease;
          width: 100%;
        }

        .featured-product-card:hover .featured-image-wrap img {
          transform: scale(1.04);
        }

        .featured-badge {
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(228, 228, 231, 0.9);
          border-radius: 999px;
          color: #27272a;
          font-size: 0.74rem;
          font-weight: 700;
          left: 12px;
          padding: 5px 9px;
          position: absolute;
          top: 12px;
        }

        .featured-card-body {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 12px;
          padding: 16px;
        }

        .featured-product-name {
          color: #18181b;
          display: -webkit-box;
          font-size: 1rem;
          font-weight: 700;
          line-height: 1.35;
          margin: 0;
          min-height: 2.7em;
          overflow: hidden;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }

        .featured-price-row {
          align-items: baseline;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: auto;
        }

        .featured-sale-price {
          color: #111827;
          font-size: 1.05rem;
          font-weight: 800;
        }

        .featured-original-price {
          color: #a1a1aa;
          font-size: 0.84rem;
          font-weight: 600;
          text-decoration: line-through;
        }

        .featured-card-action {
          align-items: center;
          background: #18181b;
          border-radius: 9px;
          color: #ffffff;
          display: flex;
          font-size: 0.9rem;
          font-weight: 700;
          height: 40px;
          justify-content: center;
          margin-top: 2px;
        }
        .featured-product-card:hover .featured-card-action {
          background: #088178;
        }

        .featured-arrow {
          align-items: center;
          background: #ffffff;
          border: 1px solid #dedee3;
          border-radius: 999px;
          box-shadow: 0 14px 30px rgba(24, 24, 27, 0.14);
          color: #18181b;
          cursor: pointer;
          display: flex;
          height: 42px;
          justify-content: center;
          padding: 0;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          transition: background 180ms ease, opacity 180ms ease, transform 180ms ease;
          width: 42px;
          z-index: 2;
        }

        .featured-arrow:hover {
          background: #f4f4f5;
          transform: translateY(-50%) scale(1.05);
        }

        .featured-arrow:disabled {
          cursor: default;
          opacity: 0.35;
          pointer-events: none;
        }

        .featured-arrow svg {
          height: 18px;
          stroke: currentColor;
          width: 18px;
        }

        .featured-arrow--left {
          left: -14px;
        }

        .featured-arrow--right {
          right: -14px;
        }

        .featured-dots {
          display: flex;
          gap: 8px;
          justify-content: center;
          margin-top: 24px;
        }

        .featured-dot {
          background: #d4d4d8;
          border: 0;
          border-radius: 999px;
          cursor: pointer;
          height: 8px;
          padding: 0;
          transition: background 180ms ease, width 180ms ease;
          width: 8px;
        }

        .featured-dot.active {
          background: #18181b;
          width: 28px;
        }

        .featured-empty {
          background: #ffffff;
          border: 1px dashed #d4d4d8;
          border-radius: 8px;
          color: #71717a;
          font-size: 0.95rem;
          padding: 42px 16px;
          text-align: center;
        }

        .featured-image-skeleton {
          aspect-ratio: 4 / 3;
          display: block;
        }

        .featured-product-card--skeleton {
          cursor: default;
        }

        @media (max-width: 767px) {
          .featured-section {
            padding: 48px 14px 56px;
          }

          .featured-header {
            align-items: flex-start;
            flex-direction: column;
            gap: 12px;
          }

          .featured-count {
            display: none;
          }

          .featured-arrow {
            height: 38px;
            width: 38px;
          }

          .featured-arrow--left {
            left: 2px;
          }

          .featured-arrow--right {
            right: 2px;
          }

          .featured-card-body {
            padding: 14px;
          }
        }
      `}</style>

      <SkeletonTheme baseColor="#e4e4e7" highlightColor="#f7f7f8">
        <section className="featured-section">
          <div className="featured-shell">
            <div className="featured-header">
              <div>
                <h2>Featured Products</h2>
                <p>Handpicked sports essentials with sharp pricing and standout quality.</p>
              </div>
              {!loading && products.length > 0 && (
                <span className="featured-count">{products.length} featured</span>
              )}
            </div>

            {loading && (
              <div className="featured-viewport" aria-label="Loading featured products">
                <FeaturedCardSkeleton visible={visible} />
              </div>
            )}

            {!loading && products.length === 0 && (
              <div className="featured-empty">No featured products found.</div>
            )}

            {!loading && products.length > 0 && (
              <>
                <div
                  className="featured-carousel"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  <button
                    aria-label="Previous featured products"
                    className="featured-arrow featured-arrow--left"
                    disabled={!canSlide}
                    onClick={prev}
                    type="button"
                  >
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth="2.4">
                      <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <div className="featured-viewport">
                    <div
                      className="featured-carousel-track"
                      style={{
                        gap: `${GAP}px`,
                        transform: `translateX(calc(-${activeIndex} * ((100% - ${GAP * (visible - 1)}px) / ${visible} + ${GAP}px)))`,
                      }}
                    >
                      {products.map((product, index) => {
                        const imageUrl = getProductImage(product);
                        const productKey = product.id || product._id || product.slug || index;
                        const productUrl = product.slug ? `/product/${product.slug}` : '/products';
                        const salePrice = Number(product.salePrice);
                        const regularPrice = Number(product.price);
                        const showOriginalPrice =
                          !Number.isNaN(regularPrice) &&
                          !Number.isNaN(salePrice) &&
                          regularPrice > salePrice;

                        return (
                          <Link
                            className="featured-product-card"
                            key={productKey}
                            style={{ '--visible-items': visible, '--item-gap': `${GAP}px` }}
                            to={productUrl}
                          >
                            <div className="featured-image-wrap">
                              {imageUrl ? (
                                <img src={imageUrl} alt={product.name || 'Featured product'} loading="lazy" />
                              ) : (
                                <Skeleton height="100%" />
                              )}
                              <span className="featured-badge">Featured</span>
                            </div>

                            <div className="featured-card-body">
                              <h3 className="featured-product-name">{product.name || 'Untitled product'}</h3>

                              <div className="featured-price-row">
                                <span className="featured-sale-price">{formatPrice(product.salePrice)}</span>
                                {showOriginalPrice && (
                                  <span className="featured-original-price">{formatPrice(product.price)}</span>
                                )}
                              </div>

                              <span className="featured-card-action">View Product</span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    aria-label="Next featured products"
                    className="featured-arrow featured-arrow--right"
                    disabled={!canSlide}
                    onClick={next}
                    type="button"
                  >
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth="2.4">
                      <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                {canSlide && (
                  <div className="featured-dots" aria-label="Featured product slides">
                    {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                      <button
                        aria-label={`Go to featured slide ${index + 1}`}
                        className={`featured-dot ${index === activeIndex ? 'active' : ''}`}
                        key={index}
                        onClick={() => setCurrent(index)}
                        type="button"
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </SkeletonTheme>
    </>
  );
};

export default Card;
