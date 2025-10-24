import React from "react";
import { GraduationCap, Phone } from "lucide-react";
import heroVideo from "/hero-bg1.mp4"; // 🎥 add your background video file in `public` folder

const HeroSection = () => {
  return (
    <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-6 bg-[#001F2B] text-white overflow-hidden font-[Poppins]">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover brightness-[0.3] scale-110"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#001F2B]/70 via-[#001F2B]/50 to-[#004B61]/70 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl animate-zoomOut text-center">
        {/* Font Applied to Headings and Text */}
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
          Master <span className="text-[#00A6A6]">SEO with Data</span> — Learn Smarter. Rank Faster.
        </h1>

        <p className="text-gray-300 text-base md:text-lg mb-8 px-3 drop-shadow-md">
          At{" "}
          <span className="text-[#F6A623] font-semibold">
            QuerySEO Academy & Consulting
          </span>
          , we combine
          <span className="text-white font-semibold"> SEO strategies </span>
          with
          <span className="text-white font-semibold"> SQL data insights </span>
          to help you understand, analyze, and grow your online presence.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center animate-zoomOut delay-200">
          <button className="flex items-center justify-center gap-2 bg-[#00A6A6] text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-500 transform hover:scale-110 hover:shadow-[0_0_25px_#00A6A6] hover:bg-[#F6A623] hover:text-[#001F2B] active:scale-95">
            <GraduationCap size={22} />
            Start Learning SEO + SQL
          </button>

          <button className="flex items-center justify-center gap-2 border-2 border-[#00A6A6] px-8 py-3 rounded-full font-semibold text-lg text-[#00A6A6] transition-all duration-500 transform hover:scale-110 hover:bg-[#00A6A6] hover:text-white hover:shadow-[0_0_25px_#00A6A6] active:scale-95">
            <Phone size={22} />
            Book a Free Strategy Call
          </button>
        </div>

        {/* Tagline */}
        <p className="mt-10 text-gray-400 italic tracking-wide animate-fadeIn">
          “Turning Data into Digital Growth.”
        </p>
      </div>

      {/* Floating Lights for 3D Effect */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#00A6A6]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#F6A623]/10 rounded-full blur-3xl animate-pulse"></div>
    </section>
  );
};

export default HeroSection;
