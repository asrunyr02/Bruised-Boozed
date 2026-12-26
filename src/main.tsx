import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "./components/Layout";
import Forsíða from "./Forsíða";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
import { Crew } from "./pages/TheCrew";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { path: "sagan-okkar", Component: About },
      { path: "teymi", Component: Crew },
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
