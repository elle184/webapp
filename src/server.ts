import { createServer } from 'http';
import express, { Express } from 'express';
import { basicHandler } from './handler';
import { readHandler } from './readHandler';

const port = 5001;
const expressApp: Express = express();

expressApp.get('/favicon.ico', (request, response) => {
    response.statusCode = 404;
    response.end();
});
expressApp.get('*', basicHandler);
expressApp.post('/read', readHandler);
expressApp.use(express.static('static'));
expressApp.use(express.static('node_modules/bootstrap/dist'));
expressApp.use(express.static('dist/client'));

const server = createServer(expressApp);

server.listen(port, () => `HTTP Server listening port ${port}`);