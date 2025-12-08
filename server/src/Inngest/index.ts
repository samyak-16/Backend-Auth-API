import type { InngestFunction } from 'inngest';

import { onUserSignUp } from './Functions/onSignUp.js';
import { onUserLogin } from './Functions/onLogin.js';
const inngestFunctions: InngestFunction.Like[] = [onUserSignUp, onUserLogin];
export { inngestFunctions };
