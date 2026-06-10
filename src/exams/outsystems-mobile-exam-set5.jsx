import { useState } from "react";

// ── SVG Diagrams ─────────────────────────────────────────────────────────────

// Q1: Action flow diagram — OnScrollEnding infinite scroll
const InfiniteScrollDiagram = () => (
  <svg viewBox="0 0 520 280" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",maxWidth:520,display:"block",margin:"12px auto"}}>
    <defs>
      <marker id="arr1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#60a5fa"/>
      </marker>
    </defs>
    {/* Start */}
    <ellipse cx="80" cy="32" rx="60" ry="20" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="1.5"/>
    <text x="80" y="37" textAnchor="middle" fill="#93c5fd" fontSize="12" fontFamily="monospace">OnScrollEnding</text>
    {/* Arrow down */}
    <line x1="80" y1="52" x2="80" y2="78" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arr1)"/>
    {/* Diamond */}
    <polygon points="80,80 140,110 80,140 20,110" fill="#0f2942" stroke="#60a5fa" strokeWidth="1.5"/>
    <text x="80" y="107" textAnchor="middle" fill="#93c5fd" fontSize="11" fontFamily="monospace">Count &lt;</text>
    <text x="80" y="120" textAnchor="middle" fill="#93c5fd" fontSize="11" fontFamily="monospace">MaxRecords</text>
    {/* True branch — right */}
    <line x1="140" y1="110" x2="220" y2="110" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arr1)"/>
    <text x="175" y="103" textAnchor="middle" fill="#86efac" fontSize="11" fontFamily="monospace">True</text>
    <rect x="220" y="90" width="130" height="40" rx="6" fill="#0f2942" stroke="#22c55e" strokeWidth="1.5"/>
    <text x="285" y="108" textAnchor="middle" fill="#86efac" fontSize="11" fontFamily="monospace">End (no more</text>
    <text x="285" y="122" textAnchor="middle" fill="#86efac" fontSize="11" fontFamily="monospace">records)</text>
    {/* False branch — down */}
    <line x1="80" y1="140" x2="80" y2="168" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arr1)"/>
    <text x="95" y="158" fill="#fca5a5" fontSize="11" fontFamily="monospace">False</text>
    {/* Assign MaxRecords */}
    <rect x="20" y="168" width="120" height="36" rx="6" fill="#0f2942" stroke="#60a5fa" strokeWidth="1.5"/>
    <text x="80" y="184" textAnchor="middle" fill="#93c5fd" fontSize="11" fontFamily="monospace">MaxRecords :=</text>
    <text x="80" y="197" textAnchor="middle" fill="#93c5fd" fontSize="11" fontFamily="monospace">MaxRecords + 20</text>
    {/* Arrow down */}
    <line x1="80" y1="204" x2="80" y2="230" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arr1)"/>
    {/* RefreshData */}
    <rect x="20" y="230" width="120" height="36" rx="6" fill="#0f2942" stroke="#f59e0b" strokeWidth="1.5"/>
    <text x="80" y="248" textAnchor="middle" fill="#fcd34d" fontSize="11" fontFamily="monospace">RefreshData</text>
    <text x="80" y="261" textAnchor="middle" fill="#fcd34d" fontSize="11" fontFamily="monospace">(GetProducts)</text>
    {/* Label */}
    <text x="260" y="200" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="monospace">OnScrollEnding handler</text>
    <text x="260" y="215" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="monospace">— what is wrong here?</text>
  </svg>
);

// Q2: Local entity data model diagram
const LocalEntityDiagram = () => (
  <svg viewBox="0 0 480 220" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",maxWidth:480,display:"block",margin:"12px auto"}}>
    {/* LocalOrder entity */}
    <rect x="20" y="20" width="160" height="170" rx="6" fill="#0f2942" stroke="#2980B9" strokeWidth="1.5"/>
    <rect x="20" y="20" width="160" height="28" rx="6" fill="#1e3a5f"/>
    <text x="100" y="39" textAnchor="middle" fill="#60a5fa" fontSize="13" fontFamily="monospace" fontWeight="bold">LocalOrder</text>
    {/* Attributes */}
    {[
      {name:"Id",type:"Long Integer",pk:true},
      {name:"CustomerId",type:"Customer Identifier",fk:true},
      {name:"Description",type:"Text"},
      {name:"Photo",type:"Binary Data",warn:true},
      {name:"Amount",type:"Decimal"},
    ].map((a,i)=>(
      <g key={i}>
        <text x="32" y={68+i*26} fill={a.pk?"#fcd34d":a.fk?"#86efac":a.warn?"#ef4444":"#94a3b8"} fontSize="11" fontFamily="monospace">
          {a.pk?"🔑 ":a.fk?"🔗 ":a.warn?"⚠️ ":"   "}{a.name}
        </text>
        <text x="32" y={80+i*26} fill={a.warn?"#ef4444":"#475569"} fontSize="9" fontFamily="monospace">
          {a.type}
        </text>
      </g>
    ))}
    {/* LocalCustomer entity */}
    <rect x="300" y="20" width="160" height="120" rx="6" fill="#0f2942" stroke="#27AE60" strokeWidth="1.5"/>
    <rect x="300" y="20" width="160" height="28" rx="6" fill="#1a3d2b"/>
    <text x="380" y="39" textAnchor="middle" fill="#86efac" fontSize="13" fontFamily="monospace" fontWeight="bold">LocalCustomer</text>
    {[
      {name:"Id",type:"Long Integer",pk:true},
      {name:"Name",type:"Text"},
      {name:"Phone",type:"Text"},
    ].map((a,i)=>(
      <g key={i}>
        <text x="312" y={68+i*26} fill={a.pk?"#fcd34d":"#94a3b8"} fontSize="11" fontFamily="monospace">
          {a.pk?"🔑 ":"   "}{a.name}
        </text>
        <text x="312" y={80+i*26} fill="#475569" fontSize="9" fontFamily="monospace">{a.type}</text>
      </g>
    ))}
    {/* Relationship arrow */}
    <line x1="180" y1="90" x2="300" y2="70" stroke="#60a5fa" strokeWidth="1.2" strokeDasharray="4,3"/>
    <text x="240" y="150" textAnchor="middle" fill="#ef4444" fontSize="11" fontFamily="monospace">⚠️ Invalid attribute type</text>
    <text x="240" y="165" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="monospace">Which attribute causes a problem?</text>
  </svg>
);

