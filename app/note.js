import { useLocalSearchParams, useRouter } from "expo-router";
import { useContext, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NotesContext } from "../context/NotesContext";

export default function NoteScreen() {
  const { id } = useLocalSearchParams();
  const { notes, updateNote } = useContext(NotesContext);
  const note = notes.find((n) => n.id === id);
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const scheme = useColorScheme();
  const styles = getStyles(scheme);
  const router = useRouter();

  const handleSave = () => {
    updateNote(id, title, content);
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.title}
        value={title}
        onChangeText={setTitle}
        placeholder="Note Title"
      />
      <TextInput
        style={styles.content}
        value={content}
        onChangeText={setContent}
        placeholder="Write your note..."
        multiline
      />
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const getStyles = (scheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: scheme === "dark" ? "#121212" : "#f9f9f9",
      padding: 20,
    },
    title: {
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 15,
      color: scheme === "dark" ? "#fff" : "#000",
    },
    content: {
      flex: 1,
      fontSize: 16,
      color: scheme === "dark" ? "#fff" : "#000",
      textAlignVertical: "top",
    },
    saveButton: {
      backgroundColor: "#4CAF50",
      padding: 15,
      borderRadius: 12,
      alignItems: "center",
      marginTop: 10,
    },
    saveText: {
      color: "white",
      fontSize: 16,
      fontWeight: "bold",
    },
  });
