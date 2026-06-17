import { NotificationType } from '../../models/enums/NotificationType';
import type { INotificationStrategy } from '../INotificationStrategy';

export const RequestedReviewStrategy: INotificationStrategy<NotificationType.RequestedReview> = {
  type: NotificationType.RequestedReview,
  iconName: 'document',
  accentColor: 'var(--c-accent-info)',
  i18nKey: 'item.requestedReview',

  toMessageVariables: (rawNotification) => ({
    actor: rawNotification.actor.name,
    company: rawNotification.payload.company.name,
  }),

  activate: (rawNotification, context) => {
    context.markAsRead(rawNotification.id);
    context.navigate(`/reviews/${rawNotification.payload.reviewId}`);
  },
};
