interface CMSPModalProps {
  data: any;
  onClose: () => void;
}
export default function CMSPModal({ data, onClose }:CMSPModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white max-w-xl w-full p-6 rounded relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-red-600 text-lg"
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold mb-2">{data.name}</h2>
        <p><strong>Type:</strong> {data.type}</p>
        <p><strong>Status:</strong> {data.details.status}</p>
        <p><strong>License Date:</strong> {data.details.licenseFacts.licensedDate}</p>
        <p><strong>License #:</strong> {data.details.licenseFacts.licenseNumber}</p>
        <p className="mt-2"><strong>Overview:</strong> {data.details.overview}</p>
        <p className="mt-1"><strong>Market Aim:</strong> {data.details.marketAim}</p>
        <p className="mt-1"><strong>Capital:</strong> {data.details.statistics.capital}</p>
        <p><strong>Branches:</strong> {data.details.statistics.branches}</p>
      </div>
    </div>
  );
}