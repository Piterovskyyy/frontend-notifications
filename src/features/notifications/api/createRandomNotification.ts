import { NotificationType } from '../domain/models/enums/NotificationType';
import type { RawNotification } from '../domain/strategies/RawNotification';

const ACTORS = [
  { id: 'user-mia', name: 'Mia Holt' },
  { id: 'user-leo', name: 'Leo Frank' },
  { id: 'user-zoe', name: 'Zoe Adler' },
  { id: 'user-raj', name: 'Raj Patel' },
  { id: 'user-eva', name: 'Eva Lind' },
  { id: 'user-sam', name: 'Sam Doyle' },
];

const COMPANIES = [
  { id: 'company-1', name: 'Example Company' },
  { id: 'company-3', name: 'Globex' },
  { id: 'company-4', name: 'Initech' },
];

const TEAMS = [
  { id: 'team-1', name: 'Design' },
  { id: 'team-2', name: 'Platform' },
];

const TASKS = [
  { id: 'task-4', name: 'Billing Revamp' },
  { id: 'task-5', name: 'Mobile App' },
];

const TYPES = [
  NotificationType.JoinedTeam,
  NotificationType.RequestedReview,
  NotificationType.CancelledReview,
  NotificationType.MentionedInComment,
  NotificationType.ReviewApproved,
  NotificationType.TaskAssigned,
];

let sequence = 0;

function pick<TItem>(items: TItem[]): TItem {
  return items[Math.floor(Math.random() * items.length)];
}

export function createRandomNotification(now: number = Date.now()): RawNotification {
  sequence += 1;
  const base = {
    id: `live-${now}-${sequence}`,
    createdAt: new Date(now).toISOString(),
    isRead: false,
    actor: pick(ACTORS),
  };
  const type = pick(TYPES);

  switch (type) {
    case NotificationType.JoinedTeam:
      return { ...base, type, payload: { team: pick(TEAMS) } };
    case NotificationType.RequestedReview:
      return { ...base, type, payload: { company: pick(COMPANIES), reviewId: `review-${sequence}` } };
    case NotificationType.CancelledReview:
      return { ...base, type, payload: { company: pick(COMPANIES), reviewId: `review-${sequence}` } };
    case NotificationType.MentionedInComment:
      return { ...base, type, payload: { commentId: `comment-${sequence}` } };
    case NotificationType.ReviewApproved:
      return { ...base, type, payload: { company: pick(COMPANIES), reviewId: `review-${sequence}` } };
    case NotificationType.TaskAssigned:
      return { ...base, type, payload: { task: pick(TASKS) } };
  }
}
