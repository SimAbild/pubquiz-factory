import {useState} from 'react';
import {Alert, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import Button from '@/components/shared/Button';
import PhotoThumbnail from '@/components/shared/photoGrid/PhotoThumbnail';
import PhotoViewer from '@/components/shared/photoGrid/PhotoViewer';
import {COLORS} from '@/constants/colors';
import {SCREEN_PADDING} from '@/constants/layout';
import {PHOTO_SOURCES} from '@/constants/logbook';

const PHOTOS_PER_ROW = 3;
const PHOTO_GAP = 8;

export default function PhotoGrid({photoUrls, isUploading, error, onAddPhotos, onRemovePhoto}) {
    const {width: screenWidth} = useWindowDimensions();
    const photoSize = getPhotoSize(screenWidth);
    const [shownPhotoUrl, setShownPhotoUrl] = useState(null);

    function handleAddPhotos() {
        Alert.alert('Add photos', undefined, [
            {text: 'Take photo', onPress: () => onAddPhotos(PHOTO_SOURCES.camera)},
            {text: 'Choose from library', onPress: () => onAddPhotos(PHOTO_SOURCES.library)},
            {text: 'Cancel', style: 'cancel'},
        ]);
    }

    return (
        <View style={styles.section}>
            <View style={styles.header}>
                <Text style={styles.title}>Photos</Text>
                <Button
                    title={isUploading ? 'Uploading…' : 'Add photos'}
                    iconName="camera-outline"
                    onPress={handleAddPhotos}
                    isDisabled={isUploading}
                    style={styles.addButton}
                />
            </View>
            {error && <Text style={styles.error}>{error}</Text>}
            {photoUrls.length === 0 && !error && <Text style={styles.empty}>No photos yet</Text>}
            <View style={styles.grid}>
                {photoUrls.map((photoUrl) => (
                    <PhotoThumbnail
                        key={photoUrl}
                        photoUrl={photoUrl}
                        size={photoSize}
                        onPress={() => setShownPhotoUrl(photoUrl)}
                        onRemove={onRemovePhoto ? () => onRemovePhoto(photoUrl) : undefined}
                    />
                ))}
            </View>
            <PhotoViewer photoUrl={shownPhotoUrl} onClose={() => setShownPhotoUrl(null)} />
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
    grid: {flexDirection: 'row', flexWrap: 'wrap', gap: PHOTO_GAP},
});

function getPhotoSize(screenWidth) {
    const gapsInRow = (PHOTOS_PER_ROW - 1) * PHOTO_GAP;
    return (screenWidth - 2 * SCREEN_PADDING - gapsInRow) / PHOTOS_PER_ROW;
}
