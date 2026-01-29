import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { ProjectListScreen } from '../screens/ProjectListScreen';
import { KanbanBoardScreen } from '../screens/KanbanBoardScreen';
import { TaskDetailsScreen } from '../screens/TaskDetailsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { MyTasksScreen } from '../screens/MyTasksScreen';
import { RootStackParamList } from './types';
import { useTheme } from '../hooks/useTheme';
import { Text } from 'react-native';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
    const { colors, theme } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: colors.card,
                    borderTopColor: colors.border,
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarIcon: ({ color, size }) => {
                    let icon = '❓';
                    if (route.name === 'Projects') icon = '📂';
                    if (route.name === 'My Tasks') icon = '📋';
                    if (route.name === 'Settings') icon = '⚙️';
                    return <Text style={{ fontSize: size }}>{icon}</Text>;
                }
            })}
        >
            <Tab.Screen name="Projects" component={ProjectListScreen} />
            <Tab.Screen name="My Tasks" component={MyTasksScreen} />
            <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator>
    );
};

const linking = {
    prefixes: ['kanbancraft://'],
    config: {
        screens: {
            MainTabs: {
                screens: {
                    Projects: 'projects',
                    'My Tasks': 'tasks',
                    Settings: 'settings',
                },
            },
            KanbanBoard: 'board/:projectId',
            TaskDetails: 'task/:taskId',
        },
    },
};

export const AppNavigator = () => {
    return (
        <NavigationContainer linking={linking}>
            <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
                <Stack.Screen name="MainTabs" component={TabNavigator} />
                <Stack.Screen name="KanbanBoard" component={KanbanBoardScreen} />
                <Stack.Screen
                    name="TaskDetails"
                    component={TaskDetailsScreen}
                    options={{
                        presentation: 'modal',
                        cardStyle: { backgroundColor: 'transparent', opacity: 1 },
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
