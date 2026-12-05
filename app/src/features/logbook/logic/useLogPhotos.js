import {useEffect, useState} from 'react';
import {getPhotoErrorMessage} from '@/features/logbook/logic/logFormatting';
import {listLogPhotoUrls, pickPhotos, uploadLogPhotos} from '@/features/logbook/logic/photoService';

export default function useLogPhotos(userId, logId) {
    const [photoUrls, setPhotoUrls] = useState([]);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!userId) {
            return undefined;
        }
        let isStillShown = true;
        listLogPhotoUrls(userId, logId)
            .then((urls) => isStillShown && setPhotoUrls(urls))
            .catch((loadError) => {
                console.warn('Could not load photos', loadError);
                setError('Could not load the photos.');
            });
        return () => {
            isStillShown = false;
        };
    }, [userId, logId]);

    async function pickAndUploadPhotos(source) {
        setError(null);
        try {
            const imageUris = await pickPhotos(source);
            if (imageUris.length === 0) {
                return;
            }
            setIsUploading(true);
            const newPhotoUrls = await uploadLogPhotos(userId, logId, imageUris);
            setPhotoUrls((currentUrls) => [...currentUrls, ...newPhotoUrls]);
        } catch (photoError) {
            console.warn('Could not add photos', photoError);
            setError(getPhotoErrorMessage(photoError));
        } finally {
            setIsUploading(false);
        }
    }

    return {photoUrls, isUploading, error, pickAndUploadPhotos};
}
