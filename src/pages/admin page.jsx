// src/pages/admin page.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Admin_Page.css";

export const AdminPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Load dark mode & admin flag
  useEffect(() => {
    try {
      const storedDark = localStorage.getItem("adminDarkMode");
      if (storedDark === "true") setDarkMode(true);

      const storedAdmin = localStorage.getItem("isAdmin");
      setIsAdmin(storedAdmin === "true");
    } catch {
      setIsAdmin(false);
    }
  }, []);

  const handleBack = () => navigate(-1);
  const handleHome = () => navigate("/landing-login");

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("adminDarkMode", next ? "true" : "false");
      } catch {}
      return next;
    });
  };

  // ❗ Non-admin "back page"
  if (!isAdmin) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white text-black px-4">
        <p className="text-2xl font-semibold mb-3 text-center">
          This page is only for admins.
        </p>
        <p className="text-sm text-gray-600 mb-6 text-center max-w-md">
          You’re logged in as a regular user. If you think this is a mistake, log in with your admin
          account (e.g. <span className="font-mono">admin@thapar.edu</span>).
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition text-sm"
          >
            Go Back
          </button>
          <button
            type="button"
            onClick={() => navigate("/landing-login")}
            className="px-4 py-2 rounded-lg bg-black text-white hover:bg-[#1a1a1a] transition text-sm"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  // ✅ Admin view below this line

  const pageBg = darkMode ? "bg-[#050505] text-white" : "bg-white text-black";
  const cardBg = darkMode ? "bg-[#111111] border border-[#333333]" : "bg-white";
  const subtleText = darkMode ? "text-gray-400" : "text-gray-500";
  const borderColor = darkMode ? "border-[#333333]" : "border-gray-200";

  return (
    <div
      className={`${pageBg} overflow-hidden w-full min-h-screen relative p-6 transition-colors`}
    >
      {/* ---------- HEADER ---------- */}
      <div className="flex items-center justify-between w-full">
        {/* BACK + BRAND */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="text-2xl cursor-pointer hover:text-[#c90202] transition"
          >
            ←
          </button>

          <div>
            <p className="text-lg font-bold">
              <span className="text-[#c90202]">Thapar</span>
              <span className={darkMode ? "text-white" : "text-black"}>Kart</span>
            </p>
            <p className={`text-sm ${subtleText} -mt-1`}>Moderation &amp; Reports</p>
          </div>
        </div>

        {/* RIGHT: HOME + SEARCH + EXPORT + THEME */}
        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            className={`px-3 py-2 rounded-lg text-sm border ${borderColor} hover:bg-[#262626] transition ${
              darkMode ? "bg-[#121212]" : "bg-[#f5f5f5] hover:bg-[#e5e5e5]"
            }`}
          >
            {darkMode ? "Light mode" : "Dark mode"}
          </button>

          {/* Home */}
          <button
            onClick={handleHome}
            className={`px-4 py-2 rounded-lg border ${borderColor} hover:bg-[#f2f2f2] transition text-sm ${
              darkMode ? "bg-[#111111] hover:bg-[#1f1f1f]" : "bg-white"
            }`}
          >
            Home
          </button>

          {/* Search input */}
          <div
            className={`flex items-center rounded-lg px-3 py-2 border ${borderColor} ${
              darkMode ? "bg-[#111111]" : "bg-white"
            }`}
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search listings, users, reports"
              className={`outline-none text-sm w-full ${
                darkMode ? "bg-transparent text-gray-200 placeholder:text-gray-500" : "text-gray-700"
              }`}
            />
          </div>

          {/* Search button */}
          <button
            type="button"
            className={`px-4 py-2 rounded-lg text-sm transition ${
              darkMode
                ? "bg-[#333333] hover:bg-[#444444] text-white"
                : "bg-gray-300 hover:bg-gray-400 text-black"
            }`}
          >
            Search
          </button>

          {/* Export CSV */}
          <button
            type="button"
            className={`px-4 py-2 rounded-lg border ${borderColor} text-sm font-medium transition ${
              darkMode ? "bg-[#111111] hover:bg-[#1f1f1f]" : "bg-white hover:bg-gray-100"
            }`}
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* ---------- STATS CARDS ---------- */}
      <div className="grid grid-cols-3 gap-6 mt-10">
        <div className={`p-5 rounded-xl shadow ${cardBg}`}>
          <p className={`text-sm ${subtleText}`}>Active users</p>
          <h2 className="text-3xl font-bold mt-2">1,240</h2>
          <p className={`text-sm mt-1 ${subtleText}`}>This month</p>
        </div>

        <div className={`p-5 rounded-xl shadow ${cardBg}`}>
          <p className={`text-sm ${subtleText}`}>Active listings</p>
          <h2 className="text-3xl font-bold mt-2">842</h2>
          <p className={`text-sm mt-1 ${subtleText}`}>Available & recent</p>
        </div>

        <div className={`p-5 rounded-xl shadow ${cardBg}`}>
          <p className={`text-sm ${subtleText}`}>Open reports</p>
          <h2 className="text-3xl font-bold mt-2">6</h2>
          <p className={`text-sm mt-1 ${subtleText}`}>Awaiting review</p>
        </div>
      </div>

      {/* ---------- CONTENT AREA ---------- */}
      <div className="flex gap-6 w-full mt-10">
        {/* LEFT: TABLE */}
        <div className={`flex-1 rounded-xl shadow p-5 ${cardBg}`}>
          <h3 className="font-semibold text-lg mb-4">Reported Listings</h3>

          <div className={`border-b pb-2 flex justify-between text-sm font-semibold ${subtleText}`}>
            <span>Listing</span>
            <span>Reporter</span>
            <span>Actions</span>
          </div>

          {/* Row 1 */}
          <div className={`flex justify-between items-center py-4 border-b ${borderColor}`}>
            <div>
              <p className="font-semibold">Old Chemistry Textbook</p>
              <p className={`text-sm ${subtleText}`}>ajay123 • ₹350</p>
            </div>
            <p className="text-sm">richa_99</p>

            <div className="flex gap-2">
              <button
                className={`px-3 py-2 rounded-lg text-sm border ${borderColor} hover:bg-[#262626] transition ${
                  darkMode ? "bg-[#111111]" : "bg-white hover:bg-gray-100"
                }`}
              >
                View
              </button>
              <button
                className={`px-3 py-2 rounded-lg text-sm border ${borderColor} hover:bg-[#262626] transition ${
                  darkMode ? "bg-[#111111]" : "bg-white hover:bg-gray-100"
                }`}
              >
                Message
              </button>
              <button className="px-3 py-2 rounded-lg text-sm bg-[#d21b1b] hover:bg-[#b11616] text-white transition">
                Remove
              </button>
            </div>
          </div>

          {/* Row 2 */}
          <div className={`flex justify-between items-center py-4 border-b ${borderColor}`}>
            <div>
              <p className="font-semibold">Used iPhone Charger (Fake)</p>
              <p className={`text-sm ${subtleText}`}>phone_seller • ₹150</p>
            </div>
            <p className="text-sm">support_team</p>

            <div className="flex gap-2">
              <button
                className={`px-3 py-2 rounded-lg text-sm border ${borderColor} hover:bg-[#262626] transition ${
                  darkMode ? "bg-[#111111]" : "bg-white hover:bg-gray-100"
                }`}
              >
                View
              </button>
              <button
                className={`px-3 py-2 rounded-lg text-sm border ${borderColor} hover:bg-[#262626] transition ${
                  darkMode ? "bg-[#111111]" : "bg-white hover:bg-gray-100"
                }`}
              >
                Ban user
              </button>
            </div>
          </div>

          {/* Row 3 */}
          <div className="flex justify-between items-center py-4">
            <div>
              <p className="font-semibold">Bicycle without brakes</p>
              <p className={`text-sm ${subtleText}`}>cycle_pro • ₹1,000</p>
            </div>
            <p className="text-sm">hostel_welfare</p>

            <div className="flex gap-2">
              <button
                className={`px-3 py-2 rounded-lg text-sm border ${borderColor} hover:bg-[#262626] transition ${
                  darkMode ? "bg-[#111111]" : "bg-white hover:bg-gray-100"
                }`}
              >
                View
              </button>
              <button className="px-3 py-2 rounded-lg text-sm bg-[#d21b1b] hover:bg-[#b11616] text-white transition">
                Disable listing
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Quick Actions + Recent Activity */}
        <div className="w-[30%] flex flex-col gap-6">
          <div className={`rounded-xl shadow p-5 ${cardBg}`}>
            <h3 className="font-semibold mb-3">Quick actions</h3>

            <div
              className={`border rounded-lg p-3 mb-3 cursor-pointer transition ${borderColor} ${
                darkMode ? "hover:bg-[#1f1f1f]" : "hover:bg-gray-100"
              }`}
            >
              Generate weekly report
              <p className={`text-xs mt-1 ${subtleText}`}>CSV of listings &amp; reports</p>
            </div>

            <div
              className={`border rounded-lg p-3 mb-3 cursor-pointer transition ${borderColor} ${
                darkMode ? "hover:bg-[#1f1f1f]" : "hover:bg-gray-100"
              }`}
            >
              Moderators
              <p className={`text-xs mt-1 ${subtleText}`}>Manage moderator accounts</p>
            </div>

            <div
              className={`border rounded-lg p-3 cursor-pointer transition ${borderColor} ${
                darkMode ? "hover:bg-[#1f1f1f]" : "hover:bg-gray-100"
              }`}
            >
              Site settings
              <p className={`text-xs mt-1 ${subtleText}`}>Categories, rules, policies</p>
            </div>
          </div>

          <div className={`rounded-xl shadow p-5 ${cardBg}`}>
            <h3 className="font-semibold mb-2">Recent activity</h3>
            <p className={`text-sm border-b pb-2 mb-2 ${borderColor}`}>
              Listing #TK1023 marked sold
            </p>
            <p className={`text-sm border-b pb-2 mb-2 ${borderColor}`}>
              New report: &quot;Inaccurate item&quot;
            </p>
            <p className="text-sm">User xyz_zdfd banned for 3 days</p>
          </div>
        </div>
      </div>

      <p className={`mt-8 text-xs ${subtleText}`}>
        Admin tools and moderation flows follow the SRS and admin use-cases defined in the project.
      </p>
    </div>
  );
};

export default AdminPage;
