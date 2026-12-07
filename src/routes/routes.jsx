import { createBrowserRouter } from "react-router";
import NotFound from "../components/notFound/notFound";
import RootLayout from "../layouts/rootLayout";
import AuthForm from "../pages/auth-form/AuthForm";
import Home from "../pages/home/Home";
import Search from "../pages/search/Search";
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
        path: "/search",
        element: <Search />,
      },
      {
        path: "/*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
