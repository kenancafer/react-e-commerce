const comments = [
  {
    rate: 5,
    name: "Ahmet Yılmaz",
    productName: "Whey Protein Tozu",
    commentTitle: "Harika sonuçlar!",
    comment:
      "Ürünü kullanmaya başladığımdan beri antrenman sonuçlarım çok daha hızlı gözle görülür oldu. Tavsiye ederim.",
  },
  {
    rate: 4,
    name: "Elif Demir",
    productName: "BCAA",
    commentTitle: "Enerji artışı sağladı",
    comment:
      "BCAA kullanımı ile antrenmanlarda daha az yoruluyorum ve toparlanmam hızlandı. Ancak tadı biraz acımsı.",
  },
  {
    rate: 3,
    name: "Mert Karaca",
    productName: "Multivitamin",
    commentTitle: "Orta seviyede etki",
    comment:
      "Ürün günlük vitamin ihtiyacını karşılıyor ama enerji seviyemde büyük bir değişiklik hissetmedim.",
  },
  {
    rate: 5,
    name: "Zeynep Öztürk",
    productName: "Kollajen Takviyesi",
    commentTitle: "Cilt sağlığı için harika",
    comment:
      "Düzenli kullanım ile cildimde parlaklık ve sıkılaşma gözlemledim. Mutlaka denemenizi öneririm.",
  },
  {
    rate: 4,
    name: "Ali Kaya",
    productName: "Glutamin",
    commentTitle: "Kas onarımı hızlandı",
    comment:
      "Yoğun antrenmanlar sonrası kas ağrılarım azaldı. Glutamin gerçekten toparlanmaya yardımcı oluyor.",
  },
  {
    rate: 2,
    name: "Buse Çetin",
    productName: "Vitamin D3",
    commentTitle: "Etkisini görmedim",
    comment:
      "Düzenli kullanmama rağmen enerji artışı veya başka bir fayda görmedim. Belki uzun vadede fayda sağlar.",
  },
  {
    rate: 5,
    name: "Hakan Aydın",
    productName: "Omega 3 Balık Yağı",
    commentTitle: "Kalp sağlığı için mükemmel",
    comment:
      "Omega 3'ün kalp sağlığına faydası gerçekten hissediliyor. Kolesterol seviyem düştü ve daha enerjik hissediyorum.",
  },
  {
    rate: 4,
    name: "Derya Özkan",
    productName: "Pre-Workout",
    commentTitle: "Enerji veriyor ama biraz aşırı",
    comment:
      "Antrenman öncesinde enerji veriyor ama bazen kalp atışlarım hızlanıyor. Daha düşük dozlarda kullanmak gerekebilir.",
  },
  {
    rate: 3,
    name: "Eren Kılıç",
    productName: "Kreatin Monohidrat",
    commentTitle: "Kas gelişiminde fark var",
    comment:
      "Kreatin kas gelişimi için işe yarıyor ama su tutma nedeniyle biraz şişkinlik hissediyorum.",
  },
  {
    rate: 4,
    name: "Cansu Güneş",
    productName: "Probiotic",
    commentTitle: "Sindirim sistemimde iyileşme",
    comment:
      "Probiyotik kullanımı ile sindirimim düzene girdi. Ancak tadı biraz tuhaf gelebilir.",
  },
  {
    rate: 5,
    name: "Kemal Yıldırım",
    productName: "ZMA",
    commentTitle: "Derin uyku sağlıyor",
    comment:
      "ZMA ile uyku kalitem çok arttı, sabahları daha dinç uyanıyorum. Kesinlikle tavsiye ederim.",
  },
  {
    rate: 4,
    name: "Ayşe Gürbüz",
    productName: "Protein Bar",
    commentTitle: "Atıştırmalık için ideal",
    comment:
      "Antrenman sonrası hızlı bir atıştırmalık olarak kullanıyorum, lezzetli ve doyurucu.",
  },
  {
    rate: 3,
    name: "Mehmet Arslan",
    productName: "Casein Protein",
    commentTitle: "Gece kullanımı için uygun",
    comment:
      "Casein gece boyunca etkili olsa da biraz ağır bir yapısı var. Tadı daha iyi olabilirdi.",
  },
  {
    rate: 2,
    name: "Fatma Aksoy",
    productName: "Fat Burner",
    commentTitle: "Beklentimi karşılamadı",
    comment:
      "Yağ yakıcı olarak aldım ama gözle görülür bir fark yaratmadı. Belki daha uzun süre kullanmak gerek.",
  },
  {
    rate: 5,
    name: "Berk Şahin",
    productName: "Sporcu Gıdası Tozu",
    commentTitle: "Harika enerji sağlıyor",
    comment:
      "Antrenman öncesi kullanıyorum ve enerji seviyem ciddi oranda artıyor. Tavsiye ederim.",
  },
  {
    rate: 4,
    name: "Gizem Koç",
    productName: "Vegan Protein",
    commentTitle: "Vegan diyet için mükemmel",
    comment:
      "Vegan diyetim için uygun protein kaynağı oldu. Tek sorun tadı biraz yoğun.",
  },
  {
    rate: 3,
    name: "Selim Çevik",
    productName: "Kafein Tableti",
    commentTitle: "Enerji veriyor ama kısa süreli",
    comment:
      "Kafein tableti enerji veriyor ama etkisi çok uzun sürmüyor. Gün içinde birkaç defa almak gerekebiliyor.",
  },
  {
    rate: 5,
    name: "Leyla Sarı",
    productName: "Badem Yağı",
    commentTitle: "Saçlarım parlıyor",
    comment:
      "Saçlarım için kullanıyorum, düzenli kullanımda parlak ve güçlü hale geldi. Çok memnunum.",
  },
  {
    rate: 4,
    name: "Onur Toprak",
    productName: "Magnesium",
    commentTitle: "Kas krampları azaldı",
    comment:
      "Magnesyum kullanmaya başladıktan sonra kas kramplarım ciddi oranda azaldı.",
  },
  {
    rate: 2,
    name: "Dilek Bayrak",
    productName: "L-Carnitine",
    commentTitle: "Fazla bir etkisi olmadı",
    comment:
      "Yağ yakımına katkı sağladığını pek hissetmedim, spor yaparken fark yaratmadı.",
  },
  {
    rate: 5,
    name: "Serkan Çelik",
    productName: "Beta-Alanine",
    commentTitle: "Performansı artırıyor",
    comment:
      "Beta-alanine ile performansımda ciddi bir artış gözlemledim, dayanıklılık için ideal.",
  },
  {
    rate: 4,
    name: "Meral Akın",
    productName: "Spirulina",
    commentTitle: "Sağlıklı bir enerji kaynağı",
    comment:
      "Doğal bir enerji kaynağı olarak kullanıyorum, sağlıklı ve besleyici.",
  },
  {
    rate: 3,
    name: "Furkan Yılmaz",
    productName: "Karbonhidrat Tozu",
    commentTitle: "Kilo almak için iyi ama",
    comment: "Kilo almak için faydalı ama mideyi biraz rahatsız edebiliyor.",
  },
  {
    rate: 5,
    name: "Bahar Özdemir",
    productName: "MCT Yağı",
    commentTitle: "Yağ yakımı hızlanıyor",
    comment:
      "MCT yağı ile yağ yakımım hızlandı, enerji artışı da cabası. Tavsiye ederim.",
  },
  {
    rate: 4,
    name: "Cem Tekin",
    productName: "Glukozamin",
    commentTitle: "Eklemlerim rahatladı",
    comment:
      "Yoğun antrenmanlar sonrası eklem ağrılarımda azalma gözlemledim. Tavsiye ediyorum.",
  },
];

export default comments;
