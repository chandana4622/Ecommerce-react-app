import React, { useState,useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./productSlice";
import { addToCart } from "../cart/CartSlice";
import {useNavigate} from "react-router-dom";
import { TEXT } from "../../common/constants/textConstants";


function ProductList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { products, loading, error, searchInput } = useSelector((state) => state.products);
    const [addedProductId, setAddedProductId] = useState(null);

//search
const filteredProducts = products.filter((prd) =>
  prd.title?.toLowerCase().includes(searchInput.toLowerCase())
);


  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAdd = (product) => {
    dispatch(addToCart(product))
    .unwrap() 
      .then(() => {
        setAddedProductId(product.id); 
        setTimeout(() => setAddedProductId(null), 2000); 
      })
      .catch((err) => {
        console.error("Add to cart failed:", err);
      });

  };

  //view single prd
  const handleView = (prd) => {
    navigate(`products/${prd.id}`);

  }

  if (loading) return <p className="text-center text-success display-4 mt-5">{TEXT.LOADING}</p>;
  if (error) return <p className="text-danger text-center mt-5">{TEXT.ERROR}</p>;

  return (
    <>

    <section className="container my-5">
  <div className="row g-4">
    {filteredProducts.length > 0 ? (
      filteredProducts.map((prd) => (
        <div className="col-md-3" key={prd.id}>
          <div className="card h-100 shadow-sm">
            <img
              src={prd.image}
              className="card-img-top object-fit-contain"
              alt={prd.title}
              height="200"
            />
            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <h5 className="card-title text-truncate">{prd.title}</h5>
                <p className="card-text small text-muted">{prd.description}</p>
                <p className="fw-bold">${prd.price}</p>
              </div>

              
            <div className="d-flex justify-content-between align-items-center mt-3">
                <button
                  className="btn btn-primary w-50 me-2 text-nowrap d-flex justify-content-center align-items-center"
                  onClick={() => handleAdd(prd)}
                >
                  <i className="fa fa-shopping-cart me-2"></i>
                  <span>{TEXT.ADD_PRODUCT}</span>
                </button>

                <button
                  className="btn btn-outline-primary w-50 text-nowrap d-flex justify-content-center align-items-center"
                  onClick={() => handleView(prd)}
                >
                  <i className="fa fa-eye me-2"></i>
                  <span>{TEXT.VIEW_PRODUCT}</span>
                </button>
              </div>


              {addedProductId === prd.id && (
                <p className="text-success text-center mt-2 small">
                  Item added to cart!
                </p>
              )}
            </div>
          </div>
        </div>
      ))
    ) : (
      <p className="text-center text-muted">No products found.</p>
    )}
  </div>
</section>
<footer className="bg-dark text-white text-center py-3 mt-auto" style={{"position":"relative"}}> 
  <div className="container"> <p className="mb-0"> © {new Date().getFullYear()} Eshop. All rights 
    reserved. </p> </div> </footer>

    </>
   
  );
}

export default ProductList;