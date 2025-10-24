import React from "react";
import humaImage from "/huma.jpeg";
import { ArrowRight } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#F8FAFC] to-[#E6F7F8] py-24 overflow-hidden font-[Poppins]">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-tr from-[#00A6A6]/20 to-[#F6A623]/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-[#F6A623]/20 to-[#00A6A6]/20 rounded-full blur-[100px] animate-pulse"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Side: 3D Image */}
        <div className="flex justify-center">
          <div className="relative group perspective-1000">
            {/* Glowing frame */}
            <div className="absolute -inset-5 bg-gradient-to-tr from-[#00A6A6] to-[#F6A623] rounded-3xl blur-2xl opacity-40 group-hover:opacity-70 transition-all duration-700"></div>

            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl transform group-hover:rotate-y-6 group-hover:scale-105 transition-all duration-700">
              <img
                src={humaImage}
                alt="Founder - Huma"
                className="rounded-3xl w-[380px] h-[460px] object-cover shadow-[0_10px_40px_rgba(0,0,0,0.15)]"
              />
            </div>

            {/* Floating Info Tags */}
            <div className="absolute -top-8 -left-8 bg-gradient-to-r from-[#00A6A6] to-[#02C1C1] text-white font-semibold px-5 py-2 rounded-full shadow-[0_5px_25px_rgba(0,166,166,0.4)] transform rotate-[-6deg] hover:scale-110 transition">
              216+ Students
            </div>
            <div className="absolute top-[42%] -right-10 bg-gradient-to-r from-[#F6A623] to-[#FFD166] text-white font-semibold px-5 py-2 rounded-full shadow-[0_5px_25px_rgba(246,166,35,0.4)] transform rotate-[6deg] hover:scale-110 transition">
              97% Results
            </div>
            <div className="absolute bottom-0 -left-10 bg-gradient-to-r from-[#001F2B] to-[#003F52] text-white font-semibold px-5 py-2 rounded-full shadow-[0_5px_25px_rgba(0,31,43,0.4)] transform -rotate-[4deg] hover:scale-110 transition">
              16+ Workshops
            </div>
          </div>
        </div>

        {/* Right Side: Text Section */}
        <div className="space-y-6 text-[#001F2B] leading-relaxed">
          {/* Section Title */}
          <h3 className="text-sm uppercase tracking-[4px] font-bold text-[#00A6A6] mb-2">
            ABOUT THE ACADEMY
          </h3>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Your Bridge Between{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A6A6] to-[#02C1C1] drop-shadow-md">
              SEO
            </span>{" "}
            &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6A623] to-[#FFD166] drop-shadow-md">
              Data Analytics
            </span>
          </h2>

          <p className="text-lg text-gray-700 font-medium">
            <strong className="text-[#001F2B] font-semibold">
              QuerySEO Academy & Consulting
            </strong>{" "}
            — founded by{" "}
            <span className="text-[#00A6A6] font-semibold">Huma</span> — is
            India’s first learning platform that blends{" "}
            <span className="text-[#F6A623] font-semibold">
              data science with SEO
            </span>{" "}
            to help marketers make smarter, data-driven decisions.
          </p>

          <p className="text-gray-700 text-base">
            We simplify technical tools like{" "}
            <strong className="text-[#001F2B]">SQL</strong>,{" "}
            <strong className="text-[#001F2B]">Google Data Studio</strong>, and
            data visualization — teaching how to apply them directly to real SEO
            strategies.
          </p>

          <p className="text-gray-700 text-base">
            Whether you’re a{" "}
            <span className="text-[#00A6A6] font-semibold">student</span>,{" "}
            <span className="text-[#00A6A6] font-semibold">freelancer</span>, or{" "}
            <span className="text-[#00A6A6] font-semibold">business owner</span>
            , QuerySEO transforms how you approach SEO — turning data into{" "}
            <span className="text-[#F6A623] font-semibold">growth</span>.
          </p>

          {/* Quote */}
          <div className="mt-6 text-[#001F2B] italic text-lg border-l-4 border-[#00A6A6] pl-4">
            “SEO + SQL = Smart Marketing Decisions.”
          </div>

          {/* CTA Button */}
          <button className="group relative inline-flex items-center gap-3 mt-8 bg-gradient-to-r from-[#00A6A6] to-[#02C1C1] text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,166,166,0.6)] hover:scale-105">
            <span>Learn More About QuerySEO</span>
            <ArrowRight
              size={22}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
