import Card from "../../../components/ProductCard/Card";
const products = [
  {
    id: 1,
    name: "WHEY PROTEIN",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/1071/d492/0ccb378e947ad27c8fb333b1c39f9ba4?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=M6gIghJYzJlgP0qE9qDWpQz74hRh~CCtgcqYQYZGO6hIcwLUSBc~Mlm2buU~YxLmQYqESbQQEsyY6Z3NmsiKIfgVnAR~hxdUxsxC8H5CIQgwrnIK-QBJgYZr4HpyKpwEa97O8Cht9P1wX8GYNqsU53BwqUrgWa9tV4IkdJ81Pdo6g-U5EBRFcJbOSsi7PjakgrU6yB3WAG7mIy7RS1m8ZO-VyvCHPjq36WQhhkqd3a2w7B8THr2ceVTs8MyDB84Hi5polP2isau906lN9Tl~i8ftuuEomnWxkUfBQChBvUp4Yrasr5JXPJBv1bHDN56Cs6w9Y4E2nu1hsSKnHqkRsA__",
    desc: "EN ÇOK TERCİH EDİLEN PROTEİN TAKVİYESİ",
    reviewCount: 1500,
    rate: 4.8,
    price: 299.99,
    discountedPrice: 249.99,
  },
  {
    id: 2,
    name: "CREATINE",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/ef45/80be/faa8ae9bf8f59b228e417cf9a6d0c3fb?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=iCUr5nXGuLTvlUfrlqcP8UiFULkQqorzS9fZk4VA0MjsBrqv31e-dWwTMoNQ0F1tDfivxMZ8sz8VMtkwbNh7Uh5ccZNyfI8sQ8ee5212B~JwRkvSfaHBfPgqPF3f7FcIl9aEyGy8-1NxkHUVqrlAvwpeM1~xRuJdPokTn90EINun9~h3Iw~lxDCpaXfZJ47iZBq5cISljdZUECrkLR7kCERy6cPPVFISJPnVGZoP03rsl34Ywpu46U2jngvmxdKg1J6wxIysJELk7T2oHee53IHXtnV3hbQ8FhCCEavwHh9bl5YOr0N~msprG2RtrW8BOA5fgLYQ4jHetkrTp9y2ig__",
    desc: "EN POPULER SPORCU TAKVİYESİ",
    reviewCount: 850,
    rate: 4.5,
    price: 199.99,
    discountedPrice: 179.99,
  },
  {
    id: 3,
    name: "PRE-WORKOUT SUPREME",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/6937/1518/fea9f73ac87d5917c9e1c764422a20a2?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=krYDG72sg~c4o-vwGOSjkbVbjaIp~UpxKlYd-fG0UbkArm8COov1hfG2o3CvPb0~KQdwuJXoQHys-R8uyeUSbwhjbe7nmvdd5RnDp31nBmbgBSJOd3RQxYOjXRPIxYM7wq8zI-y5-FsyaK8hxO91GFJQciixFK71ncZf57Ab-sydCRWRR88vC0fI2WoWGe2I3ZvWMP-lNnuE780LRs-ms7dKdQJVAk7FMqCarxwR7kEvKQ3M-vb6AESC15BQixydzaKFeaBdXA2yackoH3NCwxu6xFQ53V~owPmfh8K0046hnVuMBP640CSWZg-g0JgyrET5Os2gQPSr2wqUHAh6Cw__",
    desc: "ANTRENMAN ÖNCESİ TAKVİYESİ",
    reviewCount: 1200,
    rate: 4.7,
    price: 349.99,
    discountedPrice: 299.99,
  },
  {
    id: 4,
    name: "FITNESS PAKETİ",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/4e89/226a/dabe52f9accd071d9601b34b1f6378c9?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=nLkOysQavsyfxkeic5FDkaNwqtsjv3B0B6tcf0RdMI-NVm-eywJMYSPO2rjX3fe8HeAiyA8PGq3fkVhbM62zWWfdwv-qAnzpV-E737Sk-a7Az8I7i65e1XZo88UZrZPWZRuJnzQP1qc75NDNFh8efWZ99cohcERFLEuK-v98UEG5ERNSRPESpdcg9nfXvp3qhHEudqNFbTfywtvHkt~P~KM-ei7a3jry0GBLH7DZlUPQPDxntJ~dvK~L3PiA4rHv0VjF-d5ZDlldVZsUbwvxj5OYJI27ni9U-EyVtEHH7dhyAJAt~ZEqLvS42GgXXz3fN0~f4M2yXo2A8ylSRVszag__",
    desc: "EN POPULER ÜRÜNLER BİR ARADA",
    reviewCount: 950,
    rate: 4.6,
    price: 249.99,
    discountedPrice: 229.99,
  },
  {
    id: 5,
    name: "GÜNLÜK VİTAMİN PAKETİ",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/820c/e103/66f959283b14b4c6ab04680623066ae9?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=lKQrr89V2cpsxpy9pDelWinucd-m0v4jeS1Ef5-bCWYUAxFQDAhPZqS-H5RIOnAqytcEMwUhiJVzyXlUMMzL3VvQyN82QElGwYAGDK9DMvflYzQzlgcuKDvVb-1rkuezLDuMOSW~JHKpNZkxtEilHZpaVmd~jKv~Nv2A45ZUcWjLmm0WTBVlUGBltDKBe90nGEcIiO~UlFBQMCI6cuwcPtOUVPNvzxuwSJZ4QA8W5MCn-RZnSX9qR0drK0FYF3mO99KPYsj4mUnpCvcNK54LJFzfHDAqQMtt-qucCG9u98-qhBv0s-V4MSBFd9IPDsQblH3Ae2c0NdmHCAYdqDPl7Q__",
    desc: "EN SIK TÜKETİLEN TAKVİYELER",
    reviewCount: 2000,
    rate: 4.9,
    price: 179.99,
    discountedPrice: 159.99,
  },
  {
    id: 6,
    name: "CREAM OF RICE",
    imageUrl:
      "https://s3-alpha-sig.figma.com/img/b87a/02f9/cfa93fee17a80f31d4ff368f6d67c410?Expires=1730073600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Eoap0j4tTFyrGRoBLfhY0N7aGugYkNpiJT51aMOH4bwRpgKllhAXIQo7W3tqVQEF7OHSxcZha8PrF4ug4aUI8ST~8lzMnvDt8ghluymqfmDuDCie6Xo6618tkTP874y9Ftd7V1Pvd5WTHihdzSq~hPnd1F0LYH7XoN9gMULpJApuQNCpQOt9uJt6uQRGOSIgZI72FWH4DhQSaCU08tcH6ukUR~JHYdHFwEM7bei0dnmpRlCUPeg8Q1DKLwER39n3eyRlLcM--cZp2p6JTijz6QjVbdlDPWrx5JW5rQ2GPJHUBxIhGgu65MZwavu6o~ptPiLj1PYdmCY-BicGMfMzjg__",
    desc: "EN LEZZETLİ PİRİNÇ KREMASI ",
    reviewCount: 2000,
    rate: 2,
    price: 179.99,
    discountedPrice: 159.99,
  },
];
const LastSeenProducts = () => {
  return (
    <>
      <div className="my-10 ">
        <h4 className="text-center my-10 font-bold">
          SON GÖRÜNTÜLENEN ÜRÜNLER
        </h4>
        <div className="justify-center flex flex-wrap gap-6">
          {products.map((product, index) => (
            <Card
              key={index}
              name={product.name}
              image={product.imageUrl}
              description={product.desc}
              comment={""}
              rate={product.rate}
              price={product.price}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default LastSeenProducts;
