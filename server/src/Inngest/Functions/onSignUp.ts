import { inngest } from '../../Configs/inngest.js';

const onUserSignUp = inngest.createFunction(
  {
    id: 'on-user-signup',
    retries: 2,
  },
  { event: 'user/signup' },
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
export { onUserSignUp };
