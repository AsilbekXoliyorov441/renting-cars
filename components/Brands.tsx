import api from "@/utils/api";
import Link from "next/link";
import React from "react";

const Brands = async () => {
  const { data: brands } = await api({ url: "brands" });

  return (
    <section className="py-20 bg-[#0f1117]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="w-8 h-[2px] bg-yellow-400" />
          <p className="uppercase tracking-[0.3em] text-xs text-yellow-400 font-semibold">
            Hamkorlar
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="text-4xl md:text-5xl font-black leading-tight text-white">
            Eng yaxshi
            <br />
            <span className="text-yellow-400">brendlar</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
            Dunyoning eng nufuzli avtomobil brendlari bilan hamkorlikda premium
            ijara xizmatini taqdim etamiz.
          </p>
        </div>

        {/* Brands grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands?.map((brand: { id: string; name: string; logo: string }) => (
            <Link href={`/brand/${brand?.id}`}
              key={brand.id}
              className="group relative bg-[#181c27] border border-white/6 rounded-2xl p-6 flex flex-col items-center gap-4 hover:border-yellow-400/40 hover:bg-[#1e2235] transition-all duration-300 cursor-pointer"
            >
              {/* Logo */}
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center p-2 group-hover:bg-white/10 transition-colors">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>

              {/* Name */}
              <p className="text-xs font-semibold text-gray-400 group-hover:text-white transition-colors text-center tracking-wide">
                {brand.name}
              </p>

              {/* Hover accent line */}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-yellow-400 rounded-full group-hover:w-1/2 transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Bottom divider */}
        <div className="mt-16 flex items-center gap-4">
          <div className="flex-1 h-px bg-white/6" />
          <span className="text-xs text-gray-600 uppercase tracking-widest">
            {brands?.length} ta brend
          </span>
          <div className="flex-1 h-px bg-white/6" />
        </div>
      </div>
    </section>
  );
};

export default Brands;
