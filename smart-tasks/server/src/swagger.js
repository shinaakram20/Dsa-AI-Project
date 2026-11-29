import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from 'swagger-ui-express';

const spec = swaggerJsdoc({
    definition: {
        openapi: '3.0.0',
        info : {
            title: "Smart Task Api",
            version: '1.0.0',
            description: "CRUD API for managing tasks",
        },
        servers: [{url: 'http://localhost:3000'}]
    },
    apis: ['./src/routes/*.js']
})

export function setupSwagger(app) {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
}