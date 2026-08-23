import useStore from '../Store/Store'
function Cart() {

    const cart = useStore((state) => state.cart)

    const increaseQuantity = useStore(
        (state) => state.increaseQuantity
    )

    const decreaseQuantity = useStore(
        (state) => state.decreaseQuantity
    )

    const totalPrice = cart.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    );

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-5">
        Cart
      </h1>

      {cart.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="border-2 p-5 rounded-lg shadow-lg"
              >
                <h2 className="text-xl font-bold">
                  {item.name}
                </h2>

                <p>Price: ₹{item.price}</p>

                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="border-2 px-3"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="border-2 px-3"
                  >
                    +
                  </button>
                </div>

                <p className="mt-3">
                  Item Total: ₹{Number(item.price) * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="border-2 p-5 mt-5">
            <h2 className="text-2xl font-bold">
              Total Price: ₹{totalPrice}
            </h2>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;