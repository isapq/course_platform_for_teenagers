import axios from "axios";

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        // Com responseType "blob", o corpo da resposta de erro também
        // chega como Blob. Converte de volta para JSON para extrair a mensagem.
        if (error.response?.data instanceof Blob) {
            try {
                const text = await error.response.data.text();
                error.response.data = JSON.parse(text);
            } catch {
                // Se não for JSON válido, mantém o corpo como está
            }
        }

        if (error.response?.data?.message) {
            error.message = error.response.data.message;
        }
        return Promise.reject(error);
    }
);
