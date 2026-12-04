import {FlatList, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import {COLORS} from '../../../constants/colors';
import {SCREEN_PADDING} from '../../../constants/layout';
import useLogEntries from '../../../hooks/useLogEntries';
import useSignedInUser from '../../../hooks/useSignedInUser';
import useSuggestion from '../../../hooks/useSuggestion';
import {logOut} from '../../../services/auth';
import Button from '../../../components/shared/Button';
import ScreenTitle from '../../../components/shared/ScreenTitle';
import TabScreen from '../../../components/shared/TabScreen';
import EntryCard from '../../../components/logbook/EntryCard';
import LogbookStats from '../../../components/logbook/LogbookStats';
import LoggableFieldsHint from '../../../components/logbook/LoggableFieldsHint';
import LoginForm from '../../../components/logbook/LoginForm';
import SuggestionSheet from '../../../components/logbook/SuggestionSheet';

export default function LogbookScreen() {
    const user = useSignedInUser();
    const entries = useLogEntries(user?.uid);
    const suggestion = useSuggestion(entries);

    function openLogQuiz() {
        suggestion.closeSuggestion();
        router.push('/logbook/log-quiz');
    }

    function openQuiz(quizId) {
        suggestion.closeSuggestion();
        router.push(`/quiz/${quizId}`);
    }

    if (!user) {
        return (
            <TabScreen>
                <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                    <ScreenTitle title="Logbook" subtitle="Log your quiz nights and track your results" />
                    <LoginForm />
                    <LoggableFieldsHint />
                </ScrollView>
            </TabScreen>
        );
    }

    return (
        <TabScreen>
            <FlatList
                data={entries}
                keyExtractor={(entry) => entry.id}
                contentContainerStyle={styles.content}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <ScreenTitle
                            title="Logbook"
                            subtitle="Your quiz nights"
                            rightSide={
                                <Pressable onPress={logOut}>
                                    <Text style={styles.logOut}>Log out</Text>
                                </Pressable>
                            }
                        />
                        <LogbookStats entries={entries} />
                    </View>
                }
                renderItem={({item}) => <EntryCard entry={item} onPress={() => router.push(`/logbook/${item.id}`)} />}
                ListEmptyComponent={<Text style={styles.empty}>No quiz nights yet. Log your first one below.</Text>}
            />
            <View style={styles.actions}>
                <Button title="✨ Suggest" variant="accent" onPress={suggestion.openSuggestion} style={styles.suggestButton} />
                <Button title="+ Log a quiz" onPress={openLogQuiz} style={styles.logQuizButton} />
            </View>
            <SuggestionSheet
                status={suggestion.status}
                suggestion={suggestion.suggestion}
                entryCount={entries.length}
                actions={{
                    close: suggestion.closeSuggestion,
                    logQuiz: openLogQuiz,
                    seeQuiz: openQuiz,
                    showAnother: suggestion.showAnotherSuggestion,
                    retry: suggestion.retrySuggestion,
                }}
            />
        </TabScreen>
    );
}

const styles = StyleSheet.create({
    content: {padding: SCREEN_PADDING, gap: 12},
    header: {gap: 14, marginBottom: 4},
    logOut: {fontSize: 14, fontWeight: '600', color: COLORS.primary},
    empty: {fontSize: 14, color: COLORS.mutedText},
    actions: {flexDirection: 'row', gap: 10, paddingHorizontal: SCREEN_PADDING, paddingVertical: 12},
    suggestButton: {flex: 2},
    logQuizButton: {flex: 3},
});
