const pptxgen = require("pptxgenjs");

// Create presentation
const pres = new pptxgen();

// Set presentation properties
pres.layout = "LAYOUT_16x9";
pres.title = "Etherfuse FX";
pres.author = "Etherfuse";
pres.company = "Etherfuse";

// ============================================
// DARK THEME COLOR PALETTE
// Premium, restrained design - not "crypto bro"
// ============================================
const colors = {
  // Backgrounds
  bg: "0A0A0A",           // Near-black primary
  bgCard: "141414",       // Slightly lighter for cards
  bgSubtle: "1A1A1A",     // Subtle differentiation

  // Accent colors
  lime: "C8FF00",         // Primary accent - use sparingly (10%)
  limeSubtle: "9ACC00",   // Muted lime for less emphasis

  // Semantic colors
  success: "22C55E",      // Green for positive
  danger: "EF4444",       // Red for negative/problems
  dangerSubtle: "DC2626", // Darker red

  // Text colors
  white: "FFFFFF",        // Primary text
  gray100: "F5F5F5",      // High emphasis
  gray300: "D4D4D4",      // Medium emphasis
  gray400: "A3A3A3",      // Lower emphasis
  gray500: "737373",      // Muted text
  gray600: "525252",      // Very muted
  gray700: "404040",      // Borders
  gray800: "262626",      // Subtle borders

  // Functional
  border: "333333",       // Standard border
  borderLight: "444444",  // Lighter border
};

// Helper styles for dark theme
const titleStyle = { fontSize: 44, fontFace: "Helvetica Neue", color: colors.white, bold: true };
const subtitleStyle = { fontSize: 20, fontFace: "Helvetica Neue", color: colors.gray400 };
const bodyStyle = { fontSize: 14, fontFace: "Helvetica Neue", color: colors.gray300 };
const smallStyle = { fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray500 };
const accentStyle = { fontSize: 18, fontFace: "Helvetica Neue", color: colors.lime, bold: true };

// ============================================
// SLIDE 1: TITLE
// ============================================
let slide1 = pres.addSlide();
slide1.background = { color: colors.bg };

// Logo placeholder - lime accent line
slide1.addShape(pres.ShapeType.rect, { x: 0.5, y: 0.5, w: 0.08, h: 0.5, fill: { color: colors.lime } });
slide1.addText("ETHERFUSE", { x: 0.7, y: 0.5, w: 3, h: 0.5, fontSize: 16, fontFace: "Helvetica Neue", color: colors.white, bold: true, valign: "middle" });

// Main title
slide1.addText("Etherfuse FX", { x: 0.5, y: 1.8, w: 9, h: 0.9, fontSize: 56, fontFace: "Helvetica Neue", color: colors.white, bold: true });

// Value prop - the killer line (FIXED: 5-20 bps instead of 20-5 bps)
slide1.addText([
  { text: "USDC → MXN at ", options: { color: colors.gray300 } },
  { text: "5-20 bps", options: { color: colors.lime, bold: true } },
  { text: ".", options: { color: colors.gray300 } }
], { x: 0.5, y: 2.8, w: 9, h: 0.5, fontSize: 24, fontFace: "Helvetica Neue" });

slide1.addText([
  { text: "30-second settlement. ", options: { color: colors.gray400 } },
  { text: "6% yield", options: { color: colors.lime } },
  { text: " on float.", options: { color: colors.gray400 } }
], { x: 0.5, y: 3.3, w: 9, h: 0.5, fontSize: 20, fontFace: "Helvetica Neue" });

// Subtle bottom accent line
slide1.addShape(pres.ShapeType.rect, { x: 0.5, y: 4.9, w: 2, h: 0.03, fill: { color: colors.lime } });

// ============================================
// SLIDE 2: THE PROBLEM
// ============================================
let slide2 = pres.addSlide();
slide2.background = { color: colors.bg };

slide2.addText("The Problem", { x: 0.5, y: 0.4, w: 9, h: 0.7, ...titleStyle });
slide2.addText("Your FX is costing more than you think", { x: 0.5, y: 1.1, w: 9, h: 0.4, ...subtitleStyle });

