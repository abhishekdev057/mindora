import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { RoleService, Role } from '../services/roleService';

export default function LandingScreen() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkRole();
    }, []);

    const checkRole = async () => {
        try {
            const role = await RoleService.getRole();
            if (role === 'dominator') {
                router.replace('/(dominator)/dashboard');
            } else if (role === 'target') {
                router.replace('/(target)/setup');
            } else {
                setLoading(false);
            }
        } catch (e) {
            setLoading(false);
        }
    };

    const selectRole = async (role: Role) => {
        await RoleService.setRole(role);
        if (role === 'dominator') {
            router.replace('/(dominator)/dashboard');
        } else {
            router.replace('/(target)/setup');
        }
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#fff" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mindora</Text>
            <Text style={styles.subtitle}>Select your role</Text>

            <View style={styles.roleContainer}>
                <Pressable
                    style={styles.card}
                    onPress={() => selectRole('dominator')}
                >
                    <Text style={styles.cardTitle}>Dominator</Text>
                    <Text style={styles.cardDesc}>Parental Control Center</Text>
                </Pressable>

                <Pressable
                    style={styles.card}
                    onPress={() => selectRole('target')}
                >
                    <Text style={styles.cardTitle}>Target</Text>
                    <Text style={styles.cardDesc}>Child Device</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0a0a0a',
    },
    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: '#888',
        marginBottom: 50,
    },
    roleContainer: {
        width: '100%',
        paddingHorizontal: 20,
        gap: 20,
    },
    card: {
        backgroundColor: '#1a1a1a',
        padding: 30,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#333',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 24,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 8,
    },
    cardDesc: {
        fontSize: 14,
        color: '#666',
    }
});
