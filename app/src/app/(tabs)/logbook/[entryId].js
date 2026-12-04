import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useLocalSearchParams} from 'expo-router';
import {COLORS} from '../../../constants/colors';
import {SCREEN_PADDING} from '../../../constants/layout';
import useEntryPhotos from '../../../hooks/useEntryPhotos';
import useLogEntries from '../../../hooks/useLogEntries';
import useSignedInUser from '../../../hooks/useSignedInUser';
import {formatDate, formatPlacement, formatRatingOutOfMax} from '../../../utils/format';
import {getPlacementColors} from '../../../utils/logEntry';
import InfoBox from '../../../components/shared/InfoBox';
import ScreenTitle from '../../../components/shared/ScreenTitle';
import PhotoGrid from '../../../components/shared/PhotoGrid';

export default function LogbookEntryScreen() {
    const {entryId} = useLocalSearchParams();
    const user = useSignedInUser();
    const entries = useLogEntries(user?.uid);
    const photos = useEntryPhotos(user?.uid, entryId);
    const entry = entries.find((logEntry) => logEntry.id === entryId);

    if (!entry) {
        return <Text style={styles.loading}>Loading…</Text>;
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <ScreenTitle title={entry.quizName} subtitle={formatDate(entry.date)} />
            <View style={styles.row}>
                <InfoBox
                    label="Placement"
                    value={formatPlacement(entry.placement)}
                    colors={getPlacementColors(entry.placement)}
                    style={styles.thirdWidth}
                />
                <InfoBox label="Team" value={entry.teamName} style={styles.thirdWidth} />
                <InfoBox label="Rating" value={formatRatingOutOfMax(entry.rating)} style={styles.thirdWidth} />
            </View>
            {entry.review && <InfoBox label="Your review" value={entry.review} />}
            <PhotoGrid
                photoUrls={photos.photoUrls}
                isUploading={photos.isUploading}
                error={photos.error}
                onAddPhotos={photos.addPhotos}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: COLORS.background},
    content: {padding: SCREEN_PADDING, gap: 14},
    row: {flexDirection: 'row', gap: 10},
    thirdWidth: {flex: 1},
    loading: {padding: SCREEN_PADDING, color: COLORS.mutedText},
});
