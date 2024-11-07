export interface DropdownItem {
  title: string;
  content: string; // Eğer içeriğiniz JSX öğesi olacaksa, 'React.ReactNode' kullanabilirsiniz.
}
const dropdownItems: DropdownItem[] = [
  {
    title: "What is Material Tailwind?",
    content:
      "Material Tailwind is a framework that enhances Tailwind CSS with additional styles and components.",
  },
  {
    title: "How to use Material Tailwind?",
    content:
      "You can use Material Tailwind by importing its components into your Tailwind CSS project.",
  },
  {
    title: "What can I do with Material Tailwind?",
    content:
      "Material Tailwind allows you to quickly build modern, responsive websites with a focus on design.",
  },
];
export default dropdownItems;
