
import { StyleSheet } from "react-native";

// WARNA UTAMA NUTRICARE AI
export const dc = {
  green: "#078765",
  greenDark: "#06654E",
  mint: "#73E8BF",
  text: "#202638",
  muted: "#72798B",
  white: "#FFFFFF",
  background: "#F8F9FE",
};

export const ds = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: dc.background,
  },

  scroll: {
    flex: 1,
  },

  content: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingBottom: 35,
  },

  // ========================================
  // HEADER
  // ========================================

  header: {
    paddingTop: 12,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#DDF8EE",
    borderWidth: 1.5,
    borderColor: "#B8EAD7",
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    fontSize: 18,
    color: dc.greenDark,
    fontWeight: "800",
  },

  smallBrand: {
    fontSize: 11,
    color: "#7C8291",
    fontWeight: "500",
  },

  brandPage: {
    fontSize: 19,
    fontWeight: "800",
    color: dc.greenDark,
  },

  notification: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#ECEEF5",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#29304D",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 9,
    elevation: 2,
  },

  // ========================================
  // SAPAAN PENGGUNA
  // ========================================

  greeting: {
    marginTop: 20,
    marginBottom: 24,
  },

  greetingTitle: {
    fontSize: 23,
    fontWeight: "800",
    color: dc.text,
    letterSpacing: -0.5,
  },

  greetingSubtitle: {
    fontSize: 13,
    color: dc.muted,
    marginTop: 5,
    lineHeight: 19,
  },

  // ========================================
  // KARTU KEBUTUHAN KALORI
  // ========================================

  calorieCard: {
    borderRadius: 28,
    padding: 23,
    overflow: "hidden",
    marginBottom: 23,
    elevation: 6,
    shadowColor: "#087D62",
    shadowOpacity: 0.16,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
  },

  calorieTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },

  overline: {
    color: "#B8FFE8",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },

  calorieHeading: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 6,
    lineHeight: 25,
  },

  estimateTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.16)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.30)",
  },

  estimateText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "700",
  },

  calorieMain: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 27,
    marginBottom: 23,
    gap: 8,
  },

  calorieNumber: {
    color: "#FFFFFF",
    fontSize: 33,
    fontWeight: "800",
    letterSpacing: -1,
  },

  calorieUnit: {
    fontSize: 16,
    fontWeight: "600",
    color: "#F0FFF9",
  },

  calorieDescription: {
    marginTop: 9,
    color: "#D5F9ED",
    lineHeight: 19,
    fontSize: 12,
    maxWidth: 185,
  },

  // GRAFIK LINGKARAN TETAP
  ringContainer: {
    width: 143,
    height: 143,
    justifyContent: "center",
    alignItems: "center",
  },

  ringCenter: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  ringText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  cardDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.23)",
    marginBottom: 11,
  },

  macroRow: {
    flexDirection: "row",
    gap: 8,
  },

  macroBox: {
    flex: 1,
    minHeight: 66,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.11)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.17)",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    padding: 5,
  },

  macroLabel: {
    color: "#F3FFFB",
    fontSize: 10,
  },

  macroPercent: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },

  macroDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 19,
    gap: 10,
  },

  detailHint: {
    color: "#C9F6E5",
    fontSize: 10,
    flex: 1,
  },

  detailButton: {
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    gap: 7,
    alignItems: "center",
    shadowColor: "#003D2E",
    shadowOpacity: 0.10,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 2,
  },

  detailButtonText: {
    color: dc.greenDark,
    fontSize: 12,
    fontWeight: "800",
  },

  // ========================================
  // KARTU NUTRI AI
  // ========================================

  
aiCard: {
  minHeight: 170,
  borderRadius: 24,
  borderWidth: 1,
  borderColor: "#EAE7F5",
  padding: 16,
  flexDirection: "row",
  alignItems: "center",
  overflow: "hidden",
  marginBottom: 23,
  shadowColor: "#7F77A6",
  shadowOpacity: 0.08,
  shadowOffset: { width: 0, height: 5 },
  shadowRadius: 12,
  elevation: 3,
},

aiContent: {
  flex: 1,
  gap: 6,
},

aiPill: {
  borderRadius: 16,
  backgroundColor: "rgba(255,255,255,0.85)",
  borderWidth: 1,
  borderColor: "#DDD5F2",
  paddingVertical: 4,
  paddingHorizontal: 8,
  alignSelf: "flex-start",
},

aiPillText: {
  color: "#7256A8",
  fontSize: 9,
  fontWeight: "800",
},

aiTitle: {
  fontSize: 18,
  lineHeight: 23,
  color: dc.text,
  fontWeight: "800",
},

aiSubtitle: {
  fontSize: 11,
  color: "#656B7D",
  lineHeight: 16,
},

aiButton: {
  marginTop: 4,
  backgroundColor: dc.greenDark,
  paddingHorizontal: 14,
  paddingVertical: 9,
  borderRadius: 20,
  alignSelf: "flex-start",
  flexDirection: "row",
  alignItems: "center",
  gap: 5,
},

aiButtonText: {
  color: "#FFFFFF",
  fontSize: 11,
  fontWeight: "700",
},

aiImage: {
  width: 125,
  height: 145,
  borderRadius: 24,
},


  // ========================================
  // MENU PRAKTIS
  // ========================================

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: dc.text,
    letterSpacing: -0.3,
  },

  menuRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
    marginBottom: 25,
  },

  menuItem: {
    flex: 1,
    minHeight: 126,
    borderRadius: 22,
    borderWidth: 1,
    paddingVertical: 15,
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
    gap: 11,
    shadowColor: "#596278",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 9,
    elevation: 2,
  },

  menuIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#8993A5",
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 1,
  },

  menuLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: dc.text,
    textAlign: "center",
    lineHeight: 17,
  },

  // ========================================
  // AHLI GIZI
  // ========================================

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  seeAll: {
    fontSize: 12,
    color: dc.greenDark,
    fontWeight: "800",
  },

  sectionSubtitle: {
    fontSize: 12,
    color: "#7C8291",
    marginTop: 4,
    marginBottom: 14,
  },

  expertCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#EDF0F5",
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 25,
    shadowColor: "#596278",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,
  },

  expertIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#E3F8EF",
    justifyContent: "center",
    alignItems: "center",
  },

  expertTitle: {
    color: dc.text,
    fontWeight: "700",
    fontSize: 14,
  },

  expertSubtitle: {
    marginTop: 5,
    color: "#77808C",
    fontSize: 11,
    lineHeight: 17,
  },

  // ========================================
  // JADWAL KONSULTASI
  // ========================================

  scheduleHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },

  emptySchedule: {
    minHeight: 236,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#B7E9D5",
    padding: 23,
    alignItems: "center",
    justifyContent: "center",
    gap: 11,
  },

  emptyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#E9F9F2",
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTitle: {
    color: dc.text,
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center",
  },

  emptyText: {
    color: "#7B8491",
    lineHeight: 19,
    textAlign: "center",
    fontSize: 12,
  },

  smallGreenButton: {
    backgroundColor: dc.greenDark,
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    shadowColor: dc.greenDark,
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 7,
    elevation: 2,
  },

  smallGreenText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },

  // ========================================
  // BOTTOM NAVIGATION
  // ========================================

  bottomNav: {
    height: 70,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#EAEDF3",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 9,
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 6,
  },

  navActive: {
    backgroundColor: "#DDF8ED",
    borderRadius: 28,
  },

  navText: {
    fontSize: 10,
    color: "#536075",
    fontWeight: "600",
  },
});