// Q3: Sync flow diagram
const SyncFlowDiagram = () => (
  <svg viewBox="0 0 560 180" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",maxWidth:560,display:"block",margin:"12px auto"}}>
    <defs>
      <marker id="arr3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#60a5fa"/>
      </marker>
    </defs>
    {/* Boxes */}
    {[
      {x:10,  label:"TriggerOffline\nDataSync()",color:"#E74C3C",bg:"#2d0a0a"},
      {x:140, label:"OfflineData\nSync()",color:"#2980B9",bg:"#0a1f2d"},
      {x:270, label:"SyncOrders()\n[Client]",color:"#27AE60",bg:"#0a1f15"},
      {x:400, label:"ServerData\nSync()\n[Server]",color:"#E67E22",bg:"#2d1a0a"},
    ].map((b,i)=>(
      <g key={i}>
        <rect x={b.x} y="50" width="120" height="70" rx="6" fill={b.bg} stroke={b.color} strokeWidth="1.5"/>
        {b.label.split("\n").map((line,j)=>(
          <text key={j} x={b.x+60} y={85+j*14} textAnchor="middle" fill={b.color} fontSize="11" fontFamily="monospace">{line}</text>
        ))}
        {i<3 && <line x1={b.x+120} y1="85" x2={b.x+140} y2="85" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arr3)"/>}
      </g>
    ))}
    {/* Events on top */}
    <rect x="10" y="10" width="530" height="20" rx="4" fill="#0f1320" stroke="#1e2535" strokeWidth="1"/>
    <text x="40"  y="24" fill="#86efac" fontSize="10" fontFamily="monospace">→ OnSyncStart</text>
    <text x="260" y="24" fill="#fcd34d" fontSize="10" fontFamily="monospace">→ Sync logic runs</text>
    <text x="420" y="24" fill="#86efac" fontSize="10" fontFamily="monospace">→ OnSyncDone</text>
    <text x="200" y="160" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="monospace">Which action should NOT be called directly to start a sync?</text>
  </svg>
);

// Q4: OfflineDataSyncConfiguration settings diagram
const SyncConfigDiagram = () => (
  <svg viewBox="0 0 480 210" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",maxWidth:480,display:"block",margin:"12px auto"}}>
    <rect x="10" y="10" width="460" height="190" rx="8" fill="#0f1320" stroke="#E74C3C" strokeWidth="1.5"/>
    <text x="240" y="35" textAnchor="middle" fill="#ef4444" fontSize="13" fontFamily="monospace" fontWeight="bold">OfflineDataSyncConfiguration</text>
    {[
      {label:"SyncOnOnline",value:"False",changed:false},
      {label:"SyncOnLogin",value:"True",changed:true},
      {label:"SyncOnResume",value:"False",changed:false},
      {label:"RetryOnError",value:"True",changed:true},
      {label:"RetryIntervalInSeconds",value:"60",changed:true},
    ].map((r,i)=>(
      <g key={i}>
        <rect x="30" y={55+i*28} width="220" height="20" rx="3" fill="#1e2535"/>
        <text x="40" y={70+i*28} fill="#94a3b8" fontSize="11" fontFamily="monospace">{r.label}</text>
        <rect x="260" y={55+i*28} width="80" height="20" rx="3" fill={r.changed?"#1a2d1a":"#1e2535"} stroke={r.changed?"#22c55e":"#334155"} strokeWidth="1"/>
        <text x="300" y={70+i*28} textAnchor="middle" fill={r.changed?"#86efac":"#64748b"} fontSize="11" fontFamily="monospace">{r.value}</text>
        {r.changed && <text x="355" y={70+i*28} fill="#22c55e" fontSize="10" fontFamily="monospace">← changed</text>}
      </g>
    ))}
    <text x="240" y="200" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="monospace">What automatic sync behavior does this configuration produce?</text>
  </svg>
);

