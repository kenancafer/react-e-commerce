import { useState } from "react";
import Card from "../../components/ProteinCard/Card";
const proteinProducts = [
  {
    id: 1,
    name: "Whey Protein Isolate",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/1071/d492/0ccb378e947ad27c8fb333b1c39f9ba4?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M6gIghJYzJlgP0qE9qDWpQz74hRh~CCtgcqYQYZGO6hIcwLUSBc~Mlm2buU~YxLmQYqESbQQEsyY6Z3NmsiKIfgVnAR~hxdUxsxC8H5CIQgwrnIK-QBJgYZr4HpyKpwEa97O8Cht9P1wX8GYNqsU53BwqUrgWa9tV4IkdJ81Pdo6g-U5EBRFcJbOSsi7PjakgrU6yB3WAG7mIy7RS1m8ZO-VyvCHPjq36WQhhkqd3a2w7B8THr2ceVTs8MyDB84Hi5polP2isau906lN9Tl~i8ftuuEomnWxkUfBQChBvUp4Yrasr5JXPJBv1bHDN56Cs6w9Y4E2nu1hsSKnHqkRsA__",
    description: "Yüksek kaliteli izole protein tozu.",
    rating: 4.8,
    reviews: 3200,
    comment: "asdas",
    price: 250,
    discountedPrice: 199,
  },

  {
    id: 2,
    name: "Casein Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/1071/d492/0ccb378e947ad27c8fb333b1c39f9ba4?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M6gIghJYzJlgP0qE9qDWpQz74hRh~CCtgcqYQYZGO6hIcwLUSBc~Mlm2buU~YxLmQYqESbQQEsyY6Z3NmsiKIfgVnAR~hxdUxsxC8H5CIQgwrnIK-QBJgYZr4HpyKpwEa97O8Cht9P1wX8GYNqsU53BwqUrgWa9tV4IkdJ81Pdo6g-U5EBRFcJbOSsi7PjakgrU6yB3WAG7mIy7RS1m8ZO-VyvCHPjq36WQhhkqd3a2w7B8THr2ceVTs8MyDB84Hi5polP2isau906lN9Tl~i8ftuuEomnWxkUfBQChBvUp4Yrasr5JXPJBv1bHDN56Cs6w9Y4E2nu1hsSKnHqkRsA__",
    description: "Gece boyunca sindirilen yavaş salınımlı protein.",
    rating: 4.5,
    reviews: 1500,
    price: 220,
    comment: "asdas",

    discountedPrice: 179,
  },
  {
    id: 3,
    name: "Vegan Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/1071/d492/0ccb378e947ad27c8fb333b1c39f9ba4?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M6gIghJYzJlgP0qE9qDWpQz74hRh~CCtgcqYQYZGO6hIcwLUSBc~Mlm2buU~YxLmQYqESbQQEsyY6Z3NmsiKIfgVnAR~hxdUxsxC8H5CIQgwrnIK-QBJgYZr4HpyKpwEa97O8Cht9P1wX8GYNqsU53BwqUrgWa9tV4IkdJ81Pdo6g-U5EBRFcJbOSsi7PjakgrU6yB3WAG7mIy7RS1m8ZO-VyvCHPjq36WQhhkqd3a2w7B8THr2ceVTs8MyDB84Hi5polP2isau906lN9Tl~i8ftuuEomnWxkUfBQChBvUp4Yrasr5JXPJBv1bHDN56Cs6w9Y4E2nu1hsSKnHqkRsA__",
    description: "Bitkisel bazlı protein tozu.",
    rating: 4.2,
    reviews: 800,
    price: 200,
    comment: "asdas",

    discountedPrice: 169,
  },
  {
    id: 4,
    name: "Hydrolyzed Whey Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/1071/d492/0ccb378e947ad27c8fb333b1c39f9ba4?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M6gIghJYzJlgP0qE9qDWpQz74hRh~CCtgcqYQYZGO6hIcwLUSBc~Mlm2buU~YxLmQYqESbQQEsyY6Z3NmsiKIfgVnAR~hxdUxsxC8H5CIQgwrnIK-QBJgYZr4HpyKpwEa97O8Cht9P1wX8GYNqsU53BwqUrgWa9tV4IkdJ81Pdo6g-U5EBRFcJbOSsi7PjakgrU6yB3WAG7mIy7RS1m8ZO-VyvCHPjq36WQhhkqd3a2w7B8THr2ceVTs8MyDB84Hi5polP2isau906lN9Tl~i8ftuuEomnWxkUfBQChBvUp4Yrasr5JXPJBv1bHDN56Cs6w9Y4E2nu1hsSKnHqkRsA__",
    description: "Hızlı emilim sağlayan hidrolize whey proteini.",
    rating: 4.7,
    reviews: 2200,
    comment: "asdas",

    price: 280,
    discountedPrice: 239,
  },
  {
    id: 5,
    name: "Soy Protein Isolate",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",
    description: "Laktoz içermeyen soya bazlı protein.",
    rating: 4.3,
    reviews: 1000,
    price: 180,
    comment: "asdas",

    discountedPrice: 149,
  },
  {
    id: 6,
    name: "Pea Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",
    description: "Yüksek protein içeren bezelye proteini.",
    rating: 4.1,
    comment: "asdas",

    reviews: 700,
    price: 210,
    discountedPrice: 179,
  },
  {
    id: 7,
    name: "Egg White Protein",

    comment: "asdas",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",
    description: "Yumurta beyazından elde edilen doğal protein.",
    rating: 4.6,
    reviews: 1400,
    price: 230,
    discountedPrice: 199,
  },
  {
    id: 8,
    name: "Beef Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",

    comment: "asdas",
    description: "Et bazlı yüksek protein kaynağı.",
    rating: 4.4,
    reviews: 1100,
    price: 260,
    discountedPrice: 229,
  },
  {
    id: 9,
    name: "Hemp Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",

    description: "Kenevir tohumundan elde edilen bitkisel protein.",
    rating: 4.0,

    comment: "asdas",
    reviews: 600,
    price: 190,
    discountedPrice: 159,
  },
  {
    id: 10,
    name: "Collagen Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",

    description: "Cilt ve eklem sağlığı için kollajen protein.",
    rating: 4.5,

    comment: "asdas",
    reviews: 1800,
    price: 240,
    discountedPrice: 209,
  },
  {
    id: 11,
    name: "Rice Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",

    description: "Pirinçten elde edilen hipoalerjenik protein.",

    comment: "asdas",
    rating: 3.9,
    reviews: 400,
    price: 170,
    discountedPrice: 149,
  },
  {
    id: 12,
    name: "Micellar Casein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",

    description: "Yavaş salınımlı ve gece kullanıma uygun micellar kazein.",
    rating: 4.7,

    comment: "asdas",
    reviews: 2500,
    price: 300,
    discountedPrice: 259,
  },
  {
    id: 13,
    name: "Isolate Soy Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",

    description: "Soya izolatı proteini, laktoz ve gluten içermez.",
    rating: 4.3,
    reviews: 1300,

    comment: "asdas",
    price: 200,
    discountedPrice: 169,
  },
  {
    id: 14,
    name: "Brown Rice Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",

    description: "Kahverengi pirinçten elde edilen protein kaynağı.",

    comment: "asdas",
    rating: 4.1,
    reviews: 500,
    price: 180,
    discountedPrice: 159,
  },
  {
    id: 15,
    name: "Organic Whey Protein",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",

    description: "Organik sertifikalı whey protein tozu.",
    rating: 4.9,

    comment: "asdas",
    reviews: 3500,
    price: 350,
    discountedPrice: 299,
  },
];

