import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import {COLORS} from '../../../constants/colors';
import {SCREEN_PADDING} from '../../../constants/layout';
import useLogEntries from '../../../hooks/useLogEntries';
import useSignedInUser from '../../../hooks/useSignedInUser';
import useSuggestion from '../../../hooks/useSuggestion';
import {getLogbookEntryRoute, getQuizRoute, LOG_QUIZ_ROUTE} from '../../../utils/routes';
import Button from '../../../components/shared/Button';
import ScreenTitle from '../../../components/shared/ScreenTitle';
import TabScreen from '../../../components/shared/TabScreen';
import EntryCard from '../../../components/logbook/EntryCard';
import LogbookHeader from '../../../components/logbook/LogbookHeader';
import LoggableFieldsHint from '../../../components/logbook/LoggableFieldsHint';
import LoginForm from '../../../components/logbook/LoginForm';
import SuggestionSheet from '../../../components/logbook/SuggestionSheet';

export default function LogbookScreen() {
    const user = useSignedInUser();
    const entries = useLogEntries(user?.uid);
    const suggestion = useSuggestion(entries);

    function handleLogQuiz() {
        suggestion.closeSuggestion();
        router.push(LOG_QUIZ_ROUTE);
    }

    function handleSeeQuiz(quizId) {
        suggestion.closeSuggestion();
        router.push(getQuizRoute(quizId));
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
                ListHeaderComponent={<LogbookHeader entries={entries} />}
                renderItem={({item}) => <EntryCard entry={item} onPress={() => router.push(getLogbookEntryRoute(item.id))} />}
                ListEmptyComponent={<Text style={styles.empty}>No quiz nights yet. Log your first one below.</Text>}
            />
            <View style={styles.actions}>
                <Button title="✨ Suggest" variant="accent" onPress={suggestion.openSuggestion} style={styles.suggestButton} />
                <Button title="+ Log a quiz" onPress={handleLogQuiz} style={styles.logQuizButton} />
            </View>
            <SuggestionSheet
                status={suggestion.status}
                suggestion={suggestion.suggestion}
                entryCount={entries.length}
                actions={{
                    close: suggestion.closeSuggestion,
                    logQuiz: handleLogQuiz,
                    seeQuiz: handleSeeQuiz,
                    showAnother: suggestion.showAnotherSuggestion,
                    retry: suggestion.retrySuggestion,
                }}
            />
        </TabScreen>
    );
}

const styles = StyleSheet.create({
    content: {padding: SCREEN_PADDING, gap: 12},
    empty: {fontSize: 14, color: COLORS.mutedText},
    actions: {flexDirection: 'row', gap: 10, paddingHorizontal: SCREEN_PADDING, paddingVertical: 12},
    suggestButton: {flex: 2},
    logQuizButton: {flex: 3},
});
