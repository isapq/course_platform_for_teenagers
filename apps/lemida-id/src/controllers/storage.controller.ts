
import type { Request, Response } from "express";
import { StorageService } from "../services/storage.service.js";

export class StorageController {
    private storageService = new StorageService();

    async testStorageConnection(_req: Request, res: Response) {
        try {
            const response =
                await this.storageService.testStorageConnection();

            return res.status(200).json(response);
        } catch (error) {
            console.error(
                "Erro ao testar conexão com o Storage:",
                error
            );

            return res.status(500).json({
                message: "Erro ao conectar com o armazenamento de arquivos.",
            });
        }
    }

    async uploadFile(req: Request, res: Response) {
        try {
            const file = req.file;

            if (!file) {
                return res.status(400).json({
                    message: "Nenhum arquivo foi enviado.",
                });
            }

            const filePath = req.body.filePath;

            if (
                typeof filePath !== "string" ||
                !filePath.trim()
            ) {
                return res.status(400).json({
                    message: "O caminho do arquivo é obrigatório.",
                });
            }

            const response = await this.storageService.uploadFile(
                filePath,
                file.buffer,
                file.mimetype
            );

            return res.status(201).json({
                message: "Arquivo enviado com sucesso.",
                file: response,
            });
        } catch (error) {
            console.error("Erro ao enviar arquivo:", error);

            return res.status(500).json({
                message: "Erro ao enviar arquivo.",
            });
        }
    }

    async listFiles(req: Request, res: Response) {
        try {
            const folderPath =
                typeof req.query.folderPath === "string"
                    ? req.query.folderPath
                    : "";

            const limit = Number(req.query.limit ?? 100);
            const offset = Number(req.query.offset ?? 0);

            const response = await this.storageService.listFiles(
                folderPath,
                limit,
                offset
            );

            return res.status(200).json({
                files: response,
            });
        } catch (error) {
            console.error("Erro ao listar arquivos:", error);

            return res.status(400).json({
                message:
                    error instanceof Error
                        ? error.message
                        : "Erro ao listar arquivos.",
            });
        }
    }

    async createSignedUrl(req: Request, res: Response) {
        try {
            const { filePath } = req.body;

            if (
                typeof filePath !== "string" ||
                !filePath.trim()
            ) {
                return res.status(400).json({
                    message: "O caminho do arquivo é obrigatório.",
                });
            }

            const response =
                await this.storageService.createSignedUrl(filePath);

            return res.status(200).json({
                message: "URL temporária gerada com sucesso.",
                ...response,
            });
        } catch (error) {
            console.error("Erro ao gerar URL temporária:", error);

            return res.status(400).json({
                message:
                    error instanceof Error
                        ? error.message
                        : "Erro ao gerar URL temporária.",
            });
        }
    }

    async deleteFile(req: Request, res: Response) {
        try {
            const { filePath } = req.body;

            if (
                typeof filePath !== "string" ||
                !filePath.trim()
            ) {
                return res.status(400).json({
                    message: "O caminho do arquivo é obrigatório.",
                });
            }

            const response =
                await this.storageService.deleteFile(filePath);

            return res.status(200).json({
                message: "Arquivo excluído com sucesso.",
                data: response,
            });
        } catch (error) {
            console.error("Erro ao excluir arquivo:", error);

            return res.status(500).json({
                message: "Erro ao excluir arquivo.",
            });
        }
    }
}