// Q5: Update type decision diagram
const UpdateTypeDiagram = () => (
  <svg viewBox="0 0 520 240" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",maxWidth:520,display:"block",margin:"12px auto"}}>
    <defs>
      <marker id="arr5" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L8,3 z" fill="#60a5fa"/>
      </marker>
    </defs>
    <text x="260" y="22" textAnchor="middle" fill="#94a3b8" fontSize="12" fontFamily="monospace">Developer publishes changes. What update type?</text>
    {/* Changes list */}
    {[
      {x:20, y:40, label:"Change A", desc:"New screen added", type:"hotpatch"},
      {x:20, y:95, label:"Change B", desc:"Camera plugin added", type:"full"},
      {x:20, y:150, label:"Change C", desc:"Button color changed", type:"hotpatch"},
      {x:280, y:40, label:"Change D", desc:"App icon updated", type:"full"},
      {x:280, y:95, label:"Change E", desc:"Client action modified", type:"hotpatch"},
      {x:280, y:150, label:"Change F", desc:"Splash screen changed", type:"full"},
    ].map((c,i)=>(
      <g key={i}>
        <rect x={c.x} y={c.y} width="220" height="42" rx="6" fill="#0f1320" stroke={c.type==="hotpatch"?"#22c55e":"#ef4444"} strokeWidth="1.5"/>
        <text x={c.x+10} y={c.y+16} fill={c.type==="hotpatch"?"#86efac":"#fca5a5"} fontSize="11" fontFamily="monospace" fontWeight="bold">{c.label}</text>
        <text x={c.x+10} y={c.y+30} fill="#94a3b8" fontSize="11" fontFamily="monospace">{c.desc}</text>
        <text x={c.x+200} y={c.y+22} textAnchor="end" fill={c.type==="hotpatch"?"#86efac":"#ef4444"} fontSize="9" fontFamily="monospace">?</text>
      </g>
    ))}
    <text x="40" y="210" fill="#22c55e" fontSize="11" fontFamily="monospace">🟢 = Hotpatch (OTA)</text>
    <text x="200" y="210" fill="#ef4444" fontSize="11" fontFamily="monospace">🔴 = Full Upgrade</text>
    <text x="260" y="230" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="monospace">Which row is classified INCORRECTLY above?</text>
  </svg>
);

