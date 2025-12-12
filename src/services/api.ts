const API_URL = "https://qube-backend.developeradityasharma.workers.dev";

export interface CreateQRResponse {
    short_id: string;
    dynamic_url: string;
    qr_svg: string;
    original_url: string;
}

export interface QRItem {
    id: string; // This is the short_id in the list response
    // The user prompt mentioned "url" in the array sample, 
    // but "original_url" in the create response. 
    // I will support both or assume "url" is the destination.
    url: string;
    // API List response usually just returns {id, url, createdAt, ...}
    createdAt: string;
}

export const createQR = async (destinationUrl: string, token: string): Promise<CreateQRResponse> => {
    const res = await fetch(`${API_URL}/api/qrcodes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ text: destinationUrl })
    });
    if (!res.ok) throw new Error("Generation failed");
    return await res.json();
};

export const updateQR = async (shortId: string, newUrl: string, token: string) => {
    const res = await fetch(`${API_URL}/api/qrcodes/${shortId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ newUrl })
    });
    if (!res.ok) throw new Error("Update failed");
    return await res.json();
};

export const getQRCodes = async (token: string): Promise<QRItem[]> => {
    const res = await fetch(`${API_URL}/api/qrcodes`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });
    if (!res.ok) throw new Error("Failed to fetch Qubes");
    return await res.json();
};

export const resolveQR = async (shortId: string): Promise<{ destination: string }> => {
    const res = await fetch(`${API_URL}/api/resolve/${shortId}`);
    if (!res.ok) throw new Error("Link invalid or expired");
    return await res.json();
}
