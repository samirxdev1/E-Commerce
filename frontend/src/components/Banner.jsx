// import Button from './Button'

// export default function Example() {
//     return (
//         <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 p-10   font-medium text-sm text-white bg-gray-900 shadow-lg border border-gray-800">
//             {/* Left Side: Text Content */}
//             <div className="text-center sm:text-left sm:pl-12">
//                 <p className="text-lg font-semibold tracking-wide">
//                     Get <span className="text-yellow-400 font-bold">20% OFF</span> on 
//                     <br />
//                     Your First Order Now!
//                 </p>
//             </div>

//             {/* Right Side: Button */}
//             <div className="w-full sm:w-auto flex justify-center sm:justify-end sm:pr-12">
//                 <Button value="Let's Get" target="" />
//             </div>
//         </div>
//     );
// };

import React, { useState, useRef } from "react";
import { Copy, Check, Clock, Tag } from "lucide-react";

/**
 * TicketOfferBanner
 * A coupon/ticket-shaped promo banner for e-commerce sites — now with a
 * richer 4-color palette (emerald / teal / coral / gold) and a handful of
 * small, purposeful animations:
 *  - slow-shifting gradient on the offer panel
 *  - two soft floating color blobs behind the card
 *  - a "live" ping dot on the countdown badge
 *  - a marching-ants dashed divider (the literal "perforation")
 *  - a soft pulse ring around the code input
 *  - a shimmer sweep across the Copy Code button on hover
 *  - a confetti burst + check pop when the code is copied
 * All loops respect prefers-reduced-motion.
 *
 * Usage: <TicketOfferBanner /> — default export, no required props.
 */
