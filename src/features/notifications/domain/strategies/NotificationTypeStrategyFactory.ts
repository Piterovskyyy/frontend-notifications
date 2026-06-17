import { NotificationType } from '../models/enums/NotificationType';
import type { INotificationStrategy } from './INotificationStrategy';
import { JoinedTeamStrategy } from './JoinedTeam/JoinedTeamStrategy';
import { RequestedReviewStrategy } from './RequestedReview/RequestedReviewStrategy';
import { CancelledReviewStrategy } from './CancelledReview/CancelledReviewStrategy';
import { MentionedInCommentStrategy } from './MentionedInComment/MentionedInCommentStrategy';
import { ReviewApprovedStrategy } from './ReviewApproved/ReviewApprovedStrategy';
import { TaskAssignedStrategy } from './TaskAssigned/TaskAssignedStrategy';

type StrategyByType = {
  [T in NotificationType]: INotificationStrategy<T>;
};

const strategyByType: StrategyByType = {
  [NotificationType.JoinedTeam]: JoinedTeamStrategy,
  [NotificationType.RequestedReview]: RequestedReviewStrategy,
  [NotificationType.CancelledReview]: CancelledReviewStrategy,
  [NotificationType.MentionedInComment]: MentionedInCommentStrategy,
  [NotificationType.ReviewApproved]: ReviewApprovedStrategy,
  [NotificationType.TaskAssigned]: TaskAssignedStrategy,
};

export class NotificationTypeStrategyFactory {
  getStrategy<T extends NotificationType>(type: T): INotificationStrategy<T> {
    return strategyByType[type];
  }
}
