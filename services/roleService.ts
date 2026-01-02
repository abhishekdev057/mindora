import AsyncStorage from '@react-native-async-storage/async-storage';

const ROLE_KEY = 'MINDORA_ROLE';

export type Role = 'dominator' | 'target' | null;

export const RoleService = {
    async setRole(role: Role) {
        if (role === null) {
            await AsyncStorage.removeItem(ROLE_KEY);
        } else {
            await AsyncStorage.setItem(ROLE_KEY, role);
        }
    },

    async getRole(): Promise<Role> {
        const role = await AsyncStorage.getItem(ROLE_KEY);
        return role as Role;
    }
};
