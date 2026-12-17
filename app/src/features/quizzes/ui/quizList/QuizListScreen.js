import {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import {filterQuizzesByTag, getAllQuizzes} from '@/features/quizzes/logic/quizCatalog';
import {formatDaySubtitle} from '@/features/quizzes/logic/quizFormatting';
import {getQuizzesOnDaySortedByTime} from '@/features/quizzes/logic/quizSchedule';
import {getAllTags, getTagDescription, getTagNamesInUse} from '@/features/quizzes/logic/quizTags';
import {summarizeRatingsByQuiz} from '@/features/quizzes/logic/ratingStatistics';
import useRatings from '@/features/quizzes/hooks/useRatings';
import DayPicker from '@/features/quizzes/ui/quizList/DayPicker';
import QuizCard from '@/features/quizzes/ui/quizList/QuizCard';
import TagExplanationSheet from '@/features/quizzes/ui/quizList/TagExplanationSheet';
import TagFilterChips from '@/features/quizzes/ui/quizList/TagFilterChips';
import {getDateOfDay, getDaysOfCurrentWeek, getTodayName} from '@/shared/logic/weekDates';
import {getQuizRoute} from '@/shared/logic/routes';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TabScreenSafeArea from '@/shared/ui/TabScreenSafeArea';

export default function QuizListScreen() {
    const quizzes = getAllQuizzes();
    const tags = getAllTags();
    const week = getDaysOfCurrentWeek();
    const ratings = useRatings();
    const [selectedDayName, setSelectedDayName] = useState(getTodayName());
    const [selectedTag, setSelectedTag] = useState(null);
    const [explainedTag, setExplainedTag] = useState(null);

    const ratingSummaries = summarizeRatingsByQuiz(ratings);
    const quizzesShown = filterQuizzesByTag(
        getQuizzesOnDaySortedByTime(quizzes, selectedDayName),
        selectedTag,
    );
    const subtitle = formatDaySubtitle(
        selectedDayName,
        getDateOfDay(week, selectedDayName),
        quizzesShown.length,
    );

    return (
        <TabScreenSafeArea>
            <FlatList
                data={quizzesShown}
                keyExtractor={(quiz) => quiz.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <ScreenTitle title="Quizzes" subtitle={subtitle} />
                        <DayPicker
                            week={week}
                            selectedDayName={selectedDayName}
                            onSelectDay={setSelectedDayName}
                            quizzes={quizzes}
                        />
                        <TagFilterChips
                            tagNames={getTagNamesInUse(tags, quizzes)}
                            selectedTag={selectedTag}
                            onSelectTag={setSelectedTag}
                        />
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
