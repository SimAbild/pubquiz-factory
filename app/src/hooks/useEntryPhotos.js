import {useEffect, useState} from 'react';
import {listEntryPhotoUrls, pickPhotoFromLibrary, uploadEntryPhoto} from '../services/photos';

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

    async function addPhoto() {
        const imageUri = await pickPhotoFromLibrary();
        if (!imageUri) {
            return;
        }
        setError(null);
        setIsUploading(true);
        try {
            const photoUrl = await uploadEntryPhoto(userId, entryId, imageUri);
            setPhotoUrls((currentUrls) => [...currentUrls, photoUrl]);
        } catch (uploadError) {
            console.warn('Could not upload photo', uploadError);
            setError('Could not upload the photo. Try again.');
        } finally {
            setIsUploading(false);
        }
    }

    return {photoUrls, isUploading, error, addPhoto};
}
