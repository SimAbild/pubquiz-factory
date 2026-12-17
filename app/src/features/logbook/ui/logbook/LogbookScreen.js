import {useState} from 'react';
import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import {logOut} from '@/features/account/api/authService';
import useSignedInUser from '@/features/account/hooks/useSignedInUser';
import LoginForm from '@/features/account/ui/LoginForm';
import {deleteLogWithRatingAndPhotos} from '@/features/logbook/api/logService';
import useLogs from '@/features/logbook/hooks/useLogs';
import useSuggestionSheet from '@/features/logbook/hooks/useSuggestionSheet';
import LogCard from '@/features/logbook/ui/logbook/LogCard';
import LogbookHeader from '@/features/logbook/ui/logbook/LogbookHeader';
import LoggableFieldsHint from '@/features/logbook/ui/logbook/LoggableFieldsHint';
import SuggestionSheet from '@/features/logbook/ui/logbook/SuggestionSheet';
import TopFiveSheet from '@/features/logbook/ui/logbook/TopFiveSheet';
import {getLogRoute, getQuizRoute, LOG_QUIZ_ROUTE} from '@/shared/logic/routes';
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
    const logs = useLogs(user?.uid);
    const suggestionSheet = useSuggestionSheet(logs);
    const [isTopFiveVisible, setIsTopFiveVisible] = useState(false);

    function handleLogQuiz() {
        suggestionSheet.closeSuggestion();
        router.push(LOG_QUIZ_ROUTE);
    }

    function handleSeeQuiz(quizId) {
        suggestionSheet.closeSuggestion();
        router.push(getQuizRoute(quizId));
    }

    function handleSeeTopFiveLog(logId) {
        setIsTopFiveVisible(false);
        router.push(getLogRoute(logId));
    }

    function handleDeleteLog(log) {
        return deleteLogWithRatingAndPhotos(user.uid, log);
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
                data={logs}
                keyExtractor={(log) => log.id}
                contentContainerStyle={styles.content}
                ListHeaderComponent={
                    <LogbookHeader
                        logs={logs}
                        onLogOut={logOut}
                        onPressTopFive={() => setIsTopFiveVisible(true)}
                    />
                }
                renderItem={({item}) => (
                    <SwipeToDeleteRow
                        confirmationTexts={DELETE_LOG_CONFIRMATION}
                        onDelete={() => handleDeleteLog(item)}
                    >
                        <LogCard log={item} onPress={() => router.push(getLogRoute(item.id))} />
                    </SwipeToDeleteRow>
                )}
                ListEmptyComponent={
                    <Text style={styles.empty}>No quiz nights yet. Log your first one below.</Text>
                }
            />
            <View style={styles.actions}>
                <Button
                    title="✨ Suggest"
                    variant="accent"
                    onPress={suggestionSheet.openSuggestion}
                    style={styles.suggestButton}
                />
                <Button title="+ Log a quiz" onPress={handleLogQuiz} style={styles.logQuizButton} />
            </View>
            <SuggestionSheet
                status={suggestionSheet.status}
                foundSuggestion={suggestionSheet.foundSuggestion}
                logCount={logs.length}
                actions={{
                    onClose: suggestionSheet.closeSuggestion,
                    onLogQuiz: handleLogQuiz,
                    onSeeQuiz: handleSeeQuiz,
                    onShowAnotherSuggestion: suggestionSheet.showAnotherSuggestion,
                    onRetrySuggestion: suggestionSheet.retrySuggestion,
                }}
            />
            <TopFiveSheet
                isVisible={isTopFiveVisible}
                logs={logs}
                onClose={() => setIsTopFiveVisible(false)}
                onPressLog={handleSeeTopFiveLog}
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
