import Image from "next/image";
import { Browser, Fit, Phone } from "./frames";
import type { Shot } from "./Gallery";
import { MemoirBiography, MemoirBook, MemoirContribute, MemoirInvite, MemoirStart, MemoirTimeline } from "./memoir";
import { IspDashboard, IspLedgerScreen, IspPay, IspQueue } from "./isp";
import { ChamberOversight, ChamberPhone, ChamberStrike, ChamberToday } from "./chamber";
import { CodOrders, CodReconcile, CodWhatsApp } from "./cod";

const web = (url: string | null, node: React.ReactNode) => (
  <Fit width={1100}>
    <Browser url={url ?? undefined}>{node}</Browser>
  </Fit>
);

const phone = (node: React.ReactNode, dark = false) => (
  <Fit width={340}>
    <div className="px-2.5 py-1">
      <Phone dark={dark}>{node}</Phone>
    </div>
  </Fit>
);

function Shot({ src, w, h, alt }: { src: string; w: number; h: number; alt: string }) {
  return (
    <Browser dark>
      <Image src={src} width={w} height={h} alt={alt} sizes="(min-width: 1024px) 900px, 100vw" className="h-auto w-full" />
    </Browser>
  );
}

export const memoirShots: Shot[] = [
  {
    id: "start",
    label: "Owner starts",
    title: "One person starts the memoir",
    caption: "The owner creates an account, names the person, adds a photo and one thing that must never be forgotten. They are usually the only one who ever signs up.",
    points: ["Three short steps, then invites", "Private or link-only, chosen up front", "The book cover starts forming at once"],
    screen: web("thememoirproject.com/onboarding", <MemoirStart />),
  },
  {
    id: "invite",
    label: "Invite family",
    title: "One link for everyone who knew them",
    caption: "Family, friends, colleagues and neighbours all join from the same link, shared on WhatsApp or by email. The owner sees who has added memories and who hasn't yet.",
    points: ["No app and no password for family", "A written question can go to each person", "Memories counted per person"],
    screen: web("thememoirproject.com/memoir/harold/people", <MemoirInvite />),
  },
  {
    id: "contribute",
    label: "Family adds",
    title: "Talk, don't type",
    caption: "A relative opens the link on their phone, answers a question with a voice note, a few typed lines or a photo. Voice notes are transcribed in the background.",
    points: ["Transcription runs in a worker, never blocking the app", "The original recording is kept beside the text", "Signed uploads straight to storage"],
    screen: phone(<MemoirContribute />),
  },
  {
    id: "timeline",
    label: "Timeline",
    title: "See which years are missing",
    caption: "Every memory lands on the years it describes. Quiet stretches show up on their own, so the owner can ask the people who were there.",
    points: ["Gaps are visible at a glance", "One tap sends a question about those years"],
    screen: web("thememoirproject.com/memoir/harold/timeline", <MemoirTimeline />),
  },
  {
    id: "biography",
    label: "AI biography",
    title: "AI writes the biography around their words",
    caption: "At the end, AI agents arrange the memories into chapters and write the pages that hold them together. Each memory stays in the contributor's own words, and the owner approves every part.",
    points: ["Accept, edit or skip each suggestion", "Chapter and source IDs checked before anything is saved", "Original and corrected transcripts stored apart"],
    screen: web("thememoirproject.com/memoir/harold/chapters", <MemoirBiography />),
  },
  {
    id: "book",
    label: "Published book",
    title: "Published, and locked",
    caption: "When the owner publishes, nobody can change a word. If two people remember a day differently, the book keeps both accounts on facing pages.",
    points: ["Immutability enforced in code and by a database trigger", "Notes and the guestbook stay open"],
    screen: web("thememoirproject.com/b/harold-ellis", <MemoirBook />),
  },
];

export const documindShots: Shot[] = [
  {
    id: "chat",
    label: "Chat",
    title: "Answers with sources, or an honest no",
    caption: "Each answer cites the passage it came from, with the matched sentence highlighted. When retrieval is weak, it says it couldn't find the answer instead of guessing.",
    points: ["Hybrid search and rerank timings on every answer", "Confidence score from the calibrated gate", "Scoped to one company: “Acme Corp only”"],
    screen: <Shot src="/work/documind/chat.png" w={2400} h={1567} alt="DocuMind chat: a refused question, then an answer with two cited sources from deploy-guide.pdf" />,
  },
  {
    id: "documents",
    label: "Documents",
    title: "Upload, then watch it get indexed",
    caption: "PDFs are extracted, chunked and embedded in the background. Each file shows where it is in that pipeline, and failures say why.",
    points: ["Upload returns at once; a worker does the rest", "“Scanned PDF. No text found.” instead of a silent failure"],
    screen: <Shot src="/work/documind/documents.png" w={2400} h={1500} alt="DocuMind documents page: five PDFs marked ready, processing, queued and failed" />,
  },
  {
    id: "usage",
    label: "Usage",
    title: "What it costs to run, for admins",
    caption: "Questions per day, tokens, cache hit rate and refusal rate, with the daily AI budget that pauses new questions when it runs out.",
    points: ["Cache hits answered without a model call", "Latency split into search, rerank and first token"],
    screen: <Shot src="/work/documind/usage.png" w={2400} h={1500} alt="DocuMind usage dashboard with questions per day, budget gauge and latency breakdown" />,
  },
];

