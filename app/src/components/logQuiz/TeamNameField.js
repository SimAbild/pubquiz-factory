import {Text, TextInput, View} from 'react-native';
import {COLORS} from '../../constants/colors';
import {MAX_TEAM_NAME_LENGTH} from '../../constants/logbook';
import {fieldStyles} from './fieldStyles';

export default function TeamNameField({teamName, onChangeTeamName}) {
    return (
        <View style={fieldStyles.field}>
            <Text style={fieldStyles.label}>Team name</Text>
            <TextInput
                style={fieldStyles.input}
                placeholder="Your team"
                placeholderTextColor={COLORS.mutedText}
                value={teamName}
                onChangeText={onChangeTeamName}
                maxLength={MAX_TEAM_NAME_LENGTH}
            />
        </View>
    );
}
