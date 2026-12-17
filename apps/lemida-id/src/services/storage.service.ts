
import { StorageRepository } from "../repositories/storage.repository.js";

export class StorageService {
    private storageRepository = new StorageRepository();

    async testStorageConnection() {
        const buckets = await this.storageRepository.listBuckets();

        const bucketName = process.env.SUPABASE_BUCKET_NAME;

        const bucketExists = buckets.some(
            (bucket) => bucket.name === bucketName
        );

        if (!bucketExists) {
            throw new Error("Bucket do Supabase não encontrado.");
        }

        return {
            message: "Conexão com o Supabase Storage realizada com sucesso.",
            bucket: bucketName,
        };
    }

    async uploadFile(
        filePath: string,
        file: Buffer,
        contentType: string
    ) {
        if (!filePath.trim()) {
            throw new Error("O caminho do arquivo é obrigatório.");
        }

        if (!file || file.length === 0) {
            throw new Error("O arquivo não pode estar vazio.");
        }

        if (!contentType.trim()) {
            throw new Error("O tipo do arquivo é obrigatório.");
        }

        return this.storageRepository.uploadFile(
            filePath,
            file,
            contentType
        );
    }

    async listFiles(
        folderPath = "",
        limit = 100,
        offset = 0
    ) {
        if (!Number.isInteger(limit) || limit < 1 || limit > 1000) {
            throw new Error("O limite deve estar entre 1 e 1000.");
        }

        if (!Number.isInteger(offset) || offset < 0) {
            throw new Error("O offset não pode ser negativo.");
        }

        return this.storageRepository.listFiles(
            folderPath,
            limit,
            offset
        );
    }

    async createSignedUrl(
        filePath: string,
        expiresInSeconds = 300
    ) {
        if (!filePath.trim()) {
            throw new Error("O caminho do arquivo é obrigatório.");
        }

        if (
            !Number.isInteger(expiresInSeconds) ||
            expiresInSeconds < 1 ||
            expiresInSeconds > 3600
        ) {
            throw new Error(
                "A validade do link deve estar entre 1 e 3600 segundos."
            );
        }

        return this.storageRepository.createSignedUrl(
            filePath,
            expiresInSeconds
        );
    }

    async deleteFile(filePath: string) {
        if (!filePath.trim()) {
            throw new Error("O caminho do arquivo é obrigatório.");
        }

        return this.storageRepository.deleteFile(filePath);
    }
}
