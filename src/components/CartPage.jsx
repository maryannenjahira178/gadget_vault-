import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const CartPage = ({ cart, removeFromCart }) => {

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + Number(item.product_cost),
    0
  );

  return (

    <div className="container mt-5">

      <h1 className="text-light mb-4">
        Your Shopping Cart
      </h1>

      {cart.length === 0 ? (

        <div className="card p-4 text-center">
          <h4 className="text-light">
            No items in cart
          </h4>
        </div>

      ) : (

        <>
          <div className="row">

            {cart.map((item, index) => (

              <div className="col-md-6 mb-4" key={index}>

                <div className="card cart-page-card p-3">

                  <div className="d-flex align-items-center">

                    <img
                      src={`http://maryanne.alwaysdata.net/static/images/${item.product_photo}`}
                      alt=""
                      className="cart-page-img"
                    />

                    <div className="ms-3 flex-grow-1">

                      <h5 className="text-light">
                        {item.product_name}
                      </h5>

                      <p className="text-warning">
                        Ksh {item.product_cost}
                      </p>

                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(index)}
                    >
                      ✕
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* TOTAL */}
          <div className="cart-total-box mt-4">

            <h3 className="text-light">
              Total: Ksh {total}
            </h3>

            <button
              className="checkout-btn mt-3"
              onClick={() =>
                navigate("/makepayment", {
                  state: { cart }
                })
              }
            >
              Proceed to Checkout
            </button>

          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;