import type { NotificationType } from '../models/enums/NotificationType';
import type { IActivateContext } from './IActivateContext';
import type { IRawNotification } from './IRawNotification';

export interface INotificationStrategy<
  T extends NotificationType = NotificationType,
> {
  readonly type: T;
  readonly iconName: string;
  readonly accentColor: string;
  readonly i18nKey: string;
  toMessageVariables(rawNotification: IRawNotification<T>): Record<string, string>;
  activate(rawNotification: IRawNotification<T>, context: IActivateContext): void;
}
