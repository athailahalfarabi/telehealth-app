
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle } from "react-native-svg";

import { supabase } from "../../supabase";
import { dc, ds } from "../styles/dashboard.styles";
import {
  calculateDailyCalories,
  type Activity,
  type Sex,
} from "../utils/nutrition";

// ========================================
// DATA DAN KONFIGURASI
// ========================================

type DashboardData = {
  fullName: string;
  bmr: number;
  calories: number;
  goal: string;
};

type HealthRow = {
  date_of_birth: string;
  sex_for_calculation: Sex;
  height_cm: number;
  weight_kg: number;
  activity_level: Activity;
  nutrition_goal: string;
};

const goalLabels: Record<string, string> = {
  maintain: "Menjaga berat badan",
  lose_weight: "Menurunkan berat badan",
  gain_muscle: "Menaikkan massa otot",
  blood_sugar: "Manajemen gula darah",
};

const theme = {
  primary: "#078765",
  darkGreen: "#06654E",
  mint: "#80EBC6",
  lavender: "#9C80ED",
  purple: "#7856C7",
  background: "#F8F9FE",
  text: "#202638",
  muted: "#72798B",
};

function formatNumber(value: number) {
  return value.toLocaleString("id-ID");
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 11) return "Selamat Pagi";
  if (hour < 15) return "Selamat Siang";
  if (hour < 18) return "Selamat Sore";

  return "Selamat Malam";
}

function showComingSoon(feature: string) {
  Alert.alert(
    feature,
    `Fitur ${feature} akan kita hubungkan setelah Dashboard selesai dibuat.`,
  );
}

// ========================================
// GRAFIK LINGKARAN GIZI
// UKURAN DAN PERSENTASE TETAP
// ========================================

function NutritionRing() {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  const segments = [
    { percent: 55, start: 0, color: "#69F3BF" },
    { percent: 20, start: 55, color: "#FFD68C" },
    { percent: 25, start: 75, color: "#EBC6FF" },
  ];

  return (
    <View style={ds.ringContainer}>
      <Svg width={143} height={143} viewBox="0 0 150 150">
        <Circle
          cx="75"
          cy="75"
          r={radius}
          stroke="#FFFFFF30"
          strokeWidth={11}
          fill="none"
        />

        {segments.map((item, index) => (
          <Circle
            key={index}
            cx="75"
            cy="75"
            r={radius}
            stroke={item.color}
            strokeWidth={11}
            fill="none"
            strokeDasharray={
              `${(circumference * item.percent) / 100} ` +
              `${circumference}`
            }
            strokeDashoffset={
              -(circumference * item.start) / 100
            }
            transform="rotate(-90 75 75)"
            strokeLinecap="round"
          />
        ))}
      </Svg>

      <View style={ds.ringCenter}>
        <Ionicons
          name="leaf-outline"
          size={24}
          color="#FFFFFF"
        />

        <Text style={ds.ringText}>
          GIZI SEIMBANG
        </Text>
      </View>
    </View>
  );
}

// ========================================
// KOTAK MAKRONUTRIEN
// ========================================

function MacroBox({
  label,
  percent,
  color,
}: {
  label: string;
  percent: string;
  color: string;
}) {
  return (
    <View style={ds.macroBox}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
        }}
      >
        <View
          style={[
            ds.macroDot,
            { backgroundColor: color },
          ]}
        />

        <Text style={ds.macroLabel}>
          {label}
        </Text>
      </View>

      <Text style={ds.macroPercent}>
        {percent}
      </Text>
    </View>
  );
}

// ========================================
// MENU PRAKTIS
// ========================================

