import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

export default function Conversation() {
  const [holderText, setHolderText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [micUse, setMicUse] = useState(false);
  const [micClientPos, setmicClientPos] = useState(false);
  const [micSysPos, setmicSysPos] = useState(false);

  const [ClientOpen, setClientOpen] = useState(false);
  const [Clientvalue, setClientValue] = useState<string>("");
  const [Clientitems, setClientItems] = useState([
    { label: "ENGLISH", value: "eng_Latn" },
    { label: "FILIPINO", value: "tgl_Latn" },
    { label: "CEBUANO", value: "ceb_Latn" },
    { label: "ILOCANO", value: "ilo_Latn" },
    { label: "HILIGAYNON", value: "hil_Latn" },
    { label: "PANGASINAN", value: "pag_Latn" },
    { label: "WARAY", value: "war_Latn" },
  ]);

  const [SysOpen, setSysOpen] = useState(false);
  const [Sysvalue, setSysValue] = useState<string>("");
  const [Sysitems, setSysItems] = useState([
    { label: "ENGLISH", value: "eng_Latn" },
    { label: "FILIPINO", value: "tgl_Latn" },
    { label: "CEBUANO", value: "ceb_Latn" },
    { label: "ILOCANO", value: "ilo_Latn" },
    { label: "HILIGAYNON", value: "hil_Latn" },
    { label: "PANGASINAN", value: "pag_Latn" },
    { label: "WARAY", value: "war_Latn" },
  ]);

  useEffect(() => {
    if (Clientvalue) {
      setmicClientPos(true);
    }
    if (Sysvalue) {
      setmicSysPos(true);
    }
  }, [Clientvalue, Sysvalue]);

  const TranslateText = async () => {
    if (!Sysvalue || !Clientvalue || !holderText) {
      alert("Please fill up");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/translator", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: holderText,
          source: Clientvalue.trim(),
          target: Sysvalue.trim(),
        }),
      });
      const data = await res.json();

      if (data.translated) {
        setTranslatedText(data.translated);
      } else {
        console.error("Translation error");
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      alert("Network error.");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Text style={styles.text}>CONVERSATION</Text>
        <View style={styles.mainView}>
          <View style={[styles.subView, ClientOpen && styles.activeDropDown]}>
            <TextInput
              placeholder="Enter Text here..."
              value={holderText}
              onChangeText={setHolderText}
              multiline={true}
              style={styles.textInput}
            />
            <Pressable onPress={() => setMicUse(!micUse)}>
              <Ionicons
                name="mic-outline"
                style={{
                  fontSize: 30,
                  borderRadius: 50,
                  marginTop: 40,
                  marginEnd: micClientPos ? -28 : 10,
                  color: micUse ? "white" : "gray",
                  backgroundColor: micUse ? "orange" : "white",
                  padding: "2%",
                }}
              />
            </Pressable>
            <Text style={styles.textLang}>{Clientvalue}</Text>
          </View>

          <View style={[styles.subView, SysOpen && styles.activeDropDown]}>
            <Text
              style={[
                styles.textInput,
                !translatedText && styles.placeholderText,
              ]}
            >
              {translatedText
                ? translatedText
                : "Translation will appear here..."}
            </Text>
            <Pressable onPress={() => setMicUse(!micUse)}>
              <Ionicons
                name="mic-outline"
                style={{
                  fontSize: 30,
                  borderRadius: 50,
                  marginTop: 40,
                  marginEnd: micSysPos ? -28 : 10,
                  color: micUse ? "white" : "gray",
                  backgroundColor: micUse ? "orange" : "white",
                  padding: "2%",
                }}
              />
            </Pressable>
            <Text style={styles.textLang}>{Sysvalue}</Text>
          </View>

          <View style={styles.selectLang}>
            <View style={[styles.dropdownWrapper, { marginRight: 10 }]}>
              <DropDownPicker
                open={ClientOpen}
                value={Clientvalue}
                items={Clientitems}
                setOpen={setClientOpen}
                setValue={setClientValue}
                setItems={setClientItems}
                placeholder="Select a Language"
                dropDownDirection="BOTTOM"
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownContainer}
              />
            </View>

            <View style={[styles.dropdownWrapper, { marginLeft: 10 }]}>
              <DropDownPicker
                open={SysOpen}
                value={Sysvalue}
                items={Sysitems}
                setOpen={setSysOpen}
                setValue={setSysValue}
                setItems={setSysItems}
                placeholder="Select a Language"
                dropDownDirection="BOTTOM"
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownContainer}
              />
            </View>
          </View>

          <Pressable
            onPress={TranslateText}
            style={{
              backgroundColor: "orange",
              padding: 10,
              marginTop: 20,
              borderRadius: 10,
            }}
          >
            <Text style={styles.text}>Translate</Text>
          </Pressable>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    marginVertical: 10,
  },
  text: {
    fontFamily: "serif",
    fontWeight: "bold",
    fontSize: 20,
  },
  mainView: {
    justifyContent: "flex-start",
    alignItems: "center",
    margin: 50,
    borderColor: "black",
    padding: 10,
  },
  subView: {
    flexDirection: "row",
    alignItems: "flex-start",
    width: "100%",
    padding: 10,
    backgroundColor: "white",
    height: 150,
    borderColor: "black",
    marginVertical: 5,
  },
  textInput: {
    fontFamily: "serif",
    fontSize: 20,
    textAlignVertical: "top",
    flex: 1,
  },
  textLang: {
    color: "orange",
    fontStyle: "italic",
    fontSize: 10,
  },
  placeholderText: {
    color: "lightgray",
    fontSize: 20,
  },
  selectLang: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 20,
    marginTop: 20,
  },
  dropdownWrapper: {
    flex: 1,
    zIndex: 1000,
  },
  dropdown: {
    borderColor: "gray",
  },
  dropdownContainer: {
    borderColor: "gray",
    zIndex: 999,
  },
  activeDropDown: {
    borderWidth: 2,
    borderColor: "orange",
  },
});
