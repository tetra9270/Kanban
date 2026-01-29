import React, { useRef, useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TextInput, TouchableOpacity } from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../hooks/store';
import { moveTask } from '../store/slices/tasksSlice';
import { fakeSyncServer } from '../services/api';
import { BoardContext, LayoutRect } from './BoardContext';
import { DraggableTask } from '../components/DraggableTask';
import { TaskStatus } from '../store/types';
import { RootStackParamList } from '../navigation/types';
import { useTheme } from '../hooks/useTheme';

const BoardTaskCard: React.FC<{ title: string; status: string; colors: any }> = ({ title, status, colors }) => (
    <View style={[styles.taskCard, { backgroundColor: colors.card }]}>
        <Text style={[styles.taskTitle, { color: colors.text }]}>{title}</Text>
        <View style={[styles.statusTag, { backgroundColor: getStatusColor(status) }]}>
            <Text style={styles.statusText}>{status}</Text>
        </View>
    </View>
);

const getStatusColor = (status: string) => {
    switch (status) {
        case 'todo': return '#FF9500';
        case 'in-progress': return '#4A90E2';
        case 'done': return '#4CD964';
        default: return '#999';
    }
};

type BoardRouteProp = RouteProp<RootStackParamList, 'KanbanBoard'>;

export const KanbanBoardScreen = () => {
    const route = useRoute<BoardRouteProp>();
    const navigation = useNavigation<any>();
    const dispatch = useAppDispatch();
    const { projectId, title } = route.params;
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();

    const [searchQuery, setSearchQuery] = useState('');

    // Fix: Select all tasks first, then filter, to avoid new reference warning from Redux
    const allTasks = useAppSelector(state => state.tasks.tasks);

    // Memoize the filtered project tasks
    const tasks = React.useMemo(() =>
        allTasks.filter(t => t.projectId === projectId),
        [allTasks, projectId]
    );

    const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));

    const columnLayouts = useRef<{ [key: string]: LayoutRect }>({});
    const scrollXRef = useRef(0);

    const onScroll = (event: any) => {
        scrollXRef.current = event.nativeEvent.contentOffset.x;
    };

    const registerColumn = useCallback((status: string, layout: LayoutRect) => {
        columnLayouts.current[status] = layout;
    }, []);

    const onDropTask = useCallback((taskId: string, absoluteX: number, absoluteY: number) => {
        const scrollX = scrollXRef.current;
        const xInContent = absoluteX + scrollX;

        let targetStatus: string | null = null;

        // Find column containing x
        Object.values(columnLayouts.current).forEach(col => {
            if (xInContent >= col.x && xInContent <= col.x + col.width) {
                targetStatus = col.status;
            }
        });

        if (targetStatus) {
            const task = tasks.find(t => t.id === taskId);
            if (task && task.status !== targetStatus) {
                dispatch(moveTask({
                    id: taskId,
                    newStatus: targetStatus as TaskStatus,
                    newOrder: 9999
                }));
                fakeSyncServer({});
            }
        }
    }, [tasks, dispatch]);

    const renderColumn = (status: TaskStatus, label: string) => {
        const columnTasks = filteredTasks
            .filter(t => t.status === status)
            .sort((a, b) => a.order - b.order);

        return (
            <View
                style={[styles.column, { backgroundColor: colors.columnBg || 'rgba(0,0,0,0.05)' }]}
                onLayout={(e) => {
                    registerColumn(status, {
                        x: e.nativeEvent.layout.x,
                        y: e.nativeEvent.layout.y,
                        width: e.nativeEvent.layout.width,
                        height: e.nativeEvent.layout.height,
                        status
                    });
                }}
            >
                <View style={[styles.columnHeader, { backgroundColor: colors.columnBg || '#EBECF0', borderBottomColor: getStatusColor(status) }]}>
                    <Text style={[styles.columnTitle, { color: colors.textSecondary }]}>{label}</Text>
                    <Text style={[styles.columnCount, { color: colors.textSecondary }]}>{columnTasks.length}</Text>
                </View>

                <ScrollView contentContainerStyle={styles.columnScroll}>
                    {columnTasks.map(task => (
                        <DraggableTask key={task.id} id={task.id} projectId={projectId}>
                            <BoardTaskCard title={task.title} status={task.status} colors={colors} />
                        </DraggableTask>
                    ))}

                    <TouchableOpacity
                        style={styles.addTaskButton}
                        onPress={() => navigation.navigate('TaskDetails', { projectId, initialStatus: status })}
                    >
                        <Text style={[styles.addTaskText, { color: colors.textSecondary }]}>+ Add Task</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        );
    };

    return (
        <BoardContext.Provider value={{ registerColumn, onDropTask }}>
            <View style={[styles.container, { paddingTop: insets.top, backgroundColor: colors.background }]}>
                <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
                    <Text style={[styles.headerTitle, { color: colors.text }]}>{title}</Text>
                </View>

                <TextInput
                    style={[styles.searchInput, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                    placeholder="Search Tasks..."
                    placeholderTextColor={colors.textSecondary}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />

                <ScrollView
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.boardContent}
                    onScroll={onScroll}
                    scrollEventThrottle={16}
                >
                    {renderColumn('todo', 'To Do')}
                    {renderColumn('in-progress', 'In Progress')}
                    {renderColumn('done', 'Done')}
                </ScrollView>
            </View>
        </BoardContext.Provider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 16,
        borderBottomWidth: 1,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    searchInput: {
        marginHorizontal: 16,
        marginVertical: 10,
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
    },
    boardContent: {
        padding: 10,
    },
    column: {
        width: Dimensions.get('window').width * 0.85,
        marginRight: 10,
        borderRadius: 8,
        height: '80%',
    },
    columnHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 12,
        borderBottomWidth: 3,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    columnTitle: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    columnCount: {
        fontWeight: '600',
    },
    columnScroll: {
        padding: 8,
        paddingBottom: 20,
    },
    taskCard: {
        padding: 12,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    taskTitle: {
        fontSize: 14,
        marginBottom: 6,
    },
    statusTag: {
        alignSelf: 'flex-start',
        paddingVertical: 2,
        paddingHorizontal: 6,
        borderRadius: 4,
    },
    statusText: {
        fontSize: 10,
        color: '#FFF',
        fontWeight: 'bold',
    },
    addTaskButton: {
        marginTop: 8,
        padding: 8,
        alignItems: 'center',
    },
    addTaskText: {
        fontWeight: '600',
    },
});
