
import { supabase } from "../lib/supabase.js";

export class StorageRepository {
    private readonly bucketName = process.env.SUPABASE_BUCKET_NAME;

    private getBucket() {
        if (!this.bucketName) {
            throw new Error(
                "A variável SUPABASE_BUCKET_NAME não está configurada."
            );
        }

        return supabase.storage.from(this.bucketName);
    }

    async uploadFile(
        filePath: string,
        file: Buffer,
        contentType: string
    ) {
        const { data, error } = await this.getBucket().upload(
            filePath,
            file,
            {
                contentType,
                upsert: false,
            }
        );

        if (error) {
            throw new Error(
                `Erro ao enviar arquivo: ${error.message}`
            );
        }

        return data;
    }

    async listFiles(
        folderPath = "",
        limit = 100,
        offset = 0
    ) {
        const { data, error } = await this.getBucket().list(
            folderPath,
            {
                limit,
                offset,
                sortBy: {
                    column: "name",
                    order: "asc",
                },
            }
        );

        if (error) {
            throw new Error(
                `Erro ao listar arquivos: ${error.message}`
            );
        }

        return data;
    }

    async createSignedUrl(
        filePath: string,
        expiresInSeconds = 300
    ) {
        const { data, error } =
            await this.getBucket().createSignedUrl(
                filePath,
                expiresInSeconds
            );

        if (error) {
            throw new Error(
                `Erro ao gerar URL temporária: ${error.message}`
            );
        }

        return data;
    }

    async deleteFile(filePath: string) {
        const { data, error } = await this.getBucket().remove([
            filePath,
        ]);

        if (error) {
            throw new Error(
                `Erro ao excluir arquivo: ${error.message}`
            );
        }

        return data;
    }

    async listBuckets() {
        const { data, error } = await supabase.storage.listBuckets();

        if (error) {
            throw new Error(
                `Erro ao listar buckets: ${error.message}`
            );
        }

        return data;
    }
}
