
const apiKey = 'AIzaSyDhJ86q6Zno3bmqCP9GW1jAb-V6P8IVMc8';

export const GlobalGeminiModel = {
    generateContent: async (prompt) => {
        try {
            
            const response = await fetch('http://192.168.0.109:3000/api/gen-trip', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt: prompt })
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Server Error: ${response.status} - ${errorText}`);
            }

            const data = await response.json();

            return {
                candidates: [{
                    content: {
                        parts: [{ text: data.text }]
                    }
                }]
            };
        } catch (error) {
            console.error("AI Model Error:", error);
            throw error;
        }
    }
};
