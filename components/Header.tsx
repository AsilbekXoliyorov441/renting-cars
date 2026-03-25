"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

// ✅ User type
type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: string;
  created_at: string;
};

const Header = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [userId, setUserId] = useState<string>("");
  const [userData, setUserData] = useState<User | null>(null);

  // ✅ localStorage dan olish
  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (id) setUserId(id);
  }, []);

  // ✅ API dan user olish
  const getUserData = async (): Promise<void> => {
    try {
      const res = await axios.get<User[]>(
        `https://ikpfkhvdwjrblaiyniru.supabase.co/rest/v1/users?id=eq.${userId}`,
        {
          headers: {
            apikey: "sb_publishable_SbG03902HzuTqSDtUIqsQQ_PE0BqWfA",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlrcGZraHZkd2pyYmxhaXluaXJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2MzY2NTUsImV4cCI6MjA4OTIxMjY1NX0.hXUFHOlBAdIwh_ZDdpj2JkX9By56FTKrIkVOMldo13E",
            "Content-Type": "application/json",
          },
        },
      );

      setUserData(res.data[0] || null);
    } catch (error) {
      console.error("User olishda xatolik:", error);
    }
  };

  // ✅ userId o‘zgarsa chaqiriladi
  useEffect(() => {
    if (userId) {
      getUserData();
    }
  }, [userId]);

  return (
    <header className="absolute top-0 left-0 w-full z-50 px-8 py-5">
      <div className="max-w-[1200px] mx-auto w-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
            🚗
          </div>
          <span className="text-white font-bold text-xl">
            Drive<span className="text-yellow-400">Elite</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm text-gray-300">
          <Link href="/">Home</Link>
          <Link href="/cars">Cars</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* User / Auth */}
        <div className="hidden md:flex items-center gap-4">
          {userData ? (
            <div className="flex gap-2 items-center">
              <img
                className="w-[50px] h-[50px] rounded-full object-cover"
                src={userData.avatar || "/default-avatar.png"}
                alt="avatar"
              />
              <h1 className="text-white text-lg font-bold">{userData.name}</h1>
            </div>
          ) : (
            <Link href="/login" className="text-gray-300">
              Sign In
            </Link>
          )}

          <Link
            href="/register"
            className="bg-yellow-400 text-black px-5 py-2 rounded-full"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-black flex flex-col gap-4 px-8 py-6 text-gray-300 md:hidden">
          <Link href="/">Home</Link>
          <Link href="/cars">Cars</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>

          {userData ? (
            <div className="flex items-center gap-2">
              <img
                className="w-[40px] h-[40px] rounded-full"
                src={userData.avatar || "/default-avatar.png"}
                alt=""
              />
              <span>{userData.name}</span>
            </div>
          ) : (
            <Link href="/login">Sign In</Link>
          )}

          <Link
            href="/register"
            className="bg-yellow-400 text-black text-center py-2 rounded-full"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
