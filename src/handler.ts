import { IncomingMessage, ServerResponse } from 'http';
import { readFileSync } from 'fs';

export const basicHandler = (request: IncomingMessage, response: ServerResponse) => {
    response.write(readFileSync('static/index.html'));
    response.end();
}