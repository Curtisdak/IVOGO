export type DriverStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "PENDING_REVIEW"
  | "VERIFIED"
  | "REJECTED";

export type DriverLicense = {
  firstName: string;
  lastName: string;
  licenseNumber: string;
  fileName?: string;
  uploadedAt?: string;
  hasLicensePhoto: boolean;
};

export type DriverProfile = {
  status: DriverStatus;
  hasPhoneVerified: boolean;
  hasProfilePhoto: boolean;
  license?: DriverLicense;
  submittedAt?: string;
};
