import { Routes, Route } from "react-router-dom";
import Home from "@/pages/home";
import HomeV2 from "@/pages/home-v2";
import HomeV3 from "@/pages/home-v3";
import HomeV4 from "@/pages/home-v4";
import NotFound from "@/pages/not-found";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/home-v2" element={<HomeV2 />} />
      <Route path="/home-v3" element={<HomeV3 />} />
      <Route path="/home-v4" element={<HomeV4 />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App

