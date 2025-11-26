const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Generic fetch wrapper
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(error.error || 'Request failed');
    }

    return response.json();
}

// Parks API
export const parksAPI = {
    getAll: () => fetchAPI('/parks'),
    getById: (id: string) => fetchAPI(`/parks/${id}`),
    create: (data: any) => fetchAPI('/parks', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => fetchAPI(`/parks/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => fetchAPI(`/parks/${id}`, {
        method: 'DELETE',
    }),
};

// Animals API
export const animalsAPI = {
    getAll: (parkId?: string) => fetchAPI(`/animals${parkId ? `?park_id=${parkId}` : ''}`),
    getById: (id: string) => fetchAPI(`/animals/${id}`),
    create: (data: any) => fetchAPI('/animals', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => fetchAPI(`/animals/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => fetchAPI(`/animals/${id}`, {
        method: 'DELETE',
    }),
};

// Tourists API
export const touristsAPI = {
    getAll: () => fetchAPI('/tourists'),
    getById: (id: string) => fetchAPI(`/tourists/${id}`),
    create: (data: any) => fetchAPI('/tourists', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => fetchAPI(`/tourists/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => fetchAPI(`/tourists/${id}`, {
        method: 'DELETE',
    }),
};

// Bookings API
export const bookingsAPI = {
    getAll: () => fetchAPI('/bookings'),
    getById: (id: string) => fetchAPI(`/bookings/${id}`),
    create: (data: any) => fetchAPI('/bookings', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => fetchAPI(`/bookings/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => fetchAPI(`/bookings/${id}`, {
        method: 'DELETE',
    }),
};

// Guides API
export const guidesAPI = {
    getAll: (parkId?: string) => fetchAPI(`/guides${parkId ? `?park_id=${parkId}` : ''}`),
    getById: (id: string) => fetchAPI(`/guides/${id}`),
    create: (data: any) => fetchAPI('/guides', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => fetchAPI(`/guides/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => fetchAPI(`/guides/${id}`, {
        method: 'DELETE',
    }),
};

// Upload API
export const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData, // Don't set Content-Type header, browser will set it with boundary
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Upload failed' }));
        throw new Error(error.error || 'Upload failed');
    }

    const data = await response.json();
    return data.imageUrl;
};
