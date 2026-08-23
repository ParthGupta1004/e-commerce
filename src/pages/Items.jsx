import useStore from "../Store/Store";
function Items() {

    const items = useStore((state) => state.products)
    const addToCart = useStore((state) => state.addToCart)
    const addToWishlist = useStore((state) => state.addToWishlist)
    return (

        <div className="p-5">
            <h1 className="text-3xl font-bold mb-5">
                All Items
            </h1>

            {items.length === 0 ? (
                <h2>No items added yet</h2>
            ) : (
                items.map((item) => (
                <div
                    key={item.id}
                    className="border-2 p-5 mb-4 rounded-lg"
                >
                    <h2>ID: {item.id}</h2>
                    <h2>Name: {item.name}</h2>
                    <h2>Rating: {item.rating}</h2>
                    <h2>Price: ₹{item.price}</h2>
                    <div className=" flex gap-2">
                        <button onClick={() => addToWishlist(item)} className="border-2 p-2">Add To Wishlist</button>
                        <button onClick={() => addToCart(item)} className="border-2 p-2">Add To Cart</button>
                    </div>
                </div>
                ))
            )}
        </div>
  );
}

export default Items;