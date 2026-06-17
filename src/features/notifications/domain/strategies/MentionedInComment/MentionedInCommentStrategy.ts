import { NotificationType } from '../../models/enums/NotificationType';
import type { INotificationStrategy } from '../INotificationStrategy';

export const MentionedInCommentStrategy: INotificationStrategy<NotificationType.MentionedInComment> = {
  type: NotificationType.MentionedInComment,
  iconName: 'mention',
  accentColor: 'var(--c-accent-info)',
  i18nKey: 'item.mentionedInComment',

  toMessageVariables: (rawNotification) => ({
    actor: rawNotification.actor.name,
  }),

  activate: (rawNotification, context) => {
    context.markAsRead(rawNotification.id);
    context.navigate(`/comments/${rawNotification.payload.commentId}`);
  },
};
