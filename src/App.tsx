import { createBrowserRouter, RouterProvider, Navigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next"; // Ensure you have this installed
import "./App.css";
import FullLayout from "./core/layouts/FullLayout";
import NotFoundPage from "./core/NotFoundPage";
import HomePage from "./pages/HomePage";

/**
 * Wrapper component to synchronize the URL language (/:lang)
 * with your i18next instance.
 */
const LanguageLayoutWrapper = () => {
  const { lang } = useParams();
  const { i18n } = useTranslation();

  useEffect(() => {
    // If the language in the URL is different from the current state, update it.
    if (lang && i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n]);

  // Render the existing FullLayout, which should contain an <Outlet />
  return <FullLayout />;
};

const RootRedirect = () => {
  const { i18n } = useTranslation();
  const detected = i18n.language;
  const baseLang = detected.split("-")[0];
  console.log(detected);
  console.log(baseLang);
  const supported = i18n.options.supportedLngs as string[];
  const langToRedirect = supported.includes(baseLang)
    ? baseLang
    : (i18n.options.fallbackLng as string);
  return <Navigate to={`/${langToRedirect}`} replace />;
};

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <NotFoundPage />, // Handles errors globally
    children: [
      // 1. Redirect Root to Default Language (e.g., English)
      {
        path: "/",
        element: <RootRedirect />,
      },

      // 2. Language Dynamic Route
      {
        path: "/:lang",
        element: <LanguageLayoutWrapper />, // Wraps layout to sync language
        children: [
          {
            index: true, // Matches "/:lang/" exactly
            element: <HomePage />,
          },
          // Add other pages here, e.g.:
          // { path: "about", element: <AboutPage /> }
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
