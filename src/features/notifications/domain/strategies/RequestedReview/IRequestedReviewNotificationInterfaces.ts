import type { ICompany } from '../../models/interfaces/ICompany';

export interface IRequestedReviewNotificationInterfaces {
  payload: {
    company: ICompany;
    reviewId: string;
  };
}
