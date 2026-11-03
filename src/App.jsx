import { useState } from "react";
import { Link, Route, Routes } from "react-router";
import "./App.css";
import NotFound from "./components/notFound/notFound";
import AuthForm from "./pages/auth-form/AuthForm";
import Search from "./pages/search/Search";
import Shop from "./pages/shop/Shop";
import ToDoList from "./pages/todo-list/ToDoList";
import Weather from "./pages/weather/Weather";

function App() {
  const [project, setProject] = useState("search");
  return (
    <>
      <ul className="flex p-5 rounded items-center justify-center gap-5">
        <li
          className={`border px-3 py-1 rounded cursor-pointer ${project == "form" ? "bg-blue-100" : ""}`}
        >
          <Link to="/form">پروژه فرم</Link>
        </li>
        <li
          className={`border px-3 py-1 rounded cursor-pointer ${project == "weather" ? "bg-blue-100" : ""}`}
        >
          <Link to="/weather">پروژه اب و هوا</Link>
        </li>

        <li
          className={`border px-3 py-1 rounded cursor-pointer ${project == "todo-list" ? "bg-blue-100" : ""}`}
        >
          <Link to="/todo-list">پروژه ToDoList</Link>
        </li>

        <li
          className={`border px-3 py-1 rounded cursor-pointer ${project == "shop" ? "bg-blue-100" : ""}`}
        >
          <Link to="/shop">پروژه فروشگاه</Link>
        </li>
        <li
          className={`border px-3 py-1 rounded cursor-pointer ${project == "shop" ? "bg-blue-100" : ""}`}
        >
          <Link to="/search">پروژه جستجو</Link>
        </li>
      </ul>
      <Routes>
        <Route path="/form" element={<AuthForm />}></Route>
        <Route path="/weather" element={<Weather />}></Route>
        <Route path="/todo-list" element={<ToDoList />}></Route>
        <Route path="/shop" element={<Shop />}></Route>
        <Route path="/search" element={<Search />}></Route>
        <Route path="/*" element={<NotFound />}></Route>
      </Routes>
    </>
  );
}

export default App;
