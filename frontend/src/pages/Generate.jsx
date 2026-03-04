import { useState } from "react";
import API from "../services/api";

export default function Generate() {
  const [prompt, setPrompt] = useState("");
  const [projectName, setProjectName] = useState("");
  const [website, setWebsite] = useState(null);
  const [activePage, setActivePage] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateSite = async () => {
    if (!projectName || !prompt) {
      alert("Please enter project name and description");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/website/generate", {
        projectName,
        prompt,
      });

      setWebsite(res.data.website);
      setActivePage(res.data.website.pages[0]);
    } catch (err) {
      alert("Generation failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      {/* HERO */}
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold mb-3">
          Build websites using AI
        </h1>
        <p className="text-gray-600">
          Describe your idea and instantly generate a multi-page website.
        </p>
      </div>

      {/* INPUT CARD */}
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">
        <input
          type="text"
          placeholder="Project name (eg: Ice Cream Business)"
          className="w-full border rounded-lg p-3 mb-4"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
        />

        <textarea
          className="w-full border rounded-lg p-3"
          rows="4"
          placeholder="Describe your website idea..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <button
          onClick={generateSite}
          className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          {loading ? "Generating..." : "Generate Website"}
        </button>
      </div>

      {/* RESULT */}
      {website && (
        <div className="max-w-5xl mx-auto mt-10">
          <div className="flex gap-3 mb-4">
            {website.pages.map((page) => (
              <button
                key={page.name}
                onClick={() => setActivePage(page)}
                className={`px-4 py-2 rounded-full text-sm border ${
                  activePage?.name === page.name
                    ? "bg-blue-600 text-white"
                    : "bg-white"
                }`}
              >
                {page.name}
              </button>
            ))}
          </div>

          {activePage && (
            <div className="bg-white rounded-xl shadow overflow-hidden">
              <iframe
                title="preview"
                className="w-full h-[500px]"
                srcDoc={`<style>${activePage.css}</style>${activePage.html}`}
              />
            </div>
          )}

          <button
            className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
            onClick={() =>
              window.open(
                `http://localhost:5000/api/website/download/${website._id}`,
                "_blank"
              )
            }
          >
            Download Website
          </button>
        </div>
      )}
    </div>
  );
}
