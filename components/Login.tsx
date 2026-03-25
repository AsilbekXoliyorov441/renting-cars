"use client";

import axios from "axios";
import React, { Dispatch, SetStateAction, useState } from "react";

const Login = ({
  setClick,
}: {
  setClick: Dispatch<SetStateAction<boolean>>;
}) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    avatar: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        avatar:
          form.avatar ||
          `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(form.name)}`,
        role: "user",
      };

      try {
        let {data} = await axios.post(
          `https://ikpfkhvdwjrblaiyniru.supabase.co/rest/v1/users`,
          payload,
          {
            headers: {
              apikey: "sb_publishable_SbG03902HzuTqSDtUIqsQQ_PE0BqWfA",
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrcGZraHZkd2pyYmxhaXluaXJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2MzY2NTUsImV4cCI6MjA4OTIxMjY1NX0.hXUFHOlBAdIwh_ZDdpj2JkX9By56FTKrIkVOMldo13E",
              "Content-Type": "application/json",
              Prefer: "return=representation",
            },
          },
        );

        localStorage.setItem("userId", data[0]?.id);
        console.log("User created:", data);
        setSuccess(true);
        setClick(false)
      } catch (err) {
        console.log(err);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className="bg-layer">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-lines" />
      </div>

      <div className="card">
        {/* Close button */}
        <button className="close-btn" onClick={() => setClick(false)}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>

        {/* Brand */}
        <div className="brand">
          <span className="brand-icon">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </span>
          <span className="brand-name">AutoRent</span>
        </div>

        {/* Heading */}
        <div className="heading">
          <h1>Hisob yaratish</h1>
          <p>Barcha maydonlarni to'ldiring</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label>Ism Familiya</label>
            <input
              type="text"
              placeholder="John Doe"
              value={form.name}
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="field">
            <label>Email</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={form.email}
              required
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="field">
            <label>Telefon</label>
            <input
              type="tel"
              placeholder="+998 90 000 00 00"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="field">
            <label>
              Avatar URL <span className="optional">(ixtiyoriy)</span>
            </label>
            <input
              type="text"
              placeholder="https://..."
              value={form.avatar}
              onChange={(e) => setForm({ ...form, avatar: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className={`submit-btn ${loading ? "loading" : ""} ${success ? "success" : ""}`}
            disabled={loading || success}
          >
            {loading ? (
              <span className="spinner" />
            ) : success ? (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path
                    d="M20 6L9 17l-5-5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Muvaffaqiyatli!</span>
              </>
            ) : (
              <>
                <span>Ro'yxatdan o'tish</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M5 12h14M12 5l7 7-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </>
            )}
          </button>
        </form>

        <div className="divider">
          <span>yoki</span>
        </div>

        <button className="google-btn">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Google orqali kirish
        </button>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }

        .login-root {
          height: 100vh; width: 100%;
          background: #080b12;
          display: flex; align-items: center; justify-content: center;
          font-family: 'DM Sans', sans-serif;
          position: fixed; top: 0; left: 0;
          overflow: hidden; z-index: 200; padding: 24px;
        }

        .bg-layer { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
        .orb { position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.18; }
        .orb-1 { width: 520px; height: 520px; background: #facc15; top: -140px; left: -140px; animation: drift1 12s ease-in-out infinite alternate; }
        .orb-2 { width: 420px; height: 420px; background: #3b82f6; bottom: -100px; right: -100px; animation: drift2 15s ease-in-out infinite alternate; }
        .orb-3 { width: 280px; height: 280px; background: #a855f7; top: 50%; left: 60%; animation: drift3 10s ease-in-out infinite alternate; }
        .grid-lines {
          position: absolute; inset: 0;
          background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        @keyframes drift1 { from { transform: translate(0,0) scale(1); } to { transform: translate(60px,80px) scale(1.1); } }
        @keyframes drift2 { from { transform: translate(0,0) scale(1); } to { transform: translate(-50px,-60px) scale(1.08); } }
        @keyframes drift3 { from { transform: translate(-50%,-50%) scale(1); } to { transform: translate(-50%,-50%) scale(1.15) rotate(20deg); } }

        .card {
          position: relative; z-index: 1;
          width: 100%; max-width: 420px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 24px; padding: 36px 36px 32px;
          backdrop-filter: blur(32px) saturate(1.4);
          -webkit-backdrop-filter: blur(32px) saturate(1.4);
          box-shadow: 0 0 0 1px rgba(255,255,255,0.04) inset, 0 32px 80px rgba(0,0,0,0.5);
          animation: cardIn 0.6s cubic-bezier(.22,1,.36,1) both;
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(28px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .close-btn {
          position: absolute; top: 16px; right: 16px;
          width: 32px; height: 32px;
          background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px; display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,0.4); cursor: pointer; transition: background 0.2s, color 0.2s;
        }
        .close-btn:hover { background: rgba(255,255,255,0.1); color: #fff; }

        .brand { display: flex; align-items: center; gap: 10px; margin-bottom: 24px; }
        .brand-icon { width: 38px; height: 38px; background: linear-gradient(135deg, #facc15, #f59e0b); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: #000; }
        .brand-name { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; color: #fff; letter-spacing: -0.3px; }

        .heading { margin-bottom: 22px; }
        .heading h1 { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 700; color: #fff; letter-spacing: -0.5px; margin-bottom: 4px; }
        .heading p { font-size: 13px; color: rgba(255,255,255,0.35); }

        .form { display: flex; flex-direction: column; gap: 12px; }
        .field { display: flex; flex-direction: column; gap: 6px; }
        .field label { font-size: 11px; font-weight: 500; color: rgba(255,255,255,0.45); letter-spacing: 0.06em; text-transform: uppercase; }
        .optional { text-transform: none; color: rgba(255,255,255,0.2); font-size: 10px; }
        .field input {
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px; padding: 11px 14px; font-size: 14px;
          font-family: 'DM Sans', sans-serif; color: #fff; outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .field input::placeholder { color: rgba(255,255,255,0.2); }
        .field input:focus { border-color: rgba(250,204,21,0.5); background: rgba(250,204,21,0.04); }

        .submit-btn {
          margin-top: 6px; display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 13px; background: linear-gradient(135deg, #facc15, #f59e0b);
          border: none; border-radius: 12px;
          font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
          color: #000; cursor: pointer; transition: opacity 0.2s, transform 0.15s, background 0.3s;
          min-height: 46px;
        }
        .submit-btn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
        .submit-btn:active:not(:disabled) { transform: translateY(0); }
        .submit-btn:disabled { pointer-events: none; opacity: 0.7; }
        .submit-btn.success { background: linear-gradient(135deg, #22c55e, #16a34a); opacity: 1 !important; }

        .spinner { width: 18px; height: 18px; border: 2px solid rgba(0,0,0,0.2); border-top-color: #000; border-radius: 50%; animation: spin 0.7s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .divider { display: flex; align-items: center; gap: 12px; margin: 18px 0; }
        .divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.08); }
        .divider span { font-size: 12px; color: rgba(255,255,255,0.25); }

        .google-btn {
          width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px;
          padding: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09);
          border-radius: 12px; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
          color: rgba(255,255,255,0.75); cursor: pointer; transition: background 0.2s, border-color 0.2s;
        }
        .google-btn:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.15); color: #fff; }
      `}</style>
    </div>
  );
};

export default Login;
