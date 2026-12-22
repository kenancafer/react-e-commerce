# E-Ticaret Arayüzü

Spor gıdası satan bir mağaza için React ve TypeScript ile geliştirdiğim 14 sayfalık arayüz. Ürün verileri bir REST API'den geliyor.

> Öğrenme projesidir. Tasarım ve API, OnlyJS Academy'ye aittir. Ödeme ekranı yalnızca arayüzdür, gerçek ödeme alınmaz.

## Özellikler

- Kategori sayfaları, tüm ürünler ve ürün detayı
- Ürün arama
- Aroma ve boyut seçimine göre çalışan sepet
- Kayıt olma ve giriş yapma
- Hesap sayfası ve adres yönetimi
- Üç adımlı ödeme ekranı: adres, kargo, ödeme
- Telefon ve bilgisayara uyumlu tasarım

## Teknolojiler

| Alan | Kullandığım |
| --- | --- |
| Arayüz | React 18, TypeScript |
| Yönlendirme | React Router |
| Durum yönetimi | Zustand |
| Tasarım | Tailwind CSS |
| Geliştirme | Vite, ESLint |

## Kurulum

```bash
git clone https://github.com/kenancafer/react-e-commerce.git
cd react-e-commerce
npm install
npm run dev
```

Üretim derlemesi için `npm run build` komutunu çalıştırın.

## Klasör yapısı

- `src/components`: tekrar kullanılan parçalar (menü, kartlar, alt bilgi)
- `src/hooks`: özel React hook'ları
- `src/routes`: sayfalar ve sayfalara ait bölümler
- `src/store`: Zustand ile durum yönetimi

## Sırada

- [ ] Sepeti sayfa yenilense de saklamak
- [ ] Sepet işlemleri için test yazmak
- [ ] Canlı demo yayınlamak

## İletişim

Kenan Cafer · [kenancafer.com](https://kenancafer.com) · [LinkedIn](https://www.linkedin.com/in/kenan-cafer-620551214/)
