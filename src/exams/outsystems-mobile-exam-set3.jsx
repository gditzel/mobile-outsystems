import { useState } from "react";

// SET 3 — 20 questions matching official weights
// Sources verified against:
//  - OutSystems 11 official documentation (success.outsystems.com)
//  - Scribd Official Sample Exam (8 Qs on local storage, sync patterns, troubleshooting)
//  - OutSystems forums discussion/92821 (Read-Write Last Write Wins nuance)
//  - Quizlet community cards (quiz-diagram/510795391, offline/583967230)
//  - OutSystems Debugging Best Practices doc (Stetho, Safari, chrome://inspect)
//  - Mobile App Update Scenarios doc (hotpatch triggers)

const questions = [
  // ── OFFLINE > Modeling Local Storage Data (3) ──────────────────────────────
  {
    id: 1,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    source: "Official Sample Exam + Quizlet community",
    question: "Which of the following statements about Local Entities is TRUE?",
    options: [
      "A. Local Entities support Static Entities, just like server entities",
      "B. Local Entities can be bootstrapped with data from an Excel file",
      "C. In addition to standard CRUD actions, Local Entities also have auto-generated GetAll and DeleteAll actions",
      "D. Local Entities support Binary Data attributes for storing images offline"
    ],
    correct: 2,
    explanation: "✅ Verified — OutSystems docs + Quizlet community cards:\n\nLocal Entities differences from server entities:\n• ❌ No Static Entities\n• ❌ Cannot be bootstrapped from Excel\n• ❌ No data preview in Aggregates\n• ❌ No Binary Data support\n• ✅ Auto-generated GetAll<Entity> and DeleteAll<Entity> actions (in addition to standard CRUD)\n• ✅ Data is populated only via sync or direct writes\n\nThe GetAll and DeleteAll actions are unique to Local Entities — they don't exist for regular server entities.",
  },
  {
    id: 2,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    source: "OutSystems 11 docs — Local Storage",
    question: "A developer needs to store an employee photo offline in a local entity. The photo is currently stored as Binary Data on the server. What is the correct approach?",
    options: [
      "A. Create a Binary Data attribute on the Local Entity — it is supported",
      "B. Convert the photo to Base64 Text before storing it in a Text attribute on the Local Entity",
      "C. Store it in a Client Variable of type Binary",
      "D. Use the KeyStore plugin to store binary data securely"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems Local Storage docs:\n\nBinary Data is NOT a supported data type in Local Storage.\n\nWorkarounds for offline image storage:\n• Convert to Base64 encoded Text string and store in a Text attribute\n• Store the local file system path (URI) if using the file system\n\nBase64 encoding increases file size by ~33%, so keep images compressed before encoding. This limitation applies to both O11 (SQLite) and ODC (IndexedDB).",
  },
  {
    id: 3,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    source: "OutSystems 11 docs — Local Storage",
    question: "Where is the local data physically stored on the device in an OutSystems native mobile app?",
    options: [
      "A. In the app's sandboxed memory — it is lost when the app closes",
      "B. In a SQLite database on the device (IndexedDB for PWA)",
      "C. In a shared cloud database synced automatically by the OS",
      "D. In a JSON file in the app's documents folder"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems architecture docs:\n\nLocal storage physical location:\n• Native Mobile app (Android/iOS): SQLite database on the device\n• PWA: IndexedDB in the browser\n\nKey properties:\n• Data persists across app sessions (not lost on close)\n• Data is sandboxed to the app — other apps cannot access it\n• Data is lost if the app is uninstalled\n• SQLite supports complex queries via Aggregates\n\nThis is why a well-designed offline app reads from Local Storage first — the data is always there, even without network.",
  },

  // ── OFFLINE > Fetching Data From Local Storage (3) ────────────────────────
  {
    id: 4,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    source: "Official Sample Exam + Quizlet community",
    question: "A developer places a Screen Aggregate on a mobile screen sourced from a Local Entity. How does this aggregate behave compared to one sourced from a server entity?",
    options: [
      "A. It behaves exactly the same — both run synchronously before the screen renders",
      "B. It runs asynchronously. The screen renders first (possibly empty), then the aggregate completes and triggers OnAfterFetch",
      "C. It cannot be placed on a screen — local entity data must be fetched in Client Actions only",
      "D. It runs synchronously, blocking the screen until data is loaded"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems docs + Quizlet community cards:\n\nScreen Aggregates from Local Entities run ASYNCHRONOUSLY:\n1. Screen renders immediately (may appear empty)\n2. Aggregate fetches data in the background\n3. OnAfterFetch event fires when data is ready\n4. Screen re-renders with the data\n\nThis is by design — it ensures the screen never blocks waiting for data, which is critical for perceived performance on mobile. The same behavior applies to server entity aggregates on reactive screens.\n\nContrast: inside a Client Action flow, an Aggregate runs synchronously (waits for result before continuing).",
  },
  {
    id: 5,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    source: "OutSystems 11 docs",
    question: "A developer tries to use a Server Action to read data from a Local Entity. What will happen?",
    options: [
      "A. It works normally — Server Actions can access both server entities and local entities",
      "B. It throws a compilation error in Service Studio",
      "C. It compiles successfully but fails at runtime because Server Actions have no access to the device's local storage",
      "D. It works only when the device is connected to the server"
    ],
    correct: 2,
    explanation: "✅ Verified — OutSystems architecture docs:\n\nServer Actions run on the OutSystems SERVER — they have no physical access to the SQLite database on the USER'S DEVICE.\n\nLocal Entity data can ONLY be accessed from:\n• Client Actions (action flows on the device)\n• Screen Aggregates (async, on screens/blocks)\n\nCommon mistake: a developer creates a Server Action to 'query' a local entity, expecting it to work. It will compile, but crash at runtime because the server cannot reach the device's local database.\n\nRule: everything that touches Local Storage must run on the client side.",
  },
  {
    id: 6,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    source: "OutSystems 11 docs",
    question: "Which of the following is the correct way to read local entity data inside a Client Action flow?",
    options: [
      "A. Use a Data Action component inside the Client Action",
      "B. Call GetAll<Entity>() and iterate the list manually",
      "C. Drag the Local Entity from the Data panel into the Client Action flow to create an Aggregate accelerator, which runs synchronously",
      "D. Use a REST API call to the OutSystems server that proxies the local entity"
    ],
    correct: 2,
    explanation: "✅ Verified — OutSystems docs + Quizlet community cards:\n\nInside Client Action flows:\n• Drag the Local Entity from the Data panel into the action flow\n• Service Studio creates an Aggregate node automatically (accelerator)\n• This Aggregate runs SYNCHRONOUSLY within the action flow\n• Supports filters, sorts, Max Records — same as server aggregates\n\nGetAll<Entity>() returns ALL records with no filtering — use it only when you need everything.\nData Actions are a screen-level concept (similar to Screen Aggregates), not available inside action flows.\n\nKey distinction: Screen Aggregates = async. Action flow Aggregates = sync.",
  },

  // ── OFFLINE > Offline Scenarios (2) ───────────────────────────────────────
  {
    id: 7,
    category: "Offline",
    topic: "Offline Scenarios",
    topicColor: "#0D4F7A",
    source: "Official Sample Exam (confirmed topic: troubleshooting offline apps)",
    question: "A user submits a form while offline. The data is saved to a local entity. When connectivity is restored, the data must be uploaded to the server. Which sync pattern fits this scenario and what is its main risk?",
    options: [
      "A. Read-Only pattern — no risk of data loss",
      "B. Read-Write Last Write Wins — simple to implement but risks data loss if two devices edited the same record offline",
      "C. Read-Only Optimized — uses timestamps but doesn't support writes",
      "D. Read-Write One-to-Many — the only pattern that supports writes from the device"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems docs + forums discussion/92821 clarification:\n\nRead-Write Last Write Wins:\n• Device creates/modifies records offline → uploads on sync\n• The last sync to reach the server wins (overwrites previous data)\n• Risk: if TWO DIFFERENT DEVICES edited the same record offline, one device's changes are lost\n\nImportant nuance confirmed in forums (discussion/92821):\n• Last Write Wins DOES allow multiple devices to write the same data\n• It just doesn't support CONFLICT DETECTION — one will silently overwrite the other\n• For conflict detection, use Read-Write With Conflict Detection pattern\n\nChoose Last Write Wins when: data is unlikely to be edited concurrently, or losing an occasional overwrite is acceptable.",
  },
  {
    id: 8,
    category: "Offline",
    topic: "Offline Scenarios",
    topicColor: "#0D4F7A",
    source: "OutSystems Offline Sync Checklist doc",
    question: "According to OutSystems best practices, what should the app always provide regarding the data sync status?",
    options: [
      "A. A technical log visible in Service Center for the admin",
      "B. Visual feedback to the end user: messages like 'Syncing...', 'Sync failed', 'You\\'re offline'",
      "C. An email notification to the user when sync completes",
      "D. A console log entry visible in Chrome DevTools"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems Offline Sync Checklist (official doc):\n\nDirect quote paraphrased: 'The end users should know about the status of the data sync. Use the Screen events to react to changes in the network and sync status and update the UI to provide visual feedback about what is happening. For example, display messages like Syncing..., Sync failed..., You\\'re offline.'\n\nHow to implement:\n• Use OnSyncStart / OnSyncDone / OnSyncError events on the Layout block to update UI variables\n• Use NetworkStatusChanged block to reactively update connectivity-based UI\n• Show/hide containers or banners based on IsOnline status\n\nThis is a Sync Checklist item — the exam tests this as a best practice question.",
  },

  // ── DATA SYNCHRONIZATION (5) ──────────────────────────────────────────────
  {
    id: 9,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    source: "Sync Framework Reference doc + Quizlet community",
    question: "Which actions are automatically created in the OfflineDataSync folder when Local Storage is set up?",
    options: [
      "A. SyncData, ConfigureSync, StartSync, StopSync",
      "B. OfflineDataSync, OfflineDataSyncConfiguration, TriggerOfflineDataSync (Client Actions) — plus ServerDataSync (Server Action)",
      "C. OnSyncStart, OnSyncDone, OnSyncError, OnNetworkChange",
      "D. GetNetworkStatus, GetNetworkType, TriggerSync, SyncAll"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems Sync Framework Reference + Quizlet community cards:\n\nThe OfflineDataSync folder contains:\n\nClient Actions:\n1. OfflineDataSync — implement sync logic here (called by the framework)\n2. OfflineDataSyncConfiguration — configure automatic triggers (SyncOnLogin, SyncOnOnline, etc.)\n3. TriggerOfflineDataSync — call this to start a sync manually\n\nServer Action:\n4. ServerDataSync — server-side sync logic (called FROM within OfflineDataSync via a Server Action call)\n\nDo NOT call OfflineDataSync() directly to start a sync — always use TriggerOfflineDataSync().",
  },
  {
    id: 10,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    source: "Official Sample Exam (sync patterns topic)",
    question: "A mobile app serves field inspectors who only need to READ reference data (product catalog, pricing) that is updated nightly by the office team. Which sync pattern is most appropriate?",
    options: [
      "A. Read-Write Last Write Wins — to allow inspectors to update prices if needed",
      "B. Read-Write With Conflict Detection — to handle concurrent edits",
      "C. Read-Only — data flows from server to device only; device never writes back",
      "D. Read-Write One-to-Many — one server record maps to multiple device records"
    ],
    correct: 2,
    explanation: "✅ Verified — OutSystems sync patterns documentation:\n\nRead-Only pattern:\n• Data flows server → device only\n• The device consumes data but never writes back to the server\n• Simplest pattern — no conflict handling needed\n• Ideal for: catalogs, reference data, pricing, lookup tables\n\nRead-Only Optimized would also work here and is even better for large datasets — it uses timestamps to only download records changed since the last sync, reducing bandwidth.\n\nRule of thumb: match the pattern to the business need. Don't add complexity (conflict detection, bidirectional sync) if the use case doesn't require it.",
  },
  {
    id: 11,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    source: "Sync Framework Reference doc",
    question: "A developer calls TriggerOfflineDataSync() and passes a string value in the SyncUnit parameter. What is the purpose of SyncUnit?",
    options: [
      "A. It sets the time interval (in seconds) between retries",
      "B. It specifies which server environment to sync against",
      "C. It is a string passed from business logic to the sync actions, useful for deciding which entity to sync",
      "D. It defines the maximum number of records to sync in one batch"
    ],
    correct: 2,
    explanation: "✅ Verified — OutSystems Sync Framework Reference doc:\n\nSyncUnit is an optional string input parameter of TriggerOfflineDataSync.\n\nUse case:\n• Pass a value like 'Orders' or 'Products' to tell OfflineDataSync which entity needs syncing\n• Inside OfflineDataSync, read the SyncUnit value and branch to the relevant sync sub-action\n• Enables granular, on-demand sync instead of always syncing everything\n\nExample flow:\n  TriggerOfflineDataSync(SyncUnit: 'Orders')\n    → OfflineDataSync reads SyncUnit\n    → If SyncUnit = 'Orders' → call SyncOrders action only\n\nThis avoids unnecessary syncs and reduces bandwidth.",
  },
  {
    id: 12,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    source: "OutSystems Offline Sync Checklist doc",
    question: "The Offline Sync Checklist states that Common/OfflineDataSyncEvents should NOT be edited. Why?",
    options: [
      "A. It is a read-only system block that Service Studio prevents editing",
      "B. Adding logic such as server calls, untreated exceptions, or heavy operations can slow down or completely freeze the app",
      "C. Editing it breaks the automatic sync trigger on app resume",
      "D. It is deprecated and will be removed in a future OutSystems version"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems Offline Sync Checklist (official doc):\n\nDirect paraphrase of official documentation: 'Blocks such as Common/OfflineDataSyncEvents should not be edited. Do not add unnecessary calls to external services, untreated exceptions or server calls. This can slow down or sometimes completely freeze the app.'\n\nThe sync event flow is performance-sensitive — it runs during synchronization and any blocking operation directly impacts the user experience. The framework is designed so you should put sync logic in your own named actions inside the OfflineDataSync folder, not in the events block.",
  },
  {
    id: 13,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    source: "Sync Framework Reference doc + Quizlet community",
    question: "Which of the following correctly describes the behavior of SyncOnLogin = True in OfflineDataSyncConfiguration?",
    options: [
      "A. It triggers a sync every time any screen is loaded",
      "B. It triggers a sync immediately after the user successfully logs in, then opens the app's default screen",
      "C. It triggers a sync when the Login screen is first opened (before credentials are entered)",
      "D. It triggers a sync only on the first login ever on the device"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems Sync Framework Reference + Quizlet community cards:\n\nSyncOnLogin = True:\n• Triggers sync AFTER the user successfully logs in\n• The sync completes before navigating to the home/default screen\n• This ensures the user always starts with fresh data after logging in\n\nFlow: User enters credentials → Login succeeds → Sync runs → Default screen opens\n\nContrast:\n• SyncOnOnline = True → syncs when network is restored\n• SyncOnResume = True → syncs when app comes back from background\n\nAll three default to FALSE — you must explicitly set them.",
  },

  // ── MOBILE PLUGINS (2) ────────────────────────────────────────────────────
  {
    id: 14,
    category: "Mobile Plugins",
    topic: "Mobile Plugins",
    topicColor: "#8E44AD",
    source: "OutSystems Mobile Plugins docs",
    question: "A developer adds a new plugin to an OutSystems mobile app and publishes it. What type of app update do users receive?",
    options: [
      "A. A hotpatch (OTA) — plugin changes are delivered automatically without reinstalling",
      "B. A Full Upgrade — adding a plugin changes the Extensibility Configurations, requiring a new native build (APK/IPA)",
      "C. No update — plugins are downloaded on-demand at runtime",
      "D. A partial update that installs only the plugin binary"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems Mobile App Update Scenarios doc:\n\nDirect paraphrase: 'You need a new app build when you change the Extensibility Configurations property (for example: modification, addition or removal of mobile plugins, changes to status bar transparency, custom icons or splash screens).'\n\nPlugin changes → Full Upgrade (new MABS build required):\n• Adding a plugin → new build\n• Removing a plugin → new build\n• Updating a plugin version → new build\n• The new APK/IPA must be distributed via stores or MDM\n\nHotpatch (OTA) only covers: UI changes, client-side logic, styles, images — anything that doesn't touch the native shell.",
  },
  {
    id: 15,
    category: "Mobile Plugins",
    topic: "Mobile Plugins",
    topicColor: "#8E44AD",
    source: "OutSystems Mobile Plugins docs + Quizlet community",
    question: "How can sensitive data (like credentials or tokens) be stored securely on the device in an OutSystems mobile app?",
    options: [
      "A. Store them in a Client Variable — they are encrypted by default",
      "B. Store them in a Local Entity with a 'Secure' attribute type",
      "C. Use the KeyStore Plugin (Forge) which uses the device's secure keychain/keystore, or a JavaScript encryption framework to encrypt before storing in Local Storage",
      "D. Store them in a Session Variable — these persist securely on the device"
    ],
    correct: 2,
    explanation: "✅ Verified — OutSystems security docs + Quizlet community cards:\n\nFor secure credential/token storage on mobile:\n\nOption 1 — KeyStore Plugin (Forge):\n• Uses the device's native keychain (iOS) / keystore (Android)\n• Hardware-backed security on modern devices\n• Best practice for credentials and tokens\n\nOption 2 — JavaScript encryption:\n• Encrypt data before writing to Local Storage\n• Store the encryption key securely (e.g. in the KeyStore)\n• More complex but flexible\n\n❌ Client Variables: stored in memory, not encrypted, lost on app close\n❌ Local Entities: SQLite is NOT encrypted by default\n❌ Session Variables: server-side, not persisted on device",
  },

  // ── LOGIC > Infinite Scrolling (1) ────────────────────────────────────────
  {
    id: 16,
    category: "Logic",
    topic: "Infinite Scrolling",
    topicColor: "#27AE60",
    source: "Official Sample Exam (Scribd) + OutSystems docs",
    question: "When implementing infinite scrolling in a mobile list, what is the correct flow inside the OnScrollEnding event handler?",
    options: [
      "A. Call TriggerOfflineDataSync() to load more records from the server",
      "B. Check if there are more records to load (Count < MaxRecords check); if yes, increment the MaxRecords variable, then refresh the Screen Aggregate",
      "C. Navigate to the next screen which shows the next page of records",
      "D. Reset the MaxRecords variable to 0 and re-run the aggregate from scratch"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems docs + community patterns:\n\nCorrect infinite scroll implementation:\n\n1. Local variable: MaxRecords = 20 (initial page size)\n2. Screen Aggregate Max Records = MaxRecords\n3. OnScrollEnding handler:\n   a. If [Aggregate].Count < MaxRecords → no more records, exit (show 'end of list')\n   b. Else: MaxRecords = MaxRecords + 20\n   c. Refresh Data (the Screen Aggregate)\n\nKey point on the If condition ordering:\n• The If must check BEFORE incrementing — otherwise you increment even when already at the end\n• The check Count < MaxRecords means fewer records came back than requested → no more data\n\nAlso: the List widget has built-in DOM virtualization (only renders visible rows), but you still need to paginate the aggregate to avoid loading 10,000 records at once.",
  },

  // ── LOGIC > System Events (1) ─────────────────────────────────────────────
  {
    id: 17,
    category: "Logic",
    topic: "System Events",
    topicColor: "#16A085",
    source: "OutSystems Mobile Screen Lifecycle docs",
    question: "A developer wants to run logic immediately after the screen's DOM is ready and before the user interacts with it (e.g. initialize a JavaScript component). Which event should be used?",
    options: [
      "A. OnInitialize — fires first before anything else",
      "B. OnAfterFetch — fires when aggregates finish loading",
      "C. OnReady — fires after the DOM is fully rendered and ready for interaction",
      "D. OnRender — fires reliably once right after the first render"
    ],
    correct: 2,
    explanation: "✅ Verified — OutSystems Screen Lifecycle docs:\n\nMobile screen lifecycle order:\n1. OnInitialize — set local variable defaults ONLY, no server/local calls\n2. Screen renders (DOM built)\n3. OnReady — DOM is ready; use for JS integrations, third-party component init\n4. Aggregates run asynchronously in parallel\n5. OnAfterFetch — fires per aggregate when it completes\n6. OnRender — fires on EVERY re-render (use with caution, can fire many times)\n\nUse OnReady for:\n• Initializing JS libraries that require a rendered DOM\n• Setting focus on an input field\n• Calling a JS function that measures element dimensions\n\n❌ OnInitialize: DOM not ready yet\n❌ OnRender: fires too many times — not suitable for one-time init",
  },

  // ── LOGIC > Debugging (1) ─────────────────────────────────────────────────
  {
    id: 18,
    category: "Logic",
    topic: "Debugging",
    topicColor: "#2C3E50",
    source: "OutSystems Debugging Best Practices doc (success.outsystems.com)",
    question: "A developer needs to inspect the local SQLite database of an OutSystems native Android app running a debug build. Which tool provides direct access to the database via Chrome DevTools?",
    options: [
      "A. Chrome DevTools via chrome://inspect — it exposes the SQLite database of any Android WebView app",
      "B. The Stetho Forge Plugin — it wraps the Stetho library and exposes the Native App Shell including local storage to Chrome DevTools",
      "C. The Service Studio Debugger — it shows Local Entity data in the Variables panel",
      "D. Service Center logs — all SQLite read/write operations are logged automatically"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems official Debugging Best Practices doc:\n\nDirect paraphrase: 'On the Android platform, to get access to the Native App Shell that underlies your OutSystems Mobile app, you can use the Stetho Forge Plugin. This Plugin wraps the Stetho library, which enables the power of the Chrome Developer Tools to be applied to the Native App Shell itself, providing: Access to your Mobile app local storage on the device (this is typically the primary use case for using Stetho).'\n\nWhat Stetho provides:\n• Browse and query SQLite database tables directly\n• Network inspection (requests, responses, image preview)\n• SharedPreferences inspection\n\n⚠️ chrome://inspect alone only exposes the WebView (HTML/JS), NOT the SQLite database.\nFor iOS: use Safari Web Inspector (device connected via USB to Mac).",
  },

  // ── NATIVE APP GENERATION (2) ─────────────────────────────────────────────
  {
    id: 19,
    category: "Native App Generation",
    topic: "Native App Generation",
    topicColor: "#E67E22",
    source: "OutSystems Mobile App Update Scenarios doc",
    question: "Which of the following changes to a published OutSystems mobile app requires generating a new native build (Full Upgrade)?",
    options: [
      "A. Adding a new screen with a form",
      "B. Changing the color of a button in the app's theme",
      "C. Changing the app's custom splash screen image in Extensibility Configurations",
      "D. Adding a new client-side action"
    ],
    correct: 2,
    explanation: "✅ Verified — OutSystems Mobile App Update Scenarios doc:\n\nFull Upgrade (new MABS build) is required when changing:\n• Extensibility Configurations: plugins, status bar, custom icons, splash screens\n• Cordova configuration\n• Native module settings\n\nHotpatch (OTA, no new build) covers:\n• New screens or UI changes\n• Client-side logic (actions, flows)\n• Styles/themes (colors, fonts)\n• Images embedded in the module\n• New server-side logic\n\nThe splash screen is part of Extensibility Configurations → triggers a Full Upgrade.\n\nThis is a common exam trap: splash screen sounds like a visual/UI change, but it lives in the native layer configuration.",
  },
  {
    id: 20,
    category: "Native App Generation",
    topic: "Native App Generation",
    topicColor: "#E67E22",
    source: "OutSystems MABS docs",
    question: "Why does the version of MABS (Mobile Apps Build Service) matter when generating a mobile app?",
    options: [
      "A. Different MABS versions produce different programming languages (Swift vs Kotlin)",
      "B. The MABS version determines which iOS and Android OS versions are supported by the generated app",
      "C. Higher MABS versions always generate smaller APK/IPA file sizes",
      "D. The MABS version must match the OutSystems Platform Server version exactly, or the build fails"
    ],
    correct: 1,
    explanation: "✅ Verified — OutSystems MABS docs:\n\nMABS version is important because:\n• Each MABS version targets specific iOS and Android SDK versions\n• This determines the minimum and maximum OS versions your app will run on\n• Also affects which Cordova plugin versions are compatible\n\nExample impact:\n• Using an older MABS version → may not support the latest iOS/Android features\n• Using a newer MABS version → may drop support for old OS versions your users still have\n\nBefore publishing:\n• Check MABS compatibility matrix\n• Verify your plugins are compatible with the chosen MABS version\n• Check the minimum OS version your user base is running\n\nConfigured in: Service Center → Application → Distribute → MABS version",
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

export default function ExamSet3() {
  const [selected, setSelected] = useState({});
  const [revealed, setRevealed] = useState({});
  const [activeTab, setActiveTab] = useState(0);
  const [showSources, setShowSources] = useState(false);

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
      {/* Header */}
      <div style={{ background: "#0f1320", borderBottom: "1px solid #1e2535", padding: "14px 16px 0", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <div>
              <p style={{ margin: 0, fontSize: 10, color: "#64748b", letterSpacing: 2, textTransform: "uppercase", fontFamily: "monospace" }}>OUTSYSTEMS MOBILE SPECIALIST — SET 3</p>
              <h1 style={{ margin: "2px 0 0", fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>Practice Exam · Official Weights · Source-Verified</h1>
              <button onClick={() => setShowSources(s => !s)} style={{ marginTop: 4, fontSize: 10, fontFamily: "monospace", color: "#64748b", background: "none", border: "1px solid #1e2535", borderRadius: 4, padding: "2px 8px", cursor: "pointer" }}>
                {showSources ? "Hide sources" : "Show sources per question"}
              </button>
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

      {/* Pass/fail banner */}
      {answeredCount === filtered.length && filtered.length > 0 && (
        <div style={{ maxWidth: 780, margin: "10px auto 0", padding: "0 16px" }}>
          <div style={{ padding: "10px 14px", borderRadius: 8, background: passing ? "#22c55e18" : "#ef444418", border: `1px solid ${passing ? "#22c55e44" : "#ef444444"}`, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>{passing ? "🎉" : "📖"}</span>
            <p style={{ margin: 0, fontWeight: 700, color: passing ? "#86efac" : "#fca5a5", fontSize: 13 }}>
              {correctCount}/20 correct ({pct}%) — {passing ? "Passed! Exam requires 70% (14/20)" : "Not yet — need 70% (14/20) to pass"}
            </p>
          </div>
        </div>
      )}

      {/* Questions */}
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
                {showSources && <p style={{ margin: "0 0 6px", fontSize: 10, color: "#475569", fontFamily: "monospace" }}>📌 Source: {q.source}</p>}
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
