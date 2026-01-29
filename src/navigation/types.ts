export type RootStackParamList = {
    MainTabs: undefined;
    ProjectList: undefined;
    KanbanBoard: { projectId: string; title: string };
    TaskDetails: { taskId?: string; projectId?: string; initialStatus?: 'todo' | 'in-progress' | 'done' };
};
