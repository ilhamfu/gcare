import { Text, View } from "@react-pdf/renderer";
import TitledText from "../component/titled-text";
import HorizontalLine from "../component/line";
import { assertInitialStudy } from "@/dal/assert-initial-study";
import dayjs from "dayjs";
import {
  MAPPING_EDUCATION,
  MAPPING_LITERATURE,
  MAPPING_LIVING_WITH,
  MAPPING_METHOD,
  MAPPING_RECIPIENT,
  MAPPING_RELIGION,
} from "#/edukasi/_util/mapping";

function BaseInfoSection({
  initialStudy,
}: {
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
}) {
  return (
    <View
      style={{
        fontSize: 10,
        flexDirection: "row",
      }}
    >
      <View style={{ flex: "1" }}>
        <TitledText title="Tanggal & Jam">
          {dayjs(initialStudy.education_at).format("DD MMMM YYYY hh:mm")}
        </TitledText>
      </View>
      <View style={{ flex: "1" }}>
        <TitledText title="Pengkaji">{initialStudy.educator_name}</TitledText>
      </View>
      <View style={{ flex: "1" }}>
        <TitledText title="Status Pengkaji">-</TitledText>
      </View>
    </View>
  );
}

function AcceptanceSection({
  initialStudy,
}: {
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
}) {
  return (
    <>
      <Text
        style={{
          fontSize: "10px",
          fontWeight: "bold",
          marginBottom: "8px",
        }}
      >
        Kesediaan Menerima Edukasi
      </Text>

      <View
        style={{
          fontSize: 10,
          flexDirection: "row",
        }}
      >
        <View style={{ flex: "1", marginBottom: 12 }}>
          <TitledText title="Kesediaan">
            {initialStudy.acceptance_accept ? "Bersedia" : "Tidak Bersedia"}
          </TitledText>
        </View>
        <View style={{ flex: "2" }}>
          <TitledText title="Alasan">
            {initialStudy.acceptance_rejection_reason}
          </TitledText>
        </View>
      </View>
      <View
        style={{
          fontSize: 10,
          flexDirection: "row",
        }}
      >
        <View style={{ flex: "1" }}>
          <TitledText title="Penerima">
            {initialStudy.recipient_recipient === "other"
              ? initialStudy.recipient_other_recipient
              : MAPPING_RECIPIENT[initialStudy.recipient_recipient]}
          </TitledText>
        </View>
        <View style={{ flex: "1" }}>
          <TitledText title="Nama Penerima">
            {initialStudy.recipient_recipient === "only-patient"
              ? "-"
              : initialStudy.recipient_recipient_name}
          </TitledText>
        </View>
        <View style={{ flex: "1" }}>
          <TitledText title="Metode">
            {initialStudy.method_value === "other"
              ? initialStudy.method_other
              : MAPPING_METHOD[initialStudy.method_value]}
          </TitledText>
        </View>
      </View>
    </>
  );
}
function EducationSection({
  initialStudy,
}: {
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
}) {
  return (
    <>
      <Text
        style={{
          fontSize: "10px",
          fontWeight: "bold",
          marginBottom: "8px",
          marginTop: "16px",
        }}
      >
        Tingkat Pendidikan
      </Text>

      <View
        style={{
          fontSize: 10,
          flexDirection: "row",
        }}
      >
        <View style={{ flex: "1", marginBottom: 12 }}>
          <TitledText title="Tingkat Pendidikan">
            {initialStudy.education_value === "other"
              ? initialStudy.education_other
              : MAPPING_EDUCATION[initialStudy.education_value]}
          </TitledText>
        </View>
        <View style={{ flex: "2" }}>
          <TitledText title="Kemampuan Baca-Tulis">
            {MAPPING_LITERATURE[initialStudy.literature]}
          </TitledText>
        </View>
      </View>
    </>
  );
}
function LanguageSection({
  initialStudy,
}: {
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
}) {
  return (
    <>
      <Text
        style={{
          fontSize: "10px",
          fontWeight: "bold",
          marginBottom: "8px",
          marginTop: "8px",
        }}
      >
        Kemampuan Bahasa
      </Text>

      <View
        style={{
          fontSize: 10,
          flexDirection: "row",
        }}
      >
        <View style={{ flex: "1", marginBottom: 12 }}>
          <TitledText title="Bahasa Utama">
            {initialStudy.language_main === "main"
              ? "Indonesia"
              : initialStudy.language_other}
          </TitledText>
        </View>
      </View>
      <View
        style={{
          fontSize: 10,
          flexDirection: "row",
        }}
      >
        <View style={{ flex: "1", marginBottom: 12 }}>
          <TitledText title="Penerjemah">
            {initialStudy.need_translator ? "Tidak Perlu" : "Perlu"}
          </TitledText>
        </View>
        <View style={{ flex: "2" }}>
          <TitledText title="Gangguan Bahasa Isyarat">
            {initialStudy.need_translator ? "Tidak" : "Ya"}
          </TitledText>
        </View>
      </View>
    </>
  );
}

