import React from 'react';

const CoursesSection = () => {
  const courses = [
    {
      id: 1,
      title: "SEO Training for Beginners",
      description:
        "Learn SEO step-by-step — from keyword research to ranking strategy — with practical exercises and live projects.",
      duration: "6 Weeks",
      format: "Online/Offline",
      formatIcon: "✓",
      image: "https://media.istockphoto.com/id/1385957068/photo/seo-search-engine-optimization-marketing-ranking-traffic-website-internet-business-technology.jpg?s=612x612&w=0&k=20&c=1IDmzJNcAl_ttoIIYE4AbXe98MKL02EiFs5b9hJnqrc=",
      gradient: "from-[#00A6A6] to-[#00C9C9]",
    },
    {
      id: 2,
      title: "SQL for Digital Marketers",
      description:
        "Understand your website traffic, campaigns, and audience data using SQL. No coding experience needed!",
      duration: "4 Weeks",
      format: "Includes real SQL dashboards.",
      formatIcon: "💬",
      image: "https://media.istockphoto.com/id/1800292591/photo/sql-structured-query-language-technology-concept-icon-virtual-screen.jpg?s=612x612&w=0&k=20&c=Natt2t_aFsr-KlPiMMQUPKIX6sbDb2hOTRhUFcSq6cA=",
      gradient: "from-[#F6A623] to-[#FFC107]",
    },
    {
      id: 3,
      title: "SEO + SQL Masterclass",
      description:
        "Our signature program that blends SEO strategy with SQL-based reporting. Perfect for freelancers & professionals.",
      duration: "8 Weeks",
      format: "With hands-on mentorship.",
      formatIcon: "💬",
      hasCheckmark: true,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQPJOLFyqkMcSLa7SdDg7CeYgIU6BEYzJQhw&s",
      gradient: "from-[#667EEA] to-[#764BA2]",
    },
    {
      id: 4,
      title: "Consulting for Small Businesses",
      description:
        "Get a personalized SEO + data strategy for your business — built around your traffic, leads, and ranking goals.",
      image: "https://www.divyaabhivyakti.com/wp-content/uploads/2024/09/Consulting.png",
      gradient: "from-[#FF6B6B] to-[#FF8E8E]",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 px-4 font-[Poppins]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Courses & Services{" "}
            <span className="block bg-gradient-to-r from-[#00A6A6] to-[#F6A623] bg-clip-text text-transparent">
              For Modern Marketers
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Hands-on programs to master <span className="font-semibold text-gray-800">SEO</span>,{" "}
            <span className="font-semibold text-gray-800">data analytics</span>, and{" "}
            <span className="font-semibold text-gray-800">digital marketing</span>.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {courses.map((course) => (
            <div key={course.id} className="relative group cursor-pointer rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-transform transform hover:scale-[1.03] bg-white">
              
              {/* Image */}
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-64 md:h-72 object-cover rounded-t-3xl"
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${course.gradient} opacity-20 group-hover:opacity-30 transition-opacity rounded-3xl`} />

              {/* Card Content */}
              <div className="p-6 relative z-10 flex flex-col h-full">
                {course.hasCheckmark && (
                  <span className="absolute top-4 right-4 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                )}

                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors duration-300">
                  {course.title}
                </h3>

                <p className="text-gray-700 mb-6 flex-grow leading-relaxed text-lg">
                  {course.description}
                </p>

                {(course.duration || course.format) && (
                  <div className="mt-auto pt-4 border-t border-gray-200">
                    <div className="flex items-center text-base font-semibold text-gray-700">
                      {course.duration && <span className="text-gray-900">{course.duration}</span>}
                      {course.duration && course.format && <span className="mx-2 text-gray-400">•</span>}
                      {course.format && (
                        <span className="text-gray-600">
                          {course.formatIcon && <span className="mr-2">{course.formatIcon}</span>}
                          {course.format}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="group relative bg-gradient-to-r from-[#00A6A6] to-[#00C9C9] hover:from-[#F6A623] hover:to-[#FFB74D] text-white font-extrabold py-4 px-12 rounded-2xl text-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <span className="flex items-center gap-3">
              <span className="text-xl">✓</span>
              Explore All Programs
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </span>
          </button>
          <p className="text-gray-500 mt-4 text-sm">
            Join 2,000+ marketers who transformed their careers
          </p>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
