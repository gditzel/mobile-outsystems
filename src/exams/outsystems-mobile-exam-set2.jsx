import { useState } from "react";

// Exact distribution per official exam:
// Data Synchronization: 5 (25%)
//   - Offline: 8 (40%)
//     - Modeling Local Storage Data: 3 (15%)
//     - Fetching Data From Local Storage: 3 (15%)
//     - Offline Scenarios: 2 (10%)
// Mobile Plugins: 2 (10%)
// Logic: 3 (15%)
//   - Infinite Scrolling: 1 (5%)
//   - System Events: 1 (5%)
//   - Debugging: 1 (5%)
// Native App Generation: 2 (10%)

const questions = [
  // ── OFFLINE > Modeling Local Storage Data (3) ──────────────────────────────
  {
    id: 1,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    question: "You need to store product data offline on a mobile device. Which of the following correctly describes how to create a local entity in OutSystems 11?",
    options: [
      "A. Right-click on the server entity and select 'Move to Local Storage'",
      "B. In the Data tab, right-click on Local Storage and select 'Add Local Entity', then define its attributes",
      "C. Create a regular entity and set its storage property to 'Local'",
      "D. Use a Client Variable of type Record to store the data"
    ],
    correct: 1,
    explanation: "To create a Local Entity in O11:\n• Open the Data tab in Service Studio\n• Right-click on 'Local Storage' → 'Add Local Entity'\n• Define attributes using only supported types\n\nTip: You can also right-click an existing server entity and choose 'Create Local Entity from <EntityName>' to quickly mirror its structure — then remove unsupported attribute types like Binary Data.",
  },
  {
    id: 2,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    question: "A developer is modeling a local entity to store employee records offline. Which attribute types are supported in OutSystems Local Storage?",
    options: [
      "A. All OutSystems data types including Binary Data and Email",
      "B. Only Text and Integer",
      "C. Basic types (Text, Integer, Long Integer, Decimal, Boolean, Date, DateTime, Time) and Identifier only",
      "D. Any type except Currency"
    ],
    correct: 2,
    explanation: "Local Entities only support basic data types and Identifier:\n• ✅ Text, Integer, Long Integer, Decimal, Boolean\n• ✅ Date, DateTime, Time\n• ✅ Identifier (to reference other local entities)\n• ❌ Binary Data — NOT supported\n• ❌ Email, Phone Number, Currency — NOT supported as distinct types (use Text instead)\n\nFor images, convert to Base64 Text or store the local file path.",
  },
  {
    id: 3,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    question: "What are two key differences between a server entity and a local entity in OutSystems mobile?",
    options: [
      "A. Local entities support Static Entities and Bootstrap from Excel, just like server entities",
      "B. Local entities do not support Static Entities and cannot be bootstrapped from Excel. They also have no data preview in Aggregates",
      "C. Local entities are read-only; they can only be written to by the server during sync",
      "D. Local entities are stored in the cloud and cached locally for offline use"
    ],
    correct: 1,
    explanation: "Key differences of Local Entities vs Server Entities:\n• ❌ No Static Entities in Local Storage\n• ❌ Cannot be bootstrapped via Excel\n• ❌ No data preview in Aggregates at design time\n• ✅ Extra auto-generated actions: GetAll<Entity> and DeleteAll<Entity>\n• ✅ Data is only populated via synchronization or direct local writes\n\nThink of Local Entities as a lightweight SQLite table (or IndexedDB in PWA) — simple, no fancy design-time features.",
  },

  // ── OFFLINE > Fetching Data From Local Storage (3) ────────────────────────
  {
    id: 4,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    question: "A developer wants to display a list of local orders on a mobile screen. What is the correct way to fetch data from a Local Entity in a screen?",
    options: [
      "A. Use a Server Action that queries the local SQLite database directly",
      "B. Use a Screen Aggregate sourced from the Local Entity — it runs asynchronously and triggers OnAfterFetch when done",
      "C. Use a Data Action the same way as for server entities",
      "D. Call GetAll<Entity>() inside the OnInitialize event"
    ],
    correct: 1,
    explanation: "Data from Local Storage in screens must be fetched via:\n• Screen Aggregates sourced from Local Entities — they run ASYNCHRONOUSLY\n• When the Aggregate finishes, it triggers the OnAfterFetch event\n• This means the screen renders first (possibly empty), then the data appears\n\nDo NOT use Server Actions to read local storage — they have no access to the device's SQLite.\nDo NOT call GetAll<Entity>() in OnInitialize — it runs synchronously and blocks the screen.",
  },
  {
    id: 5,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    question: "A developer needs to filter local entity records inside a Client Action flow, not in a screen. What is the correct approach?",
    options: [
      "A. Call a Server Action that accesses the local entity via REST",
      "B. Use an Aggregate inside a Client Action, dragging it from the Data panel using the accelerator shortcut",
      "C. Use GetAll<Entity>() and filter in JavaScript",
      "D. Local entities cannot be accessed inside action flows"
    ],
    correct: 1,
    explanation: "Inside Client Action flows, Local Entity data is accessed by:\n• Dragging the local entity from the Data panel into the action flow — this creates an Aggregate accelerator\n• The Aggregate runs synchronously inside the action flow\n\nKey rules:\n• Only accessible from CLIENT Actions — Server Actions cannot read local storage\n• In screen flows: use Screen Aggregates (async)\n• In client action flows: use Aggregates via drag & drop (sync)\n• Filters, sorts, and Max Records work the same as server aggregates",
  },
  {
    id: 6,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    question: "When a Screen Aggregate fetching local entity data finishes loading, which event is triggered that you can use to post-process the results?",
    options: [
      "A. OnInitialize",
      "B. OnReady",
      "C. OnAfterFetch",
      "D. OnRender"
    ],
    correct: 2,
    explanation: "OnAfterFetch fires after a Screen Aggregate or Data Action completes.\n\nUse OnAfterFetch to:\n• Post-process or transform fetched data\n• Set variables that depend on fetched results\n• Trigger other logic that depends on the data being loaded\n\nEvent order in a mobile screen:\n1. OnInitialize (set defaults, no server/local calls)\n2. Screen renders (possibly empty)\n3. Aggregates run asynchronously\n4. OnAfterFetch fires per aggregate\n5. OnRender fires again with updated data",
  },

  // ── OFFLINE > Offline Scenarios (2) ───────────────────────────────────────
  {
    id: 7,
    category: "Offline",
    topic: "Offline Scenarios",
    topicColor: "#0D4F7A",
    question: "A field technician uses a mobile app in areas with no connectivity. When they open the app offline, which of the following will NOT work?",
    options: [
      "A. Reading data from local entities via a screen aggregate",
      "B. Navigating between screens",
      "C. Executing a Server Action to fetch updated records from the database",
      "D. Running client-side logic and displaying locally stored data"
    ],
    correct: 2,
    explanation: "When offline:\n• ✅ Reading from local entities — works, data is on the device\n• ✅ Navigating between screens — works, UI is bundled in the app\n• ✅ Client-side logic — works, runs on device\n• ✅ Writing to local entities — works, stored locally until sync\n• ❌ Server Actions — FAIL when offline, they require a network call to the server\n• ❌ Login (depends on server) — FAILS\n• ❌ Any REST/SOAP call — FAILS\n\nDesign principle: anything that must work offline must run client-side using local data.",
  },
  {
    id: 8,
    category: "Offline",
    topic: "Offline Scenarios",
    topicColor: "#0D4F7A",
    question: "A mobile app must show an 'You are offline' banner when the device loses connectivity. What is the recommended approach in OutSystems?",
    options: [
      "A. Use a JavaScript timer that pings the server every 5 seconds to check connectivity",
      "B. Add the NetworkStatusChanged block from the mobile UI patterns to the screen layout and handle its event to update the UI",
      "C. Call GetNetworkStatus() inside OnRender to check every time the screen re-renders",
      "D. Use a Server Action that returns the current connection state"
    ],
    correct: 1,
    explanation: "The correct approach:\n• Add the NetworkStatusChanged block (found in MobilePatterns) to your app's Layout\n• Create a handler for its event — it fires reactively whenever connectivity changes\n• In the handler, use GetNetworkStatus() to read the current state and update UI variables\n\nGetNetworkType() also returns the connection type: 'wifi', '4g', 'none', or 'unknown'.\n\n❌ Never use heavy JS or timers for network detection\n❌ Never use Server Actions to check connectivity — they'll simply fail when offline\n❌ Calling GetNetworkStatus() in OnRender is wasteful and won't react to changes",
  },

  // ── DATA SYNCHRONIZATION (5) ──────────────────────────────────────────────
  {
    id: 9,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "Which action should you call to start an offline data synchronization in the background without blocking the UI?",
    options: [
      "A. OfflineDataSync()",
      "B. SyncAllLocalEntities()",
      "C. TriggerOfflineDataSync()",
      "D. StartSync()"
    ],
    correct: 2,
    explanation: "TriggerOfflineDataSync() is the correct action because:\n• Runs ASYNCHRONOUSLY in the background — does not block the UI\n• Properly fires sync lifecycle events: OnSyncStart, OnSyncDone, OnSyncError\n• Manages the sync queue correctly\n\nDo NOT call OfflineDataSync() directly — it blocks the action flow and does not fire sync events.\nDo NOT call individual Sync<Entity>() actions directly.\n\nTriggerOfflineDataSync() also accepts:\n• SyncUnit: a string to pass context to the sync logic (e.g. which entity to sync)\n• DiscardPendingSyncUnits: set True to clear the queue before starting",
  },
  {
    id: 10,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "A developer wants the app to automatically sync data every time the user logs in. Where should this be configured?",
    options: [
      "A. In the OfflineDataSync client action by adding an If that checks IsLoggedIn()",
      "B. In the OfflineDataSyncConfiguration client action by setting SyncOnLogin = True",
      "C. In the Login screen's OnInitialize event by calling TriggerOfflineDataSync()",
      "D. In the server-side login action by calling SyncOnLogin()"
    ],
    correct: 1,
    explanation: "OfflineDataSyncConfiguration is a Client Action that configures automatic sync triggers. Set the assignments:\n• SyncOnLogin = True → syncs right after the user logs in (before opening the home screen)\n• SyncOnOnline = True → syncs when connection is restored\n• SyncOnResume = True → syncs when app resumes from background\n• RetryOnError = True → retries if sync fails\n• RetryIntervalInSeconds = 30 → wait time between retries\n\nAll default to FALSE — you must explicitly enable the ones you need.",
  },
  {
    id: 11,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "What is the best practice for organizing sync logic for multiple local entities inside the OfflineDataSync folder?",
    options: [
      "A. Put all entity sync logic in the default OfflineDataSync action",
      "B. Create one individual Client Action per local entity inside the OfflineDataSync folder, called from the main OfflineDataSync action",
      "C. Create Server Actions for each entity and call them from a single client action",
      "D. Use one Aggregate to sync all entities at once"
    ],
    correct: 1,
    explanation: "Best practice:\n• Create one individual Client Action per entity in the OfflineDataSync folder\n• Name them clearly: e.g. SyncProducts, SyncOrders, SyncCustomers\n• Call each one from the main OfflineDataSync action\n\nWhy:\n• Keeps sync logic organized and maintainable\n• Enables granular control (sync only what's needed using SyncUnit parameter)\n• Easier to test and debug individual entity syncs\n\nShortcut: right-click a Local Entity → 'Create Action to Sync Data from <Entity>' — OutSystems generates the action scaffold automatically.",
  },
  {
    id: 12,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "Which of the following correctly describes the 'Read-Only Optimized' offline sync pattern in OutSystems?",
    options: [
      "A. The device reads from local storage, and the server periodically overwrites all data",
      "B. Data flows from server to device only, using timestamps or version numbers to download only records that changed since the last sync (delta sync)",
      "C. The device can read and write, but the server always wins on conflict",
      "D. The app caches the last server response and never syncs again"
    ],
    correct: 1,
    explanation: "The 5 official OutSystems sync patterns:\n1. Read-Only: server → device, full dataset each time\n2. Read-Only Optimized: server → device, DELTA only (using timestamps/version)\n3. Read-Write Last Wins: device creates/edits → uploads; last write wins on conflict\n4. Read-Write Conflict Resolution: explicit conflict detection and resolution\n5. Read-Write One-to-Many: one server record maps to many device records\n\nRead-Only Optimized is the most efficient for large read-only datasets — only changed records are transmitted, reducing bandwidth and sync time.",
  },
  {
    id: 13,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "A sync is currently queued and running. A critical event requires an immediate fresh sync that discards the queued one. What should you do?",
    options: [
      "A. Restart the mobile app to clear the queue",
      "B. Call TriggerOfflineDataSync() with DiscardPendingSyncUnits set to True",
      "C. Call OfflineDataSync() directly to bypass the queue",
      "D. Set RetryOnError to False in OfflineDataSyncConfiguration"
    ],
    correct: 1,
    explanation: "DiscardPendingSyncUnits = True clears all pending syncs in the queue and starts the new sync immediately.\n\nUse it when:\n• A high-priority sync must run right now\n• Previously queued syncs are stale and no longer needed\n• You want to abort pending syncs and start fresh\n\nWithout this flag, TriggerOfflineDataSync() adds to the existing queue — the new sync runs after the current ones finish.",
  },

  // ── MOBILE PLUGINS (2) ────────────────────────────────────────────────────
  {
    id: 14,
    category: "Mobile Plugins",
    topic: "Mobile Plugins",
    topicColor: "#8E44AD",
    question: "A developer adds a Camera Plugin to a mobile app and calls it without checking availability first. The user denies the camera permission. What is the likely result, and what is the correct approach?",
    options: [
      "A. OutSystems handles permission denial automatically — no extra code needed",
      "B. The app crashes or throws an unhandled error. The correct approach is to always call IsAvailable() first and handle the False branch gracefully",
      "C. The plugin retries the permission request automatically after 5 seconds",
      "D. The plugin falls back to the device gallery automatically"
    ],
    correct: 1,
    explanation: "Always follow this pattern with any mobile plugin:\n1. Check IsAvailable() → if False, show a message or disable the feature\n2. Request the action (e.g. TakePicture)\n3. Handle both success and error outputs\n\nReasons a plugin may be unavailable:\n• User denied permission (camera, location, etc.)\n• Feature not supported on the device\n• Running as PWA (Cordova plugins don't work in PWA)\n\nNever assume a plugin is available — failing to handle the error case causes crashes in production.",
  },
  {
    id: 15,
    category: "Mobile Plugins",
    topic: "Mobile Plugins",
    topicColor: "#8E44AD",
    question: "A developer is building a PWA (Progressive Web App) with OutSystems and wants to use the Barcode Scanner plugin. What is the expected behavior?",
    options: [
      "A. The plugin works exactly the same in PWA as in a native mobile app",
      "B. Cordova-based plugins like the Barcode Scanner are NOT available in PWA — use a browser-based Web API alternative instead",
      "C. The plugin works in PWA but requires an extra configuration step in Service Center",
      "D. PWA supports Cordova plugins if the user installs them from the Forge manually"
    ],
    correct: 1,
    explanation: "Cordova plugins are ONLY available in native mobile apps (APK/IPA).\n\nIn PWA:\n• Cordova plugins do NOT work — they rely on native wrappers not present in the browser\n• Alternative: use browser Web APIs where available (e.g. navigator.mediaDevices for camera, navigator.geolocation for GPS)\n• Some Web APIs have limited support across browsers/OSes\n\nAlways check the plugin documentation to see if a PWA-compatible alternative exists before committing to a solution.",
  },

  // ── LOGIC > Infinite Scrolling (1) ────────────────────────────────────────
  {
    id: 16,
    category: "Logic",
    topic: "Infinite Scrolling",
    topicColor: "#27AE60",
    question: "A mobile screen displays a list of 500 products fetched from a local entity. The screen is slow to load. What is the correct solution to implement infinite scrolling?",
    options: [
      "A. Set Max Records to 500 in the aggregate to load everything upfront, then filter client-side",
      "B. Use a local variable for Max Records (starting at 20), and in the List widget's OnScrollEnding event, increment it and refresh the aggregate",
      "C. Use a timer to load 10 more records every second",
      "D. Split the list into multiple screens, 20 records each"
    ],
    correct: 1,
    explanation: "Correct infinite scroll pattern:\n1. Create a local variable MaxRecords = 20\n2. Set the Screen Aggregate's Max Records to MaxRecords\n3. In the List widget → OnScrollEnding event:\n   a. If Count < MaxRecords → no more records, stop\n   b. Else: MaxRecords += 20 → Refresh Data (the aggregate)\n\nThe List widget has built-in DOM virtualization (only renders visible items), but paginating the aggregate is still essential to avoid fetching all 500 records from local storage at once.\n\nThe If node order matters: always check whether there's more data before incrementing.",
  },

  // ── LOGIC > System Events (1) ─────────────────────────────────────────────
  {
    id: 17,
    category: "Logic",
    topic: "System Events",
    topicColor: "#16A085",
    question: "A developer needs to run logic when the user returns to the app from the background (e.g. refresh local data). Which screen lifecycle event is the correct one to use?",
    options: [
      "A. OnInitialize — it fires every time the screen becomes active",
      "B. OnReady — it fires when the DOM is ready after resume",
      "C. OnRender — it fires continuously, so it catches resumes too",
      "D. OnResume (App Lifecycle) or a screen-level handler configured in the Layout block's SyncOnResume — not a standard screen event"
    ],
    correct: 3,
    explanation: "Mobile screen lifecycle events:\n• OnInitialize: fires ONCE when the screen is first created. Does NOT fire again on resume.\n• OnReady: fires once after the DOM is ready. Does NOT fire on resume.\n• OnRender: fires on every re-render. Not for resume logic.\n\nFor resume logic:\n• Set SyncOnResume = True in OfflineDataSyncConfiguration to trigger sync on resume\n• Or use the App Lifecycle events (ApplicationResumed) in the application's common logic\n• Or configure the Layout block's SyncOnResume handler\n\nKey insight: OnInitialize and OnReady do NOT re-fire when the app comes back from background.",
  },

  // ── LOGIC > Debugging (1) ─────────────────────────────────────────────────
  {
    id: 18,
    category: "Logic",
    topic: "Debugging",
    topicColor: "#2C3E50",
    question: "A developer wants to inspect the SQLite local storage contents of a native Android app during development. Which tool enables this?",
    options: [
      "A. Service Center logs — local storage writes are automatically logged there",
      "B. The Stetho plugin, which exposes the Native App Shell (including SQLite) to Chrome DevTools via USB",
      "C. The OutSystems debugger in Service Studio, which shows local entity data directly",
      "D. Android Studio's database inspector, accessed via ADB without any plugin"
    ],
    correct: 1,
    explanation: "Stetho Plugin (available on Forge) is the correct tool for this:\n• Exposes the full Native App Shell of an Android app to Chrome DevTools\n• Allows you to browse and query the SQLite database directly in Chrome\n• Also shows network requests, shared preferences, and more\n\nOther debugging options:\n• Chrome DevTools (chrome://inspect): inspect the WebView UI — does NOT show SQLite\n• Service Studio Debugger: debug action flows, both client and server side\n• Console Log Plugin: print logs visible in Chrome DevTools console\n• ADB + sqlite3: command-line access to SQLite, but requires rooted device or emulator\n\nFor iOS: Safari DevTools + USB connection.",
  },

  // ── NATIVE APP GENERATION (2) ─────────────────────────────────────────────
  {
    id: 19,
    category: "Native App Generation",
    topic: "Native App Generation",
    topicColor: "#E67E22",
    question: "A developer updates the UI styles and adds a new screen to a published mobile app. What type of update will end users receive?",
    options: [
      "A. Full Upgrade — any change to the app requires a new store submission",
      "B. Hotpatch (OTA) — web resource changes (UI, client logic, styles) are delivered automatically without reinstalling",
      "C. Users must manually uninstall and reinstall the app",
      "D. A new MABS build is triggered automatically and sent to the store"
    ],
    correct: 1,
    explanation: "OutSystems distinguishes two types of updates:\n\nHotpatch (OTA — Over The Air):\n• Changes to web resources: screens, client logic, styles, images\n• Delivered automatically when user opens the app\n• No new MABS build, no app store submission needed\n\nFull Upgrade (new build required):\n• Adding, removing, or updating a Cordova plugin\n• Changes to Cordova configuration or native modules\n• Changes that affect the native shell\n\nOutSystems detects which type is needed automatically. Understanding this distinction is one of the most tested topics on the exam.",
  },
  {
    id: 20,
    category: "Native App Generation",
    topic: "Native App Generation",
    topicColor: "#E67E22",
    question: "What is MABS and what does it require to generate an iOS app binary?",
    options: [
      "A. MABS is a local build tool installed in Service Studio. It requires Xcode to generate IPA files",
      "B. MABS (Mobile Apps Build Service) is OutSystems' cloud build service. For iOS it requires an Apple Distribution Certificate and a Provisioning Profile (and a Keystore for Android)",
      "C. MABS is the OutSystems runtime that executes mobile apps on the device",
      "D. MABS requires a Mac with Xcode installed by the developer, then uploads the IPA to OutSystems"
    ],
    correct: 1,
    explanation: "MABS = Mobile Apps Build Service:\n• Cloud service provided by OutSystems — no local Xcode or Android Studio needed\n• Generates APK (Android) and IPA (iOS) from your OutSystems module\n• Configured in Service Center → Application → Distribute\n\niOS requirements:\n• Apple Distribution Certificate (.p12)\n• Provisioning Profile (.mobileprovision)\n• Both obtained from Apple Developer Program\n\nAndroid requirements:\n• Keystore file (.jks or .keystore)\n• Key alias and passwords\n\nMABS version determines which iOS/Android versions are supported — always check compatibility before publishing.",
  },
];

