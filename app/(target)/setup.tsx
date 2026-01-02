import { View, Text, StyleSheet, TouchableOpacity, Linking, Platform } from 'react-native';
import { Stack } from 'expo-router';

export default function Setup() {
    const openAccessibilitySettings = () => {
        if (Platform.OS === 'android') {
            Linking.sendIntent('android.settings.ACCESSIBILITY_SETTINGS');
        } else {
            alert("On iOS, Screen Time permission flow is different.");
        }
    };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'Device Setup', headerStyle: { backgroundColor: '#000' }, headerTintColor: '#fff' }} />
            <Text style={styles.title}>Target Device</Text>
            <Text style={styles.desc}>
                To enable monitoring features, this device requires Accessibility Service permission.
            </Text>

            <View style={styles.spacer} />

            <TouchableOpacity style={styles.button} onPress={openAccessibilitySettings}>
                <Text style={styles.buttonText}>Enable Accessibility</Text>
            </TouchableOpacity>

            <Text style={styles.note}>
                Find "Mindora" in the list and switch it ON.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0a',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#ef4444',
        marginBottom: 16
    },
    desc: {
        color: '#a1a1aa',
        textAlign: 'center',
        fontSize: 16,
        lineHeight: 24
    },
    spacer: { height: 40 },
    button: {
        backgroundColor: '#ef4444',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center'
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600'
    },
    note: {
        marginTop: 20,
        color: '#52525b',
        fontSize: 14
    }
});
