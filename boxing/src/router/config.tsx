import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import ClassesPage from "../pages/classes/page";
import CoachesPage from "../pages/coaches/page";
import CoachDetailPage from "../pages/coaches/detail";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/classes",
    element: <ClassesPage />,
  },
  {
    path: "/coaches",
    element: <CoachesPage />,
  },
  {
    path: "/coaches/:slug",
    element: <CoachDetailPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;