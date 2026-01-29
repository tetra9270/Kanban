import React, { useCallback, useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, Text, TouchableOpacity, TextInput, Modal, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAppDispatch, useAppSelector } from '../hooks/store';
import { addProject } from '../store/slices/projectsSlice';
import { ProjectCard } from '../components/ProjectCard';
import { RootStackParamList } from '../navigation/types';
import { fakeSyncServer } from '../services/api';
import { useTheme } from '../hooks/useTheme';
import { NativeModule } from '../modules/NativeModule';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp, Layout } from 'react-native-reanimated';

type NavigationProp = StackNavigationProp<RootStackParamList, 'ProjectList'>;

export const ProjectListScreen = () => {
    const { colors, theme, toggleTheme } = useTheme();
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<NavigationProp>();

    const dispatch = useAppDispatch();
    const projects = useAppSelector(state => state.projects.projects);
    const tasks = useAppSelector(state => state.tasks.tasks);

    const [searchQuery, setSearchQuery] = useState('');
    const [isModalVisible, setModalVisible] = useState(false);
    const [newProjectTitle, setNewProjectTitle] = useState('');

    useEffect(() => {
        fakeSyncServer({ projects, tasks });
    }, []);

    const getProjectStats = useCallback((projectId: string) => {
        const projectTasks = tasks.filter(t => t.projectId === projectId);
        const completed = projectTasks.filter(t => t.status === 'done').length;
        return { total: projectTasks.length, completed };
    }, [tasks]);

    const filteredProjects = projects.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddProject = () => {
        if (newProjectTitle.trim()) {
            dispatch(addProject({ title: newProjectTitle.trim() }));
            setNewProjectTitle('');
            setModalVisible(false);
            NativeModule.vibrate('success');
            fakeSyncServer({ projects });
        }
    };

    const renderItem = useCallback(({ item, index }: { item: any, index: number }) => {
        const stats = getProjectStats(item.id);
        return (
            <Animated.View entering={FadeInDown.delay(index * 100).springify()} layout={Layout.springify()}>
                <ProjectCard
                    title={item.title}
                    totalTasks={stats.total}
                    completedTasks={stats.completed}
                    onPress={() => navigation.navigate('KanbanBoard', { projectId: item.id, title: item.title })}
                />
            </Animated.View>
        );
    }, [getProjectStats, navigation]);

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <LinearGradient
                colors={theme === 'dark' ? ['#141E30', '#243B55'] : ['#4A90E2', '#357ABD']}
                style={[styles.headerGradient, { paddingTop: insets.top + 20 }]}
            >
                <View style={styles.headerRow}>
                    <Text style={[styles.headerTitle, { color: '#FFF' }]}>KanbanCraft</Text>
                    <View style={styles.headerIcons}>
                        <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
                            <Text style={{ fontSize: 20 }}>{theme === 'light' ? '🌙' : '☀️'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.searchContainer}>
                    <TextInput
                        style={[styles.searchInput, { backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.2)', color: '#FFF' }]}
                        placeholder="Search Projects..."
                        placeholderTextColor="rgba(255,255,255,0.7)"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </LinearGradient>

            <FlatList
                data={filteredProjects}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                            {searchQuery ? 'No matching projects.' : 'No projects yet. Create one!'}
                        </Text>
                    </View>
                }
            />

            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { setModalVisible(true); NativeModule.vibrate('light'); }}
            >
                <LinearGradient
                    colors={['#4A90E2', '#357ABD']}
                    style={styles.fab}
                >
                    <Text style={styles.fabText}>+</Text>
                </LinearGradient>
            </TouchableOpacity>

            <Modal
                visible={isModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
            >
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
                    <Animated.View entering={FadeInUp.springify()} style={[styles.modalContent, { backgroundColor: colors.card }]}>
                        <Text style={[styles.modalTitle, { color: colors.text }]}>New Project</Text>
                        <TextInput
                            style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.background }]}
                            placeholder="Project Title"
                            placeholderTextColor={colors.textSecondary}
                            value={newProjectTitle}
                            onChangeText={setNewProjectTitle}
                            autoFocus
                        />
                        <View style={styles.modalButtons}>
                            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.cancelButton}>
                                <Text style={[styles.cancelButtonText, { color: colors.textSecondary }]}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={handleAddProject} style={[styles.addButton, { backgroundColor: colors.primary }]}>
                                <Text style={styles.addButtonText}>Create</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                </KeyboardAvoidingView>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerGradient: {
        paddingBottom: 20,
        marginBottom: 10,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 5,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 15,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    headerIcons: {
        flexDirection: 'row',
        gap: 15,
    },
    iconButton: {
        padding: 8,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
    },
    searchContainer: {
        paddingHorizontal: 20,
    },
    searchInput: {
        padding: 12,
        borderRadius: 12,
        fontSize: 16,
    },
    listContent: {
        padding: 20,
        paddingBottom: 100,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        fontSize: 16,
    },
    fab: {
        position: 'absolute',
        bottom: 40,
        right: 30,
        width: 70,
        height: 70,
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 15,
        shadowColor: '#4A90E2',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
        zIndex: 100,
    },
    fabText: {
        color: '#FFF',
        fontSize: 36,
        fontWeight: '300',
        marginTop: -4
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        borderRadius: 20,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 10,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        marginBottom: 24,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 12,
    },
    cancelButton: {
        padding: 12,
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '600',
    },
    addButton: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
    },
    addButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
