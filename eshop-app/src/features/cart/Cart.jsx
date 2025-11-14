import { fetchCart, deleteCart, clearCart } from "./CartSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TEXT } from "../../common/constants/textConstants";
import Footer from "../../components/ui/Footer";

function Cart() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);


   // cart ttl
  const total = items.reduce((sum, cartItem) => {
    const price = Number(cartItem.product.price);
    const quantity = cartItem.quantity ?? 1; 
    return sum + price * quantity;
  }, 0);
  // if (loading) return <p>{TEXT.LOADING}</p>;
  // if (!items.length) return <p>{TEXT.CART_VIEW}</p>;

   if (loading) return <p className="text-center text-success display-4 mt-5">{TEXT.LOADING}</p>;
    if (!items.length) return <p className="text-secondary text-center display-5 mt-5">{TEXT.CART_VIEW}</p>;
  
  return (
    <>
    <div className="container my-5">

     
      <div className="row justify-content-center">
        <div className="col-12 col-md-8">
          <h2 className="mb-4">{TEXT.CART}</h2>

          {items.map((cartItem) => (
            <div className="card shadow-sm mb-3" key={cartItem.id}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src={cartItem.product.image}
                    className="img-fluid rounded-start"
                    alt={cartItem.product.title}
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="card-title">{cartItem.product.title}</h5>
                      <p className="card-text text-muted small">
                        {cartItem.product.description}
                      </p>
                      <div className="d-flex align-items-center mt-2">
                        <span className="fw-bold fs-5 me-3">
                          ${cartItem.product.price}
                        </span>
                        <span className="badge bg-secondary">
                          Qty: {cartItem.quantity ?? 1}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3">
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => dispatch(deleteCart(cartItem.id))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

         
          <div
            className="d-flex justify-content-between align-items-center p-4 mt-5 bg-light shadow-sm rounded"
            style={{
              position: "relative",
              bottom: 0,
              width: "100%",
              marginBottom: "60px", 
            }}
          >
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
                        <h4 className="mb-0">Total Bill: ${total.toFixed(2)}</h4>

          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
   
    
  );
}
export default Cart;
