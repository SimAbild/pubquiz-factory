import {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import DayPicker from '@/components/quizzes/DayPicker';
import QuizCard from '@/components/quizzes/QuizCard';
import TagExplanationSheet from '@/components/quizzes/TagExplanationSheet';
import TagFilter from '@/components/quizzes/TagFilter';
import useRatings from '@/hooks/useRatings';
import {getAllQuizzes, getAllTags} from '@/services/quizzes';
import {getCurrentWeek, getDateOfDay, getTodayName} from '@/shared/logic/dateRules';
import {getQuizRoute} from '@/shared/logic/routeRules';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TabScreenSafeArea from '@/shared/ui/TabScreenSafeArea';
import {formatDaySubtitle} from '@/utils/format';
import {filterQuizzesByTag, getQuizzesForDay} from '@/utils/quizzes';
import {summarizeRatingsByQuiz} from '@/utils/ratings';
import {getTagDescription, getTagNamesInUse} from '@/utils/tags';

export default function AllQuizzesScreen() {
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
                        <TagFilter tagNames={getTagNamesInUse(tags, quizzes)} selectedTag={selectedTag} onSelectTag={setSelectedTag} />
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
