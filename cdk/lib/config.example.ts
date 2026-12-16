// Copy this file to config.ts and fill in your own values.
// The stacks in this folder import everything environment-specific from here.

export const AWS_ACCOUNT = '123456789012';
export const AWS_REGION = 'us-east-1';

export const HOSTED_ZONE_ID = 'ZXXXXXXXXXXXXXXXXXXXX';
export const HOSTED_ZONE_NAME = 'example.com';

export const SITE_ORIGIN = 'https://example.com';
export const BETA_SITE_ORIGIN = 'https://beta.example.com';

// SES: the verified sender, and where contact-form / notification mail is delivered.
export const SES_FROM_ADDRESS = 'no-reply@example.com';
export const SES_TO_ADDRESS = 'you@example.com';
