import type { NotificationType } from '../models/enums/NotificationType';
import type { IJoinedTeamNotificationInterfaces } from './JoinedTeam/IJoinedTeamNotificationInterfaces';
import type { IRequestedReviewNotificationInterfaces } from './RequestedReview/IRequestedReviewNotificationInterfaces';
import type { ICancelledReviewNotificationInterfaces } from './CancelledReview/ICancelledReviewNotificationInterfaces';
import type { IMentionedInCommentNotificationInterfaces } from './MentionedInComment/IMentionedInCommentNotificationInterfaces';
import type { IReviewApprovedNotificationInterfaces } from './ReviewApproved/IReviewApprovedNotificationInterfaces';
import type { ITaskAssignedNotificationInterfaces } from './TaskAssigned/ITaskAssignedNotificationInterfaces';

export type NotificationInterfacesMap = {
  [NotificationType.JoinedTeam]: IJoinedTeamNotificationInterfaces;
  [NotificationType.RequestedReview]: IRequestedReviewNotificationInterfaces;
  [NotificationType.CancelledReview]: ICancelledReviewNotificationInterfaces;
  [NotificationType.MentionedInComment]: IMentionedInCommentNotificationInterfaces;
  [NotificationType.ReviewApproved]: IReviewApprovedNotificationInterfaces;
  [NotificationType.TaskAssigned]: ITaskAssignedNotificationInterfaces;
};
