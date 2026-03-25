"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

function getYoutubeEmbed(url: string) {
  if (!url) return "";
  const params =
    "?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1";

  if (url.includes("/shorts/")) {
    const id = url.split("/shorts/")[1].split("?")[0];
    return `https://www.youtube.com/embed/${id}${params}&playlist=${id}`;
  }
  if (url.includes("watch?v=")) {
    const id = url.split("v=")[1].split("&")[0];
    return `https://www.youtube.com/embed/${id}${params}&playlist=${id}`;
  }
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1].split("?")[0];
    return `https://www.youtube.com/embed/${id}${params}&playlist=${id}`;
  }
  if (url.includes("youtube.com/embed/")) return url;
  return "";
}

type Car = {
  id: string;
  model: string;
  brand_id: string;
  year: number;
  price_per_day: number;
  price_per_week: number;
  price_per_month: number;
  transmission: string;
  fuel_type: string;
  seats: number;
  horsepower: number;
  videos: string[] | null;
  images: string[] | null;
  description: string;
  city: string;
  is_available: boolean;
};

interface HeroSliderProps {
  cars: Car[];
}

export default function HeroSlider({ cars }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const slideTo = useCallback(
    (index: number, dir: "next" | "prev" = "next") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 500);
    },
    [animating],
  );

  const next = useCallback(() => {
    slideTo((current + 1) % cars.length, "next");
  }, [current, cars.length, slideTo]);

  const prev = useCallback(() => {
    slideTo((current - 1 + cars.length) % cars.length, "prev");
  }, [current, cars.length, slideTo]);

  // Auto-advance every 8s
  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, [next]);

  const car = cars[current];
  const video = getYoutubeEmbed(car?.videos?.[0] || "");
  const image = car?.images?.[0] || "";

  const formatPrice = (price: number) =>
    price?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  return (
    <div className="relative h-screen w-full overflow-hidden text-white">
      {/* ── BACKGROUNDS ── */}
      {cars.map((c, i) => {
        const vid = getYoutubeEmbed(c.videos?.[0] || "");
        const img = c.images?.[0] || "";
        const isActive = i === current;

        return (
          <div
            key={c.id}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: isActive ? 1 : 0, zIndex: isActive ? 1 : 0 }}
          >
            {vid && isActive ? (
              <iframe
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                  width: "177.78vh",
                  height: "56.25vw",
                  minWidth: "100%",
                  minHeight: "100%",
                }}
                src={vid}
                allow="autoplay; encrypted-media"
              />
            ) : img ? (
              <div
                className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[8000ms]"
                style={{
                  backgroundImage: `url(${img})`,
                  transform: isActive ? "scale(1.05)" : "scale(1)",
                }}
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900" />
            )}
          </div>
        );
      })}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25 z-[2]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/10 to-transparent z-[2]" />

      {/* ── CONTENT ── */}
      <div className="relative z-10 h-full flex flex-col max-w-[1200px] mx-auto px-6">
        {/* Main content */}
        <div className="flex-1 flex flex-col justify-center">
          {/* Badge */}
          <div
            className="flex items-center gap-2 mb-5 transition-all duration-500"
            style={{
              opacity: animating ? 0 : 1,
              transform: animating
                ? direction === "next"
                  ? "translateX(-20px)"
                  : "translateX(20px)"
                : "translateX(0)",
            }}
          >
            <span className="w-6 h-[2px] bg-yellow-400" />
            <p className="uppercase tracking-[0.25em] text-xs text-yellow-400 font-semibold">
              {car?.city} · {car?.year}
            </p>
          </div>

          {/* Car name */}
          <h1
            className="text-6xl md:text-8xl font-black leading-none mb-2 drop-shadow-xl transition-all duration-500"
            style={{
              opacity: animating ? 0 : 1,
              transform: animating
                ? direction === "next"
                  ? "translateX(-30px)"
                  : "translateX(30px)"
                : "translateX(0)",
              transitionDelay: "50ms",
            }}
          >
            {car?.model}
          </h1>
          <p
            className="text-2xl md:text-3xl font-light text-yellow-400 mb-6 transition-all duration-500"
            style={{
              opacity: animating ? 0 : 1,
              transform: animating
                ? direction === "next"
                  ? "translateX(-30px)"
                  : "translateX(30px)"
                : "translateX(0)",
              transitionDelay: "80ms",
            }}
          >
            {car?.transmission} · {car?.fuel_type} · {car?.horsepower} HP
          </p>

          {/* Description */}
          <p
            className="max-w-[480px] text-gray-300 text-sm leading-relaxed mb-8 transition-all duration-500"
            style={{
              opacity: animating ? 0 : 1,
              transform: animating ? "translateY(10px)" : "translateY(0)",
              transitionDelay: "100ms",
            }}
          >
            {car?.description?.slice(0, 120)}...
          </p>

          {/* Price + buttons */}
          <div
            className="flex flex-wrap items-center gap-6 mb-8 transition-all duration-500"
            style={{
              opacity: animating ? 0 : 1,
              transitionDelay: "120ms",
            }}
          >
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                Kunlik narx
              </p>
              <p className="text-3xl font-black text-white">
                {formatPrice(car?.price_per_day)}
                <span className="text-base font-normal text-gray-400 ml-1">
                  so'm
                </span>
              </p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                Haftalik
              </p>
              <p className="text-lg font-bold text-gray-300">
                {formatPrice(car?.price_per_week)} so'm
              </p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                Oylik
              </p>
              <p className="text-lg font-bold text-gray-300">
                {formatPrice(car?.price_per_month)} so'm
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="bg-yellow-400 text-black px-8 py-3.5 rounded-full font-bold text-sm tracking-wide hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-400/30">
              Ijaraga olish
            </button>
            <Link href={`/cars/${car?.id}`} className="border border-white/50 text-white px-8 py-3.5 rounded-full text-sm tracking-wide hover:bg-white/10 transition-colors backdrop-blur-sm">
              Batafsil
            </Link>
          </div>

          {/* Quick specs */}
          <div
            className="flex gap-6 mt-10 transition-all duration-500"
            style={{ opacity: animating ? 0 : 1, transitionDelay: "150ms" }}
          >
            {[
              { icon: "🪑", label: "O'rindiqlar", value: `${car?.seats} ta` },
              { icon: "⛽", label: "Yoqilg'i", value: car?.fuel_type },
              { icon: "⚙️", label: "Uzatma", value: car?.transmission },
            ].map((spec) => (
              <div key={spec.label} className="flex items-center gap-2">
                <span className="text-lg">{spec.icon}</span>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                    {spec.label}
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {spec.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── PAGINATION ── */}
        <div className="flex items-center gap-3 mb-6">
          {cars.map((_, i) => (
            <button
              key={i}
              onClick={() => slideTo(i, i > current ? "next" : "prev")}
              className="relative h-[3px] rounded-full overflow-hidden transition-all duration-300"
              style={{
                width: i === current ? 40 : 16,
                background: "rgba(255,255,255,0.3)",
              }}
            >
              {i === current && (
                <span
                  className="absolute inset-0 bg-yellow-400 origin-left"
                  style={{ animation: "progress 8s linear forwards" }}
                />
              )}
            </button>
          ))}
          <span className="ml-2 text-xs text-gray-400 font-mono">
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(cars.length).padStart(2, "0")}
          </span>
        </div>

        {/* ── BOOKING BAR ── */}
        <div className="pb-8">
          <div className="bg-black/70 backdrop-blur-md border border-white/10 rounded-2xl flex flex-wrap items-stretch divide-x divide-white/10 overflow-hidden">
            {[
              { label: "Mashina turi", placeholder: "Turni tanlang" },
              { label: "Olib ketish joyi", placeholder: "Manzilni tanlang" },
              { label: "Olib ketish sanasi", placeholder: "Sana qo'shing" },
              { label: "Qaytarish joyi", placeholder: "Manzilni tanlang" },
              { label: "Qaytarish sanasi", placeholder: "Sana qo'shing" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex-1 min-w-[120px] px-5 py-4 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <p className="text-[10px] uppercase tracking-widest text-yellow-400 font-semibold mb-1">
                  {item.label}
                </p>
                <p className="text-sm text-gray-400">{item.placeholder}</p>
              </div>
            ))}
            <button className="bg-yellow-400 text-black px-7 font-bold text-sm hover:bg-yellow-300 transition-colors flex items-center gap-2 shrink-0">
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
              Qidirish
            </button>
          </div>
        </div>
      </div>

      {/* ── PREV / NEXT ARROWS ── */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            d="M15 18l-6-6 6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            d="M9 18l6-6-6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Availability badge */}
      <div className="absolute top-28 right-6 z-20">
        <span
          className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wide ${
            car?.is_available
              ? "bg-green-500/20 text-green-400 border border-green-500/30"
              : "bg-red-500/20 text-red-400 border border-red-500/30"
          }`}
        >
          {car?.is_available ? "● Mavjud" : "● Band"}
        </span>
      </div>

      <style>{`
        @keyframes progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
