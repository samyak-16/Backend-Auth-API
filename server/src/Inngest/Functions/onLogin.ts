import { inngest } from '../../Configs/inngest.js';

const onUserLogin = inngest.createFunction(
  {
    id: 'on-user-login',
    retries: 2,
  },
  { event: 'user/login' },
  async ({ event, step }) => {
    try {
    } catch (error) {
      if (error instanceof Error) {
        console.error('❌ Erro running step : ', error.message);
      } else {
        console.error('❌Unknown error which running step :', error);
      }
      return { success: false };
    }
  }
);

export { onUserLogin };
