import { IncomingMessage, ServerResponse } from 'http';
import { readFileSync } from 'fs';
import { Request, Response } from 'express';

export const basicHandler = (request: IncomingMessage, response: ServerResponse) => {
    response.write(readFileSync('static/index.html'));
    response.end();
}

export const readHandler = (request: Request, response: Response) => {
    response.cookie('sessionID', 'mysecretcode');
    request.pipe(response);
};