export const ispShots: Shot[] = [
  {
    id: "pay",
    label: "Customer",
    title: "Customers pay the way they already do",
    caption: "No login. The customer enters their mobile number, sees masked details, pays into the owner's JazzCash, Easypaisa or bank account as usual, then types only the transaction ID.",
    points: ["The payment is matched to the customer from the start", "Confirmation arrives on WhatsApp"],
    screen: phone(<IspPay />),
  },
  {
    id: "queue",
    label: "Staff",
    title: "Staff only check the transaction ID",
    caption: "Payments reach staff already matched. They check the ID against the account statement and approve or reject, with a reason.",
    points: ["A reused transaction ID is blocked by the database", "If two staff click at once, only one approval wins"],
    screen: web(null, <IspQueue />),
  },
  {
    id: "account",
    label: "Account",
    title: "A balance that can't drift",
    caption: "Each customer's bills and payments in one place. Only approved payments count, and the balance is computed from the rows, never stored.",
    points: ["One bill per customer per month", "Every approval and rejection has a name on it"],
    screen: web(null, <IspLedgerScreen />),
  },
  {
    id: "dashboard",
    label: "Owner",
    title: "The owner sees collections by area",
    caption: "Money collected, bills paid, payments waiting for staff, and which areas are behind, built from approved payments only.",
    points: ["Pending payments are flagged, never hidden", "Activity log shows who did what"],
    screen: web(null, <IspDashboard />),
  },
];

export const chamberShots: Shot[] = [
  {
    id: "today",
    label: "Today board",
    title: "Every hearing in the firm, today",
    caption: "Hearings grouped by court, with the associate appearing and the state of each one. The three that need a partner stand out in red.",
    points: ["Outcome, next date and client update tracked per hearing", "Strike day handled in one step"],
    screen: web(null, <ChamberToday />),
  },
  {
    id: "phone",
    label: "In court",
    title: "The associate's list, on their phone",
    caption: "Each hearing has one button: record the outcome. It takes about 30 seconds, then the client message is one tap away.",
    points: ["Evening and morning hearing lists", "A 6 pm nudge for anything unsaved"],
    screen: phone(<ChamberPhone />),
  },
  {
    id: "oversight",
    label: "Oversight",
    title: "Partners see what's slipping",
    caption: "No next date, outcome not recorded, client not updated: each becomes an alert on its own. Workload per associate shows who is overloaded.",
    points: ["Nobody has to report a problem for it to show", "Long adjournment streaks surfaced"],
    screen: web(null, <ChamberOversight />),
  },
  {
    id: "strike",
    label: "Strike day",
    title: "A bar strike, handled in one step",
    caption: "Strikes wipe out whole days. One action adjourns every hearing and lists the clients to tell, each a single WhatsApp tap from the firm's own phone.",
    points: ["wa.me links: free, no Meta approval", "New dates set as courts announce them"],
    screen: web(null, <ChamberStrike />),
  },
];

export const codShots: Shot[] = [
  {
    id: "orders",
    label: "Orders",
    title: "Where the parcel is, and where the money is",
    caption: "Every order shows two states side by side. Orders with no WhatsApp reply are held, not shipped.",
    points: ["Held orders are refusals that never cost a courier fee", "Cash still with couriers is always visible"],
    screen: web(null, <CodOrders />),
  },
  {
    id: "confirm",
    label: "WhatsApp",
    title: "Confirm before it ships",
    caption: "A transactional WhatsApp template with Confirm and Cancel buttons. Free-text Roman Urdu replies are labelled by an LLM and sent to the team.",
    points: ["A fixed workflow decides; the LLM only classifies", "Unclear replies go to a person"],
    screen: phone(<CodWhatsApp />),
  },
  {
    id: "reconcile",
    label: "Reconcile",
    title: "Every rupee, matched to the bank",
    caption: "Each courier payout line is matched to a delivered parcel and to the bank deposit. Short and missing payments are flagged and claimed.",
    points: ["The part competitors don't do", "Discrepancies counted in rupees, per payout"],
    screen: web(null, <CodReconcile />),
  },
];

/** Small first-screen previews for the work cards. */
export function CaseThumb({ slug }: { slug: string }) {
  switch (slug) {
    case "memoir-project":
      return <Fit width={1100}><MemoirBiography /></Fit>;
    case "documind":
      return <Image src="/work/documind/chat.png" width={2400} height={1567} alt="" sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />;
    case "isp-ledger":
      return <Fit width={1100}><IspDashboard /></Fit>;
    case "chamber":
      return <Fit width={1100}><ChamberToday /></Fit>;
    default:
      return <Fit width={1100}><CodOrders /></Fit>;
  }
}
