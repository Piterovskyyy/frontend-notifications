import { NotificationType } from '../../models/enums/NotificationType';
import type { INotificationStrategy } from '../INotificationStrategy';

export const CancelledReviewStrategy: INotificationStrategy<NotificationType.CancelledReview> = {
  type: NotificationType.CancelledReview,
  iconName: 'trash',
  accentColor: 'var(--c-accent-danger)',
  i18nKey: 'item.cancelledReview',

  toMessageVariables: (rawNotification) => ({
    actor: rawNotification.actor.name,
    company: rawNotification.payload.company.name,
  }),

  activate: (rawNotification, context) => {
    context.markAsRead(rawNotification.id);
    context.navigate(`/reviews/${rawNotification.payload.reviewId}`);
  },
};