function MenuCard({
  title,
  icon,
  background,
  border,
  iconColor,
  onPress,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  background: string;
  border: string;
  iconColor: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        ds.menuItem,
        {
          backgroundColor: background,
          borderColor: border,
          borderWidth: 1.2,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View
        style={[
          ds.menuIcon,
          {
            borderWidth: 1,
            borderColor: `${iconColor}20`,
          },
        ]}
      >
        <Ionicons
          name={icon}
          size={26}
          color={iconColor}
        />
      </View>

      <Text style={ds.menuLabel}>
        {title}
      </Text>

      <View
        style={{
          width: 19,
          height: 3,
          borderRadius: 3,
          backgroundColor: iconColor,
          opacity: 0.45,
        }}
      />
    </Pressable>
  );
}

// ========================================
// NAVIGASI BAWAH
// ========================================

function BottomNavigation() {
  const tabs = [
    {
      label: "Beranda",
      icon: "home-outline" as const,
    },
    {
      label: "AI Chat",
      icon: "chatbubble-outline" as const,
    },
    {
      label: "Konsultasi",
      icon: "medkit-outline" as const,
    },
    {
      label: "Profil",
      icon: "person-outline" as const,
    },
  ];

  return (
    <View style={ds.bottomNav}>
      {tabs.map((tab) => {
        const active = tab.label === "Beranda";

        return (
          <Pressable
            key={tab.label}
            style={[
              ds.navItem,
              active && {
                backgroundColor: "#DDF8ED",
                borderRadius: 22,
                paddingVertical: 9,
              },
            ]}
            onPress={() => {
              if (tab.label === "Beranda") {
                router.replace("/dashboard");
              } else if (tab.label === "AI Chat") {
                router.push("/ai-chat");
              } else if (tab.label === "Konsultasi") {
                router.push("/experts");
              } else if (tab.label === "Profil") {
                router.push("/profile");
              }
            }}
          >
            <Ionicons
              name={tab.icon}
              size={23}
              color={
                active
                  ? theme.darkGreen
                  : "#8992A0"
              }
            />

            <Text
              style={[
                ds.navText,
                {
                  color: active
                    ? theme.darkGreen
                    : "#8992A0",
                  fontWeight: active ? "800" : "500",
                },
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// ========================================
// DASHBOARD PASIEN
// ========================================

export default function DashboardScreen() {
  const [data, setData] =
    useState<DashboardData | null>(null);

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        setLoading(true);
        setErrorMessage("");

        // CEK PENGGUNA LOGIN
        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError || !authData.user) {
          router.replace("/login");
          return;
        }

        const userId = authData.user.id;

        // AMBIL PROFIL DAN DATA KESEHATAN
        const [profileResult, healthResult] =
          await Promise.all([
            supabase
              .from("profiles")
              .select("full_name, role")
              .eq("id", userId)
              .single(),

            supabase
              .from("patient_health_profiles")
              .select(
                "date_of_birth, sex_for_calculation, " +
                  "height_cm, weight_kg, activity_level, " +
                  "nutrition_goal",
              )
              .eq("user_id", userId)
              .maybeSingle(),
          ]);

        if (profileResult.error) {
          throw profileResult.error;
        }

        if (healthResult.error) {
          throw healthResult.error;
        }

        if (profileResult.data.role !== "patient") {
          router.replace("/auth-home");
          return;
        }

        if (!healthResult.data) {
          router.replace("/health-profile");
          return;
        }

        const health = healthResult.data as HealthRow;

        // PERHITUNGAN KALORI TETAP
        const calculation = calculateDailyCalories({
          birthDate: new Date(
            `${health.date_of_birth}T12:00:00`,
          ),
          sex: health.sex_for_calculation,
          heightCm: Number(health.height_cm),
          weightKg: Number(health.weight_kg),
          activity: health.activity_level,
        });

        if (active) {
          setData({
            fullName:
              profileResult.data.full_name || "Pengguna",
            bmr: calculation.bmr,
            calories: calculation.dailyCalories,
            goal:
              goalLabels[health.nutrition_goal] ||
              "Menjaga pola makan sehat",
          });
        }
      } catch (error) {
        if (active) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Gagal mengambil data Dashboard.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [reloadKey]);

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <SafeAreaView
        style={[
          ds.screen,
          {
            alignItems: "center",
            justifyContent: "center",
          },
        ]}
      >
        <ActivityIndicator
          size="large"
          color={dc.green}
        />

        <Text
          style={{
            marginTop: 12,
            color: dc.muted,
          }}
        >
          Menyiapkan Dashboard...
        </Text>
      </SafeAreaView>
    );
  }

  // ========================================
  // ERROR
  // ========================================

  if (!data) {
    return (
      <SafeAreaView
        style={[
          ds.screen,
          {
            justifyContent: "center",
            padding: 30,
            gap: 15,
          },
        ]}
      >
        <Text style={ds.sectionTitle}>
          Dashboard belum bisa dimuat
        </Text>

        <Text style={ds.sectionSubtitle}>
          {errorMessage ||
            "Data pengguna tidak tersedia."}
        </Text>

        <Pressable
          style={ds.smallGreenButton}
          onPress={() =>
            setReloadKey((key) => key + 1)
          }
        >
          <Text style={ds.smallGreenText}>
            Coba Lagi
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const firstName =
    data.fullName.trim().split(/\s+/)[0] ||
    "Pengguna";

  return (
    <SafeAreaView
      style={ds.screen}
      edges={["top", "bottom"]}
    >
      <ScrollView
        style={ds.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={ds.content}
      >
        {/* ================================= */}
        {/* HEADER - SAPAAN DI DALAM HEADER */}
        {/* ================================= */}

        <View style={ds.header}>
          <LinearGradient
            colors={["#C4F8E4", "#DDF2FC"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              ds.avatar,
              {
                borderColor: "#FFFFFF",
                borderWidth: 2,
              },
            ]}
          >
            <Text style={ds.avatarText}>
              {firstName.charAt(0).toUpperCase()}
            </Text>
          </LinearGradient>

          <View style={{ flex: 1 }}>
            <Text style={ds.smallBrand}>
              NutriCare AI
            </Text>

            <Text
              style={[
                ds.brandPage,
                {
                  color: theme.text,
                  fontSize: 14,
                  lineHeight: 23,
                  marginTop: 2,
                },
              ]}
              numberOfLines={2}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {getGreeting()}, {firstName} 👋
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#E9F9F1",
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 20,
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              marginRight: 5,
            }}
          >
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: theme.primary,
              }}
            />

            <Text
              style={{
                color: theme.darkGreen,
                fontSize: 10,
                fontWeight: "700",
              }}
            >
              Sehat
            </Text>
          </View>

          
          <Pressable
            style={ds.notification}
            onPress={() => router.push("/notifications")}
          >
            <Ionicons
              name="notifications-outline"
              size={22}
              color={theme.darkGreen}
            />
          </Pressable>

        </View>

        {/* ================================= */}
        {/* KARTU KALORI - EMERALD DEEP */}
        {/* ================================= */}

        <LinearGradient
          colors={[
            "#12AB87",
            "#087C72",
            "#164B55",
          ]}
          locations={[0, 0.5, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={ds.calorieCard}
        >
          {/* AKSEN DEKORATIF */}
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              right: -68,
              top: -85,
              width: 205,
              height: 205,
              borderRadius: 105,
              backgroundColor:
                "rgba(255,255,255,0.07)",
            }}
          />

          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              right: -90,
              bottom: 55,
              width: 190,
              height: 190,
              borderRadius: 100,
              borderWidth: 24,
              borderColor:
                "rgba(255,255,255,0.035)",
            }}
          />

          <View style={ds.calorieTop}>
            <View style={{ flex: 1 }}>
              <Text style={ds.overline}>
                ANALISIS PERSONAL
              </Text>

              <Text style={ds.calorieHeading}>
                Kebutuhan Kalori Harian
              </Text>
            </View>

            <View style={ds.estimateTag}>
              <Ionicons
                name="sparkles-outline"
                size={13}
                color="#FFFFFF"
              />

              <Text style={ds.estimateText}>
                Estimasi
              </Text>
            </View>
          </View>

          <View style={ds.calorieMain}>
            <View style={{ flex: 1 }}>
              <Text
                style={ds.calorieNumber}
                adjustsFontSizeToFit
                numberOfLines={1}
                minimumFontScale={0.7}
              >
                {formatNumber(data.calories)}
                <Text style={ds.calorieUnit}>
                  {" "}kkal
                </Text>
              </Text>

              <Text style={ds.calorieDescription}>
                Estimasi kebutuhan energimu
                berdasarkan metabolisme dan
                aktivitas.
              </Text>
            </View>

            <NutritionRing />
          </View>

          <View style={ds.cardDivider} />

          <View style={ds.macroRow}>
            <MacroBox
              label="Karbohidrat"
              percent="55%"
              color="#69F3BF"
            />

            <MacroBox
              label="Protein"
              percent="20%"
              color="#FFD68C"
            />

            <MacroBox
              label="Lemak"
              percent="25%"
              color="#EBC6FF"
            />
          </View>

          <View style={ds.detailRow}>
            <Text style={ds.detailHint}>
              Contoh pembagian makronutrien
            </Text>

            <Pressable
              style={ds.detailButton}
              onPress={() =>
                router.push("/calorie-result")
              }
            >
              <Text style={ds.detailButtonText}>
                Lihat Detail
              </Text>

              <Ionicons
                name="arrow-forward"
                color={dc.green}
                size={16}
              />
            </Pressable>
          </View>
        </LinearGradient>

        {/* ================================= */}
        {/* KARTU NUTRI AI - LAVENDER */}
        {/* ================================= */}

        <LinearGradient
          colors={[
            "#E7DCFF",
            "#F4EDFF",
            "#DCF8ED",
          ]}
          locations={[0, 0.5, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            ds.aiCard,
            {
              borderColor: "#DCD0F5",
              borderWidth: 1.2,
            },
          ]}
        >
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              right: -45,
              top: -65,
              width: 185,
              height: 185,
              borderRadius: 100,
              backgroundColor:
                "rgba(153,123,231,0.12)",
            }}
          />

          <View style={ds.aiContent}>
            <View
              style={[
                ds.aiPill,
                {
                  backgroundColor: "#FFFFFFCC",
                  borderColor: "#CFBDF2",
                },
              ]}
            >
              <Text
                style={[
                  ds.aiPillText,
                  { color: theme.purple },
                ]}
              >
                ✦ AI NUTRITION COMPANION
              </Text>
            </View>

            <Text style={ds.aiTitle}>
              Kenalan dengan{"\n"}
              <Text
                style={{
                  color: theme.purple,
                }}
              >
                Nutri AI
              </Text>
            </Text>

            <Text style={ds.aiSubtitle}>
              Teman edukasi nutrisi dan kalori
              harianmu
            </Text>

            <Pressable
              onPress={() =>
                router.push("/ai-chat")
              }
              style={[
                ds.aiButton,
                {
                  backgroundColor:
                    theme.purple,
                },
              ]}
            >
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={15}
                color="#FFFFFF"
              />

              <Text style={ds.aiButtonText}>
                Mulai Chat
              </Text>

              <Ionicons
                name="chevron-forward"
                size={15}
                color="#FFFFFF"
              />
            </Pressable>
          </View>

          <View
            style={{
              width: 125,
              height: 145,
              borderRadius: 24,
              backgroundColor: "rgba(255,255,255,0.30)",
              overflow: "hidden",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              source={require("../../assets/images/icon1.png")}
              style={ds.aiImage}
              resizeMode="contain"
            />
          </View>
        </LinearGradient>

        {/* ================================= */}
        {/* MENU PRAKTIS */}
        {/* ================================= */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 9,
          }}
        >
          <View
            style={{
              width: 5,
              height: 24,
              borderRadius: 5,
              backgroundColor: theme.primary,
            }}
          />

          <Text style={ds.sectionTitle}>
            Menu Praktis
          </Text>
        </View>

        <View style={ds.menuRow}>
          <MenuCard
            title={"Kalkulator\nGizi"}
            icon="calculator-outline"
            background="#DDF8EC"
            border="#A9E9CC"
            iconColor="#078765"
            onPress={() =>
              router.push("/calorie-result")
            }
          />

          <MenuCard
            title="Cari Ahli Gizi"
            icon="medkit-outline"
            background="#FFF0DC"
            border="#F5D6A3"
            iconColor="#CB7A19"
            onPress={() =>
              router.push("/experts")
            }
          />

          <MenuCard
            title="Jadwal Saya"
            icon="calendar-outline"
            background="#EEE5FF"
            border="#D7C0FA"
            iconColor="#8054C9"
            onPress={() =>
              router.push("/my-schedule")
            }
          />
        </View>

        {/* ================================= */}
        {/* AHLI GIZI PILIHAN */}
        {/* ================================= */}

        <View style={ds.titleRow}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 9,
            }}
          >
            <View
              style={{
                width: 5,
                height: 24,
                borderRadius: 5,
                backgroundColor: theme.lavender,
              }}
            />

            <Text style={ds.sectionTitle}>
              Ahli Gizi Pilihan
            </Text>
          </View>

          <Pressable
            onPress={() =>
              router.push("/experts")
            }
          >
            <Text style={ds.seeAll}>
              Lihat Semua
            </Text>
          </Pressable>
        </View>

        <Text style={ds.sectionSubtitle}>
          Konsultasi dengan ahli gizi terdaftar
        </Text>

        <Pressable
          onPress={() =>
            router.push("/experts")
          }
          style={[
            ds.expertCard,
            {
              borderLeftWidth: 4,
              borderLeftColor:
                theme.lavender,
            },
          ]}
        >
          <LinearGradient
            colors={[
              "#E9DFFF",
              "#E0F8EE",
            ]}
            style={ds.expertIcon}
          >
            <Ionicons
              name="people-outline"
              size={27}
              color={theme.purple}
            />
          </LinearGradient>

          <View style={{ flex: 1 }}>
            <Text style={ds.expertTitle}>
              Temukan Ahli Gizi
            </Text>

            <Text style={ds.expertSubtitle}>
              Pilih ahli gizi berdasarkan
              kebutuhan dan jadwal konsultasimu.
            </Text>
          </View>

          <View
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              backgroundColor: "#F0E9FF",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons
              name="chevron-forward"
              size={19}
              color={theme.purple}
            />
          </View>
        </Pressable>

        {/* ================================= */}
        {/* JADWAL KONSULTASI */}
        {/* ================================= */}

        <View style={ds.scheduleHeading}>
          <View
            style={{
              width: 34,
              height: 34,
              borderRadius: 12,
              backgroundColor: "#E0F7ED",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons
              name="calendar-outline"
              size={20}
              color={dc.green}
            />
          </View>

          <Text style={ds.sectionTitle}>
            Jadwal Konsultasi
          </Text>
        </View>

        <View
          style={[
            ds.emptySchedule,
            {
              borderColor: "#B9DFD1",
              backgroundColor: "#FFFFFF",
            },
          ]}
        >
          <LinearGradient
            colors={[
              "#E0F9EE",
              "#EEE8FF",
            ]}
            style={ds.emptyIcon}
          >
            <Ionicons
              name="calendar-clear-outline"
              size={27}
              color={dc.green}
            />
          </LinearGradient>

          <Text style={ds.emptyTitle}>
            Belum ada jadwal konsultasi aktif
          </Text>

          <Text style={ds.emptyText}>
            Pilih ahli gizi dan jadwalkan
            sesi konsultasi pertamamu.
          </Text>

          <Pressable
            style={ds.smallGreenButton}
            onPress={() =>
              router.push("/experts")
            }
          >
            <Ionicons
              name="add-circle-outline"
              size={19}
              color="#FFFFFF"
            />

            <Text style={ds.smallGreenText}>
              Buat Jadwal
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* ================================= */}
      {/* NAVIGASI BAWAH */}
      {/* ================================= */}

      <BottomNavigation />
    </SafeAreaView>
  );
}
