import express from "express";
import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import fs from "fs";
import https from "https";
import url from "url";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const isVercel = !!process.env.VERCEL;
const REFERRALS_FILE = isVercel 
  ? path.join("/tmp", "referrals.json")
  : path.join(process.cwd(), "referrals.json");
const SETTINGS_FILE = isVercel
  ? path.join("/tmp", "settings.json")
  : path.join(process.cwd(), "settings.json");

function getReferrals() {
  try {
    if (fs.existsSync(REFERRALS_FILE)) {
      const data = fs.readFileSync(REFERRALS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error("Error reading referrals file:", error);
  }
  return [];
}

function saveReferrals(referrals: any[]) {
  try {
    fs.writeFileSync(REFERRALS_FILE, JSON.stringify(referrals, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing referrals file:", error);
  }
}

function getSettings() {
  let googleScriptUrl = process.env.GOOGLE_SCRIPT_URL || "";
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const data = fs.readFileSync(SETTINGS_FILE, "utf-8");
      const parsed = JSON.parse(data);
      if (parsed && parsed.googleScriptUrl) {
        googleScriptUrl = parsed.googleScriptUrl;
      }
    }
  } catch (error) {
    console.error("Error reading settings file:", error);
  }
  return {
    googleScriptUrl
  };
}

function saveSettings(settings: any) {
  try {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing settings file:", error);
  }
}

function postToGoogleSheets(targetUrl: string, data: any): Promise<any> {
  return new Promise((resolve, reject) => {
    try {
      const parsedUrl = url.parse(targetUrl);
      const postData = JSON.stringify(data);

      const options: https.RequestOptions = {
        hostname: parsedUrl.hostname,
        path: parsedUrl.path,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(postData),
        },
        // cPanel servers might have local certificate chain issues; bypass verification to ensure delivery
        rejectUnauthorized: false
      };

      const req = https.request(options, (res) => {
        // Google Apps Script usually returns 302 redirect.
        // The doPost execution runs BEFORE the redirect is sent, so the sheet updates immediately.
        // Therefore, any 2xx or 3xx status code indicates a successful sheet submission!
        if (res.statusCode && res.statusCode >= 200 && res.statusCode < 400) {
          resolve({ success: true, statusCode: res.statusCode });
        } else {
          let body = "";
          res.on("data", (chunk) => { body += chunk; });
          res.on("end", () => {
            resolve({ success: false, statusCode: res.statusCode, body });
          });
        }
      });

      req.on("error", (e) => {
        reject(e);
      });

      req.write(postData);
      req.end();
    } catch (err) {
      reject(err);
    }
  });
}

// cPanel SMTP configuration
const smtpHost = process.env.SMTP_HOST || "mail.ilearn-global.com";
const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
const smtpUser = process.env.SMTP_USER || "registrations@ilearn-global.com";
const smtpPass = process.env.SMTP_PASSWORD || "nEtQ[ZgRrZ8ZA3K9";
const recipientEmail = process.env.NOTIFICATION_RECIPIENT || "it@ilearn-global.com";

const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpPort === 465, // true for port 465, false for 587 or other ports
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
  tls: {
    // cPanel servers might have local certificate mismatches, bypass verification to ensure delivery
    rejectUnauthorized: false
  },
  connectionTimeout: 8000, // 8 seconds timeout
  greetingTimeout: 8000,   // 8 seconds timeout
  socketTimeout: 10000,     // 10 seconds socket timeout
});

