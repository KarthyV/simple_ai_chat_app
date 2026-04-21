export interface Message {
    role: "user" | "assistant";
    content: string;
}

export async function sendMessage(message: string, history: Message[]): Promise<string> {
    try {
        const response = await fetch("http://localhost:8000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ message, history }),
        });
        const data = await response.json();
        return data.reply;
    } catch (error) {
        console.error("Error sending message:", error);
        throw error
    }
}