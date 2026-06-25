export default function PageTitle() {
  return (
    <div className="px-8 flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-tertiary-default">
          Kajian Kebutuhan Edukasi
        </h1>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-alert-negative text-white">
          Belum Dikaji
        </span>
      </div>
    </div>
  );
}
