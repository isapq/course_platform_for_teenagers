
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { 
    uploadStorageFile,
    listStorageFiles,
    generateStorageFileSignedUrl,
    deleteStorageFile,
} from "@/services/storage";

export function useListStorageFiles(folderPath = "") {
    return useQuery({
        queryKey: ["storageFiles", folderPath],
        queryFn: () => listStorageFiles(folderPath),
    });
}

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

export function useGenerateStorageFileSignedUrl() {
    return useMutation({
        mutationFn: (filePath: string) =>
            generateStorageFileSignedUrl(filePath),
    });
}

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
