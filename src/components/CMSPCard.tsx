
interface CMSPData {
  id: string;
  name: string;
  type: string;
  licensedDate: string;
  description: string;
}

interface CMSPCardProps {
  data: CMSPData;
  onClick: () => void;
}

export default function CMSPCard({ data, onClick }:CMSPCardProps) {
  return (
    <div
      className="border border-gray-300 p-4 rounded hover:shadow cursor-pointer"
      onClick={onClick}
    >
      <h2 className="text-xl font-semibold text-amber-300">{data.name}</h2>
      <p className="text-sm text-sky-50">{data.type} - Licensed: {data.licensedDate}</p>
      <p className="mt-2 text-white">{data.description}</p>
    </div>
  );
}