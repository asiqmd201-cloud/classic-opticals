import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext.jsx";

const Cart = () => {
  const { items, removeFromCart, updateQty, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Placeholder checkout flow - wire up a payment gateway (Razorpay,
    // Stripe, etc.) here for a production launch.
    toast.success("Order placed! We'll email you a confirmation shortly.");
    clearCart();
    navigate("/");
  };

  return (
    <>
      <Helmet><title>Your Cart | Classic Opticals</title></Helmet>

      <section className="container-page py-12 max-w-3xl">
        <h1 className="text-3xl mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-ink/50 mb-6">Your cart is empty.</p>
            <Link to="/shop" className="btn-primary">Browse Frames</Link>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-mist border-y border-mist">
              {items.map((item) => (
                <li key={item._id} className="py-5 flex items-center gap-4">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-mist shrink-0">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : null}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-ink/50">₹{item.price} each</p>
                  </div>
                  <input
                    type="number"
                    min={1}
                    max={item.stock}
                    value={item.qty}
                    onChange={(e) => updateQty(item._id, Number(e.target.value))}
                    aria-label={`Quantity for ${item.name}`}
                    className="w-16 rounded-lg border border-mist px-2 py-1.5 text-sm text-center"
                  />
                  <span className="w-20 text-right font-medium">₹{item.price * item.qty}</span>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    aria-label={`Remove ${item.name}`}
                    className="text-ink/40 hover:text-clay"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex justify-between items-center mt-8">
              <span className="text-lg">Total</span>
              <span className="font-display text-2xl">₹{totalPrice}</span>
            </div>

            <button onClick={handleCheckout} className="btn-primary w-full mt-6">
              Checkout
            </button>
          </>
        )}
      </section>
    </>
  );
};

export default Cart;
