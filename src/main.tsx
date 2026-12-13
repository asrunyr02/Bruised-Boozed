import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "./components/Layout";
import { NotFound } from "./pages/NotFound";
import { Forsíða } from "./pages/Forsíða";
import { About } from "./pages/About";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { path: "sagan-okkur", Component: About },
      { path: "*", Component: NotFound },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Forsíða />
    <RouterProvider router={router} />
  </StrictMode>,
);
