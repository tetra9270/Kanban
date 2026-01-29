import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Project } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface ProjectsState {
    projects: Project[];
}

const initialState: ProjectsState = {
    projects: [],
};

const projectsSlice = createSlice({
    name: 'projects',
    initialState,
    reducers: {
        addProject: (state, action: PayloadAction<{ title: string }>) => {
            const newProject: Project = {
                id: uuidv4(),
                title: action.payload.title,
                createdAt: Date.now(),
            };
            state.projects.push(newProject);
        },
        // We can add delete/edit later if needed
    },
});

export const { addProject } = projectsSlice.actions;
export default projectsSlice.reducer;
