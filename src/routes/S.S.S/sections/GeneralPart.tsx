import { useState } from "react";
import Dropdown from "../../../components/Dropdown/index";

import dropdownItems from "./DropDownItems";
const GeneralPart = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleDropDown = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
    console.log("kaç numera", openIndex);
  };

  return (
    <>
      {dropdownItems.map((item, index) => (
        <Dropdown
          key={index}
          title={item.title}
          content={item.content}
          index={index + 1}
          openIndex={openIndex}
          toggleDropDown={toggleDropDown}
        />
      ))}
    </>
  );
};

export default GeneralPart;