const categoryColors = {
  "Offline": "#2980B9",
  "Data Synchronization": "#E74C3C",
  "Mobile Plugins": "#8E44AD",
  "Logic": "#27AE60",
  "Native App Generation": "#E67E22",
};

const topicGroups = [
  { label: "All", filter: null },
  { label: "Offline (8)", filter: q => q.category === "Offline" },
  { label: "Data Sync (5)", filter: q => q.category === "Data Synchronization" },
  { label: "Plugins (2)", filter: q => q.category === "Mobile Plugins" },
  { label: "Logic (3)", filter: q => q.category === "Logic" },
  { label: "Native App (2)", filter: q => q.category === "Native App Generation" },
];

export default function ExamSet2() {
  const [selected, setSelected] = useState({});
  const [revealed, setRevealed] = useState({});
  const [activeGroup, setActiveGroup] = useState(0);

  const filtered = topicGroups[activeGroup].filter
    ? questions.filter(topicGroups[activeGroup].filter)
    : questions;

  const answeredCount = filtered.filter(q => revealed[q.id] !== undefined).length;
  const correctCount = filtered.filter(q => revealed[q.id] !== undefined && selected[q.id] === q.correct).length;

  const handleSelect = (qid, idx) => {
    if (revealed[qid] !== undefined) return;
    setSelected(prev => ({ ...prev, [qid]: idx }));
  };

  const handleReveal = (qid) => {
    if (selected[qid] === undefined) return;
    setRevealed(prev => ({ ...prev, [qid]: true }));
  };

  const reset = () => { setSelected({}); setRevealed({}); };

  const pct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;
  const passing = pct !== null && pct >= 70;

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", background: "#0a0c14", minHeight: "100vh", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ background: "#0f1320", borderBottom: "1px solid #1e2535", padding: "16px 16px 0", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <p style={{ margin: 0, fontSize: 10, color: "#64748b", letterSpacing: 2, textTransform: "uppercase", fontFamily: "monospace" }}>
                OUTSYSTEMS MOBILE SPECIALIST — SET 2
              </p>
              <h1 style={{ margin: "2px 0 0", fontSize: 17, fontWeight: 700, color: "#f1f5f9" }}>
                Practice Exam · 20 Questions · Official Weights
              </h1>
              <p style={{ margin: "3px 0 0", fontSize: 11, color: "#475569" }}>
                Offline 40% · Data Sync 25% · Logic 15% · Plugins 10% · Native 10%
              </p>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 12 }}>
              <div style={{ fontSize: 11, color: "#64748b" }}>{answeredCount}/{filtered.length} answered</div>
              {pct !== null && (
                <div style={{ fontSize: 15, fontWeight: 800, color: passing ? "#22c55e" : "#ef4444" }}>
                  {pct}% {passing ? "✓ PASS" : "✗ FAIL"}
                </div>
              )}
            </div>
          </div>

          {/* Category tabs */}
          <div style={{ display: "flex", gap: 3, overflowX: "auto" }}>
            {topicGroups.map((g, i) => (
              <button key={i} onClick={() => setActiveGroup(i)} style={{
                padding: "7px 11px", fontSize: 11, fontFamily: "monospace", whiteSpace: "nowrap",
                background: activeGroup === i ? "#3b82f6" : "transparent",
                color: activeGroup === i ? "#fff" : "#64748b",
                border: "none", borderRadius: "5px 5px 0 0", cursor: "pointer",
                borderBottom: activeGroup === i ? "2px solid #3b82f6" : "2px solid transparent",
              }}>{g.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Score banner */}
      {answeredCount === filtered.length && filtered.length > 0 && (
        <div style={{
          maxWidth: 780, margin: "12px auto 0", padding: "0 16px",
        }}>
          <div style={{
            padding: "12px 16px", borderRadius: 8,
            background: passing ? "#22c55e18" : "#ef444418",
            border: `1px solid ${passing ? "#22c55e44" : "#ef444444"}`,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ fontSize: 24 }}>{passing ? "🎉" : "📖"}</span>
            <div>
              <p style={{ margin: 0, fontWeight: 700, color: passing ? "#86efac" : "#fca5a5", fontSize: 14 }}>
                {passing ? `Passed! ${correctCount}/20 correct (${pct}%) — exam requires 70%` : `${correctCount}/20 correct (${pct}%) — need 70% to pass`}
              </p>
              <p style={{ margin: "2px 0 0", fontSize: 12, color: "#64748b" }}>
                {passing ? "Well done — review any incorrect answers below." : "Review the explanations and try again."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Questions */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "12px 16px 24px" }}>
        {filtered.map((q) => {
          const isRevealed = revealed[q.id] !== undefined;
          const userAnswer = selected[q.id];
          const isCorrect = userAnswer === q.correct;
          const catColor = categoryColors[q.category] || "#3b82f6";

          return (
            <div key={q.id} style={{
              marginBottom: 14, background: "#0f1320", borderRadius: 10, overflow: "hidden",
              border: `1px solid ${isRevealed ? (isCorrect ? "#22c55e44" : "#ef444444") : "#1e2535"}`,
            }}>
              {/* Header */}
              <div style={{ padding: "13px 16px 10px", borderBottom: "1px solid #1e2535" }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 7, flexWrap: "wrap" }}>
                  <span style={{
                    fontSize: 10, fontFamily: "monospace", padding: "2px 7px",
                    background: `${catColor}22`, color: catColor,
                    borderRadius: 4, border: `1px solid ${catColor}44`,
                  }}>{q.category}</span>
                  <span style={{
                    fontSize: 10, fontFamily: "monospace", padding: "2px 7px",
                    background: "#1e2535", color: "#64748b", borderRadius: 4,
                  }}>{q.topic}</span>
                  <span style={{ fontSize: 10, color: "#334155", fontFamily: "monospace", marginLeft: "auto" }}>Q{q.id}/20</span>
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "#e2e8f0", fontWeight: 500 }}>
                  {q.question}
                </p>
              </div>

              {/* Options */}
              <div style={{ padding: "10px 16px" }}>
                {q.options.map((opt, idx) => {
                  let bg = "transparent", border = "1px solid #1e2535", color = "#94a3b8";
                  if (isRevealed) {
                    if (idx === q.correct) { bg = "#22c55e15"; border = "1px solid #22c55e55"; color = "#86efac"; }
                    else if (idx === userAnswer && !isCorrect) { bg = "#ef444415"; border = "1px solid #ef444455"; color = "#fca5a5"; }
                  } else if (userAnswer === idx) {
                    border = `1px solid ${catColor}88`; bg = `${catColor}15`; color = "#e2e8f0";
                  }
                  return (
                    <button key={idx} onClick={() => handleSelect(q.id, idx)} style={{
                      width: "100%", textAlign: "left", padding: "9px 12px", marginBottom: 5,
                      background: bg, border, borderRadius: 6, color, fontSize: 13,
                      lineHeight: 1.4, cursor: isRevealed ? "default" : "pointer", transition: "all 0.12s",
                    }}>{opt}</button>
                  );
                })}

                {!isRevealed && (
                  <button onClick={() => handleReveal(q.id)} disabled={userAnswer === undefined} style={{
                    marginTop: 3, padding: "7px 16px", fontSize: 12, fontFamily: "monospace",
                    background: userAnswer !== undefined ? catColor : "#1e2535",
                    color: userAnswer !== undefined ? "#fff" : "#475569",
                    border: "none", borderRadius: 6, cursor: userAnswer !== undefined ? "pointer" : "not-allowed",
                  }}>
                    {userAnswer === undefined ? "Select an option first" : "Check answer →"}
                  </button>
                )}

                {isRevealed && (
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 10px",
                    borderRadius: 6, marginTop: 4,
                    background: isCorrect ? "#22c55e22" : "#ef444422",
                    color: isCorrect ? "#86efac" : "#fca5a5", fontSize: 12, fontWeight: 700,
                  }}>
                    {isCorrect ? "✓ Correct" : "✗ Incorrect"}
                  </div>
                )}
              </div>

              {/* Explanation */}
              {isRevealed && (
                <div style={{ padding: "11px 16px 13px", borderTop: "1px solid #1e2535", background: "#080b12" }}>
                  <p style={{ margin: "0 0 7px", fontSize: 10, color: "#64748b", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1 }}>
                    📖 Explanation
                  </p>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: "#94a3b8", whiteSpace: "pre-line" }}>
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}

        {answeredCount > 0 && (
          <button onClick={reset} style={{
            display: "block", margin: "4px auto 8px", padding: "9px 22px",
            background: "#1e2535", color: "#94a3b8", border: "1px solid #334155",
            borderRadius: 8, fontSize: 13, cursor: "pointer",
          }}>Reset questions</button>
        )}
      </div>
    </div>
  );
}
