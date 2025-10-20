import { QuizRequest, useQuizStore } from "@/store/quiz.store";
import { useEffect, useState } from "react";
import {
  Text,
  View,
  TextInput,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import RNSelector, { Item } from "react-native-picker-select";
import { examNames, types } from "@/constants/constants";
import { useRouter } from "expo-router";

export default function Index() {
  const [data, setData] = useState<QuizRequest>({
    level: "",
    count: "",
    type: "",
    examName: "",
    description: "",
  });
  const router = useRouter()
  const {createQuestion,quiz} = useQuizStore()

  const [examNamesLabel, setExamNamesLabel] = useState<Item[]>([]);
  const [typesLabel, setTypesLabel] = useState<Item[]>([]);

  const handelSubmit = async()=>{
    await createQuestion(data)
  }

  useEffect(()=>{
    if(quiz.length>0){
      router.push("/play")
    }
  },[quiz])
  useEffect(() => {
    setExamNamesLabel(examNames.map((item) => ({ label: item, value: item })));
    setTypesLabel(types.map((item) => ({ label: item, value: item })));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.heading_container}>
          <Text style={styles.heading_text}>Quiz App</Text>
        </View>

        <View style={styles.input_container}>
          {/* Exam Selector */}
          <RNSelector
            items={examNamesLabel}
            onValueChange={(value) => setData((prev) => ({ ...prev, examName: value }))}
            placeholder={{ label: "Select Exam Name", value: null }}
            style={pickerStyle}
          />

          {/* Type Selector */}
          <RNSelector
            items={typesLabel}
            onValueChange={(value) => setData((prev) => ({ ...prev, type: value }))}
            placeholder={{ label: "Select Type", value: null }}
            style={pickerStyle}
          />

          {/* Level Selector */}
          <RNSelector
            items={[
              { label: "Easy", value: "Easy" },
              { label: "Medium", value: "Medium" },
              { label: "Hard", value: "Hard" },
            ]}
            onValueChange={(value) => setData((prev) => ({ ...prev, level: value }))}
            placeholder={{ label: "Select Level", value: null }}
            style={pickerStyle}
          />
          <RNSelector
            items={[
              { label: "5", value: 5 },
              { label: "10", value: 10 },
              { label: "15", value: 15 },
              { label: "20", value: 20 },
            ]}
            onValueChange={(value) => setData((prev) => ({ ...prev, count: value }))}
            placeholder={{ label: "Number of Question", value: null }}
            style={pickerStyle}
          />


          {/* Description Textarea */}
          <TextInput
            placeholderTextColor="#99999945"
            style={styles.input_description}
            placeholder="Description (e.g. Subject, Topic)"
            multiline
            numberOfLines={3}
            value={data.description}
            onChangeText={(text) => setData((prev) => ({ ...prev, description: text }))}
          />

          {/* Submit Button */}
          <TouchableOpacity style={styles.submit_container} onPress={() => handelSubmit()}>
            <Text style={styles.submit_text}>Start Test</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const { width } = Dimensions.get("screen");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    marginTop: 5,
  },
  heading_container: {
    backgroundColor: "#99999932",
    width: "100%",
    padding: 5,
    borderRadius: 10,
  },
  heading_text: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: "900",
  },
  input_container: {
    padding: 5,
    marginTop: 140,
    width: width - 10,
  },
  input_text: {
    fontSize: 15,
    fontWeight: "500",
    padding: 10,
    borderWidth: 2,
    borderColor: "#99999923",
    margin: 7,
    borderRadius: 8,
    paddingLeft: 20,
  },
  input_description: {
    fontSize: 15,
    fontWeight: "500",
    padding: 10,
    borderWidth: 2,
    borderColor: "#99999923",
    margin: 7,
    borderRadius: 8,
    paddingLeft: 20,
    textAlignVertical: "top",
    height: 120,
  },
  submit_container: {
    backgroundColor: "red",
    padding: 15,
    margin: 10,
    borderRadius: 10,
  },
  submit_text: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "white",
  },
});

const pickerStyle = {
  inputAndroid: {
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    color: "black",
    backgroundColor: "#99999910",
    borderWidth: 2,
    borderColor: "#99999923",
    margin: 7,
  },
  iconContainer: {
    top: 15,
    right: 15,
  },
};
