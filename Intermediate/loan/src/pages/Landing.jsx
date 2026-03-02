import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import Navbar from "../components/Navbar";

export default function Landing() {
  const navigate = useNavigate();
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;

    gsap.fromTo(
      heroRef.current.querySelectorAll(".hero-item"),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-black text-white">
      <Navbar />

      <div
        ref={heroRef}
        className="flex flex-col items-center justify-center text-center h-[85vh] px-6"
      >
        <h1 className="hero-item text-5xl font-bold mb-6">
          Smart Loan Approval Predictor
        </h1>

        <p className="hero-item text-gray-300 max-w-xl mb-8">
          Predict your loan approval instantly using Machine Learning.
          Accurate, Fast and Reliable.
        </p>

        <button
          className="hero-item bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-lg transition shadow-lg"
          onClick={() => navigate("/loan")}
        >
          Check Eligibility
        </button>
      </div>
    </div>
  );
}
