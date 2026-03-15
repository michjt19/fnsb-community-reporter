export interface DepartmentNotificationPayload {
  referenceNumber: string;
  category: string;
  subcategory: string;
  description: string;
  locationAddress: string;
  photoUrls: string[];
  submitterName: string;
  submitterEmail: string;
  submitterPhone?: string;
  departmentEmail: string;
  departmentName: string;
}

export interface CitizenConfirmationPayload {
  referenceNumber: string;
  category: string;
  subcategory: string;
  departmentName: string;
  submitterEmail: string;
  submitterName: string;
}

export interface StatusUpdatePayload {
  referenceNumber: string;
  newStatus: string;
  adminNote?: string;
  submitterEmail: string;
  submitterName: string;
}

export async function sendDepartmentNotification(_payload: DepartmentNotificationPayload): Promise<void> {
  // Implemented in Task 4
}

export async function sendCitizenConfirmation(_payload: CitizenConfirmationPayload): Promise<void> {
  // Implemented in Task 4
}

export async function sendStatusUpdate(_payload: StatusUpdatePayload): Promise<void> {
  // Implemented in Task 4
}
