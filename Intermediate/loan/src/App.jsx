import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import LoanPage from "./pages/LoanPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/loan" element={<LoanPage />} />
      </Routes>
    </Router>
  );
}
