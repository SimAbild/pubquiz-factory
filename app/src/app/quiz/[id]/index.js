import {useLocalSearchParams} from "expo-router";
import {getAllQuizzes} from '../../services/quizzes';
import {getQuizById} from '../../utils/quizzes';
import {StyleSheet, Text, View} from 'react-native';


export default function QuizDetailScreen() {
    const {id} = useLocalSearchParams()
    const allQuizzes = getAllQuizzes()
    const quiz = getQuizById(allQuizzes, id)

    if (!quiz) {
        return <Text>Quiz not found</Text>
    }
    return (
        <View style={styles.screen}>
            <Text style={styles.name}>{quiz.name}</Text>
            <Text>{quiz.venue}</Text>
        </View>
    )

}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        padding: 16,
        gap: 8,
    },
    name: {
        fontSize: 20,
        fontWeight: '600',
    },
});