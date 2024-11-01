import { useState } from "react";
import ImageCard from "../../../components/ImageCard/Card";
const Product = () => {
  const [products] = useState([
    {
      id: 1,
      imageUrl:
        "https://s3-alpha-sig.figma.com/img/1e24/1260/2ee9dd66fdee8fb4234126655d504a62?Expires=1729468800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=nSmBP4ETaXDc7clvoHt~oQMAS3BzTe-8A22~lcDMdyaGCiFgspvBTrP3zfXoYinlWNyjGSFOvlOs8AHNX6OsKDyCZBGUpi1MKltQYgMZzdjIcSODaMYVkzqKbsEc2J9E4T7oNreM6m~2jpEPg2IlovRcIQ7S0WTIfXWijlOPsiIRgp6G3YSWhbzEEBpCZsx077J0Gsv4qnlPFUgb1CyQPFkS0sFXQyq8spPu-RvzgNx2innH4CkR6bBfMNvF1AxVW5QD1sqaOLi00pIG74k50kxOBmMHeoFVbqdm8Dhm0wM6iEM32YDrbncgGTFfYkf4zyjztB~jZzJDjWGZpB3MeQ__",
      title: "PROTEİN",
      to: "/Protein",
    },
    {
      id: 2,
      imageUrl:
        "https://s3-alpha-sig.figma.com/img/8fc4/5ab4/eb2bd38de9887b3ae93d6e0c6d6015c7?Expires=1729468800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=EJGNZr9gL1~GvlDjUykx8icYTcRQp1jc-Tw9MJhT~F~TiCmikwJ2O5SHIIAj4R4YDD1LW68jM-UoriqZyZmIMILtCTrpUJBUtOl1QlkEBmqsWrVJvAq8~wBBVR-QOrbAV6cn6ljTLoKAVtzg7Kh1ZTn6o~iVjXa2qs9MLFBx5EyM-eYg~~9yv-GdwkKAWDK6Smgj5RT6W8pvKw6vskr-3Lv-SXPiAXH4QbaGPAjO-oQ50CsN-AcZJo3PexiHP7Allb6Az8Z7uD61VXFeE~VbXjCg4q7tb8pwDz5BLwoetPVIvEULBB0lsL6YghSE4fmoIbtoLpVDFrEZf0nwmux30w__",
      title: "VİTAMİNLER",
      to: "/Vitamins",
    },
    {
      id: 3,
      imageUrl:
        "https://s3-alpha-sig.figma.com/img/6fa2/1ac9/b955d1472608d3a930c1c356dd17b6d7?Expires=1729468800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Mb5X7bv28vBsCDi68mZSontYfhVHIlo9cNjs2v~C3TB28rPFyx1dCFEdtShkq0-NX1BaHpdbkUfwmfLlz0CS-ILgQoGPgMeaUDL~BJa6Ge4f-KkeO6k2MiDJEQNeMrYCwpz1aOFIq~qChL1qJaCWQNjh~Y50Vne0e1f6GK79UyvdXuv~trVNMBIal0TABCfK68iVrd-1TdteHQmQyuChx3h1gLGoANNv2pcuw91yMiEaFgYxMxgvAbgj66YvA0A0NMqCJKkULiEyM8IGFJdV2t3xWCIx6F4Hfsv5IpqpdAic4Gct-EbFhGH0XKTHDg4t8U5fqJrbqAUN0QcQhkXr4w__",
      title: "SAĞLIK",
      to: "/Health",
    },
    {
      id: 4,
      imageUrl:
        "https://s3-alpha-sig.figma.com/img/ecc5/eeee/ebe66f01dc3e40cf03ca112ba4fc17a1?Expires=1729468800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=K7ivejkRs182njihzOSzDSZeaocoNjEL688EXgexkdICdl8BK4D6~yLuh1rdzWD0YhehdtCKhO5Wrkc0Z4HXiETIsEZ1MDSpFE95qxpijf3BT4G05gpMtdd~oVTpVj9O6vIjot2sXenSCVxLYdE3jo36vLMUV~TN~0uIiNvsSokOT80FXrtB~U6FD18lT4oZR0c8z058FqmDnaZZTcLHCuzr8h2VcC9w4uFiX3-RQt6NoU~n9AlPDzuDxPn8nTD~AvxvQaBsQwxm8YmNRG0tZAl7NJiWBw1Lrs0KItiy6FMW7RQv~mNpQp0OT1Lyi~lrOMW-aA114P-OoB5KCfhRqQ__",
      title: "SPOR GIDALARI",
      to: "/SportsFood",
    },
    {
      id: 5,
      imageUrl:
        "https://s3-alpha-sig.figma.com/img/7f6e/c8e1/2b570aea7f9b0fd20a156124f5ba1884?Expires=1729468800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=aWf0ydNt-WbhpChMDIlA0POn5Wtzi900wGUfpjQt3Tqr6hPzUZH2eOPeoLoOhhfHMUOzRsu3-PWd6zb4kLb0SfE-2D6-AkpHIk9jOhu~xTWLePNurtNMGHZsUhcU9-29MlzDXA5hcg2dk32HKhFskmL1zLDjc4i8Pr4Nxjfjk3Hg2liBUHLf8Tx~UpUSR7RhhAvPclzZW3CIbY5rcJyyC5iaQgdCkXB6R14sJckUZ85feq4cRJfUp7dQyqbVDDrcRi9sn8f2ZOMgMvDosVZN2Tuh8yqNfxpOb04GYXw2V4-Huw4g65j9Ptuni80ikoIBy~pIDy4HFvVSrGUvu2KY2Q__",
      title: "GIDA",
      to: "/Food",
    },
    {
      id: 6,
      imageUrl:
        "https://s3-alpha-sig.figma.com/img/c620/fdd1/08a089b2e238d5cf3e987e5b5092fb43?Expires=1729468800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=kQ2CzZFlEmeB2MXcB4YgJonnVFjzMnk97QnR4J3USxwmrr0WUR9xauOY25LxBH49E4NGxc8KQOJJPHi3k0uuIAuaEMpAGhDSl34NM8TnZlZUgDnL90ytU~wJcDtg5i3dQ-wqQSMd3d3t1HnNclg-UWVLPHGKUQjT6Qi0fPgr2jJG6RQj2yymlJz~o1r4MEJbsIUdY0E67ueKcLRwTKCLu2PmLT4X-lOIc~whV5m7UlFz-QDDJSOZ6dl-6W6nbrzTTsSUiIGTHPDHorRHM6tLc88tu3~1g4Oll5wbwtTPHoE7K8ptdBVheLHE4KmC80uVYVtd~sparKSAzjO5qVq3wg__",
      title: "TÜM ÜRÜNLER",
      to: "/AllProduct",
    },
  ]);

  return (
    <>
      <div className="container max-w-screen-xl mx-auto flex flex-wrap justify-center gap-3 p-4">
        {products.map((product, index) => (
          <ImageCard
            key={index}
            imageUrl={product.imageUrl}
            title={product.title}
            reviewLink={product.to}
          />
        ))}
      </div>
    </>
  );
};

export default Product;
