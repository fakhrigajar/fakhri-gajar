import "remixicon/fonts/remixicon.css";
import "./assets/styles/style.css";
import "./assets/styles/tailwind.css";
import "react-toastify/dist/ReactToastify.css";
import { ConfigProvider } from "antd";
import { Navigate, Route, Routes, useLocation } from "react-router";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";
import WorkWithMe from "./components/Contact/WorkWithMe";
import { ToastContainer } from "react-toastify";
import BackgroundEffects from "./components/Custom/BackgroundEffects";
import Home from "./pages/Home";
import AchievementPage from "./pages/AchievementPage";
import { antdThemes } from "./lib/antdTheme";
import { useTheme } from "./context/theme";
import { useLanguage } from "./context/language";

function App() {
  const { theme } = useTheme();
  const { homePath } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    Aos.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  // Pick up the animated elements of the page that was just opened.
  useEffect(() => {
    Aos.refreshHard();
  }, [pathname]);

  return (
    <ConfigProvider theme={antdThemes[theme]}>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={theme}
      />
      <BackgroundEffects />
      {/* Keyed so its scroll spy finds the sections of the page that is open. */}
      <Header key={pathname} />
      {/* English at the root, Azerbaijani under /az (see src/i18n/languages.js). */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/achievements/:slug" element={<AchievementPage />} />
        <Route path="/az" element={<Home />} />
        <Route path="/az/achievements/:slug" element={<AchievementPage />} />
        <Route path="*" element={<Navigate to={homePath} replace />} />
      </Routes>
      <Footer />
      <WorkWithMe />
    </ConfigProvider>
  );
}

export default App;
