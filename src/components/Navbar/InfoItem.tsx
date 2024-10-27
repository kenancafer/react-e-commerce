interface InfoItemProps {
  icon: React.ReactNode;
  text: string;
  detail: string;
}

const InfoItem = ({ icon, text, detail }: InfoItemProps) => (
  <div className="flex items-center space-x-2">
    {icon}
    <div>
      <>
        <p className="font-semibold text-lg text-gray-800">{text}</p>
        <p className="text-gray-600">{detail}</p>
      </>
    </div>
  </div>
);
export default InfoItem;
