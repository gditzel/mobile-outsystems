import { useState } from "react";

const questions = [
  // ── OFFLINE > Modeling Local Storage Data (3) ──────────────────────────────
  {
    id: 1,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    question: "A developer right-clicks a server entity called 'Order' and selects 'Create Local Entity from Order'. Which of the following is TRUE about the result?",
    options: [
      "A. The local entity is an exact copy including Binary Data attributes and Static Records",
      "B. A local entity is created mirroring the structure, but Binary Data attributes and Static Entities are NOT carried over — the developer must remove unsupported types manually",
      "C. The local entity is linked to the server entity and syncs automatically with no additional code",
      "D. The operation fails — local entities can only be created from scratch, not from server entities"
    ],
    correct: 1,
    explanation: "When using 'Create Local Entity from <Entity>':\n• The structure (attributes and types) is mirrored as a starting point\n• Binary Data attributes are NOT supported in Local Storage — you must remove or convert them\n• Static Entities/Records are NOT carried over\n• No automatic sync is set up — you still need to implement OfflineDataSync logic\n\nThis shortcut is a convenience to save time modeling, not a full migration tool.",
  },
  {
    id: 2,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    question: "Which of the following is a unique auto-generated action for Local Entities that does NOT exist for server entities?",
    options: [
      "A. CreateOrUpdate<Entity>",
      "B. Get<Entity>",
      "C. DeleteAll<Entity>",
      "D. Update<Entity>"
    ],
    correct: 2,
    explanation: "Server entities generate: Create, Read (Get), Update, Delete, CreateOrUpdate, GetForUpdate.\n\nLocal Entities generate all of the above PLUS two extras:\n• GetAll<Entity>: returns all records with no filter\n• DeleteAll<Entity>: deletes all records from the local table\n\nThese extra actions are useful during sync — for example, calling DeleteAll before re-populating the local table with fresh data from the server (common in Read-Only sync pattern).",
  },
  {
    id: 3,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    question: "A mobile app stores product data in a local entity. The app is uninstalled from the device. What happens to the local storage data?",
    options: [
      "A. It is preserved in a backup on the OutSystems server and restored on reinstall",
      "B. It persists in the device's shared storage and can be accessed by other apps",
      "C. It is permanently deleted along with the app — local storage is sandboxed per app",
      "D. It is automatically synced to the server before uninstall"
    ],
    correct: 2,
    explanation: "Local Storage (SQLite on mobile, IndexedDB on PWA) is:\n• Sandboxed to the app — no other app can access it\n• Permanently deleted when the app is uninstalled\n• Not automatically backed up or synced before uninstall\n\nThis is why the sync architecture matters: any data the user created offline that has NOT been synced to the server WILL be lost if the app is uninstalled before sync.\n\nBest practice: always sync pending writes before allowing destructive operations.",
  },

  // ── OFFLINE > Fetching Data From Local Storage (3) ────────────────────────
  {
    id: 4,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    question: "A developer sets a Screen Aggregate's Fetch property to 'Only on demand' instead of 'At start'. What does this mean?",
    options: [
      "A. The aggregate never runs — it must be replaced with a Client Action",
      "B. The aggregate does not run automatically when the screen loads; it only runs when explicitly triggered via RefreshData in an action flow",
      "C. The aggregate runs at the end of the screen lifecycle instead of the beginning",
      "D. The aggregate runs only when the device is online"
    ],
    correct: 1,
    explanation: "Screen Aggregate Fetch property:\n• 'At start' (default): aggregate runs automatically when the screen loads, asynchronously\n• 'Only on demand': aggregate does NOT run on load — you must call RefreshData(<AggregateName>) explicitly in an action flow to trigger it\n\nUse 'Only on demand' when:\n• You need to wait for user input before fetching (e.g. a search filter)\n• You want to control exactly when the data is loaded\n• You want to avoid an unnecessary initial fetch\n\nAfter RefreshData is called, the aggregate still runs asynchronously and fires OnAfterFetch when done.",
  },
  {
    id: 5,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    question: "A screen has two Screen Aggregates both set to 'At start'. What is the correct statement about how they execute?",
    options: [
      "A. They run sequentially — the second waits for the first to finish",
      "B. They run in parallel and asynchronously — both start at the same time, and each fires its own OnAfterFetch when done",
      "C. Only the first aggregate runs; the second is ignored until RefreshData is called",
      "D. They merge into a single database query for performance"
    ],
    correct: 1,
    explanation: "Verified — OutSystems docs:\n'No matter how many Aggregates and Data Actions you add to a screen, if all of them have the Fetch property set to At Start, they will execute simultaneously, parallel and asynchronous.'\n\nEach aggregate:\n• Starts at the same time as the others\n• Fires its own OnAfterFetch independently when it completes\n• Does NOT wait for the other aggregates\n\nImplication: if Aggregate B depends on data from Aggregate A, you cannot rely on A finishing first. In that case, trigger B's RefreshData inside A's OnAfterFetch to guarantee ordering.",
  },
  {
    id: 6,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    question: "Inside a Client Action, a developer needs to read records from a local entity and immediately use them in the next logic step. What is the execution behavior of the local entity Aggregate in this context?",
    options: [
      "A. It runs asynchronously — the next step may execute before the aggregate finishes",
      "B. It runs synchronously — the action flow waits for the aggregate to complete before moving to the next node",
      "C. It cannot be used inside a Client Action — only Screen Aggregates can read local entities",
      "D. It runs on the server side, so it requires an active connection"
    ],
    correct: 1,
    explanation: "Key distinction in OutSystems:\n\n• Screen Aggregates (on screens/blocks): ASYNCHRONOUS — screen renders first, data comes later via OnAfterFetch\n• Aggregates inside Client Action flows: SYNCHRONOUS — the flow pauses at the aggregate node and waits for the result before continuing\n\nThis synchronous behavior inside action flows is what makes it safe to use the aggregate result in the very next step without any callbacks or event handlers.\n\nThis distinction is frequently tested on the exam.",
  },

  // ── OFFLINE > Offline Scenarios (2) ───────────────────────────────────────
  {
    id: 7,
    category: "Offline",
    topic: "Offline Scenarios",
    topicColor: "#0D4F7A",
    question: "A mobile app is used in areas with no connectivity. The user taps a button that calls a Server Action to save a record. What is the correct design to handle this offline scenario?",
    options: [
      "A. Wrap the Server Action in a try/catch — the error will be silently ignored offline",
      "B. Check IsConnected() first; if offline, save the record to a Local Entity and sync later when connectivity is restored",
      "C. Server Actions automatically queue themselves and retry when the connection is restored",
      "D. Use a Data Action instead of a Server Action — Data Actions work offline"
    ],
    correct: 1,
    explanation: "Correct offline write pattern:\n1. Check IsConnected() (or use the NetworkStatusChanged block)\n2. If online → call Server Action directly\n3. If offline → write to Local Entity instead\n4. When connectivity is restored → TriggerOfflineDataSync() uploads the pending local records\n\n❌ Server Actions do NOT queue automatically — they simply fail when offline\n❌ Data Actions are for fetching data to screens, not for offline-safe writes\n❌ Try/catch won't help — the exception fires but the data is still not saved to the server\n\nThe key principle: anything that must work offline must use Local Storage on the client side.",
  },
  {
    id: 8,
    category: "Offline",
    topic: "Offline Scenarios",
    topicColor: "#0D4F7A",
    question: "Which of the following is the correct function to check the current network state inside a Client Action flow?",
    options: [
      "A. IsOnline()",
      "B. CheckNetworkConnection()",
      "C. GetNetworkStatus()",
      "D. NetworkAvailable()"
    ],
    correct: 2,
    explanation: "GetNetworkStatus() is the correct function:\n• Returns True if the device has network connectivity, False if offline\n• Available as a client-side function in mobile apps\n• Use it inside Client Action flows to branch logic based on connectivity\n\nGetNetworkType() is the companion function:\n• Returns the connection type: 'wifi', '4g', '3g', 'none', 'unknown'\n• Useful if you want to decide whether to sync based on connection quality\n\nFor REACTIVE detection (responding to changes): use the NetworkStatusChanged block — it fires an event whenever connectivity changes, so you don't need to poll.\n\nIsConnected() is also valid in some OutSystems versions — but GetNetworkStatus() is the officially documented function in the sync framework.",
  },

  // ── DATA SYNCHRONIZATION (5) ──────────────────────────────────────────────
  {
    id: 9,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "A sync is in progress. The user performs an action that requires an urgent sync of a specific entity. You call TriggerOfflineDataSync() with DiscardPendingSyncUnits = True and SyncUnit = 'Orders'. What happens?",
    options: [
      "A. The current sync finishes first, then the new Orders sync runs",
      "B. All previously queued syncs are discarded, and a new sync starts immediately for the Orders SyncUnit",
      "C. Only the Orders sync is discarded; other queued syncs remain",
      "D. The call is ignored because a sync is already running"
    ],
    correct: 1,
    explanation: "Combining both parameters:\n• DiscardPendingSyncUnits = True: clears ALL items currently in the sync queue\n• SyncUnit = 'Orders': the new sync starts with 'Orders' as the context string\n\nResult: all queued syncs are dropped and a fresh sync for 'Orders' begins immediately.\n\nInside OfflineDataSync, read the SyncUnit input to decide which entity to sync:\n  If SyncUnit = 'Orders' → call SyncOrders()\n  Else → run full sync\n\nThis pattern is ideal for high-priority, on-demand syncs triggered by specific user actions.",
  },
  {
    id: 10,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "What is the main advantage of the 'Read-Only Optimized' sync pattern over the plain 'Read-Only' pattern?",
    options: [
      "A. It supports bidirectional sync (device can write back to server)",
      "B. It uses timestamps or version numbers to download only records that changed since the last sync, reducing data transfer",
      "C. It encrypts data during transfer for added security",
      "D. It runs the sync automatically without needing TriggerOfflineDataSync()"
    ],
    correct: 1,
    explanation: "Comparison:\n\nRead-Only:\n• Downloads the FULL dataset from the server every sync\n• Simple but expensive for large datasets\n• Every sync = all records re-downloaded\n\nRead-Only Optimized:\n• Server entity has a timestamp or version attribute\n• On sync, only records modified AFTER the last sync timestamp are downloaded (delta)\n• Dramatically reduces bandwidth and sync time for large datasets\n• Requires server-side logic to filter by timestamp\n\nExample: 50,000 product records. If 10 changed since last sync, Read-Only downloads 50,000 records; Read-Only Optimized downloads only 10.",
  },
  {
    id: 11,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "Which sync pattern is most appropriate when multiple field workers may edit the same record offline simultaneously and data integrity is critical?",
    options: [
      "A. Read-Only Optimized — it handles conflicts using timestamps",
      "B. Read-Write Last Write Wins — always safe for multi-user scenarios",
      "C. Read-Write With Conflict Detection — explicitly detects when two devices modified the same record and provides UI to resolve it",
      "D. Read-Write One-to-Many — designed for multi-user concurrent edits"
    ],
    correct: 2,
    explanation: "When multiple users may edit the same record offline:\n\n❌ Read-Only Optimized: read-only — no writes from device\n❌ Last Write Wins: the last device to sync silently overwrites others — data LOSS risk\n❌ One-to-Many: handles one server record → many device records, not multi-user conflict\n\n✅ Read-Write With Conflict Detection:\n• Detects when two devices modified the same record (using timestamps or version flags)\n• Surfaces the conflict to the user with a UI to choose which version wins\n• No silent data loss — both versions are preserved until the user resolves the conflict\n• More complex to implement but essential when data integrity is critical\n\nNote from the OutSystems forums: even with Last Write Wins, multiple DEVICES can write — it just won't detect or warn about overwrites.",
  },
  {
    id: 12,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "Where should you place the call to OfflineDataSyncConfiguration to ensure it configures sync behavior before any automatic sync triggers fire?",
    options: [
      "A. In the OnInitialize event of the home screen",
      "B. In a Server Action called at app startup",
      "C. In the OnApplicationReady event in the application's common logic (or equivalent app startup client action)",
      "D. In the OfflineDataSync action itself, at the top of the flow"
    ],
    correct: 2,
    explanation: "OfflineDataSyncConfiguration must run BEFORE any automatic sync can trigger.\n\nCorrect placement: the app startup client action (typically called from OnApplicationReady or the common logic bootstrapping), which runs once when the app initializes.\n\nWhy NOT the home screen OnInitialize:\n• Screens may not be the first thing that runs\n• SyncOnLogin fires during login, which happens before the home screen loads — if the configuration hasn't run yet, the trigger is missed\n\nWhy NOT inside OfflineDataSync:\n• The configuration should be set up before sync starts, not inside it\n\nRule: configure once at app startup, before any user interaction.",
  },
  {
    id: 13,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "During sync, the OfflineDataSync action calls a Server Action (ServerDataSync) that throws an unhandled exception. What happens to the sync process?",
    options: [
      "A. The sync silently ignores the error and continues with the next entity",
      "B. The sync stops and the OnSyncError event fires, allowing the app to show an error message to the user",
      "C. The app crashes immediately and must be restarted",
      "D. The sync retries automatically 3 times before giving up"
    ],
    correct: 1,
    explanation: "When an unhandled exception occurs during sync:\n• The sync framework catches it\n• The sync stops\n• OnSyncError event fires on the Layout block\n• The app can handle this event to show a user-facing error message\n\nSync lifecycle events:\n• OnSyncStart → sync begins\n• OnSyncDone → sync completed successfully\n• OnSyncError → sync failed (exception or network error)\n\nBest practice:\n• Always handle ALL exceptions inside OfflineDataSync and its sub-actions\n• Show the user a meaningful message in OnSyncError\n• If RetryOnError = True in OfflineDataSyncConfiguration, the framework will retry automatically after RetryIntervalInSeconds\n\nThis is why the Sync Checklist warns against heavy/unhandled code in sync actions.",
  },

  // ── MOBILE PLUGINS (2) ────────────────────────────────────────────────────
  {
    id: 14,
    category: "Mobile Plugins",
    topic: "Mobile Plugins",
    topicColor: "#8E44AD",
    question: "A developer uses the Camera Plugin to take a photo. The action returns a 'Success = False' output. What is the correct approach?",
    options: [
      "A. Retry the action immediately in a loop until it succeeds",
      "B. Log the error to Service Center and crash the app",
      "C. Check the Error output for the reason (e.g. permission denied, user cancelled) and show an appropriate message to the user without crashing",
      "D. Call IsAvailable() after the failure to re-check if the plugin is available"
    ],
    correct: 2,
    explanation: "Correct plugin error handling pattern:\n1. Call IsAvailable() BEFORE using the plugin\n2. Call the plugin action (e.g. TakePicture)\n3. Check the Success output:\n   • True → use the result\n   • False → read the Error output for the reason\n4. Show the user a friendly message based on the error\n\nCommon reasons for Success = False:\n• User denied camera permission\n• User cancelled the camera UI\n• Hardware not available on the device\n• Plugin not supported (e.g. running in PWA)\n\nNever crash or retry blindly — always handle the error gracefully. The Error output contains a string describing what went wrong.",
  },
  {
    id: 15,
    category: "Mobile Plugins",
    topic: "Mobile Plugins",
    topicColor: "#8E44AD",
    question: "A developer wants to send push notifications to users of an OutSystems native mobile app on both iOS and Android. Which services are required?",
    options: [
      "A. Only Firebase Cloud Messaging (FCM) — it works for both iOS and Android",
      "B. FCM for Android and APNs (Apple Push Notification service) for iOS — both are needed for cross-platform push notifications",
      "C. Only APNs — Apple's service handles both platforms",
      "D. Push notifications are handled automatically by MABS — no external service is needed"
    ],
    correct: 1,
    explanation: "Push notification requirements:\n\nAndroid:\n• Firebase Cloud Messaging (FCM) — Google's push notification service\n• Requires a Firebase project and server key\n\niOS:\n• APNs (Apple Push Notification service) — Apple's push service\n• Requires an Apple Developer account and APNs certificate/key\n\nIn practice, FCM can also forward push notifications to iOS via APNs (acting as a bridge), but you still need both configured.\n\nIn OutSystems: use the Firebase Cloud Messaging Plugin from the Forge, which handles both platforms when configured with both FCM and APNs credentials.\n\nPush notifications require a Full Upgrade (new MABS build) when adding the plugin.",
  },

  // ── LOGIC > Infinite Scrolling (1) ────────────────────────────────────────
  {
    id: 16,
    category: "Logic",
    topic: "Infinite Scrolling",
    topicColor: "#27AE60",
    question: "A List widget on a mobile screen shows products from a local entity. MaxRecords starts at 20. The user scrolls to the end. OnScrollEnding fires. The aggregate returned exactly 20 records. What should the handler do?",
    options: [
      "A. Stop — if exactly 20 records came back, there are no more records",
      "B. Increment MaxRecords to 40 and refresh the aggregate — there may be more records",
      "C. Navigate to the next screen to show more records",
      "D. Call TriggerOfflineDataSync() to fetch more records from the server"
    ],
    correct: 1,
    explanation: "The condition check logic for infinite scroll:\n\n• If Count < MaxRecords → fewer records came back than requested → we've reached the end → STOP\n• If Count = MaxRecords → exactly as many records came back as requested → there MAY be more → INCREMENT and refresh\n\nWhy 'exactly 20 = possibly more':\nIf there are 25 records and MaxRecords = 20, the aggregate returns exactly 20 (the limit). The remaining 5 are not yet loaded.\nOnly when fewer than 20 come back (e.g. 17) do we know we've hit the end.\n\nSo: when Count equals MaxRecords, increment MaxRecords and refresh.\nWhen Count < MaxRecords, stop (optionally show 'No more items' message).",
  },

  // ── LOGIC > System Events (1) ─────────────────────────────────────────────
  {
    id: 17,
    category: "Logic",
    topic: "System Events",
    topicColor: "#16A085",
    question: "A developer adds logic to the OnRender event of a screen that refreshes an aggregate whenever a local variable changes. What problem will this cause?",
    options: [
      "A. No problem — OnRender is the recommended place to refresh aggregates",
      "B. An infinite render loop: refreshing the aggregate updates screen data, which triggers OnRender again, which refreshes the aggregate, and so on",
      "C. A compile error — aggregates cannot be refreshed inside OnRender",
      "D. The aggregate will only run once and ignore subsequent OnRender calls"
    ],
    correct: 1,
    explanation: "Verified — OutSystems documentation explicitly warns about this:\n'OnRender changes the Screen data, which triggers the OnRender event again. To avoid infinite rendering loops, don\\'t change screen or block data in OnRender.'\n\nOnRender fires on EVERY re-render. If you trigger a RefreshData inside it:\n1. OnRender fires\n2. Aggregate refreshes → screen data updates\n3. Screen re-renders → OnRender fires again\n4. Loop repeats indefinitely → app freezes or crashes\n\nCorrect alternatives:\n• Use OnAfterFetch to post-process data after an aggregate runs\n• Use OnReady for one-time initialization\n• Use explicit user actions (button tap) to trigger refreshes",
  },

  // ── LOGIC > Debugging (1) ─────────────────────────────────────────────────
  {
    id: 18,
    category: "Logic",
    topic: "Debugging",
    topicColor: "#2C3E50",
    question: "A developer is testing a mobile app in Service Studio using the built-in debugger. Which types of breakpoints can be set and what can be inspected?",
    options: [
      "A. Only Server Action breakpoints — client-side logic cannot be debugged in Service Studio",
      "B. Breakpoints can be set on both Client Actions and Server Actions. Variables, inputs, outputs, and local entity data can be inspected at each breakpoint",
      "C. Only Client Action breakpoints — server-side logic must be debugged in Service Center",
      "D. The debugger only works when the app is connected to the server; offline flows cannot be debugged"
    ],
    correct: 1,
    explanation: "The Service Studio Debugger for mobile apps supports:\n• Breakpoints on Client Actions (runs on device)\n• Breakpoints on Server Actions (runs on server)\n• Breakpoints on both in the same session\n\nAt each breakpoint you can inspect:\n• Local variables\n• Input/output parameters\n• Aggregate results\n• Record values\n\nLimitations:\n• Cannot inspect the raw SQLite database contents (use Stetho Plugin for that)\n• Offline-triggered flows (e.g. OnNetworkChange) may be harder to hit with breakpoints\n• The device must be connected via USB or Wi-Fi for the debugger to attach\n\nFor production builds: use Safari Web Inspector (iOS) or Chrome DevTools (Android) since Service Studio debugger only works with debug builds.",
  },

  // ── NATIVE APP GENERATION (2) ─────────────────────────────────────────────
  {
    id: 19,
    category: "Native App Generation",
    topic: "Native App Generation",
    topicColor: "#E67E22",
    question: "An OutSystems mobile app update is delivered as a Seamless Upgrade (hotpatch). How does the app actually receive and apply it?",
    options: [
      "A. The user gets a notification to download and install a new version from the app store",
      "B. After detecting a new version, the app caches the new resources in the background. The update is applied on the next navigation event — the user sees no interruption",
      "C. The update is applied immediately when detected, causing the app to restart automatically",
      "D. The app downloads the full new APK/IPA in the background and replaces itself"
    ],
    correct: 1,
    explanation: "Verified — OutSystems Mobile App Update Scenarios doc:\n'After detecting that a new version is available, the app starts caching all the new resources in the background. Once the app caches the resources, the next navigation event triggers the update.'\n\nHotpatch (Seamless Upgrade) flow:\n1. App detects a new version is available on the server\n2. New web resources (JS, HTML, CSS) are downloaded and cached in the background\n3. User keeps using the current version with no interruption\n4. On the NEXT navigation (screen change), the update is applied\n5. User sees the new version — no app store, no reinstall, no forced restart\n\nThis is why hotpatches are so powerful: zero-friction updates for UI and logic changes.",
  },
  {
    id: 20,
    category: "Native App Generation",
    topic: "Native App Generation",
    topicColor: "#E67E22",
    question: "A developer publishes an OutSystems mobile app and later changes the app icon. What type of update is required, and why?",
    options: [
      "A. Hotpatch — icon changes are web resources and are delivered OTA",
      "B. Full Upgrade — the app icon is part of the Extensibility Configurations (native shell) and requires a new MABS build",
      "C. No update needed — the icon is pulled from the server at runtime",
      "D. A partial update — only the icon asset is re-downloaded by the device"
    ],
    correct: 1,
    explanation: "Verified — OutSystems Mobile App Update Scenarios doc:\n'You need a new app build when you change the Extensibility Configurations property (for example: modification, addition or removal of mobile plugins, changes to status bar transparency, custom icons or splash screens).'\n\nApp icon → part of Extensibility Configurations → native shell layer → Full Upgrade required.\n\nFull Upgrade checklist (always requires new MABS build):\n• Custom icons ✓\n• Splash screens ✓\n• Status bar transparency ✓\n• Adding/removing/updating plugins ✓\n• Cordova configuration changes ✓\n\nHotpatch covers ONLY:\n• Screen UI changes\n• Client-side logic\n• Styles and themes\n• Images embedded in the module (not the app icon)\n\nThe app icon trap is a classic exam question — it looks like a visual change but lives in the native layer.",
  },
];

