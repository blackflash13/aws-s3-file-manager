const API_BASE = '/api/files';

export async function fetchFiles(limit = 50, continuationToken = null) {
    const url = continuationToken
        ? `${API_BASE}?limit=${limit}&continuationToken=${encodeURIComponent(continuationToken)}`
        : `${API_BASE}?limit=${limit}`;

    const response = await fetch(url);
    return response.json();
}

export async function uploadFile(file) {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(API_BASE, {
        method: 'POST',
        body: formData,
    });

    return response.json();
}

export async function deleteFile(key) {
    const response = await fetch(`${API_BASE}/${key}`, {
        method: 'DELETE',
    });

    return response.json();
}

export async function bulkDeleteFiles(keys) {
    const response = await fetch(`${API_BASE}/bulk-delete`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ keys }),
    });

    return response.json();
}
