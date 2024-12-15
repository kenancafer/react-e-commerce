import { useLoaderData } from "react-router-dom";
import Comments from "../../components/Comments/comments";
import MenuDropdown from "./sections/Dropdown";
import IconSide from "./sections/IconSide";
import IncreaseDecreaseBtn from "./sections/IncreaseDecreaseBtn";
import LastSeenProducts from "./sections/LastSeenProducts";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { protuctDetail } from "../../hooks/types";
import ProgresBar from "./sections/ProgresBar";
import CommentTextBtn from "./sections/CommentTextBtn";
import { FaRegStar, FaStar } from "react-icons/fa";
import { useProductVariants } from "../../hooks/use-product-variants";
const Index = () => {
  const { data: productData } = useLoaderData() as { data: protuctDetail };
  const {
    selectedVariant,
    productAromas,
    selectAroma,
    productSizes,
    selectSize,
    isSelectedAroma,
    isSelectedSize,
    isSizeAvailable,
    getDiscountPercentageForSize,
  } = useProductVariants(productData.variants);
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com";
  console.log(productData);
  return (
    <>
      <div className="max-w-screen-lg mx-auto">
        <div className="md:grid grid-cols-12 p-4 space-x-10">
          <div className="col-span-5">
            <img
              src={`${BASE_URL}${selectedVariant.photo_src}`}
              alt=""
              className="w-[450px] mb-3 md:mb-0 md:w-auto"
            />
            <div className="hidden md:block lg:hidden">
              <MenuDropdown />
            </div>
          </div>
          <div className="col-span-7">
            <div>
              <h1 className="text-3xl font-bold">{productData.name}</h1>
              <div className="tracking-widest">
                {productData.short_explanation}
              </div>
              <div className="space-x-2">
                <span className="flex items-center space-x-1">
                  {Array.from({ length: 5 }, (_, index) => (
                    <span key={index}>
                      {index < productData.average_star ? (
                        <FaStar className="text-yellow-500" />
                      ) : (
                        <FaRegStar className="text-gray-300" />
                      )}
                    </span>
                  ))}
                  <span>{productData.comment_count} Yorum</span>
                </span>
              </div>

              <div className=" my-4">
                {productData.tags.map((tag, index) => (
                  <button
                    className="bg-gray-100 p-3 rounded-full cursor-auto"
                    key={index}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mt-5 font-bold text-2xl">AROMA :</h3>
              <div className="space-y-2">
                {productAromas.map((aroma, index) => (
                  <button
                    key={index}
                    onClick={() => selectAroma(aroma)}
                    className={`relative border-4  p-3 px-10 ml-2 ${
                      isSelectedAroma(aroma)
                        ? "border-blue-800"
                        : "border-gray-200"
                    }`}
                  >
                    {aroma}
                    {isSelectedAroma(aroma) && (
                      <span className="absolute top-0 right-0 translate-x-2 -translate-y-3 text-white bg-blue-800 rounded-full">
                        <IoCheckmarkCircleOutline size={20} />
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <h3 className="mt-5 font-bold text-2xl">BOYUT :</h3>
              <div className="flex my-2 space-x-4 font-medium">
                {productSizes.map((size) => (
                  <button
                    key={`${size.gram}-${size.total_services}`}
                    onClick={() => selectSize(size)}
                    className={`relative p-3 w-[150px] border-4  ${
                      isSelectedSize(size)
                        ? "border-blue-800"
                        : "border-gray-200"
                    } ${isSizeAvailable(size) ? "hidden" : ""}`}
                  >
                    {getDiscountPercentageForSize(size) && (
                      <span className="absolute top-0 -translate-y-4 left-8 bg-red-500 text-white text-xs md:px-2 py-1 ">
                        %{getDiscountPercentageForSize(size)} İndirim
                      </span>
                    )}
                    <div className="text-center">
                      <div className="font-bold">
                        {size.gram
                          ? typeof size.gram === "number"
                            ? size.gram < 1000
                              ? `${size.gram} G`
                              : `${size.gram / 1000} KG`
                            : size.gram
                          : size.pieces >= 2}
                        {size.pieces >= 2 ? ` X ${size.pieces} ADET` : ""}
                      </div>
                      {size.total_services} servis
                    </div>
                    {isSelectedSize(size) && (
                      <span className="absolute top-0 right-0 translate-x-2 -translate-y-3 text-white bg-blue-800 rounded-full">
                        <IoCheckmarkCircleOutline size={20} />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-between my-4">
              <span className="text-3xl font-bold">
                {selectedVariant.price.discounted_price ? (
                  <>
                    <span className="text-3xl font-bold text-black">
                      {selectedVariant.price.discounted_price.toFixed(2)} TL
                    </span>
                    <span className="text-lg font-medium text-red-500 line-through">
                      {selectedVariant.price.total_price.toFixed(2)} TL
                    </span>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-black">
                    {selectedVariant.price.total_price.toFixed(2)} TL
                  </span>
                )}
              </span>
              <span className="text-lg font-medium">
                {selectedVariant.price.price_per_servings} / Servis
              </span>
            </div>
            <IncreaseDecreaseBtn
              selectedVariant={selectedVariant}
              productName={productData.name}
            />
            <IconSide />
            <div className="hidden lg:block">
              <MenuDropdown />
            </div>
          </div>
        </div>
        <LastSeenProducts />
        <ProgresBar />
        <CommentTextBtn />
        <Comments />
      </div>
    </>
  );
};

export default Index;
