import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { RegionProvider } from "./context/RegionContext";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Accounts from "./pages/Accounts";
import Contact from "./pages/Contact";
import Education from "./pages/Education";
import Funding from "./pages/Funding";
import Instruments from "./pages/Instruments";
import Platforms from "./pages/Platforms";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/client/Dashboard";
import Profile from "./pages/client/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <RegionProvider>
          <Routes>
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/about" element={<Layout><About /></Layout>} />
            <Route path="/accounts" element={<Layout><Accounts /></Layout>} />
            <Route path="/contact" element={<Layout><Contact /></Layout>} />
            <Route path="/education" element={<Layout><Education /></Layout>} />
            <Route path="/funding" element={<Layout><Funding /></Layout>} />
            <Route path="/instruments" element={<Layout><Instruments /></Layout>} />
            <Route path="/platforms" element={<Layout><Platforms /></Layout>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
            <Route path="/profile" element={<Layout><Profile /></Layout>} />
          </Routes>
        </RegionProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
