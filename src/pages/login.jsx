// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import image1 from "../assets/image-1.png";
import BackButton from "../assets/icons/BackButton.svg";

import "../styles/Login.css";

export const Login = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background image with dimmer */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${image1})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Back button + ThaparKart logo */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-4">
        {/* Back button */}
        <button
          type="button"
          onClick={() => navigate("/landing")}
          className="cursor-pointer transition-transform hover:scale-[1.10]"
        >
          {/* Only arrow, white via invert */}
          <img src={BackButton} alt="Back" className="w-6 h-6 invert" />
        </button>

        {/* Logo */}
        <p className="font-subheading font-bold text-[40px] md:text-[56px] lg:text-[60px] leading-none">
          <span className="text-[#ca0303]">Thapar</span>
          <span className="text-white">Kart</span>
        </p>
      </div>

      {/* Centered login card */}
      <div className="flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-[780px] bg-[#141414cc] rounded-[40px] md:rounded-[50px] px-6 py-8 md:px-12 md:py-10 text-white">
          
          {/* Login Title */}
          <h1 className="font-subheading font-bold text-[40px] md:text-[55px] text-center tracking-[1px] mb-8">
            Login
          </h1>

          {/* Inputs */}
          <div className="space-y-5 md:space-y-6">
            <input
              type="email"
              placeholder="Enter your @thapar.edu email"
              className="w-full h-[50px] rounded-[30px] bg-[#ffffff1a] border border-gray-300 px-4 text-white placeholder:text-[#b2b2b2] outline-none focus:border-white"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full h-[50px] rounded-[30px] bg-[#ffffff1a] border border-gray-300 px-4 text-white placeholder:text-[#b2b2b2] outline-none focus:border-white"
            />

            {/* Forgot + Remember */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm md:text-base">
              
              {/* Forgot password → highlight only */}
              <button
                type="button"
                className="text-white/80 hover:text-white transition-colors"
              >
                Forgot password?
              </button>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-[#e73b3b]"
                />
                <span className="leading-none">Remember me</span>
              </label>
            </div>

            {/* Login Button — go to /landing-login */}
            <button
              type="button"
              onClick={() => navigate("/landing-login")}
              className="mt-4 w-full h-10 flex justify-center items-center bg-[#e73b3b] rounded-[50px] shadow-button-shadow cursor-pointer hover:bg-[#c90202] hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              <span className="text-base font-medium">Login</span>
            </button>
          </div>

          {/* New here */}
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="mt-6 mx-auto block text-center text-sm md:text-base text-white/80 hover:text-white transition-colors"
          >
            New here? Get started.
          </button>
        </div>
      </div>

      {/* Copyright */}
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs md:text-sm text-center">
        © 2025 ThaparKart | Campus Marketplace
      </p>
    </div>
  );
};

export default Login;