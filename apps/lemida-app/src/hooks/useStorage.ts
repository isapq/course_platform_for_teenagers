
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { 
    uploadStorageFile,
    listStorageFiles,
    generateStorageFileSignedUrl,
    deleteStorageFile,
} from "@/services/storage";

// Listar arquivos armazenados em uma pasta
export function useListStorageFiles(folderPath = "") {
    return useQuery({
        queryKey: ["storageFiles", folderPath],
        queryFn: () => listStorageFiles(folderPath),
    });
}

// Enviar um arquivo para o armazenamento
export function useUploadStorageFile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            file,
            filePath,
        }: {
            file: File;
            filePath: string;
        }) => uploadStorageFile(file, filePath),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["storageFiles"],
            });
        },
    });
}

// Gerar um link temporário para acessar um arquivo privado
export function useGenerateStorageFileSignedUrl() {
    return useMutation({
        mutationFn: (filePath: string) =>
            generateStorageFileSignedUrl(filePath),
    });
}

// Excluir um arquivo do armazenamento
export function useDeleteStorageFile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (filePath: string) =>
            deleteStorageFile(filePath),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["storageFiles"],
            });
        },
    });
}
