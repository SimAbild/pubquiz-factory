import {ScrollView, StyleSheet} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import useSignedInUser from '@/features/account/logic/useSignedInUser';
import LoginForm from '@/features/account/ui/LoginForm';
import LogQuizForm from '@/features/logbook/ui/LogQuizForm';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';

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
