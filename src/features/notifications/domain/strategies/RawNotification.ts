import type { NotificationType } from '../models/enums/NotificationType';
import type { IRawNotification } from './IRawNotification';

export type RawNotification = {
  [T in NotificationType]: IRawNotification<T>;
}[NotificationType];
