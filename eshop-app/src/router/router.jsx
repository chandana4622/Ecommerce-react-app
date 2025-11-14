import { createBrowserRouter } from "react-router-dom";
import Navbar from "../components/ui/Navbar";
import ProductList from "../features/products/ProductList";
import Cart from "../features/cart/Cart";
import ViewProdut from "../features/products/ViewProduct";
import Addproduct from "../features/admin/Addproduct";
import Editproduct from "../features/admin/Editproduct"; 

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    children: [                  
      {
        index: true,
        element: <ProductList />
      },
       {
      path: "cart",
      element: <Cart />
    },
    {  

      path: "products/:id", 
      element: <ViewProdut/>
    },
    {
      path: "addproduct",
      element: <Addproduct />
    },
     { path: "editproduct/:id", element: <Editproduct /> }
    ]
  }
]);
