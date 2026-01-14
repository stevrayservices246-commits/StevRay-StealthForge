import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Revenue Stream Types
export const revenueStreamTypes = [
  "content_sites",
  "micro_saas",
  "affiliate_marketing",
  "digital_assets",
  "ecommerce",
  "licensing",
  "lead_generation",
  "arbitrage",
  "data_api"
] as const;

export type RevenueStreamType = typeof revenueStreamTypes[number];

// Revenue Stream
export const revenueStreams = pgTable("revenue_streams", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  status: text("status").notNull().default("active"),
  monthlyRevenue: real("monthly_revenue").notNull().default(0),
  automationEnabled: boolean("automation_enabled").notNull().default(true),
  config: jsonb("config"),
});

export const insertRevenueStreamSchema = createInsertSchema(revenueStreams).omit({ id: true });
export type InsertRevenueStream = z.infer<typeof insertRevenueStreamSchema>;
export type RevenueStream = typeof revenueStreams.$inferSelect;

// Revenue Metrics
export const revenueMetrics = pgTable("revenue_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  streamId: varchar("stream_id").notNull(),
  date: text("date").notNull(),
  revenue: real("revenue").notNull().default(0),
  visitors: integer("visitors").notNull().default(0),
  conversions: integer("conversions").notNull().default(0),
});

export const insertRevenueMetricSchema = createInsertSchema(revenueMetrics).omit({ id: true });
export type InsertRevenueMetric = z.infer<typeof insertRevenueMetricSchema>;
export type RevenueMetric = typeof revenueMetrics.$inferSelect;

// VA Profiles
export const vaProfiles = pgTable("va_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  role: text("role").notNull(),
  status: text("status").notNull().default("active"),
  hourlyRate: real("hourly_rate").notNull().default(0),
  hoursWorked: real("hours_worked").notNull().default(0),
  tasksCompleted: integer("tasks_completed").notNull().default(0),
  rating: real("rating").notNull().default(5),
});

export const insertVAProfileSchema = createInsertSchema(vaProfiles).omit({ id: true });
export type InsertVAProfile = z.infer<typeof insertVAProfileSchema>;
export type VAProfile = typeof vaProfiles.$inferSelect;

// VA Tasks
export const vaTaskStatuses = ["pending", "in_progress", "completed", "cancelled"] as const;
export type VATaskStatus = typeof vaTaskStatuses[number];

export const vaTasks = pgTable("va_tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  assigneeId: varchar("assignee_id"),
  status: text("status").notNull().default("pending"),
  priority: text("priority").notNull().default("medium"),
  dueDate: text("due_date"),
  streamId: varchar("stream_id"),
});

export const insertVATaskSchema = createInsertSchema(vaTasks).omit({ id: true });
export type InsertVATask = z.infer<typeof insertVATaskSchema>;
export type VATask = typeof vaTasks.$inferSelect;

// Payment Accounts
export const paymentProviders = ["paypal", "google_wallet"] as const;
export type PaymentProvider = typeof paymentProviders[number];

export const paymentAccounts = pgTable("payment_accounts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  provider: text("provider").notNull(),
  accountEmail: text("account_email").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  balance: real("balance").notNull().default(0),
});

export const insertPaymentAccountSchema = createInsertSchema(paymentAccounts).omit({ id: true });
export type InsertPaymentAccount = z.infer<typeof insertPaymentAccountSchema>;
export type PaymentAccount = typeof paymentAccounts.$inferSelect;

// Payment Events
export const paymentEvents = pgTable("payment_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountId: varchar("account_id").notNull(),
  type: text("type").notNull(),
  amount: real("amount").notNull(),
  currency: text("currency").notNull().default("USD"),
  status: text("status").notNull().default("completed"),
  timestamp: text("timestamp").notNull(),
  streamId: varchar("stream_id"),
});

