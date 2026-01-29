import React, { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, runOnJS } from 'react-native-reanimated';
import { BoardContext } from '../screens/BoardContext';
import { useNavigation } from '@react-navigation/native';

interface DraggableTaskProps {
    id: string;
    projectId: string;
    children: React.ReactNode;
}

export const DraggableTask: React.FC<DraggableTaskProps> = ({ id, projectId, children }) => {
    const { onDropTask } = useContext(BoardContext);
    const navigation = useNavigation<any>(); // Simplified type

    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const isDragging = useSharedValue(false);
    const zIndex = useSharedValue(1);

    const context = useSharedValue({ x: 0, y: 0 });

    const pan = Gesture.Pan()
        .activateAfterLongPress(200)
        .onStart(() => {
            context.value = { x: translateX.value, y: translateY.value };
            isDragging.value = true;
            zIndex.value = 100;
        })
        .onUpdate((event) => {
            translateX.value = event.translationX + context.value.x;
            translateY.value = event.translationY + context.value.y;
        })
        .onEnd((event) => {
            isDragging.value = false;
            const absoluteX = event.absoluteX;
            const absoluteY = event.absoluteY;

            runOnJS(onDropTask)(id, absoluteX, absoluteY);

            translateX.value = withSpring(0);
            translateY.value = withSpring(0);
            zIndex.value = 1;
        });

    // Tap gesture to open
    const tap = Gesture.Tap().onEnd(() => {
        runOnJS(navigation.navigate)('TaskDetails', { taskId: id, projectId });
    });

    const composed = Gesture.Race(pan, tap); // Or logical exclusion? Pan takes priority if moved.
    // Actually, standard Pan might capture Tap. 
    // Let's rely on short press vs long press or just drag immediately.
    // Requirement says "Tasks can be dragged". Usually long press is better for lists.
    // But a Pan works too.

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateX: translateX.value },
                { translateY: translateY.value },
                { scale: isDragging.value ? 1.05 : 1 },
            ],
            zIndex: zIndex.value,
            opacity: isDragging.value ? 0.9 : 1,
        };
    });

    return (
        <GestureDetector gesture={pan}>
            <Animated.View style={[styles.container, animatedStyle]}>
                <GestureDetector gesture={tap}>
                    <View>{children}</View>
                </GestureDetector>
            </Animated.View>
        </GestureDetector>
    );
};

// Refined gesture logic:
// Passing "tap" inside might conflict. 
// A better way is: Tap on child content triggers nav, but dragging triggers pan.
// I'll stick to a simple TouchableOpacity inside that only fires if not dragged?
// Actually, `Gesture.Pan().activateAfterLongPress(200)` is safer for scrolling lists.
// Let's try long press to drag.

const styles = StyleSheet.create({
    container: {
        marginBottom: 10,
    },
});
