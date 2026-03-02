import { useState } from "react";

export default function LoanForm() {
  const [formData, setFormData] = useState({
    Gender: "",
    Married: "",
    Dependents: "",
    Education: "",
    Self_Employed: "",
    ApplicantIncome: "",
    CoapplicantIncome: "",
    LoanAmount: "",
    Loan_Amount_Term: "",
    Credit_History: "",
    Property_Area: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const response = await fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const data = await response.json();
  console.log("Backend response:", data);

  setResult(data.prediction);
};


return (
  <div className="min-h-screen flex items-center justify-center 
                  bg-gradient-to-br from-blue-900 via-indigo-900 to-black px-4 py-10">

    <div className="w-full max-w-5xl bg-white/10 backdrop-blur-lg 
                    border border-white/20 shadow-2xl 
                    rounded-2xl p-8">

      <h2 className="text-3xl font-bold text-white text-center mb-8">
        Loan Eligibility Predictor
      </h2>

      <form onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Gender */}
        <select
          name="Gender"
          onChange={handleChange}
          className="bg-white/20 text-white p-3 rounded-lg 
                     border border-white/30 outline-none
                     focus:ring-2 focus:ring-blue-400"
        >
          <option value="" className="text-black">Select Gender</option>
          <option className="text-black">Male</option>
          <option className="text-black">Female</option>
        </select>

        {/* Married */}
        <select
          name="Married"
          onChange={handleChange}
          className="bg-white/20 text-white p-3 rounded-lg 
                     border border-white/30 outline-none
                     focus:ring-2 focus:ring-blue-400"
        >
          <option value="" className="text-black">Married?</option>
          <option className="text-black">Yes</option>
          <option className="text-black">No</option>
        </select>

        {/* Dependents */}
        <select
          name="Dependents"
          onChange={handleChange}
          className="bg-white/20 text-white p-3 rounded-lg 
                     border border-white/30 outline-none
                     focus:ring-2 focus:ring-blue-400"
        >
          <option value="" className="text-black">Dependents</option>
          <option className="text-black">0</option>
          <option className="text-black">1</option>
          <option className="text-black">2</option>
          <option className="text-black">3+</option>
        </select>

        {/* Education */}
        <select
          name="Education"
          onChange={handleChange}
          className="bg-white/20 text-white p-3 rounded-lg 
                     border border-white/30 outline-none
                     focus:ring-2 focus:ring-blue-400"
        >
          <option value="" className="text-black">Education</option>
          <option className="text-black">Graduate</option>
          <option className="text-black">Not Graduate</option>
        </select>

        {/* Self Employed */}
        <select
          name="Self_Employed"
          onChange={handleChange}
          className="bg-white/20 text-white p-3 rounded-lg 
                     border border-white/30 outline-none
                     focus:ring-2 focus:ring-blue-400"
        >
          <option value="" className="text-black">Self Employed?</option>
          <option className="text-black">Yes</option>
          <option className="text-black">No</option>
        </select>

        {/* Applicant Income */}
        <input
          type="number"
          name="ApplicantIncome"
          placeholder="Applicant Income"
          onChange={handleChange}
          className="bg-white/20 text-white placeholder-gray-300 
                     p-3 rounded-lg border border-white/30 
                     outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Coapplicant Income */}
        <input
          type="number"
          name="CoapplicantIncome"
          placeholder="Coapplicant Income"
          onChange={handleChange}
          className="bg-white/20 text-white placeholder-gray-300 
                     p-3 rounded-lg border border-white/30 
                     outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Loan Amount */}
        <input
          type="number"
          name="LoanAmount"
          placeholder="Loan Amount"
          onChange={handleChange}
          className="bg-white/20 text-white placeholder-gray-300 
                     p-3 rounded-lg border border-white/30 
                     outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Loan Term */}
        <input
          type="number"
          name="Loan_Amount_Term"
          placeholder="Loan Term (e.g. 360)"
          onChange={handleChange}
          className="bg-white/20 text-white placeholder-gray-300 
                     p-3 rounded-lg border border-white/30 
                     outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Credit History */}
        <select
          name="Credit_History"
          onChange={handleChange}
          className="bg-white/20 text-white p-3 rounded-lg 
                     border border-white/30 outline-none
                     focus:ring-2 focus:ring-blue-400"
        >
          <option value="" className="text-black">Credit History</option>
          <option value="1" className="text-black">1 (Good)</option>
          <option value="0" className="text-black">0 (Bad)</option>
        </select>

        {/* Property Area */}
        <select
          name="Property_Area"
          onChange={handleChange}
          className="bg-white/20 text-white p-3 rounded-lg 
                     border border-white/30 outline-none
                     focus:ring-2 focus:ring-blue-400"
        >
          <option value="" className="text-black">Property Area</option>
          <option className="text-black">Urban</option>
          <option className="text-black">Rural</option>
          <option className="text-black">Semiurban</option>
        </select>

        {/* Button */}
        <button
          type="submit"
          className="md:col-span-2 mt-2 bg-gradient-to-r 
                     from-blue-500 to-indigo-600 
                     hover:from-blue-600 hover:to-indigo-700
                     py-3 rounded-lg text-white font-semibold 
                     shadow-lg transition duration-300"
        >
          Predict Loan Status
        </button>

      </form>

      {result && (
        <div className="mt-8 text-center">
          <p className={`text-2xl font-bold ${
            result === "Approved" ? "text-green-400" : "text-red-400"
          }`}>
            {result}
          </p>
        </div>
      )}

    </div>
  </div>
);

}
