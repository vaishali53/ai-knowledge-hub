export interface Organization {
    id: string;
    name: string;
    plan: string;
  }
  
  export interface CreateOrganizationDto {
    name: string;
  }