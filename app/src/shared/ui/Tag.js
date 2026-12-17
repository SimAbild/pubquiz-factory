import {Pressable, StyleSheet, Text} from 'react-native';
import {getTagColors} from '@/shared/logic/tagColors';

export default function Tag({name, colors = getTagColors(name), onPress}) {
    return (
        <Pressable
            style={[styles.tag, {backgroundColor: colors.background}]}
            onPress={onPress}
            disabled={!onPress}
        >
            <Text style={[styles.name, {color: colors.text}]}>{name}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    tag: {borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4},
    name: {fontSize: 12, fontWeight: '500'},
});