const Index = () => {
  const [visibleCount, setVisibleCount] = useState(12);
  const [isShowMore, setShowMore] = useState(false);
  console.log(proteinProducts);
  const text = `Vücudun tüm fonksiyonlarını sağlıklı bir şekilde yerine getirmesini sağlayan temel yapı taşlarından biri proteindir. Protein kısaca, bir veya daha fazla amino asit artığından oluşan, kas gelişiminden bağışıklık sistemine kadar birçok hayati fonksiyonda rol oynayan önemli bir moleküldür. Vücut tarafından üretilmeyen bazı esansiyel amino asitlerin protein kaynaklı besinlerle alınması, sağlıklı bir yaşam için büyük önem taşır. Sporcular ve aktif bireyler için ise yeterli protein alımı, kas onarımı ve yenilenmesi açısından kritik rol oynar.`;
  const showMore = () => {
    setVisibleCount(proteinProducts.length);
  };
  const showMoreText = () => {
    setShowMore(!isShowMore);
  };
  return (
    <>
      <h1 className="text-center text-4xl font-extrabold mt-10">PROTEİN</h1>
      <div className="container mx-auto flex justify-center my-2">
        <div className="grid grid-cols-12 gap-4 w-full max-w-screen-lg">
          {proteinProducts
            .slice(0, visibleCount)
            .map((proteinProduct, index) => (
              <div
                key={index}
                className="col-span-6 p-4 md:p-0 sm:col-span-6 lg:col-span-3 flex justify-center"
              >
                <Card
                  name={proteinProduct.name}
                  image={proteinProduct.imageUrl}
                  description={proteinProduct.description}
                  comment={proteinProduct.comment}
                  rating={proteinProduct.rating}
                  price={proteinProduct.price}
                />
              </div>
            ))}
        </div>
      </div>
      {/* Eğer tüm ürünler gösterilmiyorsa "Daha fazla göster" butonu */}
      {visibleCount < proteinProducts.length && (
        <div className="flex justify-center my-4">
          <button
            className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            onClick={showMore}
          >
            Daha fazla göster
          </button>
        </div>
      )}
      <div className="text-center my-10">
        Toplam {proteinProducts.length} ürün görüntüleniyor
      </div>
      <div className="container mx-auto max-w-5xl mx-auto  my-10">
        <p className="text-base text-justify">
          {isShowMore ? text : text.substring(0, 175)}
        </p>
        {text.length > 100 && (
          <button className="text-blue-500 text-medium" onClick={showMoreText}>
            {isShowMore ? "Daha az göster" : "Daha fazla göster"}
          </button>
        )}
      </div>
    </>
  );
};

export default Index;
