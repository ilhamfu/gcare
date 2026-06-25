"use client";
import dayjs from "dayjs";
import { MAPPING_RECIPIENT, MAPPING_TOPIC } from "#/edukasi/_util/mapping";
import { Checkbox } from "@repo/ui";
import { EducationItemType } from "../../../(main)/data/_util/type";
import { useRegPeriksa } from "../../../layout.client";

export default function EducationItem({
  education,
}: {
  education: EducationItemType;
}) {
  const regPeriksa = useRegPeriksa();
  return (
    <label className="border border-grey-200 rounded-2xl overflow-hidden bg-white ">
      {/* Header: topik kiri, badge flush pojok kanan atas */}
      <div className="relative flex items-start justify-between bg-grey-50">
        <span className="text-base font-bold text-tertiary-default px-5 pt-4 pb-3">
          {education.topic_value === "other"
            ? education.topic_other
            : MAPPING_TOPIC[education.topic_value]}
        </span>
      </div>

      {/* Garis pemisah */}
      <div className="border-t border-grey-200" />

      {/* Body */}
      <div className="flex">
        <Checkbox className="mx-8 self-center shrink-0" value={education.id} />
        <div className="flex flex-col">
          <div className="flex gap-8 mb-4 mt-2">
            <div className="shrink-0">
              <p className="text-sm text-grey-400">Pemberi Edukasi:</p>
              <p className="text-sm font-bold text-tertiary-default mt-1">
                {education.educator.name}
              </p>
            </div>
            <div className="shrink-0">
              <p className="text-sm text-grey-400">Penerima Edukasi:</p>
              <p className="text-sm font-bold text-tertiary-default mt-1">
                {education.recipient_recipient === "only-patient"
                  ? `${regPeriksa.nm_pasien} - Diri Sendiri`
                  : `${education.recipient_recipient_name} - ${education.recipient_recipient !== "other" ? MAPPING_RECIPIENT[education.recipient_recipient] : education.recipient_other_recipient}`}
              </p>
            </div>
            <div className="">
              <p className="text-sm text-grey-400">Materi:</p>
              <p className="text-sm text-grey-600 leading-relaxed line-clamp-1 mt-0.5">
                {education.detail}
              </p>
            </div>
          </div>
          <span className="text-sm text-grey-400 mb-2">
            {dayjs(education.education_at).format("DD MMMM YYYY [|] hh:mm")}
            {/* {item.educatio} | {item.jam} */}
          </span>
        </div>
      </div>
    </label>
  );
}
