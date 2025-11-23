// src/pages/edit_listings.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import divider from "../assets/divider.svg";
import MagnifyingGlassIcon from "../assets/icons/MagnifyingGlass.svg";
import BackButton from "../assets/icons/BackButton.svg";
import facebookIcon from "../assets/icons/facebook.svg";
import instagramIcon from "../assets/icons/instagram.svg";
import linkedinIcon from "../assets/icons/linkedin.svg";
import youtubeIcon from "../assets/icons/youtube.svg";

import "../styles/Edit_Listings.css";

const HealthiconsMagnifyingGlassOutline = ({ className = "" }) => (
  <img src={MagnifyingGlassIcon} className={className} alt="search" />
);

// same data as MyListing (wireframe – later from backend)
const MOCK_LISTINGS = [
  {
    id: 1,
    title: "Scientific Calculator FX-991",
    price: "₹500",
    category: "Electronics & Gadgets",
    condition: "Like New",
    description:
      "Lightly used engineering calculator, perfect for first-year courses. No scratches on screen.",
  },
  {
    id: 2,
    title: "The Alchemist by Paulo Coelho",
    price: "₹150",
    category: "Books & Notes",
    condition: "Good",
    description:
      "Paperback copy with some highlighting on a few pages. Great for casual reading.",
  },
  {
    id: 3,
    title: "Mini Fridge (50L)",
    price: "₹3000",
    category: "Hostel Essentials",
    condition: "Good",
    description:
      "Perfect hostel fridge. Cools well, minor dents on the side but fully functional.",
  },
  {
    id: 4,
    title: "Adjustable Desk Lamp",
    price: "₹400",
    category: "Hostel Essentials",
    condition: "Like New",
    description:
      "LED desk lamp with adjustable neck. Hardly used, very bright with warm light.",
  },
];