// API endpoint to send emails
app.post("/api/send-email", async (req, res) => {
  const { type, data } = req.body;

  if (!type || !data) {
    return res.status(400).json({ success: false, error: "Missing type or data" });
  }

  let subject = "";
  let htmlContent = "";

  if (type === "contact") {
    const { name, email, phone, program, message } = data;
    subject = `New Contact Form Submission: ${name}`;
    htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #f8fafc;">
        <h2 style="color: #0F172A; border-bottom: 2px solid #3B82F6; padding-bottom: 10px; margin-top: 0;">New Contact Message Received</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569; width: 30%;">Full Name:</td>
            <td style="padding: 8px 0; color: #0f172a;">${name || "Not Provided"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email Address:</td>
            <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Phone Number:</td>
            <td style="padding: 8px 0; color: #0f172a;">${phone || "Not Provided"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Class Interest:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: bold;">${program || "Not Provided"}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 15px; background-color: #ffffff; border-left: 4px solid #3B82F6; border-radius: 4px;">
          <h4 style="margin-top: 0; margin-bottom: 8px; color: #1e293b;">Message:</h4>
          <p style="margin: 0; color: #334155; line-height: 1.5; white-space: pre-wrap;">${message || ""}</p>
        </div>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
        <p style="font-size: 11px; color: #64748b; text-align: center; margin: 0;">Sent automatically from iLearn Global Educational Platform</p>
      </div>
    `;
  } else if (type === "registration") {
    const { firstName, lastName, email, phone, service, residence, message } = data;
    subject = `New Course Registration: ${firstName} ${lastName} (${service})`;
    htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #f8fafc;">
        <h2 style="color: #0F172A; border-bottom: 2px solid #E11D48; padding-bottom: 10px; margin-top: 0;">New Student Enrollment</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569; width: 35%;">First Name:</td>
            <td style="padding: 8px 0; color: #0f172a;">${firstName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Last Name:</td>
            <td style="padding: 8px 0; color: #0f172a;">${lastName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email Address:</td>
            <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Phone Number:</td>
            <td style="padding: 8px 0; color: #0f172a;">${phone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Interested Service:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: bold;">${service}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Residence:</td>
            <td style="padding: 8px 0; color: #0f172a;">${residence}</td>
          </tr>
        </table>
        ${
          message
            ? `
        <div style="margin-top: 20px; padding: 15px; background-color: #ffffff; border-left: 4px solid #E11D48; border-radius: 4px;">
          <h4 style="margin-top: 0; margin-bottom: 8px; color: #1e293b;">Message/Notes:</h4>
          <p style="margin: 0; color: #334155; line-height: 1.5; white-space: pre-wrap;">${message}</p>
        </div>
        `
            : ""
        }
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
        <p style="font-size: 11px; color: #64748b; text-align: center; margin: 0;">Sent automatically from iLearn Global Educational Platform</p>
      </div>
    `;
  } else if (type === "agent-registration") {
    const { 
      studentFirstName, 
      studentLastName, 
      studentReferenceNumber, 
      examType, 
      bookingDate, 
      examDate, 
      agencyName, 
      agentsName,
      agentsPhone, 
      agentsEmail 
    } = data;
    subject = `Agent Student Referral: ${studentFirstName} ${studentLastName} (${examType}) - ${agencyName}`;
    htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #f8fafc;">
        <h2 style="color: #0F172A; border-bottom: 2px solid #10B981; padding-bottom: 10px; margin-top: 0;">Agent Student Referral Submitted</h2>
        
        <h3 style="color: #1e293b; margin-top: 20px; margin-bottom: 10px; font-size: 16px; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px;">Referred Student Details</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 6px 0; font-weight: bold; color: #475569; width: 40%;">Student Name:</td>
            <td style="padding: 6px 0; color: #0f172a;">${studentFirstName} ${studentLastName}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold; color: #475569;">Student Ref Number:</td>
            <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${studentReferenceNumber}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold; color: #475569;">Exam Type:</td>
            <td style="padding: 6px 0; color: #0f172a;">${examType}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold; color: #475569;">Booking Date:</td>
            <td style="padding: 6px 0; color: #0f172a;">${bookingDate}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold; color: #475569;">Exam Date:</td>
            <td style="padding: 6px 0; color: #0f172a;">${examDate}</td>
          </tr>
        </table>

        <h3 style="color: #1e293b; margin-top: 25px; margin-bottom: 10px; font-size: 16px; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px;">Agent & Agency Details</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 6px 0; font-weight: bold; color: #475569; width: 40%;">Agency Name:</td>
            <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${agencyName}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold; color: #475569;">Agent's Name:</td>
            <td style="padding: 6px 0; color: #0f172a;">${agentsName || ''}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold; color: #475569;">Agent's Email:</td>
            <td style="padding: 6px 0; color: #0f172a;"><a href="mailto:${agentsEmail}">${agentsEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 6px 0; font-weight: bold; color: #475569;">Agent's Phone Number:</td>
            <td style="padding: 6px 0; color: #0f172a;">${agentsPhone}</td>
          </tr>
        </table>

        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 25px 0;" />
        <p style="font-size: 11px; color: #64748b; text-align: center; margin: 0;">Sent automatically from iLearn Global Educational Platform</p>
      </div>
    `;
  } else {
    return res.status(400).json({ success: false, error: "Invalid form type" });
  }

  // 1. If agent-registration, save locally and sync in real-time to Google Sheets FIRST
  let newReferral: any = null;
  if (type === "agent-registration") {
    newReferral = {
      id: `ref-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...data
    };
    
    try {
      const referrals = getReferrals();
      referrals.unshift(newReferral);
      saveReferrals(referrals);
    } catch (saveErr) {
      console.error("Error saving referral locally:", saveErr);
    }

    // Sync to central Google Sheets in real-time if URL is configured!
    try {
      const settings = getSettings();
      if (settings.googleScriptUrl) {
        console.log("Syncing referral to central Google Sheet in real-time...", settings.googleScriptUrl);
        postToGoogleSheets(settings.googleScriptUrl, newReferral)
          .then((result) => {
            console.log("Central Sheets Sync Response:", result);
          })
          .catch((err) => {
            console.error("Central Sheets Sync Network Error:", err);
          });
      }
    } catch (syncErr) {
      console.error("Error initiating central Google Sheet sync:", syncErr);
    }
  }

  // 2. Attempt to send email, but do not fail the request or crash the function if it fails/times out
  let emailSent = false;
  let messageId = "";
  try {
    const mailOptions = {
      from: `"iLearn Global Notifications" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: data.email || (newReferral ? newReferral.agentsEmail : undefined),
      subject: subject,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.messageId);
    emailSent = true;
    messageId = info.messageId;
  } catch (error: any) {
    console.error("Nodemailer failed or timed out, proceeding gracefully:", error);
  }

  return res.status(200).json({ 
    success: true, 
    emailSent, 
    messageId,
    message: emailSent ? "Successfully processed and notification email sent." : "Processed successfully (email delivery offline)."
  });
});

// GET all agent referrals for Admin Portal
app.get("/api/agent-referrals", (req, res) => {
  res.json(getReferrals());
});

// DELETE a referral from Admin Portal
app.delete("/api/agent-referrals/:id", (req, res) => {
  const { id } = req.params;
  try {
    const referrals = getReferrals();
    const filtered = referrals.filter((r: any) => r.id !== id);
    saveReferrals(filtered);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET settings (specifically Google Apps Script central URL)
app.get("/api/settings", (req, res) => {
  res.json(getSettings());
});

// POST settings (specifically update Google Apps Script central URL)
app.post("/api/settings", (req, res) => {
  const { googleScriptUrl } = req.body;
  try {
    const settings = getSettings();
    settings.googleScriptUrl = googleScriptUrl || "";
    saveSettings(settings);
    res.json({ success: true, settings });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST manually sync a referral to central Google Sheets
app.post("/api/sync-to-central", async (req, res) => {
  const { referralId } = req.body;
  try {
    const referrals = getReferrals();
    const referral = referrals.find((r: any) => r.id === referralId);
    if (!referral) {
      return res.status(404).json({ success: false, error: "Referral not found" });
    }

    const settings = getSettings();
    if (!settings.googleScriptUrl) {
      return res.status(400).json({ success: false, error: "Central Google Sheet script URL is not configured." });
    }

    const result = await postToGoogleSheets(settings.googleScriptUrl, referral);
    console.log("Manual Sync Result:", result);

    res.json({ success: result.success, details: result });
  } catch (err: any) {
    console.error("Manual central sync failed:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Vite middleware for development or Static Server for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
