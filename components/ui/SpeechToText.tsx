import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet, Alert } from "react-native";
import {
  useAudioRecorder,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorderState,
  AudioModule,
} from "expo-audio";

export function SpeechToText() {
  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(audioRecorder);

  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState<string | null>(null);

  // Ask for mic permission and configure audio mode
  useEffect(() => {
    (async () => {
      const status = await AudioModule.requestRecordingPermissionsAsync();
      if (!status.granted) {
        Alert.alert("Permission to access microphone was denied");
        return;
      }

      await setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: true,
      });
    })();
  }, []);

  // Start recording
  const startRecording = async () => {
    try {
      await audioRecorder.prepareToRecordAsync();
      await audioRecorder.record();
      setTranscript(null); // clear old transcript
    } catch (err) {
      console.error("Failed to start recording:", err);
      Alert.alert("Error", "Could not start recording");
    }
  };

  // Stop recording
  const stopRecording = async () => {
    try {
      await audioRecorder.stop();
      const uri = audioRecorder.uri;
      console.log("Recording saved at:", uri);

      setLoading(true);

      // TODO: send `uri` to Whisper API or your backend for transcription
      // Example: upload to server and return transcript
      setTranscript("🔊 This is where transcription text will appear...");
    } catch (err) {
      console.error("Failed to stop recording:", err);
      Alert.alert("Error", "Could not stop recording");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={recorderState.isRecording ? stopRecording : startRecording}
        style={styles.micButton}
      >
        <Text style={{ fontSize: 22 }}>
          {recorderState.isRecording ? "🛑 Stop" : "🎤 Start"}
        </Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="blue" />}
      {transcript && <Text style={styles.text}>{transcript}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  micButton: {
    backgroundColor: "#eee",
    padding: 15,
    borderRadius: 50,
    marginBottom: 15,
  },
  text: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 10,
  },
});
