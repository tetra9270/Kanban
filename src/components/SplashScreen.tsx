import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, runOnJS, FadeInUp } from 'react-native-reanimated';

interface SplashScreenProps {
    onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
    const opacity = useSharedValue(1);

    // Simulate loading or wait for animation
    useEffect(() => {
        // In real app, we might wait for asset loading here
        const timer = setTimeout(() => {
            opacity.value = withTiming(0, { duration: 500 }, (finished) => {
                if (finished) {
                    runOnJS(onFinish)();
                }
            });
        }, 3000); // 3 seconds splash

        return () => clearTimeout(timer);
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    // Note: Replace source with a valid local Lottie JSON file or remote URL for demo.
    // I will use a placeholder or remote sample for "runnable" code if local asset missing.
    // Here I assume an asset exists at assets/splash.json or I use a sample remote.

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            <LottieView
                source={require('../../assets/splash.json')} // User needs to provide this or I'll download one?
                autoPlay
                loop={false}
                style={{ width: 350, height: 350 }}
            />
            <Animated.Text
                entering={FadeInUp.delay(300).springify()}
                style={styles.text}
            >
                Kanban
            </Animated.Text>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
    },
    text: {
        marginTop: 20,
        fontSize: 42,
        fontWeight: 'bold',
        color: '#4D92FF', // Electric Blue to match computer animation
        letterSpacing: 2,
    }
});
