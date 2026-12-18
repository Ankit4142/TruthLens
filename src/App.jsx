import { useState } from "react";
import "./index.css";
import Navbar   from "./components/Navbar";
import Footer   from "./components/Footer";
import HomePage    from "./pages/HomePage";
import CheckPage   from "./pages/CheckPage";
import AboutPage   from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Navbar page={page} onNavigate={setPage} />
      <main>
        {page === "home"    && <HomePage    onNavigate={setPage} />}
        {page === "check"   && <CheckPage   />}
        {page === "about"   && <AboutPage   />}
        {page === "contact" && <ContactPage />}
      </main>
      <Footer />
    </>
  );
}
