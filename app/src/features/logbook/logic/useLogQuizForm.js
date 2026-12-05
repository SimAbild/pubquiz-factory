import {useRef, useState} from 'react';
import {
    buildLogFromFormFields,
    formatQuizDropdownText,
    getPhotoErrorMessage,
    getSaveErrorMessage,
    getLogValidationError,
} from '@/features/logbook/logic/logRules';
import {generateNewLogId, saveLogAndRating} from '@/features/logbook/logic/logService';
import {pickPhotos, uploadLogPhotos} from '@/features/logbook/logic/photoService';
import {
    getMostRecentQuizDateOrToday,
    getQuizById,
    getRecentQuizDates,
    sortQuizzesByName,
} from '@/features/quizzes/logic/quizRules';
import {getAllQuizzes} from '@/features/quizzes/logic/quizService';

const RECENT_QUIZ_DATES_SHOWN = 8;
const EMPTY_FIELDS = {ownQuizName: '', placement: '', teamName: '', rating: null, review: ''};

export default function useLogQuizForm({userId, initialQuizId, onSaved}) {
    const quizzes = sortQuizzesByName(getAllQuizzes());
    const [selectedQuizId, setSelectedQuizId] = useState(initialQuizId);
    const [isNamingOwnQuiz, setIsNamingOwnQuiz] = useState(false);
    const [fields, setFields] = useState(() => ({
        ...EMPTY_FIELDS,
        date: getMostRecentQuizDateOrToday(getQuizById(quizzes, initialQuizId)),
    }));
    const [photoUris, setPhotoUris] = useState([]);
    const [error, setError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const logIdRef = useRef(null);

    const selectedQuiz = getQuizById(quizzes, selectedQuizId);
    const recentQuizDates = getRecentQuizDates(selectedQuiz, RECENT_QUIZ_DATES_SHOWN);
    const selectedQuizDays = selectedQuiz?.days ?? [];
    const quizDropdownText = formatQuizDropdownText(selectedQuiz, isNamingOwnQuiz);

    function changeField(fieldName, value) {
        setFields((currentFields) => ({...currentFields, [fieldName]: value}));
    }

    function selectQuizAndLatestDate(quizId) {
        setSelectedQuizId(quizId);
        setIsNamingOwnQuiz(false);
        changeField('date', getMostRecentQuizDateOrToday(getQuizById(quizzes, quizId)));
    }

    function selectNameYourOwn() {
        setSelectedQuizId(null);
        setIsNamingOwnQuiz(true);
    }

    async function pickAndAddPhotos(source) {
        try {
            const imageUris = await pickPhotos(source);
            setPhotoUris((currentUris) => [...currentUris, ...imageUris]);
        } catch (photoError) {
            console.warn('Could not add photos', photoError);
            setError(getPhotoErrorMessage(photoError));
        }
    }

    function removePickedPhoto(photoUri) {
        setPhotoUris((currentUris) => currentUris.filter((uri) => uri !== photoUri));
    }

    async function uploadPhotosAndSaveLog(log) {
        logIdRef.current ??= generateNewLogId(userId);
        await uploadLogPhotos(userId, logIdRef.current, photoUris);
        await saveLogAndRating(userId, logIdRef.current, log);
    }

    async function validateAndSaveLog() {
        const log = buildLogFromFormFields({quiz: selectedQuiz, ...fields});
        const validationError = getLogValidationError(log);
        if (validationError) {
            setError(validationError);
            return;
        }

        setError(null);
        setIsSaving(true);
        try {
            await uploadPhotosAndSaveLog(log);
            onSaved();
        } catch (saveError) {
            console.warn('Could not save log', saveError);
            setError(getSaveErrorMessage(saveError));
            setIsSaving(false);
        }
    }

    return {
        quizzes,
        selectedQuiz,
        selectedQuizDays,
        quizDropdownText,
        recentQuizDates,
        isNamingOwnQuiz,
        fields,
        changeField,
        selectQuizAndLatestDate,
        selectNameYourOwn,
        photoUris,
        pickAndAddPhotos,
        removePickedPhoto,
        validateAndSaveLog,
        error,
        isSaving,
    };
}
