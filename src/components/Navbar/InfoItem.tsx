interface InfoItemProps {
  icon: React.ReactNode;
  text: string;
  detail: string;
}

const InfoItem = ({ icon, text, detail }: InfoItemProps) => (
  <div className="flex items-center space-x-2">
    {icon}
    <div>
      <div className="flex gap-1">
        <p className="font-bold text-gray-800">{text}</p>
        <p>-</p>
        <p className="text-gray-600">{detail}</p>
      </div>
    </div>
  </div>
);
export default InfoItem;
