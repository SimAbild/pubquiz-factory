import {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {NAME_YOUR_OWN_LABEL} from '@/features/logbook/logic/logbookConstants';
import {formatQuizNameAndDays} from '@/features/quizzes/logic/quizFormatting';
import {COLORS} from '@/shared/logic/themeConstants';
import FieldLabel from '@/shared/ui/FieldLabel';

export default function QuizField({
    quizzes,
    selectedQuiz,
    isNamingOwnQuiz,
    dropdownText,
    onSelectQuiz,
    onSelectOwnQuiz,
}) {
    const [isQuizListOpen, setIsQuizListOpen] = useState(false);
    const hasChosenQuiz = Boolean(selectedQuiz) || isNamingOwnQuiz;

    function handleToggleQuizList() {
        setIsQuizListOpen(!isQuizListOpen);
    }

    function handleSelectQuiz(quizId) {
        onSelectQuiz(quizId);
        setIsQuizListOpen(false);
    }

    function handleSelectOwnQuiz() {
        onSelectOwnQuiz();
        setIsQuizListOpen(false);
    }

    return (
        <View style={styles.field}>
            <FieldLabel text="Quiz" />
            <Pressable style={styles.dropdown} onPress={handleToggleQuizList}>
                <Text style={hasChosenQuiz ? styles.choice : styles.placeholder}>{dropdownText}</Text>
                <Text style={styles.arrow}>{isQuizListOpen ? '▲' : '▼'}</Text>
            </Pressable>

            {isQuizListOpen && (
                <View style={styles.list}>
                    {quizzes.map((quiz) => (
                        <Pressable
                            key={quiz.id}
                            style={styles.option}
                            onPress={() => handleSelectQuiz(quiz.id)}
                        >
                            <Text style={styles.optionText}>{formatQuizNameAndDays(quiz)}</Text>
                        </Pressable>
                    ))}
                    <Pressable style={styles.option} onPress={handleSelectOwnQuiz}>
                        <Text style={styles.ownOptionText}>{NAME_YOUR_OWN_LABEL}</Text>
                    </Pressable>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    field: {gap: 6},
    dropdown: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        padding: 12,
        backgroundColor: COLORS.surface,
    },
    choice: {fontSize: 16, flexShrink: 1, color: COLORS.text},
    placeholder: {fontSize: 16, color: COLORS.mutedText},
    arrow: {fontSize: 12, color: COLORS.mutedText, marginLeft: 8},
    list: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        backgroundColor: COLORS.surface,
        overflow: 'hidden',
    },
    option: {
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.divider,
    },
    optionText: {fontSize: 15, color: COLORS.text},
    ownOptionText: {fontSize: 15, color: COLORS.primary, fontWeight: '600'},
});