export const insertPaymentEventSchema = createInsertSchema(paymentEvents).omit({ id: true });
export type InsertPaymentEvent = z.infer<typeof insertPaymentEventSchema>;
export type PaymentEvent = typeof paymentEvents.$inferSelect;

// Automation Tasks
export const automationTasks = pgTable("automation_tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  schedule: text("schedule").notNull(),
  isEnabled: boolean("is_enabled").notNull().default(true),
  lastRun: text("last_run"),
  nextRun: text("next_run"),
  status: text("status").notNull().default("idle"),
  config: jsonb("config"),
});

export const insertAutomationTaskSchema = createInsertSchema(automationTasks).omit({ id: true });
export type InsertAutomationTask = z.infer<typeof insertAutomationTaskSchema>;
export type AutomationTask = typeof automationTasks.$inferSelect;

// Backup Jobs
export const backupJobs = pgTable("backup_jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  schedule: text("schedule").notNull(),
  isEnabled: boolean("is_enabled").notNull().default(true),
  lastBackup: text("last_backup"),
  nextBackup: text("next_backup"),
  status: text("status").notNull().default("idle"),
  size: text("size"),
});

export const insertBackupJobSchema = createInsertSchema(backupJobs).omit({ id: true });
export type InsertBackupJob = z.infer<typeof insertBackupJobSchema>;
export type BackupJob = typeof backupJobs.$inferSelect;

// A/B Tests
export const abTestStatuses = ["draft", "running", "paused", "completed"] as const;
export type ABTestStatus = typeof abTestStatuses[number];

export const abTestTypes = ["pricing", "content", "layout", "cta", "offer"] as const;
export type ABTestType = typeof abTestTypes[number];

export const abTests = pgTable("ab_tests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  streamId: varchar("stream_id").notNull(),
  type: text("type").notNull(),
  status: text("status").notNull().default("draft"),
  startDate: text("start_date"),
  endDate: text("end_date"),
  trafficSplit: integer("traffic_split").notNull().default(50),
  controlConfig: jsonb("control_config"),
  variantConfig: jsonb("variant_config"),
  controlVisitors: integer("control_visitors").notNull().default(0),
  variantVisitors: integer("variant_visitors").notNull().default(0),
  controlConversions: integer("control_conversions").notNull().default(0),
  variantConversions: integer("variant_conversions").notNull().default(0),
  controlRevenue: real("control_revenue").notNull().default(0),
  variantRevenue: real("variant_revenue").notNull().default(0),
  winner: text("winner"),
  confidenceLevel: real("confidence_level").notNull().default(0),
});

export const insertABTestSchema = createInsertSchema(abTests).omit({ id: true }).extend({
  name: z.string().min(1, "Name is required"),
  streamId: z.string().min(1, "Stream ID is required"),
  type: z.enum(abTestTypes),
  status: z.enum(abTestStatuses).optional().default("draft"),
  trafficSplit: z.number().min(10).max(90).optional().default(50),
});

export const updateABTestSchema = z.object({
  name: z.string().min(1).optional(),
  type: z.enum(abTestTypes).optional(),
  trafficSplit: z.number().min(10).max(90).optional(),
  controlConfig: z.any().optional(),
  variantConfig: z.any().optional(),
});

export type InsertABTest = z.infer<typeof insertABTestSchema>;
export type UpdateABTest = z.infer<typeof updateABTestSchema>;
export type ABTest = typeof abTests.$inferSelect;

// KPI Summary Type (derived, not persisted)
export interface KPISummary {
  totalRevenue: number;
  activeStreams: number;
  automationUptime: number;
  vaPerformance: number;
  revenueChange: number;
  streamsChange: number;
  uptimeChange: number;
  performanceChange: number;
}

// Dashboard Stats
export interface DashboardStats {
  kpis: KPISummary;
  revenueByStream: { type: string; revenue: number }[];
  recentActivity: { id: string; type: string; message: string; timestamp: string }[];
  revenueHistory: { date: string; revenue: number }[];
}
