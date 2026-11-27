import type { Scene } from "@/components/Feed";

// All customers, people and figures are fictional demo data.
export const SOLUTIONS: { key: string; type: string; scene: Scene; title: string; body: string; points: string[] }[] = [
  { key: "Home", type: "home", scene: "driveway", title: "Home security", body: "Know who's at the door, the driveway and the back fence. Family members are recognised automatically, so you only get alerts that matter.",
    points: ["Familiar-face recognition", "Package & porch protection", "Smart-home integration", "Talk-down deterrence"] },
  { key: "Business", type: "business", scene: "lobby", title: "Offices & business", body: "Visitor management, after-hours intrusion detection and access logs in one dashboard, across every site you run.",
    points: ["Multi-site dashboard", "Badge & visitor matching", "After-hours guard tours", "SOC 2 audit trails"] },
  { key: "Retail", type: "retail", scene: "parking", title: "Retail & parking", body: "Cut shrinkage with POS-linked video, licence-plate recognition and loitering alerts before trouble starts.",
    points: ["License plate recognition", "Loitering detection", "POS exception video", "Occupancy counting"] },
  { key: "Industrial", type: "industrial", scene: "dock", title: "Warehouses & industrial", body: "Thermal fence-line protection, dock door monitoring and safety analytics for sites that never fully sleep.",
    points: ["Thermal perimeter", "Dock-door dwell alerts", "PPE & forklift safety AI", "Remote gate control"] },
];

export const STEPS = [
  { t: "Detect", d: "4K cameras and thermal sensors watch every zone, day and night.", k: "0.2s" },
  { t: "Classify", d: "On-device AI separates people and vehicles from cats, trees and headlights.", k: "1.1s" },
  { t: "Verify", d: "A trained agent reviews the live clip. No false alarms reach the police.", k: "12s" },
  { t: "Respond", d: "Two-way talk-down, a guard dispatch or police with verified video.", k: "26s" },
];

export const EVENT = [
  ["23:41:07", "Motion · back gate (thermal)", "mute"],
  ["23:41:08", "Classified: person, 97% confidence", "info"],
  ["23:41:09", "Not a familiar face → escalated to agent", "alert"],
  ["23:41:21", "Verified by agent Maya R. · live view", "sig"],
  ["23:41:26", "Talk-down: “You are being recorded. Leave now.”", "sig"],
  ["23:41:40", "Subject left the property · clip saved", "sig"],
] as const;

export const CASES: { name: string; sector: string; scene: Scene; quote: string; stats: [string, string][] }[] = [
  { name: "Northline Self-Storage", sector: "Commercial · 9 sites", scene: "gate", quote: "Break-ins went from monthly to zero in the first quarter.", stats: [["−100%", "break-ins in Q1"], ["212", "cameras"], ["18s", "avg response"]] },
  { name: "Harbor & Pine Grocers", sector: "Retail · 14 stores", scene: "parking", quote: "LPR and loitering alerts paid for the system in 7 months.", stats: [["−38%", "shrinkage"], ["7 mo", "payback"], ["1.2M", "plates read"]] },
  { name: "Calder Logistics", sector: "Industrial · 1.1M sq ft", scene: "dock", quote: "Thermal caught a fence breach at 3am. A guard was there in 4 minutes.", stats: [["94%", "fewer false alarms"], ["4 min", "guard on site"], ["24/7", "thermal perimeter"]] },
];

export const PLAN_FEATURES: Record<string, string[]> = {
  self: ["Mobile app alerts", "7-day cloud clips", "Person & vehicle AI", "Up to 8 cameras"],
  smart: ["Everything in Self", "30-day 24/7 recording", "Familiar-face & LPR AI", "Agent-verified alerts", "Unlimited cameras"],
  guarded: ["Everything in Smart", "Live agents 24/7", "Two-way talk-down", "Police & guard dispatch", "$1M theft guarantee"],
};

export const TESTIMONIALS = [
  { quote: "We used to get 40 motion alerts a night from headlights and cats. Now we get maybe one a week, and it's always real.", name: "Priya Shah", role: "Homeowner, Austin TX" },
  { quote: "An agent spoke through the gate speaker and the guy just turned around and left. That moment sold me on the whole thing.", name: "Marcus Okoye", role: "Ops Director, Northline Self-Storage" },
  { quote: "Fourteen stores, one dashboard. Loss-prevention reviews now take an hour a week instead of two days.", name: "Elena Brooks", role: "VP Loss Prevention, Harbor & Pine" },
];

export const FAQ = [
  ["Do I need to buy the cameras upfront?", "You can pay upfront or spread the hardware over 24 months at 0% interest. Installation is a fixed price. There are no surprise fees."],
  ["What happens when the AI spots someone?", "Familiar faces are ignored. For anything else, a trained agent at our UL-listed monitoring centre checks the live video within seconds, then talks the person down, sends a guard or calls the police with verified footage."],
  ["Will it work with my existing cameras?", "Most ONVIF/RTSP cameras can join our platform, and we'll check yours during the free site survey. We also integrate with Matter and Z-Wave smart-home devices."],
  ["Is my video private?", "Video is encrypted end to end, stored in SOC 2 Type II certified data centres, and agents can only open a camera during a verified alarm. You control the privacy zones."],
  ["What if the internet or power goes down?", "Cameras record locally to the hub, and the hub switches to 4G backup with a 12-hour battery. Clips upload as soon as the connection returns."],
];
