export interface INotificationItem {
  id: string;
  isRead: boolean;
  iconName: string;
  accentColor: string;
  i18nKey: string;
  i18nValues: Record<string, string>;
  relativeTime: string;
}
