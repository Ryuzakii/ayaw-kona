import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Officials = {
  id: string;
  name: string;
  age: number;
  sex: string;
  address: string;
  yearElected: string;
  position: string;
};

export default function Index() {
  const [display, setDisplay] = useState<Officials[]>([]);

  useEffect(() => {
    fetch("http://192.168.1.19:8000/getdb")
      .then((res) => res.json())
      .then((data: Officials[]) => {
        setDisplay(data);
      })
      .catch((err) => {
        console.error("Fetch error:", err.message);
      });
  }, []);

  const renderItem = ({ item }: { item: Officials }) => (
    <View style={design.item}>
      <Text style={design.name}>{item.name}</Text>
      <Text style={design.info}>Position: {item.position}</Text>
      <Text style={design.info}>Address: {item.address}</Text>
      <Text style={design.info}>
        Age/Sex: {item.age} / {item.sex}
      </Text>
      <Text style={design.info}>Year Elected: {item.yearElected}</Text>
    </View>
  );

  return (
    <SafeAreaView style={design.container}>
      <Link href="/translate" asChild>
        <Pressable style={design.button}>
          <Text style={design.text}>SEAtalk</Text>
        </Pressable>
      </Link>

      <FlatList
        data={display}
        keyExtractor={(item, index) => item.id || index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingTop: 20 }}
      />
    </SafeAreaView>
  );
}

const design = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  button: {
    borderRadius: 100,
    borderColor: "#343fb5",
    borderWidth: 2,
    backgroundColor: "#343fb5",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    width: 180,
    height: 100,
    alignSelf: "center",
    marginVertical: 20,
  },
  text: {
    color: "white",
    fontWeight: "bold",
    fontFamily: "System",
    fontSize: 20,
    textShadowColor: "rgba(0, 0, 0, 0.7)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  item: {
    backgroundColor: "#f0f0f0",
    marginBottom: 15,
    padding: 15,
    borderRadius: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  info: {
    fontSize: 14,
    color: "#333",
  },
});
