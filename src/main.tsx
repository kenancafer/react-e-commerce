import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import "./style/index.css";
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
import { usersLoader } from "./routes/LoginRegister/loader";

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
        element: (
          <ProteinPage
            mainCategoryId="38fb5754-3068-4490-a12a-169fa564c675"
            subCategoryId="04c9618e-553a-43cd-a72e-b646215d23e5"
            subChildrenId="fc8db3ca-f0b6-4c35-9f43-319248a9526c"
          />
        ),
      },
      {
        path: "/Vitamins",
        element: (
          <VitaminsPage
            mainCategoryId="cae64711-98b9-48f4-82b4-c5d460718dcf"
            subCategoryId="a69a6f39-a7c1-49d6-8287-fee0e311ad43"
          />
        ),
      },
      {
        path: "/SportsFood",
        element: (
          <SportsFoodPage
            mainCategoryId="d3cdcefe-eedd-4ee0-a254-b821ed4e2b8c"
            subCategoryId="13e12b25-5f83-4d5a-b555-e252c9b39012"
          />
        ),
      },
      {
        path: "/Health",
        element: (
          <HealthPage
            mainCategoryId="cae64711-98b9-48f4-82b4-c5d460718dcf"
            subCategoryId="ff5b7fd9-f56e-4d8f-a0b4-edfc7836b615"
          />
        ),
      },
      {
        path: "/Food",
        element: (
          <FoodPage
            mainCategoryId="8eaeff30-3138-49ac-b120-0eac18866190"
            subCategoryId="5d0137ad-4d65-4b3d-9f20-d5e88d16ba55"
          />
        ),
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
        loader: usersLoader,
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
