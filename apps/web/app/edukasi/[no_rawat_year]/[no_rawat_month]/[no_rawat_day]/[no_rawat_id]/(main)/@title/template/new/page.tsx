import { BackButton } from "../../../data/[edukasi_id]/_component/back-button";

export default function PageTitle() {
  return (
    <div className="px-8 flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <BackButton />
        <h1 className="text-xl font-bold text-tertiary-default">
          Buat Template Edukasi
        </h1>
      </div>
    </div>
  );
}
