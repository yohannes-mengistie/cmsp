export interface CMSP {
  id: string;
  name: string;
  type: string;
  licensedDate: string;
  description: string;
  details: {
    overview: string;
    status: string;
    licenseFacts: {
      licenseNumber: string;
      licensedDate: string;
    };
    marketAim: string;
    statistics: {
      capital: string;
      branches: number;
    };
  };
}
