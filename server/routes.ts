import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertRevenueStreamSchema,
  insertVAProfileSchema,
  insertVATaskSchema,
  insertPaymentAccountSchema,
  insertPaymentEventSchema,
  insertAutomationTaskSchema,
  insertBackupJobSchema,
  insertABTestSchema,
  updateABTestSchema,
} from "@shared/schema";

const serverStartTime = Date.now();

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Health check endpoint for uptime monitoring
  app.get("/health", (req, res) => {
    const uptime = Math.floor((Date.now() - serverStartTime) / 1000);
    const uptimeFormatted = {
      days: Math.floor(uptime / 86400),
      hours: Math.floor((uptime % 86400) / 3600),
      minutes: Math.floor((uptime % 3600) / 60),
      seconds: uptime % 60,
    };
    
    res.json({
      status: "healthy",
      uptime: uptime,
      uptimeFormatted: `${uptimeFormatted.days}d ${uptimeFormatted.hours}h ${uptimeFormatted.minutes}m ${uptimeFormatted.seconds}s`,
      timestamp: new Date().toISOString(),
      version: "1.0.0",
      service: "StevRay StealthForge",
      checks: {
        server: "operational",
        database: "operational",
        automation: "operational",
      }
    });
  });

  // Dashboard
  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Revenue Streams
  app.get("/api/revenue-streams", async (req, res) => {
    try {
      const streams = await storage.getRevenueStreams();
      res.json(streams);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch revenue streams" });
    }
  });

  app.get("/api/revenue-streams/:id", async (req, res) => {
    try {
      const stream = await storage.getRevenueStream(req.params.id);
      if (!stream) {
        return res.status(404).json({ message: "Revenue stream not found" });
      }
      res.json(stream);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch revenue stream" });
    }
  });

  app.post("/api/revenue-streams", async (req, res) => {
    try {
      const parsed = insertRevenueStreamSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const stream = await storage.createRevenueStream(parsed.data);
      res.status(201).json(stream);
    } catch (error) {
      res.status(500).json({ message: "Failed to create revenue stream" });
    }
  });

  app.patch("/api/revenue-streams/:id", async (req, res) => {
    try {
      const stream = await storage.updateRevenueStream(req.params.id, req.body);
      if (!stream) {
        return res.status(404).json({ message: "Revenue stream not found" });
      }
      res.json(stream);
    } catch (error) {
      res.status(500).json({ message: "Failed to update revenue stream" });
    }
  });

  app.patch("/api/revenue-streams/:id/toggle", async (req, res) => {
    try {
      const stream = await storage.toggleRevenueStreamAutomation(req.params.id);
      if (!stream) {
        return res.status(404).json({ message: "Revenue stream not found" });
      }
      res.json(stream);
    } catch (error) {
      res.status(500).json({ message: "Failed to toggle automation" });
    }
  });

  // VA Profiles
  app.get("/api/va-profiles", async (req, res) => {
    try {
      const profiles = await storage.getVAProfiles();
      res.json(profiles);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch VA profiles" });
    }
  });

  app.get("/api/va-profiles/:id", async (req, res) => {
    try {
      const profile = await storage.getVAProfile(req.params.id);
      if (!profile) {
        return res.status(404).json({ message: "VA profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch VA profile" });
    }
  });

  app.post("/api/va-profiles", async (req, res) => {
    try {
      const parsed = insertVAProfileSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const profile = await storage.createVAProfile(parsed.data);
      res.status(201).json(profile);
    } catch (error) {
      res.status(500).json({ message: "Failed to create VA profile" });
    }
  });

  app.patch("/api/va-profiles/:id", async (req, res) => {
    try {
      const profile = await storage.updateVAProfile(req.params.id, req.body);
      if (!profile) {
        return res.status(404).json({ message: "VA profile not found" });
      }
      res.json(profile);
    } catch (error) {
      res.status(500).json({ message: "Failed to update VA profile" });
    }
  });

  // VA Tasks
  app.get("/api/va-tasks", async (req, res) => {
    try {
      const tasks = await storage.getVATasks();
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch VA tasks" });
    }
  });

  app.get("/api/va-tasks/:id", async (req, res) => {
    try {
      const task = await storage.getVATask(req.params.id);
      if (!task) {
        return res.status(404).json({ message: "VA task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch VA task" });
    }
  });

  app.post("/api/va-tasks", async (req, res) => {
    try {
      const parsed = insertVATaskSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const task = await storage.createVATask(parsed.data);
      res.status(201).json(task);
    } catch (error) {
      res.status(500).json({ message: "Failed to create VA task" });
    }
  });

  app.patch("/api/va-tasks/:id", async (req, res) => {
    try {
      const task = await storage.updateVATask(req.params.id, req.body);
      if (!task) {
        return res.status(404).json({ message: "VA task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ message: "Failed to update VA task" });
    }
  });

  // Payment Accounts
  app.get("/api/payment-accounts", async (req, res) => {
    try {
      const accounts = await storage.getPaymentAccounts();
      res.json(accounts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch payment accounts" });
    }
  });

  app.get("/api/payment-accounts/:id", async (req, res) => {
    try {
      const account = await storage.getPaymentAccount(req.params.id);
      if (!account) {
        return res.status(404).json({ message: "Payment account not found" });
      }
      res.json(account);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch payment account" });
    }
  });

  app.post("/api/payment-accounts", async (req, res) => {
    try {
      const parsed = insertPaymentAccountSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const account = await storage.createPaymentAccount(parsed.data);
      res.status(201).json(account);
    } catch (error) {
      res.status(500).json({ message: "Failed to create payment account" });
    }
  });

  app.patch("/api/payment-accounts/:id", async (req, res) => {
    try {
      const account = await storage.updatePaymentAccount(req.params.id, req.body);
      if (!account) {
        return res.status(404).json({ message: "Payment account not found" });
      }
      res.json(account);
    } catch (error) {
      res.status(500).json({ message: "Failed to update payment account" });
    }
  });

  // Payment Events
  app.get("/api/payment-events", async (req, res) => {
    try {
      const events = await storage.getPaymentEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch payment events" });
    }
  });

  app.post("/api/payment-events", async (req, res) => {
    try {
      const parsed = insertPaymentEventSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const event = await storage.createPaymentEvent(parsed.data);
      res.status(201).json(event);
    } catch (error) {
      res.status(500).json({ message: "Failed to create payment event" });
    }
  });

  // Automation Tasks
  app.get("/api/automation-tasks", async (req, res) => {
    try {
      const tasks = await storage.getAutomationTasks();
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch automation tasks" });
    }
  });

  app.get("/api/automation-tasks/:id", async (req, res) => {
    try {
      const task = await storage.getAutomationTask(req.params.id);
      if (!task) {
        return res.status(404).json({ message: "Automation task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch automation task" });
    }
  });

  app.post("/api/automation-tasks", async (req, res) => {
    try {
      const parsed = insertAutomationTaskSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const task = await storage.createAutomationTask(parsed.data);
      res.status(201).json(task);
    } catch (error) {
      res.status(500).json({ message: "Failed to create automation task" });
    }
  });

  app.patch("/api/automation-tasks/:id", async (req, res) => {
    try {
      const task = await storage.updateAutomationTask(req.params.id, req.body);
      if (!task) {
        return res.status(404).json({ message: "Automation task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ message: "Failed to update automation task" });
    }
  });

  app.post("/api/automation-tasks/:id/run", async (req, res) => {
    try {
      const task = await storage.runAutomationTask(req.params.id);
      if (!task) {
        return res.status(404).json({ message: "Automation task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ message: "Failed to run automation task" });
    }
  });

  // Backup Jobs
  app.get("/api/backup-jobs", async (req, res) => {
    try {
      const jobs = await storage.getBackupJobs();
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch backup jobs" });
    }
  });

  app.get("/api/backup-jobs/:id", async (req, res) => {
    try {
      const job = await storage.getBackupJob(req.params.id);
      if (!job) {
        return res.status(404).json({ message: "Backup job not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch backup job" });
    }
  });

  app.post("/api/backup-jobs", async (req, res) => {
    try {
      const parsed = insertBackupJobSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const job = await storage.createBackupJob(parsed.data);
      res.status(201).json(job);
    } catch (error) {
      res.status(500).json({ message: "Failed to create backup job" });
    }
  });

  app.patch("/api/backup-jobs/:id", async (req, res) => {
    try {
      const job = await storage.updateBackupJob(req.params.id, req.body);
      if (!job) {
        return res.status(404).json({ message: "Backup job not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ message: "Failed to update backup job" });
    }
  });

  app.post("/api/backup-jobs/:id/run", async (req, res) => {
    try {
      const job = await storage.runBackupJob(req.params.id);
      if (!job) {
        return res.status(404).json({ message: "Backup job not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ message: "Failed to run backup job" });
    }
  });

  // A/B Tests
  app.get("/api/ab-tests", async (req, res) => {
    try {
      const tests = await storage.getABTests();
      res.json(tests);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch A/B tests" });
    }
  });

  app.get("/api/ab-tests/:id", async (req, res) => {
    try {
      const test = await storage.getABTest(req.params.id);
      if (!test) {
        return res.status(404).json({ message: "A/B test not found" });
      }
      res.json(test);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch A/B test" });
    }
  });

  app.post("/api/ab-tests", async (req, res) => {
    try {
      const parsed = insertABTestSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const test = await storage.createABTest(parsed.data);
      res.status(201).json(test);
    } catch (error) {
      res.status(500).json({ message: "Failed to create A/B test" });
    }
  });

  app.patch("/api/ab-tests/:id", async (req, res) => {
    try {
      const parsed = updateABTestSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.errors });
      }
      const test = await storage.updateABTest(req.params.id, parsed.data);
      if (!test) {
        return res.status(404).json({ message: "A/B test not found" });
      }
      res.json(test);
    } catch (error) {
      res.status(500).json({ message: "Failed to update A/B test" });
    }
  });

  app.post("/api/ab-tests/:id/start", async (req, res) => {
    try {
      const test = await storage.startABTest(req.params.id);
      if (!test) {
        return res.status(404).json({ message: "A/B test not found" });
      }
      res.json(test);
    } catch (error) {
      res.status(500).json({ message: "Failed to start A/B test" });
    }
  });

  app.post("/api/ab-tests/:id/pause", async (req, res) => {
    try {
      const test = await storage.pauseABTest(req.params.id);
      if (!test) {
        return res.status(404).json({ message: "A/B test not found" });
      }
      res.json(test);
    } catch (error) {
      res.status(500).json({ message: "Failed to pause A/B test" });
    }
  });

  app.post("/api/ab-tests/:id/complete", async (req, res) => {
    try {
      const test = await storage.completeABTest(req.params.id);
      if (!test) {
        return res.status(404).json({ message: "A/B test not found" });
      }
      res.json(test);
    } catch (error) {
      res.status(500).json({ message: "Failed to complete A/B test" });
    }
  });

  app.delete("/api/ab-tests/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteABTest(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "A/B test not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete A/B test" });
    }
  });

  // SEO: Robots.txt
  app.get("/robots.txt", (req, res) => {
    const robotsTxt = `# StevRay StealthForge Robots.txt
User-agent: *
Allow: /
Allow: /services
Disallow: /api/
Disallow: /dashboard
Disallow: /admin

# Sitemaps
Sitemap: https://stevray-stealthforge.replit.app/sitemap.xml

# Crawl-delay for respectful crawling
Crawl-delay: 1
`;
    res.type("text/plain");
    res.send(robotsTxt);
  });

  // SEO: Sitemap.xml
  app.get("/sitemap.xml", async (req, res) => {
    const baseUrl = "https://stevray-stealthforge.replit.app";
    const today = new Date().toISOString().split("T")[0];
    
    const staticPages = [
      { url: "/", priority: "1.0", changefreq: "daily" },
      { url: "/services", priority: "0.9", changefreq: "weekly" },
    ];

    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
`;

    for (const page of staticPages) {
      sitemap += `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>
`;
    }

    sitemap += `</urlset>`;

    res.type("application/xml");
    res.send(sitemap);
  });

  return httpServer;
}
