import { useEffect, useState } from "react";
import api from "../axios/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    async function fetchProfile() {
      try {
        const res = await api.get("/api/me");
        if (mounted) setUser(res.data.user);
      } catch (err) {
        console.error(err);
        // token invalid or not present -> redirect to login
        localStorage.removeItem("token");
        navigate("/login");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchProfile();
    return () => {
      mounted = false;
    };
  }, [navigate]);

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium">Dashboard</h3>
        <button onClick={logout} className="text-sm text-red-600">
          Logout
        </button>
      </div>
      {user ? (
        <div>
          <p className="mb-1">
            <strong>Name:</strong> {user.name}
          </p>
          <p className="mb-1">
            <strong>Email:</strong> {user.email}
          </p>
          <p className="mb-1">
            <strong>Role:</strong> {user.role}
          </p>
          <p className="text-sm text-gray-600 mt-3">
            Member since: {new Date(user.created_at).toLocaleString()}
          </p>
        </div>
      ) : (
        <div>No user data</div>
      )}
    </div>
  );
}
