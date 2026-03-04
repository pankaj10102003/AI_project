import { useEffect, useState } from "react";
import API from "../services/api";

export default function MyWebsites() {
  const [websites, setWebsites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWebsites = async () => {
      try {
        const res = await API.get("/website/my");
        setWebsites(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWebsites();
  }, []);

  const downloadWebsite = async (id, name) => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:5000/api/website/download/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${name}.zip`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold mb-6">My Websites</h2>

      {websites.length === 0 ? (
        <p className="text-gray-500">No websites generated yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {websites.map((site) => (
            <div
              key={site._id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-lg mb-1">
                {site.projectName}
              </h3>

              <p className="text-sm text-gray-500 mb-4">
                {new Date(site.createdAt).toLocaleString()}
              </p>

              <button
                onClick={() => downloadWebsite(site._id, site.projectName)}
                className="text-blue-600 hover:underline text-sm"
              >
                Download
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
