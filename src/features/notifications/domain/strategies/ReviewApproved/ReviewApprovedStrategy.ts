import { NotificationType } from '../../models/enums/NotificationType';
import type { INotificationStrategy } from '../INotificationStrategy';

export const ReviewApprovedStrategy: INotificationStrategy<NotificationType.ReviewApproved> = {
  type: NotificationType.ReviewApproved,
  iconName: 'approved',
  accentColor: 'var(--c-accent-success)',
  i18nKey: 'item.reviewApproved',

  toMessageVariables: (rawNotification) => ({
    actor: rawNotification.actor.name,
    company: rawNotification.payload.company.name,
  }),

  activate: (rawNotification, context) => {
    context.markAsRead(rawNotification.id);
    context.navigate(`/reviews/${rawNotification.payload.reviewId}`);
  },
};
