import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

interface ProgressBarProps {
    progress: number; // 0 to 1
    color?: string;
    style?: ViewStyle;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, color = '#4A90E2', style }) => {
    const widthResult = useSharedValue(0);

    useEffect(() => {
        widthResult.value = withTiming(Math.max(0, Math.min(progress, 1)) * 100, { duration: 800 });
    }, [progress]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            width: `${widthResult.value}%`,
        };
    });

    return (
        <View style={[styles.container, style]}>
            <Animated.View style={[styles.bar, { backgroundColor: color }, animatedStyle]} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        overflow: 'hidden',
    },
    bar: {
        height: '100%',
        borderRadius: 4,
    },
});
