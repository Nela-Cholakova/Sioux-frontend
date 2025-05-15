const API_URL = "http://localhost:8080"

export async function getUserPackages(id) {
    try {
        const response = await fetch(`${API_URL}/users/${id}/packages`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        return {
            sentPackages: data.sentPackages,
            receivedPackages: data.receivedPackages,
            userName: data.userName
        };

    } catch (error) {
        console.error("Failed to fetch user packages:", error);
        return null;
    }
}
