import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import FullLayout from "./core/layouts/FullLayout";
import NotFoundPage from "./core/NotFoundPage";
import HomePage from "./pages/HomePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <FullLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      }
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
