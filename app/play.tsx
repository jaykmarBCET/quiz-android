import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import React, { useEffect, useState } from 'react'
import QuestionDialog from '@/components/QuestionDialog'
import { Questions, useQuizStore } from '@/store/quiz.store'
import { useRouter } from 'expo-router'

const PlayDialog = () => {
  const [idx, setIdx] = useState(0)
  const [count, setCount] = useState(0)
  const router = useRouter()
  const { quiz, setRightAnswer, setWrongAnswer } = useQuizStore()

  const handleSelected = (question: Questions) => {
    if (question.selectedOption === question.correctOption) {
      setRightAnswer(question)
    } else {
      setWrongAnswer(question)
    }
    setIdx(prev => prev + 1)
    setCount(0)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => {
        if (prev >= 60) {
          setIdx(i => i + 1)
          return 0
        }
        return prev + 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (idx >= quiz.length) {
      router.push('/feedback')
    }
  }, [idx])

  return (
    <SafeAreaView style={styles.main}>
      <Text style={styles.heading}>Test Started</Text>

      <View style={styles.playContainer}>
        <Text style={styles.timer}>{count}s</Text>

        {quiz[idx] && (
          <QuestionDialog
            question={quiz[idx]}
            selected={handleSelected}
          />
        )}
      </View>

      <TouchableOpacity
        style={styles.skipButton}
        onPress={() => setIdx(prev => prev + 1)}
        activeOpacity={0.7}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default PlayDialog

const { width } = Dimensions.get('screen')

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
    justifyContent: 'flex-start',
  },
  heading: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '700',
    marginVertical: 10,
  },
  playContainer: {
    width: width - 20,
    alignSelf: 'center',
    marginTop: 10,
  },
  timer: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'right',
    color: '#555',
    marginBottom: 10,
  },
  skipButton: {
    backgroundColor: '#e74c3c',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignSelf: 'center',
    marginTop: 20,
  },
  skipText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
})
