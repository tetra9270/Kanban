import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppSelector } from '../hooks/store';
import { useTheme } from '../hooks/useTheme';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInRight, Layout } from 'react-native-reanimated';
import { NativeModule } from '../modules/NativeModule';

export const MyTasksScreen = () => {
    const { colors, theme } = useTheme();
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

    const [filter, setFilter] = useState<'all' | 'todo' | 'in-progress' | 'done'>('all');

    const tasks = useAppSelector(state => state.tasks.tasks);
    const sortedTasks = [...tasks].reverse();

    const filteredTasks = filter === 'all'
        ? sortedTasks
        : sortedTasks.filter(t => t.status === filter);

    const renderItem = ({ item, index }: { item: any, index: number }) => (
        <Animated.View entering={FadeInRight.delay(index * 50).springify()} layout={Layout.springify()}>
            <TouchableOpacity
                activeOpacity={0.7}
                style={[styles.card, { backgroundColor: colors.card }]}
                onPress={() => navigation.navigate('TaskDetails', { taskId: item.id })}
            >
                <View style={[styles.statusStrip, { backgroundColor: getStatusColor(item.status) }]} />
                <View style={styles.cardContent}>
                    <View style={styles.cardHeader}>
                        <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
                        <Text style={[styles.timeText, { color: colors.textSecondary }]}>Today</Text>
                    </View>
                    {item.description ? (
                        <Text numberOfLines={2} style={[styles.desc, { color: colors.textSecondary }]}>
                            {item.description}
                        </Text>
                    ) : null}
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                        <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );

    const FilterChip = ({ label, value }: { label: string, value: typeof filter }) => (
        <TouchableOpacity
            onPress={() => { setFilter(value); NativeModule.vibrate('light'); }}
            style={[
                styles.chip,
                filter === value && { backgroundColor: colors.primary },
                filter !== value && { backgroundColor: theme === 'dark' ? '#333' : '#E0E0E0' }
            ]}
        >
            <Text style={[
                styles.chipText,
                filter === value ? { color: '#FFF' } : { color: colors.text }
            ]}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <LinearGradient
                colors={theme === 'dark' ? ['#141E30', '#243B55'] : ['#4A90E2', '#357ABD']}
                style={[styles.headerGradient, { paddingTop: insets.top + 20 }]}
            >
                <Text style={[styles.headerTitle, { color: '#FFF' }]}>My Tasks</Text>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{tasks.length} Total Tasks</Text>
            </LinearGradient>

            <View style={styles.filterContainer}>
                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
                    data={[
                        { label: 'All', value: 'all' },
                        { label: 'To Do', value: 'todo' },
                        { label: 'In Progress', value: 'in-progress' },
                        { label: 'Done', value: 'done' },
                    ]}
                    renderItem={({ item }) => <FilterChip label={item.label} value={item.value as any} />}
                />
            </View>

            <FlatList
                data={filteredTasks}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

const getStatusColor = (status: string) => {
    switch (status) {
        case 'todo': return '#FF9500';
        case 'in-progress': return '#4A90E2';
        case 'done': return '#4CD964';
        default: return '#999';
    }
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerGradient: {
        paddingBottom: 20,
        paddingHorizontal: 20,
        marginBottom: 10,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    filterContainer: {
        height: 50,
        marginTop: 5,
        marginBottom: 5,
    },
    chip: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        justifyContent: 'center',
    },
    chipText: {
        fontWeight: '600',
        fontSize: 14,
    },
    list: {
        padding: 20,
    },
    card: {
        borderRadius: 15,
        marginBottom: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
        overflow: 'hidden',
        flexDirection: 'row',
    },
    statusStrip: {
        width: 6,
        height: '100%',
    },
    cardContent: {
        flex: 1,
        padding: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        flex: 1,
        marginRight: 10,
    },
    timeText: {
        fontSize: 12,
    },
    statusBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        marginTop: 10,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    desc: {
        fontSize: 14,
    }
});
