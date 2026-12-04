import {ScrollView, StyleSheet} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {COLORS} from '../constants/colors';
import {SCREEN_PADDING} from '../constants/layout';
import useSignedInUser from '../hooks/useSignedInUser';
import LoginForm from '../components/logbook/LoginForm';
import LogQuizForm from '../components/logQuiz/LogQuizForm';

export default function LogQuizScreen() {
    const user = useSignedInUser();
    const {quizId} = useLocalSearchParams();

    if (!user) {
        return (
            <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
                <LoginForm />
            </ScrollView>
        );
    }

    return <LogQuizForm userId={user.uid} initialQuizId={quizId ?? null} onSaved={() => router.back()} />;
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: COLORS.background},
    content: {padding: SCREEN_PADDING},
});
