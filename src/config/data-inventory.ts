import { isEnabled, publicAbuseEmail, siteConfig } from "./site";

export type DataInventoryRow = {
  category: string;
  whenCollected: string;
  purpose: string;
  sharedWith: string;
  retention: string;
  control: string;
};

const rows: (DataInventoryRow | false)[] = [
  {
    category: "Support and privacy correspondence",
    whenCollected: "When you choose to email us",
    purpose: "Respond to support, privacy, deletion, abuse, or legal requests",
    sharedWith: "Email and hosting providers used to deliver and secure the service",
    retention: "For the time needed to resolve the request and meet legal obligations",
    control: `You can request deletion by emailing ${siteConfig.privacyEmail}`,
  },
  {
    category: "Website request and security logs",
    whenCollected: "When your browser requests a page from this website",
    purpose: "Deliver the site, prevent abuse, and diagnose failures",
    sharedWith: "Website hosting and infrastructure providers",
    retention: "According to the hosting provider’s operational and security schedule",
    control: "No advertising profile is created by this website",
  },
  isEnabled(siteConfig.dataProcessing.authentication) && {
    category: "Account email or login identifier",
    whenCollected: "When you create or access an account",
    purpose: "Authenticate the account, provide support, and secure access",
    sharedWith: "Authentication and infrastructure providers configured for the released App",
    retention: siteConfig.dataRetentionRules.accountData,
    control: "Access, correct, or delete through the App or the public deletion process",
  },
  isEnabled(siteConfig.features.uploads) && {
    category: "Uploaded images and videos",
    whenCollected: "When you choose media and submit it through an available feature",
    purpose: "Provide the upload, creation, or interactive-video feature you selected",
    sharedWith: "Storage or processing providers listed for the released App",
    retention: siteConfig.dataRetentionRules.draftsAndUploads,
    control: "Remove the content in the App where available, or submit a deletion request",
  },
  isEnabled(siteConfig.dataProcessing.aiProcessing) && {
    category: "Prompts, processing inputs, and generated media",
    whenCollected: "When you choose an AI-assisted feature and submit content",
    purpose: "Generate or transform content as requested",
    sharedWith: siteConfig.dataProcessing.serviceProviders.join(", ") || "REQUIRED: identify the active AI processing providers",
    retention: siteConfig.dataRetentionRules.generatedContent,
    control: "Delete available outputs or request account and data deletion",
  },
  isEnabled(siteConfig.features.publishing) && {
    category: "Published interactive works and profile information",
    whenCollected: "When you choose to publish content",
    purpose: "Display the work and associated creator information to the intended audience",
    sharedWith: "Visible to other users according to the selected publication settings",
    retention: siteConfig.dataRetentionRules.publishedContent,
    control: "Unpublish or delete where available, or contact support",
  },
  isEnabled(siteConfig.dataProcessing.analytics) && {
    category: "Product analytics",
    whenCollected: "When you use the App",
    purpose: "Understand feature reliability and aggregate usage",
    sharedWith: "The analytics provider configured in the released App",
    retention: "REQUIRED: confirm the analytics retention schedule",
    control: "Use available device or App privacy controls",
  },
  isEnabled(siteConfig.dataProcessing.crashReporting) && {
    category: "Crash reports and diagnostics",
    whenCollected: "When the App encounters an error",
    purpose: "Diagnose crashes and improve stability",
    sharedWith: "The crash-reporting provider configured in the released App",
    retention: "REQUIRED: confirm the diagnostic retention schedule",
    control: "Use available device or App privacy controls",
  },
  isEnabled(siteConfig.dataProcessing.purchases) && {
    category: "Purchase and subscription status",
    whenCollected: "When you make a purchase through Google Play",
    purpose: "Confirm entitlement and provide purchased features",
    sharedWith: "Google Play and payment-service infrastructure",
    retention: "As required for financial, fraud-prevention, and legal records",
    control: "Manage billing in Google Play; deletion does not automatically cancel a subscription",
  },
  isEnabled(siteConfig.features.inAppReporting) && {
    category: "Content reports and moderation records",
    whenCollected: "When you report content or a user",
    purpose: "Investigate safety, policy, and legal concerns",
    sharedWith: "Moderation and infrastructure providers where necessary",
    retention: siteConfig.dataRetentionRules.securityAndLegalRecords,
    control: `Ask questions about a report at ${publicAbuseEmail}`,
  },
];

export const verifiedDataInventory = rows.filter(Boolean) as DataInventoryRow[];
