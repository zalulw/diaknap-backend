import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import {configDotenv} from 'dotenv';
import { authRouter } from './routes/auth.routes';
import { teamsRouter } from './routes/teams.routes';
import { scoresRouter } from './routes/scores.routes';
import { stationsRouter } from './routes/stations.routes';
import { adminRouter } from './routes/admin.routes';
import { initScoreSocket } from './sockets/score.socket';


configDotenv();

const app = express();
const httpServer = createServer(app)

export const io = new Server(httpServer, {cors: {origin: '*'}});

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/scores', scoresRouter);
app.use('/api/stations', stationsRouter);
app.use('/api/admin', adminRouter);

initScoreSocket(io);

httpServer.listen(process.env.PORT ?? 3000, () => {
    console.log(`Server running on port ${process.env.PORT ?? 3000}`);
})