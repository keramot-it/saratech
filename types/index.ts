/**
 * Shared types for the SARA Tech site. Content models live in `lib/content/*`
 * and are re-exported here as the public type surface.
 */
export type { Service, ServiceFeature } from "@/lib/content/services";
export type { Project } from "@/lib/content/projects";
export type { Office, NavItem } from "@/lib/content/site";
export type { EngagementModel, Industry } from "@/lib/content/company";
export type { ContactInput, QuotationInput } from "@/lib/validation";
