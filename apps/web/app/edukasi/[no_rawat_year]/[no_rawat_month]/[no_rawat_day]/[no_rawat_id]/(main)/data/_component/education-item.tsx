"use client";
import { Button, ButtonLink } from "@repo/ui";
import { cn } from "@repo/ui/utils/cn";
import { use, useCallback } from "react";
import { useRegPeriksa } from "../../../layout.client";
import dayjs from "dayjs";
import { type EducationItemType } from "../_util/type";
import { Dialog } from "@repo/ui/components/dialog";
import { CircleCheckIcon } from "@repo/ui/components/icons/circle-check";
import { VerifyDialogPayload } from "./verification-modal";
import { MAPPING_RECIPIENT, MAPPING_TOPIC } from "#/edukasi/_util/mapping";
import { EyeIcon, TrashIcon } from "@repo/ui/components/icons";
import { MenuIcon } from "@repo/ui/components/icons/menu";
import { useConfirmDialog } from "@repo/ui/components/global/confirmation-dialog";
import { deleteEducationById } from "@/dal/delete-education";

export default function EducationItem({
  items,
  verifyHandler,
}: {
  items: Promise<EducationItemType[]>;
  verifyHandler: Dialog.Handle<VerifyDialogPayload>;
}) {
  const regPeriksa = useRegPeriksa();
  const confirmDialog = useConfirmDialog();
  const data = use(items);
  const handleDelete = useCallback(
    async (id: string, topic: string) => {
      const res = await confirmDialog.confirm({
        title: "Hapus Edukasi",
        description: `Anda yakin ingin menghapus edukasi dengan topik '${topic}'`,
      });
      if (res) await deleteEducationById(id);
    },
    [confirmDialog],
  );
  return (
    <div className="space-y-4">
      {data.map((item) => {
        return (
          <div
            key={item.id}
            className="border border-grey-200 border-b-2 rounded-2xl overflow-hidden bg-white flex flex-col"
          >
            {/* Header: topik kiri, badge flush pojok kanan atas */}
            <div className="flex items-start justify-between bg-grey-50">
              <span className="text-sm font-bold text-tertiary-default self-center pl-4 py-3">
                {item.topic_value === "other"
                  ? item.topic_other
                  : MAPPING_TOPIC[item.topic_value]}
              </span>
              {/* Badge nempel ke pojok kanan atas card, rounded hanya sudut kiri bawah */}
              <div
                className={cn(
                  `px-4 py-1 text-sm font-bold rounded-tl-2xl rounded-tr-2xl self-stretch flex items-center justify-center`,
                  item.verification
                    ? "bg-[#4B5563] text-white"
                    : "bg-[#F97316] text-white",
                )}
              >
                {item.verification
                  ? "Sudah Diverifikasi"
                  : "Belum Diverifikasi"}
              </div>
            </div>

            {/* Body */}
            <div className="flex pt-3 py-4 px-4 gap-x-4">
              <Button
                className="px-2"
                variant="text"
                size="sm"
                icon={<MenuIcon className="size-4" />}
              ></Button>
              <div className="flex flex-col flex-1 gap-y-3">
                <div className="flex">
                  <div className="flex-1">
                    <p className="text-sm text-grey-400">Pemberi Edukasi:</p>
                    <p className="text-sm font-bold text-tertiary-default mt-1">
                      {item.educator.name}
                    </p>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-grey-400">Penerima Edukasi:</p>
                    <p className="text-sm font-bold text-tertiary-default mt-1">
                      {item.recipient_recipient === "only-patient"
                        ? `${regPeriksa.nm_pasien} - Diri Sendiri`
                        : `${item.recipient_recipient_name} - ${item.recipient_recipient !== "other" ? MAPPING_RECIPIENT[item.recipient_recipient] : item.recipient_other_recipient}`}
                    </p>
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-sm text-grey-400">Materi:</p>
                  <p className="text-sm text-grey-600 leading-relaxed line-clamp-3 mt-0.5">
                    {item.detail}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-grey-400">
                    {dayjs(item.education_at).format("DD MMMM YYYY [|] hh:mm")}
                    {/* {item.educatio} | {item.jam} */}
                  </span>
                  <div className="flex gap-2">
                    <ButtonLink
                      size="sm"
                      href={`/edukasi/${regPeriksa.no_rawat}/data/${item.id}`}
                      variant="outline"
                      icon={<EyeIcon />}
                      // onClick={() => onDetail(item.id)}
                    >
                      Detail
                    </ButtonLink>
                    {!item.verification && (
                      <>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          icon={<TrashIcon />}
                          onClick={() =>
                            handleDelete(
                              item.id,
                              (item.topic_value === "other"
                                ? item.topic_other
                                : MAPPING_TOPIC[item.topic_value]) ?? "",
                            )
                          }
                        >
                          Hapus
                        </Button>
                        <Dialog.Trigger
                          render={
                            <Button
                              size="sm"
                              variant="primary"
                              icon={<CircleCheckIcon />}
                            />
                          }
                          handle={verifyHandler}
                          payload={item}
                        >
                          Verifikasi
                        </Dialog.Trigger>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer card: tanggal kiri, tombol kanan */}
            </div>
          </div>
        );
      })}
    </div>
  );
}
