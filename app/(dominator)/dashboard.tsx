import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { RoleService } from '../../services/roleService';
import { BlurView } from 'expo-blur';
import { ArrowUpRight, MapPin, Activity, Shield, LogOut } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function Dashboard() {
    const router = useRouter();

    const logout = async () => {
        await RoleService.setRole(null);
        router.replace('/');
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Command Center</Text>
                        <Text style={styles.status}>System Active • Monitoring</Text>
                    </View>
                    <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
                        <LogOut size={20} color="#ef4444" />
                    </TouchableOpacity>
                </View>

                <View style={styles.grid}>
                    {/* Main Status Card */}
                    <View style={[styles.card, styles.colSpan2]}>
                        <View style={styles.cardHeader}>
                            <Activity size={24} color="#10b981" />
                            <Text style={styles.cardTitle}>Target Status</Text>
                        </View>
                        <Text style={styles.mainStat}>Online</Text>
                        <Text style={styles.subStat}>Latency: 24ms</Text>
                    </View>

                    {/* Location Card */}
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <MapPin size={24} color="#3b82f6" />
                            <Text style={styles.cardTitle}>Location</Text>
                        </View>
                        <Text style={styles.statValue}>Home</Text>
                        <Text style={styles.statLabel}>Since 2h ago</Text>
                    </View>

                    {/* Security Card */}
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Shield size={24} color="#f59e0b" />
                            <Text style={styles.cardTitle}>Security</Text>
                        </View>
                        <Text style={styles.statValue}>Safe</Text>
                        <Text style={styles.statLabel}>No threats</Text>
                    </View>

                    {/* App Usage Placeholder */}
                    <View style={[styles.card, styles.colSpan2]}>
                        <View style={styles.cardHeader}>
                            <ArrowUpRight size={24} color="#8b5cf6" />
                            <Text style={styles.cardTitle}>Recent Activity</Text>
                        </View>
                        <View style={styles.activityRow}>
                            <Text style={styles.activityName}>Instagram</Text>
                            <Text style={styles.activityTime}>24m ago</Text>
                        </View>
                        <View style={styles.activityRow}>
                            <Text style={styles.activityName}>WhatsApp</Text>
                            <Text style={styles.activityTime}>1h ago</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505',
    },
    scrollContent: {
        padding: 20,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    greeting: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
    },
    status: {
        fontSize: 14,
        color: '#10b981',
        marginTop: 4,
    },
    logoutBtn: {
        padding: 10,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderRadius: 50,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 15,
    },
    card: {
        backgroundColor: '#111',
        borderRadius: 20,
        padding: 20,
        width: (width - 55) / 2, // 2 columns with gap
        borderWidth: 1,
        borderColor: '#222',
    },
    colSpan2: {
        width: '100%',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 15,
    },
    cardTitle: {
        color: '#888',
        fontSize: 14,
        fontWeight: '600',
    },
    mainStat: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
    },
    subStat: {
        color: '#666',
        marginTop: 5,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    statLabel: {
        color: '#666',
        fontSize: 12,
        marginTop: 4,
    },
    activityRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    activityName: {
        color: '#ddd',
        fontSize: 16,
    },
    activityTime: {
        color: '#666',
    }
});
