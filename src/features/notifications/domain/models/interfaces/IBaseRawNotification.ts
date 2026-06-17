import type { IActor } from './IActor';

export interface IBaseRawNotification {
  id: string;
  createdAt: string;
  isRead: boolean;
  actor: IActor;
}
