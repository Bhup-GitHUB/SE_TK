// src/pages/shop_login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import divider from "../assets/divider.svg";
import MagnifyingGlassIcon from "../assets/icons/MagnifyingGlass.svg";
import facebookIcon from "../assets/icons/facebook.svg";
import instagramIcon from "../assets/icons/instagram.svg";
import linkedinIcon from "../assets/icons/linkedin.svg";
import youtubeIcon from "../assets/icons/youtube.svg";
import image1 from "../assets/image-1.png";
import BackButton from "../assets/icons/BackButton.svg";

import "../styles/Shop.css";

const HealthiconsMagnifyingGlassOutline = ({ className = "" }) => (
  <img src={MagnifyingGlassIcon} className={className} alt="search" />
);

export const ShopLogin = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    console.log("Searching for:", searchValue);
  };

  const handleBrowseListings = () => {
    const el = document.getElementById("new-arrivals");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // 🔹 Go to product detail WITH product data in state
  const goToProductDetail = (product) =>
    navigate("/product-login", { state: { product } });

  const goToAllListingsLogin = () => navigate("/listings-login");
  const goToCreateListingLogin = () => navigate("/create-listing-login");
  const goToCategoriesListingsLogin = () => navigate("/listings-login");

  return (
    <div className="shop bg-white min-h-screen flex flex-col">
      {/* Back button */}
      <div className="fixed top-6 left-6 z-30">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="cursor-pointer transition-transform hover:scale-[1.10]"
        >
          <img src={BackButton} alt="Back" className="w-6 h-6 invert" />
        </button>
      </div>

      <main className="flex-1">
        {/* HERO */}
        <section className="relative w-full h-[520px] md:h-[600px] lg:h-[640px]">
          <div
            className="absolute inset-0 bg-cover"
            style={{
              backgroundImage: `url(${image1})`,
              backgroundPosition: "center bottom",
            }}
          />
          <div className="absolute inset-0 bg-black/55" />

          {/* NAV + HERO */}
          <div className="relative z-10 w-[90%] max-w-[1200px] mx-auto h-full flex flex-col">
            {/* NAV */}
            <div className="pt-6 flex items-center justify-between w-full">
              {/* Logo */}
              <button
                type="button"
                onClick={() => navigate("/landing-login")}
                className="flex items-baseline gap-0 cursor-pointer"
              >
                <span className="text-[#c90202] font-subheading">Thapar</span>
                <span className="text-white font-subheading">Kart</span>
              </button>

              {/* Right nav */}
              <div className="flex items-center gap-4 lg:gap-8">
                <button
                  type="button"
                  onClick={() => navigate("/landing-login")}
                  className="font-body-text text-white hover:text-[#ffdddd] transition-colors"
                >
                  Home
                </button>

                {/* Search bar */}
                <div className="hidden sm:flex w-[260px] md:w-[320px] lg:w-[360px] items-center justify-between px-4 py-2 rounded-[999px] border border-white/80 bg-white/5">
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search"
                    className="flex-1 bg-transparent outline-none text-white placeholder:text-white/70"
                  />
                  <button type="button" onClick={handleSearch}>
                    <HealthiconsMagnifyingGlassOutline className="w-5 h-5 invert" />
                  </button>
                </div>

                {/* Account instead of Login */}
                <button
                  type="button"
                  onClick={() => navigate("/my-account/orders")}
                  className="font-body-text text-white hover:text-[#ffdddd] transition-colors"
                >
                  Account
                </button>

                {/* Contact Us -> about with login */}
                <button
                  type="button"
                  onClick={() => navigate("/about-login")}
                  className="px-6 py-3.5 bg-white/10 border border-white rounded-[999px] shadow-button-shadow hover:bg-white/20 transition-all"
                >
                  <span className="text-white">Contact Us</span>
                </button>
              </div>
            </div>

            {/* Hero text */}
            <div className="flex-1 flex flex-col items-center justify-center text-center pb-10">
              <h1 className="font-semibold leading-tight text-white max-w-[900px] text-[32px] sm:text-[42px] md:text-[56px] lg:text-[70px]">
                <span className="text-[#c90202]">Thapar</span>
                <span className="text-white">Kart Marketplace</span>
              </h1>

              <p className="mt-4 text-white max-w-[720px]">
                Discover, buy, and sell items across the Thapar campus — quick,
                safe, and zero fee.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleBrowseListings}
                  className="px-8 py-4 rounded-[999px] bg-black/70 text-white hover:bg-black/85 hover:scale-[1.03] transition-transform"
                >
                  Browse Listings
                </button>

                {/* Create listing -> logged-in create listing */}
                <button
                  onClick={goToCreateListingLogin}
                  className="px-8 py-4 rounded-[999px] bg-black/70 text-white hover:bg-black/85 hover:scale-[1.03] transition-transform"
                >
                  Create a Listing
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED DEALS + JUST LISTED */}
        <section className="w-[90%] max-w-[1200px] mx-auto pt-10 pb-12 md:pb-16">
          <div className="grid gap-8 md:gap-10 md:grid-cols-2">
            {/* Featured Deals – image as card, text outside */}
            <div>
              <div className="rounded-lg shadow-[0px_6px_20px_rgba(0,0,0,0.05)] bg-white overflow-hidden">
                <div className="w-full h-[210px] sm:h-[230px] md:h-[250px] lg:h-[260px]">
                  <img
                    src="/image-2.png"
                    alt="Featured Deals"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Text + buttons outside card */}
              <div className="px-5 md:px-6 py-5 flex flex-col gap-2">
                <p className="text-xl md:text-[22px] font-semibold text-black">
                  Featured Deals
                </p>
                <p className="text-sm md:text-base text-[#828282]">
                  Handpicked popular items from verified students.
                </p>

                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={goToAllListingsLogin}
                    className="px-5 py-2 rounded-[20px] bg-black text-white text-sm md:text-base shadow-button-shadow cursor-pointer hover:bg-[#1a1a1a] transition-colors"
                  >
                    View All
                  </button>
                  <button
                    type="button"
                    onClick={goToCreateListingLogin}
                    className="px-5 py-2 rounded-[20px] bg-[#e6e6e6] text-black text-sm md:text-base shadow-button-shadow cursor-pointer hover:bg-[#d0d0d0] transition-colors"
                  >
                    Post Your Listing
                  </button>
                </div>
              </div>
            </div>

            {/* Just Listed – image as card, text outside */}
            <div>
              <div className="rounded-lg shadow-[0px_6px_20px_rgba(0,0,0,0.05)] bg-white overflow-hidden">
                <div className="w-full h-[210px] sm:h-[230px] md:h-[250px] lg:h-[260px]">
                  <img
                    src="/image-3.png"
                    alt="Just Listed"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Text + buttons outside card */}
              <div className="px-5 md:px-6 py-5 flex flex-col gap-2">
                <p className="text-xl md:text-[22px] font-semibold text-black">
                  Just Listed
                </p>
                <p className="text-sm md:text-base text-[#828282]">
                  Freshly posted items — act fast before they’re gone.
                </p>

                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={goToAllListingsLogin}
                    className="px-5 py-2 rounded-[20px] bg-black text-white text-sm md:text-base shadow-button-shadow cursor-pointer hover:bg-[#1a1a1a] transition-colors"
                  >
                    View All
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEW ARRIVALS */}
        <section
          id="new-arrivals"
          className="w-[90%] max-w-[1200px] mx-auto pt-4 md:pt-6 pb-16 md:pb-20"
        >
          <h2 className="text-3xl md:text-[40px] font-semibold text-black">
            New Arrivals
          </h2>

          <div className="mt-6 grid gap-10 sm:gap-12 lg:grid-cols-3 items-start">
            {/* Big left card (2 cols) */}
            <div className="lg:col-span-2">
              <div className="rounded-lg shadow-[0px_6px_20px_rgba(0,0,0,0.05)] bg-white overflow-hidden transition-transform duration-200 hover:scale-[1.02]">
                <div className="w-full h-[260px] sm:h-[320px] lg:h-[420px]">
                  <img
                    src="/image.png"
                    alt="Casio Scientific Calculator"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Clickable text underneath */}
              <button
                type="button"
                onClick={() =>
                  goToProductDetail({
                    title: "Casio Scientific Calculator FX-991ES",
                    description: "Fully functional, no scratches.",
                    price: "₹500",
                    mainImage: "/image.png",
                  })
                }
                className="mt-3 px-1 text-left cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
              >
                <p className="text-base md:text-lg font-medium text-black">
                  Casio Scientific Calculator FX-991ES
                </p>
                <p className="mt-1 text-sm md:text-base text-[#828282]">
                  Fully functional, no scratches.
                </p>
                <p className="mt-2 text-sm md:text-base text-black font-medium">
                  ₹500
                </p>
              </button>
            </div>

            {/* Right column – two stacked cards */}
            <div className="flex flex-col gap-6">
              {/* Card 1 */}
              <div>
                <div className="rounded-lg shadow-[0px_6px_20px_rgba(0,0,0,0.05)] bg-white overflow-hidden transition-transform duration-200 hover:scale-[1.02]">
                  <div className="w-full h-[150px] md:h-[180px]">
                    <img
                      src="/image-2.png"
                      alt="Second-hand Books"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Clickable text underneath */}
                <button
                  type="button"
                  onClick={() =>
                    goToProductDetail({
                      title: "Second-hand Books",
                      description:
                        "Data Structures, Thermodynamics, and more.",
                      price: "₹100–₹400",
                      mainImage: "/image-2.png",
                    })
                  }
                  className="mt-3 px-1 text-left cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
                >
                  <p className="text-base md:text-lg font-medium text-black">
                    Second-hand Books
                  </p>
                  <p className="mt-1 text-sm md:text-base text-[#828282]">
                    Data Structures, Thermodynamics, and more.
                  </p>
                  <p className="mt-2 text-sm md:text-base text-black font-medium">
                    ₹100–₹400
                  </p>
                </button>
              </div>

              {/* Card 2 */}
              <div>
                <div className="rounded-lg shadow-[0px_6px_20px_rgba(0,0,0,0.05)] bg-white overflow-hidden transition-transform duration-200 hover:scale-[1.02]">
                  <div className="w-full h-[150px] md:h-[180px]">
                    <img
                      src="/image-5.png"
                      alt="Lab Coat Combo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Clickable text underneath */}
                <button
                  type="button"
                  onClick={() =>
                    goToProductDetail({
                      title: "Lab Coat Combo",
                      description: "Chemistry & ManPro Lab coat.",
                      price: "₹1200",
                      mainImage: "/image-5.png",
                    })
                  }
                  className="mt-3 px-1 text-left cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
                >
                  <p className="text-base md:text-lg font-medium text-black">
                    Lab Coat Combo
                  </p>
                  <p className="mt-1 text-sm md:text-base text-[#828282]">
                    Chemistry &amp; ManPro Lab coat.
                  </p>
                  <p className="mt-2 text-sm md:text-base text-black font-medium">
                    ₹1200
                  </p>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* EXPLORE CATEGORIES */}
        <section className="w-[90%] max-w-[1200px] mx-auto pb-20">
          <h2 className="text-3xl md:text-[40px] font-semibold text-black mb-8">
            Explore Categories
          </h2>

          <div className="grid gap-10 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              {/* Electronics */}
              <div>
                <p
                  onClick={goToCategoriesListingsLogin}
                  className="text-2xl mb-1 cursor-pointer transition-all duration-200 hover:text-[#c90202] hover:scale-[1.03] inline-block"
                >
                  📱 Electronics
                </p>
                <p className="text-[#828282] text-sm md:text-base">
                  Find laptops, earphones, and gadgets.
                </p>
              </div>

              {/* Books */}
              <div>
                <p
                  onClick={goToCategoriesListingsLogin}
                  className="text-2xl mb-1 cursor-pointer transition-all duration-200 hover:text-[#c90202] hover:scale-[1.03] inline-block"
                >
                  📚 Books &amp; Notes
                </p>
                <p className="text-[#828282] text-sm md:text-base">
                  Buy or sell used course materials.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {/* Cycles */}
              <div>
                <p
                  onClick={goToCategoriesListingsLogin}
                  className="text-2xl mb-1 cursor-pointer transition-all duration-200 hover:text-[#c90202] hover:scale-[1.03] inline-block"
                >
                  🚲 Cycles
                </p>
                <p className="text-[#828282] text-sm md:text-base">
                  Pre-loved bikes for easy campus commute.
                </p>
              </div>

              {/* Essentials */}
              <div>
                <p
                  onClick={goToCategoriesListingsLogin}
                  className="text-2xl mb-1 cursor-pointer transition-all duration-200 hover:text-[#c90202] hover:scale-[1.03] inline-block"
                >
                  📆 Essentials
                </p>
                <p className="text-[#828282] text-sm md:text-base">
                  All of your hostel essentials in one place.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-white py-10 relative">
        <img
          className="w-[calc(100%_-_160px)] max-w-[1200px] mx-auto absolute top-0 left-0 right-0 h-px object-cover"
          alt="Divider"
          src={divider}
        />

        <div className="w-[90%] mx-auto flex items-center justify-between pt-4">
          <p className="h-9 flex items-center font-subheading">
            <span className="text-[#c90202]">Thapar</span>
            <span className="text-black">Kart</span>
          </p>

          <div className="flex items-center gap-3">
            <img
              src={facebookIcon}
              alt="facebook"
              className="w-6 h-6 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform"
            />
            <img
              src={instagramIcon}
              alt="instagram"
              className="w-6 h-6 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform"
            />
            <img
              src={linkedinIcon}
              alt="linkedin"
              className="w-6 h-6 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform"
            />
            <img
              src={youtubeIcon}
              alt="youtube"
              className="w-6 h-6 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform"
            />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ShopLogin;
