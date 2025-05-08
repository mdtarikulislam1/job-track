

const OurMission = () => {
  
  return (
    <section className="bg-white py-12 px-4 md:px-20">
      <div className="max-w-6xl mx-auto text-center" data-aos="fade-up">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Empowering Careers with Smart Job Tracking
        </h2>
        <p className="text-gray-600 text-lg mb-10">
          At Job Track, we help you manage your job applications, stay on schedule, and boost your chances of success.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {missionData.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        <button
          className="mt-10 px-6 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition"
          data-aos="zoom-in"
          data-aos-delay="700"
        >
          Start Tracking Your Jobs Today
        </button>
      </div>
    </section>
  );
};

const missionData = [
  {
    title: "✅ Track Every Application",
    description: "Easily manage and monitor all your job applications from one place.",
  },
  {
    title: "✅ Stay Organized",
    description: "Never miss an interview or deadline with automatic reminders.",
  },
  {
    title: "✅ Get Insights",
    description: "See which applications get responses and optimize your approach.",
  },
  {
    title: "✅ Built for Job Seekers",
    description: "Designed to reduce stress and save your valuable time.",
  },
];

export default OurMission;
