import {StyleSheet, View} from 'react-native';
import Tag from '@/components/shared/Tag';

export default function TagList({tags, onPressTag}) {
    return (
        <View style={styles.tags}>
            {tags.map((tag) => (
                <Tag key={tag} name={tag} onPress={onPressTag && (() => onPressTag(tag))} />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    tags: {flexDirection: 'row', flexWrap: 'wrap', gap: 6},
});
