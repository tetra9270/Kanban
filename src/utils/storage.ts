import AsyncStorage from '@react-native-async-storage/async-storage';

// Export AsyncStorage directly as it satisfies the Storage interface for redux-persist
export const reduxStorage = AsyncStorage;