function LivingPlaceSection({
  initialStudy,
}: {
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
}) {
  return (
    <>
      <Text
        style={{
          fontSize: "10px",
          fontWeight: "bold",
          marginBottom: "8px",
          marginTop: "8px",
        }}
      >
        Tempat Tinggal
      </Text>

      <View
        style={{
          fontSize: 10,
          flexDirection: "row",
        }}
      >
        <View style={{ flex: "1", marginBottom: 12 }}>
          <TitledText title="Tempat Tinggal">
            {MAPPING_LIVING_WITH[initialStudy.living_with]}
          </TitledText>
        </View>
      </View>
    </>
  );
}

function BelieveSection({
  initialStudy,
}: {
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
}) {
  return (
    <>
      <Text
        style={{
          fontSize: "10px",
          fontWeight: "bold",
          marginBottom: "8px",
          marginTop: "8px",
        }}
      >
        Nilai-Nilai dan Pilihan Pasien
      </Text>

      <View
        style={{
          fontSize: 10,
          flexDirection: "row",
        }}
      >
        <View style={{ flex: "1", marginBottom: 12 }}>
          <TitledText title="Agama">
            {initialStudy.religion_value === "other"
              ? initialStudy.religion_other
              : MAPPING_RELIGION[initialStudy.religion_value]}
          </TitledText>
        </View>
      </View>
      <View
        style={{
          fontSize: 10,
          flexDirection: "row",
        }}
      >
        <View style={{ flex: "1", marginBottom: 12 }}>
          <TitledText title="Pertimbangan budaya atau nilai-nilai keperayaan dalam perawatan. Jelaskan">
            {initialStudy.believe_value === ""
              ? "-"
              : initialStudy.believe_value}
          </TitledText>
        </View>
      </View>
    </>
  );
}

function ChallengeSection({
  initialStudy,
}: {
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
}) {
  return (
    <>
      <Text
        style={{
          fontSize: "10px",
          fontWeight: "bold",
          marginBottom: "8px",
          marginTop: "8px",
        }}
      >
        Hambatan
      </Text>
      <View
        style={{
          fontSize: 10,
          flexDirection: "row",
        }}
      >
        <View style={{ flex: "1", marginBottom: 12 }}>
          {initialStudy.challange_value?.map((item) => {
            return (
              <Text key={item}>
                {"\u2022"} {item}
              </Text>
            );
          })}
          {initialStudy.challange_other && (
            <Text>
              {"\u2022"} {initialStudy.challange_other}
            </Text>
          )}
        </View>
      </View>
    </>
  );
}
function NeedSection({
  initialStudy,
}: {
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
}) {
  return (
    <>
      <Text
        style={{
          fontSize: "10px",
          fontWeight: "bold",
          marginBottom: "8px",
          marginTop: "8px",
        }}
      >
        Kebutuhan
      </Text>
      <View style={{ flex: "1", marginBottom: 12 }}>
        {initialStudy.care_value?.map((item) => {
          return (
            <Text key={item}>
              {"\u2022"} {item}
            </Text>
          );
        })}
        {initialStudy.care_other && (
          <Text>
            {"\u2022"} {initialStudy.care_other}
          </Text>
        )}
      </View>
    </>
  );
}

export default function InitialStudySection({
  initialStudy,
}: {
  initialStudy: Awaited<ReturnType<typeof assertInitialStudy>>;
}) {
  return (
    <>
      <Text
        style={{
          fontSize: "10px",
          fontWeight: "bold",
          marginBottom: "8px",
        }}
      >
        A. Kajian Kebutuhan Edukasi
      </Text>
      <BaseInfoSection initialStudy={initialStudy} />

      <HorizontalLine
        width="100%"
        color="#ababab"
        style={{ marginVertical: "8px" }}
        thickness={0.5}
      />
      <AcceptanceSection initialStudy={initialStudy} />
      <EducationSection initialStudy={initialStudy} />
      <LanguageSection initialStudy={initialStudy} />
      <HorizontalLine
        width="100%"
        color="#ababab"
        style={{ marginVertical: "8px" }}
        thickness={0.5}
      />
      <LivingPlaceSection initialStudy={initialStudy} />
      <BelieveSection initialStudy={initialStudy} />

      <HorizontalLine
        width="100%"
        color="#ababab"
        style={{ marginVertical: "8px" }}
        thickness={0.5}
      />
      <ChallengeSection initialStudy={initialStudy} />
      <NeedSection initialStudy={initialStudy} />
    </>
  );
}
