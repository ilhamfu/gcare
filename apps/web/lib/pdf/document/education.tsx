import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import gmcLogo from "../assets/logo.png";
import HorizontalLine from "../component/line";
import TitledText from "../component/titled-text";
import InitialStudySection from "../section/initial-study";
import EducationItem from "../component/education-item";
import { assertInitialStudy } from "@/dal/assert-initial-study";
import { getRegPeriksaOrNotFound } from "@/dal/get-reg-periksa-or-not-found";
import dayjs from "dayjs";
import { getVerifiedEducationsByEncounterCodeDto } from "@/db/dto/get-verified-education-by-encounter-code.dto";
import { getVerifiedEducationFromEncounterCode } from "@/dal/get-education-from-encounter-code";

// Create styles
const styles = StyleSheet.create({
  page: {
    padding: "0.5cm 0.5cm 0.5cm 0.5cm",
  },
  logo: {
    width: "66pt",
    height: "66pt",
    position: "absolute",
    top: "-12px",
    left: "0px",
  },
  letterCapTitle: {
    position: "relative",
    textAlign: "center",
    fontSize: "12px",
    width: "100%",
  },
  letterCapDesc: {
    fontSize: "10px",
  },
});

function Header({
  rp,
}: {
  rp: Awaited<ReturnType<typeof getRegPeriksaOrNotFound>>;
}) {
  return (
    <>
      <View style={{ paddingBottom: 16, position: "relative" }}>
        <Image style={styles.logo} src={gmcLogo.src} />
        <Text style={{ fontSize: 12, fontWeight: "bold", textAlign: "center" }}>
          RSU Gladish Medical Center
        </Text>
        <View style={{ fontSize: 10, textAlign: "center" }}>
          <Text>Jl. Ganjaran No. 36, Gedong Tataan, Pesawaran, Lampung</Text>
          <Text>Telp: (0721) 5621210; WA: 0811-7915-504</Text>
          <Text>Email: rsu.gladishmedicalcenter@gmail.com</Text>
        </View>
      </View>
      <HorizontalLine
        width="100%"
        thickness={1}
        style={{ marginBottom: "1px" }}
      />
      <HorizontalLine width="100%" thickness={0.5} />
      <View>
        <Text
          style={{
            marginVertical: "8px",
            fontSize: "12px",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          CATATAN EDUKASI PASIEN DAN KELUARGA TERINTEGRASI
        </Text>
        <View
          style={{
            fontSize: 10,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <TitledText title="No Rawat">{rp.no_rawat}</TitledText>
          <TitledText title="No. RM">{rp.no_rkm_medis}</TitledText>
          <TitledText title="Nama Pasien">{rp.nm_pasien}</TitledText>
          <TitledText title="Tanggal Lahir">
            {dayjs(rp.tgl_lahir).format("DD MMMM YYYY")}
          </TitledText>
          <TitledText title="NIK">{rp.no_ktp}</TitledText>
        </View>
        <HorizontalLine
          width="100%"
          color="#ababab"
          style={{ marginVertical: "8px" }}
          thickness={0.5}
        />
      </View>
    </>
  );
}

// Create Document Component
export default function EducationDocument({
  rp,
  initialStudy,
  educations,
}: {
  rp: Awaited<ReturnType<typeof getRegPeriksaOrNotFound>>;
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
  educations: Awaited<ReturnType<typeof getVerifiedEducationFromEncounterCode>>;
}) {
  return (
    <Document>
      <Page size={{ height: "330mm", width: "219mm" }} style={styles.page}>
        <Header rp={rp} />
        <InitialStudySection initialStudy={initialStudy} />
      </Page>
      <Page size={{ height: "330mm", width: "219mm" }} style={styles.page}>
        <Header rp={rp} />
        <Text
          style={{
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          B. Catatan Terintegrasi
        </Text>
        <HorizontalLine
          width="100%"
          color="#ababab"
          style={{ marginVertical: "8px" }}
          thickness={0.5}
        />
        {educations.map((item) => (
          <EducationItem key={item.id} education={item} />
        ))}
      </Page>
    </Document>
  );
}
