import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">
          AI Website Builder
        </h1>

        <div className="flex gap-6 items-center text-sm">
          <Link to="/generate" className="hover:text-blue-600">
            Generate
          </Link>

          <Link to="/my-websites" className="hover:text-blue-600">
            My Websites
          </Link>

          <button
            onClick={logout}
            className="text-red-500 hover:text-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
