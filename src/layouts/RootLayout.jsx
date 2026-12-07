import { Outlet } from "react-router";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";

const RootLayout = () => {
  return (
    <section id="root">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </section>
  );
};
export default RootLayout;
