import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { useAppDispatch, useAppSelector } from '../hooks/store';
import { addTask, updateTask, deleteTask } from '../store/slices/tasksSlice';
import * as ImagePicker from 'expo-image-picker';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { fakeSyncServer } from '../services/api';
import { useTheme } from '../hooks/useTheme';

type TaskDetailsRouteProp = RouteProp<RootStackParamList, 'TaskDetails'>;

export const TaskDetailsScreen = () => {
    const route = useRoute<TaskDetailsRouteProp>();
    const navigation = useNavigation();
    const dispatch = useAppDispatch();
    const { taskId, projectId, initialStatus } = route.params;
    const { colors } = useTheme();

    const task = useAppSelector(state =>
        taskId ? state.tasks.tasks.find(t => t.id === taskId) : null
    );

    const [title, setTitle] = useState(task?.title || '');
    const [description, setDescription] = useState(task?.description || '');
    const [status, setStatus] = useState(task?.status || initialStatus || 'todo');
    const [imageUri, setImageUri] = useState(task?.imageUri);

    const opacity = useSharedValue(0);

    useEffect(() => {
        opacity.value = withTiming(1, { duration: 500 });
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    const handleSave = () => {
        if (!title.trim()) {
            Alert.alert('Error', 'Title is required');
            return;
        }

        if (taskId) {
            dispatch(updateTask({
                id: taskId,
                title,
                description,
                status: status as any,
                imageUri,
            }));
        } else if (projectId) {
            dispatch(addTask({
                projectId,
                title,
                description,
                status: status as any,
                imageUri,
            }));
        }

        fakeSyncServer({});
        navigation.goBack();
    };

    const handleDelete = () => {
        if (taskId) {
            Alert.alert('Delete Task', 'Are you sure?', [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        dispatch(deleteTask(taskId));
                        fakeSyncServer({});
                        navigation.goBack();
                    }
                }
            ]);
        }
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 0.5,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
        }
    };

    const styles = getStyles(colors);

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.label}>Title</Text>
                <TextInput
                    style={styles.input}
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Task Title"
                    placeholderTextColor={colors.textSecondary}
                />

                <Text style={styles.label}>Description</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Description"
                    placeholderTextColor={colors.textSecondary}
                    multiline
                />

                <Text style={styles.label}>Status</Text>
                <View style={styles.statusContainer}>
                    {['todo', 'in-progress', 'done'].map((s) => (
                        <TouchableOpacity
                            key={s}
                            style={[
                                styles.statusOption,
                                status === s && { backgroundColor: colors.primary }
                            ]}
                            onPress={() => setStatus(s as any)}
                        >
                            <Text style={[styles.statusText, status === s && { color: '#FFF' }]}>
                                {s.replace('-', ' ').toUpperCase()}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>Attachment</Text>
                <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
                    <Text style={styles.imageButtonText}>{imageUri ? 'Change Image' : 'Upload Image'}</Text>
                </TouchableOpacity>

                {imageUri && (
                    <Image source={{ uri: imageUri }} style={styles.thumbnail} />
                )}

                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveButtonText}>Save Task</Text>
                </TouchableOpacity>

                {taskId && (
                    <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                        <Text style={styles.deleteButtonText}>Delete Task</Text>
                    </TouchableOpacity>
                )}
            </ScrollView>
        </Animated.View>
    );
};

const getStyles = (colors: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: 20,
    },
    label: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 8,
        marginTop: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: colors.card,
        color: colors.text,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    statusContainer: {
        flexDirection: 'row',
        gap: 10,
    },
    statusOption: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        backgroundColor: colors.card,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    imageButton: {
        marginTop: 8,
        padding: 12,
        borderWidth: 1,
        borderColor: colors.primary,
        borderRadius: 8,
        alignItems: 'center',
        borderStyle: 'dashed',
    },
    imageButtonText: {
        color: colors.primary,
        fontWeight: '600',
    },
    thumbnail: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        marginTop: 12,
        resizeMode: 'cover',
    },
    saveButton: {
        marginTop: 40,
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    deleteButton: {
        marginTop: 16,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.danger,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    deleteButtonText: {
        color: colors.danger,
        fontWeight: 'bold',
        fontSize: 16,
    },
});
