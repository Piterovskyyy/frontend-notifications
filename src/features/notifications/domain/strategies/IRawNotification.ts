import type { NotificationType } from '../models/enums/NotificationType';
import type { IBaseRawNotification } from '../models/interfaces/IBaseRawNotification';
import type { NotificationInterfacesMap } from './NotificationInterfacesMap';

export interface IRawNotification<T extends NotificationType = NotificationType>
  extends IBaseRawNotification {
  type: T;
  payload: T extends NotificationType ? NotificationInterfacesMap[T]['payload'] : unknown;
}
