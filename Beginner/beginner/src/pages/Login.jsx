import { useNavigate } from "react-router-dom";

export default function Login({ setIsAuth }) {
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsAuth(true);
    navigate("/chat");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-6 rounded w-80">
        <h2 className="text-xl mb-4">Login</h2>

        <input className="w-full p-2 mb-3 bg-gray-700 rounded" placeholder="Email" />
        <input className="w-full p-2 mb-4 bg-gray-700 rounded" placeholder="Password" type="password" />

        <button onClick={handleLogin} className="w-full bg-blue-500 py-2 rounded">
          Login
        </button>
      </div>
    </div>
  );
}
