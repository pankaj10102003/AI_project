import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Generate from "./pages/Generate";
import MyWebsites from "./pages/MyWebsites";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Layout>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/generate" element={<Generate />} />
          <Route path="/my-websites" element={<MyWebsites />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
