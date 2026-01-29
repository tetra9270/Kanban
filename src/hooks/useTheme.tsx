import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

type Theme = 'light' | 'dark';

interface ThemeColors {
    background: string;
    card: string;
    text: string;
    textSecondary: string;
    primary: string;
    border: string;
    danger: string;
    success: string;
    warning: string;
    columnBg: string; // Kanban column background
}

const lightColors: ThemeColors = {
    background: '#F5F7FA',
    card: '#FFFFFF',
    text: '#333333',
    textSecondary: '#666666',
    primary: '#4A90E2',
    border: '#EEEEEE',
    danger: '#FF3B30',
    success: '#4CD964',
    warning: '#FF9500',
    columnBg: '#EBECF0',
};

const darkColors: ThemeColors = {
    background: '#1C1C1E',
    card: '#2C2C2E',
    text: '#FFFFFF',
    textSecondary: '#EBEBF5',
    primary: '#4D92FF', // Electric Blue for high contrast pop
    border: '#38383A',
    danger: '#FF453A',
    success: '#32D74B',
    warning: '#FF9F0A',
    columnBg: '#3A3A3C',
};

interface ThemeContextType {
    theme: Theme;
    colors: ThemeColors;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
    theme: 'light',
    colors: lightColors,
    toggleTheme: () => { },
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const systemScheme = useColorScheme();
    const [theme, setTheme] = useState<Theme>(systemScheme || 'light');

    useEffect(() => {
        if (systemScheme) {
            setTheme(systemScheme);
        }
    }, [systemScheme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    const colors = theme === 'light' ? lightColors : darkColors;

    return (
        <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
