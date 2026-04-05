import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { searchSpecies, getFullName, Species } from "../../data/species";
import { saveSpecimen } from "../../lib/storage";

const sexOptions = [
  "Unknown",
  "Suspected female",
  "Suspected male",
  "Confirmed female",
  "Confirmed male",
];

export default function AddSpecimen() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Species | null>(null);
  const [nickname, setNickname] = useState("");
  const [sex, setSex] = useState("Unknown");
  const [legspan, setLegspan] = useState("");
  const [results, setResults] = useState<Species[]>([]);
  const [saving, setSaving] = useState(false);

  function handleSearch(text: string) {
    setQuery(text);
    setSelected(null);
    setResults(searchSpecies(text));
  }

  function handleSelect(species: Species) {
    setSelected(species);
    setQuery(getFullName(species));
    setResults([]);
  }

  async function handleSave() {
    if (!selected || saving) return;
    setSaving(true);
    try {
      await saveSpecimen({
        id: Date.now().toString(),
        genus: selected.genus,
        species: selected.species,
        commonName: selected.commonName,
        type: selected.type,
        nickname: nickname.trim() || undefined,
        sex,
        legspan: legspan.trim() || undefined,
        createdAt: new Date().toISOString(),
      });
      router.back();
    } catch {
      Alert.alert("Error", "Failed to save specimen. Please try again.");
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.cancelBtn}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle}>Add specimen</Text>
          <TouchableOpacity onPress={handleSave} disabled={!selected || saving}>
            <Text style={[styles.saveBtn, (!selected || saving) && styles.saveBtnDisabled]}>
              {saving ? "Saving..." : "Save"}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.form} keyboardShouldPersistTaps="handled">
          <Text style={styles.label}>Species</Text>
          <TextInput
            style={styles.input}
            placeholder="Start typing a species or common name..."
            placeholderTextColor="#555555"
            value={query}
            onChangeText={handleSearch}
            autoFocus
          />

          {results.length > 0 && (
            <View style={styles.dropdown}>
              {results.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.dropdownItem}
                  onPress={() => handleSelect(item)}
                >
                  <Text style={styles.dropdownGenus}>
                    {item.genus}{" "}
                    <Text style={styles.dropdownSpecies}>{item.species}</Text>
                  </Text>
                  {item.commonName && (
                    <Text style={styles.dropdownCommon}>{item.commonName}</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}

          {selected && (
            <View style={styles.selectedBadge}>
              <Text style={styles.selectedText}>{getFullName(selected)}</Text>
              {selected.commonName && (
                <Text style={styles.selectedCommon}>
                  {selected.commonName}
                </Text>
              )}
              <Text style={styles.selectedType}>{selected.type}</Text>
            </View>
          )}

          <Text style={[styles.label, { marginTop: 24 }]}>
            Nickname (optional)
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Give your spider a name..."
            placeholderTextColor="#555555"
            value={nickname}
            onChangeText={setNickname}
          />

          <Text style={[styles.label, { marginTop: 24 }]}>Sex</Text>
          <View style={styles.sexRow}>
            {sexOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.sexOption,
                  sex === option && styles.sexOptionSelected,
                ]}
                onPress={() => setSex(option)}
              >
                <Text
                  style={[
                    styles.sexOptionText,
                    sex === option && styles.sexOptionTextSelected,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.label, { marginTop: 24 }]}>
            Leg span (optional)
          </Text>
          <TextInput
            style={styles.input}
            placeholder='e.g. 3.5"'
            placeholderTextColor="#555555"
            keyboardType="decimal-pad"
            value={legspan}
            onChangeText={setLegspan}
          />

          <View style={{ height: 100 }} />
        </ScrollView>
      </KeyboardAvoidingView>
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
  cancelBtn: { fontSize: 15, color: "#888888" },
  screenTitle: { fontSize: 17, fontWeight: "500", color: "#ffffff" },
  saveBtn: { fontSize: 15, color: "#4a9eff", fontWeight: "500" },
  saveBtnDisabled: { color: "#333333" },
  form: { flex: 1, paddingHorizontal: 16, paddingTop: 20 },
  label: { fontSize: 13, color: "#888888", marginBottom: 8 },
  input: {
    backgroundColor: "#1e1e1e",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: "#ffffff",
    borderWidth: 0.5,
    borderColor: "#2a2a2a",
  },
  dropdown: {
    backgroundColor: "#1e1e1e",
    borderRadius: 8,
    marginTop: 4,
    borderWidth: 0.5,
    borderColor: "#2a2a2a",
    overflow: "hidden",
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2a2a2a",
  },
  dropdownGenus: { fontSize: 15, color: "#ffffff", fontStyle: "italic" },
  dropdownSpecies: { fontWeight: "500" },
  dropdownCommon: { fontSize: 12, color: "#888888", marginTop: 2 },
  selectedBadge: {
    backgroundColor: "#1a2a1a",
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    borderWidth: 0.5,
    borderColor: "#2a4a2a",
  },
  selectedText: {
    fontSize: 15,
    color: "#66cc66",
    fontStyle: "italic",
    fontWeight: "500",
  },
  selectedCommon: { fontSize: 12, color: "#88aa88", marginTop: 2 },
  selectedType: {
    fontSize: 11,
    color: "#66aa66",
    marginTop: 4,
    textTransform: "capitalize",
  },
  sexRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  sexOption: {
    backgroundColor: "#1e1e1e",
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 0.5,
    borderColor: "#2a2a2a",
  },
  sexOptionSelected: {
    backgroundColor: "#1a2a3a",
    borderColor: "#4a9eff",
  },
  sexOptionText: { fontSize: 11, color: "#cccccc" },
  sexOptionTextSelected: { color: "#4a9eff", fontWeight: "500" },
});
