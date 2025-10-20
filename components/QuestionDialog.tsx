import { View, Text, Dimensions, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { Questions, QuizResponse } from '@/store/quiz.store'

const QuestionDialog = ({
  question,
  selected,
}: {
  question: QuizResponse
  selected: (question: Questions) => void
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.questionText}>{question.question}</Text>

      <View style={styles.optionsContainer}>
        {[question.option1, question.option2, question.option3, question.option4].map(
          (opt, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.option}
              activeOpacity={0.7}
              onPress={() => selected({ ...question, selectedOption: opt })}
            >
              <Text style={styles.optionText}>{opt}</Text>
            </TouchableOpacity>
          )
        )}
      </View>
    </View>
  )
}

export default QuestionDialog

const { width } = Dimensions.get('screen')

const styles = StyleSheet.create({
  container: {
    width: width - 40,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    textAlign: 'center',
    marginBottom: 10,
  },
  optionsContainer: {
    marginTop: 5,
  },
  option: {
    backgroundColor: '#f2f2f2',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginVertical: 6,
    elevation: 2,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
})
