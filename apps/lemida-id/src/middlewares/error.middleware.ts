import type { Request, Response, NextFunction } from "express";

export function handleError(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    if (res.headersSent) {
        return next(error);
    }

    console.log("Erro tratado:", error.message);

    res.status(500).json({ message: error.message });
}