import { createBrowserRouter } from "react-router";
import NotFound from "../components/notFound/notFound";
import PrivateRoute from "../components/PrivateRoute";
import RootLayout from "../layouts/rootLayout";
import AuthForm from "../pages/auth-form/AuthForm";
import Home from "../pages/home/Home";
import Search from "../pages/search/Search";
import Details from "../pages/shop/details/Details";
import Shop from "../pages/shop/Shop";
import ToDoList from "../pages/todo-list/ToDoList";
import Weather from "../pages/weather/Weather";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/form",
        element: <AuthForm />,
      },
      {
        path: "/weather",
        element: <Weather />,
      },
      {
        path: "/todo-list",
        element: <ToDoList />,
      },
      {
        path: "/shop",
        element: <Shop />,
      },
      {
        path: "/shop/details/:id",
        element: (
          <PrivateRoute>
            <Details />
          </PrivateRoute>
        ),
      },
      {
        path: "/search",
        element: <Search />,
      },
      {
        path: "/*",
        element: <NotFound />,
        handle: { hideHeader: true, hideFooter: true },
      },
    ],
  },
]);

export default router;
