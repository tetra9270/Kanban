import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task, TaskStatus } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface TasksState {
    tasks: Task[];
}

const initialState: TasksState = {
    tasks: [],
};

const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        addTask: (state, action: PayloadAction<Omit<Task, 'id' | 'createdAt' | 'order'> & { projectId: string }>) => {
            // Find max order in the target column to append
            const columnTasks = state.tasks.filter(
                t => t.projectId === action.payload.projectId && t.status === action.payload.status
            );
            const maxOrder = columnTasks.length > 0 ? Math.max(...columnTasks.map(t => t.order)) : -1;

            const newTask: Task = {
                id: uuidv4(),
                createdAt: Date.now(),
                order: maxOrder + 1,
                ...action.payload,
            };
            state.tasks.push(newTask);
        },
        updateTask: (state, action: PayloadAction<Partial<Task> & { id: string }>) => {
            const index = state.tasks.findIndex(t => t.id === action.payload.id);
            if (index !== -1) {
                state.tasks[index] = { ...state.tasks[index], ...action.payload };
            }
        },
        deleteTask: (state, action: PayloadAction<string>) => {
            state.tasks = state.tasks.filter(t => t.id !== action.payload);
        },
        moveTask: (state, action: PayloadAction<{ id: string; newStatus: TaskStatus; newOrder: number }>) => {
            const { id, newStatus, newOrder } = action.payload;
            const task = state.tasks.find(t => t.id === id);
            if (!task) return;

            const oldStatus = task.status;
            const oldOrder = task.order;

            // Logic to reorder
            // 1. Remove from old position (conceptually)
            // 2. Insert into new position

            // If status changed
            if (oldStatus !== newStatus) {
                // Shift up tasks in old column that were below
                state.tasks.forEach(t => {
                    if (t.projectId === task.projectId && t.status === oldStatus && t.order > oldOrder) {
                        t.order -= 1;
                    }
                });

                // Shift down tasks in new column that are at or below newOrder
                state.tasks.forEach(t => {
                    if (t.projectId === task.projectId && t.status === newStatus && t.order >= newOrder) {
                        t.order += 1;
                    }
                });

                task.status = newStatus;
                task.order = newOrder;
            } else {
                // Reordering within same column
                if (oldOrder === newOrder) return;

                const isMovingDown = newOrder > oldOrder;

                state.tasks.forEach(t => {
                    if (t.projectId === task.projectId && t.status === oldStatus && t.id !== id) {
                        if (isMovingDown) {
                            if (t.order > oldOrder && t.order <= newOrder) {
                                t.order -= 1;
                            }
                        } else {
                            if (t.order < oldOrder && t.order >= newOrder) {
                                t.order += 1;
                            }
                        }
                    }
                });
                task.order = newOrder;
            }
        },
        setTasks: (state, action: PayloadAction<Task[]>) => {
            state.tasks = action.payload;
        }
    },
});

export const { addTask, updateTask, deleteTask, moveTask, setTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
