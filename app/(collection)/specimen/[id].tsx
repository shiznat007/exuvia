import { useState, useCallback } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams, useFocusEffect } from "expo-router";
import { getSpecimens, deleteSpecimen, Specimen } from "../../../lib/storage";

const screenHeight = Dimensions.get("window").height;

export default function SpecimenDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [specimen, setSpecimen] = useState<Specimen | null>(null);

  useFocusEffect(
    useCallback(() => {
      getSpecimens().then((all) => {
        const found = all.find((s) => s.id === id);
        setSpecimen(found || null);
      });
    }, [id])
  );

  function handleDelete() {
    Alert.alert(
      "Remove specimen",
      "Are you sure you want to remove this specimen from your collection?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            if (id) {
              await deleteSpecimen(id);
              router.back();
            }
          },
        },
      ]
    );
  }

  if (!specimen) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backBtn}>Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const addedDate = new Date(specimen.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const sexShort = specimen.sex
    .replace("Suspected female", "Sus. female")
    .replace("Suspected male", "Sus. male")
    .replace("Confirmed female", "Female")
    .replace("Confirmed male", "Male");

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} bounces={false}>
        <View style={styles.heroSection}>
          <View style={styles.heroPhoto}>
            <Text style={styles.heroPhotoText}>No photo yet</Text>
          </View>

          <View style={styles.heroOverlay}>
            <TouchableOpacity style={styles.backCircle} onPress={() => router.back()}>
              <Text style={styles.backArrow}>Back</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.heroInfo}>
            {specimen.nickname && (
              <Text style={styles.heroNickname}>{specimen.nickname}</Text>
            )}
            <Text style={styles.heroScientific}>
              {specimen.genus} {specimen.species}
            </Text>
            <Text style={styles.heroSex}>{sexShort}</Text>
          </View>
        </View>

        <View style={styles.quickStats}>
          <View style={styles.quickStatCard}>
            <Text style={styles.quickStatValue}>--</Text>
            <Text style={styles.quickStatLabel}>Last fed</Text>
          </View>
          <View style={styles.quickStatCard}>
            <Text style={styles.quickStatValue}>--</Text>
            <Text style={styles.quickStatLabel}>Last molt</Text>
          </View>
          <View style={styles.quickStatCard}>
            <Text style={styles.quickStatValue}>
              {specimen.legspan ? specimen.legspan + '"' : "--"}
            </Text>
            <Text style={styles.quickStatLabel}>Leg span</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.actionsCard}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>+</Text>
              <Text style={styles.actionText}>Log feeding</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>+</Text>
              <Text style={styles.actionText}>Log molt</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>+</Text>
              <Text style={styles.actionText}>Add photo</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.sectionTitle}>Details</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Species</Text>
              <Text style={styles.detailValueItalic}>
                {specimen.genus} {specimen.species}
              </Text>
            </View>
            <View style={styles.divider} />
            {specimen.commonName && (
              <>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Common name</Text>
                  <Text style={styles.detailValue}>{specimen.commonName}</Text>
                </View>
                <View style={styles.divider} />
              </>
            )}
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Sex</Text>
              <Text style={styles.detailValue}>{specimen.sex}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Type</Text>
              <Text style={styles.detailValue}>{specimen.type}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Leg span</Text>
              <Text style={styles.detailValue}>
                {specimen.legspan ? specimen.legspan + '"' : "Not recorded"}
              </Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Added</Text>
              <Text style={styles.detailValue}>{addedDate}</Text>
            </View>
          </View>

          <View style={styles.historyCard}>
            <Text style={styles.sectionTitle}>Feeding history</Text>
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No feedings logged yet</Text>
            </View>
          </View>

          <View style={styles.historyCard}>
            <Text style={styles.sectionTitle}>Molt history</Text>
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No molts logged yet</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Text style={styles.deleteText}>Remove from collection</Text>
          </TouchableOpacity>

          <View style={{ height: 60 }} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  scroll: { flex: 1 },
  topBar: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: { fontSize: 15, color: "#4a9eff" },
  heroSection: {
    height: screenHeight * 0.33,
    position: "relative",
  },
  heroPhoto: {
    flex: 1,
    backgroundColor: "#1e1e1e",
    alignItems: "center",
    justifyContent: "center",
  },
  heroPhotoText: { fontSize: 14, color: "#444444" },
  heroOverlay: {
    position: "absolute",
    top: 50,
    left: 16,
    right: 16,
    flexDirection: "row",
  },
  backCircle: {
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  backArrow: { fontSize: 14, color: "#ffffff", fontWeight: "500" },
  heroInfo: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
  },
  heroNickname: {
    fontSize: 26,
    fontWeight: "500",
    color: "#ffffff",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  heroScientific: {
    fontSize: 15,
    color: "#dddddd",
    fontStyle: "italic",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    marginTop: 2,
  },
  heroSex: {
    fontSize: 13,
    color: "#bbbbbb",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    marginTop: 2,
  },
  quickStats: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
    marginTop: 16,
    marginBottom: 16,
  },
  quickStatCard: {
    flex: 1,
    backgroundColor: "#1e1e1e",
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
  },
  quickStatValue: {
    fontSize: 18,
    fontWeight: "500",
    color: "#ffffff",
  },
  quickStatLabel: {
    fontSize: 11,
    color: "#888888",
    marginTop: 2,
  },
  content: {
    paddingHorizontal: 16,
  },
  actionsCard: {
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  actionIcon: { fontSize: 18, color: "#4a9eff" },
  actionText: { fontSize: 15, color: "#4a9eff" },
  divider: { height: 0.5, backgroundColor: "#2a2a2a", marginHorizontal: 16 },
  detailsCard: {
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    paddingTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#ffffff",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  detailLabel: { fontSize: 14, color: "#888888" },
  detailValue: { fontSize: 14, color: "#ffffff" },
  detailValueItalic: { fontSize: 14, color: "#ffffff", fontStyle: "italic" },
  historyCard: {
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    paddingBottom: 4,
  },
  emptyState: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    alignItems: "center",
  },
  emptyText: { fontSize: 13, color: "#666666" },
  deleteButton: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#4a2020",
    alignItems: "center",
    marginBottom: 16,
  },
  deleteText: { fontSize: 14, color: "#cc4444" },
});