const categoryColors = {
  "Offline": "#2980B9",
  "Data Synchronization": "#E74C3C",
  "Mobile Plugins": "#8E44AD",
  "Logic": "#27AE60",
  "Native App Generation": "#E67E22",
};

const tabs = [
  { label: "All 20", filter: null },
  { label: "Offline (8)", filter: q => q.category === "Offline" },
  { label: "Data Sync (5)", filter: q => q.category === "Data Synchronization" },
  { label: "Plugins (2)", filter: q => q.category === "Mobile Plugins" },
  { label: "Logic (3)", filter: q => q.category === "Logic" },
  { label: "Native App (2)", filter: q => q.category === "Native App Generation" },
];

export default function ExamSet4() {
  const [selected, setSelected] = useState({});
  const [revealed, setRevealed] = useState({});
  const [activeTab, setActiveTab] = useState(0);

  const filtered = tabs[activeTab].filter ? questions.filter(tabs[activeTab].filter) : questions;
  const answeredCount = filtered.filter(q => revealed[q.id] !== undefined).length;
  const correctCount = filtered.filter(q => revealed[q.id] !== undefined && selected[q.id] === q.correct).length;
  const pct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;
  const passing = pct !== null && pct >= 70;

  const handleSelect = (qid, idx) => { if (revealed[qid] !== undefined) return; setSelected(p => ({ ...p, [qid]: idx })); };
  const handleReveal = (qid) => { if (selected[qid] === undefined) return; setRevealed(p => ({ ...p, [qid]: true })); };
  const reset = () => { setSelected({}); setRevealed({}); };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#0a0c14", minHeight: "100vh", color: "#e2e8f0" }}>
      <div style={{ background: "#0f1320", borderBottom: "1px solid #1e2535", padding: "14px 16px 0", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <div>
              <p style={{ margin: 0, fontSize: 10, color: "#64748b", letterSpacing: 2, textTransform: "uppercase", fontFamily: "monospace" }}>OUTSYSTEMS MOBILE SPECIALIST — SET 4</p>
              <h1 style={{ margin: "2px 0 0", fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>Practice Exam · 20 Questions · Official Weights</h1>
              <p style={{ margin: "3px 0 0", fontSize: 11, color: "#475569" }}>Offline 40% · Data Sync 25% · Logic 15% · Plugins 10% · Native 10%</p>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 10 }}>
              <div style={{ fontSize: 11, color: "#64748b" }}>{answeredCount}/{filtered.length} answered</div>
              {pct !== null && <div style={{ fontSize: 15, fontWeight: 800, color: passing ? "#22c55e" : "#ef4444" }}>{pct}% {passing ? "✓ PASS" : "✗ FAIL"}</div>}
            </div>
          </div>
          <div style={{ display: "flex", gap: 3, overflowX: "auto" }}>
            {tabs.map((t, i) => (
              <button key={i} onClick={() => setActiveTab(i)} style={{
                padding: "6px 10px", fontSize: 11, fontFamily: "monospace", whiteSpace: "nowrap",
                background: activeTab === i ? "#3b82f6" : "transparent",
                color: activeTab === i ? "#fff" : "#64748b",
                border: "none", borderRadius: "5px 5px 0 0", cursor: "pointer",
                borderBottom: activeTab === i ? "2px solid #3b82f6" : "2px solid transparent",
              }}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      {answeredCount === filtered.length && filtered.length > 0 && (
        <div style={{ maxWidth: 780, margin: "10px auto 0", padding: "0 16px" }}>
          <div style={{ padding: "10px 14px", borderRadius: 8, background: passing ? "#22c55e18" : "#ef444418", border: `1px solid ${passing ? "#22c55e44" : "#ef444444"}`, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>{passing ? "🎉" : "📖"}</span>
            <p style={{ margin: 0, fontWeight: 700, color: passing ? "#86efac" : "#fca5a5", fontSize: 13 }}>
              {correctCount}/20 correct ({pct}%) — {passing ? "Passed! Exam requires 70% (14/20)" : "Not yet — need 70% (14/20) to pass. Review explanations below."}
            </p>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "12px 16px 24px" }}>
        {filtered.map((q) => {
          const isRevealed = revealed[q.id] !== undefined;
          const userAnswer = selected[q.id];
          const isCorrect = userAnswer === q.correct;
          const cc = categoryColors[q.category] || "#3b82f6";

          return (
            <div key={q.id} style={{ marginBottom: 13, background: "#0f1320", borderRadius: 10, overflow: "hidden", border: `1px solid ${isRevealed ? (isCorrect ? "#22c55e44" : "#ef444444") : "#1e2535"}` }}>
              <div style={{ padding: "12px 16px 9px", borderBottom: "1px solid #1e2535" }}>
                <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 10, fontFamily: "monospace", padding: "2px 6px", background: `${cc}22`, color: cc, borderRadius: 4, border: `1px solid ${cc}44` }}>{q.category}</span>
                  <span style={{ fontSize: 10, fontFamily: "monospace", padding: "2px 6px", background: "#1e2535", color: "#64748b", borderRadius: 4 }}>{q.topic}</span>
                  <span style={{ fontSize: 10, color: "#334155", fontFamily: "monospace", marginLeft: "auto" }}>Q{q.id}/20</span>
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "#e2e8f0", fontWeight: 500 }}>{q.question}</p>
              </div>

              <div style={{ padding: "9px 16px" }}>
                {q.options.map((opt, idx) => {
                  let bg = "transparent", border = "1px solid #1e2535", color = "#94a3b8";
                  if (isRevealed) {
                    if (idx === q.correct) { bg = "#22c55e15"; border = "1px solid #22c55e55"; color = "#86efac"; }
                    else if (idx === userAnswer && !isCorrect) { bg = "#ef444415"; border = "1px solid #ef444455"; color = "#fca5a5"; }
                  } else if (userAnswer === idx) { border = `1px solid ${cc}88`; bg = `${cc}15`; color = "#e2e8f0"; }
                  return (
                    <button key={idx} onClick={() => handleSelect(q.id, idx)} style={{ width: "100%", textAlign: "left", padding: "8px 11px", marginBottom: 5, background: bg, border, borderRadius: 6, color, fontSize: 13, lineHeight: 1.4, cursor: isRevealed ? "default" : "pointer", transition: "all 0.12s" }}>{opt}</button>
                  );
                })}
                {!isRevealed && (
                  <button onClick={() => handleReveal(q.id)} disabled={userAnswer === undefined} style={{ marginTop: 3, padding: "6px 14px", fontSize: 12, fontFamily: "monospace", background: userAnswer !== undefined ? cc : "#1e2535", color: userAnswer !== undefined ? "#fff" : "#475569", border: "none", borderRadius: 6, cursor: userAnswer !== undefined ? "pointer" : "not-allowed" }}>
                    {userAnswer === undefined ? "Select an option first" : "Check answer →"}
                  </button>
                )}
                {isRevealed && (
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 9px", borderRadius: 6, marginTop: 4, background: isCorrect ? "#22c55e22" : "#ef444422", color: isCorrect ? "#86efac" : "#fca5a5", fontSize: 12, fontWeight: 700 }}>
                    {isCorrect ? "✓ Correct" : "✗ Incorrect"}
                  </div>
                )}
              </div>

              {isRevealed && (
                <div style={{ padding: "10px 16px 12px", borderTop: "1px solid #1e2535", background: "#080b12" }}>
                  <p style={{ margin: "0 0 6px", fontSize: 10, color: "#64748b", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1 }}>📖 Explanation</p>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: "#94a3b8", whiteSpace: "pre-line" }}>{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
        {answeredCount > 0 && (
          <button onClick={reset} style={{ display: "block", margin: "4px auto 8px", padding: "8px 20px", background: "#1e2535", color: "#94a3b8", border: "1px solid #334155", borderRadius: 8, fontSize: 13, cursor: "pointer" }}>Reset questions</button>
        )}
      </div>
    </div>
  );
}
