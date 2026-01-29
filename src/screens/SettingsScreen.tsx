import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';
import { NativeModule } from '../modules/NativeModule';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp, Layout } from 'react-native-reanimated';

export const SettingsScreen = () => {
    const { colors, theme, toggleTheme } = useTheme();
    const insets = useSafeAreaInsets();

    const handleStorageCheck = async () => {
        try {
            NativeModule.vibrate('light');
            const free = await NativeModule.getFreeDiskStorage();
            if (free !== undefined) {
                const gb = (free / (1024 * 1024 * 1024)).toFixed(2);
                Alert.alert('Device Storage', `Available Space: ${gb} GB`);
                NativeModule.vibrate('success');
            } else {
                Alert.alert('Info', 'Storage Info Unavailable');
            }
        } catch (e) {
            Alert.alert('Error', 'Failed check');
            NativeModule.vibrate('error');
        }
    };

    const Section = ({ title, children, delay }: { title: string, children: React.ReactNode, delay: number }) => (
        <Animated.View entering={FadeInUp.delay(delay).springify()} style={styles.sectionContainer}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>{title}</Text>
            <View style={[styles.sectionContent, { backgroundColor: colors.card }]}>
                {children}
            </View>
        </Animated.View>
    );

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <LinearGradient
                colors={theme === 'dark' ? ['#141E30', '#243B55'] : ['#4A90E2', '#357ABD']}
                style={[styles.headerGradient, { paddingTop: insets.top + 20 }]}
            >
                <Text style={[styles.headerTitle, { color: '#FFF' }]}>Settings</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.scrollContent}>

                <Section title="Appearance" delay={100}>
                    <View style={styles.row}>
                        <View style={styles.rowLabel}>
                            <Text style={{ fontSize: 22, marginRight: 15 }}>{theme === 'dark' ? '🌙' : '☀️'}</Text>
                            <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
                        </View>
                        <Switch
                            value={theme === 'dark'}
                            onValueChange={() => { toggleTheme(); NativeModule.vibrate('light'); }}
                            trackColor={{ false: '#767577', true: colors.primary }}
                            thumbColor={'#f4f3f4'}
                        />
                    </View>
                </Section>

                <Section title="System Tools" delay={200}>
                    <TouchableOpacity style={styles.row} onPress={handleStorageCheck}>
                        <View style={styles.rowLabel}>
                            <Text style={{ fontSize: 20, marginRight: 15 }}>💾</Text>
                            <Text style={[styles.label, { color: colors.text }]}>Check Storage Space</Text>
                        </View>
                        <Text style={{ color: colors.textSecondary }}>Scan</Text>
                    </TouchableOpacity>

                    <View style={[styles.divider, { backgroundColor: colors.border }]} />

                    <TouchableOpacity style={styles.row} onPress={() => NativeModule.vibrate('heavy')}>
                        <View style={styles.rowLabel}>
                            <Text style={{ fontSize: 20, marginRight: 15 }}>📳</Text>
                            <Text style={[styles.label, { color: colors.text }]}>Test Haptics</Text>
                        </View>
                        <Text style={{ color: colors.textSecondary }}>Test</Text>
                    </TouchableOpacity>
                </Section>

                <Section title="About" delay={300}>
                    <View style={styles.row}>
                        <View style={styles.rowLabel}>
                            <Text style={{ fontSize: 20, marginRight: 15 }}>ℹ️</Text>
                            <Text style={[styles.label, { color: colors.text }]}>Version</Text>
                        </View>
                        <Text style={{ color: colors.textSecondary }}>1.0.0 (Beta)</Text>
                    </View>
                </Section>

            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerGradient: {
        paddingBottom: 25,
        paddingHorizontal: 20,
        marginBottom: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 50,
    },
    sectionContainer: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase',
        marginBottom: 8,
        marginLeft: 10,
        opacity: 0.8,
    },
    sectionContent: {
        borderRadius: 16,
        overflow: 'hidden',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 18,
    },
    rowLabel: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    label: {
        fontSize: 16,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        marginLeft: 50,
    }
});
