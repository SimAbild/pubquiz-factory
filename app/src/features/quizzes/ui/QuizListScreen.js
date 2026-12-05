import {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import {
    filterQuizzesByTag,
    getQuizzesForDay,
    getTagDescription,
    getTagNamesInUse,
} from '@/features/quizzes/logic/quizRules';
import {getAllQuizzes, getAllTags} from '@/features/quizzes/logic/quizService';
import {summarizeRatingsByQuiz} from '@/features/quizzes/logic/ratingRules';
import useRatings from '@/features/quizzes/logic/useRatings';
import DayPicker from '@/features/quizzes/ui/DayPicker';
import QuizCard from '@/features/quizzes/ui/QuizCard';
import TagExplanationSheet from '@/features/quizzes/ui/TagExplanationSheet';
import TagFilterChips from '@/features/quizzes/ui/TagFilterChips';
import {getCurrentWeek, getDateOfDay, getTodayName} from '@/shared/logic/dateRules';
import {getQuizRoute} from '@/shared/logic/routeRules';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TabScreenSafeArea from '@/shared/ui/TabScreenSafeArea';
import {formatDaySubtitle} from '@/utils/format';

export default function QuizListScreen() {
    const quizzes = getAllQuizzes();
    const tags = getAllTags();
    const week = getCurrentWeek();
    const ratings = useRatings();
    const [selectedDay, setSelectedDay] = useState(getTodayName());
    const [selectedTag, setSelectedTag] = useState(null);
    const [explainedTag, setExplainedTag] = useState(null);

    const ratingSummaries = summarizeRatingsByQuiz(ratings);
    const quizzesShown = filterQuizzesByTag(getQuizzesForDay(quizzes, selectedDay), selectedTag);
    const subtitle = formatDaySubtitle(selectedDay, getDateOfDay(week, selectedDay), quizzesShown.length);

    return (
        <TabScreenSafeArea>
            <FlatList
                data={quizzesShown}
                keyExtractor={(quiz) => quiz.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <ScreenTitle title="Quizzes" subtitle={subtitle} />
                        <DayPicker week={week} selectedDay={selectedDay} onSelectDay={setSelectedDay} quizzes={quizzes} />
                        <TagFilterChips tagNames={getTagNamesInUse(tags, quizzes)} selectedTag={selectedTag} onSelectTag={setSelectedTag} />
                    </View>
                }
                renderItem={({item}) => (
                    <QuizCard
                        quiz={item}
                        ratingSummary={ratingSummaries[item.id]}
                        onPress={() => router.push(getQuizRoute(item.id))}
                        onPressTag={setExplainedTag}
                    />
                )}
                ListEmptyComponent={<Text style={styles.empty}>No quizzes added yet</Text>}
            />
            <TagExplanationSheet
                tagName={explainedTag}
                description={getTagDescription(tags, explainedTag)}
                onClose={() => setExplainedTag(null)}
            />
        </TabScreenSafeArea>
    );
}

const styles = StyleSheet.create({
    list: {padding: SCREEN_PADDING, gap: 12},
    header: {gap: 16, marginBottom: 4},
    empty: {fontSize: 14, color: COLORS.mutedText},
});
