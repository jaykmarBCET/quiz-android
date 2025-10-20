import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Questions } from "@/store/quiz.store";

const AnswerCard = ({ question }: { question: Questions }) => {
  const isCorrect = question.selectedOption === question.correctOption;

  return (
    <View style={[styles.card, isCorrect ? styles.correctCard : styles.wrongCard]}>
      <Text style={styles.question}>{question.question}</Text>

      {[question.option1, question.option2, question.option3, question.option4].map(
        (opt, i) => {
          const isSelected = opt === question.selectedOption;
          const isAnswer = opt === question.correctOption;

          return (
            <View
              key={i}
              style={[
                styles.option,
                isSelected && styles.selected,
                isAnswer && styles.correct,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  isAnswer && { color: "#fff" },
                  isSelected && !isAnswer && { color: "#fff" },
                ]}
              >
                {opt}
              </Text>
            </View>
          );
        }
      )}
    </View>
  );
};

export default AnswerCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginVertical: 10,
    padding: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  correctCard: {
    borderLeftWidth: 6,
    borderLeftColor: "#27ae60",
  },
  wrongCard: {
    borderLeftWidth: 6,
    borderLeftColor: "#e74c3c",
  },
  question: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#333",
  },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "#f5f5f5",
    marginVertical: 5,
  },
  selected: {
    backgroundColor: "#e67e22",
  },
  correct: {
    backgroundColor: "#27ae60",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
  },
});