// Problem box 1 - What You're Paying (with red accent)
slide2.addShape(pres.ShapeType.roundRect, { x: 0.5, y: 1.7, w: 4.3, h: 2.6, fill: { color: colors.bgCard }, line: { color: colors.gray700, pt: 1 } });
slide2.addShape(pres.ShapeType.rect, { x: 0.5, y: 1.7, w: 0.06, h: 2.6, fill: { color: colors.danger } });
slide2.addText("WHAT YOU'RE PAYING", { x: 0.75, y: 1.9, w: 4, h: 0.3, fontSize: 11, fontFace: "Helvetica Neue", color: colors.danger, bold: true });
slide2.addText("2-4%", { x: 0.75, y: 2.3, w: 4, h: 0.8, fontSize: 52, fontFace: "Helvetica Neue", color: colors.danger, bold: true });
slide2.addText("FX spread on every transfer", { x: 0.75, y: 3.1, w: 4, h: 0.3, fontSize: 13, fontFace: "Helvetica Neue", color: colors.gray400 });
slide2.addText([
  { text: "At $10M/month = ", options: { color: colors.gray500 } },
  { text: "$200K-400K/month lost", options: { color: colors.danger, bold: true } }
], { x: 0.75, y: 3.6, w: 4, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue" });

// Problem box 2 - How Long You Wait
slide2.addShape(pres.ShapeType.roundRect, { x: 5.2, y: 1.7, w: 4.3, h: 2.6, fill: { color: colors.bgCard }, line: { color: colors.gray700, pt: 1 } });
slide2.addShape(pres.ShapeType.rect, { x: 5.2, y: 1.7, w: 0.06, h: 2.6, fill: { color: colors.danger } });
slide2.addText("HOW LONG YOU WAIT", { x: 5.45, y: 1.9, w: 4, h: 0.3, fontSize: 11, fontFace: "Helvetica Neue", color: colors.danger, bold: true });
slide2.addText("1-3 days", { x: 5.45, y: 2.3, w: 4, h: 0.8, fontSize: 52, fontFace: "Helvetica Neue", color: colors.danger, bold: true });
slide2.addText("Settlement time", { x: 5.45, y: 3.1, w: 4, h: 0.3, fontSize: 13, fontFace: "Helvetica Neue", color: colors.gray400 });
slide2.addText("Delays = complaints, churn, cash flow issues", { x: 5.45, y: 3.6, w: 4, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray500 });

// UPDATED: Annual figure instead of monthly
slide2.addText("That's $2.4M per year walking out the door.", { x: 0.5, y: 4.6, w: 9, h: 0.3, fontSize: 14, fontFace: "Helvetica Neue", color: colors.gray500, align: "center" });

// ============================================
// SLIDE 3: TURN FX INTO REVENUE (MOVED UP)
// ============================================
let slide3 = pres.addSlide();
slide3.background = { color: colors.bg };

slide3.addText("Turn FX Into Revenue", { x: 0.5, y: 0.4, w: 9, h: 0.7, ...titleStyle });
slide3.addText("The White-Label Model", { x: 0.5, y: 1.1, w: 9, h: 0.4, ...subtitleStyle });

// Today box (red accent)
slide3.addShape(pres.ShapeType.roundRect, { x: 0.5, y: 1.7, w: 4.3, h: 1.6, fill: { color: colors.bgCard }, line: { color: colors.gray700, pt: 1 } });
slide3.addShape(pres.ShapeType.rect, { x: 0.5, y: 1.7, w: 0.06, h: 1.6, fill: { color: colors.danger } });
slide3.addText("TODAY", { x: 0.75, y: 1.85, w: 4, h: 0.3, fontSize: 11, fontFace: "Helvetica Neue", color: colors.danger, bold: true });
slide3.addText("• You pay 2% to provider", { x: 0.75, y: 2.2, w: 4, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray400 });
slide3.addText("• You charge users 2%", { x: 0.75, y: 2.5, w: 4, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray400 });
slide3.addText([
  { text: "• Your margin: ", options: { color: colors.gray400 } },
  { text: "0%", options: { color: colors.danger, bold: true } }
], { x: 0.75, y: 2.8, w: 4, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue" });

// With Etherfuse box (green accent)
slide3.addShape(pres.ShapeType.roundRect, { x: 5.2, y: 1.7, w: 4.3, h: 1.6, fill: { color: colors.bgCard }, line: { color: colors.success, pt: 2 } });
slide3.addShape(pres.ShapeType.rect, { x: 5.2, y: 1.7, w: 0.06, h: 1.6, fill: { color: colors.success } });
slide3.addText("WITH ETHERFUSE", { x: 5.45, y: 1.85, w: 4, h: 0.3, fontSize: 11, fontFace: "Helvetica Neue", color: colors.success, bold: true });
slide3.addText("• You pay us 5-20 bps", { x: 5.45, y: 2.2, w: 4, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray300 });
slide3.addText("• You set your own pricing", { x: 5.45, y: 2.5, w: 4, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray300 });
slide3.addText([
  { text: "• Your margin: ", options: { color: colors.gray300 } },
  { text: "up to 1.95%", options: { color: colors.success, bold: true } }
], { x: 5.45, y: 2.8, w: 4, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue" });

// Revenue calculation box
slide3.addShape(pres.ShapeType.roundRect, { x: 1.5, y: 3.5, w: 7, h: 1.4, fill: { color: colors.bgSubtle }, line: { color: colors.lime, pt: 2 } });
slide3.addText("At $10M/month volume", { x: 2.0, y: 3.65, w: 3, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray400, align: "center" });
slide3.addText("$2.34M", { x: 2.0, y: 3.95, w: 3, h: 0.7, fontSize: 48, fontFace: "Helvetica Neue", color: colors.lime, bold: true, align: "center" });
slide3.addText("NEW annual revenue", { x: 2.0, y: 4.55, w: 3, h: 0.3, fontSize: 14, fontFace: "Helvetica Neue", color: colors.lime, bold: true, align: "center" });

slide3.addText([
  { text: "Not cost savings. ", options: { color: colors.gray400 } },
  { text: "Revenue.", options: { color: colors.white, bold: true } },
  { text: "\n+ 6% yield on float.", options: { color: colors.lime } }
], { x: 5.5, y: 3.9, w: 2.8, h: 0.8, fontSize: 14, fontFace: "Helvetica Neue", align: "left" });

// ============================================
// SLIDE 4: WHAT WE OFFER (WITH IMAGES)
// ============================================
let slide4 = pres.addSlide();
slide4.background = { color: colors.bg };

slide4.addText("What We Offer", { x: 0.5, y: 0.3, w: 9, h: 0.6, ...titleStyle });
slide4.addText("Two paths to instant FX", { x: 0.5, y: 0.9, w: 9, h: 0.35, ...subtitleStyle });

// Web App - image first, label below
slide4.addImage({ path: "./webapp-screenshot.png", x: 0.5, y: 1.35, w: 4.3, h: 2.8 });
slide4.addText("Web App", { x: 0.5, y: 4.2, w: 4.3, h: 0.35, fontSize: 18, fontFace: "Helvetica Neue", color: colors.white, bold: true, align: "center" });
slide4.addText("Zero dev work. Live in minutes.", { x: 0.5, y: 4.55, w: 4.3, h: 0.25, fontSize: 12, fontFace: "Helvetica Neue", color: colors.lime, align: "center" });

// REST API - image first, label below
slide4.addImage({ path: "./api-screenshot.png", x: 5.2, y: 1.35, w: 4.3, h: 2.8 });
slide4.addText("REST API", { x: 5.2, y: 4.2, w: 4.3, h: 0.35, fontSize: 18, fontFace: "Helvetica Neue", color: colors.white, bold: true, align: "center" });
slide4.addText("White-label. 1-week integration.", { x: 5.2, y: 4.55, w: 4.3, h: 0.25, fontSize: 12, fontFace: "Helvetica Neue", color: colors.lime, align: "center" });

// Bottom note with multiple chains
slide4.addText([
  { text: "Available on ", options: { color: colors.gray500 } },
  { text: "Stellar", options: { color: colors.lime } },
  { text: ", ", options: { color: colors.gray500 } },
  { text: "Solana", options: { color: colors.lime } },
  { text: ", and ", options: { color: colors.gray500 } },
  { text: "Monad", options: { color: colors.lime } }
], { x: 0.5, y: 4.95, w: 9, h: 0.3, fontSize: 13, fontFace: "Helvetica Neue", align: "center" });

// ============================================
// SLIDE 5: WHY ETHERFUSE WINS
// ============================================
let slide5 = pres.addSlide();
slide5.background = { color: colors.bg };

slide5.addText("Why Etherfuse Wins", { x: 0.5, y: 0.4, w: 9, h: 0.7, ...titleStyle });

const comparisonData = [
  { factor: "FX Cost", us: "5-20 bps (volume-based)", them: "2-4%" },
  { factor: "Settlement", us: "30 seconds / T+1", them: "1-3 days" },
  { factor: "Availability", us: "24/7/365", them: "Banking hours" },
  { factor: "Yield on Float", us: "6% (CETES)", them: "0%" },
  { factor: "Integration", us: "REST API (1 week)", them: "SWIFT / Banking" }
];

// Table header
slide5.addShape(pres.ShapeType.rect, { x: 0.5, y: 1.2, w: 9, h: 0.55, fill: { color: colors.bgSubtle } });
slide5.addText("Factor", { x: 0.7, y: 1.3, w: 3, h: 0.4, fontSize: 13, fontFace: "Helvetica Neue", color: colors.gray400, bold: true });
slide5.addText("Etherfuse", { x: 3.7, y: 1.3, w: 3, h: 0.4, fontSize: 13, fontFace: "Helvetica Neue", color: colors.lime, bold: true });
slide5.addText("Traditional", { x: 6.7, y: 1.3, w: 2.6, h: 0.4, fontSize: 13, fontFace: "Helvetica Neue", color: colors.gray500, bold: true });

// Table rows
comparisonData.forEach((row, i) => {
  const y = 1.75 + i * 0.55;
  const bgColor = i % 2 === 0 ? colors.bgCard : colors.bg;
  slide5.addShape(pres.ShapeType.rect, { x: 0.5, y, w: 9, h: 0.55, fill: { color: bgColor } });
  slide5.addText(row.factor, { x: 0.7, y: y + 0.1, w: 3, h: 0.4, fontSize: 13, fontFace: "Helvetica Neue", color: colors.gray300 });
  slide5.addText(row.us, { x: 3.7, y: y + 0.1, w: 3, h: 0.4, fontSize: 13, fontFace: "Helvetica Neue", color: colors.success, bold: true });
  slide5.addText(row.them, { x: 6.7, y: y + 0.1, w: 2.6, h: 0.4, fontSize: 13, fontFace: "Helvetica Neue", color: colors.gray500 });
});

// Bottom highlight
slide5.addText([
  { text: "Same transfer: ", options: { color: colors.gray400 } },
  { text: "40x cheaper", options: { color: colors.lime, bold: true } },
  { text: ", ", options: { color: colors.gray400 } },
  { text: "2,000x faster", options: { color: colors.lime, bold: true } }
], { x: 0.5, y: 4.6, w: 9, h: 0.4, fontSize: 18, fontFace: "Helvetica Neue", align: "center" });

// ============================================
// SLIDE 6: SECURITY & COMPLIANCE (WITH CNBV)
// ============================================
let slide6 = pres.addSlide();
slide6.background = { color: colors.bg };

slide6.addText("Security & Compliance", { x: 0.5, y: 0.4, w: 9, h: 0.7, ...titleStyle });
slide6.addText("Enterprise-grade trust infrastructure", { x: 0.5, y: 1.1, w: 9, h: 0.4, ...subtitleStyle });

const securityItems = [
  {
    title: "CNBV Resolution P090/2024",
    subtitle: "Explicit regulatory confirmation",
    desc: "Only blockchain company in Mexico with official CNBV classification"
  },
  {
    title: "OtterSec Audit",
    subtitle: "Smart contract security",
    desc: "Audited by leading blockchain security firm"
  },
  {
    title: "AML Compliance",
    subtitle: "BHR ENW México Group",
    desc: "Independent anti-money laundering audit and compliance verification"
  },
  {
    title: "Proof of Reserves",
    subtitle: "Third-party attestation",
    desc: "Real-time verification that all customer funds are fully backed"
  },
  {
    title: "Asset Segregation",
    subtitle: "Bankruptcy protection",
    desc: "Customer assets legally separated from company operations"
  }
];

// First row: 2 items
securityItems.slice(0, 2).forEach((item, i) => {
  const x = 0.5 + i * 4.7;
  const y = 1.6;
  slide6.addShape(pres.ShapeType.roundRect, { x, y, w: 4.5, h: 1.15, fill: { color: colors.bgCard }, line: { color: colors.gray700, pt: 1 } });
  slide6.addShape(pres.ShapeType.rect, { x, y, w: 0.06, h: 1.15, fill: { color: colors.success } });
  slide6.addText(item.title, { x: x + 0.25, y: y + 0.1, w: 4, h: 0.3, fontSize: 14, fontFace: "Helvetica Neue", color: colors.white, bold: true });
  slide6.addText(item.subtitle, { x: x + 0.25, y: y + 0.4, w: 4, h: 0.22, fontSize: 10, fontFace: "Helvetica Neue", color: colors.lime });
  slide6.addText(item.desc, { x: x + 0.25, y: y + 0.7, w: 4.1, h: 0.4, fontSize: 10, fontFace: "Helvetica Neue", color: colors.gray400 });
});

// Second row: 3 items
securityItems.slice(2, 5).forEach((item, i) => {
  const x = 0.5 + i * 3.1;
  const y = 2.9;
  slide6.addShape(pres.ShapeType.roundRect, { x, y, w: 2.95, h: 1.15, fill: { color: colors.bgCard }, line: { color: colors.gray700, pt: 1 } });
  slide6.addShape(pres.ShapeType.rect, { x, y, w: 0.06, h: 1.15, fill: { color: colors.success } });
  slide6.addText(item.title, { x: x + 0.2, y: y + 0.1, w: 2.6, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue", color: colors.white, bold: true });
  slide6.addText(item.subtitle, { x: x + 0.2, y: y + 0.38, w: 2.6, h: 0.22, fontSize: 9, fontFace: "Helvetica Neue", color: colors.lime });
  slide6.addText(item.desc, { x: x + 0.2, y: y + 0.65, w: 2.6, h: 0.45, fontSize: 9, fontFace: "Helvetica Neue", color: colors.gray400 });
});

// Bottom trust statement
slide6.addShape(pres.ShapeType.roundRect, { x: 0.5, y: 4.2, w: 9, h: 0.5, fill: { color: colors.bgSubtle }, line: { color: colors.gray700, pt: 1 } });
slide6.addText([
  { text: "Yield backed by ", options: { color: colors.gray400 } },
  { text: "Mexican CETES", options: { color: colors.lime, bold: true } },
  { text: " — government treasuries, not DeFi protocols", options: { color: colors.gray400 } }
], { x: 0.7, y: 4.3, w: 8.6, h: 0.3, fontSize: 13, fontFace: "Helvetica Neue" });

// ============================================
// SLIDE 7: BUILT FOR YOUR TEAM
// ============================================
let slide7 = pres.addSlide();
slide7.background = { color: colors.bg };

slide7.addText("Built for Your Team", { x: 0.5, y: 0.4, w: 9, h: 0.7, ...titleStyle });

const teamData = [
  { role: "CFO", priority: "Cost, compliance", benefit: "97.5% cost reduction, CNBV regulated" },
  { role: "Head of Ops", priority: "Speed, reliability", benefit: "30s settlement, 24/7, 99.9% uptime" },
  { role: "CTO", priority: "Integration ease", benefit: "REST API, webhooks, 1-week integration" },
  { role: "Compliance", priority: "Regulatory, security", benefit: "CNBV confirmed, OtterSec audited" }
];

// Table header
slide7.addShape(pres.ShapeType.rect, { x: 0.5, y: 1.2, w: 9, h: 0.55, fill: { color: colors.bgSubtle } });
slide7.addText("Role", { x: 0.7, y: 1.3, w: 2, h: 0.4, fontSize: 13, fontFace: "Helvetica Neue", color: colors.gray400, bold: true });
slide7.addText("Priority", { x: 2.7, y: 1.3, w: 2.5, h: 0.4, fontSize: 13, fontFace: "Helvetica Neue", color: colors.gray400, bold: true });
slide7.addText("What They Get", { x: 5.2, y: 1.3, w: 4.1, h: 0.4, fontSize: 13, fontFace: "Helvetica Neue", color: colors.lime, bold: true });

// Table rows
teamData.forEach((row, i) => {
  const y = 1.75 + i * 0.6;
  const bgColor = i % 2 === 0 ? colors.bgCard : colors.bg;
  slide7.addShape(pres.ShapeType.rect, { x: 0.5, y, w: 9, h: 0.6, fill: { color: bgColor } });
  slide7.addText(row.role, { x: 0.7, y: y + 0.12, w: 2, h: 0.4, fontSize: 14, fontFace: "Helvetica Neue", color: colors.white, bold: true });
  slide7.addText(row.priority, { x: 2.7, y: y + 0.12, w: 2.5, h: 0.4, fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray500 });
  slide7.addText(row.benefit, { x: 5.2, y: y + 0.12, w: 4.1, h: 0.4, fontSize: 12, fontFace: "Helvetica Neue", color: colors.success, bold: true });
});

// Bottom note about addressing compliance concerns
slide7.addText([
  { text: "Compliance concern addressed: ", options: { color: colors.gray500 } },
  { text: "CNBV Resolution P090/2024", options: { color: colors.lime, bold: true } },
  { text: " — explicit regulatory confirmation", options: { color: colors.gray500 } }
], { x: 0.5, y: 4.5, w: 9, h: 0.4, fontSize: 12, fontFace: "Helvetica Neue", align: "center" });

// ============================================
// SLIDE 8: NEXT STEPS (CTA) - NEW 3-STEP JOURNEY
// ============================================
let slide8 = pres.addSlide();
slide8.background = { color: colors.bg };

slide8.addText("Next Steps", { x: 0.5, y: 0.4, w: 9, h: 0.7, ...titleStyle });

// NEW: 3-step progressive engagement journey
const steps = [
  {
    title: "Step 1: Test in Staging",
    desc: "Sign up at app.etherfuse.com, complete KYB, and run your first on-ramp. Try both directions in parallel."
  },
  {
    title: "Step 2: Go Live",
    desc: "Execute your first off-ramp on the production environment. See real money move in 30 seconds."
  },
  {
    title: "Step 3: Integrate & Scale",
    desc: "Connect via API and offer FX to your customers at margins you control."
  }
];

steps.forEach((step, i) => {
  const y = 1.15 + i * 0.95;
  slide8.addShape(pres.ShapeType.roundRect, { x: 1.2, y, w: 7.6, h: 0.8, fill: { color: colors.bgCard }, line: { color: colors.gray700, pt: 1 } });
  slide8.addText(step.title, { x: 1.5, y: y + 0.12, w: 7, h: 0.3, fontSize: 16, fontFace: "Helvetica Neue", color: colors.lime, bold: true });
  slide8.addText(step.desc, { x: 1.5, y: y + 0.45, w: 7, h: 0.3, fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray300 });
});

// CTA box with lime background - FIXED spacing, simplified headline
slide8.addShape(pres.ShapeType.roundRect, { x: 1.2, y: 4.1, w: 7.6, h: 0.85, fill: { color: colors.lime } });
slide8.addText("Ready to cut FX costs?", { x: 1.4, y: 4.2, w: 7.2, h: 0.35, fontSize: 22, fontFace: "Helvetica Neue", color: colors.bg, bold: true, align: "center" });
slide8.addText("Volume-based pricing: 5-20 bps. Let's talk.", { x: 1.4, y: 4.55, w: 7.2, h: 0.3, fontSize: 14, fontFace: "Helvetica Neue", color: colors.bg, align: "center" });

// Contact info
slide8.addText("app.etherfuse.com  •  docs.etherfuse.com", { x: 0.5, y: 5.05, w: 9, h: 0.25, fontSize: 12, fontFace: "Helvetica Neue", color: colors.gray500, align: "center" });

// Save the presentation
pres.writeFile({ fileName: "Etherfuse-FX-Pitch.pptx" })
  .then(fileName => {
    console.log(`Created: ${fileName}`);
  })
  .catch(err => {
    console.error(err);
  });
