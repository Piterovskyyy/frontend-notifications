import { NotificationType } from '../../models/enums/NotificationType';
import type { INotificationStrategy } from '../INotificationStrategy';

export const TaskAssignedStrategy: INotificationStrategy<NotificationType.TaskAssigned> = {
  type: NotificationType.TaskAssigned,
  iconName: 'task',
  accentColor: 'var(--c-accent-violet)',
  i18nKey: 'item.taskAssigned',

  toMessageVariables: (rawNotification) => ({
    actor: rawNotification.actor.name,
    task: rawNotification.payload.task.name,
  }),

  activate: (rawNotification, context) => {
    context.markAsRead(rawNotification.id);
    context.navigate(`/tasks/${rawNotification.payload.task.id}`);
  },
};
