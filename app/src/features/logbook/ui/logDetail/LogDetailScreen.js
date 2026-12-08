import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useLocalSearchParams} from 'expo-router';
import useSignedInUser from '@/features/account/hooks/useSignedInUser';
import {getLogById} from '@/features/logbook/logic/logCatalog';
import {formatPlacement} from '@/features/logbook/logic/logFormatting';
import {getPlacementColors} from '@/features/logbook/logic/logTags';
import useLogPhotos from '@/features/logbook/hooks/useLogPhotos';
import useLogs from '@/features/logbook/hooks/useLogs';
import PhotoGrid from '@/features/logbook/ui/PhotoGrid';
import {formatRatingOutOfMax} from '@/features/quizzes/logic/ratingFormatting';
import {formatDate} from '@/shared/logic/dateFormatting';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import InfoBox from '@/shared/ui/InfoBox';
import ScreenTitle from '@/shared/ui/ScreenTitle';

export default function LogDetailScreen() {
    const {logId} = useLocalSearchParams();
    const user = useSignedInUser();
    const logs = useLogs(user?.uid);
    const photos = useLogPhotos(user?.uid, logId);
    const log = getLogById(logs, logId);

    if (!log) {
        return <Text style={styles.loading}>Loading…</Text>;
    }

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
            <ScreenTitle title={log.quizName} subtitle={formatDate(log.date)} />
            <View style={styles.row}>
                <InfoBox
                    label="Placement"
                    value={formatPlacement(log.placement)}
                    colors={getPlacementColors(log.placement)}
                    style={styles.thirdWidth}
                />
                <InfoBox label="Team" value={log.teamName} style={styles.thirdWidth} />
                <InfoBox label="Rating" value={formatRatingOutOfMax(log.rating)} style={styles.thirdWidth} />
            </View>
            {log.review && <InfoBox label="Your review" value={log.review} />}
            <PhotoGrid
                photoUris={photos.photoUrls}
                isUploading={photos.isUploading}
                error={photos.error}
                onAddPhotos={photos.pickAndUploadPhotos}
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
