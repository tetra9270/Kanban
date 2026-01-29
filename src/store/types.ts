export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Project {
    id: string;
    title: string;
    createdAt: number;
}

export interface Task {
    id: string;
    projectId: string;
    title: string;
    description: string;
    dueDate?: string;
    assignedUser?: string;
    estimatedHours?: number;
    status: TaskStatus;
    order: number; // For ordering within the column
    imageUri?: string; // For uploaded image
    createdAt: number;
}

export interface BoardState {
    columns: {
        [key in TaskStatus]: Task[];
    };
}
