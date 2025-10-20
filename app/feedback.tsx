import { View, ScrollView, TouchableOpacity, Text } from 'react-native';
import React, { useEffect } from 'react';
import { useQuizStore } from '@/store/quiz.store';
import { SafeAreaView } from 'react-native-safe-area-context';
import Markdown from 'react-native-marked';
import AnswerCard from '@/components/AnswerCard';
import { useRouter } from 'expo-router';

const FeedBackDialog = () => {
  const { wrong, right, getFeedBack, feedBack,clearFeedBack,clearQuiz } = useQuizStore();
  const router = useRouter();

  useEffect(() => {
    getFeedBack({ wrong, right });
  }, [wrong, right]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 12, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Feedback Section (with its own scroll) */}
        <View style={{ marginBottom: 20, height: 200, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, overflow: 'hidden' }}>
          <ScrollView
            nestedScrollEnabled
            showsVerticalScrollIndicator={true}
            contentContainerStyle={{ padding: 10 }}
          >
            <Markdown value={feedBack || 'Generating feedback...'} />
          </ScrollView>
        </View>

        {/* Correct Answers */}
        {right.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <Markdown value={'## ✅ Correct Answers'} />
            {right.map((q, i) => (
              <AnswerCard key={`right-${i}`} question={q} />
            ))}
          </View>
        )}

        {/* Wrong Answers */}
        {wrong.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <Markdown value={'## ❌ Wrong Answers'} />
            {wrong.map((q, i) => (
              <AnswerCard key={`wrong-${i}`} question={q} />
            ))}
          </View>
        )}

        <TouchableOpacity
          onPress={() => {
            clearFeedBack()
            clearQuiz()
            router.push('/')
          }}
          style={{
            backgroundColor: '#007bff',
            padding: 12,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: 10,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
            Try Again
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FeedBackDialog;
