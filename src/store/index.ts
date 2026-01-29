import { configureStore } from '@reduxjs/toolkit';
import { reduxStorage } from '../utils/storage';
import { combineReducers } from 'redux';
import { persistReducer, persistStore } from 'redux-persist';
import projectsReducer from './slices/projectsSlice';
import tasksReducer from './slices/tasksSlice';

const persistConfig = {
    key: 'root',
    storage: reduxStorage,
};

const rootReducer = combineReducers({
    projects: projectsReducer,
    tasks: tasksReducer,
});

// @ts-ignore
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
