import { createBrowserRouter } from "react-router";
import { Dashboard } from "./components/Dashboard";
import { Estoque } from "./components/Estoque";
import { Compras } from "./components/Compras";
import { Sair } from "./components/Sair";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "estoque", Component: Estoque },
      { path: "compras", Component: Compras },
      { path: "sair", Component: Sair },
    ],
  },
]);
