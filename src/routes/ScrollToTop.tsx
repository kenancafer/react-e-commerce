import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const scrollToTop = () => {
      const scrollDuration = 500; // Animasyon süresi (ms)
      const startPosition = window.scrollY; // Başlangıç kaydırma pozisyonu
      const startTime = performance.now(); // Animasyon başlangıç zamanı

      const animateScroll = (currentTime: number) => {
        const timeElapsed = currentTime - startTime; // Geçen süre
        const progress = Math.min(timeElapsed / scrollDuration, 1); // 0 ile 1 arasında ilerleme

        // Yumuşak kaydırma hareketi için bir easing fonksiyonu kullanın (örneğin: easeInOutCubic)
        const easeInOutCubic = (t: number) => {
          if (t < 0.5) return 4 * t * t * t;
          return 1 - Math.pow(-2 * t + 2, 3) / 2;
        };

        const newPosition = startPosition * (1 - easeInOutCubic(progress));
        window.scrollTo(0, newPosition); // Yeni kaydırma pozisyonunu ayarla

        if (progress < 1) {
          requestAnimationFrame(animateScroll); // Animasyonu devam ettir
        }
      };

      requestAnimationFrame(animateScroll); // Animasyonu başlat
    };

    scrollToTop(); // Scroll fonksiyonunu çağır
  }, [location]); // location değiştiğinde etkisini tetikle

  return null; // Bu bileşenin bir render çıktısı yok
};

export default ScrollToTop;
