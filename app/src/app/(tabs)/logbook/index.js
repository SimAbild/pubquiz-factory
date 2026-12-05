import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import EntryCard from '@/components/logbook/EntryCard';
import LogbookHeader from '@/components/logbook/LogbookHeader';
import LoggableFieldsHint from '@/components/logbook/LoggableFieldsHint';
import LoginForm from '@/components/logbook/LoginForm';
import SuggestionSheet from '@/components/logbook/SuggestionSheet';
import {DELETE_LOG_CONFIRMATION} from '@/constants/logbook';
import useLogEntries from '@/hooks/useLogEntries';
import useSignedInUser from '@/hooks/useSignedInUser';
import useSuggestion from '@/hooks/useSuggestion';
import {deleteLogEntry} from '@/services/logbook';
import Button from '@/shared/components/Button';
import ScreenTitle from '@/shared/components/ScreenTitle';
import SwipeToDeleteRow from '@/shared/components/SwipeToDeleteRow';
import TabScreenSafeArea from '@/shared/components/TabScreenSafeArea';
import {getLogbookEntryRoute, getQuizRoute, LOG_QUIZ_ROUTE} from '@/shared/routeRules';
import {COLORS, SCREEN_PADDING} from '@/shared/themeConstants';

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

    function handleDeleteEntry(entry) {
        return deleteLogEntry(user.uid, entry);
    }

    if (!user) {
        return (
            <TabScreenSafeArea>
                <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                    <ScreenTitle title="Logbook" subtitle="Log your quiz nights and track your results" />
                    <LoginForm />
                    <LoggableFieldsHint />
                </ScrollView>
            </TabScreenSafeArea>
        );
    }

    return (
        <TabScreenSafeArea>
            <FlatList
                data={entries}
                keyExtractor={(entry) => entry.id}
                contentContainerStyle={styles.content}
                ListHeaderComponent={<LogbookHeader entries={entries} />}
                renderItem={({item}) => (
                    <SwipeToDeleteRow confirmation={DELETE_LOG_CONFIRMATION} onDelete={() => handleDeleteEntry(item)}>
                        <EntryCard entry={item} onPress={() => router.push(getLogbookEntryRoute(item.id))} />
                    </SwipeToDeleteRow>
                )}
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
        </TabScreenSafeArea>
    );
}

const styles = StyleSheet.create({
    content: {padding: SCREEN_PADDING, gap: 12},
    empty: {fontSize: 14, color: COLORS.mutedText},
    actions: {flexDirection: 'row', gap: 10, paddingHorizontal: SCREEN_PADDING, paddingVertical: 12},
    suggestButton: {flex: 2},
    logQuizButton: {flex: 3},
});
