export interface IActivateContext {
  markAsRead: (id: string) => void;
  navigate: (path: string) => void;
}
