import { useState, useCallback } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";
import { getSpecimens, Specimen } from "../../lib/storage";

export default function SpecimenList() {
  const [specimens, setSpecimens] = useState<Specimen[]>([]);

  useFocusEffect(
    useCallback(() => {
      getSpecimens().then(setSpecimens);
    }, [])
  );

  function renderItem({ item }: { item: Specimen }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/(collection)/specimen/" + item.id)}
      >
        <View style={styles.photo} />
        <View style={styles.info}>
          <Text style={styles.name}>
            {item.nickname || item.genus + " " + item.species}
          </Text>
          <Text style={styles.species}>
            {item.genus} {item.species}
          </Text>
          {item.commonName && (
            <Text style={styles.common}>{item.commonName}</Text>
          )}
        </View>
        <View style={styles.meta}>
          <Text style={styles.sex}>{item.sex}</Text>
          {item.legspan && <Text style={styles.legspan}>{item.legspan}"</Text>}
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backBtn}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>All specimens ({specimens.length})</Text>
        <TouchableOpacity onPress={() => router.push("/(collection)/add")}>
          <Text style={styles.addBtn}>+</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={specimens}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No specimens yet</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2a2a2a",
  },
  backBtn: { fontSize: 15, color: "#4a9eff" },
  title: { fontSize: 17, fontWeight: "500", color: "#ffffff" },
  addBtn: { fontSize: 22, color: "#4a9eff" },
  listContent: { padding: 16, gap: 8 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
  },
  photo: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: "#2a2a2a",
  },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: "500", color: "#ffffff" },
  species: {
    fontSize: 12,
    color: "#888888",
    fontStyle: "italic",
    marginTop: 1,
  },
  common: { fontSize: 11, color: "#666666", marginTop: 1 },
  meta: { alignItems: "flex-end" },
  sex: { fontSize: 11, color: "#888888" },
  legspan: { fontSize: 11, color: "#666666", marginTop: 2 },
  emptyCard: {
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  emptyText: { fontSize: 13, color: "#666666" },
});
