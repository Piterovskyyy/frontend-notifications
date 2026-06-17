import { NotificationType } from '../domain/models/enums/NotificationType';
import type { RawNotification } from '../domain/strategies/RawNotification';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const COMPANY_EXAMPLE = { id: 'company-1', name: 'Example Company' };
const COMPANY_EXAMPLE_TWO = { id: 'company-2', name: 'Example Company 2' };
const COMPANY_GLOBEX = { id: 'company-3', name: 'Globex' };
const COMPANY_INITECH = { id: 'company-4', name: 'Initech' };

const TEAM_DESIGN = { id: 'team-1', name: 'Design' };
const TEAM_PLATFORM = { id: 'team-2', name: 'Platform' };
const TEAM_GROWTH = { id: 'team-3', name: 'Growth' };

const TASK_LAUNCH = { id: 'task-1', name: 'Q3 Launch' };
const TASK_REDESIGN = { id: 'task-2', name: 'Website Redesign' };
const TASK_ONBOARDING = { id: 'task-3', name: 'Onboarding Flow' };

export function createSeedNotifications(now: number = Date.now()): RawNotification[] {
  const isoAgo = (offset: number): string => new Date(now - offset).toISOString();

  return [
    {
      id: 'notification-01',
      type: NotificationType.JoinedTeam,
      createdAt: isoAgo(40 * MINUTE),
      isRead: false,
      actor: { id: 'user-carol', name: 'Carol Jar' },
      payload: { team: TEAM_DESIGN },
    },
    {
      id: 'notification-02',
      type: NotificationType.JoinedTeam,
      createdAt: isoAgo(2 * HOUR),
      isRead: false,
      actor: { id: 'user-simona', name: 'Simona Winch' },
      payload: { team: TEAM_PLATFORM },
    },
    {
      id: 'notification-03',
      type: NotificationType.MentionedInComment,
      createdAt: isoAgo(4 * HOUR),
      isRead: false,
      actor: { id: 'user-nina', name: 'Nina Park' },
      payload: { commentId: 'comment-301' },
    },
    {
      id: 'notification-04',
      type: NotificationType.TaskAssigned,
      createdAt: isoAgo(7 * HOUR),
      isRead: false,
      actor: { id: 'user-omar', name: 'Omar Diaz' },
      payload: { task: TASK_LAUNCH },
    },
    {
      id: 'notification-05',
      type: NotificationType.ReviewApproved,
      createdAt: isoAgo(11 * HOUR),
      isRead: false,
      actor: { id: 'user-grace', name: 'Grace Hopper' },
      payload: { company: COMPANY_GLOBEX, reviewId: 'review-501' },
    },
    {
      id: 'notification-06',
      type: NotificationType.RequestedReview,
      createdAt: isoAgo(20 * HOUR),
      isRead: false,
      actor: { id: 'user-ada', name: 'Ada Lovelace' },
      payload: { company: COMPANY_GLOBEX, reviewId: 'review-206' },
    },
    {
      id: 'notification-07',
      type: NotificationType.CancelledReview,
      createdAt: isoAgo(DAY + 2 * HOUR),
      isRead: true,
      actor: { id: 'user-jim', name: 'Jim Beam' },
      payload: { company: COMPANY_EXAMPLE, reviewId: 'review-307' },
    },
    {
      id: 'notification-08',
      type: NotificationType.RequestedReview,
      createdAt: isoAgo(DAY + 6 * HOUR),
      isRead: true,
      actor: { id: 'user-jim', name: 'Jim Beam' },
      payload: { company: COMPANY_EXAMPLE, reviewId: 'review-208' },
    },
    {
      id: 'notification-09',
      type: NotificationType.RequestedReview,
      createdAt: isoAgo(2 * DAY),
      isRead: true,
      actor: { id: 'user-peter', name: 'Peter Pan' },
      payload: { company: COMPANY_EXAMPLE_TWO, reviewId: 'review-209' },
    },
    {
      id: 'notification-10',
      type: NotificationType.JoinedTeam,
      createdAt: isoAgo(3 * DAY),
      isRead: false,
      actor: { id: 'user-marco', name: 'Marco Reus' },
      payload: { team: TEAM_GROWTH },
    },
    {
      id: 'notification-11',
      type: NotificationType.MentionedInComment,
      createdAt: isoAgo(4 * DAY),
      isRead: true,
      actor: { id: 'user-linus', name: 'Linus Torvalds' },
      payload: { commentId: 'comment-311' },
    },
    {
      id: 'notification-12',
      type: NotificationType.ReviewApproved,
      createdAt: isoAgo(5 * DAY),
      isRead: true,
      actor: { id: 'user-bruce-w', name: 'Bruce Wayne' },
      payload: { company: COMPANY_EXAMPLE_TWO, reviewId: 'review-512' },
    },
    {
      id: 'notification-13',
      type: NotificationType.TaskAssigned,
      createdAt: isoAgo(6 * DAY),
      isRead: false,
      actor: { id: 'user-clark', name: 'Clark Kent' },
      payload: { task: TASK_REDESIGN },
    },
    {
      id: 'notification-14',
      type: NotificationType.JoinedTeam,
      createdAt: isoAgo(7 * DAY),
      isRead: true,
      actor: { id: 'user-diana', name: 'Diana Prince' },
      payload: { team: TEAM_PLATFORM },
    },
    {
      id: 'notification-15',
      type: NotificationType.RequestedReview,
      createdAt: isoAgo(9 * DAY),
      isRead: true,
      actor: { id: 'user-barry', name: 'Barry Allen' },
      payload: { company: COMPANY_INITECH, reviewId: 'review-215' },
    },
    {
      id: 'notification-16',
      type: NotificationType.CancelledReview,
      createdAt: isoAgo(11 * DAY),
      isRead: true,
      actor: { id: 'user-hal', name: 'Hal Jordan' },
      payload: { company: COMPANY_GLOBEX, reviewId: 'review-316' },
    },
    {
      id: 'notification-17',
      type: NotificationType.MentionedInComment,
      createdAt: isoAgo(13 * DAY),
      isRead: true,
      actor: { id: 'user-victor', name: 'Victor Stone' },
      payload: { commentId: 'comment-317' },
    },
    {
      id: 'notification-18',
      type: NotificationType.ReviewApproved,
      createdAt: isoAgo(15 * DAY),
      isRead: true,
      actor: { id: 'user-arthur', name: 'Arthur Curry' },
      payload: { company: COMPANY_EXAMPLE, reviewId: 'review-518' },
    },
    {
      id: 'notification-19',
      type: NotificationType.TaskAssigned,
      createdAt: isoAgo(18 * DAY),
      isRead: true,
      actor: { id: 'user-kara', name: 'Kara Zor' },
      payload: { task: TASK_ONBOARDING },
    },
    {
      id: 'notification-20',
      type: NotificationType.RequestedReview,
      createdAt: isoAgo(21 * DAY),
      isRead: true,
      actor: { id: 'user-oliver', name: 'Oliver Queen' },
      payload: { company: COMPANY_EXAMPLE_TWO, reviewId: 'review-220' },
    },
    {
      id: 'notification-21',
      type: NotificationType.JoinedTeam,
      createdAt: isoAgo(24 * DAY),
      isRead: true,
      actor: { id: 'user-banner', name: 'Bruce Banner' },
      payload: { team: TEAM_GROWTH },
    },
    {
      id: 'notification-22',
      type: NotificationType.CancelledReview,
      createdAt: isoAgo(27 * DAY),
      isRead: true,
      actor: { id: 'user-tony', name: 'Tony Stark' },
      payload: { company: COMPANY_INITECH, reviewId: 'review-322' },
    },
  ];
}
