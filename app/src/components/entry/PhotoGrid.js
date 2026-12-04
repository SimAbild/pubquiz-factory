import {Image, StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../../constants/colors';
import Button from '../shared/Button';

export default function PhotoGrid({photoUrls, isUploading, error, onAddPhoto}) {
    return (
        <View style={styles.section}>
            <View style={styles.header}>
                <Text style={styles.title}>Photos</Text>
                <Button
                    title={isUploading ? 'Uploading…' : 'Add photos'}
                    iconName="camera-outline"
                    onPress={onAddPhoto}
                    isDisabled={isUploading}
                    style={styles.addButton}
                />
            </View>
            {error && <Text style={styles.error}>{error}</Text>}
            {photoUrls.length === 0 && !error && <Text style={styles.empty}>No photos yet</Text>}
            <View style={styles.grid}>
                {photoUrls.map((photoUrl) => (
                    <Image key={photoUrl} source={{uri: photoUrl}} style={styles.photo} />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    section: {gap: 12},
    header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
    title: {fontSize: 17, fontWeight: '700', color: COLORS.text},
    addButton: {borderRadius: 999, paddingVertical: 9},
    error: {color: COLORS.error},
    empty: {fontSize: 14, color: COLORS.mutedText},
    grid: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
    photo: {width: '31.5%', aspectRatio: 1, borderRadius: 14, backgroundColor: COLORS.divider},
});
