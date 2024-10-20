import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Footer } from "./HomePage/root";

const Root = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Root;
