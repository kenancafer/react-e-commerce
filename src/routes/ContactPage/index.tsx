import ContactForm from "./ContactForm";

const Index = () => {
  return (
    <>
      <div className="container mx-auto my-10">
        <h1 className="text-center font-medium text-2xl">Bize Ulaşın</h1>
        <ContactForm />
        <div className="text-center mt-10">
          *Aynı gün kargo hafta içi 16:00, Cumartesi ise 11:00' a kadar verilen
          siparişler icin geçerlidir.
          <br /> Siparişler kargoya verilince e-posta ve sms ile bilgilendirme
          yapılır.
          <div className="mt-10">
            Telefon ile <strong>0850 303 29 89</strong> numarasını arayarak da
            bizlere sesli mesaj bırakabilirsiniz . Sesli mesajlarınıza hafta içi
            saat
            <br />
            <strong>09:00-17:00</strong> arasında dönüş sağlanmaktadır.
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
