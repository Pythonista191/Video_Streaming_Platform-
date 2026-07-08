import dotenv from 'dotenv';
dotenv.config();
import { createApp } from './app';
import { seedInitialData } from './config/seed';
const app = createApp();
const requestedPort = Number(process.env.PORT ?? 5000);
const startServer = (port) => {
    const server = app.listen(port, async () => {
        await seedInitialData();
        console.log(`StreamCM API listening on port ${port}`);
    });
    server.on('error', (error) => {
        if (error.code === 'EADDRINUSE') {
            console.warn(`Port ${port} is already in use. Trying ${port + 1}...`);
            server.close();
            startServer(port + 1);
            return;
        }
        throw error;
    });
};
startServer(requestedPort);
