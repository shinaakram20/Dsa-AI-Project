import express from 'express';
import cookieParser from 'cookie-parser';
import crypto from 'node:crypto';
import { config } from './config.js';
import v1Routes from './routes/v1/index.js';
import { setupSwagger } from './swagger.js';
import { notFound, errorHandler } from './errors.js';

export function createApp(){
    const app = express();
    app.disable('x-powered-by');
    app.use((req, res, next) => {
        req.id = crypto.randomUUID();
        res.set('X-Request-Id', req.id);
        next();
    });
    app.use(express.json({limit: '100kb'}));
    app.use(cookieParser());

    if(config.NODE_ENV !== 'production') setupSwagger(app);
    app.use('api/v1', tasksRouter);

    app.use(notFound);
    app.use(errorHandler);
    return app;
}