import api from "@/utils/api";
import Header from "@/components/Header";
import PurchaseBtn from "@/components/PurchaseBtn";

function formatPrice(price: number) {
  return price?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

const specs = (car: any) => [
  {
    icon: (
      <svg
        width="18"
        height="18"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="3" y="7" width="18" height="10" rx="2" />
        <path d="M7 7V5a2 2 0 012-2h6a2 2 0 012 2v2" />
      </svg>
    ),
    label: "Eshiklar",
    value: car?.doors ?? "—",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
    label: "O'rindiqlar",
    value: car?.seats ?? "—",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
      </svg>
    ),
    label: "Uzatma",
    value: car?.transmission ?? "—",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M20 7h-3a2 2 0 00-2 2v9" />
        <path d="M4 7h3a2 2 0 012 2v9" />
        <rect x="9" y="3" width="6" height="5" rx="1" />
        <path d="M9 18h6" />
      </svg>
    ),
    label: "Yuk joyi",
    value: car?.doors ? `${car.doors} ta` : "—",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    label: "Konditsioner",
    value: car?.air_conditioning ? "Ha" : "Yo'q",
  },
  {
    icon: (
      <svg
        width="18"
        height="18"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    label: "Min. yosh",
    value: "25",
  },
];

const conditions = [
  {
    title: "Shartnoma va ilovalar",
    content:
      "Ijaraga olishda shaxsni tasdiqlovchi hujjat va haydovchilik guvohnomasi taqdim etilishi shart. Shartnoma ikki nusxada tuziladi va har ikkala tomon imzolaydi.",
  },
  {
    title: "Haydovchilik guvohnomasi va yosh",
    content:
      "Haydovchi kamida 25 yoshda bo'lishi va kamida 2 yillik haydovchilik tajribasiga ega bo'lishi kerak. Xorijiy fuqarolar uchun xalqaro haydovchilik guvohnomasi talab qilinadi.",
  },
  {
    title: "Narxlar va to'lovlar",
    content:
      "Ijara narxi kunlik asosda hisoblanadi. Kafolat depoziti shartnoma tuzilganda to'lanadi va mashina qaytarilganda qaytarib beriladi. Yoqilg'i xarajatlari mijoz tomonidan qoplanadi.",
  },
];

const CarsSinglePage = async ({
  params,
}: {
  params: Promise<{ carsId: string }>;
}) => {
  const { carsId } = await params;
  const { data: cars } = await api({ url: `cars` });
  const { data: users } = await api({ url: `users` });
  console.log(users);

  const car = cars?.find((el: any) => el.id === carsId);

  const heroImage = car?.images?.[0] || "";

  return (
    <div className="min-h-screen bg-[#0f1117] text-white">
      <Header />

      {/* ── HERO ── */}
      <div className="relative h-[420px] w-full overflow-hidden">
        {heroImage ? (
          <img
            src={heroImage}
            alt={car?.model}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1117] via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

        {/* Hero text */}
        <div className="relative z-10 h-full flex flex-col justify-end max-w-[1200px] mx-auto px-6 pb-10">
          <p className="uppercase tracking-[0.3em] text-xs text-yellow-400 font-semibold mb-2">
            Premium Cars
          </p>
          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            {car?.model || "Mashina topilmadi"}
          </h1>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="max-w-[1200px] mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
        {/* LEFT */}
        <div>
          {/* General Info */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-3">Umumiy ma'lumot</h2>
            <div className="w-12 h-[3px] bg-yellow-400 mb-6" />
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xl">
              {car?.description ||
                "Premium avtomobil ijarasi xizmati. Qulay, ishonchli va arzon narxlarda eng yaxshi mashinalarni ijaraga oling."}
            </p>

            {/* Checklist */}
            <ul className="flex flex-col gap-3">
              {[
                "24/7 Yo'l yordami",
                "Bekor qilish va qaytarish bepul",
                "Kelishda to'lash",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-gray-300"
                >
                  <span className="w-5 h-5 rounded-full bg-yellow-400/10 border border-yellow-400/40 flex items-center justify-center shrink-0">
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6l3 3 5-5"
                        stroke="#FACC15"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Rental Conditions Accordion */}
          <section>
            <h2 className="text-2xl font-bold mb-3">Ijara shartlari</h2>
            <div className="w-12 h-[3px] bg-yellow-400 mb-6" />
            <div className="flex flex-col gap-3">
              {conditions.map((c, i) => (
                <AccordionItem
                  key={i}
                  index={i + 1}
                  title={c.title}
                  content={c.content}
                />
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT — Sticky card */}
        <div className="lg:sticky lg:top-8 self-start">
          <div className="bg-[#181c27] border border-white/8 rounded-2xl overflow-hidden">
            {/* Price header */}
            <div className="px-6 pt-6 pb-5 border-b border-white/8">
              <div className="flex items-end gap-2">
                <span className="text-4xl font-black text-yellow-400">
                  {formatPrice(car?.price_per_day)}
                </span>
                <span className="text-sm text-gray-400 mb-1">$ / kun</span>
              </div>
              {car?.price_per_week && (
                <p className="text-xs text-gray-500 mt-1">
                  Haftalik: {formatPrice(car.price_per_week)} $ · Oylik:{" "}
                  {formatPrice(car.price_per_month)} $
                </p>
              )}
            </div>

            {/* Specs */}
            <div className="px-6 py-5">
              <div className="flex flex-col divide-y divide-white/6">
                {specs(car).map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between py-3"
                  >
                    <div className="flex items-center gap-3 text-gray-400">
                      <span className="text-gray-500">{spec.icon}</span>
                      <span className="text-sm">{spec.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-white">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="px-6 pb-6">
              <PurchaseBtn car={car}  users={users} />
              {car?.is_available ? (
                <p className="text-center text-xs text-green-400 mt-3">
                  ● Hozir mavjud
                </p>
              ) : (
                <p className="text-center text-xs text-red-400 mt-3">
                  ● Hozir band
                </p>
              )}
            </div>
          </div>

          {/* Extra specs card */}
          <div className="mt-4 bg-[#181c27] border border-white/8 rounded-2xl px-6 py-5 grid grid-cols-2 gap-4">
            {[
              { label: "Dvigatel", value: car?.engine ?? "—" },
              { label: "Yoqilg'i", value: car?.fuel_type ?? "—" },
              {
                label: "Quvvat",
                value: car?.horsepower ? `${car.horsepower} HP` : "—",
              },
              {
                label: "Yuriш",
                value: car?.mileage ? `${formatPrice(car.mileage)} km` : "—",
              },
              { label: "Drive", value: car?.drive_type ?? "—" },
              { label: "Rang", value: car?.color_id ? "Mavjud" : "—" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-bold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Accordion (client would be better but keeping server-safe with details) ── */
function AccordionItem({
  index,
  title,
  content,
}: {
  index: number;
  title: string;
  content: string;
}) {
  return (
    <details className="group bg-[#181c27] border border-white/8 rounded-xl overflow-hidden">
      <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none select-none">
        <span className="text-sm font-semibold">
          <span className="text-yellow-400 mr-2">{index}.</span>
          {title}
        </span>
        <svg
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          className="transition-transform duration-300 group-open:rotate-180 text-gray-400 shrink-0"
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="px-5 pb-5 text-sm text-gray-400 leading-relaxed border-t border-white/6 pt-4">
        {content}
      </div>
    </details>
  );
}

export default CarsSinglePage;
