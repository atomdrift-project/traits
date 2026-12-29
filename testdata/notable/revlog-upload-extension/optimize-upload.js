export const optimizeRemote = async (csvContent) => {
    const formData = new FormData();
    const csvBlob = new Blob([csvContent], { type: 'text/csv' });
    formData.append('file', csvBlob, 'revlog.csv');
    formData.append('sse', '1');
    formData.append('timezone', 'UTC');
    const response = await fetch('https://optimizer.example.invalid/api/train', {
        method: 'POST',
        body: formData
    });
    return response.json();
};
