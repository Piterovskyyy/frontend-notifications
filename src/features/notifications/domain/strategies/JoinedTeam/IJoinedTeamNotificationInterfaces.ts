import type { ITeam } from '../../models/interfaces/ITeam';

export interface IJoinedTeamNotificationInterfaces {
  payload: {
    team: ITeam;
  };
}
