import { useCartStore } from "../../../store/cartStore";

const PaymentPageProducts = () => {
  const cartItems = useCartStore((state) => state.cartItems);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  return (
    <>
      <div className="mt-100">
        {cartItems.length === 0 ? (
          <p className="text-center">Sepetiniz boş, lütfen ürün ekleyin.</p>
        ) : (
          <div>
            <ul
              className="space-y-4 max-w-xl ml-20 overflow-y-auto"
              style={{ maxHeight: "750px" }}
            >
              {cartItems.map((item) => (
                <li key={item.id} className="mt-5 ">
                  <div className="flex justify-between items-center relative">
                    <div className="flex space-x-4 ">
                      <span
                        style={{ transform: "translateX(-450px)" }}
                        className="absolute -top-1 right-2 bg-blue-700 text-white text-xs font-medium px-1 rounded-full text-center"
                      >
                        <span>{item.quantity}</span>
                      </span>
                      <img
                        src={item.imgUrl}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded"
                      />
                      <div>
                        <div className="font-semibold lg:text-lg text-md">
                          {item.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {item.aroma} {item.size != "" ? "/ " : ""}
                          {item.size
                            ? typeof item.size === "number"
                              ? item.size < 1000
                                ? `${item.size} G`
                                : `${item.size} KG`
                              : item.size
                            : ""}
                          {item.pieces >= 2 ? ` X ${item.pieces} ADET` : ""}
                        </div>
                      </div>
                    </div>
                    <div className="font-semibold lg:text-xl text-md mr-2 lg:mr-0">
                      {(item.price * item.quantity).toFixed(2)} TL
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className=" max-w-xl m-20 border-t border-gray-300 ">
              <div className="mt-10 font-medium flex items-center justify-between  ">
                <div className="text-lg">Toplam</div>
                <div className="text-xl">{totalPrice.toFixed(2)} TL</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default PaymentPageProducts;
