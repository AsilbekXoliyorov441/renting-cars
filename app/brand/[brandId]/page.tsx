import api from "@/utils/api";
import Header from "@/components/Header";
import Link from "next/link";
import React from "react";

function formatPrice(price: number) {
  return price?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

type Car = {
  id: string;
  model: string;
  year: number;
  price_per_day: number;
  transmission: string;
  fuel_type: string;
  seats: number;
  horsepower: number;
  images: string[] | null;
  is_available: boolean;
  city: string;
  mileage: number;
};

const BrandSinglePage = async ({
  params,
}: {
  params: Promise<{ brandId: string }>;
}) => {
  const { brandId } = await params;
  const { data: brandsData } = await api({ url: "brands_with_cars" });

  const brandSingle = brandsData?.find((el: any) => el.id === brandId);
  const brandCars: Car[] = brandSingle?.brand_cars || [];

  return (
    <div className="min-h-screen bg-[#0f1117] text-white">
      <Header />

      {/* ── HERO BANNER ── */}
      <div className="relative h-[280px] w-full overflow-hidden bg-[#181c27] border-b border-white/6">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        {brandSingle?.logo && (
          <div
            className="absolute right-0 top-0 h-full w-1/2 opacity-5"
            style={{
              backgroundImage: `url(${brandSingle.logo})`,
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center right",
            }}
          />
        )}
        <div className="relative z-10 h-full flex flex-col justify-center max-w-[1200px] mx-auto px-6">
          <div className="flex items-center gap-5 mb-4">
            {brandSingle?.logo && (
              <div className="w-16 h-16 rounded-xl bg-white/10 border border-white/10 p-3 flex items-center justify-center">
                <img
                  src={brandSingle.logo}
                  alt={brandSingle.name}
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-1">
                Premium Brend
              </p>
              <h1 className="text-4xl md:text-5xl font-black">
                {brandSingle?.name}
              </h1>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            {brandCars.length} ta avtomobil mavjud
          </p>
        </div>
      </div>

      {/* ── CARS GRID ── */}
      <div className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="flex items-center gap-4 mb-10">
          <span className="w-8 h-[2px] bg-yellow-400" />
          <p className="uppercase tracking-[0.3em] text-xs text-yellow-400 font-semibold">
            Mavjud mashinalar
          </p>
        </div>

        {brandCars.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <svg
                width="28"
                height="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
                className="text-gray-600"
              >
                <path d="M3 13l2-5h14l2 5" />
                <rect x="2" y="13" width="20" height="6" rx="2" />
                <circle cx="7" cy="19" r="2" />
                <circle cx="17" cy="19" r="2" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm">
              Bu brendda hozircha mashina yo'q
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brandCars.map((car) => (
              <Link href={`/cars/${car.id}`} key={car.id} className="group">
                <div className="bg-[#181c27] border border-white/6 rounded-2xl overflow-hidden hover:border-yellow-400/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40">
                  {/* Image */}
                  <div className="relative h-48 bg-zinc-800 overflow-hidden">
                    {car.images?.[0] ? (
                      <img
                        src={car.images[0]}
                        alt={car.model}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900">
                        <svg
                          width="48"
                          height="48"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1"
                          viewBox="0 0 24 24"
                          className="text-zinc-700"
                        >
                          <path d="M3 13l2-5h14l2 5" />
                          <rect x="2" y="13" width="20" height="6" rx="2" />
                          <circle cx="7" cy="19" r="2" />
                          <circle cx="17" cy="19" r="2" />
                        </svg>
                      </div>
                    )}
                    {/* Availability */}
                    <span
                      className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide ${
                        car.is_available
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : "bg-red-500/20 text-red-400 border border-red-500/30"
                      }`}
                    >
                      {car.is_available ? "● Mavjud" : "● Band"}
                    </span>
                    {/* Year badge */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 text-gray-300 backdrop-blur-sm">
                      {car.year}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-black group-hover:text-yellow-400 transition-colors">
                        {car.model}
                      </h3>
                      <div className="text-right">
                        <p className="text-yellow-400 font-black text-lg leading-none">
                          {formatPrice(car.price_per_day)}
                        </p>
                        <p className="text-[10px] text-gray-500 mt-0.5">
                          so'm/kun
                        </p>
                      </div>
                    </div>

                    {/* Specs row */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 pt-3 border-t border-white/6">
                      <span className="flex items-center gap-1.5">
                        <svg
                          width="12"
                          height="12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                        </svg>
                        {car.seats} ta
                      </span>
                      <span className="flex items-center gap-1.5">
                        <svg
                          width="12"
                          height="12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="12" r="3" />
                          <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12" />
                        </svg>
                        {car.transmission}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <svg
                          width="12"
                          height="12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path d="M3 6h18M3 12h18M3 18h18" />
                        </svg>
                        {car.fuel_type}
                      </span>
                      {car.horsepower && (
                        <span className="ml-auto text-yellow-400/70 font-semibold">
                          {car.horsepower} HP
                        </span>
                      )}
                    </div>

                    <button className="w-full py-2.5 rounded-xl bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-xs font-bold tracking-wide hover:bg-yellow-400 hover:text-black transition-all duration-200">
                      Batafsil ko'rish
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandSinglePage;
