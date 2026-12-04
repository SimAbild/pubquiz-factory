import {useEffect, useState} from 'react';
import {listEntryPhotoUrls, pickPhotosFromLibrary, uploadEntryPhotos} from '../services/photos';

export default function useEntryPhotos(userId, entryId) {
    const [photoUrls, setPhotoUrls] = useState([]);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!userId) {
            return undefined;
        }
        let isStillShown = true;
        listEntryPhotoUrls(userId, entryId)
            .then((urls) => isStillShown && setPhotoUrls(urls))
            .catch((loadError) => {
                console.warn('Could not load photos', loadError);
                setError('Could not load the photos.');
            });
        return () => {
            isStillShown = false;
        };
    }, [userId, entryId]);

    async function addPhotos() {
        const imageUris = await pickPhotosFromLibrary();
        if (imageUris.length === 0) {
            return;
        }
        setError(null);
        setIsUploading(true);
        try {
            const newPhotoUrls = await uploadEntryPhotos(userId, entryId, imageUris);
            setPhotoUrls((currentUrls) => [...currentUrls, ...newPhotoUrls]);
        } catch (uploadError) {
            console.warn('Could not upload photos', uploadError);
            setError('Could not upload the photos. Try again.');
        } finally {
            setIsUploading(false);
        }
    }

    return {photoUrls, isUploading, error, addPhotos};
}
