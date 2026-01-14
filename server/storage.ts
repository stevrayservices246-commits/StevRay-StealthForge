import {
  type User,
  type InsertUser,
  type RevenueStream,
  type InsertRevenueStream,
  type RevenueMetric,
  type InsertRevenueMetric,
  type VAProfile,
  type InsertVAProfile,
  type VATask,
  type InsertVATask,
  type PaymentAccount,
  type InsertPaymentAccount,
  type PaymentEvent,
  type InsertPaymentEvent,
  type AutomationTask,
  type InsertAutomationTask,
  type BackupJob,
  type InsertBackupJob,
  type ABTest,
  type InsertABTest,
  type DashboardStats,
  type KPISummary,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Revenue Streams
  getRevenueStreams(): Promise<RevenueStream[]>;
  getRevenueStream(id: string): Promise<RevenueStream | undefined>;
  createRevenueStream(stream: InsertRevenueStream): Promise<RevenueStream>;
  updateRevenueStream(id: string, data: Partial<RevenueStream>): Promise<RevenueStream | undefined>;
  toggleRevenueStreamAutomation(id: string): Promise<RevenueStream | undefined>;

  // Revenue Metrics
  getRevenueMetrics(streamId?: string): Promise<RevenueMetric[]>;
  createRevenueMetric(metric: InsertRevenueMetric): Promise<RevenueMetric>;

  // VA Profiles
  getVAProfiles(): Promise<VAProfile[]>;
  getVAProfile(id: string): Promise<VAProfile | undefined>;
  createVAProfile(profile: InsertVAProfile): Promise<VAProfile>;
  updateVAProfile(id: string, data: Partial<VAProfile>): Promise<VAProfile | undefined>;

  // VA Tasks
  getVATasks(): Promise<VATask[]>;
  getVATask(id: string): Promise<VATask | undefined>;
  createVATask(task: InsertVATask): Promise<VATask>;
  updateVATask(id: string, data: Partial<VATask>): Promise<VATask | undefined>;

  // Payment Accounts
  getPaymentAccounts(): Promise<PaymentAccount[]>;
  getPaymentAccount(id: string): Promise<PaymentAccount | undefined>;
  createPaymentAccount(account: InsertPaymentAccount): Promise<PaymentAccount>;
  updatePaymentAccount(id: string, data: Partial<PaymentAccount>): Promise<PaymentAccount | undefined>;

  // Payment Events
  getPaymentEvents(): Promise<PaymentEvent[]>;
  createPaymentEvent(event: InsertPaymentEvent): Promise<PaymentEvent>;

  // Automation Tasks
  getAutomationTasks(): Promise<AutomationTask[]>;
  getAutomationTask(id: string): Promise<AutomationTask | undefined>;
  createAutomationTask(task: InsertAutomationTask): Promise<AutomationTask>;
  updateAutomationTask(id: string, data: Partial<AutomationTask>): Promise<AutomationTask | undefined>;
  runAutomationTask(id: string): Promise<AutomationTask | undefined>;

  // Backup Jobs
  getBackupJobs(): Promise<BackupJob[]>;
  getBackupJob(id: string): Promise<BackupJob | undefined>;
  createBackupJob(job: InsertBackupJob): Promise<BackupJob>;
  updateBackupJob(id: string, data: Partial<BackupJob>): Promise<BackupJob | undefined>;
  runBackupJob(id: string): Promise<BackupJob | undefined>;

  // A/B Tests
  getABTests(): Promise<ABTest[]>;
  getABTest(id: string): Promise<ABTest | undefined>;
  createABTest(test: InsertABTest): Promise<ABTest>;
  updateABTest(id: string, data: Partial<ABTest>): Promise<ABTest | undefined>;
  startABTest(id: string): Promise<ABTest | undefined>;
  pauseABTest(id: string): Promise<ABTest | undefined>;
  completeABTest(id: string): Promise<ABTest | undefined>;
  deleteABTest(id: string): Promise<boolean>;

  // Dashboard
  getDashboardStats(): Promise<DashboardStats>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private revenueStreams: Map<string, RevenueStream>;
  private revenueMetrics: Map<string, RevenueMetric>;
  private vaProfiles: Map<string, VAProfile>;
  private vaTasks: Map<string, VATask>;
  private paymentAccounts: Map<string, PaymentAccount>;
  private paymentEvents: Map<string, PaymentEvent>;
  private automationTasks: Map<string, AutomationTask>;
  private backupJobs: Map<string, BackupJob>;
  private abTests: Map<string, ABTest>;

  constructor() {
    this.users = new Map();
    this.revenueStreams = new Map();
    this.revenueMetrics = new Map();
    this.vaProfiles = new Map();
    this.vaTasks = new Map();
    this.paymentAccounts = new Map();
    this.paymentEvents = new Map();
    this.automationTasks = new Map();
    this.backupJobs = new Map();
    this.abTests = new Map();

    this.seedData();
  }

  private seedData() {
    // Seed revenue streams
    const streams: InsertRevenueStream[] = [
      { name: "TechBlog Network", type: "content_sites", monthlyRevenue: 45000, automationEnabled: true, status: "active" },
      { name: "QuickTools SaaS", type: "micro_saas", monthlyRevenue: 28000, automationEnabled: true, status: "active" },
      { name: "Affiliate Empire", type: "affiliate_marketing", monthlyRevenue: 62000, automationEnabled: true, status: "active" },
      { name: "Template Store", type: "digital_assets", monthlyRevenue: 18000, automationEnabled: true, status: "active" },
      { name: "Dropship Central", type: "ecommerce", monthlyRevenue: 35000, automationEnabled: false, status: "paused" },
      { name: "IP License Hub", type: "licensing", monthlyRevenue: 52000, automationEnabled: true, status: "active" },
      { name: "LeadFlow Pro", type: "lead_generation", monthlyRevenue: 78000, automationEnabled: true, status: "active" },
      { name: "Wholesale Arbitrage", type: "arbitrage", monthlyRevenue: 41000, automationEnabled: true, status: "active" },
      { name: "DataStream API", type: "data_api", monthlyRevenue: 33000, automationEnabled: true, status: "active" },
    ];
    streams.forEach((s) => this.createRevenueStream(s));

    // Seed VA profiles
    const profiles: InsertVAProfile[] = [
      // Original team
      { name: "Alex Rivera", role: "Content Manager", hourlyRate: 25, hoursWorked: 160, tasksCompleted: 45, rating: 4.9, status: "active" },
      { name: "Jordan Chen", role: "SEO Specialist", hourlyRate: 30, hoursWorked: 120, tasksCompleted: 32, rating: 4.8, status: "active" },
      { name: "Sam Wilson", role: "Social Media", hourlyRate: 20, hoursWorked: 80, tasksCompleted: 28, rating: 4.7, status: "away" },
      { name: "Casey Brown", role: "Customer Support", hourlyRate: 18, hoursWorked: 200, tasksCompleted: 156, rating: 4.9, status: "active" },
      // New specialized team
      { name: "Morgan Lee", role: "Lead Generation Specialist", hourlyRate: 35, hoursWorked: 140, tasksCompleted: 67, rating: 4.8, status: "active" },
      { name: "Taylor Kim", role: "Data Analyst", hourlyRate: 40, hoursWorked: 100, tasksCompleted: 38, rating: 4.9, status: "active" },
      { name: "Riley Martinez", role: "Arbitrage Coordinator", hourlyRate: 32, hoursWorked: 120, tasksCompleted: 52, rating: 4.7, status: "active" },
      { name: "Jamie Patel", role: "Automation Monitor", hourlyRate: 28, hoursWorked: 180, tasksCompleted: 89, rating: 4.8, status: "active" },
      { name: "Quinn Foster", role: "Licensing Manager", hourlyRate: 38, hoursWorked: 90, tasksCompleted: 24, rating: 4.9, status: "active" },
      { name: "Drew Thompson", role: "Finance/Payments", hourlyRate: 35, hoursWorked: 110, tasksCompleted: 41, rating: 4.8, status: "active" },
    ];
    profiles.forEach((p) => this.createVAProfile(p));

    // Seed VA tasks
    const tasks: InsertVATask[] = [
      { title: "Write 5 blog posts", description: "Create SEO-optimized content for TechBlog", priority: "high", status: "in_progress", dueDate: "2026-01-15" },
      { title: "Update product listings", description: "Refresh descriptions and images", priority: "medium", status: "pending", dueDate: "2026-01-18" },
      { title: "Respond to customer emails", description: "Clear support inbox", priority: "high", status: "in_progress", dueDate: "2026-01-12" },
      { title: "Audit affiliate links", description: "Check all links are working", priority: "low", status: "completed", dueDate: "2026-01-10" },
      { title: "Social media scheduling", description: "Plan next week content", priority: "medium", status: "pending", dueDate: "2026-01-14" },
    ];
    tasks.forEach((t) => this.createVATask(t));

    // Seed payment accounts and capture their IDs
    const paypalAccount = this.createPaymentAccountSync({ provider: "paypal", accountEmail: "business@example.com", isActive: true, balance: 24500 });
    const googleAccount = this.createPaymentAccountSync({ provider: "google_wallet", accountEmail: "payments@example.com", isActive: true, balance: 8200 });

    // Seed payment events with correct account IDs
    const events: InsertPaymentEvent[] = [
      { accountId: paypalAccount.id, type: "payment", amount: 1250, currency: "USD", status: "completed", timestamp: "2026-01-11 14:30" },
      { accountId: paypalAccount.id, type: "payment", amount: 890, currency: "USD", status: "completed", timestamp: "2026-01-11 12:15" },
      { accountId: googleAccount.id, type: "payout", amount: 5000, currency: "USD", status: "completed", timestamp: "2026-01-10 09:00" },
      { accountId: paypalAccount.id, type: "payment", amount: 2100, currency: "USD", status: "pending", timestamp: "2026-01-11 16:45" },
      { accountId: paypalAccount.id, type: "refund", amount: 150, currency: "USD", status: "completed", timestamp: "2026-01-09 11:20" },
    ];
    events.forEach((e) => this.createPaymentEvent(e));

    // Seed automation tasks - organized by bot category
    const autoTasks: InsertAutomationTask[] = [
      // Existing core bots
      { name: "Content Publishing", type: "content_publishing", schedule: "0 */6 * * *", isEnabled: true, status: "completed", lastRun: "2026-01-11 12:00", nextRun: "2026-01-11 18:00" },
      { name: "Affiliate Link Check", type: "affiliate_check", schedule: "0 0 * * *", isEnabled: true, status: "idle", lastRun: "2026-01-11 00:00", nextRun: "2026-01-12 00:00" },
      { name: "Inventory Sync", type: "inventory_sync", schedule: "*/15 * * * *", isEnabled: true, status: "running", lastRun: "2026-01-11 16:30", nextRun: "2026-01-11 16:45" },
      { name: "Google Sheets Sync", type: "sheets_sync", schedule: "0 * * * *", isEnabled: true, status: "completed", lastRun: "2026-01-11 16:00", nextRun: "2026-01-11 17:00" },
      { name: "Revenue Report", type: "report_generation", schedule: "0 0 * * 0", isEnabled: false, status: "idle", lastRun: "2026-01-05 00:00", nextRun: "2026-01-12 00:00" },
      // Acquisition Bots
      { name: "Content Syndication Bot", type: "content_syndication", schedule: "0 */4 * * *", isEnabled: true, status: "completed", lastRun: "2026-01-13 12:00", nextRun: "2026-01-13 16:00" },
      { name: "Ads Optimizer Bot", type: "ads_optimizer", schedule: "0 */2 * * *", isEnabled: true, status: "running", lastRun: "2026-01-13 14:00", nextRun: "2026-01-13 16:00" },
      { name: "Supplier Crawler Bot", type: "supplier_crawler", schedule: "0 0 */6 * *", isEnabled: true, status: "idle", lastRun: "2026-01-07 00:00", nextRun: "2026-01-13 00:00" },
      { name: "Data Harvester Bot", type: "data_harvester", schedule: "0 */3 * * *", isEnabled: true, status: "completed", lastRun: "2026-01-13 12:00", nextRun: "2026-01-13 15:00" },
      // Operations Bots
      { name: "Product Ingestion Bot", type: "product_ingestion", schedule: "*/30 * * * *", isEnabled: true, status: "running", lastRun: "2026-01-13 14:30", nextRun: "2026-01-13 15:00" },
      { name: "Lead Scoring Bot", type: "lead_scoring", schedule: "*/10 * * * *", isEnabled: true, status: "completed", lastRun: "2026-01-13 14:40", nextRun: "2026-01-13 14:50" },
      { name: "Contract Manager Bot", type: "contract_management", schedule: "0 9 * * *", isEnabled: true, status: "idle", lastRun: "2026-01-13 09:00", nextRun: "2026-01-14 09:00" },
      { name: "Compliance Checker Bot", type: "compliance_checker", schedule: "0 0 * * 1", isEnabled: true, status: "idle", lastRun: "2026-01-06 00:00", nextRun: "2026-01-13 00:00" },
      // Monetization Bots
      { name: "Pricing Optimizer Bot", type: "pricing_optimizer", schedule: "0 */6 * * *", isEnabled: true, status: "completed", lastRun: "2026-01-13 12:00", nextRun: "2026-01-13 18:00" },
      { name: "Payment Reconciliation Bot", type: "payment_reconciliation", schedule: "0 0 * * *", isEnabled: true, status: "completed", lastRun: "2026-01-13 00:00", nextRun: "2026-01-14 00:00" },
      { name: "Affiliate Payout Bot", type: "affiliate_payout", schedule: "0 0 1,15 * *", isEnabled: true, status: "idle", lastRun: "2026-01-01 00:00", nextRun: "2026-01-15 00:00" },
      { name: "Subscription Renewal Bot", type: "subscription_renewal", schedule: "0 8 * * *", isEnabled: true, status: "completed", lastRun: "2026-01-13 08:00", nextRun: "2026-01-14 08:00" },
      // Intelligence Bots
      { name: "Anomaly Detection Bot", type: "anomaly_detection", schedule: "*/5 * * * *", isEnabled: true, status: "running", lastRun: "2026-01-13 14:45", nextRun: "2026-01-13 14:50" },
      { name: "Churn Predictor Bot", type: "churn_predictor", schedule: "0 6 * * *", isEnabled: true, status: "idle", lastRun: "2026-01-13 06:00", nextRun: "2026-01-14 06:00" },
      { name: "Capacity Planner Bot", type: "capacity_planner", schedule: "0 0 * * 0", isEnabled: true, status: "idle", lastRun: "2026-01-12 00:00", nextRun: "2026-01-19 00:00" },
    ];
    autoTasks.forEach((t) => this.createAutomationTask(t));

    // Seed backup jobs - comprehensive backup strategy for 9 revenue streams
    const backups: InsertBackupJob[] = [
      // Core system backups
      { name: "Database Backup", type: "database", schedule: "0 0 * * *", isEnabled: true, status: "completed", lastBackup: "2026-01-11 00:00", nextBackup: "2026-01-12 00:00", size: "1.2GB" },
      { name: "Files Backup", type: "files", schedule: "0 0 * * 0", isEnabled: true, status: "idle", lastBackup: "2026-01-05 00:00", nextBackup: "2026-01-12 00:00", size: "4.8GB" },
      { name: "Full System Backup", type: "full", schedule: "0 0 1 * *", isEnabled: true, status: "idle", lastBackup: "2026-01-01 00:00", nextBackup: "2026-02-01 00:00", size: "12.5GB" },
      // Payment & Financial backups
      { name: "Payment Records Backup", type: "payments", schedule: "0 0 * * *", isEnabled: true, status: "completed", lastBackup: "2026-01-11 00:00", nextBackup: "2026-01-12 00:00", size: "850MB" },
      { name: "Revenue Analytics Backup", type: "analytics", schedule: "0 * * * *", isEnabled: true, status: "completed", lastBackup: "2026-01-11 16:00", nextBackup: "2026-01-11 17:00", size: "320MB" },
      // Operational backups
      { name: "VA Work Logs Backup", type: "va_logs", schedule: "0 0 * * *", isEnabled: true, status: "completed", lastBackup: "2026-01-11 00:00", nextBackup: "2026-01-12 00:00", size: "180MB" },
      { name: "Automation Configs Backup", type: "automation", schedule: "0 */6 * * *", isEnabled: true, status: "idle", lastBackup: "2026-01-11 12:00", nextBackup: "2026-01-11 18:00", size: "45MB" },
      // Revenue stream specific backups
      { name: "API Data Backup", type: "api_data", schedule: "0 */4 * * *", isEnabled: true, status: "completed", lastBackup: "2026-01-11 16:00", nextBackup: "2026-01-11 20:00", size: "2.1GB" },
      { name: "Lead Database Backup", type: "leads", schedule: "0 0 * * *", isEnabled: true, status: "completed", lastBackup: "2026-01-11 00:00", nextBackup: "2026-01-12 00:00", size: "560MB" },
    ];
    backups.forEach((b) => this.createBackupJob(b));
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Revenue Streams
  async getRevenueStreams(): Promise<RevenueStream[]> {
    return Array.from(this.revenueStreams.values());
  }

  async getRevenueStream(id: string): Promise<RevenueStream | undefined> {
    return this.revenueStreams.get(id);
  }

  async createRevenueStream(stream: InsertRevenueStream): Promise<RevenueStream> {
    const id = randomUUID();
    const newStream: RevenueStream = {
      id,
      name: stream.name,
      type: stream.type,
      status: stream.status || "active",
      monthlyRevenue: stream.monthlyRevenue || 0,
      automationEnabled: stream.automationEnabled ?? true,
      config: stream.config || null,
    };
    this.revenueStreams.set(id, newStream);
    return newStream;
  }

  async updateRevenueStream(id: string, data: Partial<RevenueStream>): Promise<RevenueStream | undefined> {
    const stream = this.revenueStreams.get(id);
    if (!stream) return undefined;
    const updated = { ...stream, ...data };
    this.revenueStreams.set(id, updated);
    return updated;
  }

  async toggleRevenueStreamAutomation(id: string): Promise<RevenueStream | undefined> {
    const stream = this.revenueStreams.get(id);
    if (!stream) return undefined;
    const updated = { ...stream, automationEnabled: !stream.automationEnabled };
    this.revenueStreams.set(id, updated);
    return updated;
  }

  // Revenue Metrics
  async getRevenueMetrics(streamId?: string): Promise<RevenueMetric[]> {
    const metrics = Array.from(this.revenueMetrics.values());
    if (streamId) {
      return metrics.filter((m) => m.streamId === streamId);
    }
    return metrics;
  }

  async createRevenueMetric(metric: InsertRevenueMetric): Promise<RevenueMetric> {
    const id = randomUUID();
    const newMetric: RevenueMetric = {
      id,
      streamId: metric.streamId,
      date: metric.date,
      revenue: metric.revenue || 0,
      visitors: metric.visitors || 0,
      conversions: metric.conversions || 0,
    };
    this.revenueMetrics.set(id, newMetric);
    return newMetric;
  }

  // VA Profiles
  async getVAProfiles(): Promise<VAProfile[]> {
    return Array.from(this.vaProfiles.values());
  }

  async getVAProfile(id: string): Promise<VAProfile | undefined> {
    return this.vaProfiles.get(id);
  }

  async createVAProfile(profile: InsertVAProfile): Promise<VAProfile> {
    const id = randomUUID();
    const newProfile: VAProfile = {
      id,
      name: profile.name,
      role: profile.role,
      status: profile.status || "active",
      hourlyRate: profile.hourlyRate || 0,
      hoursWorked: profile.hoursWorked || 0,
      tasksCompleted: profile.tasksCompleted || 0,
      rating: profile.rating || 5,
    };
    this.vaProfiles.set(id, newProfile);
    return newProfile;
  }

  async updateVAProfile(id: string, data: Partial<VAProfile>): Promise<VAProfile | undefined> {
    const profile = this.vaProfiles.get(id);
    if (!profile) return undefined;
    const updated = { ...profile, ...data };
    this.vaProfiles.set(id, updated);
    return updated;
  }

  // VA Tasks
  async getVATasks(): Promise<VATask[]> {
    return Array.from(this.vaTasks.values());
  }

  async getVATask(id: string): Promise<VATask | undefined> {
    return this.vaTasks.get(id);
  }

  async createVATask(task: InsertVATask): Promise<VATask> {
    const id = randomUUID();
    const newTask: VATask = {
      id,
      title: task.title,
      description: task.description || null,
      assigneeId: task.assigneeId || null,
      status: task.status || "pending",
      priority: task.priority || "medium",
      dueDate: task.dueDate || null,
      streamId: task.streamId || null,
    };
    this.vaTasks.set(id, newTask);
    return newTask;
  }

  async updateVATask(id: string, data: Partial<VATask>): Promise<VATask | undefined> {
    const task = this.vaTasks.get(id);
    if (!task) return undefined;
    const updated = { ...task, ...data };
    this.vaTasks.set(id, updated);
    return updated;
  }

  // Payment Accounts
  async getPaymentAccounts(): Promise<PaymentAccount[]> {
    return Array.from(this.paymentAccounts.values());
  }

  async getPaymentAccount(id: string): Promise<PaymentAccount | undefined> {
    return this.paymentAccounts.get(id);
  }

  // Sync version for seeding
  private createPaymentAccountSync(account: InsertPaymentAccount): PaymentAccount {
    const id = randomUUID();
    const newAccount: PaymentAccount = {
      id,
      provider: account.provider,
      accountEmail: account.accountEmail,
      isActive: account.isActive ?? true,
      balance: account.balance || 0,
    };
    this.paymentAccounts.set(id, newAccount);
    return newAccount;
  }

  async createPaymentAccount(account: InsertPaymentAccount): Promise<PaymentAccount> {
    return this.createPaymentAccountSync(account);
  }

  async updatePaymentAccount(id: string, data: Partial<PaymentAccount>): Promise<PaymentAccount | undefined> {
    const account = this.paymentAccounts.get(id);
    if (!account) return undefined;
    const updated = { ...account, ...data };
    this.paymentAccounts.set(id, updated);
    return updated;
  }

  // Payment Events
  async getPaymentEvents(): Promise<PaymentEvent[]> {
    return Array.from(this.paymentEvents.values());
  }

  async createPaymentEvent(event: InsertPaymentEvent): Promise<PaymentEvent> {
    const id = randomUUID();
    const newEvent: PaymentEvent = {
      id,
      accountId: event.accountId,
      type: event.type,
      amount: event.amount,
      currency: event.currency || "USD",
      status: event.status || "completed",
      timestamp: event.timestamp,
      streamId: event.streamId || null,
    };
    this.paymentEvents.set(id, newEvent);
    return newEvent;
  }

  // Automation Tasks
  async getAutomationTasks(): Promise<AutomationTask[]> {
    return Array.from(this.automationTasks.values());
  }

  async getAutomationTask(id: string): Promise<AutomationTask | undefined> {
    return this.automationTasks.get(id);
  }

  async createAutomationTask(task: InsertAutomationTask): Promise<AutomationTask> {
    const id = randomUUID();
    const newTask: AutomationTask = {
      id,
      name: task.name,
      type: task.type,
      schedule: task.schedule,
      isEnabled: task.isEnabled ?? true,
      lastRun: task.lastRun || null,
      nextRun: task.nextRun || null,
      status: task.status || "idle",
      config: task.config || null,
    };
    this.automationTasks.set(id, newTask);
    return newTask;
  }

  async updateAutomationTask(id: string, data: Partial<AutomationTask>): Promise<AutomationTask | undefined> {
    const task = this.automationTasks.get(id);
    if (!task) return undefined;
    const updated = { ...task, ...data };
    this.automationTasks.set(id, updated);
    return updated;
  }

  async runAutomationTask(id: string): Promise<AutomationTask | undefined> {
    const task = this.automationTasks.get(id);
    if (!task) return undefined;
    const now = new Date().toISOString().replace("T", " ").slice(0, 16);
    const updated = {
      ...task,
      status: "running",
      lastRun: now,
    };
    this.automationTasks.set(id, updated);

    // Simulate task completion after 3 seconds
    setTimeout(() => {
      const current = this.automationTasks.get(id);
      if (current && current.status === "running") {
        this.automationTasks.set(id, { ...current, status: "completed" });
      }
    }, 3000);

    return updated;
  }

  // Backup Jobs
  async getBackupJobs(): Promise<BackupJob[]> {
    return Array.from(this.backupJobs.values());
  }

  async getBackupJob(id: string): Promise<BackupJob | undefined> {
    return this.backupJobs.get(id);
  }

  async createBackupJob(job: InsertBackupJob): Promise<BackupJob> {
    const id = randomUUID();
    const newJob: BackupJob = {
      id,
      name: job.name,
      type: job.type,
      schedule: job.schedule,
      isEnabled: job.isEnabled ?? true,
      lastBackup: job.lastBackup || null,
      nextBackup: job.nextBackup || null,
      status: job.status || "idle",
      size: job.size || null,
    };
    this.backupJobs.set(id, newJob);
    return newJob;
  }

  async updateBackupJob(id: string, data: Partial<BackupJob>): Promise<BackupJob | undefined> {
    const job = this.backupJobs.get(id);
    if (!job) return undefined;
    const updated = { ...job, ...data };
    this.backupJobs.set(id, updated);
    return updated;
  }

  async runBackupJob(id: string): Promise<BackupJob | undefined> {
    const job = this.backupJobs.get(id);
    if (!job) return undefined;
    const now = new Date().toISOString().replace("T", " ").slice(0, 16);
    const updated = {
      ...job,
      status: "running",
      lastBackup: now,
    };
    this.backupJobs.set(id, updated);

    // Simulate backup completion after 5 seconds
    setTimeout(() => {
      const current = this.backupJobs.get(id);
      if (current && current.status === "running") {
        this.backupJobs.set(id, { ...current, status: "completed" });
      }
    }, 5000);

    return updated;
  }

  // A/B Tests
  async getABTests(): Promise<ABTest[]> {
    return Array.from(this.abTests.values());
  }

  async getABTest(id: string): Promise<ABTest | undefined> {
    return this.abTests.get(id);
  }

  async createABTest(test: InsertABTest): Promise<ABTest> {
    const id = randomUUID();
    const newTest: ABTest = {
      id,
      name: test.name,
      streamId: test.streamId,
      type: test.type,
      status: test.status || "draft",
      startDate: test.startDate || null,
      endDate: test.endDate || null,
      trafficSplit: test.trafficSplit ?? 50,
      controlConfig: test.controlConfig || null,
      variantConfig: test.variantConfig || null,
      controlVisitors: test.controlVisitors ?? 0,
      variantVisitors: test.variantVisitors ?? 0,
      controlConversions: test.controlConversions ?? 0,
      variantConversions: test.variantConversions ?? 0,
      controlRevenue: test.controlRevenue ?? 0,
      variantRevenue: test.variantRevenue ?? 0,
      winner: test.winner || null,
      confidenceLevel: test.confidenceLevel ?? 0,
    };
    this.abTests.set(id, newTest);
    return newTest;
  }

  async updateABTest(id: string, data: Partial<ABTest>): Promise<ABTest | undefined> {
    const test = this.abTests.get(id);
    if (!test) return undefined;
    const updated = { ...test, ...data };
    this.abTests.set(id, updated);
    return updated;
  }

  async startABTest(id: string): Promise<ABTest | undefined> {
    const test = this.abTests.get(id);
    if (!test) return undefined;
    const now = new Date().toISOString().split("T")[0];
    const updated = {
      ...test,
      status: "running",
      startDate: test.startDate || now,
    };
    this.abTests.set(id, updated);
    
    // Simulate data collection for running tests
    this.simulateABTestData(id);
    
    return updated;
  }

  async pauseABTest(id: string): Promise<ABTest | undefined> {
    const test = this.abTests.get(id);
    if (!test) return undefined;
    const updated = { ...test, status: "paused" };
    this.abTests.set(id, updated);
    return updated;
  }

  async completeABTest(id: string): Promise<ABTest | undefined> {
    const test = this.abTests.get(id);
    if (!test) return undefined;
    const now = new Date().toISOString().split("T")[0];
    
    // Calculate conversion rates
    const controlRate = test.controlVisitors > 0 ? test.controlConversions / test.controlVisitors : 0;
    const variantRate = test.variantVisitors > 0 ? test.variantConversions / test.variantVisitors : 0;
    
    // Calculate statistical confidence using two-proportion z-test approximation
    const confidenceLevel = this.calculateConfidence(
      test.controlConversions,
      test.controlVisitors,
      test.variantConversions,
      test.variantVisitors
    );
    
    // Determine winner based on conversion rates with statistical significance
    let winner = "none";
    if (confidenceLevel >= 95) {
      if (variantRate > controlRate) {
        winner = "variant";
      } else if (controlRate > variantRate) {
        winner = "control";
      }
    }
    
    const updated = {
      ...test,
      status: "completed",
      endDate: now,
      winner,
      confidenceLevel,
    };
    this.abTests.set(id, updated);
    return updated;
  }

  private calculateConfidence(
    controlConversions: number,
    controlVisitors: number,
    variantConversions: number,
    variantVisitors: number
  ): number {
    // Need minimum sample size for meaningful results
    if (controlVisitors < 30 || variantVisitors < 30) {
      return Math.min((controlVisitors + variantVisitors) / 60 * 50, 50);
    }

    const p1 = controlConversions / controlVisitors;
    const p2 = variantConversions / variantVisitors;
    const n1 = controlVisitors;
    const n2 = variantVisitors;

    // Pooled proportion
    const pooled = (controlConversions + variantConversions) / (n1 + n2);
    
    // Standard error
    const se = Math.sqrt(pooled * (1 - pooled) * (1/n1 + 1/n2));
    
    if (se === 0) return 50;
    
    // Z-score
    const z = Math.abs(p2 - p1) / se;
    
    // Convert z-score to confidence level (approximation)
    // z=1.645 -> 90%, z=1.96 -> 95%, z=2.576 -> 99%
    let confidence: number;
    if (z < 1.0) {
      confidence = 50 + (z / 1.0) * 18;
    } else if (z < 1.645) {
      confidence = 68 + ((z - 1.0) / 0.645) * 22;
    } else if (z < 1.96) {
      confidence = 90 + ((z - 1.645) / 0.315) * 5;
    } else if (z < 2.576) {
      confidence = 95 + ((z - 1.96) / 0.616) * 4;
    } else {
      confidence = 99;
    }
    
    return Math.min(Math.round(confidence * 10) / 10, 99.9);
  }

  async deleteABTest(id: string): Promise<boolean> {
    return this.abTests.delete(id);
  }

  private simulateABTestData(id: string) {
    const interval = setInterval(() => {
      const test = this.abTests.get(id);
      if (!test || test.status !== "running") {
        clearInterval(interval);
        return;
      }
      
      // Add random visitors and conversions
      const controlNewVisitors = Math.floor(Math.random() * 50) + 10;
      const variantNewVisitors = Math.floor(Math.random() * 50) + 10;
      const controlNewConversions = Math.floor(controlNewVisitors * (0.02 + Math.random() * 0.03));
      const variantNewConversions = Math.floor(variantNewVisitors * (0.025 + Math.random() * 0.035));
      const avgOrderValue = 50 + Math.random() * 100;
      
      const newControlVisitors = test.controlVisitors + controlNewVisitors;
      const newVariantVisitors = test.variantVisitors + variantNewVisitors;
      const newControlConversions = test.controlConversions + controlNewConversions;
      const newVariantConversions = test.variantConversions + variantNewConversions;
      
      // Calculate real confidence based on accumulated data
      const confidenceLevel = this.calculateConfidence(
        newControlConversions,
        newControlVisitors,
        newVariantConversions,
        newVariantVisitors
      );
      
      const updated = {
        ...test,
        controlVisitors: newControlVisitors,
        variantVisitors: newVariantVisitors,
        controlConversions: newControlConversions,
        variantConversions: newVariantConversions,
        controlRevenue: test.controlRevenue + controlNewConversions * avgOrderValue,
        variantRevenue: test.variantRevenue + variantNewConversions * avgOrderValue,
        confidenceLevel,
      };
      this.abTests.set(id, updated);
    }, 5000);
  }

  // Dashboard
  async getDashboardStats(): Promise<DashboardStats> {
    const streams = await this.getRevenueStreams();
    const profiles = await this.getVAProfiles();
    const tasks = await this.getAutomationTasks();

    const totalRevenue = streams.reduce((sum, s) => sum + s.monthlyRevenue, 0);
    const activeStreams = streams.filter((s) => s.status === "active").length;
    const enabledAutomation = tasks.filter((t) => t.isEnabled).length;
    const totalAutomation = tasks.length;
    const automationUptime = totalAutomation > 0 ? Math.round((enabledAutomation / totalAutomation) * 100) : 0;

    const avgRating = profiles.length > 0
      ? profiles.reduce((sum, p) => sum + p.rating, 0) / profiles.length
      : 0;
    const vaPerformance = Math.round(avgRating * 20);

    const kpis: KPISummary = {
      totalRevenue,
      activeStreams,
      automationUptime,
      vaPerformance,
      revenueChange: 12.5,
      streamsChange: 0,
      uptimeChange: 2.3,
      performanceChange: 1.8,
    };

    const revenueByStream = streams.map((s) => ({
      type: s.type,
      revenue: s.monthlyRevenue,
    }));

    const recentActivity = [
      { id: "1", type: "revenue", message: "Received $1,250 from TechBlog Network", timestamp: "2 hours ago" },
      { id: "2", type: "automation", message: "Content Publishing task completed", timestamp: "4 hours ago" },
      { id: "3", type: "va", message: "Alex completed 3 blog posts", timestamp: "6 hours ago" },
      { id: "4", type: "backup", message: "Database backup completed successfully", timestamp: "12 hours ago" },
      { id: "5", type: "success", message: "Google Sheets sync completed", timestamp: "1 day ago" },
    ];

    const revenueHistory = Array.from({ length: 30 }).map((_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      revenue: Math.floor(Math.random() * 50000) + 30000,
    }));

    return {
      kpis,
      revenueByStream,
      recentActivity,
      revenueHistory,
    };
  }
}

export const storage = new MemStorage();
