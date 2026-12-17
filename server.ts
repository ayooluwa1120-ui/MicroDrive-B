import express, { type Express, type Response, type Request } from "express";
import Cors from "cors";
import { userRouter } from "./routes/users.route.ts";
const app: Express = express();
const port: number = 4000;

/*const corsOptions = {
    origin: "",
    optionsSuccessStatus: 200
}*/

app.use(Cors());
app.use(express.json());

app.use('/api/user', userRouter);

app.get('/', (req: Request, res: Response) => {
    res.send("Hello there, welcome to MicroDrive!");
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});