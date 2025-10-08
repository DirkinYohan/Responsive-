"use client";
import React, { useState } from "react";
import {
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  Plus,
  Play,
  Settings,
  LogOut,
  Heart,
  Calendar,
  Users,
  Radio,
} from "lucide-react";

export default function NetflixTemplate() {
  const [activeMenu, setActiveMenu] = useState("browse");

  const parties = [
    {
      name: "Inception",
      subtitle: "Dream within a dream",
      movieImage:
        "data:image/jpeg;base64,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",
      members: [
        "https://randomuser.me/api/portraits/women/44.jpg",
        "https://randomuser.me/api/portraits/men/46.jpg",
        "https://randomuser.me/api/portraits/women/47.jpg",
      ],
    },
    {
      name: "Avatar",
      subtitle: "Pandora adventures",
      movieImage:
        "https://image.tmdb.org/t/p/w500/ykUEbfpkf8d0w49pHh0AD2KrT52.jpg",
      members: ["https://randomuser.me/api/portraits/men/22.jpg"],
    },
    {
      name: "Interstellar",
      subtitle: "Exploring galaxies",
      movieImage:
        "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      members: [
        "https://randomuser.me/api/portraits/women/33.jpg",
        "https://randomuser.me/api/portraits/men/35.jpg",
        "https://randomuser.me/api/portraits/men/36.jpg",
      ],
    },
    {
      name: "The Dark Knight",
      subtitle: "Why so serious?",
      movieImage:
        "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      members: [
        "https://randomuser.me/api/portraits/men/41.jpg",
        "https://randomuser.me/api/portraits/men/42.jpg",
        "https://randomuser.me/api/portraits/women/43.jpg",
      ],
    },
  ];

  const continueWatching = [
    {
      title: "Breaking Bad",
      episode: "S5:E7",
      image:
        "data:image/jpeg;base64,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",
    },
    {
      title: "Stranger Things",
      episode: "S4:E3",
      image:
        "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    },
    {
      title: "The Witcher",
      episode: "S2:E6",
      image:
        "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
    },
    {
      title: "Money Heist",
      episode: "S3:E4",
      image:
        "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    },
  ];

  const friendsAvatars = [
    "https://randomuser.me/api/portraits/women/11.jpg",
    "https://randomuser.me/api/portraits/men/12.jpg",
    "https://randomuser.me/api/portraits/women/13.jpg",
    "https://randomuser.me/api/portraits/men/14.jpg",
    "https://randomuser.me/api/portraits/women/15.jpg",
    "https://randomuser.me/api/portraits/men/16.jpg",
  ];

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <div className="hidden md:flex w-60 bg-white shadow-lg flex-col">
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900">Netflix.</h1>
        </div>

        <nav className="flex-1 px-4">
          <div className="mb-6">
            <p className="text-xs text-gray-400 mb-3 px-3">Menu</p>
            <button
              onClick={() => setActiveMenu("browse")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 ${
                activeMenu === "browse"
                  ? "bg-red-50 text-red-600"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Radio className="w-5 h-5" />
              <span className="font-medium">Browse</span>
            </button>
            <button
              onClick={() => setActiveMenu("watchlist")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-gray-600 hover:bg-gray-50"
            >
              <Heart className="w-5 h-5" />
              <span className="font-medium">Watchlist</span>
            </button>
            <button
              onClick={() => setActiveMenu("coming")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50"
            >
              <Calendar className="w-5 h-5" />
              <span className="font-medium">Coming soon</span>
            </button>
          </div>

          <div className="mb-6">
            <p className="text-xs text-gray-400 mb-3 px-3">Social</p>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-gray-600 hover:bg-gray-50">
              <Users className="w-5 h-5" />
              <span className="font-medium">Friends</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50">
              <Radio className="w-5 h-5" />
              <span className="font-medium">Parties</span>
            </button>
          </div>

          <div>
            <p className="text-xs text-gray-400 mb-3 px-3">General</p>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-gray-600 hover:bg-gray-50">
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Log out</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        {/* Header */}
        <div className="bg-white px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between border-b gap-4">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
            <div className="relative ml-2 sm:ml-4">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-12 pr-12 py-2 w-48 sm:w-72 md:w-80 bg-gray-50 rounded-full text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button className="relative p-2">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-2 sm:gap-3">
              <img
                src="https://randomuser.me/api/portraits/women/55.jpg"
                alt="Ramona F."
                className="w-9 h-9 rounded-full"
              />
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-900">Ramona F.</p>
                <p className="text-xs text-gray-500">Level 12</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="p-4 sm:p-8">
          <div className="relative rounded-3xl overflow-hidden mb-8 h-64 sm:h-80 md:h-96 bg-gradient-to-r from-gray-700 to-gray-500">
            <img
              src="https://image.tmdb.org/t/p/w1280/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg"
              alt="Hero Banner"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-end p-6 sm:p-12">
              <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3 sm:mb-4">
                Dune: Part Two
              </h1>
              <p className="text-white text-sm sm:text-base mb-4">
                The saga continues on Arrakis...
              </p>
              <div className="flex gap-2 sm:gap-3">
                <button className="px-6 py-2 sm:px-8 sm:py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold flex items-center gap-2 text-sm sm:text-base">
                  <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                  Watch
                </button>
                <button className="p-2 sm:p-3 bg-gray-700/80 hover:bg-gray-600 text-white rounded-lg">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Parties Section */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Parties
              </h2>
              <div className="flex-1 h-px bg-gray-300"></div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {parties.map((party, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="relative mb-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden mx-auto mb-4">
                      <img
                        src={party.movieImage}
                        className="w-full h-full object-cover"
                        alt={party.name}
                      />
                    </div>
                    <div className="flex justify-center items-center gap-1">
                      {party.members.map((member, i) => (
                        <img
                          key={i}
                          src={member}
                          className="w-8 h-8 rounded-full border-2 border-white shadow"
                          alt=""
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1 text-center">
                    {party.name}
                  </h3>
                  <p className="text-sm text-gray-500 text-center">
                    {party.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Continue Watching */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
              Continue watching
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {continueWatching.map((item, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="relative rounded-xl overflow-hidden mb-3 aspect-video">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {item.episode}
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="hidden lg:flex w-20 bg-white shadow-lg flex-col items-center py-6 gap-4">
        <button className="w-12 h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg">
          <Plus className="w-6 h-6" />
        </button>
        {friendsAvatars.map((avatar, idx) => (
          <button key={idx} className="relative">
            <img
              src={avatar}
              alt=""
              className="w-12 h-12 rounded-full hover:ring-2 ring-red-500 transition-all"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
