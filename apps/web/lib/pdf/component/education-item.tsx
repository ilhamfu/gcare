import { Image, Text, View } from "@react-pdf/renderer";
import HorizontalLine from "../component/line";
import TitledText from "../component/titled-text";
import { getVerifiedEducationsByEncounterCodeDto } from "@/db/dto/get-verified-education-by-encounter-code.dto";
import {
  MAPPING_MEDIA,
  MAPPING_METHOD,
  MAPPING_RECIPIENT,
  MAPPING_TOPIC,
} from "#/edukasi/_util/mapping";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import QRCode from "qrcode";

export default function EducationItem({
  education: data,
}: {
  education: Awaited<
    ReturnType<typeof getVerifiedEducationsByEncounterCodeDto>
  >[number];
}) {
  const [qr, setQr] = useState("");

  useEffect(() => {
    QRCode.toDataURL("Di Tanda Tangani di RSU Gladish Medical Center").then(
      (e) => setQr(e),
    );
  }, []);

  return (
    <View style={{ fontSize: "10px" }}>
      <Text style={{ fontWeight: "bold", fontSize: "12px", marginBottom: 8 }}>
        Topik & Penjelasan
      </Text>
      <View>
        <View
          style={{
            flexDirection: "row",
            fontSize: "10px",
            marginBottom: 8,
          }}
        >
          <View style={{ flex: "2", flexDirection: "row" }}>
            <TitledText title="Topik Edukasi">
              {data.topic_value === "other"
                ? data.topic_other
                : MAPPING_TOPIC[data.topic_value]}
            </TitledText>
          </View>
          <View style={{ flex: "1", flexDirection: "row" }}>
            <View style={{ flex: "1" }}>
              <TitledText title="Metode">
                {data.method_value !== "other"
                  ? MAPPING_METHOD[data.method_value]
                  : data.method_other}
              </TitledText>
            </View>
            <View style={{ flex: "1" }}>
              <TitledText title="Tanggal & Jam">
                {dayjs(data.education_at).format("DD MMMM YYYY, hh:mm")}
              </TitledText>
            </View>
          </View>
        </View>
        <TitledText title="Keterangan/Catatan">
          {data.detail === "" ? "-" : data.detail}
        </TitledText>
      </View>
      <HorizontalLine
        width="100%"
        color="#ababab"
        style={{ marginVertical: "8px" }}
        thickness={0.5}
      />
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>
        Detail Edukasi
      </Text>
      <View style={{ display: "flex", marginBottom: 8, flexDirection: "row" }}>
        <View style={{ flex: "1" }}>
          <TitledText title="Hambatan">
            {data.challange_value.length > 0 || data.challange_other !== ""
              ? "Ada"
              : " Tidak Ada"}
          </TitledText>
        </View>
        <View style={{ flex: "1" }}>
          <TitledText title="Evaluasi">
            {data.evaluation ? "Sudah Mengerti" : "Belum Mengerti"}
          </TitledText>
        </View>
        <View style={{ flex: "1" }}>
          <TitledText title="Media Edukasi">
            {data.media_value !== "other"
              ? MAPPING_MEDIA[data.media_value]
              : data.media_other}
          </TitledText>
        </View>
        <View style={{ flex: "1" }}>
          <TitledText title="Kode Media">
            {data.media_code !== "" ? data.media_code : "-"}
          </TitledText>
        </View>
      </View>
      <View style={{ marginBottom: 8 }}>
        <Text style={{ marginBottom: 2 }}>Daftar Hambatan</Text>
        <View style={{ flexDirection: "row" }}>
          {data.challange_value.map((item, index) => (
            <Text key={index}>
              {"\u2022"} {item}
            </Text>
          ))}
        </View>
      </View>
      <HorizontalLine
        width="100%"
        color="#ababab"
        style={{ marginVertical: "8px" }}
        thickness={0.5}
      />
      <View
        style={{ flexDirection: "row", marginBottom: 16, alignItems: "center" }}
      >
        <View style={{ flex: 1 }}>
          <TitledText title="Edukator">{data.educator.name}</TitledText>
        </View>
        <View style={{ flex: 1 }}>
          <TitledText title="Status Edukator">-</TitledText>
        </View>
        <View>
          <Image style={{ height: "50px" }} src={qr} />
        </View>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View style={{ flex: 1 }}>
          <TitledText title="Penerima Edukasi">
            {data.recipient_recipient === "other"
              ? data.recipient_other_recipient
              : MAPPING_RECIPIENT[data.recipient_recipient]}
          </TitledText>
        </View>
        <View style={{ flex: 1 }}>
          <TitledText title="Nama Penerima">
            {data.recipient_recipient_name}
          </TitledText>
        </View>
        <View>
          <Image style={{ height: "50px" }} src={qr} />
        </View>
      </View>

      <HorizontalLine
        width="100%"
        color="#ababab"
        style={{ marginVertical: "16px" }}
        thickness={0.5}
      />
    </View>
  );
}