const questions = [
  // ── OFFLINE > Modeling Local Storage Data ─────────────────────────────────
  {
    id: 1,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    question: "Look at the local entity data model below. Which attribute will cause a problem at runtime and how should it be fixed?",
    diagram: <LocalEntityDiagram />,
    options: [
      "A. CustomerId — Identifier types are not supported in Local Entities",
      "B. Amount — Decimal type is not supported in Local Storage",
      "C. Photo — Binary Data is not supported in Local Storage; convert to Base64 Text or store the file path instead",
      "D. Description — Text attributes must have a max length defined in Local Storage"
    ],
    correct: 2,
    explanation: "Binary Data is NOT a supported attribute type in Local Entities (SQLite / IndexedDB).\n\nThe Photo attribute must be handled differently:\n• Option 1: Convert image to Base64 Text before saving → store as Text attribute\n• Option 2: Save the image to the device filesystem and store only the URI/path as Text\n\nAll other attributes are fine:\n• Identifier types (like CustomerId) → ✅ supported\n• Decimal → ✅ supported\n• Text → ✅ supported (no mandatory max length in local entities)\n\nThis is a classic exam trap — the ⚠️ attribute is obvious once you know Binary Data is excluded.",
  },
  {
    id: 2,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    question: "Look at the OnScrollEnding action flow below. The developer reports the list sometimes shows a blank page at the end instead of stopping. What is the bug?",
    diagram: <InfiniteScrollDiagram />,
    options: [
      "A. There is no bug in this diagram — the blank page happens when True/False branches are swapped (stop on full page, increment on partial page)",
      "B. RefreshData should be called before incrementing MaxRecords",
      "C. The If condition is inverted — it should be Count > MaxRecords to stop, not Count < MaxRecords",
      "D. The If condition is correct but MaxRecords should be reset to 0 instead of incremented"
    ],
    correct: 0,
    explanation: "The diagram shows the CORRECT pattern:\n• If Count < MaxRecords → True → End (fewer records than requested = no more data)\n• If Count = MaxRecords → False → increment MaxRecords → RefreshData\n\nThe condition expression is correct. The 'blank page at the end' bug happens when developers wire the branches backwards:\n• Stopping when Count = MaxRecords (full page)\n• Incrementing when Count < MaxRecords (partial page)\n\nThat causes one extra fetch returning 0 or fewer rows, showing an empty list state.\n\nKey takeaway: verify both the condition AND which branch is True vs False in the flow diagram.",
  },
  {
    id: 3,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "Examine the sync action flow diagram below. Which action should NOT be called directly from business logic to start a synchronization?",
    diagram: <SyncFlowDiagram />,
    options: [
      "A. TriggerOfflineDataSync() — this blocks the UI",
      "B. SyncOrders() — individual entity syncs should not be called directly",
      "C. ServerDataSync() — it can only be called from the server",
      "D. OfflineDataSync() — calling it directly bypasses the sync queue and does not fire sync events"
    ],
    correct: 3,
    explanation: "Verified — OutSystems Sync Framework Reference:\n'Do not call OfflineDataSync to start the sync unless you want to block the flow execution and you do not need to trigger the sync events.'\n\nCalling OfflineDataSync() directly:\n• Blocks the action flow (synchronous)\n• Does NOT fire OnSyncStart, OnSyncDone, OnSyncError events\n• Bypasses the sync queue\n• The user sees no feedback while waiting\n\nAlways use TriggerOfflineDataSync() instead:\n• Runs asynchronously in the background\n• Fires all sync lifecycle events\n• Manages the queue correctly\n• Non-blocking for the UI",
  },
  {
    id: 4,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "The OfflineDataSyncConfiguration shown below has been modified from defaults. What automatic sync behavior will this produce?",
    diagram: <SyncConfigDiagram />,
    options: [
      "A. Sync runs when the app goes online, on login, and on resume; retries every 30 seconds on error",
      "B. Sync runs only on login; if it fails, it retries automatically every 60 seconds",
      "C. Sync runs on login and when online; retries every 60 seconds — but NOT on resume",
      "D. No automatic sync — all values are False by default and none were changed"
    ],
    correct: 1,
    explanation: "Reading the diagram values:\n• SyncOnOnline = False → does NOT sync when connection is restored\n• SyncOnLogin = True → syncs after user logs in ✅\n• SyncOnResume = False → does NOT sync when app resumes\n• RetryOnError = True → retries automatically on failure ✅\n• RetryIntervalInSeconds = 60 → waits 60 seconds between retries ✅\n\nSo: sync triggers only on login. If it fails, it retries every 60 seconds until it succeeds.\n\nOption A is wrong (SyncOnOnline is False, SyncOnResume is False).\nOption C is wrong (SyncOnOnline is False).\nOption D is wrong (SyncOnLogin and RetryOnError were changed to True).\n\nThis is exactly the kind of diagram-reading question in the official sample exam.",
  },
  {
    id: 5,
    category: "Native App Generation",
    topic: "Native App Generation",
    topicColor: "#E67E22",
    question: "The diagram below shows six changes made to a published mobile app. One of the changes is classified INCORRECTLY. Which one?",
    diagram: <UpdateTypeDiagram />,
    options: [
      "A. Change A (New screen added) classified as Hotpatch — this should be Full Upgrade",
      "B. Change D (App icon updated) classified as Full Upgrade — this should be Hotpatch",
      "C. None — all six changes are classified correctly",
      "D. Change E (Client action modified) classified as Hotpatch — this should be Full Upgrade"
    ],
    correct: 2,
    explanation: "All six changes in the diagram are classified CORRECTLY:\n\n✅ Hotpatch (OTA) — no new build needed:\n• Change A: New screen → UI/web resource only\n• Change C: Button color → style/theme change\n• Change E: Client action modified → client-side logic\n\n✅ Full Upgrade (new MABS build required):\n• Change B: Camera plugin added → Extensibility Configurations\n• Change D: App icon → Extensibility Configurations\n• Change F: Splash screen → Extensibility Configurations\n\nThe correct answer is D — all classifications are right. This tests whether you know the Full Upgrade triggers (Extensibility Configurations) vs Hotpatch (web resources only).\n\nTrap: app icon and splash screen look like visual/UI changes but they live in the native shell layer, not in web resources.",
  },
  // ── OFFLINE Scenarios ──────────────────────────────────────────────────────
  {
    id: 6,
    category: "Offline",
    topic: "Offline Scenarios",
    topicColor: "#0D4F7A",
    question: "A mobile app shows a list of work orders fetched from a local entity. The user is offline and opens the app. Which statement is TRUE?",
    options: [
      "A. The list displays correctly — aggregates on local entities run on the device and do not require network access",
      "B. The screen shows an error because the aggregate cannot run without a server connection",
      "C. The screen loads but the list is empty because local entities are cleared when offline",
      "D. The app redirects to a login screen because authentication requires connectivity"
    ],
    correct: 0,
    explanation: "Local Entities are stored on the device (SQLite). Aggregates reading from them run entirely on the device — no network required.\n\nWhen offline:\n• ✅ Screen renders normally\n• ✅ Local entity aggregates run and return data\n• ✅ Client-side logic executes\n• ❌ Server Actions fail\n• ❌ REST/SOAP calls fail\n\nLocal data persists between app sessions and is available regardless of network state. This is the entire point of Local Storage — to enable a functional offline experience.\n\nThe only way the list would be empty is if it was never synced from the server in the first place.",
  },
  {
    id: 7,
    category: "Offline",
    topic: "Offline Scenarios",
    topicColor: "#0D4F7A",
    question: "A user creates 5 records offline in a Read-Write Last Write Wins app. A colleague on a different device creates 3 records for the same entities while also offline. Both sync when connectivity is restored. What is the outcome?",
    options: [
      "A. Both sets of records are merged — all 8 records exist on the server",
      "B. A conflict error is thrown and neither device's records are saved until resolved",
      "C. The last device to sync overwrites the first device's records — only 3 records survive",
      "D. Each device syncs independently — all 8 records are saved, but the last-synced version wins for any records both devices edited"
    ],
    correct: 3,
    explanation: "Read-Write Last Write Wins behavior — clarified by the OutSystems community forum:\n\nFor NEW records (different IDs on each device):\n• Both devices created records with different local IDs\n• After sync, all 8 records exist on the server — new records from each device are all saved ✅\n\nFor EDITED records (same server ID modified by both):\n• The last device to sync wins — the first device's changes are silently overwritten\n• No error, no warning — data is lost without the user knowing\n\nThis is the key nuance: Last Write Wins does NOT cause total data loss for new records — only for records both devices modified. This was explicitly clarified in OutSystems forum discussion/92821.",
  },
  // ── DATA SYNCHRONIZATION ──────────────────────────────────────────────────
  {
    id: 8,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "A developer calls TriggerOfflineDataSync() inside the OnSyncDone event handler to chain a second sync after the first completes. What problem does this cause?",
    options: [
      "A. No problem — this is the recommended way to chain sequential syncs",
      "B. A synchronization loop: OnSyncDone triggers a new sync, which fires OnSyncDone again, repeating indefinitely",
      "C. The second sync is ignored — TriggerOfflineDataSync() cannot be called from sync events",
      "D. The app crashes because OnSyncDone only runs once per session"
    ],
    correct: 1,
    explanation: "Verified — OutSystems Offline Sync Checklist (official doc):\n'Have you called a TriggerOfflineDataSync inside a OnSyncComplete action? If you are using OnSyncComplete to trigger multiple syncs, don't call TriggerOfflineDataSync inside the OnSyncComplete, since this creates a synchronization loop.'\n\nThe loop:\n1. Sync completes → OnSyncDone fires\n2. OnSyncDone calls TriggerOfflineDataSync()\n3. New sync runs → OnSyncDone fires again\n4. Repeat indefinitely → app becomes unresponsive\n\nCorrect way to chain syncs sequentially:\n• Call your sync sub-actions sequentially inside OfflineDataSync itself\n• They get queued and processed in order without creating a loop",
  },
  {
    id: 9,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "A sync is designed to send local records to the server. The server processes them and returns updated data. In which folder should the server-side processing logic live?",
    options: [
      "A. Logic > Server Actions > OfflineDataSync folder",
      "B. Logic > Client Actions > OfflineDataSync folder",
      "C. Logic > Integrations > REST",
      "D. Data > Local Storage > OfflineDataSync"
    ],
    correct: 0,
    explanation: "Verified — OutSystems Sync Framework Reference:\n'The OfflineDataSync folder in Server Actions should contain all actions that run on the server to update server entities and exchange data with the corresponding actions in the client side of the logic.'\n\nSync logic lives in TWO places:\n• Client Actions > OfflineDataSync folder: client-side sync logic (reads local entities, calls server)\n• Server Actions > OfflineDataSync folder: server-side logic (updates server DB, returns data)\n\nThe client action (OfflineDataSync) calls the server action (ServerDataSync) during synchronization. Both folders are automatically created by OutSystems when you add local entities.",
  },
  {
    id: 10,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "An app uses the Read-Only Optimized sync pattern. What attribute is typically added to the server entity to support this pattern?",
    options: [
      "A. A Boolean 'IsSynced' attribute set to True after each sync",
      "B. A Text 'SyncStatus' attribute with values 'Pending', 'Synced', 'Error'",
      "C. A DateTime or Integer 'UpdatedOn' / 'Version' timestamp attribute used to filter only changed records since the last sync",
      "D. No extra attribute is needed — OutSystems handles delta detection automatically"
    ],
    correct: 2,
    explanation: "Read-Only Optimized pattern requires a mechanism to identify which records changed since the last sync.\n\nThe standard approach:\n• Add a DateTime attribute (e.g. UpdatedOn) or Integer version counter to the server entity\n• The server sets this automatically on every Create/Update\n• During sync, the device sends the timestamp of its last successful sync\n• The server query filters: WHERE UpdatedOn > LastSyncTimestamp\n• Only changed records are returned — drastically reducing data transfer\n\nThe device stores the last sync timestamp locally (in a Client Variable or Local Entity) and sends it with each sync request.\n\nOutSystems does NOT handle delta detection automatically — the developer must implement this pattern explicitly.",
  },
  // ── MOBILE PLUGINS ────────────────────────────────────────────────────────
  {
    id: 11,
    category: "Mobile Plugins",
    topic: "Mobile Plugins",
    topicColor: "#8E44AD",
    question: "A developer builds an OutSystems PWA. Users report that the barcode scanning feature doesn't work on their devices. What is the most likely cause?",
    options: [
      "A. The Barcode Plugin is not installed on the user's device",
      "B. The Barcode Scanner Cordova Plugin is not available in PWA — Cordova plugins only work in native mobile apps",
      "C. The user needs to grant location permissions before barcode scanning works",
      "D. The plugin requires a Full Upgrade before it works in PWA"
    ],
    correct: 1,
    explanation: "Cordova plugins — including the Barcode Scanner Plugin — are ONLY available in native mobile apps (APK/IPA).\n\nIn a PWA:\n• The Cordova wrapper does not exist — plugins cannot access device APIs\n• IsAvailable() returns False for all Cordova plugins\n• The feature simply won't work\n\nSolutions for PWA barcode scanning:\n• Use a browser-based barcode library (e.g. ZXing.js, QuaggaJS) via a JavaScript action\n• These use the browser's Camera API (navigator.mediaDevices) which is available in PWA\n• Limited compared to native, but functional on modern mobile browsers\n\nAlways check plugin availability and have a fallback for PWA users.",
  },
  {
    id: 12,
    category: "Mobile Plugins",
    topic: "Mobile Plugins",
    topicColor: "#8E44AD",
    question: "A developer wants to use biometric authentication (fingerprint/Face ID) in an OutSystems mobile app. Which is the correct approach?",
    options: [
      "A. Use the built-in OutSystems Login action — it supports biometrics by default",
      "B. Use the KeyStore Plugin — it handles both secure storage and biometric auth in one step",
      "C. Biometric authentication is only available in PWA, not in native mobile apps",
      "D. Use the Biometrics Plugin from the Forge — first call IsAvailable(), then request biometric authentication and handle both success and failure outcomes"
    ],
    correct: 3,
    explanation: "Biometric authentication in OutSystems:\n• Use the Biometrics Plugin (or TouchID/FaceID plugin) from the Forge\n• Available for native mobile apps only (not PWA)\n\nCorrect implementation pattern:\n1. Call IsAvailable() → check if biometrics are supported and enrolled\n2. If True → call the authentication action\n3. Handle Success = True → grant access\n4. Handle Success = False → show error or fallback (PIN, password)\n\nThe built-in Login action uses username/password — it has no biometric support.\nThe KeyStore Plugin handles secure storage only — not authentication UI.\n\nBiometrics are particularly useful for:\n• Offline authentication when server is unavailable\n• Quick re-authentication after app resume\n• Adding a second factor to standard login",
  },
  // ── LOGIC ─────────────────────────────────────────────────────────────────
  {
    id: 13,
    category: "Logic",
    topic: "Infinite Scrolling",
    topicColor: "#27AE60",
    question: "A list shows items from a local entity. MaxRecords starts at 20. After the user scrolls to the end 3 times, MaxRecords is 80 and the aggregate returns 73 records. What should happen next?",
    options: [
      "A. Stop loading — 73 < 80 means fewer records came back than requested, so the end of the list has been reached",
      "B. Increment MaxRecords to 100 and refresh — there might be more records",
      "C. Reset MaxRecords to 20 and start over from the beginning",
      "D. Call TriggerOfflineDataSync() to fetch more records from the server"
    ],
    correct: 0,
    explanation: "Infinite scroll end detection:\n\nRule: if Count < MaxRecords → end of list reached → STOP.\n\nIn this case:\n• MaxRecords = 80\n• Aggregate returned 73 records\n• 73 < 80 → the database has no more records to return\n\nStopping here is correct. Incrementing MaxRecords to 100 would just run the aggregate again and still return 73 records — wasting a query.\n\nOptional UX improvements when stopping:\n• Disable or hide the scroll loading indicator\n• Show a 'No more items' message at the bottom of the list\n• The List widget's HasScrolledToBottom property can also be used to control UI state",
  },
  {
    id: 14,
    category: "Logic",
    topic: "System Events",
    topicColor: "#16A085",
    question: "A mobile app needs to run a sync automatically whenever the user returns to the app after it was in the background. Which configuration achieves this?",
    options: [
      "A. Set SyncOnOnline = True in OfflineDataSyncConfiguration",
      "B. Call TriggerOfflineDataSync() in the OnInitialize event of the home screen",
      "C. Set SyncOnResume = True in OfflineDataSyncConfiguration",
      "D. Add a Timer that runs every 60 seconds to check if the app is in the foreground"
    ],
    correct: 2,
    explanation: "SyncOnResume = True in OfflineDataSyncConfiguration triggers a sync automatically whenever the app comes back to the foreground from background.\n\nThis is the correct tool for 'sync on app resume' — it's a built-in trigger in the sync framework.\n\nWhy the others are wrong:\n• SyncOnOnline = True: triggers when network is restored, not when app resumes — different event\n• OnInitialize on home screen: only fires when the screen is first created, not on every resume\n• Timer: mobile timers have limitations in background; this is a fragile approach\n\nCommon scenario for SyncOnResume:\n• Field worker opens app after 2 hours offline\n• App resumes from background → sync fires automatically\n• User sees fresh data within seconds",
  },
  {
    id: 15,
    category: "Logic",
    topic: "Debugging",
    topicColor: "#2C3E50",
    question: "A developer previews a mobile app in Chrome (desktop browser target in Service Studio). They want to inspect the contents of a local entity table. Where can they find it?",
    options: [
      "A. Service Studio Debugger tab → Variables panel → Local Storage section",
      "B. Service Center → Monitoring → Local Storage",
      "C. Chrome DevTools → Network tab → filter by 'sqlite'",
      "D. Chrome DevTools → Application tab → WebSQL → <ModuleName> → tables with OSUSR_ prefix"
    ],
    correct: 3,
    explanation: "Verified — OutSystems Advanced Mobile App Troubleshooting Using Chrome doc:\n'While previewing your mobile app in the (desktop) Chrome browser, open Chrome Developer Tools → Application tab → WebSQL/<YourModuleName>. Expand to show local entities. Select one to view its data. Tables for local entities have an OSUSR_ prefix, OutSystems tables have OSSYS_ prefix.'\n\nThis only works in the Chrome browser preview (desktop target) — NOT on a real device.\n\nFor a real Android device:\n• Use the Stetho Plugin → exposes SQLite to Chrome DevTools via USB\n\nFor iOS:\n• Safari Web Inspector does not expose SQLite directly — use Stetho equivalent or logging\n\nThe Service Studio debugger does NOT show raw SQLite table contents.",
  },
  // ── NATIVE APP GENERATION ─────────────────────────────────────────────────
  {
    id: 16,
    category: "Native App Generation",
    topic: "Native App Generation",
    topicColor: "#E67E22",
    question: "A company distributes their OutSystems mobile app via an Enterprise MDM (Mobile Device Management) system instead of public app stores. Which MABS build type should they generate?",
    options: [
      "A. Debug build — MDM systems require debug builds for sideloading",
      "B. Release build with the appropriate certificate — release builds are required for any non-store distribution including MDM/enterprise",
      "C. A PWA — MDM systems cannot distribute native APK/IPA files",
      "D. No build needed — OutSystems hotpatch delivers the app directly to MDM-enrolled devices"
    ],
    correct: 1,
    explanation: "MDM (Mobile Device Management) distribution:\n• Enterprises can distribute native mobile apps through MDM without going through public app stores\n• Still requires a proper Release build generated by MABS\n• Android: signed APK/AAB with production Keystore\n• iOS: signed IPA with Enterprise Distribution Certificate (or Ad Hoc for limited devices)\n\nDebug builds:\n• For development and testing only\n• Cannot be distributed through MDM or stores\n• Have lower security and expose debugging interfaces\n\nHotpatch does NOT deliver the initial app — it only updates an already-installed app. The initial install always requires an APK/IPA.",
  },
  {
    id: 17,
    category: "Native App Generation",
    topic: "Native App Generation",
    topicColor: "#E67E22",
    question: "After publishing a new version of a mobile app with only client-side changes, a user opens the app and continues using it without interruption. A few minutes later, they navigate to another screen and see the new UI. What OutSystems mechanism caused this?",
    options: [
      "A. The user manually updated the app from the app store",
      "B. The app re-downloaded itself from the server in the foreground",
      "C. The OutSystems server pushed a forced restart to the device",
      "D. The Seamless Upgrade (hotpatch) — new resources were cached in the background and applied on the next navigation event"
    ],
    correct: 3,
    explanation: "Verified — OutSystems Mobile App Update Scenarios doc:\n'After detecting that a new version is available, the app starts caching all the new resources in the background. Once the app caches the resources, the next navigation event triggers the update.'\n\nSeamless Upgrade flow:\n1. App detects new version on server (checked during normal operation)\n2. New JS/HTML/CSS resources downloaded silently in background\n3. User continues using the old version — no interruption\n4. User navigates to another screen → new version activates\n5. User sees new UI with zero friction\n\nThis is one of OutSystems' most powerful mobile features — zero-downtime client-side updates that don't require user action or app store approval.",
  },
  // ── OFFLINE > Modeling ────────────────────────────────────────────────────
  {
    id: 18,
    category: "Offline",
    topic: "Modeling Local Storage Data",
    topicColor: "#2980B9",
    question: "A developer wants to encrypt ALL data stored in the local entity SQLite database, not just specific fields. What is the correct approach in OutSystems?",
    options: [
      "A. Use the Ciphered Local Storage Plugin from the Forge — it enables 256-bit AES encryption of the entire local database",
      "B. Set the 'Encrypted' property to True on each Local Entity in Service Studio",
      "C. Local Storage is always encrypted by the OS on modern devices — no extra steps needed",
      "D. Use the KeyStore Plugin — it encrypts all local entities automatically when installed"
    ],
    correct: 0,
    explanation: "Verified — OutSystems security documentation + OWASP OutSystems article:\n'The platform does not encrypt any local data by default. The Ciphered Local Storage Plugin is capable of encrypting an entire database with 256-bit AES encryption.'\n\nOptions for local data security:\n• Ciphered Local Storage Plugin (Forge): encrypts the entire SQLite DB — best for apps with lots of sensitive data\n• KeyStore Plugin (Forge): stores small secrets securely (credentials, tokens) — not for bulk data\n• JS encryption: encrypt individual fields before writing — flexible but complex\n\nImportant: encrypting the entire database has a performance overhead on read/write operations — evaluate whether field-level encryption is sufficient.\n\nThe OS does NOT automatically encrypt SQLite databases at the app level — this is the developer's responsibility.",
  },
  {
    id: 19,
    category: "Offline",
    topic: "Fetching Data From Local Storage",
    topicColor: "#1A6FA8",
    question: "A developer has two Screen Aggregates (GetOrders and GetCustomers) both set to 'At start'. GetCustomers depends on a filter value from GetOrders. How should this dependency be handled?",
    options: [
      "A. No action needed — OutSystems automatically detects dependencies and sequences aggregates",
      "B. Set GetCustomers to 'Only on demand' and call RefreshData(GetCustomers) inside GetOrders' OnAfterFetch event handler",
      "C. Merge both into one aggregate using a join",
      "D. Call GetCustomers inside OnInitialize to ensure it runs after GetOrders"
    ],
    correct: 1,
    explanation: "Screen Aggregates set to 'At start' run IN PARALLEL — there is no guaranteed order.\n\nWhen Aggregate B depends on data from Aggregate A:\n1. Set Aggregate B's Fetch property to 'Only on demand'\n2. Inside Aggregate A's OnAfterFetch handler: call RefreshData(AggregateB)\n3. This guarantees A completes before B starts\n4. B's OnAfterFetch fires when B completes\n\nWhy not OnInitialize:\n• Aggregates called during OnInitialize block the screen render\n• This defeats the async model and causes slow loading\n\nWhy not a join:\n• Sometimes the filter value from A is computed/transformed, not just a raw ID\n• Joins work when both sets of data are always needed together, not for conditional fetching",
  },
  {
    id: 20,
    category: "Data Synchronization",
    topic: "Data Synchronization",
    topicColor: "#E74C3C",
    question: "An OutSystems mobile app must work for warehouse workers who scan 200+ items per shift offline. Each scan creates a new local record. At shift end, all records sync to the server. Which sync pattern and concern is most critical?",
    options: [
      "A. Read-Only — warehouse data is read-only",
      "B. Read-Write Last Write Wins — with the concern that large batches may time out on the server",
      "C. Read-Write One-to-Many — one shift maps to many scanned items, with the concern of ensuring sync granularity to handle network interruptions mid-sync",
      "D. Read-Write With Conflict Detection — the primary concern is two workers scanning the same item"
    ],
    correct: 2,
    explanation: "Read-Write One-to-Many is ideal here:\n• One shift (server record) → many scanned items (device records)\n• Items are created on the device and uploaded on sync\n\nCritical concern for large batch syncs — confirmed by OutSystems best practices:\n• 'Avoid long synchronization in a single transaction'\n• 'Sync in chunks, incremental by entity'\n• 'Ensure sync granularity: prepare for constant retries without repeating work due to network loss'\n\nImplementation best practice:\n• Sync in batches (e.g. 50 records at a time) not all 200+ at once\n• Mark records as synced as you go so retries don't re-upload already synced items\n• Use a 'SyncStatus' or timestamp on each local record to track sync state\n\nLast Write Wins would also work but doesn't address the batch/chunking concern which is the critical issue here.",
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

export default function ExamSet5() {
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
              <p style={{ margin: 0, fontSize: 10, color: "#64748b", letterSpacing: 2, textTransform: "uppercase", fontFamily: "monospace" }}>OUTSYSTEMS MOBILE SPECIALIST — SET 5</p>
              <h1 style={{ margin: "2px 0 0", fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>Practice Exam · Diagrams + Scenarios · Official Weights</h1>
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
              {correctCount}/20 correct ({pct}%) — {passing ? "Passed! Exam requires 70% (14/20)" : "Not yet — need 70% (14/20). Review explanations."}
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
              <div style={{ padding: "12px 16px 4px", borderBottom: q.diagram ? "none" : "1px solid #1e2535" }}>
                <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 10, fontFamily: "monospace", padding: "2px 6px", background: `${cc}22`, color: cc, borderRadius: 4, border: `1px solid ${cc}44` }}>{q.category}</span>
                  <span style={{ fontSize: 10, fontFamily: "monospace", padding: "2px 6px", background: "#1e2535", color: "#64748b", borderRadius: 4 }}>{q.topic}</span>
                  {q.diagram && <span style={{ fontSize: 10, fontFamily: "monospace", padding: "2px 6px", background: "#1a1a2e", color: "#a78bfa", borderRadius: 4, border: "1px solid #a78bfa44" }}>📊 Diagram</span>}
                  <span style={{ fontSize: 10, color: "#334155", fontFamily: "monospace", marginLeft: "auto" }}>Q{q.id}/20</span>
                </div>
                <p style={{ margin: "0 0 4px", fontSize: 14, lineHeight: 1.55, color: "#e2e8f0", fontWeight: 500 }}>{q.question}</p>
              </div>

              {q.diagram && (
                <div style={{ padding: "0 12px 4px", borderBottom: "1px solid #1e2535", background: "#080b12" }}>
                  {q.diagram}
                </div>
              )}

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
