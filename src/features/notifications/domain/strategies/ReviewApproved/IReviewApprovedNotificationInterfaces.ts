import type { ICompany } from '../../models/interfaces/ICompany';

export interface IReviewApprovedNotificationInterfaces {
  payload: {
    company: ICompany;
    reviewId: string;
  };
}
