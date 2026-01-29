export const fakeSyncServer = async <T>(localData: T): Promise<T> => {
    console.log('Syncing data to server...');
    return new Promise(resolve => {
        setTimeout(() => {
            console.log('Sync complete');
            resolve(localData);
        }, 1500);
    });
};