export const EditListings = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // /edit-listings/:id
  const numericId = Number(id);

  const listing = MOCK_LISTINGS.find((l) => l.id === numericId) || null;

  // Top search bar
  const [searchValue, setSearchValue] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState([]);
  const [saved, setSaved] = useState(false);

  // Populate form when listing changes
  useEffect(() => {
    if (!listing) return;
    setTitle(listing.title || "");
    setCategory(listing.category || "");
    setCondition(listing.condition || "");
    // remove ₹ and non-digits from price for the input
    const cleanPrice = (listing.price || "").replace(/[^\d.]/g, "");
    setPrice(cleanPrice);
    setDescription(listing.description || "");
    setSaved(false);
  }, [listing]);

  const handleSearch = () => {
    console.log("Searching for:", searchValue);
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    setFiles(selected);
    setSaved(false);
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    if (!listing) return;

    // later: call PUT /api/my-listings/:id
    console.log("Saving edited listing:", {
      id: listing.id,
      title,
      category,
      condition,
      price,
      description,
      files,
    });
    setSaved(true);
  };

  const handleDelete = () => {
    if (!listing) return;

    const ok = window.confirm(
      "Are you sure you want to delete this listing? This action cannot be undone."
    );
    if (!ok) return;

    // later: call DELETE /api/my-listings/:id
    console.log("Deleting listing with id:", listing.id);

    // after delete: go back to My Listings page
    navigate("/my-listing");
  };

  const handleCancel = () => {
    // Reset to original listing values
    if (!listing) return;
    setTitle(listing.title || "");
    setCategory(listing.category || "");
    setCondition(listing.condition || "");
    const cleanPrice = (listing.price || "").replace(/[^\d.]/g, "");
    setPrice(cleanPrice);
    setDescription(listing.description || "");
    setFiles([]);
    setSaved(false);
  };

  return (
    <div className="bg-[#f7f7f7] min-h-screen flex flex-col">
      {/* HEADER (same style family as CreateListingWithLogin) */}
      <header className="w-full h-[164px] bg-white flex items-center shadow-sm">
        <div className="w-[90%] mx-auto flex items-center justify-between">
          {/* Left: back button + logo */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="cursor-pointer hover:opacity-70 transition-opacity"
            >
              <img src={BackButton} alt="Back" className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={() => navigate("/landing-login")}
              className="flex items-baseline gap-0 cursor-pointer"
            >
              <span className="text-[#c90202] font-subheading">Thapar</span>
              <span className="text-black font-subheading">Kart</span>
            </button>
          </div>

          {/* Right nav */}
          <div className="flex items-center gap-4 lg:gap-8">
            <button
              type="button"
              onClick={() => navigate("/landing-login")}
              className="font-body-text text-black cursor-pointer hover:text-[#c90202] transition-colors"
            >
              Home
            </button>

            {/* Search bar */}
            <div className="hidden sm:flex w-[260px] md:w-[320px] lg:w-[360px] items-center justify-between px-4 py-2 rounded-[999px] border border-[#0000001a] bg-white focus-within:border-black transition">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search"
                className="flex-1 bg-transparent outline-none font-body-text text-[#000000] placeholder:text-[#00000080]"
              />
              <button
                type="button"
                onClick={handleSearch}
                className="flex items-center justify-center cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform"
              >
                <HealthiconsMagnifyingGlassOutline className="w-5 h-5" />
              </button>
            </div>

            {/* Account → My Account Orders */}
            <button
              type="button"
              onClick={() => navigate("/my-account/orders")}
              className="font-body-text text-black cursor-pointer hover:text-[#c90202] transition-colors"
            >
              Account
            </button>

            {/* Contact Us → About / Contact section */}
            <button
              type="button"
              onClick={() => navigate("/about-login")}
              className="px-6 py-3.5 bg-black rounded-[999px] shadow-button-shadow cursor-pointer flex items-center justify-center hover:bg-[#1a1a1a] hover:scale-[1.02] active:scale-[0.98] transition-transform transition-colors"
            >
              <span className="font-small-text text-white">Contact Us</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 py-8 md:py-12">
        <section className="w-[95%] max-w-[1100px] mx-auto">
          {!listing ? (
            <div className="bg-white rounded-[24px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] px-6 py-10 text-center text-sm text-gray-600">
              Listing not found. Please go back to{" "}
              <button
                type="button"
                onClick={() => navigate("/my-listing")}
                className="text-[#c90202] underline"
              >
                My Listings
              </button>
              .
            </div>
          ) : (
            <div className="bg-white rounded-[24px] shadow-[0px_6px_20px_rgba(0,0,0,0.08)] px-5 py-6 md:px-10 md:py-10">
              {/* Heading */}
              <div className="mb-8">
                <h1 className="font-bold text-[24px] md:text-[28px] lg:text-[30px] text-black">
                  Edit Your Listing
                </h1>
                <p className="mt-1 text-[13px] md:text-sm text-[#666666]">
                  Update the details of your existing listing. Changes will be
                  visible to buyers immediately after saving.
                </p>
              </div>

              {/* FORM */}
              <form className="space-y-6" onSubmit={handleSaveChanges}>
                {/* Upload Images (wireframe) */}
                <div className="space-y-3">
                  <p className="text-sm md:text-[15px] font-medium text-[#0d1b2a]">
                    Photos (Add up to 5)
                  </p>

                  <label className="block w-full rounded-2xl border-2 border-dashed border-gray-300 bg-white py-6 px-4 text-center cursor-pointer hover:border-[#c90202] transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    <div className="flex flex-col items-center gap-1 text-xs md:text-[13px]">
                      <div className="font-semibold text-[#0d1b2a]">
                        Drag and drop your images here or click to browse.
                      </div>
                      <div className="text-[#777777]">
                        Add a great photo to sell your item faster!
                      </div>
                    </div>
                  </label>

                  {files.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                      {files.slice(0, 3).map((file, i) => (
                        <div
                          key={i}
                          className="w-24 h-24 bg-[#f2f2f2] rounded-xl flex flex-col items-center justify-center text-[11px] text-[#555]"
                        >
                          <span className="truncate px-2 text-center">
                            {file.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Item Title */}
                <div className="space-y-2">
                  <label className="text-[11px] md:text-xs font-medium text-[#0d1b2a]">
                    Item Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      setSaved(false);
                    }}
                    className="w-full h-11 rounded-2xl border border-gray-300 px-4 text-sm md:text-[15px] outline-none bg-white"
                  />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-[11px] md:text-xs font-medium text-[#0d1b2a]">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      setSaved(false);
                    }}
                    className="w-full min-h-[140px] rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm md:text-[15px] outline-none resize-none"
                  />
                </div>

                {/* Category + Condition */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Category */}
                  <div className="space-y-2">
                    <label className="text-[11px] md:text-xs font-medium text-[#0d1b2a]">
                      Category
                    </label>
                    <div className="relative">
                      <select
                        value={category}
                        onChange={(e) => {
                          setCategory(e.target.value);
                          setSaved(false);
                        }}
                        className="w-full h-11 rounded-2xl border border-gray-300 bg-white px-4 pr-10 text-sm md:text-[15px] outline-none appearance-none"
                      >
                        <option value="">Select a category</option>
                        <option value="Transport">Transport</option>
                        <option value="Books & Notes">Books &amp; Notes</option>
                        <option value="Electronics & Gadgets">
                          Electronics &amp; Gadgets
                        </option>
                        <option value="Cycles">Cycles</option>
                        <option value="Hostel Essentials">
                          Hostel Essentials
                        </option>
                        <option value="Clothes & Accessories">
                          Clothes &amp; Accessories
                        </option>
                        <option value="Miscellaneous">Miscellaneous</option>
                      </select>
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#9ca3af] text-xs">
                        ▾
                      </span>
                    </div>
                  </div>

                  {/* Condition */}
                  <div className="space-y-2">
                    <label className="text-[11px] md:text-xs font-medium text-[#0d1b2a]">
                      Condition
                    </label>
                    <div className="relative">
                      <select
                        value={condition}
                        onChange={(e) => {
                          setCondition(e.target.value);
                          setSaved(false);
                        }}
                        className="w-full h-11 rounded-2xl border border-gray-300 bg-white px-4 pr-10 text-sm md:text-[15px] outline-none appearance-none"
                      >
                        <option value="">Select condition</option>
                        <option value="New">New</option>
                        <option value="Like New">Like New</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                        <option value="Needs Repair">Needs Repair</option>
                      </select>
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#9ca3af] text-xs">
                        ▾
                      </span>
                    </div>
                  </div>
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <label className="text-[11px] md:text-xs font-medium text-[#0d1b2a]">
                    Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666666] text-sm">
                      ₹
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={price}
                      onChange={(e) => {
                        setPrice(e.target.value);
                        setSaved(false);
                      }}
                      className="w-full h-11 rounded-2xl border border-gray-300 bg-white pl-8 pr-4 text-sm md:text-[15px] outline-none"
                    />
                  </div>
                </div>

                {/* Footer buttons in card */}
                <div className="pt-4 mt-2 border-t border-[#0000000f] flex items-center justify-between flex-wrap gap-3">
                  {/* Delete listing */}
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="px-4 py-2 rounded-[999px] border border-[#e11d48] text-[#e11d48] text-sm hover:bg-[#fef2f2] transition-colors"
                  >
                    Delete Listing
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className={`px-6 py-3 rounded-[999px] text-sm font-medium shadow-button-shadow transition-transform transition-colors ${
                        saved
                          ? "bg-[#0f9d58] text-white cursor-default"
                          : "bg-[#c90202] text-white hover:bg-[#a10101] hover:scale-[1.02] active:scale-[0.98]"
                      }`}
                    >
                      {saved ? "Saved" : "Save Changes"}
                    </button>

                    <button
                      type="button"
                      onClick={handleCancel}
                      className="px-6 py-3 rounded-[999px] text-sm border border-[#0000001a] bg-white hover:bg-[#f5f5f5] transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </section>
      </main>

      {/* FOOTER (same family as CreateListingWithLogin) */}
      <footer className="bg-white py-10 relative mt-6">
        <img
          className="w-[calc(100%_-_160px)] max-w-[1200px] mx-auto top-0 left-0 right-0 h-px object-cover absolute inset-x-0"
          alt="Divider"
          src={divider}
        />

        <div className="w-[90%] mx-auto flex items-center justify-between pt-4">
          <p className="h-9 flex items-center justify-center font-subheading text-[length:var(--subheading-font-size)]">
            <span className="text-[#c90202] font-subheading">Thapar</span>
            <span className="text-black font-subheading">Kart</span>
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

export default EditListings;
