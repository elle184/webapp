import { IncomingMessage, ServerResponse } from 'http';

export const readHandler = (request: IncomingMessage, response: ServerResponse) => {
    request.setEncoding('utf-8');
    request.on('data', (data: string) => {
        console.log(data);
    });
    request.on('end', () => {
        console.log('End: all data read');
        response.end();
    });
}
