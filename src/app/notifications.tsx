
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

// ========================================
// PENGATURAN NOTIFIKASI LOKAL
// ========================================

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

type NotificationItem = {
  id: string;
  title: string;
  body: string;
  date: Date;
};

// ========================================
// HALAMAN NOTIFIKASI
// ========================================

export default function NotificationsScreen() {
  const [notifications, setNotifications] =
    useState<NotificationItem[]>([]);

  const [loading, setLoading] = useState(false);
  const [permissionGranted, setPermissionGranted] =
    useState(false);

  // ========================================
  // MEMERIKSA IZIN NOTIFIKASI
  // ========================================

  useEffect(() => {
    let mounted = true;

    async function checkPermission() {
      try {
        const permission =
          await Notifications.getPermissionsAsync();

        if (mounted) {
          setPermissionGranted(permission.granted);
        }
      } catch (error) {
        console.log(
          "Gagal memeriksa izin notifikasi:",
          error
        );
      }
    }

    checkPermission();

    return () => {
      mounted = false;
    };
  }, []);

  // ========================================
  // MENDENGARKAN NOTIFIKASI MASUK
  // ========================================

  useEffect(() => {
    const subscription =
      Notifications.addNotificationReceivedListener(
        (notification) => {
          const item: NotificationItem = {
            id: notification.request.identifier,
            title:
              notification.request.content.title ||
              "NutriCare AI",
            body:
              notification.request.content.body || "",
            date: new Date(notification.date),
          };

          setNotifications((previous) => [
            item,
            ...previous.filter(
              (old) => old.id !== item.id
            ),
          ]);
        }
      );

    return () => {
      subscription.remove();
    };
  }, []);

  // ========================================
  // MEMINTA IZIN NOTIFIKASI
  // ========================================

  async function requestNotificationPermission() {
    try {
      const existingPermission =
        await Notifications.getPermissionsAsync();

      if (existingPermission.granted) {
        setPermissionGranted(true);
        return true;
      }

      const permission =
        await Notifications.requestPermissionsAsync();

      setPermissionGranted(permission.granted);

      if (!permission.granted) {
        Alert.alert(
          "Izin Notifikasi",
          "Aktifkan izin notifikasi untuk Expo Go melalui pengaturan HP agar pengingat dapat ditampilkan."
        );

        return false;
      }

      return true;
    } catch (error) {
      console.error(
        "Gagal meminta izin notifikasi:",
        error
      );

      Alert.alert(
        "Kesalahan",
        "Gagal memeriksa izin notifikasi. Silakan coba kembali."
      );

      return false;
    }
  }

  // ========================================
  // TES NOTIFIKASI LOKAL
  // ========================================

  async function testNotification() {
    if (loading) return;

    try {
      setLoading(true);

      const allowed =
        await requestNotificationPermission();

      if (!allowed) return;

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "NutriCare AI 🔔",
          body:
            "Halo! Ini adalah notifikasi percobaan dari NutriCare AI. Pengingat lokal berhasil dijadwalkan.",
          sound: "default",
          data: {
            type: "test",
          },
        },
        trigger: {
          type:
            Notifications.SchedulableTriggerInputTypes
              .TIME_INTERVAL,
          seconds: 5,
        },
      });

      Alert.alert(
        "Notifikasi Dijadwalkan",
        "Notifikasi percobaan dijadwalkan sekitar 5 detik lagi. Periksa panel notifikasi HP kamu."
      );
    } catch (error) {
      console.error(
        "Gagal mengirim notifikasi:",
        error
      );

      Alert.alert(
        "Notifikasi Gagal",
        "Notifikasi belum dapat dijadwalkan. Periksa error terbaru pada terminal Expo."
      );
    } finally {
      setLoading(false);
    }
  }

  // ========================================
  // FORMAT WAKTU
  // ========================================

  function formatTime(date: Date) {
    return date.toLocaleString("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // ========================================
  // TAMPILAN HALAMAN
  // ========================================

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color="#202638"
          />
        </Pressable>

        <View style={{ flex: 1 }}>
          <Text style={styles.headerLabel}>
            NutriCare AI
          </Text>

          <Text style={styles.title}>
            Notifikasi
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons
            name="notifications-outline"
            size={23}
            color="#078765"
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* KARTU INFORMASI */}

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons
              name="notifications-outline"
              size={25}
              color="#7856C7"
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.infoTitle}>
              Pengingat NutriCare
            </Text>

            <Text style={styles.infoDescription}>
              Dapatkan informasi dan pengingat penting
              terkait aktivitas konsultasimu.
            </Text>
          </View>
        </View>

        {/* STATUS IZIN */}

        <View style={styles.permissionCard}>
          <Ionicons
            name={
              permissionGranted
                ? "checkmark-circle"
                : "alert-circle-outline"
            }
            size={19}
            color={
              permissionGranted
                ? "#078765"
                : "#C47B19"
            }
          />

          <Text style={styles.permissionText}>
            {permissionGranted
              ? "Izin notifikasi sudah aktif"
              : "Izin notifikasi belum aktif"}
          </Text>
        </View>

        {/* JUDUL DAFTAR */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Notifikasi Terbaru
          </Text>

          <Text style={styles.sectionCount}>
            {notifications.length} diterima
          </Text>
        </View>

        {/* KONDISI KOSONG */}

        {notifications.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="notifications-off-outline"
                size={32}
                color="#078765"
              />
            </View>

            <Text style={styles.emptyTitle}>
              Belum ada notifikasi
            </Text>

            <Text style={styles.emptyDescription}>
              Notifikasi yang diterima saat halaman
              ini terbuka akan ditampilkan di sini.
            </Text>
          </View>
        ) : (
          notifications.map((item) => (
            <View
              key={item.id}
              style={styles.notificationCard}
            >
              <View style={styles.notificationIcon}>
                <Ionicons
                  name="notifications"
                  size={22}
                  color="#078765"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.notificationTitle}>
                  {item.title}
                </Text>

                <Text style={styles.notificationBody}>
                  {item.body}
                </Text>

                <Text style={styles.notificationTime}>
                  {formatTime(item.date)}
                </Text>
              </View>
            </View>
          ))
        )}

        {/* KARTU PENGUJIAN */}

        <View style={styles.testCard}>
          <View style={styles.testHeading}>
            <Ionicons
              name="flask-outline"
              size={21}
              color="#7856C7"
            />

            <Text style={styles.testTitle}>
              Uji Notifikasi
            </Text>
          </View>

          <Text style={styles.testDescription}>
            Tekan tombol berikut untuk mencoba
            notifikasi lokal. Pengingat akan
            dijadwalkan sekitar 5 detik setelah
            tombol ditekan.
          </Text>

          <Pressable
            style={[
              styles.testButton,
              loading && { opacity: 0.6 },
            ]}
            disabled={loading}
            onPress={testNotification}
          >
            {loading ? (
              <ActivityIndicator
                color="#FFFFFF"
                size="small"
              />
            ) : (
              <>
                <Ionicons
                  name="notifications-outline"
                  size={19}
                  color="#FFFFFF"
                />

                <Text style={styles.testButtonText}>
                  Tes Notifikasi
                </Text>
              </>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ========================================
// STYLING
// ========================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FE",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 21,
    paddingVertical: 18,
    gap: 13,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EAEDF3",
  },

  headerLabel: {
    fontSize: 11,
    color: "#7C8291",
  },

  title: {
    fontSize: 21,
    fontWeight: "800",
    color: "#202638",
    marginTop: 2,
  },

  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 16,
    backgroundColor: "#E3F8EF",
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    paddingHorizontal: 21,
    paddingBottom: 35,
  },

  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEE8FF",
    borderRadius: 23,
    padding: 18,
    gap: 13,
    borderWidth: 1,
    borderColor: "#E1D5FC",
    marginBottom: 16,
  },

  infoIcon: {
    width: 47,
    height: 47,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#392C58",
  },

  infoDescription: {
    fontSize: 12,
    color: "#73678C",
    marginTop: 5,
    lineHeight: 18,
  },

  permissionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 13,
    gap: 9,
    marginBottom: 27,
    borderWidth: 1,
    borderColor: "#EEF0F4",
  },

  permissionText: {
    fontSize: 12,
    color: "#596575",
    fontWeight: "600",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#202638",
  },

  sectionCount: {
    fontSize: 11,
    color: "#8A93A1",
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#CBEBDC",
    minHeight: 210,
    alignItems: "center",
    justifyContent: "center",
    padding: 22,
    marginBottom: 25,
  },

  emptyIcon: {
    width: 68,
    height: 68,
    borderRadius: 23,
    backgroundColor: "#E9F9F1",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#202638",
    marginBottom: 7,
  },

  emptyDescription: {
    fontSize: 12,
    color: "#828A98",
    lineHeight: 19,
    textAlign: "center",
  },

  notificationCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 16,
    marginBottom: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: "#E5F0EB",
  },

  notificationIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#E2F8ED",
    justifyContent: "center",
    alignItems: "center",
  },

  notificationTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#202638",
  },

  notificationBody: {
    fontSize: 12,
    lineHeight: 19,
    color: "#687485",
    marginTop: 5,
  },

  notificationTime: {
    fontSize: 10,
    color: "#98A0AA",
    marginTop: 9,
  },

  testCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    padding: 19,
    borderWidth: 1,
    borderColor: "#E6DEF9",
  },

  testHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 10,
  },

  testTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#202638",
  },

  testDescription: {
    fontSize: 12,
    color: "#72798B",
    lineHeight: 19,
    marginBottom: 17,
  },

  testButton: {
    backgroundColor: "#7856C7",
    borderRadius: 17,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },

  testButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
});
