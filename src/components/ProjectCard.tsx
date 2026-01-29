import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ProgressBar } from './ProgressBar';

interface ProjectCardProps {
    title: string;
    totalTasks: number;
    completedTasks: number;
    onPress: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ title, totalTasks, completedTasks, onPress }) => {
    const progress = totalTasks > 0 ? completedTasks / totalTasks : 0;
    const percentage = Math.round(progress * 100);

    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.percentage}>{percentage}%</Text>
            </View>
            <Text style={styles.subtitle}>{completedTasks} of {totalTasks} tasks completed</Text>
            <ProgressBar progress={progress} style={styles.progress} />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    percentage: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4A90E2',
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 12,
    },
    progress: {
        height: 6,
    },
});
