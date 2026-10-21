import { PageHeader } from "@/components/dash/page-header";
import { IntegrationGrid, type Integration } from "@/components/admin/settings/integration-grid";
import { SecurityPanel } from "@/components/admin/settings/security-panel";
import { demoData } from "@/lib/data/seed";
import { getConstantContact, getZeffy, USE_MOCKS } from "@/lib/integrations";
import { num } from "@/lib/format";

export const metadata = { title: "Integrations" };

export default async function SettingsPage() {
  const d = demoData();
  const [payments, contacts, campaigns, lists] = await Promise.all([
    getZeffy().listPayments(),
    getZeffy().listContacts(),
    getZeffy().listCampaigns(),
    getConstantContact().listLists(),
  ]);
  const smsGirls = d.girls.filter((g) => g.consents.sms).length;

  const integrations: Integration[] = [
    {
      key: "zeffy",
      name: "Zeffy",
      role: "Donations, memberships & tickets",
      status: "connected",
      statusLabel: "Connected · read-only",
      facts: [
        ["API key", "zfy_live_••••••••••3f9a"],
        ["Access", "Payments · Contacts · Campaigns"],
        ["Synced", `${num(payments.length)} payments · ${num(contacts.length)} contacts · ${campaigns.length} campaigns`],
      ],
      webhook: "https://sgsf.org/api/webhooks/zeffy",
      note: "Zeffy's public API is in Beta. Webhooks push new payments instantly; a 15-minute sync fills any gaps.",
      log: [
        ["2:58 PM", "Webhook · payment.completed · $150 (Gala 2026)"],
        ["2:45 PM", "Scheduled sync · 3 new payments"],
        ["2:30 PM", "Scheduled sync · no changes"],
      ],
    },
    {
      key: "cc",
      name: "Constant Contact",
      role: "Email campaigns & lists",
      status: "connected",
      statusLabel: "Connected · OAuth",
      facts: [
        ["Account", "SUPERGirls SHINE Foundation"],
        ["Lists", `${lists.length} lists · ${num(lists.reduce((s, l) => s + l.memberCount, 0))} contacts`],
        ["Scopes", "contact_data · campaign_data"],
      ],
      note: "Constant Contact reports opens and clicks but can't track replies, so girls' check-in responses come in through SHINE's own one-tap check-in links.",
      log: [
        ["10:02 AM", "Scheduled “SHINE Weekly” for Mon 10:00 AM"],
        ["9:30 AM", "Pulled campaign reports · 39 campaigns"],
        ["Yesterday", "Synced list “SHINE Girls” · 113 members"],
      ],
    },
    {
      key: "twilio",
      name: "Twilio SMS",
      role: "Two-way text check-ins",
      status: "pending",
      statusLabel: "A2P 10DLC registration pending",
      facts: [
        ["Number", "(713) 555-0100 · Houston local"],
        ["Opted-in girls", `${smsGirls} with parent SMS consent`],
        ["Compliance", "STOP/HELP handled automatically"],
      ],
      webhook: "https://sgsf.org/api/webhooks/twilio",
      note: "US carriers require brand + campaign registration (A2P 10DLC) before texting at scale. The pilot runs on a verified sender until approval.",
      log: [
        ["Oct 18", "Campaign registration submitted (youth program alerts)"],
        ["Oct 16", "Brand registration approved"],
      ],
    },
    {
      key: "adgrants",
      name: "Google Ad Grants",
      role: "Up to $10,000/mo in free search ads",
      status: "ready",
      statusLabel: "Ready to apply",
      facts: [
        ["Eligibility", "501(c)(3) via Google for Nonprofits"],
        ["Conversions", "Donate · Mentor application · Enroll"],
        ["Requirement", "Keep 5% click-through and track conversions"],
      ],
      note: "The new site ships with the conversion tracking Google requires. Blackshore manages campaigns, keywords and compliance on retainer.",
      log: [["Oct 12", "Conversion events verified on staging site"]],
    },
    {
      key: "ga4",
      name: "Google Analytics 4",
      role: "Website traffic & conversions",
      status: "connected",
      statusLabel: "Connected",
      facts: [
        ["Property", "sgsf.org · G-XXXXXXX"],
        ["Key events", "donate_click · mentor_apply · enroll_start"],
        ["Consent mode", "On (no tracking in the portal)"],
      ],
      log: [["Today", "1,284 sessions · 46 donate clicks (sample)"]],
    },
    {
      key: "ai",
      name: "Claude (AI)",
      role: "Campaign drafts, reports & Ask SGSF",
      status: "prototype",
      statusLabel: USE_MOCKS ? "Prototype · templates" : "Connected",
      facts: [
        ["Use", "Drafts only. A person approves anything sent to girls"],
        ["Data", "Grounded on SHINE's own dashboard numbers"],
        ["Privacy", "Real build: zero-retention API settings; no girls' data used for training"],
      ],
      note: "This prototype uses templates in place of live AI so the demo works offline. The real build connects the same screens to Claude.",
      log: [["Today", "38 drafts generated in demo"]],
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Organization"
        title="Integrations"
        description="SGSF keeps the tools it already uses. Blackshore connects them, watches them and keeps them healthy on retainer."
      />
      <IntegrationGrid integrations={integrations} />
      <SecurityPanel />
    </div>
  );
}
