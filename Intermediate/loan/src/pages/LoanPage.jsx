import Navbar from "../components/Navbar";
import LoanForm from "../components/LoanForm";

export default function LoanPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-800 to-indigo-900">
      <Navbar />
      <div className="flex justify-center items-center py-16">
        <LoanForm />
      </div>
    </div>
  );
}
