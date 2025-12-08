import { env } from './Configs/env.js';
import { mongodb } from './Configs/mongo.js';
import { app } from './app.js';

async function startServer() {
  try {
    const PORT = env.port;
    await mongodb();

    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
      console.log(` API endpoints available at http://localhost:${PORT}/api`);
    });
  } catch (error) {
    if (error instanceof Error) {
      console.log('❌ Error in server startUp : ', error.message);
    }
  }
}

startServer();
