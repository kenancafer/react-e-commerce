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
} from "./root";
import ErrorPage from "./routes/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <HomePage />,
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
        path: "/ProductDetail",
        element: <ProductDetail />,
      },
      {
        path: "/AskedQuestion",
        element: <AskedQuestion />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
