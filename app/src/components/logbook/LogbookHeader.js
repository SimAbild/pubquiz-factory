import {Pressable, StyleSheet, Text, View} from 'react-native';
import LogbookStats from '@/components/logbook/LogbookStats';
import {logOut} from '@/features/account/logic/authService';
import {COLORS} from '@/shared/logic/themeConstants';
import ScreenTitle from '@/shared/ui/ScreenTitle';

export default function LogbookHeader({entries}) {
    return (
        <View style={styles.header}>
            <ScreenTitle
                title="Logbook"
                subtitle="Your quiz nights"
                rightSide={
                    <Pressable onPress={logOut}>
                        <Text style={styles.logOut}>Log out</Text>
                    </Pressable>
                }
            />
            <LogbookStats entries={entries} />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {gap: 14, marginBottom: 4},
    logOut: {fontSize: 14, fontWeight: '600', color: COLORS.primary},
});