export default function TicketOfferBanner() {
  const code = "SEASON40";
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  const confetti = [
    { color: "#FF6B47", tx: -22, ty: -18 },
    { color: "#FFC857", tx: 20, ty: -22 },
    { color: "#239461", tx: -28, ty: 10 },
    { color: "#FBF5E9", tx: 26, ty: 12 },
    { color: "#FFC857", tx: -8, ty: -28 },
    { color: "#FF8B68", tx: 10, ty: 24 },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch (err) {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch (e) {
        /* no-op */
      }
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 sm:p-10 bg-[radial-gradient(circle_at_30%_20%,#F7EFDC,#EFE6D2)]">
      {/* Minimal shim — custom fonts + keyframes Tailwind's utility classes hook into */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=JetBrains+Mono:wght@500;700&display=swap');
        .font-display { font-family: 'Bricolage Grotesque', sans-serif; }
        .font-mono-code { font-family: 'JetBrains Mono', monospace; }

        @keyframes gradientShift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes floatGlow { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(14px,-14px) scale(1.08); } }
        @keyframes popIn { 0% { opacity:0; transform: scale(.94) translateY(10px); } 100% { opacity:1; transform: scale(1) translateY(0); } }
        @keyframes dashMove { to { background-position: 0 -16px; } }
        @keyframes pulseGlow { 0%,100% { box-shadow: 0 0 0 0 rgba(255,107,71,.35); } 50% { box-shadow: 0 0 0 7px rgba(255,107,71,0); } }
        @keyframes checkPop { 0% { transform: scale(.4); opacity:0; } 60% { transform: scale(1.2); opacity:1; } 100% { transform: scale(1); opacity:1; } }
        @keyframes confettiPop { 0% { transform: translate(0,0) scale(1); opacity:1; } 100% { transform: translate(var(--tx),var(--ty)) scale(0); opacity:0; } }
      `}</style>

      <div className="relative w-full max-w-3xl animate-[popIn_0.6s_ease-out] motion-reduce:animate-none">
        {/* floating color blobs behind the ticket */}
        <div className="pointer-events-none absolute -top-10 -left-8 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#FF6B47]/30 blur-3xl animate-[floatGlow_9s_ease-in-out_infinite] motion-reduce:animate-none" />
        <div className="pointer-events-none absolute -bottom-10 -right-8 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#FFC857]/30 blur-3xl animate-[floatGlow_11s_ease-in-out_infinite_reverse] motion-reduce:animate-none" />

        <div className="relative rounded-[28px] overflow-hidden shadow-[0_20px_60px_-15px_rgba(15,61,46,0.45)] transition-transform duration-300 hover:scale-[1.012]">
          {/* Outer cut — left & right edge notches */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#EFE6D2] z-20" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 rounded-full bg-[#EFE6D2] z-20" />

          <div className="flex flex-row">
            {/* LEFT — offer copy */}
            <div className="relative flex-1 px-6 sm:px-9 py-7 sm:py-9 overflow-hidden bg-gradient-to-br from-[#15915F] via-[#0E6B4A] to-[#0A2E22] bg-[length:200%_200%] animate-[gradientShift_8s_ease_infinite] motion-reduce:animate-none">
              {/* faint receipt-paper texture */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[radial-gradient(#FBF5E9_1px,transparent_1px)] bg-[length:14px_14px]" />
              {/* faint tag motif */}
              <Tag className="hidden sm:block pointer-events-none absolute -top-2 right-3 w-16 h-16 text-[#FFC857]/10 rotate-12" strokeWidth={1.5} />

              <div className="relative">
                <span className="inline-flex items-center gap-2 font-mono-code text-[11px] tracking-widest uppercase rounded-full px-3 py-1 bg-gradient-to-r from-[#FF6B47]/25 to-[#FFC857]/25 text-[#FFC18A]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-[#FFC857] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFC857]" />
                  </span>
                  <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
                  Ends Sunday
                </span>

                <h2 className="font-display font-extrabold text-2xl sm:text-4xl leading-[1.08] mt-4 text-[#FBF5E9]">
                  End of Season.
                  <br />
                  Flat{" "}
                  <span className="bg-gradient-to-r from-[#FFC857] to-[#FF6B47] bg-clip-text text-transparent">
                    40%
                  </span>{" "}
                  off everything.
                </h2>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed max-w-sm text-[#FBF5E9]/75">
                  Discount applies automatically at checkout on orders over ₹999.
                  New and returning customers welcome.
                </p>
              </div>
            </div>

            {/* Inner cut — perforated divider + RIGHT code stub */}
            <div className="relative flex flex-col items-center justify-center gap-3 px-4 sm:px-7 py-7 sm:py-9 w-[150px] sm:w-[220px] shrink-0 bg-gradient-to-b from-[#0F3D2E] to-[#0A2E22]">
              {/* animated marching-ants perforation */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[repeating-linear-gradient(to_bottom,#FF6B47_0,#FF6B47_8px,transparent_8px,transparent_16px)] animate-[dashMove_1.1s_linear_infinite] motion-reduce:animate-none" />
              <div className="absolute -left-3 -top-3 w-6 h-6 rounded-full bg-[#EFE6D2] z-20" />
              <div className="absolute -left-3 -bottom-3 w-6 h-6 rounded-full bg-[#EFE6D2] z-20" />

              <span className="font-mono-code text-[11px] tracking-[0.2em] uppercase text-[#FBF5E9]/60">
                Your code
              </span>

              <input
                readOnly
                value={code}
                aria-label="Discount code"
                onFocus={(e) => e.target.select()}
                className="w-full text-center font-mono-code font-bold text-base sm:text-lg tracking-[0.18em] rounded-lg py-2.5 px-2 bg-[#FBF5E9] text-[#0F3D2E] border-2 border-dashed border-[#FF6B47] outline-none cursor-default select-all animate-[pulseGlow_2.4s_ease-in-out_infinite] motion-reduce:animate-none focus-visible:ring-2 focus-visible:ring-[#FF6B47] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F3D2E]"
              />

              <div className="relative w-full">
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-live="polite"
                  className={`group relative w-full overflow-hidden inline-flex items-center justify-center gap-2 font-mono-code text-xs font-bold tracking-widest uppercase rounded-lg py-2.5 transition-all duration-200 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF5E9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F3D2E] ${
                    copied
                      ? "bg-[#155C3F] text-[#FBF5E9]"
                      : "bg-gradient-to-r from-[#D9491F] to-[#B8421E] text-[#FBF5E9] hover:from-[#E0532B] hover:to-[#C2491F]"
                  }`}
                >
                  {/* shimmer sweep */}
                  <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent motion-reduce:hidden" />

                  {copied ? (
                    <>
                      <Check key="check" className="w-4 h-4 animate-[checkPop_0.4s_ease-out] motion-reduce:animate-none" strokeWidth={3} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" strokeWidth={2.5} />
                      Copy code
                    </>
                  )}
                </button>

                {/* confetti burst on copy */}
                {copied && (
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    {confetti.map((c, i) => (
                      <span
                        key={i}
                        className="absolute w-1.5 h-1.5 rounded-full animate-[confettiPop_0.7s_ease-out_forwards] motion-reduce:hidden"
                        style={{
                          backgroundColor: c.color,
                          "--tx": `${c.tx}px`,
                          "--ty": `${c.ty}px`,
                          animationDelay: `${i * 0.03}s`,
                        }}
                      />
                    ))}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}