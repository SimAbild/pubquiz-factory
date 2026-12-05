import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import useSignedInUser from '@/features/account/logic/useSignedInUser';
import LoginForm from '@/features/account/ui/LoginForm';
import {deleteLogEntry} from '@/features/logbook/logic/logService';
import useLogEntries from '@/features/logbook/logic/useLogEntries';
import useSuggestion from '@/features/logbook/logic/useSuggestion';
import EntryCard from '@/features/logbook/ui/EntryCard';
import LogbookHeader from '@/features/logbook/ui/LogbookHeader';
import LoggableFieldsHint from '@/features/logbook/ui/LoggableFieldsHint';
import SuggestionSheet from '@/features/logbook/ui/SuggestionSheet';
import {getLogbookEntryRoute, getQuizRoute, LOG_QUIZ_ROUTE} from '@/shared/logic/routeRules';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import Button from '@/shared/ui/Button';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import SwipeToDeleteRow from '@/shared/ui/SwipeToDeleteRow';
import TabScreenSafeArea from '@/shared/ui/TabScreenSafeArea';

const DELETE_LOG_CONFIRMATION = {
    title: 'Delete this log?',
    message: 'The log, its rating, review and photos are deleted. This cannot be undone.',
};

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
