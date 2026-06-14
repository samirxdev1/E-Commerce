import React, { useEffect, useState, useRef, useCallback } from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import getAllProducts from '../api/get_all_products';

/* ── Skeleton card shown while loading ── */
const CardSkeleton = () => (
  <div className="featured-card skeleton-card">
    <Skeleton height={200} borderRadius={10} />
    <Skeleton height={22} width="70%" style={{ marginTop: 12 }} />
    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
      <Skeleton height={16} width={70} />
      <Skeleton height={14} width={50} />
    </div>
  </div>
);

/* ── Main Component ── */
const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visible, setVisible] = useState(3);   // responsive visible count
  const intervalRef = useRef(null);
  const touchStartX = useRef(null);
  const INTERVAL = 3000;

  /* ── Responsive: update visible count on resize ── */
  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 480) setVisible(1);
      else if (window.innerWidth < 768) setVisible(2);
      else setVisible(3);
    };
    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  /* ── Fetch & filter featured products ── */
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        const featured = data.filter((p) => p.isFeatured === true);
        setProducts(featured);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const total = products.length;
  const maxIndex = Math.max(total - visible, 0);

  // Clamp current if visible count changes
  useEffect(() => {
    setCurrent((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const next = useCallback(() => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  /* ── Auto-slide ── */
  useEffect(() => {
    if (isPaused || total === 0) return;
    intervalRef.current = setInterval(next, INTERVAL);
    return () => clearInterval(intervalRef.current);
  }, [isPaused, next, total]);

  const goTo = (index) => setCurrent(index);

  const slidePercent = maxIndex > 0 ? (current / maxIndex) * 100 : 0;

  /* ── Touch / swipe support ── */
  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    touchStartX.current = null;
  };

  const GAP = 16; // px gap between cards

  return (
    <>
      <style>{`
        /* ── Section ── */
        .featured-section {
          padding: 48px 16px;
          background: #f3f4f6;
          box-sizing: border-box;
        }
        @media (min-width: 640px) {
          .featured-section { padding: 48px 24px; }
        }

        /* ── Header ── */
        .featured-header {
          text-align: center;
          margin-bottom: 32px;
        }
        .featured-header h1 {
          font-size: 1.6rem;
          font-weight: 700;
          color: #1f2937;
          letter-spacing: -0.5px;
        }
        @media (min-width: 640px) {
          .featured-header h1 { font-size: 2rem; }
        }
        .featured-header p {
          color: #6b7280;
          font-size: 0.875rem;
          margin-top: 4px;
        }

        /* ── Carousel wrapper ── */
        .carousel-wrapper {
          position: relative;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 12px;
        }
        @media (min-width: 640px) {
          .carousel-wrapper { padding: 0 28px; }
        }
        .carousel-track-outer {
          overflow: hidden;
          border-radius: 16px;
        }
        .carousel-track {
          display: flex;
          gap: ${GAP}px;
          transition: transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          will-change: transform;
        }

        /* ── Product card ── */
        .featured-card {
          flex-shrink: 0;
          background: #ffffff;
          border-radius: 14px;
          padding: 14px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
          box-sizing: border-box;
        }
        .featured-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 28px rgba(0,0,0,0.12);
        }
        .featured-card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 10px;
          display: block;
        }
        @media (min-width: 640px) {
          .featured-card img { height: 200px; }
        }
        .featured-card .card-name {
          font-size: 0.95rem;
          font-weight: 600;
          color: #111827;
          margin-top: 10px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .featured-card .card-prices {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 5px;
        }
        .card-prices .sale {
          font-size: 0.9rem;
          font-weight: 700;
          color: #111827;
        }
        .card-prices .original {
          font-size: 0.75rem;
          color: #9ca3af;
          text-decoration: line-through;
        }

        /* ── Arrow buttons ── */
        .arrow-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          transition: background 0.2s, transform 0.2s;
          padding: 0;
        }
        @media (min-width: 640px) {
          .arrow-btn { width: 44px; height: 44px; }
        }
        .arrow-btn:hover {
          background: #f3f4f6;
          transform: translateY(-50%) scale(1.1);
        }
        .arrow-btn svg {
          width: 16px;
          height: 16px;
          stroke: #374151;
        }
        @media (min-width: 640px) {
          .arrow-btn svg { width: 18px; height: 18px; }
        }
        .arrow-left  { left: -4px; }
        .arrow-right { right: -4px; }
        @media (min-width: 640px) {
          .arrow-left  { left: -6px; }
          .arrow-right { right: -6px; }
        }

        /* ── Dot indicators ── */
        .dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 20px;
          flex-wrap: wrap;
          padding: 0 8px;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #d1d5db;
          border: none;
          cursor: pointer;
          transition: background 0.3s, transform 0.3s, width 0.3s;
          padding: 0;
          flex-shrink: 0;
        }
        .dot.active {
          background: #374151;
          width: 22px;
          border-radius: 4px;
          transform: none;
        }

        /* ── Progress bar ── */
        .progress-bar-track {
          height: 3px;
          background: #e5e7eb;
          border-radius: 99px;
          margin-top: 16px;
          max-width: 160px;
          margin-left: auto;
          margin-right: auto;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          background: #374151;
          border-radius: 99px;
          transition: width 0.45s ease;
        }

        /* ── Empty state ── */
        .no-products {
          text-align: center;
          color: #9ca3af;
          padding: 40px 0;
          font-size: 0.9rem;
        }
      `}</style>

      <SkeletonTheme baseColor="#e5e7eb" highlightColor="#f3f4f6">
        <section className="featured-section">

          {/* Header */}
          <div className="featured-header">
            <h1>Featured Products</h1>
            <p>Handpicked top products for you</p>
          </div>

          {/* Skeleton loading */}
          {loading && (
            <div className="carousel-wrapper">
              <div className="carousel-track-outer">
                <div className="carousel-track">
                  {Array.from({ length: visible }).map((_, i) => (
                    <div
                      key={i}
                      className="featured-card"
                      style={{ width: `calc((100% - ${GAP * (visible - 1)}px) / ${visible})` }}
                    >
                      <Skeleton height={200} borderRadius={10} />
                      <Skeleton height={22} width="70%" style={{ marginTop: 12 }} />
                      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                        <Skeleton height={16} width={70} />
                        <Skeleton height={14} width={50} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Empty state */}
          {!loading && products.length === 0 && (
            <div className="no-products"><p>No featured products found.</p></div>
          )}

          {/* Carousel */}
          {!loading && products.length > 0 && (
            <>
              <div
                className="carousel-wrapper"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {/* Prev arrow */}
                <button className="arrow-btn arrow-left" onClick={prev} aria-label="Previous">
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Track */}
                <div className="carousel-track-outer">
                  <div
                    className="carousel-track"
                    style={{
                      transform: `translateX(calc(-${current} * (100% / ${visible}) - ${current} * (${GAP}px / ${visible})))`,
                    }}
                  >
                    {products.map((product) => {
                      const imageUrl = Array.isArray(product.images)
                        ? product.images[0]
                        : product.images;
                      return (
                        <div
                          key={product.id}
                          className="featured-card"
                          style={{ width: `calc((100% - ${GAP * (visible - 1)}px) / ${visible})` }}
                        >
                          <img src={imageUrl} alt={product.name} />
                          <p className="card-name">{product.name}</p>
                          <div className="card-prices">
                            <span className="sale">
                              ₹{product.salePrice != null ? Number(product.salePrice).toFixed(2) : 'N/A'}
                            </span>
                            <span className="original">
                              ₹{product.price != null ? Number(product.price).toFixed(2) : 'N/A'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Next arrow */}
                <button className="arrow-btn arrow-right" onClick={next} aria-label="Next">
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Dots */}
              <div className="dots">
                {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                  <button
                    key={i}
                    className={`dot ${i === current ? 'active' : ''}`}
                    onClick={() => goTo(i)}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

              {/* Progress bar */}
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${slidePercent}%` }} />
              </div>
            </>
          )}

        </section>
      </SkeletonTheme>
    </>
  );
};

export default Home;