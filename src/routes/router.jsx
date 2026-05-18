import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import Home from "../pages/home";
import About from "../pages/about";
import Products from "../pages/products";
import ProductDetails from "../pages/product-details";
import Contact from "../pages/contact";
import NotFound from "../pages/NotFound";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/products", element: <Products /> },
      { path: "/products/:id", element: <ProductDetails /> },
      { path: "/contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);