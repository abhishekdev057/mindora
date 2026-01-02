import { Stack } from 'expo-router';

export default function DominatorLayout() {
    return (
        <Stack screenOptions={{
            headerStyle: { backgroundColor: '#1a1a1a' },
            headerTintColor: '#fff',
            headerTitle: 'Dominator'
        }}>
            <Stack.Screen name="dashboard" options={{ title: 'Overview' }} />
        </Stack>
    );
}
