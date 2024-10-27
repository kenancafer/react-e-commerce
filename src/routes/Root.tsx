import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Footer } from "./HomePage/root";
import ScrollToTop from "./ScrollToTop";

const Root = () => {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Root;
