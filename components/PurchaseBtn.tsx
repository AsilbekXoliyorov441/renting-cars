"use client";

import { useEffect, useState } from "react";
import Login from "./Login";

// 🔔 notification sound
const notificationSound =
  "https://notificationsounds.com/storage/sounds/file-sounds-1150-pristine.mp3";

// ─── Simple Toast ─────────────────────────────────────────────
const Toast = ({
  message,
  type,
  onClose,
}: {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}) => (
  <div
    className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl text-white text-sm font-semibold animate-slide-up
      ${type === "success" ? "bg-green-500" : "bg-red-500"}`}
  >
    <span>{type === "success" ? "✅" : "❌"}</span>
    <span>{message}</span>

    <button
      onClick={onClose}
      className="ml-2 opacity-70 hover:opacity-100 text-base leading-none"
    >
      ✕
    </button>

    <style>{`
      @keyframes slide-up {
        from { opacity: 0; transform: translateY(24px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .animate-slide-up { animation: slide-up 0.3s ease; }
    `}</style>
  </div>
);

// ─── Date Picker Modal ─────────────────────────────────────────
const DatePickerModal = ({
  car,
  userId,
  onClose,
  onSuccess,
}: {
  car: any;
  userId: string;
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const today = new Date().toISOString().split("T")[0];

  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const days = Math.max(
    1,
    Math.ceil(
      (new Date(endDate).getTime() - new Date(startDate).getTime()) /
        (1000 * 60 * 60 * 24),
    ) + 1,
  );

  const pricePerDay: number = car?.price_per_day ?? car?.price ?? 0;
  const totalPrice = days * pricePerDay;

  const handleConfirm = async () => {
    if (endDate < startDate) {
      setError(
        "Tugash sanasi boshlanish sanasidan oldin bo'lishi mumkin emas.",
      );
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        "https://ikpfkhvdwjrblaiyniru.supabase.co/rest/v1/car_bookings",
        {
          method: "POST",
          headers: {
            apikey: "sb_publishable_SbG03902HzuTqSDtUIqsQQ_PE0BqWfA",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrcGZraHZkd2pyYmxhaXluaXJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2MzY2NTUsImV4cCI6MjA4OTIxMjY1NX0.hXUFHOlBAdIwh_ZDdpj2JkX9By56FTKrIkVOMldo13E",
            "Content-Type": "application/json",
            Prefer: "return=representation",
          },
          body: JSON.stringify({
            car_id: car.id,
            user_id: userId,
            start_date: startDate,
            end_date: endDate,
            total_price: totalPrice,
            status: "pending",
          }),
        },
      );

      new Audio(notificationSound).play();

      if (!res.ok) throw new Error("Server xatosi: " + res.status);

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "Xatolik yuz berdi. Qaytadan urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed z-50 inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 flex flex-col gap-5 animate-fade-in">
          <style>{`
            @keyframes fade-in {
              from { opacity: 0; transform: scale(0.95); }
              to   { opacity: 1; transform: scale(1); }
            }
            .animate-fade-in { animation: fade-in 0.25s ease; }
          `}</style>

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-gray-900 tracking-tight">
              📅 Ijara sanasini tanlang
            </h2>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700 text-xl"
            >
              ✕
            </button>
          </div>

          {car?.name && (
            <div className="bg-yellow-50 rounded-xl px-4 py-2 text-sm font-semibold text-yellow-800">
              🚗 {car.name}
              {pricePerDay > 0 && (
                <span className="ml-2 text-yellow-600 font-normal">
                  — {pricePerDay.toLocaleString()} so'm/kun
                </span>
              )}
            </div>
          )}

          <div className="flex flex-col gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold text-gray-500 uppercase">
                Boshlanish sanasi
              </span>

              <input
                type="date"
                min={today}
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  if (endDate < e.target.value) setEndDate(e.target.value);
                }}
                className="border-2 border-gray-200 rounded-xl px-4 py-2"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold text-gray-500 uppercase">
                Tugash sanasi
              </span>

              <input
                type="date"
                min={startDate}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="border-2 border-gray-200 rounded-xl px-4 py-2"
              />
            </label>
          </div>

          {pricePerDay > 0 && (
            <div className="bg-gray-50 rounded-xl px-4 py-3 flex justify-between text-sm">
              <span>
                {days} kun × {pricePerDay.toLocaleString()} so'm
              </span>

              <span className="font-black">
                {totalPrice.toLocaleString()} so'm
              </span>
            </div>
          )}

          {error && <p className="text-red-500 text-xs">{error}</p>}

          <button
            onClick={handleConfirm}
            disabled={loading}
            className="w-full bg-yellow-400 font-black py-4 rounded-xl"
          >
            {loading ? "Yuklanmoqda…" : "✅ Tasdiqlash"}
          </button>
        </div>
      </div>
    </>
  );
};

// ─── Main Component ────────────────────────────────────────────
const PurchaseBtn = ({ car, users }: { car: any; users: any[] }) => {
  const [userId, setUserId] = useState("");
  const [clicked, setClicked] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const [checkedBookings, setCheckedBookings] = useState<any[]>([]);

  useEffect(() => {
    setUserId(localStorage.getItem("userId") || "");
  }, [clicked]);

  const isLoggedIn = !!users?.find((el) => el.id === userId);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });

    setTimeout(() => setToast(null), 4000);
  };

  const handleClick = () => {
    setClicked(true);
    if (isLoggedIn) setShowPicker(true);
  };

  // 🔔 BOOKING STATUS WATCHER
  useEffect(() => {
    if (!userId) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch(
          `https://ikpfkhvdwjrblaiyniru.supabase.co/rest/v1/car_bookings?user_id=eq.${userId}`,
          {
            headers: {
              apikey: "sb_publishable_SbG03902HzuTqSDtUIqsQQ_PE0BqWfA",
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrcGZraHZkd2pyYmxhaXluaXJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2MzY2NTUsImV4cCI6MjA4OTIxMjY1NX0.hXUFHOlBAdIwh_ZDdpj2JkX9By56FTKrIkVOMldo13E",
            },
          },
        );

        const data = await res.json();

        if (checkedBookings.length === 0) {
          setCheckedBookings(data);
          return;
        }

        data.forEach((booking: any) => {
          const old = checkedBookings.find((b) => b.id === booking.id);

          if (old && old.status === "pending" && booking.status !== "pending") {
            new Audio(notificationSound).play();

            showToast("🚗 Sizning bookingingiz tasdiqlandi!", "success");
          }
        });

        setCheckedBookings(data);
      } catch (err) {
        console.log("Booking check error", err);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [userId, checkedBookings]);

  if (clicked && !isLoggedIn) {
    return <Login setClick={setClicked} />;
  }

  return (
    <div>
      <button
        onClick={handleClick}
        className="w-full bg-yellow-400 text-black font-black text-sm py-4 rounded-xl"
      >
        Ijaraga olish
      </button>

      {showPicker && (
        <DatePickerModal
          car={car}
          userId={userId}
          onClose={() => {
            setShowPicker(false);
            setClicked(false);
          }}
          onSuccess={() =>
            showToast("Buyurtma muvaffaqiyatli yuborildi! 🎉", "success")
          }
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default PurchaseBtn;
