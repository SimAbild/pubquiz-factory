import {Pressable, StyleSheet, Text, View} from 'react-native'
import {formatPrice, formatTime} from "../utils/format";

export default function QuizCard({quiz, onPress}) {
    return (
        <Pressable style={styles.card} onPress={onPress}>

            <Text style={styles.name}>{quiz.name}</Text>
            <Text>{formatTime(quiz.startTime)} · {formatPrice(quiz.priceDkk)}</Text>
            <View style={styles.tags}>
                {quiz.tags.map((tag) => (<Text style={styles.tag} key={tag}>{tag}</Text>))}
            </View>


        </Pressable>
    )
}

const styles = StyleSheet.create({
    card: {
        paddingVertical: 8,
        borderBottomWidth: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
    },

    tags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
    tag: {
        fontSize: 12,
        color: '#6B6358',
        backgroundColor: '#F1ECE4',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
        overflow: 'hidden',
    },


})