import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import "./index.css";
import Root from "./routes/Root";
import {
  HomePage,
  ProteinPage,
  SportsFoodPage,
  VitaminsPage,
  HealthPage,
  FoodPage,
  AllProductPage,
  ContactPage,
  AboutUs,
  ProductDetail,
  AskedQuestion,
  LoginRegister,
  AccountInformation,
  PaymentPage,
} from "./root";
import ErrorPage from "./routes/ErrorPage";
import { fetchBestSellers } from "./components/BestSeller/loader";
import { fetchAllProduct } from "./routes/AllProductPage/loader";
import { fetchProductDetails } from "./routes/ProductDetails/loader";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <HomePage />,
        loader: fetchBestSellers,
      },
      {
        path: "/Protein",
        element: <ProteinPage />,
      },
      {
        path: "/Vitamins",
        element: <VitaminsPage />,
      },
      {
        path: "/SportsFood",
        element: <SportsFoodPage />,
      },
      {
        path: "/Health",
        element: <HealthPage />,
      },
      {
        path: "/Food",
        element: <FoodPage />,
      },
      {
        path: "/AllProduct",
        element: <AllProductPage />,
        loader: fetchAllProduct,
      },
      {
        path: "/Contact",
        element: <ContactPage />,
      },
      {
        path: "/AboutUs",
        element: <AboutUs />,
      },
      {
        path: "/products/:slug",
        element: <ProductDetail />,
        loader: fetchProductDetails,
      },
      {
        path: "/AskedQuestion",
        element: <AskedQuestion />,
      },
      {
        path: "/LoginRegister",
        element: <LoginRegister />,
      },
      {
        path: "/AccountInformation",
        element: <AccountInformation />,
      },
      {
        path: "/PaymentPage",
        element: <PaymentPage />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
