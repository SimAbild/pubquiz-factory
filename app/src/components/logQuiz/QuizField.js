import {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import FieldLabel from '@/shared/components/FieldLabel';
import {COLORS} from '@/shared/themeConstants';
import {formatQuizLabel} from '@/utils/format';

export default function QuizField({quizzes, selectedQuiz, isNamingOwnQuiz, onSelectQuiz, onSelectOwnQuiz}) {
    const [isOpen, setIsOpen] = useState(false);
    const hasChoice = Boolean(selectedQuiz) || isNamingOwnQuiz;

    function handleToggleList() {
        setIsOpen(!isOpen);
    }

    function handleSelectQuiz(quizId) {
        onSelectQuiz(quizId);
        setIsOpen(false);
    }

    function handleSelectOwnQuiz() {
        onSelectOwnQuiz();
        setIsOpen(false);
    }

    return (
        <View style={styles.field}>
            <FieldLabel text="Quiz" />
            <Pressable style={styles.dropdown} onPress={handleToggleList}>
                <Text style={hasChoice ? styles.choice : styles.placeholder}>
                    {getDropdownText(selectedQuiz, isNamingOwnQuiz)}
                </Text>
                <Text style={styles.arrow}>{isOpen ? '▲' : '▼'}</Text>
            </Pressable>

            {isOpen && (
                <View style={styles.list}>
                    {quizzes.map((quiz) => (
                        <Pressable key={quiz.id} style={styles.option} onPress={() => handleSelectQuiz(quiz.id)}>
                            <Text style={styles.optionText}>{formatQuizLabel(quiz)}</Text>
                        </Pressable>
                    ))}
                    <Pressable style={styles.option} onPress={handleSelectOwnQuiz}>
                        <Text style={styles.ownOptionText}>Name your own</Text>
                    </Pressable>
                </View>
            )}
        </View>
    );
}

function getDropdownText(selectedQuiz, isNamingOwnQuiz) {
    if (isNamingOwnQuiz) {
        return 'Name your own';
    }
    if (selectedQuiz) {
        return formatQuizLabel(selectedQuiz);
    }
    return 'Choose a quiz';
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
    option: {paddingVertical: 12, paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: COLORS.divider},
    optionText: {fontSize: 15, color: COLORS.text},
    ownOptionText: {fontSize: 15, color: COLORS.primary, fontWeight: '600'},
});
