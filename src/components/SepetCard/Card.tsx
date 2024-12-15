import { useCartStore } from "../../store/cartStore";

const Card = () => {
  const cartItems = useCartStore((state) => state.cartItems);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const decreaseQuantity = (itemId: string) => {
    const item = cartItems.find((item) => item.id === itemId);
    if (item && item.quantity > 1) {
      updateQuantity(itemId, item.quantity - 1);
    } else {
      removeFromCart(itemId);
    }
  };

  const increaseQuantity = (itemId: string) => {
    const item = cartItems.find((item) => item.id === itemId);
    if (item) {
      updateQuantity(itemId, item.quantity + 1);
    }
  };

  return (
    <div className="mt-10 ">
      {cartItems.length === 0 ? (
        <p>Sepetiniz boş</p>
      ) : (
        <ul className="space-y-4">
          {cartItems.map((item) => (
            <li key={item.id}>
              {/* Ürün görseli ve bilgileri */}
              <div className="flex justify-between items-center">
                <div className="flex space-x-4 items-center">
                  <img
                    src={item.imgUrl}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded"
                  />
                  <div className="flex-col">
                    <div className="font-semibold text-lg">{item.name}</div>
                    <div className="text-sm text-gray-600">{item.aroma}</div>
                    <div className="text-sm text-gray-600">
                      {item.size
                        ? typeof item.size === "number"
                          ? item.size < 1000
                            ? `${item.size} G`
                            : `${item.size / 1000} KG`
                          : item.size
                        : ""}
                      {item.pieces >= 2 ? ` X ${item.pieces} ADET` : ""}
                    </div>
                  </div>
                </div>

                {/* Fiyat ve miktar */}
                <div className="flex-col items-center justify-center">
                  <div className="font-semibold text-xl">{item.price} TL</div>
                  <div className="mt-2 flex items-center space-x-2">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-200 px-2 rounded"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-gray-200 px-2 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Card;
