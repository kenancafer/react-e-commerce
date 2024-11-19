import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Footer } from "./HomePage/root";
import ScrollToTop from "./ScrollToTop";

const Root = () => {
  const location = useLocation();

  // Footer'ın görünmemesi gereken yollar
  const hideFooterPaths = ["/PaymentPage"];

  const shouldShowFooter = !hideFooterPaths.includes(location.pathname);
  return (
    <>
      <ScrollToTop />
      {shouldShowFooter && <Navbar />}
      <Outlet />
      {shouldShowFooter && <Footer />}
    </>
  );
};

export default Root;
