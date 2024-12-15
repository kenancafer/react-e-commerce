import React from "react";
import Card from "./Card";
const dummyData = [
  {
    id: 1,
    status: "Teslim Edildi",
    name: "DEEP SLEEP",
    orderDate: "31 Mart 2023",
    orderNumber: "427795",
    photo_src:
      "https://s3-alpha-sig.figma.com/img/1071/d492/0ccb378e947ad27c8fb333b1c39f9ba4?Expires=1734912000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=SEiB8ZOSM1OE25Vn40qaSwCwA6lV232wWDc3Ys6h4bBm2zM4Jx0jQ4hQ2DF0UFVTE41T7PuDNJs1hYWHBLTKV-ZvnI8QzqUNeqoIpVhQwQqZpqi~G0xAHwicVBRehktBgvKTaaoRkpapTBgcLCRsJYJAMmLPZsKxGk0ZXtJjt67WS9mUo4DiMRjcfqVgN0fYcZ2OTPMp8XIh5Ag273ST4WsX8sqaqY773wCddHuXD9m44~vQEasG5LaHk0BSFvshdOUrecihHSNBgCG-3t1CL27Sh3cBtDZub0SnFnsVBXsubkyW-hoomDEqHhu-pusKlRplaCqm8AlHg~b4Ikucog__",
    detailsLink: "/orders/1",
  },
  {
    id: 2,
    status: "Teslim Edildi",
    name: "MELATONIN - GÜNLÜK VİTAMİN PAKETİ - BROMELAIN",
    orderDate: "14 Aralık 2022",
    orderNumber: "290405",
    photo_src:
      "https://s3-alpha-sig.figma.com/img/1071/d492/0ccb378e947ad27c8fb333b1c39f9ba4?Expires=1734912000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=SEiB8ZOSM1OE25Vn40qaSwCwA6lV232wWDc3Ys6h4bBm2zM4Jx0jQ4hQ2DF0UFVTE41T7PuDNJs1hYWHBLTKV-ZvnI8QzqUNeqoIpVhQwQqZpqi~G0xAHwicVBRehktBgvKTaaoRkpapTBgcLCRsJYJAMmLPZsKxGk0ZXtJjt67WS9mUo4DiMRjcfqVgN0fYcZ2OTPMp8XIh5Ag273ST4WsX8sqaqY773wCddHuXD9m44~vQEasG5LaHk0BSFvshdOUrecihHSNBgCG-3t1CL27Sh3cBtDZub0SnFnsVBXsubkyW-hoomDEqHhu-pusKlRplaCqm8AlHg~b4Ikucog__",
    detailsLink: "/orders/2",
  },
  {
    id: 3,
    status: "Teslim Edildi",
    name: "GAMER HACK - DETOX PAKETİ",
    orderDate: "19 Kasım 2022",
    orderNumber: "255564",
    photo_src:
      "https://s3-alpha-sig.figma.com/img/1071/d492/0ccb378e947ad27c8fb333b1c39f9ba4?Expires=1734912000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=SEiB8ZOSM1OE25Vn40qaSwCwA6lV232wWDc3Ys6h4bBm2zM4Jx0jQ4hQ2DF0UFVTE41T7PuDNJs1hYWHBLTKV-ZvnI8QzqUNeqoIpVhQwQqZpqi~G0xAHwicVBRehktBgvKTaaoRkpapTBgcLCRsJYJAMmLPZsKxGk0ZXtJjt67WS9mUo4DiMRjcfqVgN0fYcZ2OTPMp8XIh5Ag273ST4WsX8sqaqY773wCddHuXD9m44~vQEasG5LaHk0BSFvshdOUrecihHSNBgCG-3t1CL27Sh3cBtDZub0SnFnsVBXsubkyW-hoomDEqHhu-pusKlRplaCqm8AlHg~b4Ikucog__",
    detailsLink: "/orders/3",
  },
  {
    id: 4,
    status: "Teslim Edilemedi",
    name: "CREAM OF RICE",
    orderDate: "1 Ekim 2022",
    orderNumber: "190462",
    photo_src:
      "https://s3-alpha-sig.figma.com/img/1071/d492/0ccb378e947ad27c8fb333b1c39f9ba4?Expires=1734912000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=SEiB8ZOSM1OE25Vn40qaSwCwA6lV232wWDc3Ys6h4bBm2zM4Jx0jQ4hQ2DF0UFVTE41T7PuDNJs1hYWHBLTKV-ZvnI8QzqUNeqoIpVhQwQqZpqi~G0xAHwicVBRehktBgvKTaaoRkpapTBgcLCRsJYJAMmLPZsKxGk0ZXtJjt67WS9mUo4DiMRjcfqVgN0fYcZ2OTPMp8XIh5Ag273ST4WsX8sqaqY773wCddHuXD9m44~vQEasG5LaHk0BSFvshdOUrecihHSNBgCG-3t1CL27Sh3cBtDZub0SnFnsVBXsubkyW-hoomDEqHhu-pusKlRplaCqm8AlHg~b4Ikucog__",
    detailsLink: "/orders/4",
  },
];
const Orders = () => {
  return (
    <div>
      <h3 className="text-lg font-medium">Siparişlerim (4)</h3>
      {dummyData.map((dummy) => (
        <Card
          photo_src={dummy.photo_src}
          name={dummy.name}
          status={dummy.status}
          date_of_purchase={dummy.orderDate}
          order_number={dummy.orderNumber}
        ></Card>
      ))}
    </div>
  );
};

export default Orders;
