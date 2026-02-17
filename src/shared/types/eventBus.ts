// import { User } from 'next-auth';

/**
 * Shared auth event payload shape.
 */
export type AuthEventBus = {
  status: number;
  message: string;
  data: unknown;
};
