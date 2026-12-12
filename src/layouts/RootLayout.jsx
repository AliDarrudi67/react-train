import { Outlet, useMatches } from "react-router";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";

const RootLayout = () => {
  const matches = useMatches();
  console.log(matches);
  const hideHeader = matches.some((match) => match.handle?.hideHeader);
  const hideFooter = matches.some((match) => match.handle?.hideFooter);
  console.log(hideHeader);
  console.log(hideFooter);
  return (
    <section id="root">
      {!hideHeader && <Header />}
      <main>
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
    </section>
  );
};
export default RootLayout;
