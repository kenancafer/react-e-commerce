import Comments from "./sections/comments";
import HeaderText from "./sections/headerText";
import Pagination from "./sections/Pagination";
import Sertificates from "./sections/sertificates";

const Index = () => {
  return (
    <>
      <HeaderText />
      <Sertificates />
      <Comments />
      <Pagination />
    </>
  );
};

export default Index;
