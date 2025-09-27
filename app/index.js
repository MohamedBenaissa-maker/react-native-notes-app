import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NotesContext } from "../context/NotesContext";

const colors = ["#FFEBEE", "#FFF8E1", "#E8F5E9", "#E3F2FD", "#F3E5F5"];

export default function HomeScreen() {
  const { notes, addNote, deleteNote } = useContext(NotesContext);
  const [search, setSearch] = useState("");
  const scheme = useColorScheme();
  const router = useRouter();

  const styles = getStyles(scheme);

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddNote = () => {
    const newTitle = "Untitled Note";
    addNote(newTitle, "");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>📒 My Notes</Text>

      {/* Search bar */}
      <TextInput
        style={styles.search}
        placeholder="🔍 Search notes..."
        placeholderTextColor={scheme === "dark" ? "#aaa" : "#555"}
        value={search}
        onChangeText={setSearch}
      />

      {/* Notes Grid */}
      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.noteCard,
              { backgroundColor: colors[parseInt(item.id) % colors.length] },
            ]}
            onPress={() =>
              router.push({ pathname: "/note", params: { id: item.id } })
            }
          >
            <Text numberOfLines={2} style={styles.noteTitle}>
              {item.title}
            </Text>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteNote(item.id)}
            >
              <Ionicons name="trash" size={18} color="#fff" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.fab} onPress={handleAddNote}>
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const getStyles = (scheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: scheme === "dark" ? "#121212" : "#f5f5f5",
      padding: 15,
    },
    header: {
      fontSize: 28,
      fontWeight: "bold",
      marginBottom: 15,
      textAlign: "center",
      color: scheme === "dark" ? "#fff" : "#000",
    },
    search: {
      backgroundColor: scheme === "dark" ? "#1e1e1e" : "white",
      padding: 12,
      borderRadius: 12,
      marginBottom: 15,
      color: scheme === "dark" ? "#fff" : "#000",
      fontSize: 16,
    },
    noteCard: {
      flex: 1,
      minHeight: 120,
      margin: 5,
      borderRadius: 15,
      padding: 15,
      justifyContent: "space-between",
      shadowColor: "#000",
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 4,
    },
    noteTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: "#333",
    },
    deleteBtn: {
      position: "absolute",
      bottom: 10,
      right: 10,
      backgroundColor: "rgba(0,0,0,0.5)",
      padding: 6,
      borderRadius: 20,
    },
    fab: {
      position: "absolute",
      right: 20,
      bottom: 30,
      backgroundColor: "#4CAF50",
      width: 60,
      height: 60,
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
      shadowColor: "#000",
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 5,
    },
  });
