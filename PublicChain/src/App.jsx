import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/RegisterFixed";
import Dashboard from "./pages/Dashboard";
import PublicView from "./pages/PublicView";
import "./index.css";
import Admin from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-full max-w-md p-6">
          <nav className="flex justify-between mb-6">
            <h2 className="text-xl font-semibold">PublicChain</h2>
            <div className="space-x-4">
              <Link to="/public" className="text-gray-700">
                View
              </Link>
              <Link to="/login" className="text-blue-600">
                Login
              </Link>
              <Link to="/register" className="text-blue-600">
                Register
              </Link>
            </div>
          </nav>

          <Routes>
            <Route path="/public" element={<PublicView />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/" element={<Login />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
