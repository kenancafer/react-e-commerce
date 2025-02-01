import { useBlazeSlider } from "../../hooks/useBlazeSlider";
import { BlazeConfig } from "blaze-slider";
import "./style.css";

export default function MySliderPage() {
  const { sliderElRef } = useBlazeSlider({
    loop: true,
    autoplay: {
      enabled: true,
      delay: 3000,
    },
    slidesToShow: 4,
    slidesToScroll: 4,
    slideGap: "20px",
    transition: {
      duration: 500,
      timingFunction: "ease",
    },
    breakpoints: {
      "(max-width: 640px)": {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
      "(min-width: 641px) and (max-width: 1024px)": {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
      "(min-width: 1025px) and (max-width: 1440px)": {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
      "(min-width: 1441px)": {
        slidesToShow: 4,
        slidesToScroll: 4,
      },
    },
  } as unknown as BlazeConfig);

  const reviews = [
    {
      date: "03-05-24",
      title: "Beğendim gayet güzeldi",
      text: "Lorem ipsum dolor sit amet.",
    },
    {
      date: "04-05-24",
      title: "Ürün kalitesi harika",
      text: "Consectetur adipiscing elit.",
    },
    {
      date: "05-05-24",
      title: "Kargo hızlıydı",
      text: "Pellentesque vitae eros.",
    },
    {
      date: "06-05-24",
      title: "Memnun kaldım",
      text: "Etiam eu justo ornare.",
    },
    {
      date: "07-05-24",
      title: "Fiyatına değer",
      text: "Duis faucibus, ligula nec.",
    },
    {
      date: "08-05-24",
      title: "Hizmet başarılı",
      text: "Nulla facilisi sed consequat.",
    },
    {
      date: "09-05-24",
      title: "Alışverişten memnunum",
      text: "Sed cursus libero id nulla.",
    },
    {
      date: "10-05-24",
      title: "Öneririm!",
      text: "Curabitur tristique arcu in eros.",
    },
  ];

  return (
    <div ref={sliderElRef} className="blaze-slider">
      <h2 className="text-xl font-bold mb-4 text-center">
        Gerçek Ürün Yorumları
      </h2>
      <div className="blaze-container">
        <div className="blaze-track-container">
          <div className="blaze-track flex gap-4">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/4 p-4 border rounded-lg shadow-lg text-center bg-white"
              >
                <span className="block text-sm text-gray-500">
                  {review.date}
                </span>
                <h1 className="text-lg font-semibold mt-2">{review.title}</h1>
                <p className="text-gray-600 mt-1">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
