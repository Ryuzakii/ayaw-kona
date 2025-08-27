import React, { createContext, useState } from "react";
import { StyleSheet, Switch, Text, TextInput, View } from "react-native";

const ThemeContext = createContext({
  darkMode: false,
  toggleDarkMode: () => {},
});

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = {
    darkMode,
    toggleDarkMode: () => setDarkMode((prev) => !prev),
  };

  const themedStyles = getStyles(darkMode);

  return (
    <ThemeContext.Provider value={theme}>
      <View style={themedStyles.container}>
        <Text style={themedStyles.text}>Translate</Text>
        <TextInput
          placeholder="Enter text here..."
          style={themedStyles.textInput}
          placeholderTextColor={darkMode ? "#aaa" : "lightgray"}
        />
        <View style={{ flexDirection: "row", alignItems: "center", margin: 10 }}>
          <Text style={themedStyles.text}>Dark Mode</Text>
          <Switch value={darkMode} onValueChange={theme.toggleDarkMode} />
        </View>
        {[...Array(4)].map((_, i) => (
          <View style={themedStyles.underline} key={i}>
            <Text style={themedStyles.underlineText}>SETTINGS</Text>
          </View>
        ))}
      </View>
    </ThemeContext.Provider>
  );
}

const getStyles = (darkMode: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: darkMode ? "#222" : "#fff",
    },
    underline: {
      borderBottomColor: darkMode ? "#fff" : "black",
      borderBottomWidth: 1,
      width: "30%",
      marginVertical: 10,
    },
    underlineText: {
      textDecorationLine: "underline",
      fontFamily: "serif",
      color: darkMode ? "#fff" : "#000",
    },
    text: {
      fontFamily: "serif",
      fontWeight: "bold",
      fontSize: 20,
      margin: 10,
      color: darkMode ? "#fff" : "#000",
    },
    textInput: {
      fontFamily: "serif",
      fontSize: 20,
      textAlignVertical: "top",
      fontStyle: "italic",
      color: darkMode ? "#fff" : "lightgray",
      backgroundColor: darkMode ? "#333" : "#fff",
      padding: 10,
      borderRadius: 5,
      borderColor: darkMode ? "#fff" : "#ccc",
      borderWidth: 1,
    },
  });