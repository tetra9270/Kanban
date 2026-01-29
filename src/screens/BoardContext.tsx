import React, { createContext } from 'react';

export interface LayoutRect {
    x: number;
    y: number;
    width: number;
    height: number;
    status: string;
}

interface BoardContextType {
    registerColumn: (status: string, layout: LayoutRect) => void;
    onDropTask: (taskId: string, absoluteX: number, absoluteY: number) => void;
}

export const BoardContext = createContext<BoardContextType>({
    registerColumn: () => { },
    onDropTask: () => { },
});
