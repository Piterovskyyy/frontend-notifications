import type { ICompany } from '../../models/interfaces/ICompany';

export interface ICancelledReviewNotificationInterfaces {
  payload: {
    company: ICompany;
    reviewId: string;
  };
}
