import { NotificationType } from '../../models/enums/NotificationType';
import type { INotificationStrategy } from '../INotificationStrategy';

export const JoinedTeamStrategy: INotificationStrategy<NotificationType.JoinedTeam> = {
  type: NotificationType.JoinedTeam,
  iconName: 'user',
  accentColor: 'var(--c-accent-info)',
  i18nKey: 'item.joinedTeam',

  toMessageVariables: (rawNotification) => ({
    actor: rawNotification.actor.name,
    team: rawNotification.payload.team.name,
  }),

  activate: (rawNotification, context) => {
    context.markAsRead(rawNotification.id);
    context.navigate(`/team/${rawNotification.payload.team.id}`);
  },
};
