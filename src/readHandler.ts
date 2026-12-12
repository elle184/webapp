import { Request, Response } from 'express';
import { readFile } from 'fs/promises';

export const readHandler = async (request: Request, response: Response) => {
    try {
        response.setHeader("Content-Type", "application/json");
        response.write(await readFile("data.json"));
    } catch (err) {
        response.writeHead(500);
    }

    response.end();
}
