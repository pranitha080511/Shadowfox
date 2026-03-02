import { useEffect } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

export default function Landing() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".animate-section", {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        stagger: 0.3,
      });
    });

    return () => ctx.revert(); // cleanup (important)
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">

      {/* ================= HOME ================= */}
      <section id="home" className="animate-section min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Smart <span className="text-blue-400">AI Messenger</span>
        </h1>

        <p className="max-w-2xl text-lg text-gray-200 leading-relaxed mb-8">
          A next-generation messaging platform designed to enhance typing
          speed and accuracy using AI-powered next-word prediction based
          on N-gram language models.
        </p>

        <div className="flex gap-4">
          <Link
            to="/login"
            className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg text-lg font-semibold transition"
          >
            Get Started
          </Link>

          <Link
            to="/about"
            className="border border-gray-500 hover:border-white px-8 py-3 rounded-lg text-lg transition"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section  id="about" className="animate-section py-20 px-6 md:px-20 bg-gray-900/70">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          About DNP Messenger
        </h2>

        <p className="max-w-4xl mx-auto text-center text-gray-200 text-lg leading-relaxed">
          DNP Messenger is an intelligent communication platform that
          integrates Artificial Intelligence directly into everyday
          messaging. By leveraging N-gram language models, the system
          understands contextual word patterns and predicts upcoming
          words in real time. This significantly reduces typing effort,
          improves accuracy, and delivers a seamless chat experience
          across devices.
        </p>
      </section>

      {/* ================= FEATURES ================= */}
      <section id="features" className="animate-section py-20 px-6 md:px-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Key Features
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-gray-800/80 p-6 rounded-xl shadow-lg border border-white/10">
            <h3 className="text-xl font-semibold mb-3 text-blue-400">
              AI Next-Word Prediction
            </h3>
            <p className="text-gray-200 leading-relaxed">
              Uses Trigram (N-gram) language modeling to predict the most
              probable next words based on user context, enabling faster
              and smarter typing.
            </p>
          </div>

          <div className="bg-gray-800/80 p-6 rounded-xl shadow-lg border border-white/10">
            <h3 className="text-xl font-semibold mb-3 text-blue-400">
              Real-Time Suggestions
            </h3>
            <p className="text-gray-200 leading-relaxed">
              Word suggestions appear instantly while typing, similar to
              modern smart keyboards, improving user efficiency and
              comfort.
            </p>
          </div>

          <div className="bg-gray-800/80 p-6 rounded-xl shadow-lg border border-white/10">
            <h3 className="text-xl font-semibold mb-3 text-blue-400">
              Scalable Architecture
            </h3>
            <p className="text-gray-200 leading-relaxed">
              Built with modular frontend and backend components, making
              it easy to extend with larger datasets, advanced models,
              and real-time APIs.
            </p>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section id="testimonials" className="animate-section py-20 px-6 md:px-20 bg-gray-900/70">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What Users Say
        </h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div className="bg-gray-800/80 p-6 rounded-xl shadow-lg">
            <p className="text-gray-200 italic mb-4">
              “The AI word prediction feels natural and significantly
              reduces the time I spend typing messages.”
            </p>
            <h4 className="font-semibold text-blue-400">
              — Student Developer
            </h4>
          </div>

          <div className="bg-gray-800/80 p-6 rounded-xl shadow-lg">
            <p className="text-gray-200 italic mb-4">
              “A clean UI combined with intelligent typing suggestions
              makes this application feel modern and practical.”
            </p>
            <h4 className="font-semibold text-blue-400">
              — UI/UX Reviewer
            </h4>
          </div>
        </div>
      </section>

    </div>
  );
}
