import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Chat from "./pages/Chat";

function AppWrapper() {
  const [isAuth, setIsAuth] = useState(false);
  const location = useLocation();

  // Hide Navbar & Footer on login/signup
  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <div className="h-screen flex flex-col bg-gray-900">

      {/* Navbar */}
      {!hideLayout && (
        <Navbar isAuth={isAuth} setIsAuth={setIsAuth} />
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <Routes>

          {/* Landing */}
          <Route path="/" element={<Landing />} />

          {/* Login */}
          <Route
            path="/login"
            element={
              !isAuth ? (
                <Login setIsAuth={setIsAuth} />
              ) : (
                <Navigate to="/chat" replace />
              )
            }
          />

          {/* Signup */}
          <Route
            path="/signup"
            element={
              !isAuth ? (
                <Signup setIsAuth={setIsAuth} />
              ) : (
                <Navigate to="/chat" replace />
              )
            }
          />

          {/* Protected Chat */}
          <Route
            path="/chat"
            element={
              isAuth ? (
                <Chat />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

        </Routes>
      </div>

      {/* Footer */}
      {!hideLayout && <Footer />}

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}

export default App;
