
import { api } from "./api";

export async function uploadStorageFile(
    file: File,
    filePath: string
) {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("filePath", filePath);

    const response = await api.post(
        "/storage/upload-file",
        formData
    );

    if (!response) {
        throw new Error("Erro ao tentar enviar o arquivo para o armazenamento.");
    }

    return response.data;
}

export async function listStorageFiles(folderPath = "") {
    const response = await api.get("/storage/list-files", {
        params: {
            folderPath,
        },
    });

    if (!response) {
        throw new Error("Erro ao tentar listar os arquivos do armazenamento.");
    }

    return response.data;
}

export async function generateStorageFileSignedUrl(filePath: string) {
    const response = await api.post(
        "/storage/generate-signed-url",
        {
            filePath,
        }
    );

    if (!response) {
        throw new Error("Erro ao tentar gerar o link temporário do arquivo.");
    }

    return response.data;
}

export async function deleteStorageFile(filePath: string) {
    const response = await api.delete(
        "/storage/delete-file",
        {
            data: {
                filePath,
            },
        }
    );

    if (!response) {
        throw new Error("Erro ao tentar excluir o arquivo do armazenamento.");
    }

    return response.data;
}
