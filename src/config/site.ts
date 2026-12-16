/**
 * Single source of truth for public product and compliance claims.
 *
 * Values marked REQUIRED were not verifiable in this website repository.
 * Replace them with facts from the released Android build and Play Console
 * before publishing this site or submitting Pixopixo for review.
 */
export const REQUIRED = "REQUIRED" as const;

export type VerificationState = true | false | typeof REQUIRED;

const contactEmail = "pixoai@pixopixo.com";

export const siteConfig = {
  appName: "Pixopixo",
  wordmark: "PIXOPIXO",
  legalDeveloperName: "Jiyue (Beijing) Technology Co., Ltd",
  domain: "https://pixopixo.com",
  supportEmail: contactEmail,
  privacyEmail: contactEmail,
  abuseEmail: contactEmail,
  googlePlayUrl: REQUIRED,
  androidPackageId: REQUIRED,
  accountCreationEnabled: REQUIRED as VerificationState,
  publicUgcEnabled: REQUIRED as VerificationState,
  targetMinimumAge: REQUIRED,
  accountDeletionApi: REQUIRED,
  governingLaw: REQUIRED,
  expectedSupportResponseTime: "2 business days",
  expectedDeletionTime: REQUIRED,
  lastUpdated: "December 16, 2026",
  effectiveDate: "July 20, 2026",
  features: {
    tap: REQUIRED as VerificationState,
    choices: REQUIRED as VerificationState,
    shake: REQUIRED as VerificationState,
    blow: REQUIRED as VerificationState,
    camera: REQUIRED as VerificationState,
    photoVideoPicker: REQUIRED as VerificationState,
    uploads: REQUIRED as VerificationState,
    creation: REQUIRED as VerificationState,
    publishing: REQUIRED as VerificationState,
    inAppReporting: REQUIRED as VerificationState,
    userBlocking: REQUIRED as VerificationState,
    microphoneOnDeviceOnly: REQUIRED as VerificationState,
    motionOnDeviceOnly: REQUIRED as VerificationState,
  },
  dataProcessing: {
    authentication: REQUIRED as VerificationState,
    analytics: REQUIRED as VerificationState,
    crashReporting: REQUIRED as VerificationState,
    advertising: REQUIRED as VerificationState,
    purchases: REQUIRED as VerificationState,
    aiProcessing: REQUIRED as VerificationState,
    cloudStorage: REQUIRED as VerificationState,
    serviceProviders: [] as string[],
  },
  dataRetentionRules: {
    accountData: REQUIRED,
    draftsAndUploads: REQUIRED,
    publishedContent: REQUIRED,
    generatedContent: REQUIRED,
    securityAndLegalRecords: REQUIRED,
  },
} as const;

export function isConfigured(value: unknown): boolean {
  return value !== REQUIRED && value !== "" && value !== null && value !== undefined;
}

export function isEnabled(value: VerificationState): boolean {
  return value === true;
}

export const publicDeveloperName = isConfigured(siteConfig.legalDeveloperName)
  ? siteConfig.legalDeveloperName
  : siteConfig.appName;

export const publicAbuseEmail = isConfigured(siteConfig.abuseEmail)
  ? siteConfig.abuseEmail
  : siteConfig.supportEmail;

export const publicGooglePlayUrl = isConfigured(siteConfig.googlePlayUrl)
  ? siteConfig.googlePlayUrl
  : null;

export const requiredConfiguration = [
  ["LEGAL_DEVELOPER_NAME", siteConfig.legalDeveloperName],
  ["ABUSE_EMAIL", siteConfig.abuseEmail],
  ["GOOGLE_PLAY_URL", siteConfig.googlePlayUrl],
  ["ANDROID_PACKAGE_ID", siteConfig.androidPackageId],
  ["ACCOUNT_CREATION_ENABLED", siteConfig.accountCreationEnabled],
  ["PUBLIC_UGC_ENABLED", siteConfig.publicUgcEnabled],
  ["TARGET_MINIMUM_AGE", siteConfig.targetMinimumAge],
  ["ACCOUNT_DELETION_API", siteConfig.accountDeletionApi],
  ["DATA_RETENTION_RULES.accountData", siteConfig.dataRetentionRules.accountData],
  ["DATA_RETENTION_RULES.draftsAndUploads", siteConfig.dataRetentionRules.draftsAndUploads],
  ["DATA_RETENTION_RULES.publishedContent", siteConfig.dataRetentionRules.publishedContent],
  ["DATA_RETENTION_RULES.generatedContent", siteConfig.dataRetentionRules.generatedContent],
  ["DATA_RETENTION_RULES.securityAndLegalRecords", siteConfig.dataRetentionRules.securityAndLegalRecords],
  ["GOVERNING_LAW", siteConfig.governingLaw],
] as const;
