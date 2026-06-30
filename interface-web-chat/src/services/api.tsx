const OLLAMA_URL = import.meta.env.VITE_API_URL;
const TRITON_URL = import.meta.env.VITE_TRITON_URL;
const USE_TRITON = import.meta.env.VITE_INFERENCE_BACKEND === "triton";

async function sendMessageViaOllama(message: string): Promise<string> {
    const response = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            model: "techcorp-phi3-fin:latest",
            messages: [{ role: "user", content: message }],
            stream: false,
            options: {
                num_predict: 250,
                temperature: 0.4,
                stop: [
                    "Instruction", "instruction", "RÈGLE ABSOLUE",
                    "L'instruction", "Solution :", "Question :",
                    "User:", "Human:", "Assistant:", "\n\n\n",
                ],
            },
        }),
    });

    const data = await response.json();
    console.log("Ollama response:", data);
    return data.message?.content ?? "";
}

async function sendMessageViaTriton(message: string): Promise<string> {
    const response = await fetch(
        `${TRITON_URL}/v2/models/phi35_financial/infer`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                inputs: [
                    {
                        name: "text_input",
                        shape: [1],
                        datatype: "BYTES",
                        data: [message],
                    },
                ],
            }),
        }
    );

    const data = await response.json();
    console.log("Triton response:", data);
    return data.outputs?.[0]?.data?.[0] ?? "";
}

async function sendMessage(message: string): Promise<string> {
    if (USE_TRITON && TRITON_URL) {
        return sendMessageViaTriton(message);
    }
    return sendMessageViaOllama(message);
}

export async function checkApiHealth(): Promise<"ok" | "down"> {
    const url = USE_TRITON && TRITON_URL
        ? `${TRITON_URL}/v2/health/ready`
        : `${OLLAMA_URL}`;

    try {
        const res = await fetch(url);
        return res.ok ? "ok" : "down";
    } catch {
        return "down";
    }
}

export { sendMessage };
