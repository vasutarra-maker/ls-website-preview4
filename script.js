{
      const $ = s => document.querySelector(s);
      const svgI = {
        clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M12 10v6M9 13h6"/>', scan: '<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M8 12h8M8 9h8M8 15h5"/>', tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18M8 14h3v3H8z"/>', pin: '<path d="M12 21s-7-6.3-7-12a7 7 0 0114 0c0 5.7-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18"/>', puzzle: '<path d="M10 3h4v3a2 2 0 104 0V5h1a2 2 0 012 2v3h-2a2 2 0 100 4h2v4a2 2 0 01-2 2h-4v-2a2 2 0 10-4 0v2H7a2 2 0 01-2-2v-4h1a2 2 0 100-4H5V7a2 2 0 012-2h3z"/>', arrow: '<path d="M7 17L17 7M8 7h9v9"/>',
        flow: '<path d="M4 6h6v4H4zM14 14h6v4h-6zM7 10v4h10"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
        shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
        plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 01-12 0zM12 18v4"/>', spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
        truck: '<path d="M2 6h11v10H2zM13 9h5l3 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>'
      };
      const svgIc = k => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svgI[k] || svgI.spark}</svg>`;
      const AR = '<svg class="ar-i" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
      const ic = k => `<div class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${svgI[k] || svgI.spark}</svg></div>`;
      const cards = (l, icons) => `<div class="grid">${l.map((c, i) => `<div class="card">${icons ? ic(icons[i % icons.length]) : ''}<h3>${c[0]}</h3><p class="mute">${c[1]}</p></div>`).join('')}</div>`;
      const steps = l => `<div class="steps">${l.map(c => `<div class="card"><h3>${c[0]}</h3><p class="mute">${c[1]}</p></div>`).join('')}</div>`;
      const sec = (t, intro, body, cls = '') => `<section class="band ${cls}"><div class="wrap"><div class="hd2"><h2>${t}</h2>${intro ? `<p class="lead mute">${intro}</p>` : ''}</div>${body}</div></section>`;
      const log = (title, meta, rows, sum) => `<div class="log"><h3>${title}<span>${meta}</span></h3><ol>${rows.map(r => `<li><time>${r[0]}</time><span>${r[1]}</span><span class="st ${r[2]}">${{ ok: 'Done', hold: 'Approval', run: 'Running' }[r[2]]}</span></li>`).join('')}</ol>${sum ? `<div class="sum">${sum}</div>` : ''}</div>`;
      const hero = (o) => `<section class="band ph"><div class="wrap${o.pic ? '' : ' single'}"><div>${o.crumb ? `<a class="crumb" href="#${o.crumb[1]}">${o.crumb[0]}</a>` : ''}<h1>${o.t}</h1><p class="lead">${o.s}</p>${o.b ? `<ul>${o.b.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<div class="row"><a class="btn p ar" href="#book-a-demo">Get In Touch${AR}</a>${o.sec ? `<a class="btn s ar" href="#${o.sec[1]}">${o.sec[0]}${AR}</a>` : ''}</div></div>${o.pic ? `<div>${o.pic}</div>` : ''}</div></section>`;
      const cta = (t = 'Watch it run on your freight', s = 'Bring us one costly, repetitive process. We will show you the agents working through it live on your data.') => `<section class="band cta"><div class="wrap"><h2>${t}</h2><p class="lead">${s}</p><div class="row"><a class="btn p ar" href="#book-a-demo">Get In Touch${AR}</a><a class="btn s ar" href="#company">Talk to our team${AR}</a></div></div></section>`;

      /* ---------- data ---------- */
      const AG = [
        {
          id: 'order-creator', n: 'Mail2Order Agent', g: 'Orders and documents', ic: 'clip', d: 'Turns rate confirmations, emails and quotes into TMS ready loads.',
          t: 'Builds a dispatchable load from a rate confirmation, an email or a quote, then writes it straight to your TMS.',
          b: ['Rate confirmations in any layout', 'Emails, quotes and spreadsheets', 'Validated before it reaches your TMS'],
          ins: [['Rate confirmation PDF', 'Lands in the dispatch inbox'], ['Email thread', 'Quote and stops in the body'], ['Customer spreadsheet', 'Includes an extra stop']],
          out: [['Load', 'L-48291'], ['Lane', 'Kansas City to Dallas'], ['Weight', '42,000 lbs'], ['Linehaul', '$2,200'], ['Fields retyped', '0']],
          caps: [['Rate confirmations', 'DocFlow Agent extracts the page and Mail2Order Agent shapes it into a load with stops, rates and references.'], ['Emails', 'Picks up quotes and stop changes from threads, including reply all edits.'], ['Quotes and spreadsheets', 'Handles broker sheets, multi stop addenda and portal downloads.'], ['Validation first', 'Required TMS fields are checked before write back. Anything incomplete is held for review.']],
          io: [['Rate confirmations', ['PDFs and forwarded attachments', 'Scans and phone photos']], ['Emails', ['Quotes in the body', 'Broker threads and changes']], ['Quotes and more', ['Customer quotes', 'Multi stop addenda', 'Portal downloads']]],
          oc: [['The inbox stops being a typing queue', 'After hours paperwork is processed too.'], ['Complete from the first save', 'Stops and rates are right when the load is created.'], ['Nothing gets retyped', 'The source document is attached to the load.']]
        },
        {
          id: 'document-reader', n: 'DocFlow Agent', g: 'Orders and documents', ic: 'scan', d: 'Reads BOLs, PODs and freight paperwork with field level accuracy.',
          t: 'Reads every freight document that arrives, extracts the fields that matter and files them against the right load.',
          b: ['BOLs, PODs and lumper receipts', 'Handwriting, stamps and photos', 'Matched to the load automatically'],
          ins: [['Signed POD photo', 'Texted by the driver'], ['Bill of lading', 'Scanned at the dock'], ['Delivery receipt', 'Emailed by the carrier']],
          out: [['Document', 'POD for L-48291'], ['Signed', 'Yes, 18:12'], ['Pieces', '22 of 22'], ['Exceptions', 'None'], ['Billing packet', 'Ready']],
          caps: [['Any document type', 'BOLs, PODs, rate cons, delivery receipts, accessorial receipts and customs forms.'], ['Messy inputs welcome', 'Skewed scans, phone photos, handwriting and stamps.'], ['Load matching', 'Uses references, lanes and dates to attach each page to the right shipment.'], ['Exception flags', 'Shortages, damages and missing signatures are raised before billing.']],
          io: [['Proof documents', ['PODs and BOLs', 'Delivery receipts']], ['Accessorial backup', ['Lumper and detention receipts', 'Scale tickets']], ['Compliance', ['Insurance certificates', 'Customs paperwork']]],
          oc: [['Billing starts the same day', 'Packets assemble as documents arrive.'], ['Fewer disputes', 'Exceptions are caught before the invoice goes out.'], ['A searchable record', 'Every page is linked to its load.']]
        },
        {
          id: 'rate-negotiator', n: 'Intelligent Pricing Engine', g: 'Pricing and capacity', ic: 'tag', d: 'Prices tenders and counters within your margin rules.',
          t: 'Prices incoming tenders, counters carriers within your margin rules and escalates anything outside them.',
          b: ['Quotes from your history and market signals', 'Counters within policy', 'Escalates below floor margins'],
          ins: [['Spot tender', 'From a shipper portal'], ['Carrier counter', 'By email or voice'], ['Lane history', 'From your TMS']],
          out: [['Tender', 'Chicago to Atlanta'], ['Quoted', '$2,640'], ['Carrier cost', '$2,310'], ['Margin', '12.5%'], ['Status', 'Booked']],
          caps: [['Fast quotes', 'Prices using your lane history, contracts and market inputs.'], ['Policy bound counters', 'Never commits beyond the margin floor you set.'], ['Multi round negotiation', 'Handles back and forth by email, chat or voice.'], ['Human sign off', 'Below floor deals pause for a named approver.']],
          io: [['Inbound', ['Shipper tenders', 'Carrier counters']], ['Context', ['Lane history', 'Contract rates']], ['Outbound', ['Quotes and counters', 'Booked rate in TMS']]],
          oc: [['More tenders answered', 'Response time drops from hours to minutes.'], ['Margin protected', 'The same rules apply to every load.'], ['Reps focus on accounts', 'Routine pricing runs on its own.']]
        },
        {
          id: 'capacity-matcher', n: 'LoadFlow Agent', g: 'Pricing and capacity', ic: 'truck', d: 'Posts loads, ranks carriers and manages load board outreach.',
          t: 'Posts open loads across boards, ranks carriers on fit and compliance, and hands the best matches to outreach.',
          b: ['Posts and refreshes load boards', 'Ranks by lane fit and compliance', 'Feeds the Voice Agent'],
          ins: [['Open load', 'Needs coverage by 16:00'], ['Carrier network', 'Preferred and historic'], ['Load board responses', 'Inbound offers']],
          out: [['Load', 'L-50117'], ['Carriers ranked', '14'], ['Compliant', '11'], ['Top match', '92% fit'], ['Covered in', '38 min']],
          caps: [['Board posting', 'Publishes open loads, refreshes listings and collects responses.'], ['Smart ranking', 'Scores lane history, equipment, rating and price.'], ['Compliance checks', 'Insurance and authority are verified before outreach.'], ['Hand off', 'Passes the shortlist to voice and chat outreach.']],
          io: [['Inputs', ['Open loads', 'Carrier profiles']], ['Signals', ['Board responses', 'Past performance']], ['Outputs', ['Ranked shortlist', 'Booked carrier']]],
          oc: [['Faster coverage', 'Loads are covered before they go cold.'], ['Safer carriers', 'Compliance is checked every time.'], ['Hours saved daily', 'No more full-time load board refreshing.']]
        },
        {
          id: 'invoice-processing', n: 'InvoiceFlow Agent', g: 'Freight finance', ic: 'doc', d: 'Audits carrier invoices, flags extra charges and assembles AR billing packets.',
          t: 'Checks every carrier invoice against the rate con and POD, holds unauthorized accessorials for AP review and gets clean AR invoices out faster.',
          b: ['Catches detention and lumper discrepancies', 'Three-way match: rate con, POD, invoice', 'Syncs approved payables and receivables'],
          ins: [['Carrier invoice', 'Includes $150 detention charge'], ['Rate confirmation', 'Linehaul $2,200, no detention'], ['Signed POD', 'Matched from load L-48291']],
          out: [['Invoice', 'INV-88412 · L-48291'], ['Rate con amount', '$2,200'], ['Billed amount', '$2,350'], ['Variance', '+$150 detention'], ['Status', 'Held for AP review']],
          caps: [['AP invoice audit', 'Compares billed linehaul, fuel and accessorials against the signed rate con.'], ['Exception holds', 'Charges not approved on the rate con are paused for AP sign-off before payout.'], ['AR packet assembly', 'Pairs customer invoices with signed PODs and BOLs automatically.'], ['Accounting sync', 'Writes clean approvals and disputes straight to your TMS and ERP.']],
          io: [['Payables (AP)', ['Carrier invoices', 'Detention and lumper claims']], ['Backup', ['Rate confirmations', 'Signed BOLs and PODs']], ['Outputs', ['Approved payables', 'Customer AR packets']]],
          oc: [['Stop overbilling before payout', 'Unauthorized accessorials never slip through.'], ['Faster cash flow', 'Clean AR invoices go out the same day.'], ['Zero manual audit spreadsheets', 'AP reviews only real discrepancies.']]
        },
        {
          id: 'shipment-tracking', n: 'TrackFlow Agent', g: 'Execution and visibility', ic: 'pin', d: 'Tracks loads via telematics and check calls, predicts ETAs and flags delays early.',
          t: 'Combines ELD telematics, automated check calls and predictive ETAs from traffic, weather and hours of service so exceptions are caught before windows are missed.',
          b: ['Telematics first, automated check calls when needed', 'Live HOS-aware predictive ETAs', 'Proactive customer updates and exception routing'],
          ins: [['Telematics ping', 'From the ELD and GPS feed'], ['Driver hours & weather', 'Remaining drive time and route risk'], ['Customer request', 'Where is my load']],
          out: [['Load', 'L-48291'], ['Planned arrival', '17:30'], ['Predicted ETA', '18:40'], ['Risk', 'High · Delay flagged'], ['Updates', 'Customer & dispatch notified']],
          caps: [['Telematics first', 'Uses ELD and visibility feeds before calling anyone.'], ['Automated check calls', 'Voice and text outreach when tracking data is missing.'], ['Predictive ETAs', 'Combines live position, driver hours, traffic and weather to flag delay risk early.'], ['Exception routing', 'Late, stopped or off-route loads escalate to the right coordinator with context.']],
          io: [['Sources', ['ELD, GPS and visibility feeds', 'Driver hours of service']], ['Channels', ['Voice', 'SMS and email']], ['Outputs', ['Live status & predicted ETA', 'Customer & delay alerts']]],
          oc: [['Check call desk freed', 'Coordinators handle real exceptions only.'], ['Earlier warnings', 'Delays surface hours before a missed window.'], ['Happier customers', 'Proactive updates arrive before they ask.']]
        },
        {
          id: 'voice-assistant', n: 'Voice Agent', g: 'Channels', ic: 'phone', d: 'Answers and places calls that close the loop.',
          t: 'Answers and places phone calls with carriers, drivers and customers in natural conversation, and closes the loop.',
          b: ['Inbound and outbound calls', 'Guardrails and warm hand offs', 'Call data written back'],
          ins: [['Carrier call', 'About an open load'], ['Outbound check call', 'Driver status'], ['Customer call', 'Delivery question']],
          out: [['Call', 'Carrier booking'], ['Duration', '2 min 41 s'], ['Outcome', 'Booked at $2,200'], ['Escalated', 'No'], ['TMS', 'Updated']],
          caps: [['Natural conversation', 'Handles accents, interruptions and freight jargon.'], ['Outreach at scale', 'Calls many carriers in parallel.'], ['Guardrails', 'Escalates to a person when a call goes off script.'], ['Data flows back', 'Transcripts, outcomes and rates land in your systems.']],
          io: [['Inbound', ['Carrier offers', 'Customer questions']], ['Outbound', ['Coverage calls', 'Check calls']], ['Outputs', ['Transcripts', 'TMS updates']]],
          oc: [['Every call answered', 'Day, night and weekends.'], ['More carriers reached', 'Outreach is no longer limited by headcount.'], ['Full record', 'Every call is searchable.']]
        },
        {
          id: 'messaging-assistant', n: 'Chat Assistant', g: 'Channels', ic: 'chat', d: 'Handles chat, SMS and email conversations across carriers and customers.',
          t: 'Handles chat, SMS and email conversations with carriers, drivers and customers, with the same rules as your team.',
          b: ['SMS, chat and email', 'Understands freight context', 'Hands off with full history'],
          ins: [['Driver SMS', 'Arrived at shipper'], ['Customer chat', 'Change delivery date'], ['Carrier email', 'Rate question']],
          out: [['Conversations', '64 today'], ['Resolved', '58'], ['Handed off', '6'], ['Avg reply', '40 s'], ['TMS', 'Updated']],
          caps: [['Every channel', 'SMS, web chat, email and messaging apps.'], ['Context aware', 'Knows the load, the customer and your rules.'], ['Actions not just replies', 'Updates loads and escalates exceptions.'], ['Clean hand off', 'Passes the thread to a person when needed.']],
          io: [['Channels', ['SMS and chat', 'Email']], ['Context', ['Load details', 'Account rules']], ['Outputs', ['Replies', 'System updates']]],
          oc: [['Instant replies', 'Nobody waits for a free coordinator.'], ['Consistent answers', 'Same rules every time.'], ['Less inbox noise', 'Your team sees only what needs them.']]
        },
        {
          id: 'portal-navigator', n: 'RPA and Workflow Automation', g: 'Extend', ic: 'globe', d: 'Automates shipper, carrier and facility portals that have no API.',
          t: 'Signs in to carrier, shipper and facility portals that have no API, and automates repetitive browser and back-office clicks for your team.',
          b: ['Portals without APIs', 'Downloads and uploads', 'Runs under your credentials policy'],
          ins: [['Shipper portal', 'New tenders posted'], ['Carrier portal', 'Invoice upload'], ['Facility site', 'Appointment portal']],
          out: [['Portals worked', '9'], ['Tenders pulled', '27'], ['Documents uploaded', '31'], ['Errors', '0'], ['TMS', 'Synced']],
          caps: [['No API needed', 'Operates web portals like a trained coordinator.'], ['Read and write', 'Pulls tenders and uploads documents.'], ['Secure access', 'Uses vaulted credentials and logs every step.'], ['Scheduled sweeps', 'Checks portals on a timetable.']],
          io: [['Targets', ['Shipper portals', 'Carrier portals']], ['Actions', ['Download', 'Upload and submit']], ['Outputs', ['Data in TMS', 'Audit log']]],
          oc: [['No more swivel chair', 'Portal work happens on its own.'], ['Nothing missed', 'Tenders are pulled on schedule.'], ['Fully traced', 'Every click is recorded.']]
        },
        {
          id: 'custom-agent', n: 'Custom Agentic AI', g: 'Extend', ic: 'puzzle', d: 'Build custom agentic AI solutions for the workflows unique to your desk.',
          t: 'Build an agent for the process that is unique to your operation, using the same workflows, knowledge and guardrails.',
          b: ['Your process, your rules', 'Same guardrails and tracing', 'Built with our team'],
          ins: [['Your process', 'Described in plain language'], ['Your systems', 'Connected once'], ['Your rules', 'Set in the Guardrail Engine']],
          out: [['Agent', 'Claims intake'], ['Steps', '6'], ['Approvals', '1'], ['Go live', 'Pilot'], ['Traceable', 'Yes']],
          caps: [['Plain language design', 'Describe the job, then refine it with our team.'], ['Shared foundation', 'Uses the same workflows, knowledge and policy.'], ['Safe rollout', 'Runs read only before it writes.'], ['Owned by you', 'Change it as your process changes.']],
          io: [['Inputs', ['Any trigger', 'Any connected system']], ['Controls', ['Policies', 'Approvals']], ['Outputs', ['Actions in your systems', 'Full trace']]],
          oc: [['Automate the long tail', 'Not just the common workflows.'], ['No new platform', 'Runs alongside the rest of your fleet.'], ['Grows with you', 'Extend as needs change.']]
        }];
      const GROUPS = ['Orders and documents', 'Pricing and capacity', 'Freight finance', 'Execution and visibility', 'Channels', 'Extend'];

      const SOL = [
        {
          id: 'freight-brokers', n: 'Freight brokers', t: 'Quote faster, cover more and protect margin on every tender.', b: ['Price and counter tenders', 'Source and confirm carriers', 'Automate check calls'], ag: ['rate-negotiator', 'capacity-matcher', 'voice-assistant', 'shipment-tracking'],
          caps: [['Tender triage', 'Every tender is priced and answered in minutes.'], ['Carrier coverage', 'Boards, networks and voice outreach work in parallel.'], ['Check call desk', 'Status updates without anyone dialing.'], ['Paperwork and billing', 'PODs matched and invoices audited before payout.']],
          roll: [['Connect your desk', 'TMS, inboxes, phones and boards.'], ['Set margin rules', 'Floors, approvers and lane limits.'], ['Run the coverage loop', 'Agents quote, source and book.'], ['Keep reps in control', 'Exceptions route to the right person.']],
          oc: [['More tenders worked', 'With the same team.'], ['Margin enforced', 'Same rules on every load.'], ['Reps freed', 'From check calls and document chasing.']],
          run: [['09:02', 'Tender received from portal', 'ok'], ['09:03', 'Priced at $2,500', 'ok'], ['09:05', '14 carriers ranked', 'ok'], ['09:11', 'Voice Agent booked carrier', 'ok'], ['09:12', 'Margin check passed', 'ok']], sum: '11 tenders worked, 9 covered, 2 sent to a rep'
        },
        {
          id: 'truckload-carriers', n: 'Truckload carriers', t: 'Keep trucks loaded and drivers moving with less office overhead.', b: ['Book freight from boards and portals', 'Plan and dispatch faster', 'Automate driver check ins'], ag: ['portal-navigator', 'order-creator', 'shipment-tracking', 'invoice-processing'],
          caps: [['Freight intake', 'Tenders from portals and email become loads automatically.'], ['Dispatch support', 'Loads validated and queued as tenders arrive.'], ['Driver updates', 'Telematics and texts keep status current.'], ['Billing', 'POD to invoice without retyping.']],
          roll: [['Connect your TMS and ELD', 'One shared freight model.'], ['Define dispatch rules', 'Lanes, equipment and limits.'], ['Run intake and tracking', 'Agents handle the routine.'], ['Dispatchers approve', 'Only the decisions that matter.']],
          oc: [['Less empty time', 'Faster load acceptance.'], ['Lighter office load', 'Fewer manual updates.'], ['Faster cash', 'Invoices out same day.']],
          run: [['06:40', 'Portal tender pulled', 'ok'], ['06:41', 'Load L-50117 built', 'ok'], ['06:44', 'Carrier compliance verified', 'ok'], ['07:10', 'Dispatch needs approval', 'hold'], ['07:11', 'Approved by dispatcher', 'ok']], sum: '7 steps, 1 approval, 0 errors'
        },
        {
          id: 'ltl-carriers', n: 'LTL carriers', t: 'Handle high shipment volume without growing the back office.', b: ['Process BOLs at volume', 'Answer customer questions instantly', 'Flag exceptions early'], ag: ['document-reader', 'messaging-assistant', 'shipment-tracking', 'invoice-processing'],
          caps: [['BOL processing', 'High volume documents read and matched.'], ['Customer service', 'Tracking questions answered on any channel.'], ['Exception handling', 'Shortages and damages flagged before billing.'], ['Invoice audit', 'Accessorials and billing packets verified automatically.']],
          roll: [['Connect systems', 'TMS, imaging and customer channels.'], ['Load your rules', 'Accessorials, tariffs and service levels.'], ['Run at volume', 'Agents process the flow.'], ['Teams handle exceptions', 'With full context.']],
          oc: [['Higher throughput', 'Per back office head.'], ['Faster answers', 'For every customer.'], ['Cleaner billing', 'Fewer corrections.']],
          run: [['14:00', '312 BOLs received', 'ok'], ['14:06', '309 matched to shipments', 'ok'], ['14:06', '3 held for review', 'hold'], ['14:20', 'Customer chats resolved: 41', 'ok'], ['14:30', 'Invoices queued', 'ok']], sum: '312 documents, 3 exceptions, 0 retyped'
        },
        {
          id: 'shippers', n: 'Shippers', t: 'Run procurement, tendering and tracking with fewer manual steps.', b: ['Tender to carriers automatically', 'Track every shipment', 'Audit freight invoices'], ag: ['rate-negotiator', 'shipment-tracking', 'invoice-processing', 'messaging-assistant'],
          caps: [['Tendering', 'Routing guides executed and backups engaged automatically.'], ['Visibility', 'Every shipment tracked from one view.'], ['Freight audit', 'Invoices checked against contracted rates.'], ['Supplier and customer updates', 'Proactive notifications.']],
          roll: [['Connect ERP and TMS', 'Orders and shipments in one model.'], ['Encode routing guides', 'Carriers, rates and rules.'], ['Run tendering and tracking', 'Agents do the routine.'], ['Logistics team approves', 'Spot buys and exceptions.']],
          oc: [['Lower freight spend', 'Fewer spot surprises.'], ['Better service', 'Customers know where orders are.'], ['Accurate invoices', 'Overcharges caught.']],
          run: [['10:15', 'Order released from ERP', 'ok'], ['10:16', 'Tendered to primary carrier', 'ok'], ['10:46', 'Declined, backup engaged', 'run'], ['10:52', 'Backup accepted', 'ok'], ['10:53', 'Customer notified', 'ok']], sum: '1 order, 2 tenders, 0 manual touches'
        },
        {
          id: 'warehouses-3pl', n: 'Warehouses and 3PLs', t: 'Coordinate docks, documents and customers across every site.', b: ['Track inbound and outbound freight', 'Process inbound paperwork', 'Keep clients informed'], ag: ['document-reader', 'shipment-tracking', 'messaging-assistant', 'custom-agent'],
          caps: [['Inbound visibility', 'Track carrier arrivals and flag late loads early.'], ['Receiving paperwork', 'ASNs, BOLs and packing lists processed.'], ['Client communication', 'Status and exceptions shared proactively.'], ['Multi site rules', 'Policies set per client or per site.']],
          roll: [['Connect WMS and TMS', 'Plus client inboxes.'], ['Set site rules', 'Capacity, hours and clients.'], ['Run tracking and intake', 'Agents handle volume.'], ['Supervisors approve', 'Overrides and exceptions.']],
          oc: [['Smoother docks', 'Less congestion and detention.'], ['Faster receiving', 'Paperwork ready on arrival.'], ['Stronger client trust', 'Updates without asking.']],
          run: [['05:30', '18 inbound loads tracked', 'ok'], ['05:34', '16 on schedule', 'ok'], ['05:34', '2 delay alerts raised', 'hold'], ['06:02', 'ASNs matched to POs', 'ok'], ['06:05', 'Clients updated', 'ok']], sum: '18 loads, 2 delay alerts, 0 calls'
        }];

      const PLAT = [
        {
          id: 'orchestration-studio', n: 'Orchestration Studio', ic: 'flow', d: 'Design how a job gets done once, then let it run on its own.',
          b: ['Visual, composable workflows', 'Event and schedule triggers', 'Approvals built in'],
          f: [['Composable steps', 'Assemble workflows from reusable agent steps.'], ['Event triggers', 'Start on emails, calls, status changes or webhooks.'], ['Branching and loops', 'Handle real world variations without code.'], ['Retries and recovery', 'Failures retry safely and never duplicate work.']]
        },
        {
          id: 'context-vault', n: 'Context Vault', ic: 'doc', d: 'Give every agent your contracts, account rules and history.',
          b: ['Contracts and rate agreements', 'Customer and site rules', 'Past loads and outcomes'],
          f: [['Contract aware', 'Agents read the terms that apply to each load.'], ['Account rules', 'Customer preferences and requirements applied automatically.'], ['Operational memory', 'Past loads and outcomes guide decisions.'], ['Always current', 'Update a rule once and every agent uses it.']]
        },
        {
          id: 'guardrail-engine', n: 'Guardrail Engine', ic: 'shield', d: 'The rules agents work within, set company wide, per customer or per site.',
          b: ['Margin floors and spend limits', 'Named approvers', 'Per customer and per site'],
          f: [['Hard limits', 'Agents cannot commit beyond the limits you set.'], ['Approvals', 'Risky actions pause until a named person decides.'], ['Scoped policy', 'Company, customer and site levels.'], ['Change history', 'Every policy change is recorded.']]
        },
        {
          id: 'trust-security', n: 'Trust and Security', ic: 'lock', d: 'SSO, role based access, isolated data and an audit trail of every action.',
          b: ['SSO and role based access', 'Tenant isolated data', 'Full audit trail'],
          f: [['Identity', 'Single sign on and role based permissions.'], ['Isolation', 'Per customer data separation, with an option to run in your cloud.'], ['Audit trail', 'Runs, tool calls and writes are logged.'], ['Reliability', 'Monitoring, retries and safe write back.']]
        }];

      const INT = [
        {
          id: 'tms', n: 'TMS integration', d: 'Two way sync with the TMS you already run, on one shared freight model.', b: ['Two way sync', 'Your TMS stays the source of truth', 'No migration'],
          pts: [['Two way sync', 'Loads, orders, stops, carriers and rates.'], ['One freight model', 'Any TMS maps onto it.'], ['Safe writes', 'Tagged writes, so retries never duplicate.'], ['Per record tracing', 'Reads, mappings and writes are traceable.']],
          si: 'Whichever one you run, agents work on the same freight model above it. For example:',
          sys: [['TMS platforms', ['McLeod', 'Alvys', 'TMW', 'Trimble', 'MercuryGate', 'Turvo', 'Revenova', 'Aljex', 'Tai TMS', '3G-TM', 'Rose Rocket']], ['Load boards and capacity', ['DAT', 'Truckstop', 'Parade', 'Highway', 'RMIS', 'MyCarrierPackets', 'Carrier Assure']], ['Telematics and visibility', ['Samsara', 'Motive', 'Geotab', 'Omnitracs', 'Platform Science', 'project44', 'FourKites', 'Macropoint']]]
        },
        {
          id: 'external-apis-mcp', n: 'External APIs and MCP', d: 'Tools your agents can call, and tools you can expose, through any API or MCP server.', b: ['Any external API', 'MCP in both directions', 'Vaulted credentials'],
          pts: [['Any external API', 'REST endpoints and webhooks become agent tools.'], ['MCP both directions', 'Agents call your MCP servers, and you can expose Logistics Studio as one.'], ['Vaulted credentials', 'Secrets are stored once and never shown to agents.'], ['Retries and backoff', 'Flaky endpoints are retried safely.']],
          roll: [['Register the endpoint', 'Point us at the API or MCP server.'], ['Store the credential', 'Vaulted, scoped and rotated.'], ['Declare the schema', 'Inputs and outputs the agent can use.'], ['Grant it to agents', 'Only the agents that need it.']],
          oc: [['No integration backlog', 'New tools go live without a project.'], ['Your tools, our agents', 'Internal services become agent skills.'], ['Credentials stay contained', 'Least privilege, fully logged.']],
          si: 'What connects through this layer:',
          sys: [['MCP capabilities', ['Model Context Protocol (MCP)']], ['External API patterns', ['REST', 'Webhooks', 'OAuth 2.0']], ['Data and enrichment', ['PC*MILER', 'Google Maps Platform', 'FMCSA SAFER', 'EIA fuel price index']]]
        },
        {
          id: 'communication-channels', n: 'Communication channels', d: 'Email, phone, SMS and chat, all connected to the same agents and one trail on every load.', b: ['Shared inboxes', 'Your own phone numbers and SMS', 'Chat and messaging apps'],
          pts: [['Email', 'Shared inboxes become workflow triggers.'], ['Voice and SMS', 'Calls and texts on your own numbers, with recording and live transcription.'], ['Chat', 'Team chat, messaging apps and web chat.'], ['One trail on the load', 'Every conversation linked to its load.']],
          roll: [['Connect it', 'Inbox, number or workspace.'], ['Say what starts a job', 'Senders, keywords or events.'], ['Go live', 'Agents begin handling the channel.'], ['Review and tune', 'Adjust rules as volume grows.']],
          oc: [['Inboxes stop being queues', 'Work starts the moment it arrives.'], ['Nights and weekends answered', 'Every channel covered around the clock.'], ['Hand offs keep the history', 'People pick up with full context.']],
          si: 'The channels freight already uses, all connected:',
          sys: [['Email', ['Outlook', 'Gmail', 'IMAP', 'SMTP']], ['Voice and SMS', ['Your own numbers', 'Calling', 'SMS', 'Call recording', 'Live transcription']], ['Chat', ['Microsoft Teams', 'Slack', 'WhatsApp', 'Web chat']]]
        },
        {
          id: 'business-platforms', n: 'Business platforms', d: 'Automation that reaches the back office: service desk, CRM, billing and data, kept in step with freight work.', b: ['Service desk and CRM', 'Finance and billing', 'Data and BI'],
          pts: [['Service desk sync', 'Tickets open, update and close with the load.'], ['CRM context', 'Account history informs every decision.'], ['Billing hand off', 'Accessorials and invoices flow to finance.'], ['Data and BI feeds', 'Real events land in your warehouse and dashboards.']],
          roll: [['Pick the hand off', 'Where freight work meets the back office.'], ['Connect the platform', 'Scoped OAuth access.'], ['Map the records', 'Tickets, accounts, invoices and events.'], ['Turn on sync', 'One record type at a time.']],
          oc: [['Fewer hand off gaps', 'Nothing falls between teams.'], ['Accessorials that get billed', 'Detention and lumper charges are captured.'], ['Reporting on real events', 'Dashboards reflect what actually happened.']],
          si: 'Whichever platforms your back office runs, agents keep them in step. For example:',
          sys: [['Service and support', ['Zendesk', 'ServiceNow', 'Freshdesk', 'Jira Service Management', 'Intercom']], ['CRM and revenue', ['HubSpot', 'Salesforce', 'Pipedrive', 'Microsoft Dynamics 365', 'Zoho CRM']], ['Finance and billing', ['NetSuite', 'QuickBooks', 'Sage Intacct', 'Bill.com', 'Triumph Financial', 'RTS Financial']], ['Data and workflow', ['Snowflake', 'BigQuery', 'Databricks', 'Power BI', 'Looker', 'Workato', 'Zapier']]]
        }];

      const SRV = [
        {
          id: 'enterprise-applications', n: 'Enterprise Services', ic: 'chart', vis: 'tms',
          h: 'Custom TMS modules, APIs and web applications engineered for brokers, 3PLs and carriers.',
          who: 'Logistics companies whose off the shelf software no longer fits how they work.',
          how: [['TMS modules', 'Build TMS modules for order management, load planning, rating, tendering, tracking, freight audit and portals.'], ['APIs and microservices', 'Design REST APIs and event driven microservices for real time data across TMS, WMS, ERP and carriers.'], ['Web applications', 'Develop web apps in React and Node.js, with Java Spring Boot, .NET or Python behind them.'], ['Documents and dashboards', 'Automate document generation and delivery for PODs, BOLs and invoices, with role based dashboards for every user.']],
          why: 'You get software shaped around your operation, built by engineers who already speak freight.',
          del: ['Custom TMS modules', 'Web portals and APIs', 'Cloud infrastructure'], time: '2 to 6+ months', model: 'Project or Dedicated Team',
          vt: 'Your TMS, assembled module by module', vs: 'Scroll to watch each module come online: orders, planning, tracking and billing, built around how your desk actually works.'
        },
        {
          id: 'edi-services', n: 'EDI Services', ic: 'doc', vis: 'edi',
          h: 'End to end EDI, from partner onboarding and mapping to testing, integration and managed support.',
          who: 'Shippers, 3PLs, brokers and carriers trading with many partners, each with its own spec and connection.',
          how: [['Transaction sets', 'Implement X12 and EDIFACT transactions, including 204, 990, 214, 210, 856, 940 and 945.'], ['Maps and business rules', 'Build custom maps, business rules and validations on Cleo, BizTalk, AIS and TIE Kinetix, and map EDI into XML, flat file, CSV or SAP IDoc for your ERP.'], ['Partner onboarding', 'Onboard partners end to end: scoping, connectivity over AS2, AS4, SFTP or API, testing, certification and go live, with AI reviewing specs to catch gaps early.'], ['Testing and monitoring', 'Run compliance, integration and load testing, then monitor every transaction in production.']],
          why: 'New partners go live faster, chargebacks and failed documents drop, and nobody rekeys what EDI already sent.',
          del: ['Partner onboarding and maps', 'ERP, WMS and TMS bridges', 'Managed EDI support'], time: '2 weeks to ongoing', model: 'Project or Managed Service',
          vt: 'Every document delivered, every one acknowledged', vs: 'Your TMS sits at the centre. Load tenders, status updates and invoices flow out to each partner and come back confirmed.'
        },
        {
          id: 'middleware-integration', n: 'Integration Services', ic: 'plug', vis: 'tangle',
          h: 'Reusable, API led integration that connects your TMS, WMS, ERP and partner systems into one flow of data.',
          who: 'Logistics companies running several core systems that do not talk to each other.',
          how: [['Assess and design', 'Assess your current integrations and design a reusable API layer.'], ['Build and manage', 'Build and manage integrations on platforms such as webMethods and MuleSoft.'], ['Automate processes', 'Automate business processes that cross system boundaries.'], ['Modernize and support', 'Modernize and support the integration layer as your systems change.']],
          why: 'One reliable integration layer replaces dozens of point to point links, which lowers cost and makes every new system easier to add.',
          del: ['Integration architecture', 'API and middleware build', 'Ongoing support'], time: '6 to 12 weeks', model: 'Project or Managed Service',
          vt: 'From tangle to one clean layer', vs: 'Fifteen fragile point to point links between six systems become a single hub and spoke API layer.'
        }];

      const visTms = () => `<div class="dash" id="tmsdash"><div class="dtop"><span>Logistics Studio TMS</span><i id="tmsn">0 of 4 modules live</i></div><div class="dgrid">
<div class="mod"><h4>Orders <small>Live</small></h4><div class="r"><span>ORD-1042 Kansas City to Dallas</span><b>Booked</b></div><div class="r"><span>ORD-1043 Memphis to Atlanta</span><b>Tendered</b></div><div class="r"><span>ORD-1044 Chicago to Denver</span><b>New</b></div></div>
<div class="mod"><h4>Load planning <small>Live</small></h4><span class="mute">Trailer utilisation</span><div class="bar"><i style="width:86%"></i></div><span class="mute">Lane coverage</span><div class="bar"><i style="width:72%;background:var(--orange)"></i></div><span class="mute">Consolidated stops</span><div class="bar"><i style="width:58%"></i></div></div>
<div class="mod"><h4>Tracking <small>Live</small></h4><svg viewBox="0 0 200 80" width="100%" height="80" aria-hidden="true"><path d="M10 64 C50 10, 90 70, 130 30 S180 20, 190 14" fill="none" stroke="var(--tert)" stroke-width="3" stroke-dasharray="6 5"/><circle cx="10" cy="64" r="5" fill="var(--navy)"/><circle cx="190" cy="14" r="5" fill="var(--orange)"/><circle cx="118" cy="38" r="7" fill="var(--orange)" opacity=".3"/><circle cx="118" cy="38" r="4" fill="var(--orange)"/></svg><div class="r"><span>L-48291 ETA</span><b>18:40</b></div></div>
<div class="mod"><h4>Billing <small>Live</small></h4><div class="r"><span>Invoices ready</span><b>38</b></div><div class="r"><span>PODs matched</span><b>36</b></div><div class="r"><span>Audit exceptions</span><b>2</b></div></div>
</div></div>`;

      const visEdi = () => {
        const cx = 260, cy = 210, R = 158, P = ['Shipper', 'Carrier', '3PL', 'Retailer', 'ERP', 'Warehouse'], D = ['204', '214', '210', '990', '856', '945']; let L = '', N = '', G = '';
        P.forEach((p, i) => {
          const a = -Math.PI / 2 + i * Math.PI / 3, x = Math.round(cx + R * Math.cos(a)), y = Math.round(cy + R * Math.sin(a)), dx = x - cx, dy = y - cy;
          L += `<line class="ln" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
          N += `<circle class="nd" cx="${x}" cy="${y}" r="38"/><text x="${x}" y="${y + 5}" text-anchor="middle">${p}</text><g class="tick" style="animation-delay:${i * .7}s"><circle cx="${x + 30}" cy="${y - 28}" r="11" fill="#0a8f4e"/><path d="M${x + 25} ${y - 28}l4 4 7-8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
          G += `<g transform="translate(${cx} ${cy})"><g class="doc" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${i * .7}s"><rect x="-20" y="-12" width="40" height="24" rx="6"/><text y="4.5" text-anchor="middle">${D[i]}</text></g></g>`
        });
        return `<svg class="edi" viewBox="0 0 520 420" role="img" aria-label="EDI hub with your TMS at the centre exchanging 204, 214, 210, 990, 856 and 945 documents with six partners, each acknowledged">${L}${G}<rect x="${cx - 58}" y="${cy - 30}" width="116" height="60" rx="14" fill="var(--blue)"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" style="fill:#fff;font-weight:600;font-size:15px">Your TMS</text>${N}</svg>`
      };

      const visTangle = () => {
        const cx = 260, cy = 200, R = 150, S = ['TMS', 'WMS', 'ERP', 'CRM', 'Carrier portal', 'Billing']; const pts = S.map((s, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [Math.round(cx + R * Math.cos(a)), Math.round(cy + R * Math.sin(a))] });
        let T = '', H = '', N = ''; for (let i = 0; i < 6; i++)for (let j = i + 1; j < 6; j++) { const [x1, y1] = pts[i], [x2, y2] = pts[j], k = (i * 7 + j * 13) % 5 - 2; T += `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + k * 28} ${(y1 + y2) / 2 - k * 24} ${x2} ${y2}" fill="none" stroke="${(i + j) % 3 ? '#eb3d4a' : '#8796c8'}" stroke-width="1.8" opacity=".75"/>` }
        pts.forEach(([x, y], i) => { H += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--tert)" stroke-width="3"/>`; N += `<circle class="nd" cx="${x}" cy="${y}" r="40"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:${S[i].length > 8 ? 11 : 13}px">${S[i]}</text>` });
        return `<div class="seg" role="group" aria-label="Integration view"><button type="button" data-v="0" aria-pressed="true">Before</button><button type="button" data-v="1" aria-pressed="false">After</button></div><svg class="tgl" id="tgl" viewBox="0 0 520 400" role="img" aria-label="Before: tangled point to point links between six systems. After: one hub and spoke API layer."><g class="tg">${T}</g><g class="hb">${H}<rect x="${cx - 56}" y="${cy - 26}" width="112" height="52" rx="12" fill="var(--blue)"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" style="fill:#fff;font-weight:600">API layer</text></g>${N}</svg>`
      };

      const LOGO = { "Trimble": ["0063A3", "M2.598 18.338a9.1 9.1 0 0 0 4.799 2.82L2.598 24zm4.764-15.52a9.14 9.14 0 0 0-4.764 2.81V0zM22.854 12l-4.811 2.851a9.65 9.65 0 0 0 .014-5.693zM5.758 4.301a9.4 9.4 0 0 1 5.297-.615 4.3 4.3 0 0 0-2.425.828c-.756-.213-2.185-.369-2.872-.213M14.9 14.602c-2.367 1.828-6.156 1.322-8.459-.605a23 23 0 0 1 2.673-3.483c1.359 1.208 3.398 1.7 5.035.936.38 1.014.633 2.073.751 3.152m-9.72-.42a15.4 15.4 0 0 0-1.621 3.751 8.5 8.5 0 0 1-2.406-5.603 8.54 8.54 0 0 1 1.939-5.79c-.651 2.393.058 5.506 2.088 7.642m8.6-3.636c-1.137.532-2.746.326-3.976-.723a19 19 0 0 1 2.339-1.865 11.4 11.4 0 0 1 1.637 2.588m-1.527-3.893a8.7 8.7 0 0 0-2.519-1.735c.909-.593 3-.629 4.301.72a8.4 8.4 0 0 0-1.782 1.015M5.922 14.88c2.399 1.937 6.253 2.59 9.051.881a7.4 7.4 0 0 1-.468 2.719 8.06 8.06 0 0 1-5.014 1.893 8.05 8.05 0 0 1-5.085-1.684c.136-.689.505-2.016 1.516-3.809m8.653-4.932a12.7 12.7 0 0 0-1.632-2.544 7 7 0 0 1 1.667-1.003c.681.945.861 2.587-.035 3.547m1.544-2.064c.837 1.87.874 4.207-.354 5.844a14 14 0 0 0-.778-2.822c.419-.367.743-.835.941-1.363a3.5 3.5 0 0 0 .191-1.659M9.14 9.096c-.758-1.049-.992-2.402-.229-3.451a7.7 7.7 0 0 1 2.53 1.581 19.5 19.5 0 0 0-2.301 1.87m6.773 5.95a6.5 6.5 0 0 0 1.609-3.749 8.65 8.65 0 0 1-1.71 5.88q.144-1.061.101-2.131M7.956 5.347c-.846 1.347-.467 3.226.487 4.443a24 24 0 0 0-2.725 3.499c-1.876-2.141-2.624-5.575-1.013-7.92a6.5 6.5 0 0 1 3.251-.022"], "Model Context Protocol (MCP)": ["000000", "M13.85 0a4.16 4.16 0 0 0-2.95 1.217L1.456 10.66a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l9.442-9.442a2.49 2.49 0 0 1 3.541 0 2.49 2.49 0 0 1 0 3.541L8.59 12.97l-.1.1a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l.1-.098 7.03-7.034a2.49 2.49 0 0 1 3.542 0l.049.05a2.49 2.49 0 0 1 0 3.54l-8.54 8.54a1.96 1.96 0 0 0 0 2.755l1.753 1.753a.835.835 0 0 0 1.18 0 .835.835 0 0 0 0-1.18l-1.753-1.753a.266.266 0 0 1 0-.394l8.54-8.54a4.185 4.185 0 0 0 0-5.9l-.05-.05a4.16 4.16 0 0 0-2.95-1.218c-.2 0-.401.02-.6.048a4.17 4.17 0 0 0-1.17-3.552A4.16 4.16 0 0 0 13.85 0m0 3.333a.84.84 0 0 0-.59.245L6.275 10.56a4.186 4.186 0 0 0 0 5.902 4.186 4.186 0 0 0 5.902 0L19.16 9.48a.835.835 0 0 0 0-1.18.835.835 0 0 0-1.18 0l-6.985 6.984a2.49 2.49 0 0 1-3.54 0 2.49 2.49 0 0 1 0-3.54l6.983-6.985a.835.835 0 0 0 0-1.18.84.84 0 0 0-.59-.245"], "Google Maps Platform": ["4285F4", "M19.527 4.799c1.212 2.608.937 5.678-.405 8.173-1.101 2.047-2.744 3.74-4.098 5.614-.619.858-1.244 1.75-1.669 2.727-.141.325-.263.658-.383.992-.121.333-.224.673-.34 1.008-.109.314-.236.684-.627.687h-.007c-.466-.001-.579-.53-.695-.887-.284-.874-.581-1.713-1.019-2.525-.51-.944-1.145-1.817-1.79-2.671L19.527 4.799zM8.545 7.705l-3.959 4.707c.724 1.54 1.821 2.863 2.871 4.18.247.31.494.622.737.936l4.984-5.925-.029.01c-1.741.601-3.691-.291-4.392-1.987a3.377 3.377 0 0 1-.209-.716c-.063-.437-.077-.761-.004-1.198l.001-.007zM5.492 3.149l-.003.004c-1.947 2.466-2.281 5.88-1.117 8.77l4.785-5.689-.058-.05-3.607-3.035zM14.661.436l-3.838 4.563a.295.295 0 0 1 .027-.01c1.6-.551 3.403.15 4.22 1.626.176.319.323.683.377 1.045.068.446.085.773.012 1.22l-.003.016 3.836-4.561A8.382 8.382 0 0 0 14.67.439l-.009-.003zM9.466 5.868L14.162.285l-.047-.012A8.31 8.31 0 0 0 11.986 0a8.439 8.439 0 0 0-6.169 2.766l-.016.018 3.665 3.084z"], "Gmail": ["EA4335", "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"], "WhatsApp": ["25D366", "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"], "Zendesk": ["03363D", "M12.914 2.904V16.29L24 2.905H12.914zM0 2.906C0 5.966 2.483 8.45 5.543 8.45s5.542-2.484 5.543-5.544H0zm11.086 4.807L0 21.096h11.086V7.713zm7.37 7.84c-3.063 0-5.542 2.48-5.542 5.543H24c0-3.06-2.48-5.543-5.543-5.543z"], "Jira Service Management": ["0052CC", "M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z"], "Intercom": ["6AFDEF", "M21 0H3C1.343 0 0 1.343 0 3v18c0 1.658 1.343 3 3 3h18c1.658 0 3-1.342 3-3V3c0-1.657-1.342-3-3-3zm-5.801 4.399c0-.44.36-.8.802-.8.44 0 .8.36.8.8v10.688c0 .442-.36.801-.8.801-.443 0-.802-.359-.802-.801V4.399zM11.2 3.994c0-.44.357-.799.8-.799s.8.359.8.799v11.602c0 .44-.357.8-.8.8s-.8-.36-.8-.8V3.994zm-4 .405c0-.44.359-.8.799-.8.443 0 .802.36.802.8v10.688c0 .442-.36.801-.802.801-.44 0-.799-.359-.799-.801V4.399zM3.199 6c0-.442.36-.8.802-.8.44 0 .799.358.799.8v7.195c0 .441-.359.8-.799.8-.443 0-.802-.36-.802-.8V6zM20.52 18.202c-.123.105-3.086 2.593-8.52 2.593-5.433 0-8.397-2.486-8.521-2.593-.335-.288-.375-.792-.086-1.128.285-.334.79-.375 1.125-.09.047.041 2.693 2.211 7.481 2.211 4.848 0 7.456-2.186 7.479-2.207.334-.289.839-.25 1.128.086.289.336.25.84-.086 1.128zm.281-5.007c0 .441-.36.8-.801.8-.441 0-.801-.36-.801-.8V6c0-.442.361-.8.801-.8.441 0 .801.357.801.8v7.195z"], "HubSpot": ["FF7A59", "M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"], "Zoho CRM": ["E42527", "M8.66 6.897a1.299 1.299 0 0 0-1.205.765l-.642 1.44-.062-.385A1.291 1.291 0 0 0 5.27 7.648l-4.185.678A1.291 1.291 0 0 0 .016 9.807l.678 4.18a1.293 1.293 0 0 0 1.27 1.087c.074 0 .143-.01.216-.017l4.18-.678c.436-.07.784-.351.96-.723l2.933 1.307a1.304 1.304 0 0 0 .988.026c.321-.12.575-.365.716-.678l.28-.629.038.276a1.297 1.297 0 0 0 1.455 1.103l3.712-.501a1.29 1.29 0 0 0 1.03.514h4.236c.713 0 1.29-.58 1.291-1.291V9.545c0-.712-.58-1.291-1.291-1.291h-4.236c-.079 0-.155.008-.23.022a1.309 1.309 0 0 0-.275-.288c-.275-.21-.614-.3-.958-.253l-4.197.571c-.155.021-.3.07-.432.14L9.159 7.01a1.27 1.27 0 0 0-.499-.113zm-.025.705c.077 0 .159.013.24.052l2.971 1.324c-.128.238-.18.508-.142.782l.357 2.596h.002l-.745 1.672a.59.59 0 0 1-.777.296l-3.107-1.385-.004-.041-.41-2.526L8.1 7.95a.589.589 0 0 1 .536-.348zm-3.159.733c.125 0 .245.039.343.112.13.09.21.227.237.382l.234 1.446-.56 1.259a1.27 1.27 0 0 0-.026.987c.12.322.364.575.678.717l.295.131a.585.585 0 0 1-.428.314l-4.185.678a.59.59 0 0 1-.674-.485l-.678-4.18a.588.588 0 0 1 .485-.674l4.185-.678c.03-.004.064-.01.094-.01zm11.705.09a.59.59 0 0 1 .415.173 1.287 1.287 0 0 0-.416.947v4.237c0 .033.003.065.005.097l-3.55.482a.586.586 0 0 1-.66-.502l-.191-1.403.899-2.017a1.29 1.29 0 0 0-.333-1.5l3.754-.51c.026-.004.051-.004.077-.004zm1.3.532h4.227c.326 0 .588.266.588.588v4.237a.589.589 0 0 1-.588.588h-4.237a.564.564 0 0 1-.12-.013c.47-.246.758-.765.684-1.318zm-5.988.309.254.113c.296.133.43.48.296.777l-.432.97-.207-1.465a.58.58 0 0 1 .09-.395zm5.39.538.453 3.325a.583.583 0 0 1-.453.65zM6.496 11.545l.17 1.052a.588.588 0 0 1-.293-.776zm3.985 4.344a.588.588 0 0 0-.612.603c0 .358.244.61.601.61a.582.582 0 0 0 .607-.608c0-.35-.242-.605-.596-.605zm5.545 0a.588.588 0 0 0-.612.603c0 .358.245.61.602.61a.582.582 0 0 0 .606-.608c0-.35-.24-.605-.596-.605zm-8.537.018a.047.047 0 0 0-.048.047v.085c0 .026.021.047.048.047h.52l-.623.9a.052.052 0 0 0-.009.027v.027c0 .026.021.047.048.047h.815a.047.047 0 0 0 .047-.047v-.085a.047.047 0 0 0-.047-.047h-.55l.606-.9a.05.05 0 0 0 .008-.026v-.028a.047.047 0 0 0-.047-.047zm5.303 0a.047.047 0 0 0-.047.047v1.086c0 .026.02.047.047.047h.135a.047.047 0 0 0 .047-.047v-.454h.545v.454c0 .026.02.047.047.047h.134a.047.047 0 0 0 .047-.047v-1.086a.047.047 0 0 0-.047-.047h-.134a.047.047 0 0 0-.047.047v.453h-.545v-.453a.047.047 0 0 0-.047-.047zm-2.324.164c.25 0 .372.194.372.425 0 .219-.109.425-.358.426-.242 0-.375-.197-.375-.419 0-.235.108-.432.36-.432zm5.545 0c.25 0 .372.194.372.425 0 .219-.108.425-.358.426-.242 0-.374-.197-.374-.419 0-.235.108-.432.36-.432z"], "QuickBooks": ["2CA01C", "M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm.642 4.1335c.9554 0 1.7296.776 1.7296 1.7332v9.0667h1.6c1.614 0 2.9275-1.3156 2.9275-2.933 0-1.6173-1.3136-2.9333-2.9276-2.9333h-.6654V7.3334h.6654c2.5722 0 4.6577 2.0897 4.6577 4.667 0 2.5774-2.0855 4.6666-4.6577 4.6666H12.642zM7.9837 7.333h3.3291v12.533c-.9555 0-1.73-.7759-1.73-1.7332V9.0662H7.9837c-1.6146 0-2.9277 1.316-2.9277 2.9334 0 1.6175 1.3131 2.9333 2.9277 2.9333h.6654v1.7332h-.6654c-2.5725 0-4.6577-2.0892-4.6577-4.6665 0-2.5771 2.0852-4.6666 4.6577-4.6666Z"], "Sage Intacct": ["00D639", "M2.702 5.316C1.167 5.316 0 6.48 0 7.972c0 1.635 1.167 2.267 2.46 2.655 1.224.387 1.804.818 1.804 1.666 0 .86-.64 1.465-1.477 1.465-.84 0-1.566-.604-1.566-1.535 0-.516.242-.647.242-.934 0-.33-.227-.574-.599-.574-.423 0-.864.647-.864 1.566 0 1.48 1.266 2.57 2.787 2.57 1.535 0 2.701-1.163 2.701-2.656 0-1.623-1.166-2.267-2.472-2.655-1.209-.372-1.792-.818-1.792-1.666 0-.845.626-1.45 1.463-1.45.867 0 1.565.617 1.577 1.465.016.388.285.617.599.617a.592.592 0 0 0 .61-.647c-.027-1.48-1.263-2.543-2.771-2.543zm6.171 9.52c.683 0 1.21-.23 1.21-.69a.57.57 0 0 0-.557-.574c-.2 0-.341.085-.668.085-.882 0-1.577-.76-1.577-1.65 0-.962.71-1.725 1.608-1.725 1.009 0 1.65.775 1.65 1.895v2.054c0 .36.284.604.625.604.327 0 .61-.244.61-.604v-2.097c0-1.72-1.178-2.984-2.858-2.984-1.566 0-2.86 1.22-2.86 2.856 0 1.58 1.282 2.83 2.817 2.83zm6.257 3.848c1.535 0 2.701-1.163 2.701-2.656 0-1.635-1.166-2.267-2.472-2.655-1.209-.387-1.792-.818-1.792-1.666s.64-1.465 1.463-1.465c.84 0 1.577.604 1.577 1.535 0 .519-.241.647-.241.934 0 .33.226.574.583.574.441 0 .882-.647.882-1.566 0-1.48-1.278-2.57-2.801-2.57-1.535 0-2.687 1.163-2.687 2.656 0 1.623 1.152 2.267 2.46 2.655 1.224.372 1.804.818 1.804 1.666 0 .86-.64 1.45-1.462 1.45-.883 0-1.566-.601-1.578-1.465-.015-.388-.3-.604-.598-.604-.327 0-.626.216-.61.631.011 1.499 1.247 2.546 2.77 2.546zm6.171-3.849c.795 0 1.424-.229 1.862-.503.426-.272.595-.504.595-.76 0-.272-.2-.516-.568-.516-.441 0-.795.66-1.877.66-.952 0-1.707-.76-1.707-1.722 0-.95.725-1.724 1.635-1.724.982 0 1.508.647 1.508 1.062 0 .116-.085.174-.2.174h-1.194c-.326 0-.568.216-.568.503 0 .314.242.546.568.546h1.636c.625 0 1.009-.33 1.009-.89 0-1.408-1.194-2.512-2.774-2.512-1.566 0-2.83 1.263-2.83 2.84s1.312 2.842 2.905 2.842z"], "Snowflake": ["29B5E8", "M24 3.459c0 .646-.418 1.18-1.141 1.18-.723 0-1.142-.534-1.142-1.18 0-.647.419-1.18 1.142-1.18.723 0 1.141.533 1.141 1.18zm-.228 0c0-.533-.38-.951-.913-.951s-.913.38-.913.95c0 .533.38.952.913.952.57 0 .913-.419.913-.951zm-1.37-.533h.495c.266 0 .456.152.456.38 0 .153-.076.229-.19.305l.19.266v.038h-.266l-.19-.266h-.229v.266h-.266zm.495.228h-.229v.267h.229c.114 0 .152-.038.152-.114.038-.077-.038-.153-.152-.153zM7.602 12.4c.038-.151.076-.304.076-.456 0-.114-.038-.228-.038-.342-.114-.343-.304-.647-.646-.838l-4.87-2.777c-.685-.38-1.56-.152-1.94.533-.381.685-.153 1.56.532 1.94l2.701 1.56-2.701 1.56c-.685.38-.913 1.256-.533 1.94.38.685 1.256.914 1.94.533l4.832-2.777c.343-.267.571-.533.647-.876zm1.332 2.626c-.266-.038-.57.038-.837.19l-4.832 2.777c-.685.38-.913 1.256-.532 1.94.38.686 1.255.914 1.94.533l2.701-1.56v3.12c0 .8.647 1.408 1.446 1.408.799 0 1.407-.647 1.407-1.408v-5.592c0-.761-.57-1.37-1.293-1.408zm4.946-6.088c.266.038.57-.038.837-.19l4.832-2.777c.685-.38.913-1.256.532-1.94-.38-.686-1.255-.914-1.94-.533l-2.701 1.56V1.975c0-.799-.647-1.408-1.446-1.408-.799 0-1.446.609-1.446 1.408V7.53c0 .76.609 1.37 1.332 1.407zM3.265 5.97l4.832 2.777c.266.152.533.19.837.19.723-.038 1.331-.684 1.331-1.407V1.975c0-.799-.646-1.408-1.407-1.408-.799 0-1.446.647-1.446 1.408v3.12l-2.701-1.56c-.685-.38-1.56-.152-1.94.533-.419.646-.19 1.521.494 1.902zm9.093 6.011a.412.412 0 00-.114-.266l-.57-.571a.346.346 0 00-.267-.114.412.412 0 00-.266.114l-.571.57a.411.411 0 00-.114.267c0 .076.038.19.114.267l.57.57a.345.345 0 00.267.114c.076 0 .19-.038.266-.114l.571-.57a.412.412 0 00.114-.267zm1.598.533L11.94 14.53c-.039.038-.153.114-.229.114h-.608a.411.411 0 01-.267-.114L8.82 12.514a.408.408 0 01-.076-.229v-.608c0-.076.038-.19.114-.267l2.016-2.016a.41.41 0 01.267-.114h.608a.41.41 0 01.267.114l2.016 2.016a.347.347 0 01.114.267v.608c-.076.077-.114.19-.19.229zm5.593 5.44l-4.832-2.777c-.266-.152-.57-.19-.837-.152-.723.038-1.332.684-1.332 1.408v5.554c0 .8.647 1.408 1.408 1.408.799 0 1.446-.647 1.446-1.408v-3.12l2.7 1.56c.686.38 1.561.152 1.941-.533.419-.646.19-1.521-.494-1.94zm2.549-7.533l-2.701 1.56 2.7 1.56c.686.38.914 1.256.533 1.94-.38.685-1.255.913-1.94.533l-4.832-2.778a1.644 1.644 0 01-.647-.798c-.037-.153-.076-.305-.076-.457 0-.114.039-.228.039-.342.114-.343.342-.647.646-.837l4.832-2.778c.685-.38 1.56-.152 1.94.533.457.609.19 1.484-.494 1.864"], "BigQuery": ["669DF6", "M5.676 10.595h2.052v5.244a5.892 5.892 0 0 1-2.052-2.088v-3.156zm18.179 10.836a.504.504 0 0 1 0 .708l-1.716 1.716a.504.504 0 0 1-.708 0l-4.248-4.248a.206.206 0 0 1-.007-.007c-.02-.02-.028-.045-.043-.066a10.736 10.736 0 0 1-6.334 2.065C4.835 21.599 0 16.764 0 10.799S4.835 0 10.8 0s10.799 4.835 10.799 10.8c0 2.369-.772 4.553-2.066 6.333.025.017.052.028.074.05l4.248 4.248zm-5.028-10.632a8.015 8.015 0 1 0-8.028 8.028h.024a8.016 8.016 0 0 0 8.004-8.028zm-4.86 4.98a6.002 6.002 0 0 0 2.04-2.184v-1.764h-2.04v3.948zm-4.5.948c.442.057.887.08 1.332.072.4.025.8.025 1.2 0V7.692H9.468v9.035z"], "Databricks": ["FF3621", "M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-10.484-5.96-.565.308v.77L12 24l11.05-6.218v-4.317l-.515-.309L12 19.118l-9.867-5.653v-2.21L12 16.805l11.05-6.218V6.32l-.515-.308L12 11.974 2.647 6.681 12 1.388l7.76 4.368.668-.411v-.566L12 0 .95 6.27v.72L12 13.207l9.919-5.55v2.26L12 15.52 1.516 9.56l-.565.308Z"], "Looker": ["4285F4", "M11.9475 0c-1.1598.0021-2.0982.944-2.096 2.1038a2.1 2.1 0 00.356 1.166l.895-.8959a.884.884 0 11.565.564l-.895.895c.9593.6478 2.2621.3953 2.91-.564.6478-.9593.3953-2.262-.564-2.91A2.096 2.096 0 0011.9475 0zm-.835 6.1128a3.2629 3.2629 0 00-.653-1.965l-1.164 1.162a1.667 1.667 0 01-.318 2.012l.632 1.5449a3.2819 3.2819 0 001.503-2.754zm-3.2499 1.666h-.03c-.9217.0009-1.6697-.7455-1.6707-1.6673-.001-.9217.7454-1.6697 1.6672-1.6707a1.669 1.669 0 01.9195.275l1.152-1.152c-1.4069-1.141-3.4724-.9257-4.6135.4811s-.9257 3.4723.481 4.6135a3.2799 3.2799 0 002.7275.6652l-.633-1.5439v-.001zm4.1279 1.3359c-.728 0-1.452.106-2.15.315l.922 2.2519c2.6872-.6819 5.4184.9438 6.1002 3.631.6818 2.6873-.9439 5.4184-3.6311 6.1002s-5.4184-.9439-6.1002-3.631c-.5682-2.2394.4655-4.5774 2.5041-5.6643l-.91-2.2449c-3.6908 1.808-5.2173 6.2657-3.4093 9.9567l.0005.001c1.808 3.6909 6.2657 5.2173 9.9567 3.4093l.001-.0005c3.6913-1.8071 5.2187-6.2645 3.4116-9.9558a7.4417 7.4417 0 00-6.6865-4.1696h-.008l-.001.001z"], "Zapier": ["FF4F00", "M4.157 0A4.151 4.151 0 0 0 0 4.161v15.678A4.151 4.151 0 0 0 4.157 24h15.682A4.152 4.152 0 0 0 24 19.839V4.161A4.152 4.152 0 0 0 19.839 0H4.157Zm10.61 8.761h.03a.577.577 0 0 1 .23.038.585.585 0 0 1 .201.124.63.63 0 0 1 .162.431.612.612 0 0 1-.162.435.58.58 0 0 1-.201.128.58.58 0 0 1-.23.042.529.529 0 0 1-.235-.042.585.585 0 0 1-.332-.328.559.559 0 0 1-.038-.235.613.613 0 0 1 .17-.431.59.59 0 0 1 .405-.162Zm2.853 1.572c.03.004.061.004.095.004.325-.011.646.064.937.219.238.144.431.355.552.609.128.279.189.582.185.888v.193a2 2 0 0 1 0 .219h-2.498c.003.227.075.45.204.642a.78.78 0 0 0 .646.265.714.714 0 0 0 .484-.136.642.642 0 0 0 .23-.318l.915.257a1.398 1.398 0 0 1-.28.537c-.14.159-.321.284-.521.355a2.234 2.234 0 0 1-.836.136 1.923 1.923 0 0 1-1.001-.245 1.618 1.618 0 0 1-.665-.703 2.221 2.221 0 0 1-.227-1.036 1.95 1.95 0 0 1 .48-1.398 1.9 1.9 0 0 1 1.3-.488Zm-9.607.023c.162.004.325.026.48.079.207.065.4.174.563.314.26.302.393.692.366 1.088v2.276H8.53l-.109-.711h-.065c-.064.163-.155.31-.272.439a1.122 1.122 0 0 1-.374.264 1.023 1.023 0 0 1-.453.083 1.334 1.334 0 0 1-.866-.264.965.965 0 0 1-.329-.801.993.993 0 0 1 .076-.431 1.02 1.02 0 0 1 .242-.363 1.478 1.478 0 0 1 1.043-.303h.952v-.181a.696.696 0 0 0-.136-.454.553.553 0 0 0-.438-.154.695.695 0 0 0-.378.086.48.48 0 0 0-.193.254l-.99-.144a1.26 1.26 0 0 1 .257-.563c.14-.174.321-.302.533-.378.261-.091.54-.136.82-.129.053-.003.106-.007.163-.007Zm4.384.007c.174 0 .347.038.506.114.182.083.34.211.458.374.257.423.377.911.351 1.406a2.53 2.53 0 0 1-.355 1.448 1.148 1.148 0 0 1-1.009.517c-.204 0-.401-.045-.582-.136a1.052 1.052 0 0 1-.48-.457 1.298 1.298 0 0 1-.114-.234h-.045l.004 1.784h-1.059v-4.713h.904l.117.805h.057c.068-.208.177-.401.328-.56a1.129 1.129 0 0 1 .843-.344h.076v-.004Zm7.559.084h.903l.113.805h.053a1.37 1.37 0 0 1 .235-.484.813.813 0 0 1 .313-.242.82.82 0 0 1 .39-.076h.234v1.051h-.401a.662.662 0 0 0-.313.008.623.623 0 0 0-.272.155.663.663 0 0 0-.174.26.683.683 0 0 0-.027.314v1.875h-1.054v-3.666Zm-17.515.003h3.262v.896L3.73 13.104l.034.113h1.973l.042.9H2.4v-.9l1.931-1.754-.045-.117H2.441v-.896Zm11.815 0h1.055v3.659h-1.055V10.45Zm3.443.684.019.016a.69.69 0 0 0-.351.045.756.756 0 0 0-.287.204c-.11.155-.174.336-.189.522h1.545c-.034-.526-.257-.787-.74-.787h.003Zm-5.718.163c-.026 0-.057 0-.083.004a.78.78 0 0 0-.31.053.746.746 0 0 0-.257.189 1.016 1.016 0 0 0-.204.695v.064c-.015.257.057.507.204.711a.634.634 0 0 0 .253.196.638.638 0 0 0 .314.061.644.644 0 0 0 .578-.265c.14-.223.204-.48.189-.74a1.216 1.216 0 0 0-.181-.711.677.677 0 0 0-.503-.257Zm-4.509 1.266a.464.464 0 0 0-.268.102.373.373 0 0 0-.114.276c0 .053.008.106.027.155a.375.375 0 0 0 .087.132.576.576 0 0 0 .397.11v.004a.863.863 0 0 0 .563-.182.573.573 0 0 0 .211-.457v-.14h-.903Z"] };
      const LOGOI = { '3G-TM': 'assets/3G-TM.png', 'Aljex': 'assets/Aljex.png', 'Alvys': 'assets/Alvys.png', 'Bill.com': 'assets/Bill_com.png', 'Carrier Assure': 'assets/Carrier_Assure.png', 'DAT': 'assets/DAT.png', 'FourKites': 'assets/FourKites.png', 'Freshdesk': 'assets/Freshdesk.png', 'Geotab': 'assets/Geotab.png', 'Highway': 'assets/Highway.png', 'Macropoint': 'assets/Macropoint.png', 'McLeod': 'assets/McLeod.png', 'MercuryGate': 'assets/MercuryGate.png', 'Microsoft Dynamics 365': 'assets/Microsoft_Dynamics_365.png', 'Microsoft Teams': 'assets/Microsoft_Teams.png', 'Motive': 'assets/Motive.png', 'MyCarrierPackets': 'assets/MyCarrierPackets.png', 'NetSuite': 'assets/NetSuite.png', 'Omnitracs': 'assets/Omnitracs.png', 'Outlook': 'assets/Outlook.png', 'Parade': 'assets/Parade.png', 'PC*MILER': 'assets/PC_MILER.png', 'Pipedrive': 'assets/Pipedrive.png', 'Platform Science': 'assets/Platform_Science.png', 'Power BI': 'assets/Power_BI.png', 'project44': 'assets/project44.png', 'Revenova': 'assets/Revenova.png', 'RMIS': 'assets/RMIS.png', 'Rose Rocket': 'assets/Rose_Rocket.png', 'RTS Financial': 'assets/RTS_Financial.png', 'Salesforce': 'assets/Salesforce.png', 'Samsara': 'assets/Samsara.png', 'ServiceNow': 'assets/ServiceNow.png', 'Slack': 'assets/Slack.png', 'Tai TMS': 'assets/Tai_TMS.png', 'TMW': 'assets/TMW.png', 'Triumph Financial': 'assets/Triumph_Financial.png', 'Truckstop': 'assets/Truckstop.png', 'Turvo': 'assets/Turvo.png', 'Workato': 'assets/Workato.png' };
      const lg = x => LOGO[x] ? `<span class="lgt"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#${LOGO[x][0]}" d="${LOGO[x][1]}"/></svg></span>` : LOGOI[x] ? `<span class="lgt"><img src="${LOGOI[x]}" alt="" width="15" height="15"></span>` : '';
      const sysList = l => `<div class="cols3">${l.map(c => `<div class="card"><h3>${c[0]}</h3><div class="pills">${c[1].map(x => `<span class="pill lp">${lg(x)}${x}</span>`).join('')}</div></div>`).join('')}</div>`;
      const VIS = { tms: visTms, edi: visEdi, tangle: visTangle };
      const srvPage = s => hero({ crumb: ['Services', 'services'], t: s.n, s: s.h, sec: ['All services', 'services'], pic: `<div class="log"><h3>Engagement snapshot<span>${s.n}</span></h3><div class="snap"><div><span>Deliverables</span><b>${s.del.join(', ')}</b></div><div><span>Typical timeline</span><b>${s.time}</b></div><div><span>Engagement model</span><b>${s.model}</b></div></div></div>` })
        + `<section class="band deep"><div class="wrap"><p class="mute" style="margin-bottom:12px;font-weight:500">Who it is for</p><p class="who">${s.who}</p></div></section>`
        + sec('How we deliver it', '', cards(s.how, [s.ic, 'flow', 'spark', 'shield']))
        + `<section class="band alt"><div class="wrap vis"><div><h2>${s.vt}</h2><p class="lead mute">${s.vs}</p></div><div>${VIS[s.vis]()}</div></div></section>`
        + `<section class="band"><div class="wrap"><h2>Why it matters</h2><p class="why">${s.why}</p></div></section>`
        + sec('Related services', '', `<div class="grid">${SRV.filter(x => x.id !== s.id).map(x => `<a class="card ac" href="#${x.id}">${ic(x.ic)}<h3>${x.n}</h3><p class="mute">${x.h}</p><span class="go">Explore service</span></a>`).join('')}</div>`, 'alt')
        + cta('Scope your project with us', 'Tell us what needs building or connecting. We will come back with an approach, a timeline and the right engagement model.');

      const srvCards = () => `<div class="grid">${SRV.map(x => `<a class="card ac" href="#${x.id}">${ic(x.ic)}<h3>${x.n}</h3><p class="mute">${x.h}</p><span class="go">Explore service</span></a>`).join('')}</div>`;

      let tmsTick = null;
      const initVis = () => {
        const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const d = document.getElementById('tmsdash');
        if (d) {
          const mods = [...d.querySelectorAll('.mod')], lab = document.getElementById('tmsn');
          const up = () => { if (!d.isConnected) { removeEventListener('scroll', up); return } const r = d.getBoundingClientRect(), vh = innerHeight; let n = rm ? 4 : Math.max(0, Math.min(4, Math.floor((vh - r.top) / (vh * .18)))); mods.forEach((m, i) => m.classList.toggle('in', i < n)); lab.textContent = n + ' of 4 modules live' };
          if (tmsTick) removeEventListener('scroll', tmsTick); tmsTick = up; addEventListener('scroll', up, { passive: true }); up()
        }
        const t = document.getElementById('tgl');
        if (t) {
          const bs = t.previousElementSibling.querySelectorAll('button'); const set = v => { t.classList.toggle('clean', v); bs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v == (v ? '1' : '0')))) };
          bs.forEach(b => b.addEventListener('click', () => set(b.dataset.v === '1')));
          const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { setTimeout(() => set(true), 1200); io.disconnect() } }, { threshold: .5 }); io.observe(t)
        }
      };

      /* ---------- home ---------- */


      const truckBand = (h = 150) => `<svg viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs><filter id="cs2" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#1b2a55" flood-opacity=".16"/></filter><linearGradient id="gRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:light-dark(#eef1f8,#18285e)"/><stop offset="1" style="stop-color:light-dark(#dfe5f1,#101e50)"/></linearGradient><radialGradient id="gTire" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#5b6890"/><stop offset="1" stop-color="#1e2a50"/></radialGradient><g id="ctruck"><ellipse cx="150" cy="104" rx="152" ry="10" fill="#1b2a55" opacity=".12"/><g filter="url(#cs2)"><rect x="-4" y="80" width="298" height="12" rx="6" fill="#9aa7c7"/><rect x="0" y="4" width="200" height="78" rx="12" style="fill:var(--cc,#f2652f)"/><path d="M22 14V72M40 14V72M58 14V72M76 14V72M94 14V72M112 14V72M130 14V72M148 14V72M166 14V72" stroke="#000" stroke-opacity=".12" stroke-width="5" stroke-linecap="round"/><path d="M22 14V72M40 14V72M58 14V72M76 14V72M94 14V72M112 14V72M130 14V72M148 14V72M166 14V72" stroke="#fff" stroke-opacity=".22" stroke-width="2" stroke-linecap="round" transform="translate(-3 0)"/><rect x="4" y="8" width="192" height="10" rx="5" fill="#fff" opacity=".35"/><rect x="182" y="14" width="10" height="58" rx="4" fill="#000" opacity=".1"/><rect x="206" y="18" width="86" height="66" rx="20" style="fill:var(--cab,#2c55d8)"/><rect x="210" y="22" width="78" height="14" rx="7" fill="#fff" opacity=".22"/><rect x="232" y="30" width="48" height="24" rx="10" fill="#d6e4ff"/><rect x="236" y="33" width="20" height="6" rx="3" fill="#fff" opacity=".8"/><rect x="278" y="62" width="16" height="10" rx="5" fill="#ffd9a8"/></g><g><circle cx="38" cy="96" r="17" fill="url(#gTire)"/><circle cx="78" cy="96" r="17" fill="url(#gTire)"/><circle cx="252" cy="96" r="17" fill="url(#gTire)"/><circle cx="38" cy="96" r="6" fill="#e6ebf7"/><circle cx="78" cy="96" r="6" fill="#e6ebf7"/><circle cx="252" cy="96" r="6" fill="#e6ebf7"/></g></g></defs><rect x="-4000" y="40" width="9440" height="110" class="road"/><rect x="-4000" y="40" width="9440" height="5" style="fill:light-dark(#fff,#24377a)"/><line class="lane" x1="-4000" y1="98" x2="5440" y2="98"/><g class="bt2"><g transform="translate(0 22) scale(-.5 .5)"><use href="#ctruck" style="--cc:#edad4f;--cab:#1c3fb5"/></g></g><g class="bt1"><g transform="translate(0 52) scale(.72)"><use href="#ctruck" style="--cc:#f2652f"/></g></g><g class="bt3"><g transform="translate(0 52) scale(.72)"><use href="#ctruck" style="--cc:#1368f6;--cab:#0b2a8a"/></g></g></svg>`;
      /* ---------- film (local videos in /Vids) ---------- */
      const VID = {
  "hero": "refresh/closing-freight.mp4",
  "problem": "refresh/problem.mp4",
  "engineering": "refresh/engineering.mp4",
  "night": "magnific_conventional-american-semi-tractor-pulls-out-of-the-dock_1lmUPmyr4r.mp4",
  "chapter-01": "refresh/chapter-01.mp4",
  "chapter-02": "refresh/chapter-02.mp4",
  "chapter-03": "refresh/chapter-03.mp4",
  "chapter-04": "refresh/chapter-04.mp4",
  "chapter-05": "refresh/chapter-05.mp4",
  "chapter-06": "refresh/chapter-06.mp4",
  "agent-mail2order": "refresh/agent-mail2order.mp4",
  "agent-docflow": "refresh/agent-docflow.mp4",
  "agent-pricing": "refresh/agent-pricing.mp4",
  "agent-loadflow": "refresh/agent-loadflow.mp4",
  "agent-invoiceflow": "refresh/agent-invoiceflow.mp4",
  "agent-trackflow": "refresh/agent-trackflow.mp4",
  "agent-voice": "refresh/agent-voice.mp4",
  "agent-chat": "refresh/agent-chat.mp4",
  "agent-rpa": "refresh/agent-rpa.mp4",
  "agent-custom": "refresh/agent-custom.mp4"
};
      const videoPositions = {"problem": "63% 50%", "engineering": "52% 50%", "chapter-01": "54% 50%", "chapter-02": "54% 50%", "chapter-03": "54% 50%", "chapter-04": "55% 50%", "chapter-05": "50% 50%", "chapter-06": "54% 50%", "agent-mail2order": "52% 50%", "agent-pricing": "52% 50%", "agent-voice": "52% 50%", "agent-trackflow": "55% 50%", "hero": "50% 50%"};
      const compactMedia = () => window.matchMedia('(max-width: 900px)').matches || Boolean(navigator.connection && navigator.connection.saveData);
      const vid = (k, cls = '', manual = false) => {
        const file = VID[k], fresh = file.startsWith('refresh/');
        const poster = fresh ? 'Vids/' + file.replace('.mp4','.webp') : 'Vids/' + file.replace('.mp4','.webp');
        const small = ' data-mobile="Vids/' + file.replace('.mp4','-mobile.mp4') + '"';
        const blend = ['hero','night','agent-invoiceflow','agent-mail2order','problem'].includes(k) ? ' data-blend=".8"' : '';
        const framing = videoPositions[k] ? ' style="object-position:' + videoPositions[k] + '"' : '';
        return `<video class="lv ${cls}" muted loop playsinline preload="none" poster="${poster}" data-src="Vids/${file}"${small}${framing}${blend}${manual ? ' data-manual="1"' : ''} aria-hidden="true" tabindex="-1"></video>`;
      };
      const mediaURL = (v, alternate = false) => {
        const d = v.dataset, small = compactMedia();
        return alternate ? (small && d.nextMobile ? d.nextMobile : d.nextSrc) : (small && d.mobile ? d.mobile : d.src);
      };
      const loadV = (v, eager = false) => {
        if (RM) return;
        if (eager) v.preload = 'auto';
        if (!v.getAttribute('src') && v.dataset.src) {
          v.preload = eager ? 'auto' : 'metadata';
          v.src = mediaURL(v);
          v.load();
        }
      };
      const safePlay = v => {
        if (RM) return Promise.resolve(false);
        try { return Promise.resolve(v.play()).then(() => true, () => false); }
        catch (_) { return Promise.resolve(false); }
      };
      const playV = v => { loadV(v, true); return safePlay(v); };

      /* Cinematic backgrounds: keep the outgoing frame on screen while the next
         video has decoded a real frame. No exposed end-of-file seek or poster flash. */
      const loops = new Map();
      const waitFrame = (v, cb) => {
        let done = false, frame = 0, timer = 0;
        const finish = () => {
          if (done) return; done = true;
          clearTimeout(timer);
          if (frame && v.cancelVideoFrameCallback) v.cancelVideoFrameCallback(frame);
          cb(v.readyState >= 2 && !v.paused);
        };
        if (v.requestVideoFrameCallback) frame = v.requestVideoFrameCallback(finish);
        timer = setTimeout(finish, 180);
        return () => {
          if (done) return; done = true; clearTimeout(timer);
          if (frame && v.cancelVideoFrameCallback) v.cancelVideoFrameCallback(frame);
        };
      };
      const setLayer = (v, opacity, z, seconds = 0) => {
        v.style.transition = seconds ? `opacity ${seconds}s linear` : 'none';
        v.style.zIndex = z;
        v.style.opacity = opacity;
      };
      const rewind = v => {
        v.pause();
        try { if (v.readyState >= 1) v.currentTime = 0; } catch (_) {}
      };
      const makeLoop = v => {
        const container = document.createElement('div');
        container.className = 'video-loop';
        container.setAttribute('aria-hidden','true');
        v.parentNode.insertBefore(container, v);
        container.append(v);
        const b = v.cloneNode(false);
        b.classList.remove('lv','hvid');
        b.classList.add('loop-buffer');
        for (const attr of ['autoplay','id','src','data-src','data-mobile','data-next-src','data-next-mobile']) b.removeAttribute(attr);
        b.muted = true; b.defaultMuted = true; b.playsInline = true; b.loop = false;
        b.preload = 'auto';
        container.append(b);
        v.muted = true; v.loop = false; v.preload = 'auto';
        loadV(v, true);
        b.src = mediaURL(v, Boolean(v.dataset.nextSrc)) || mediaURL(v);
        if (v.dataset.nextPoster) b.poster = v.dataset.nextPoster;
        b.load();
        setLayer(v, 1, 1); setLayer(b, 0, 0);
        const state = {
          root:v, container, active:v, next:b, running:false, visible:false,
          phase:'idle', raf:0, timer:0, cancelFrame:null, serial:0,
          blend: Number(v.dataset.blend || (v.dataset.nextSrc ? '.85' : '.65'))
        };
        loops.set(v,state);
        return state;
      };
      const finishHandoff = st => {
        const old = st.active, incoming = st.next;
        setLayer(incoming,1,1);
        setLayer(old,0,0);
        st.active=incoming; st.next=old;
        st.phase='idle'; st.timer=0;
        rewind(old);
      };
      const stopLoop = st => {
        st.running=false; st.serial++;
        cancelAnimationFrame(st.raf); st.raf=0;
        clearTimeout(st.timer); st.timer=0;
        if (st.cancelFrame) st.cancelFrame(); st.cancelFrame=null;
        if (st.phase === 'fade') finishHandoff(st);
        else if (st.phase !== 'idle') {
          setLayer(st.next,0,0); rewind(st.next); st.phase='idle';
        }
        st.active.pause(); st.next.pause();
      };
      const handoff = st => {
        if (st.phase !== 'idle' || !st.running || st.next.readyState < 2 || st.next.seeking) return;
        st.phase='arming';
        const serial = ++st.serial, incoming=st.next;
        setLayer(incoming,0,2);
        const abandon = () => {
          if (serial !== st.serial) return;
          setLayer(incoming,0,0); rewind(incoming); st.phase='idle';
        };
        safePlay(incoming).then(ok => {
          if (serial !== st.serial || !st.running) return;
          if (!ok) return abandon();
          st.cancelFrame = waitFrame(incoming, ready => {
            st.cancelFrame=null;
            if (serial !== st.serial || !st.running) return;
            if (!ready) return abandon();
            const remaining=st.active.duration-st.active.currentTime;
            const blend=Math.max(.12,Math.min(st.blend,remaining-.045));
            st.phase='fade';
            setLayer(incoming,1,2,blend);
            st.timer=setTimeout(() => {
              if (serial===st.serial && st.running) finishHandoff(st);
            },blend*1000+24);
          });
        });
      };
      const tickLoop = st => {
        if (!st.running) return;
        if (!st.root.isConnected) { stopLoop(st); loops.delete(st.root); vIO.unobserve(st.root); return; }
        const a=st.active, remaining=a.duration-a.currentTime;
        if (st.phase==='idle' && Number.isFinite(remaining) &&
            remaining <= st.blend+.60 && a.currentTime > .4) handoff(st);
        st.raf=requestAnimationFrame(()=>tickLoop(st));
      };
      const startLoop = st => {
        if (RM || document.hidden || !st.visible || st.running) return;
        st.running=true;
        safePlay(st.active);
        st.raf=requestAnimationFrame(()=>tickLoop(st));
      };
      const pruneLoops = () => {
        for (const [v, st] of loops) if (!v.isConnected) {
          stopLoop(st); vIO.unobserve(v); loops.delete(v);
          st.active.removeAttribute('src'); st.next.removeAttribute('src');
          st.active.load(); st.next.load();
        }
      };
      const vIO = new IntersectionObserver(es => es.forEach(e => {
        const v=e.target;
        if (RM) return;
        if (e.isIntersecting && v.isConnected) {
          const st=loops.get(v)||makeLoop(v); st.visible=true; startLoop(st);
        } else {
          const st=loops.get(v);
          if(st){st.visible=false;stopLoop(st);}
        }
      }), {rootMargin:'150px 0px'});
      const watchV = root => {
        if (!root || RM) return;
        pruneLoops();
        root.querySelectorAll('video.lv:not([data-manual]),video.hvid').forEach(v => vIO.observe(v));
      };
      document.addEventListener('visibilitychange',()=> {
        pruneLoops();
        for(const st of loops.values()) document.hidden ? stopLoop(st) : startLoop(st);
      });
      const agName = id => (AG.find(a => a.id === id) || PLAT.find(p => p.id === id) || { n: id }).n;
      const agMark = (a, c = '') => `<span class="agm ${c}">${svgIc(a.ic)}</span>`;

      /* ---------- orchestration map ---------- */
      const OFL = [
        ['Email arrives', 'Trigger', 'A rate con lands in the dispatch inbox', 'spark'],
        ['Mail2Order Agent', 'AI agent', 'Reads the email and creates the order', 'clip', 'order-creator'],
        ['DocFlow Agent', 'AI agent', 'Pulls 31 fields from the rate con', 'scan', 'document-reader'],
        ['Guardrail check', 'Rule', 'Is the margin inside your limits?', 'shield', 'guardrail-engine'],
        ['LoadFlow Agent', 'AI agent', 'Posts the load and books the best carrier', 'truck', 'capacity-matcher'],
        ['TrackFlow Agent', 'AI agent', 'Tracks it to delivery and flags delays', 'pin', 'shipment-tracking']
      ];
      const oflNode = (n, k, extra = '') => { const tag = n[4] ? 'a' : 'div', href = n[4] ? ` href="#${n[4]}"` : ''; return `<${tag}${href} class="ofl-n${extra}" data-k="${k}" style="--o:${k === 6 ? 7 : k * 2}"><span class="ofl-ic">${svgIc(n[3])}</span><small>${n[1]}</small><b>${n[0]}</b><span class="ofl-d">${n[2]}</span></${tag}>` };
      const oflHTML = () => `<div class="ofl" id="ofl"><div class="ofl-top"><span class="mono">Load intake workflow</span><span class="live"><span class="pulse"></span>live</span></div><div class="ofl-grid">${OFL.map((n, i) => oflNode(n, i)).join('')}${oflNode(['Ops approval', 'Human in the loop', 'If not, a manager approves in one tap', 'eye'], 6, ' hold')}</div></div>`;
      const oflFeat = () => `<div class="ofl-feat">${[['spark', 'Starts on its own', 'An email, a call or a status change kicks it off.'], ['shield', 'People stay in charge', 'Risky calls wait for a one-tap approval.'], ['flow', 'Never drops the ball', 'Retries safely and never duplicates work.']].map(f => `<div>${ic(f[0])}<span><b>${f[1]}</b><small>${f[2]}</small></span></div>`).join('')}</div>`;
      const RUN = [['08:58:00', 'Order arrives in dispatch inbox'], ['08:58:19', 'DocFlow Agent extracts 31 fields'], ['08:58:31', 'Load validated against TMS rules'], ['08:58:45', 'Pricing engine sends quote'], ['09:05:00', 'Voice Agent confirms carrier'], ['09:08:40', 'Policy exception, approver notified'], ['09:09:00', 'Approved and synced to TMS']];
      const runHTML = () => `<div class="log run" id="run"><h3>Run R-20931<span>Load L-48291</span></h3><div class="bar2"><i></i></div><ol>${RUN.map(r => `<li><time>${r[0]}</time><span>${r[1]}</span><span class="st run">Queued</span></li>`).join('')}</ol><div class="sum">Quote in 45 s · approved in 11 min</div></div>`;
      const callHTML = () => `<div class="call"><div class="ch"><span class="av">${svgIc('phone')}</span><div><b>Voice Agent</b><span>Calling Prairie Line Freight · L-48291</span></div><div class="wave">${Array.from({ length: 14 }, (_, i) => `<i style="animation-delay:${(i % 7) * -.13}s"></i>`).join('')}</div></div><div class="msgs" id="msgs"></div></div>`;
      const ENT = [['Orders', 'doc'], ['Drivers', 'eye'], ['Carriers', 'truck'], ['Stops', 'clock'], ['Equipment', 'plug'], ['Customers', 'chat']];
      const orbit = (core, outer, inner, R1 = 46, R2 = 28) => `<div class="orb"><div class="ring"></div>${inner ? '<div class="ring r2"></div>' : ''}
<div class="spin">${outer.map((e, i) => { const a = i * 360 / outer.length; return `<div class="spoke" style="width:${R1}%;transform:rotate(${a}deg)"></div>` }).join('')}${outer.map((e, i) => { const a = (i * 360 / outer.length) * Math.PI / 180; return `<div class="sat" style="left:${50 + R1 * Math.cos(a)}%;top:${50 + R1 * Math.sin(a)}%"><div class="lbl up"><span class="bx">${e[2] || svgIc(e[1])}</span>${e[0]}</div></div>` }).join('')}</div>
${inner ? `<div class="spin rev">${inner.map((e, i) => { const a = (i * 360 / inner.length + 30) * Math.PI / 180; return `<div class="sat" style="left:${50 + R2 * Math.cos(a)}%;top:${50 + R2 * Math.sin(a)}%"><div class="lbl up"><span class="bx">${e[2] || svgIc(e[1])}</span>${e[0]}</div></div>` }).join('')}</div>` : ''}
<div class="core">${core}</div></div>`;
      const TK = [['14:00:58', 'ag', 'agent', 'tms sync · L-48277 pushed, 0 conflicts'], ['14:00:41', 'dm', 'domain', 'stop 2 Dallas TX · delivered on schedule'], ['14:00:22', 'wf', 'workflow', 'morning check calls · 38 of 42 drivers reached'], ['13:59:57', 'vc', 'voice', 'call to driver M. Torres · ETA updated +40 min'], ['13:59:31', 'ag', 'agent', 'invoice audit · $150 detention on L-48265 held for AP'], ['13:59:03', 'dm', 'domain', 'movement MV-1104 · in transit to delivered'], ['13:58:40', 'wf', 'workflow', 'load intake pipeline · run completed in 4 s'], ['13:58:12', 'ag', 'agent', 'document processing · POD matched to L-48231'], ['13:57:49', 'vc', 'voice', 'carrier call · booked at $2,200'], ['13:57:20', 'dm', 'domain', 'EDI 214 sent · acknowledged by partner'], ['13:56:58', 'wf', 'workflow', 'billing packet · 12 AR invoices ready'], ['13:56:31', 'ag', 'agent', 'shipment tracking · delay risk flagged on L-48291']];
      const tickHTML = () => { const l = TK.map(t => `<li><time>${t[0]}</time><em class="${t[1]}">${t[2]}</em><span>${t[3]}</span></li>`).join(''); return `<div class="tick"><div class="th"><span class="mono">Activity · all domains</span><span style="color:#0a8f4e;font-weight:500;display:flex;align-items:center"><span class="pulse"></span>streaming</span></div><div class="tb"><ul>${l}${l}</ul></div></div>` };
      const lsCore = `<img src="assets/svg/logo.svg" width="34" height="34" alt="" aria-hidden="true" style="display:block;margin:0 auto 6px"><b>Logistics Studio</b><span>One freight model</span>`;
      const tc = t => t.split(' ').map((w, i) => i && ['and', 'of', 'the', 'in', 'to'].includes(w) ? w : w[0].toUpperCase() + w.slice(1)).join(' ');
      const fleet = () => `<div class="fleet2">${GROUPS.map(g => `<div class="fgp"><h4>${tc(g)}</h4>${AG.filter(a => a.g === g).map(a => `<a class="fa" href="#${a.id}" aria-label="Explore ${a.n}"><span class="ic">${svgIc(a.ic)}</span><span class="ft2"><b>${a.n}</b><small>${a.d}</small></span><span class="arr">${svgIc('arrow')}</span></a>`).join('')}</div>`).join('')}<a class="fgp fall2" href="#agents"><h4>The Full Fleet</h4><b>Compare All Ten Agents</b><small>One freight model, shared guardrails and approvals.</small><span class="arr">${svgIc('arrow')}</span></a></div>`;
      const ISTACK = [
        ['Tools & data', 0, 0, [['MCP tools', 'Model Context Protocol (MCP)'], ['Chat', 'WhatsApp'], ['Data', 'Snowflake']].map(x => `${lg(x[1])}<span>${x[0]}</span>`)],
        ['Systems & channels', 44, 0, [['TMS', 'truck'], ['Email', 'chat'], ['Phone', 'phone'], ['Cloud storage', 'doc'], ['CRM and ERP', 'chart'], ['EDI', 'flow'], ['External APIs', 'plug']].map(x => `<span class="lgt">${svgIc(x[1])}</span><span>${x[0]}</span>`)],
        ['Platforms', 0, 46, ['McLeod', 'MercuryGate', 'Turvo', 'DAT', 'Truckstop', 'Samsara', 'Motive', 'project44', 'Outlook', 'Gmail', 'Slack', 'Salesforce', 'NetSuite', 'Snowflake'].map(n => `${lg(n)}<span>${n}</span>`)]
      ];
      const intOrbit = () => `<div class="istack-wrap"><div class="istack-hub" aria-hidden="true"><div class="istack-glow"></div><div class="istack-ripple"></div><div class="istack-ripple r2"></div><div class="istack-ripple r3"></div><div class="istack-mark"><img src="assets/svg/logo.svg" width="50" height="50" alt=""></div></div><div class="istack" id="istack">${ISTACK.map((r, i) => { const items = r[3].map((h, j) => `<span class="istack-item" style="--i:${j}">${h}</span>`).join(''); const body = r[2] ? `<div class="istack-track">${items}${items}</div>` : items; return `<div class="istack-row${i === 0 ? ' on' : ''}${r[2] ? '' : ' wraprow'}" style="--ml:${r[1]}px;--sp:${r[2]}s"><div class="istack-cat"><span class="plus">+</span><span>${r[0]}</span></div><div class="istack-logos${r[2] ? '' : ' wrapitems'}">${body}</div></div>` }).join('')}</div></div>`;
      const NAMED = ['McLeod', 'MercuryGate', 'Turvo', 'DAT', 'Truckstop', 'Samsara', 'Motive', 'project44', 'Outlook', 'Gmail', 'Slack', 'Salesforce', 'NetSuite', 'Snowflake'];
      const iniT = n => { const c = n.replace(/[^A-Z0-9]/g, ''); return c.length >= 2 ? c.slice(0, 2) : n.slice(0, 2) };
      const lchip = n => { const l = lg(n); return `<span class="lc">${l || `<span class="ini">${iniT(n)}</span>`}${n}</span>` };
      const hubHTML = () => {
        const all = [...new Set(INT.flatMap(i => i.sys.flatMap(s => s[1])))].filter(n => !NAMED.includes(n) && !/^(REST|Webhooks|OAuth 2.0|IMAP|SMTP|Calling|SMS|Call recording|Live transcription|Your own numbers|Web chat)$/.test(n));
        const rows = [NAMED.concat(all.slice(0, 6)), all.slice(6, 24), all.slice(24)].filter(r => r.length);
        return `<div class="hub">${rows.map((r, i) => `<div class="hub-row${i % 2 ? ' r' : ''}"><div>${r.map(lchip).join('')}${r.map(lchip).join('')}</div></div>`).join('')}<div class="hub-core"><img src="assets/svg/logo.svg" width="38" height="38" alt=""><b>Logistics Studio</b><span>One freight model</span></div></div><div class="hub-fam">${[['TMS', 'truck'], ['Email', 'chat'], ['Phone', 'phone'], ['Cloud storage', 'doc'], ['CRM and ERP', 'chart'], ['EDI', 'flow'], ['External APIs', 'plug'], ['MCP tools', 'puzzle']].map(x => `<span class="hchip">${svgIc(x[1])}${x[0]}</span>`).join('')}</div>`
      };
      const PROB = [
        ['Tenders lost in the inbox', 'Missed loads, lost revenue', 'clip'],
        ['Same lane, three different prices', 'Margin leaks on every quote', 'tag'],
        ['Load boards need a full-time operator', 'Hours of rep time, slower coverage', 'truck'],
        ['Carrier invoices paid unchecked', 'Overpayments and disputes', 'doc'],
        ['Billing stuck waiting on paperwork', 'Cash tied up for days', 'scan'],
        ['“Where’s my load?” all day', 'Service teams buried in calls', 'phone']
      ];
      const STORY = [
        ['chapter-01', '08:58:00', 'An order lands in the inbox.', 'Someone retypes it into the TMS, field by field.', 'Mail2Order Agent reads the email and builds the load in seconds.', ['order-creator', 'document-reader'], 'Order L-48291 created · 0 fields typed'],
        ['chapter-02', '08:58:45', 'The customer wants a price. Now.', 'The quote depends on who is at the desk and what they remember.', 'The pricing engine quotes from your lane history, inside your margin rules.', ['rate-negotiator'], 'Quote sent in 45 s · 12% margin'],
        ['chapter-03', '09:05:00', 'The load needs a truck.', 'Hours on load boards and rounds of phone tag.', 'LoadFlow Agent ranks compliant carriers. The Voice Agent calls and books the best one.', ['capacity-matcher', 'voice-assistant'], 'Carrier booked at $2,200'],
        ['chapter-04', '09:09:00', 'A judgment call comes up.', 'It waits in someone’s inbox until it is too late.', 'Agents pause and ask the right person. One tap to approve, and the work carries on.', ['guardrail-engine'], 'Approved by ops in one tap'],
        ['chapter-05', '18:12:00', 'The freight is delivered.', 'Customers call asking where it is. The POD goes missing.', 'After pickup and road transit, TrackFlow Agent confirms delivery. DocFlow Agent files the signed POD as soon as it arrives.', ['shipment-tracking', 'document-reader'], 'POD matched · billing packet ready'],
        ['chapter-06', '18:20:00', 'The load is closed. The invoice is already sent.', 'Carrier bills get paid unchecked while customer invoices wait.', 'InvoiceFlow Agent audits every bill and sends a clean invoice the same day.', ['invoice-processing'], '$150 overcharge caught · invoice sent']
      ];
      const storyHTML = () => `<section class="story" id="how-it-works"><div class="wrap"><div class="hd2 story-hd"><span class="mono">How it gets solved</span><h2 class="h2l">Follow one load.<br>Watch the busywork disappear.</h2><p class="lead">Six moments every freight team knows, and what changes when agents take the routine work. Illustrative journey · local time (24-hour clock).</p></div>
<div class="story-grid"><div class="story-stage"><div class="story-frame"><video aria-hidden="true" class="lv sv on story-film" data-manual="1" data-mobile="Vids/refresh/story-film-mobile.mp4" data-src="Vids/refresh/story-film.mp4" muted playsinline poster="Vids/refresh/story-film.webp" preload="metadata" tabindex="-1"></video><div class="story-shade"></div><div class="story-product" aria-label="Illustrative workflow visualization"><div class="sp-top"><span class="sp-brand"><img src="assets/svg/logo.svg" alt="" width="18" height="18"/><span class="sp-wordmark"><b>Logistics</b><span>Studio</span></span></span><span class="sp-demo">WORKFLOW</span></div><div class="sp-content" id="storyProduct"></div><div class="sp-progress" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="story-time"><span id="stime">${STORY[0][1]}</span><small>Load L-48291</small></div><div class="story-hud"><span class="pulse"></span><span id="shud">${STORY[0][6]}</span></div><div class="story-dots">${STORY.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div></div>
<div class="story-ch">${STORY.map((s, i) => `<article class="sc${i ? '' : ' on'}" data-i="${i}"><span class="sc-n">0${i + 1}<em>${s[1]}</em></span><h3>${s[2]}</h3><p class="sc-b"><span>Before</span>${s[3]}</p><p class="sc-a"><span>Now</span>${s[4]}</p><div class="sc-ag">${s[5].map(id => `<a href="#${id}">${agName(id)} ${AR}</a>`).join('')}</div></article>`).join('')}</div></div>
<div class="story-sum">${[['0', 'fields retyped'], ['45 s', 'from order to quote'], ['1 tap', 'human approval'], ['Same day', 'invoice out the door']].map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></div></section>`;
      const fleetGrid = () => `<div class="fgrid">${AG.map((a, i) => `<a class="fg" href="#${a.id}" style="--i:${i}">${agMark(a)}<b>${a.n}</b><span class="fg-x">Explore <span class="fg-arr">${svgIc('arrow')}</span></span></a>`).join('')}</div>`;
      const homeRest = () => `<section class="band prob2"><div class="wrap prob2-in"><div class="prob2-media">${vid('problem', 'pv')}<div class="prob2-cap"><span class="mono">Monday, 8:00 AM</span><b>Every load still starts with someone retyping an email.</b></div></div><div><span class="mono">The problem</span><h2 class="h2l" style="margin-top:10px">Logistics ops is drowning<br>in manual work</h2><p class="lead mute">Tenders, quotes, invoices and PODs still arrive as emails and PDFs. People key them in by hand before anything moves.</p><div class="prob2-list">${PROB.map((p, i) => `<div class="pb"><span class="pb-i">${svgIc(p[2])}</span><div><b>${p[0]}</b><span class="pb-c"><em>Impact</em>${p[1]}</span></div></div>`).join('')}</div></div></div></section>`
        + storyHTML()
        + `<section class="band alt orch"><div class="wrap"><div class="hd2"><span class="mono">Orchestration</span><h2 style="margin-top:10px">Logistics Studio Orchestrates Every Workflow</h2><p class="lead mute">Agents hand work to each other like a well-run team. You set the rules, and people step in only where it counts.</p></div>${oflHTML()}${oflFeat()}</div></section>`
        + `<section class="band fleet3"><div class="wrap"><div class="hd2 fleet3-hd"><span class="mono">The agent fleet</span><h2 style="margin-top:10px">Ten agents. One shared mission.</h2><p class="lead mute">Each one owns a job your team does by hand today.</p></div>${fleetGrid()}<p class="fleet3-all"><a class="btn s ar" href="#agents">Compare all agents${AR}</a></p></div></section>`
        + `<section class="nightb"><div class="nb-bg">${vid('night', 'nbv')}<div class="nb-sh"></div></div><div class="wrap"><span class="mono">Around the clock</span><h2>Freight never sleeps.<br>Neither does Logistics Studio.</h2><p class="lead">The 2 AM check call, the Saturday rate con, the driver stuck at a dock three time zones away. Agents handle them as they happen, and your team reads about it in the morning.</p><div class="nb-stats">${[['24/7', 'Every channel covered'], ['Seconds', 'From email to order'], ['1 tap', 'For every judgment call'], ['Every action', 'Recorded and traceable']].map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div></div></section>`
        + `<section class="band srv2"><div class="wrap srv2-in"><div class="srv2-media">${vid('engineering', 'sv2v')}<div class="srv2-tag"><span class="mono">Engineering services</span></div></div><div><span class="mono">Beyond the agents</span><h2 style="margin-top:10px">Engineers who already speak freight</h2><p class="lead mute">Custom TMS modules, EDI programmes and integrations that connect your core systems into one flow of data.</p><div class="srv2-list">${SRV.map(x => `<a href="#${x.id}"><span class="agm sm">${svgIc(x.ic)}</span><span><b>${x.n}</b><small>${x.h}</small></span><span class="fg-arr">${svgIc('arrow')}</span></a>`).join('')}</div></div></div></section>`
        + `<section class="band gridbg"><div class="wrap" style="text-align:center"><div class="hd2" style="margin-inline:auto"><span class="mono">Integrations</span><h2 style="margin-top:10px">Plugged Into the Stack You Already Run</h2><p class="lead mute" style="margin-inline:auto">No rip and replace. Logistics Studio works through your TMS, ERP, EDI, email, phones and cloud storage, and reaches anything else through APIs and MCP tools.</p></div>${hubHTML()}<a class="btn s ar" style="color:var(--blue2);margin-top:32px" href="#integrations">See all integrations${AR}</a></div></section>`
        + demoBlock('See Your Freight, Orchestrated');

      const demoBlock = t => `<section class="band cta dvid" style="text-align:left" id="demo"><div class="dv-bg">${vid('hero', 'dvv')}<div class="dv-sh"></div></div><div class="wrap split"><div><span class="mono">Get in touch</span><h2 style="margin-top:10px">${t}</h2><p class="lead" style="margin-inline:0">In thirty minutes we will:</p><ul class="dv-list"><li>Walk through the platform live on freight like yours</li><li>Review the systems you would connect</li><li>Scope a focused pilot around one costly process</li></ul></div><form class="demo card" style="color:var(--ink)" novalidate><label>Full name<input name="n" autocomplete="name" required></label><label>Work email<input name="e" type="email" autocomplete="email" required></label><label>Company<input name="c" autocomplete="organization" required></label><label>What would you automate first?<textarea name="w" rows="3"></textarea></label><button class="btn p ar" type="submit">Get In Touch${AR}</button><div class="msg" role="status"></div></form></div></section>`;

      /* ---------- agent page illustrations ---------- */
      const rtHTML = () => `<div class="rt2" id="rt2"><div class="lc-top"><span class="mono">Load L-48291 · on the move</span><span class="lc-st"><span class="pulse"></span><span id="rtst">Tendered</span></span></div><div class="rt-wrap"><div class="rt-in"><svg viewBox="0 0 600 170" class="rt-svg" aria-hidden="true"><path id="rtp" d="M30 95 C110 20 170 150 250 95 S390 30 450 85 S540 140 572 70" fill="none" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/><path id="rtq" d="M30 95 C110 20 170 150 250 95 S390 30 450 85 S540 140 572 70" fill="none" stroke="url(#rtg)" stroke-width="10" stroke-linecap="round"/><path d="M30 95 C110 20 170 150 250 95 S390 30 450 85 S540 140 572 70" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="8 10" opacity=".9"/><defs><linearGradient id="rtg" x1="0" x2="1"><stop offset="0" stop-color="#1368f6"/><stop offset="1" stop-color="#f2652f"/></linearGradient></defs><g id="rtstops"></g><g id="rttruck"><g transform="scale(1.35)"><rect x="-17" y="-11" width="22" height="16" rx="4" fill="#f2652f"/><rect x="6" y="-7" width="12" height="12" rx="3" fill="#1c3fb5"/><rect x="9" y="-5" width="6" height="4" rx="1.5" fill="#d6e4ff"/><circle cx="-10" cy="7" r="3.6" fill="#1e2a50"/><circle cx="12" cy="7" r="3.6" fill="#1e2a50"/></g></g></svg><div id="rtlabels"></div></div></div></div>`;
      const trackVis = () => `<div class="tv"><div>${orbit('<span style="display:block;margin-bottom:4px;color:var(--blue2)">' + svgIc('truck') + '</span><b>Load</b><span>L-48291</span>', ENT)}</div><div>${rtHTML()}<div class="tv-eta">${[['Planned arrival', '17:30'], ['Predicted ETA', '18:40'], ['Risk', 'High · weather and driver hours'], ['Action', 'Customer and dispatch notified']].map((r, i) => `<div class="${i === 2 ? 'risk' : ''}"><small>${r[0]}</small><b>${r[1]}</b></div>`).join('')}</div></div></div>`;
      const docVis = () => { const F = [['Shipper', 'Midwest Foods Co.'], ['Consignee', 'Lone Star Grocers'], ['Pickup', 'Kansas City, MO'], ['Delivery', 'Dallas, TX'], ['Pieces', '22 of 22'], ['Signed', 'Yes · 18:12']]; return `<div class="dv"><div class="dv-doc"><div class="dv-h"><b>Proof of delivery</b><span>L-48291</span></div>${F.map((f, i) => `<div class="dv-r" style="--i:${i}"><small>${f[0]}</small><span>${f[1]}</span></div>`).join('')}<div class="dv-sig">J. Ramirez</div><div class="dv-scan"></div></div><div class="dv-arrow">${svgIc('arrow')}</div><div class="dv-out"><div class="dv-oh">${agMark({ ic: 'scan' }, 'sm')}<b>Read by DocFlow Agent</b></div>${F.map((f, i) => `<div class="dv-o" style="--i:${i}"><small>${f[0]}</small><b>${f[1]}</b><i>✓</i></div>`).join('')}<div class="dv-ok">Filed to load L-48291 · billing packet ready</div></div></div>` };
      const quoteVis = () => `<div class="qv"><div class="qv-lane"><span class="mono">Spot tender · dry van</span><h3>Chicago, IL <span>→</span> Atlanta, GA</h3><small>716 miles · pickup tomorrow 07:00</small></div><div class="qv-bars">${[['Your lane history', '$2,580', 78], ['Market signal', '$2,690', 86], ['Contract floor', '$2,450', 64]].map((b, i) => `<div class="qv-b" style="--w:${b[2]}%;--i:${i}"><span>${b[0]}</span><i><em></em></i><b>${b[1]}</b></div>`).join('')}</div><div class="qv-res"><div><small>Quoted</small><b>$2,640</b></div><div><small>Carrier cost</small><b>$2,310</b></div><div><small>Margin</small><b class="ok">12.5%</b></div></div><div class="qv-ok">${svgIc('spark')} Quote sent in 45 seconds, inside margin policy</div></div>`;
      const carrierVis = () => { const C = [['Prairie Line Freight', 92, 'Booked'], ['Red River Transport', 88, ''], ['Bluegrass Haulers', 81, ''], ['Summit Carriers', 74, ''], ['Coastal Dry Van', 0, 'Not compliant']]; return `<div class="cv"><div class="cv-top"><span class="mono">Load L-50117 · Kansas City → Dallas</span><span class="live"><span class="pulse"></span>covering</span></div>${C.map((c, i) => `<div class="cv-r${c[1] ? '' : ' bad'}${c[2] === 'Booked' ? ' win' : ''}" style="--i:${i};--w:${c[1]}%"><span class="cv-rk">${i + 1}</span><b>${c[0]}</b><span class="cv-bar"><i></i></span><span class="cv-p">${c[1] ? c[1] + '% fit' : '—'}</span><span class="cv-s">${c[2] || 'Compliant'}</span></div>`).join('')}<div class="cv-sum">14 carriers ranked · 11 compliant · covered in 38 min</div></div><div class="cv-road">${truckBand()}</div>` };
      const matchVis = () => { const R = [['Linehaul', '$2,200', 'Delivered 18:12', '$2,200', 0], ['Detention', 'Not approved', 'No wait logged', '$150', 1], ['Total', '$2,200', 'Signed, 22 of 22', '$2,350', 1]]; return `<div class="mv"><div class="mv-h"><span></span><span>Rate con</span><span>Signed POD</span><span>Carrier invoice</span></div>${R.map((r, i) => `<div class="mv-r${r[4] ? ' x' : ''}" style="--i:${i}"><b>${r[0]}</b><span data-l="Rate con">${r[1]}</span><span data-l="POD">${r[2]}</span><span data-l="Invoice">${r[3]} <em>${r[4] ? '✗' : '✓'}</em></span></div>`).join('')}<div class="mv-res"><span class="st hold">Held</span><div><b>+$150 detention not on the rate con</b><small>Routed to AP for review · INV-88412 · L-48291</small></div></div></div>` };
      const chatVis = () => `<div class="call chatv"><div class="ch"><span class="av">${svgIc('chat')}</span><div><b>Chat Assistant</b><span>SMS · web chat · email</span></div></div><div class="msgs st-msgs">${[['c', 'Driver · SMS', 'Arrived at shipper, door 14.'], ['a', 'Agent', 'Thanks Marco. Checked in for L-48291 and the dock is notified. Load ready in about 20 min.'], ['c', 'Customer · chat', 'Can we move delivery to Thursday?'], ['a', 'Agent', 'Thursday 8 to 10 AM is open at Lone Star DC. Appointment and carrier updated.'], ['t', '', 'Appointment updated · TMS synced · no handoff needed']].map((m, i) => `<div class="mg ${m[0]}" style="animation-delay:${i * .5}s">${m[1] ? `<small>${m[1]}</small>` : ''}${m[2]}</div>`).join('')}</div></div>`;
      const customVis = () => `<div class="cu">${orbit('<span style="display:block;margin-bottom:4px;color:var(--blue2)">' + svgIc('puzzle') + '</span><b>Your agent</b><span>Claims intake</span>', [['Triggers', 'spark'], ['Knowledge', 'doc'], ['Guardrails', 'shield'], ['Approvals', 'eye'], ['Your systems', 'plug'], ['Traces', 'clock']])}</div>`;
      const AGX = {
        'order-creator': { v: 'agent-mail2order', pr: ['Tenders lost in the inbox', 'Shipper requests arrive as emails, PDFs and spreadsheets. Someone has to retype every one, and the one keyed in last is the one you lose.', 'Missed loads and lost revenue'], vt: 'Watch a rate con become a load', vs: 'One email in, one booked load out, with a single human approval along the way.', vis: () => runHTML() },
        'document-reader': { v: 'agent-docflow', pr: ['Billing stuck waiting on paperwork', 'A missing POD or an unreadable BOL holds the invoice. Teams dig through emails and phone photos to find it.', 'Cash tied up for days'], vt: 'From a phone photo to a filed document', vs: 'DocFlow Agent reads the page, checks every field and files it against the right load.', vis: docVis },
        'rate-negotiator': { v: 'agent-pricing', pr: ['Same lane, three different prices', 'Quotes depend on who is at the desk and what they remember about the lane. Slow answers lose the tender.', 'Margin leaks on every quote'], vt: 'A priced tender in under a minute', vs: 'Lane history, market signals and your margin rules, weighed on every quote.', vis: quoteVis },
        'capacity-matcher': { v: 'agent-loadflow', pr: ['Load boards need a full-time operator', 'Posting, refreshing and searching across boards takes hours every day, and good carriers get missed.', 'Hours of rep time, slower coverage'], vt: 'The right carrier, ranked and booked', vs: 'Every carrier scored on lane fit, history and compliance before anyone picks up a phone.', vis: carrierVis },
        'invoice-processing': { v: 'agent-invoiceflow', pr: ['Carrier invoices paid unchecked', 'Detention, lumper and accessorial charges that were never approved slip through and get paid.', 'Overpayments and disputes'], vt: 'Three documents. One honest invoice.', vs: 'Every carrier bill is matched against the rate con and the signed POD before it is paid.', vis: matchVis },
        'shipment-tracking': { v: 'agent-trackflow', pr: ['“Where’s my load?” all day', 'Customers call reps, reps call carriers, and delays surface after the delivery window is already missed.', 'Service teams buried in calls'], vt: 'Every load, every mile, every stage', vs: 'Loads, stops, carriers and drivers on one live model, with delays predicted before they happen.', vis: trackVis },
        'voice-assistant': { v: 'agent-voice', pr: ['Phones that never stop ringing', 'Carrier offers, driver check calls and customer questions eat the day, and after-hours calls go to voicemail.', 'Missed coverage, slow answers'], vt: 'Listen in on a booking call', vs: 'The Voice Agent negotiates inside your limits and writes the outcome back to your TMS.', vis: () => callHTML() },
        'messaging-assistant': { v: 'agent-chat', pr: ['Every channel, all at once', 'Drivers text, customers chat and carriers email, and each message waits for a free coordinator.', 'Slow replies, lost context'], vt: 'Answers with the full picture', vs: 'The Chat Assistant knows the load, the customer and your rules, and acts on them.', vis: chatVis },
        'portal-navigator': { v: 'agent-rpa', pr: ['Swivel-chair portal work', 'Teams log in to dozens of shipper and carrier portals with no API, just to pull tenders and upload documents.', 'Hours of clicks, missed tenders'], vt: 'Every click, traced', vs: 'Portal work runs on schedule, and every action lands in one activity stream.', vis: () => tickHTML() },
        'custom-agent': { v: 'agent-custom', pr: ['The process no software fits', 'Every operation has a workflow that off-the-shelf tools ignore, so it stays manual.', 'Manual work that never goes away'], vt: 'Built from the same building blocks', vs: 'Your agent shares the triggers, knowledge, guardrails and traces the rest of the fleet runs on.', vis: customVis }
      };

      /* ---------- pages ---------- */
      const agentPage = a => { const x = AGX[a.id] || {}; return `<section class="aghero"><div class="aghero-bg">${x.v ? vid(x.v, 'agv') : ''}<div class="aghero-sh"></div></div><div class="wrap"><div><a class="crumb" href="#agents">← All agents</a><div class="ag-id">${agMark(a, 'lg')}<span class="mono">${a.g}</span></div><h1>${a.n}</h1><p class="lead">${a.t}</p><ul class="agb">${a.b.map(b => `<li>${b}</li>`).join('')}</ul><div class="row"><a class="btn p ar" href="#book-a-demo">See it on your freight${AR}</a>${x.vis ? `<button type="button" class="btn s ghost ar" data-scroll="ag-see">Watch it work${AR}</button>` : ''}</div></div><div class="log agout"><h3>${a.n}<span>Sample output</span></h3><ol>${a.out.map(o => `<li><time>${o[0]}</time><span></span><span style="white-space:nowrap">${o[1]}</span></li>`).join('')}</ol></div></div></section>`
        + (x.pr ? `<section class="band agprob"><div class="wrap agprob-in"><div><span class="mono">The problem</span><h2 style="margin-top:10px">${x.pr[0]}</h2></div><div><p class="lead">${x.pr[1]}</p><p class="agcost"><span>Impact</span>${x.pr[2]}</p></div></div></section>` : '')
        + (x.vis ? `<section class="band alt agsee" id="ag-see"><div class="wrap"><div class="hd2"><span class="mono">See it work</span><h2 style="margin-top:10px">${x.vt}</h2><p class="lead mute">${x.vs}</p></div><div class="agvis">${x.vis()}</div></div></section>` : '')
        + sec('Three ways in, one result', '', `<div class="flow"><div class="ins">${a.ins.map(i => `<div class="card"><h3>${i[0]}</h3><p class="mute">${i[1]}</p></div>`).join('')}</div><svg class="arrow" width="48" height="24" viewBox="0 0 48 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M2 12h42M34 3l10 9-10 9"/></svg><div class="out"><h3>${a.out[0][1]}</h3><dl>${a.out.slice(1).map(o => `<dt>${o[0]}</dt><dd>${o[1]}</dd>`).join('')}</dl></div></div>`)
        + sec(`What ${a.n} handles`, '', cards(a.caps, [a.ic, 'spark', 'flow', 'shield']), 'alt')
        + sec('What comes in, what goes out', 'Examples, not a complete list.', `<div class="cols3">${a.io.map(c => `<div class="card"><h3>${c[0]}</h3><ul>${c[1].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`)
        + sec('What changes for your team', '', cards(a.oc), 'alt')
        + sec('Works alongside', '', `<div class="fgrid sm">${AG.filter(x => x.g === a.g && x.id !== a.id).concat(AG.filter(x => x.g !== a.g).slice(0, 4)).slice(0, 5).map(x => `<a class="fg" href="#${x.id}">${agMark(x)}<b>${x.n}</b><span class="fg-x">Explore <span class="fg-arr">${svgIc('arrow')}</span></span></a>`).join('')}</div>`) + cta() };

      const solPage = s => hero({ crumb: ['Solutions', 'solutions'], t: `Logistics Studio for ${s.n.toLowerCase()}`, s: s.t, b: s.b, sec: ['See all agents', 'agents'], pic: log('Sample run', s.n, s.run, s.sum) })
        + sec('What the agents take over', 'The repetitive half of the job runs on its own, so your people handle relationships and exceptions.', cards(s.caps, ['spark', 'truck', 'eye', 'doc']), 'alt')
        + sec('Agents on the job', '', `<div class="grid">${s.ag.map(id => AG.find(a => a.id === id)).map(a => `<a class="card ac" href="#${a.id}">${ic(a.ic)}<h3>${a.n}</h3><p class="mute">${a.d}</p><span class="go">Explore agent</span></a>`).join('')}</div>`)
        + sec('How rollout works', '', steps(s.roll), 'alt') + sec('What changes on the floor', '', cards(s.oc)) + cta();

      const platPage = p => hero({ crumb: ['Platform', 'platform'], t: p.n, s: p.d, b: p.b, sec: ['Explore the platform', 'platform'], pic: `<div class="log"><h3>${p.n}<span>Capabilities</span></h3><ol>${p.f.map(f => `<li><time>${ic(p.ic).replace('class="ic"', 'style="color:var(--gold)"').replace(/width="22" height="22"/, 'width="18" height="18"')}</time><span>${f[0]}</span><span class="st ok">Included</span></li>`).join('')}</ol></div>` })
        + sec('What it does', '', cards(p.f, [p.ic, 'spark', 'flow', 'eye']), 'alt')
        + sec('Part of one platform', '', `<div class="grid">${PLAT.filter(x => x.id !== p.id).map(x => `<a class="card ac" href="#${x.id}">${ic(x.ic)}<h3>${x.n}</h3><p class="mute">${x.d}</p><span class="go">Learn more</span></a>`).join('')}</div>`) + cta();

      const intPage = i => hero({ crumb: ['Integrations', 'integrations'], t: i.n, s: i.d, b: i.b, sec: ['See all agents', 'agents'], pic: log('Sample sync', 'Northwind Freight', [['00:00.0', 'Pulled 142 changed records', 'ok'], ['00:00.6', 'Mapped 38 of 42 fields, custom kept', 'ok'], ['00:01.1', '1 conflict held for review', 'hold'], ['00:01.7', '17 updates and 3 new orders written', 'ok'], ['00:01.9', 'No duplicates created', 'ok']], 'Completed in 1.9 s') })
        + sec('Built for a live operation', '', cards(i.pts, ['plug', 'flow', 'shield', 'eye']), 'alt')
        + sec(i.roll ? 'Connecting it' : 'From credentials to live write back', '', steps(i.roll || [['Connect', 'Scoped service account, least privilege.'], ['Map fields', 'Your fields onto one freight model.'], ['Shadow mode', 'Agents run read only and compare with your team.'], ['Turn on write back', 'One record type at a time.']]))
        + sec('Systems we connect to', i.si, sysList(i.sys), 'alt')
        + sec('What changes', '', cards(i.oc || [['No rekeying', 'Between screens or systems.'], ['One source of truth', 'Your TMS stays in charge.'], ['Future proof', 'Swapping TMS platforms is a connector change, not a workflow rewrite.']])) + cta();

      const idx = {
        platform: () => hero({ t: 'One platform behind every automated freight decision', s: 'Not a chatbot bolted onto a TMS. Workflows carry the process, agents do the work, context grounds them and guardrails set what they can commit to.', b: ['Agents with guardrails', 'People on the risky calls', 'Every action traceable'], sec: ['See the agent fleet', 'agents'], pic: log('One run, four layers', 'Load L-48291', [['Workflow', 'Steps defined once, run in order', 'ok'], ['Agents', 'Each step handled by a specialist', 'ok'], ['Context', 'Contracts and account rules applied', 'ok'], ['Guardrails', '$2,180 cost over lane limit', 'hold'], ['Approval', 'Approved 41 s later, dispatched', 'ok']], '7 steps, 1 approval, 0 errors') })
          + sec('The platform layer', '', `<div class="grid">${PLAT.map(x => `<a class="card ac" href="#${x.id}">${ic(x.ic)}<h3>${x.n}</h3><p class="mute">${x.d}</p><span class="go">Learn more</span></a>`).join('')}</div>`, 'alt')
          + sec('Built to hold up in a real operation', '', cards([['Starts when work arrives', 'Emails, calls, status changes or webhooks.'], ['People on the risky calls', 'Approvals pause a run until someone decides.'], ['Every action traceable', 'Runs, traces, tool calls and state changes logged.'], ['Your data stays yours', 'Per customer isolation, with a run in your cloud option.']], ['spark', 'shield', 'eye', 'lock']))
          + sec('One load, from tender to invoice', '', `<div class="life">${[['Tender lands', 'Any channel'], ['Load built', 'Validated'], ['Coverage secured', 'Carrier booked'], ['Dispatch set', 'Appointments'], ['In transit', 'Tracked'], ['Closed out', 'POD and billing']].map(x => `<div><b>${x[0]}</b><span class="mute">${x[1]}</span></div>`).join('')}</div>`, 'alt') + cta(),
        agents: () => hero({ t: 'The agent fleet', s: 'Ten specialised agents that do real freight work inside your systems and within your rules.', b: ['Orders, pricing, freight finance, execution and channels', 'Shared freight model and guardrails', 'Extend with RPA and custom agentic AI'], sec: ['How the platform works', 'platform'], pic: `<div class="mock" style="color:var(--ink)">${GROUPS.map(g => `<div class="r"><span>${g}</span><b>${AG.filter(a => a.g === g).length} ${AG.filter(a => a.g === g).length === 1 ? 'agent' : 'agents'}</b></div>`).join('')}</div>` })
          + sec('Browse by job', '', fleet(), 'alt') + cta(),
        solutions: () => hero({ t: 'Solutions for every seat in freight', s: 'Whether you broker, haul, ship or store, the same platform takes on the routine work your team is buried in.', b: SOL.slice(0, 3).map(s => s.n), sec: ['See all agents', 'agents'] })
          + sec('Choose your operation', '', `<div class="grid">${SOL.map(s => `<a class="card ac" href="#${s.id}">${ic('truck')}<h3>${s.n}</h3><p class="mute">${s.t}</p><span class="go">See solution</span></a>`).join('')}</div>`, 'alt') + cta(),
        services: () => hero({ t: 'Engineering services for logistics', s: 'Custom applications, EDI and integration delivered by engineers who already know how freight moves. Engage us for a project, a dedicated team or a managed service.', b: SRV.map(s => s.n), sec: ['Talk to our team', 'company'], pic: `<div class="log"><h3>Engagement models<span>Services</span></h3><div class="snap">${SRV.map(s => `<div><span>${s.n}</span><b>${s.model}, ${s.time}</b></div>`).join('')}</div></div>` })
          + sec('What we build and run', '', srvCards(), 'alt') + cta('Scope your project with us', 'Tell us what needs building or connecting. We will come back with an approach, a timeline and the right engagement model.'),
        integrations: () => hero({ t: 'Integrations', s: 'Logistics Studio works through the systems you already run. Your TMS stays the source of truth.', b: ['Two way TMS sync', 'Email, phone and chat', 'APIs and MCP tools'], sec: ['Talk to our team', 'company'] })
          + sec('Integration families', '', `<div class="grid">${INT.map(i => `<a class="card ac" href="#${i.id}">${ic('plug')}<h3>${i.n}</h3><p class="mute">${i.d}</p><span class="go">Learn more</span></a>`).join('')}</div>`, 'alt')
          + INT.map((i, k) => sec(i.n, i.si, sysList(i.sys) + `<p style="margin-top:20px"><a class="btn s" style="color:var(--blue2)" href="#${i.id}">More on ${i.n}</a></p>`, k % 2 ? 'alt' : '')).join('') + cta(),
        company: () => hero({ crumb: ['About us', 'about'], t: 'We take the manual work out of freight', s: 'Logistics Studio is an AI native company focused on logistics and supply chain, delivering solutions through AI agents. We are part of the Imaginnovate group, headquartered in Visakhapatnam.', sec: ['Get In Touch', 'book-a-demo'] })
          + sec('Who we are', 'We build agents that do freight work on your existing systems, within your rules, with a full record of activity.', cards([['A platform company', 'Software that runs the work, not a services team.'], ['Logistics native', 'Freight is the core product, not an add on.'], ['Your systems stay in charge', 'Your TMS stays the source of truth. No migration.']], ['spark', 'truck', 'shield']), 'alt')
          + `<section class="band deep"><div class="wrap"><h2 style="max-width:20ch;color:var(--blue2)">Our mission: absorb the routine so people handle the exceptions.</h2><p class="lead mute">Freight data already exists. What is missing is something that acts on it. We build alongside dispatchers, pricing teams and coverage reps to close that gap.</p></div></section>`
          + sec('Our approach', '', steps([['Model freight properly', 'Loads, stops, carriers and tenders as first class objects.'], ['Wrap, do not replace', 'Work through the systems you already run.'], ['Rules before autonomy', 'Policies bound what agents can commit, and risky actions need a named person.'], ['Record everything', 'Every run, call and write back can be audited.']])) + cta('See a walkthrough', 'Our team will show you the platform on freight like yours.'),
        'book-a-demo': () => demoBlock('Book a demo of Logistics Studio'),
        login: () => `<section class="band"><div class="wrap" style="max-width:520px;text-align:center"><h1>Sign in</h1><p class="lead mute">Customer sign in opens in the Logistics Studio app. This preview does not include the app.</p><a class="btn p" href="#home">Back to home</a></div></section>`
      };

      /* ---------- footer ---------- */
      const col = (h, l) => `<div><h4>${h}</h4>${l.map(x => `<a href="#${x[0]}">${x[1]}</a>`).join('')}</div>`;
      $('#ftcols').innerHTML = `<div class="brand"><a class="logo" href="#home"><img src="assets/svg/logo.svg" width="38" height="38" alt="" aria-hidden="true"><span class="wm"><b>Logistics</b><span>Studio</span></span></a><p style="font-size:15px;color:var(--ink);font-weight:500;margin-bottom:6px">The orchestration studio for freight.</p><p style="font-size:14px;max-width:30ch">AI native automation and engineering for logistics and supply chain.</p></div>`
        + col('Platform', [['platform', 'Overview'], ...PLAT.map(p => [p.id, p.n])]) + col('Agents', [['agents', 'All agents'], ...AG.map(a => [a.id, a.n])]) + col('Solutions', SOL.map(s => [s.id, s.n])) + col('Services', [['services', 'All services'], ...SRV.map(s => [s.id, s.n]), ...INT.map(i => [i.id, i.n])]) + col('Company', [['about', 'About us'], ['company', 'Company overview'], ['book-a-demo', 'Get In Touch']]);


      const HIST = [['2013', 'Imaginnovate is founded', 'The group starts in Visakhapatnam, building software for clients who need engineering that ships.'],
      ['Growth', 'A 400+ engineer group', 'Imaginnovate grows into a group of more than 400 developers across disciplines.'],
      ['Focus', 'Logistics becomes the niche', 'A US focused staff augmentation division serves six enterprise clients in logistics and supply chain.'],
      ['EDI', 'EDI at enterprise scale', 'Embedded EDI engineers help a US 3PL complete its TIE Kinetix to Cleo migration a month early.'],
      ['2026', 'Logistics Studio, AI native', 'Logistics Studio launches as an AI native studio for freight, delivering solutions through agents.']];
      const VALS = [['Do the right thing', 'For customers, partners and drivers, even when nobody is watching.'], ['Ship it', 'Ownership over process. Deliver, learn, deliver again.'], ['Speak freight', 'We learn the dock, the desk and the lane before we write the code.'], ['Stay curious', 'We would rather be corrected than comfortable.'], ['Make customers win', 'Our success is measured in loads moved, hours saved and margins kept.'], ['Do more with less', 'Small teams, sharp tools, no bloat. Agents included.']];
      const mfLine = (t, c = '') => `<p class="mf ${c}">${t}</p>`;
      idx.about = () => `<section class="band ab-hero"><div class="wrap">
<h1 class="ab-h">Orchestrating people, AI agents and systems across <em>freight</em>.</h1>
<p class="lead hin" style="animation-delay:.8s">What started as a logistics engineering team has grown into an AI native studio that runs supply chain operations through agents, from partner to payment.</p>
<div class="bento">
  <div class="bt big">
    <span class="tagx"><span class="pulse"></span>Visakhapatnam, India</span>
    <div style="position:relative"><div class="num" data-to="400" data-suf="+">0</div><small>developers across the Imaginnovate group</small></div>
  </div>
  <div class="bt blue"><div class="num" data-to="2013" data-from="1990">1990</div><small>Imaginnovate founded</small></div>
 <div class="bt"><div class="num" data-to="6">0</div><small>US enterprise clients in logistics and supply chain</small></div>
 <div class="bt ink"><h3>Built by people who know how freight really moves.</h3></div>
 <div class="bt warm"><div class="num" data-to="10">0</div><small>AI agents in the Logistics Studio fleet</small></div>
</div></div></section>`
        + `<section class="band"><div class="wrap obs"><h2 class="rvh">Obsessed with<br><span>freight teams.</span></h2><div><p class="lead mute" style="max-width:40ch">Dispatchers, pricing desks, EDI analysts and warehouse leads. We build for the people who keep freight moving.</p><a class="btn p" href="#book-a-demo">Come build with us</a></div></div></section>`
        + `<section class="band"><div class="wrap manifesto" id="mfst"><span class="mono">Manifesto</span><h2>Agentic orchestration for supply chain and logistics</h2>
${mfLine('Technology promised freight teams freedom from work machines do better.')}
${mfLine('Instead we got tool after tool, and people still stitch context between the TMS, the EDI queue, the inbox and a spreadsheet.')}
${mfLine('We are here to change that.', 'big')}
${mfLine('Our agents work inside your systems. They read the rate con, call the carrier, book the dock and match the POD. What comes back is a moved load.')}
${mfLine('People get their time back for customers, carriers and the hard exceptions.')}
${mfLine('Software promised better freight operations.', 'big')}
<p class="mf big"><span class="or-wrap">We are here to run them, in sync.</span></p>
</div></section>`
        + `<section class="band hist"><div class="wrap"><span class="mono" style="display:block;text-align:center">Our journey</span><h2 style="margin-top:8px">Company history</h2></div>
<div class="dial" aria-hidden="true"><svg viewBox="-360 -360 720 720" id="dialsvg">${Array.from({ length: 72 }, (_, i) => { const a = i * 5 * Math.PI / 180, r1 = 330, r2 = i % 6 === 0 ? 300 : 315; return `<line x1="${(r1 * Math.sin(a)).toFixed(1)}" y1="${(-r1 * Math.cos(a)).toFixed(1)}" x2="${(r2 * Math.sin(a)).toFixed(1)}" y2="${(-r2 * Math.cos(a)).toFixed(1)}" stroke="${i % 6 === 0 ? '#1368f6' : '#b9c6e6'}" stroke-width="${i % 6 === 0 ? 3 : 1.5}" stroke-linecap="round"/>` }).join('')}</svg><span class="yr" id="yr">${HIST[0][0]}</span></div>
<div class="track" id="track" tabindex="0" aria-label="Company history timeline">${HIST.map((h, i) => `<article class="ys${i ? '' : ' act'}"><span class="y">${h[0]}</span><h3>${h[1]}</h3><p>${h[2]}</p></article>`).join('')}</div>
<div class="tctl"><button type="button" id="tprev" aria-label="Previous milestone">←</button><button type="button" id="tnext" aria-label="Next milestone">→</button></div>
</section>`
        + `<section class="band"><div class="wrap"><div class="ceo-hd"><div class="ceo-sub">From The CEO</div><h2>Technology That Grows With You</h2></div><div class="ceo-card"><div class="ceo-pic"><img src="assets/ceo.jpg" alt="Krishna Vattipalli, Founder and CEO"></div><div class="ceo-body"><div class="ceo-qwrap"><span class="ceo-qm" aria-hidden="true">“</span><p>We are not just a solution provider. We are your technology partner. Transportation has been about ten years behind on technology, and AI is closing that gap fast. Our job is to put it to work for final mile carriers, so they build an efficient, profitable, resilient and sustainable future. Together, we shall deliver better.</p><span class="ceo-qm end" aria-hidden="true">”</span></div><div class="ceo-by">Krishna Vattipalli, Founder and CEO</div></div></div></div></section>`
        + `<section class="band alt"><div class="wrap"><div class="hd2"><span class="mono">Our values</span><h2 style="margin-top:10px">Six things every teammate is measured on</h2><p class="lead mute">From the first interview to the biggest customer call.</p></div><div class="vals">${VALS.map((v, i) => `<div><i>0${i + 1}</i><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('')}</div></div></section>`
        + `<section class="band gridbg"><div class="wrap"><div class="hd2"><span class="mono">Where we work</span><h2 style="margin-top:10px">Rooted in Visakhapatnam, working with freight worldwide</h2></div><div class="where">${cards([['Visakhapatnam, India', 'Headquarters of the Imaginnovate group and home of Logistics Studio.'], ['United States', 'Engineering teams embedded with enterprise logistics and supply chain clients.'], ['Across India', 'Bringing agents to forwarders, carriers and 3PLs, starting in Andhra Pradesh.']], ['spark', 'truck', 'flow'])}</div></div></section>`
        + cta('See your freight, orchestrated', 'Walk through the platform with our team on freight like yours.');
      const aboutFx = () => {
        const h = document.querySelector('.ab-h'); if (h && !RM) { let n = 0; const walk = el => { [...el.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) { f.append(w); return } const sp = document.createElement('span'); sp.className = 'wd'; sp.style.animationDelay = (.1 + (n++) * .07) + 's'; sp.textContent = w; f.append(sp) }); c.replaceWith(f) } else walk(c) }) }; walk(h) }
        document.querySelectorAll('.bt .num').forEach(el => { const to = +el.dataset.to, from = +(el.dataset.from || 0), suf = el.dataset.suf || ''; const go = () => { if (RM) { el.textContent = to + suf; return } const t0 = performance.now(), D = 1600; const f = t => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(from + (to - from) * e) + suf; if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }; new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); go() } }, { threshold: .4 }).observe(el) });
        const mf = document.getElementById('mfst'); if (mf) {
          mf.querySelectorAll('.mf').forEach(p => { const orange = p.querySelector('.or-wrap'); const txt = p.textContent; p.innerHTML = txt.split(' ').map(w => `<span class="w${orange ? ' or' : ''}">${w}</span>`).join(' ') });
          const ws = [...mf.querySelectorAll('.w')]; if (RM) ws.forEach(w => w.classList.add('lit')); else { let raf = 0; const upd = () => { raf = 0; if (!mf.isConnected) { removeEventListener('scroll', on); return } const lim = innerHeight * .66; for (const w of ws) { w.classList.toggle('lit', w.getBoundingClientRect().top < lim) } }; const on = () => { if (!raf) raf = requestAnimationFrame(upd) }; addEventListener('scroll', on, { passive: true }); upd() }
        }
        const tr = document.getElementById('track'); if (tr) {
          const cs = [...tr.children], dial = document.getElementById('dialsvg'), yr = document.getElementById('yr'); let cur = 0, auto = null;
          const setAct = i => { cur = i; cs.forEach((c, k) => c.classList.toggle('act', k === i)); yr.textContent = HIST[i][0]; dial.style.transform = `rotate(${-i * 30}deg)` };
          const go = i => { i = (i + cs.length) % cs.length; const c = cs[i]; tr.scrollTo({ left: c.offsetLeft - (tr.clientWidth - c.offsetWidth) / 2, behavior: RM ? 'auto' : 'smooth' }); setAct(i) };
          let st = 0; tr.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { const mid = tr.scrollLeft + tr.clientWidth / 2; let best = 0, bd = 1e9; cs.forEach((c, k) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = k } }); if (best !== cur) setAct(best) }, 80) }, { passive: true });
          const stop = () => { clearInterval(auto); auto = null };
          document.getElementById('tprev').onclick = () => { stop(); go(cur - 1) }; document.getElementById('tnext').onclick = () => { stop(); go(cur + 1) };
          tr.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); stop(); go(cur + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); go(cur - 1) } });
          tr.addEventListener('pointerdown', stop); cs.forEach((c, k) => c.addEventListener('click', () => { stop(); go(k) }));
          if (!RM) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); auto = setInterval(() => { if (!tr.isConnected) { stop(); return } go(cur + 1) }, 4200) } }, { threshold: .5 }).observe(tr)
        }
      };

      /* ---------- mega menus ---------- */
      const chev = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
      const mi = (id, n, d, k) => `<a class="mi" href="#${id}"><span class="mic">${svgIc(k)}</span><span><b>${n}</b>${d ? `<small>${d}</small>` : ''}</span></a>`;
      const AGM = { 'order-creator': 'Emails into TMS orders', 'document-reader': 'Reads BOLs and PODs', 'rate-negotiator': 'Prices every tender fast', 'capacity-matcher': 'Finds and books carriers', 'invoice-processing': 'Audits every freight bill', 'shipment-tracking': 'Tracks loads, flags delays', 'voice-assistant': 'Answers and makes calls', 'messaging-assistant': 'Replies on SMS and chat', 'portal-navigator': 'Works portals with no API', 'custom-agent': 'Built for your workflow' };
      const SOLM = { 'freight-brokers': ['Quote faster and cover more loads', 'tag'], 'truckload-carriers': ['Keep trucks loaded and drivers moving', 'truck'], 'ltl-carriers': ['Handle more shipments with less effort', 'scan'], 'shippers': ['Tender, track and audit every shipment', 'pin'], 'warehouses-3pl': ['Coordinate docks, paperwork and clients', 'cal'] };
      const MENU = [
        ['agents', 'Agents', () => `<div class="mg-cols" style="grid-template-columns:repeat(3,auto)">${[[GROUPS[0], GROUPS[2]], [GROUPS[1], GROUPS[3]], [GROUPS[4], GROUPS[5]]].map(col => `<div>${col.map(g => `<div class="mg-col"><h6>${g}</h6>${AG.filter(a => a.g === g).map(a => mi(a.id, a.n, AGM[a.id], a.ic)).join('')}</div>`).join('')}</div>`).join('')}</div><div class="mg-foot"><span>Ten agents, one shared mission</span><a href="#agents">All agents ${AR}</a></div>`],
        ['solutions', 'Solutions', () => `<div class="mg-cols" style="grid-template-columns:repeat(2,auto)">${SOL.map(x => mi(x.id, x.n, SOLM[x.id][0], SOLM[x.id][1])).join('')}</div><div class="mg-foot"><span>Built for every seat in freight</span><a href="#solutions">All solutions ${AR}</a></div>`],
        ['services', 'Services', () => {
          const ent = SRV.find(x => x.id === 'enterprise-applications'), edi = SRV.find(x => x.id === 'edi-services'), mw = SRV.find(x => x.id === 'middleware-integration');
          return `<div class="mg-cols" style="grid-template-columns:repeat(2,auto)"><div class="mg-col"><h6>Integration services</h6>${mi(mw.id, mw.n, 'API led middleware that connects TMS, WMS, ERP and partners', 'plug')}${INT.map(i => `<a class="mi sub" href="#${i.id}"><span><b>${i.n}</b></span></a>`).join('')}</div><div><div class="mg-col"><h6>Engineering</h6>${mi(ent.id, ent.n, 'Custom TMS modules, APIs and web applications', 'chart')}</div><div class="mg-col" style="margin-top:6px"><h6>EDI</h6>${mi(edi.id, edi.n, 'Partner onboarding, mapping, testing and managed support', 'doc')}</div></div></div><div class="mg-foot"><span>Project, dedicated team or managed service</span><a href="#services">All services ${AR}</a></div>`
        }],
        ['about', 'Company', () => `<div class="mg-cols">${mi('about', 'About us', 'Our story, manifesto and values', 'spark')}${mi('company', 'Company overview', 'Who we are and how we build', 'eye')}${mi('book-a-demo', 'Get In Touch', 'See the platform on freight like yours', 'phone')}</div>`]];
      $('#nav').innerHTML = MENU.map(m => `<div class="ni"><a class="nt" href="#${m[0]}" data-s="${m[0]}" aria-haspopup="true">${m[1]} ${chev}</a><div class="mega" role="menu">${m[2]()}</div></div>`).join('');
      {
        const mLink = (id, n, k) => `<a href="#${id}"><span class="mic">${svgIc(k)}</span><span>${n}</span></a>`;
        const mbSec = (title, body) => `<details class="mb-acc" name="mnav-acc"><summary>${title} ${chev}</summary><div class="mb-body">${body}</div></details>`;
        const ent = SRV.find(x => x.id === 'enterprise-applications'), edi = SRV.find(x => x.id === 'edi-services'), mw = SRV.find(x => x.id === 'middleware-integration');
        $('#mnav').innerHTML =
          mbSec('Agents', GROUPS.map(g => `<span class="mb-lbl">${g}</span>${AG.filter(a => a.g === g).map(a => mLink(a.id, a.n, a.ic)).join('')}`).join('') + `<a class="all" href="#agents"><span>All agents</span><span>${AR}</span></a>`)
          + mbSec('Solutions', SOL.map(x => mLink(x.id, x.n, SOLM[x.id][1])).join('') + `<a class="all" href="#solutions"><span>All solutions</span><span>${AR}</span></a>`)
          + mbSec('Services', `<span class="mb-lbl">Integration services</span>${mLink(mw.id, mw.n, 'plug')}${INT.map(i => `<a class="sub" href="#${i.id}">${i.n}</a>`).join('')}<span class="mb-lbl">Engineering</span>${mLink(ent.id, ent.n, 'chart')}<span class="mb-lbl">EDI</span>${mLink(edi.id, edi.n, 'doc')}<a class="all" href="#services"><span>All services</span><span>${AR}</span></a>`)
          + mbSec('Company', mLink('about', 'About us', 'spark') + mLink('company', 'Company overview', 'eye'));
      }
      const fitMega = ni => {
        const m = ni?.querySelector('.mega'); if (!m) return;
        m.style.setProperty('--mx', '0px');
        const r = m.getBoundingClientRect(), pad = 16;
        let dx = 0;
        if (r.right > innerWidth - pad) dx = (innerWidth - pad) - r.right;
        if (r.left + dx < pad) dx = pad - r.left;
        if (dx) m.style.setProperty('--mx', dx + 'px');
      };
      $('#nav').addEventListener('pointerenter', e => { const ni = e.target.closest('.ni'); if (ni) fitMega(ni) }, true);
      $('#nav').addEventListener('focusin', e => { const ni = e.target.closest('.ni'); if (ni) fitMega(ni) });
      {
        const hd = document.querySelector('.hd');
        if (hd) new ResizeObserver(() => document.documentElement.style.setProperty('--hd-h', hd.offsetHeight + 'px')).observe(hd);
      }
      const closeBurger = () => document.querySelector('.burger')?.removeAttribute('open');
      const targetEl = t => t instanceof Element ? t : t?.parentElement;
      addEventListener('resize', () => { document.querySelectorAll('#nav .ni').forEach(fitMega); if (innerWidth > 940) closeBurger() }, { passive: true });
      document.addEventListener('click', e => {
        const b = document.querySelector('.burger');
        if (!b?.open) return;
        const el = targetEl(e.target);
        if (el?.closest('.burger > summary')) return;
        if (el?.closest('#mnav')) {
          if (el.closest('a')) setTimeout(closeBurger, 0);
          return;
        }
        closeBurger();
        if (el?.closest('main, footer')) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
      let touchStart = null;
      addEventListener('touchstart', e => {
        const b = document.querySelector('.burger'), el = targetEl(e.target);
        if (!b?.open || el?.closest('#mnav, .burger > summary') || !e.touches[0]) { touchStart = null; return }
        touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }, { passive: true });
      addEventListener('touchmove', e => {
        const b = document.querySelector('.burger');
        if (!b?.open || !touchStart || !e.touches[0]) return;
        if (Math.abs(e.touches[0].clientX - touchStart.x) > 8 || Math.abs(e.touches[0].clientY - touchStart.y) > 8) {
          touchStart = null;
          closeBurger();
        }
      }, { passive: true });
      addEventListener('wheel', e => {
        const b = document.querySelector('.burger'), el = targetEl(e.target);
        if (b?.open && !el?.closest('#mnav, .burger > summary')) closeBurger();
      }, { passive: true });
      addEventListener('scroll', () => {
        const b = document.querySelector('.burger');
        if (b?.open) closeBurger();
      }, { passive: true });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBurger() });
      $('#nav').addEventListener('click', e => { if (e.target.closest('.mega a')) { const ni = e.target.closest('.ni'); ni.style.pointerEvents = 'none'; document.activeElement?.blur(); setTimeout(() => ni.style.pointerEvents = '', 350) } });
      const NAVMAP = { integrations: 'services', company: 'about' };

      /* ---------- router ---------- */
      const all = {}; AG.forEach(a => all[a.id] = ['agents', () => agentPage(a), a.n]); all['status-tracker'] = all['shipment-tracking']; all['eta-forecaster'] = all['shipment-tracking']; SOL.forEach(s => all[s.id] = ['solutions', () => solPage(s), s.n]); PLAT.forEach(p => all[p.id] = ['platform', () => platPage(p), p.n]); INT.forEach(i => all[i.id] = ['integrations', () => intPage(i), i.n]); SRV.forEach(s => all[s.id] = ['services', () => srvPage(s), s.n]);
      Object.keys(idx).forEach(k => all[k] = [k, idx[k], k.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase())]);
      let homeDone = false;
      const route = () => {
        const fragment=location.hash.slice(1); const h=(fragment==='demo' && document.body.dataset.route==='book-a-demo')?'book-a-demo':(fragment||document.body.dataset.route||'home'); const home = $('#home-page'), pg = $('#page');
        closeBurger();
        document.querySelectorAll('.burger nav a').forEach(a => a.classList.toggle('on', (a.dataset.route || a.getAttribute('href').slice(1)) === h));
        if (h === 'home' || h === 'how-it-works' || h === 'demo' || !all[h]) {
          if (!homeDone) { $('#home-rest').innerHTML = homeRest(); homeDone = true; setTimeout(() => fx($('#home-rest')), 0) } home.hidden = false; pg.innerHTML = ''; pruneLoops(); document.title = h==='home' ? (document.querySelector('meta[property="og:title"]')?.content || 'Logistics Studio') : 'Logistics Studio';
          document.querySelectorAll('#nav .nt').forEach(a => a.classList.remove('on')); if (h === 'home' || !all[h]) scrollTo(0, 0); else document.getElementById(h)?.scrollIntoView(); return
        }
        const [sect, fn, name] = all[h]; home.hidden = true; pg.innerHTML = fn(); pruneLoops(); document.title = (h===document.body.dataset.route && document.querySelector('meta[property="og:title"]')?.content) || name + ' | Logistics Studio'; scrollTo(0, 0); initVis(); fx(pg); if (h === 'about') aboutFx();
        { const t = NAVMAP[sect] || sect; document.querySelectorAll('#nav .nt').forEach(a => a.classList.toggle('on', a.dataset.s === t)) }
      };

      const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const pt = document.querySelector('.pt-track'); if (pt) { const s = pt.innerHTML; pt.innerHTML = s + s + s }
      /* headline word reveal */
      { const h = document.getElementById('hh'); if (h && !RM) { let n = 0; h.querySelectorAll('.hl').forEach(a => { a.innerHTML = a.textContent.split(' ').map(w => `<span class="wd" style="animation-delay:${.12 + (n++) * .11}s">${w}</span>`).join(' ') }) } }
      /* scroll reveal */
      const rvIO = RM ? null : new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rvIO.unobserve(e.target) } }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
      const reveal = root => { if (RM) return; root.querySelectorAll('.hd2,.card,.fgp,.pipe,.log,.call,.orb,.tick,.life,.rt2,.cols3>*,.dash,.edi,.tgl,.why,.who,.split>div>.pills,.bt,.vals>div,.pp,.obs>*,.pb,.fg,.ofl,.agvis>*,.nb-stats>div,.story-sum>div,.srv2-list>a,.prob2-media,.hub,.hub-fam,.agprob-in>*').forEach((el, i) => { if (el.classList.contains('rv')) return; el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; rvIO.observe(el) }) };
      /* hero grid canvas */
      {
        const cv = document.getElementById('hgrid'), hero = document.querySelector('.hero'); if (cv && hero) {
          const cx = cv.getContext('2d'); const S = 46; let W = 0, H = 0, cells = new Map(), mx = -1e3, my = -1e3, run = false, raf = 0;
          const size = () => { const r = hero.getBoundingClientRect(), d = devicePixelRatio || 1; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0) };
          const draw = () => {
            cx.clearRect(0, 0, W, H); cx.strokeStyle = 'rgba(19,104,246,.09)'; cx.lineWidth = 1; cx.beginPath(); for (let x = 0; x <= W; x += S) { cx.moveTo(x + .5, 0); cx.lineTo(x + .5, H) } for (let y = 0; y <= H; y += S) { cx.moveTo(0, y + .5); cx.lineTo(W, y + .5) } cx.stroke();
            if (!RM && Math.random() < .04) { cells.set(((Math.random() * W / S) | 0) + ',' + ((Math.random() * H / S) | 0), .35) }
            for (const [k, v] of cells) { const [i, j] = k.split(',').map(Number); cx.fillStyle = `rgba(19,104,246,${v * .22})`; cx.fillRect(i * S + 1, j * S + 1, S - 1, S - 1); const nv = v - .012; nv <= 0 ? cells.delete(k) : cells.set(k, nv) }
            if (run) raf = requestAnimationFrame(draw)
          };
          hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); const i = ((e.clientX - r.left) / S) | 0, j = ((e.clientY - r.top) / S) | 0; cells.set(i + ',' + j, 1) });
          new ResizeObserver(() => { size(); if (!run) draw() }).observe(hero);
          new IntersectionObserver(es => { run = es[0].isIntersecting && !RM; cancelAnimationFrame(raf); if (run) draw() }).observe(hero);
        }
      }
      /* home section behaviours, started once the home body exists */
      /* section behaviours, run for the home body and for every routed page */
      const storyFx = root => {
        const st=root.querySelector('.story');if(!st||st.dataset.filmReady)return;st.dataset.filmReady='1';
        const v=st.querySelector('video.story-film'),stage=st.querySelector('.story-stage'),frame=st.querySelector('.story-frame');
        const cs=[...st.querySelectorAll('.sc')],ds=[...st.querySelectorAll('.story-dots i')],tm=st.querySelector('#stime'),hud=st.querySelector('#shud'),p=st.querySelector('#storyProduct'),steps=[...st.querySelectorAll('.sp-progress i')];
        if(!v||!p)return;
        const cues=[0,4,9,13,15.791667,25.791667,32.291667];
        const panels=[
          ['Mail2Order','Email → structured load','<div class="sp-row"><span class="sp-icon">↳</span><span>Order received <small>Attachment processed</small></span><b>✓</b></div><div class="sp-row"><span class="sp-icon">▤</span><span>Load L-48291 <small>Kansas City → Dallas</small></span><b>✓</b></div>'],
          ['Intelligent Pricing','Quote confirmed','<div class="sp-row"><span>Lane history <small>Margin rule applied</small></span><b>12%</b></div><div class="sp-result"><span>Quote sent</span><strong>45 s</strong></div>'],
          ['LoadFlow + Voice','Carrier booked','<div class="sp-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="sp-row"><span>Compliant carrier <small>Voice booking confirmed</small></span><b>$2,200</b></div>'],
          ['Guardrail Engine','Human approval','<div class="sp-row"><span>Exception review <small>Operations authorization</small></span><b>✓</b></div><div class="sp-result"><span>Approved</span><strong>1 tap</strong></div>'],
          ['TrackFlow + DocFlow','Delivery confirmed','<div class="sp-route"><span>Kansas City</span><i></i><span>Dallas</span></div><div class="sp-row"><span>Signed proof of delivery <small>Matched to L-48291</small></span><b>✓</b></div>'],
          ['InvoiceFlow','Invoice sent · same day','<div class="sp-row"><span>Carrier bill audited <small>Overcharge identified</small></span><b>$150</b></div><div class="sp-result"><span>Invoice sent</span><strong>✓</strong></div>']
        ];
        let cur=-1,wanted=0,inView=false,raf=0,seekSerial=0,ready=false,stopAt=4;
        const chooseSource=()=>matchMedia('(max-width:900px)').matches?v.dataset.mobile:v.dataset.src;
        const show=i=>{
          cur=i;frame.dataset.chapter=String(i);
          cs.forEach((c,k)=>c.classList.toggle('on',k===i));ds.forEach((d,k)=>d.classList.toggle('on',k===i));
          tm.textContent=STORY[i][1];hud.textContent=STORY[i][6];
          p.innerHTML='<div class="sp-agent">'+panels[i][0]+'</div><div class="sp-title">'+panels[i][1]+'</div>'+panels[i][2];
          steps.forEach((e,k)=>{e.classList.toggle('done',k<i);e.classList.toggle('current',k===i)});
          const card=p.closest('.story-product');
          card.classList.remove('sp-pop');void card.offsetWidth;card.classList.add('sp-pop');
          card.querySelector('.sp-demo').textContent='STEP '+String(i+1).padStart(2,'0')+' / 06';
        };
        const play=()=>{if(!RM&&inView&&!document.hidden){const q=v.play();if(q)q.catch(()=>{});}};
        const finish=()=>{if(!ready||v.seeking)return; if(v.currentTime>=stopAt-.09){v.pause(); if(v.currentTime>stopAt) v.currentTime=Math.max(0,stopAt-.09);}};
        // One shared media timeline; never repeat a chapter. Hold on the last valid frame.
        const tick=()=>{if(!st.isConnected)return;finish();if(inView&&!document.hidden)requestAnimationFrame(tick)};
        const select=i=>{
          wanted=i;if(!ready){show(i);return;}if(i===cur&&v.currentTime>=cues[i]&&v.currentTime<stopAt)return;
          const serial=++seekSerial;v.pause();stopAt=cues[i+1];frame.classList.add('story-seeking');
          const commit=()=>{if(serial!==seekSerial)return;show(i);frame.classList.remove('story-seeking');if(!RM)play()};
          if(Math.abs(v.currentTime-cues[i])<.04&&!v.seeking){commit();return;}
          v.addEventListener('seeked',commit,{once:true});v.currentTime=cues[i];
        };
        const update=()=>{
          raf=0;if(!inView||!st.isConnected||document.hidden)return;
          const vh=innerHeight,line=matchMedia('(max-width:900px)').matches?Math.min(vh*.88,Math.max(vh*.55,stage.getBoundingClientRect().bottom+(vh-stage.getBoundingClientRect().bottom)*.45)):vh*.52;
          const distances=cs.map(c=>{const r=c.getBoundingClientRect();return Math.abs(r.top+r.height/2-line)});
          let i=distances.indexOf(Math.min(...distances));if(cur>=0&&distances[cur]<=distances[i]+28)i=cur;
          if(i!==wanted||cur<0)select(i);
        };
        const schedule=()=>{if(inView&&!raf)raf=requestAnimationFrame(update)};
        cs.forEach((c,k)=>{const label=c.querySelector('.sc-n em');if(label)label.textContent=STORY[k][1]});
        show(0);v.loop=false;v.muted=true;
        v.addEventListener('loadedmetadata',()=>{ready=true;cur=-1;select(wanted)});
        v.addEventListener('timeupdate',finish);
        v.addEventListener('error',()=>{frame.classList.remove('story-seeking');show(wanted)});
        let wasInView=false;
        new IntersectionObserver(es=>{inView=es[0].isIntersecting;if(inView){if(!v.getAttribute('src'))v.src=chooseSource();schedule();if(!wasInView){requestAnimationFrame(tick);if(ready&&v.currentTime<stopAt-.09)play();}}else{v.pause();}wasInView=inView;},{rootMargin:'80px 0px'}).observe(st);
        addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
        document.addEventListener('visibilitychange',()=>{if(document.hidden)v.pause();else{schedule();if(inView&&v.currentTime<stopAt-.09)play();}});
      };
      const fx = root => {
        if (!root) return; reveal(root); watchV(root); storyFx(root);
        const of = root.querySelector('.ofl'); if (of && !RM) {
          const seq = [0, 1, 2, 3, 6, 4, 5]; let k = 0;
          const t = setInterval(() => { if (!of.isConnected) { clearInterval(t); return } const cur = seq[k]; of.querySelectorAll('.ofl-n').forEach(n => { const d = +n.dataset.k; n.classList.toggle('on', d === cur); n.classList.toggle('done', seq.indexOf(d) < k && d !== cur) }); k = (k + 1) % (seq.length + 2) }, 1200)
        }
        const run = root.querySelector('#run'); if (run) {
          const li = [...run.querySelectorAll('li')], bar = run.querySelector('.bar2 i'); let k = 0;
          const stepf = () => {
            if (!run.isConnected) return;
            if (k === 0) li.forEach(l => { l.classList.remove('shown'); const st = l.querySelector('.st'); st.className = 'st run'; st.textContent = 'Queued' });
            if (k < li.length) { const l = li[k]; l.classList.add('shown'); const st = l.querySelector('.st'); st.textContent = 'Running'; setTimeout(() => { st.className = 'st ' + (l === li[4] ? 'hold' : 'ok'); st.textContent = l === li[4] ? 'Approval' : 'Done' }, 650); k++; bar.style.width = (k / li.length * 100) + '%'; setTimeout(stepf, 1300) }
            else { setTimeout(() => { k = 0; bar.style.width = '0'; stepf() }, 3500) }
          };
          if (RM) { li.forEach(l => { l.classList.add('shown'); const st = l.querySelector('.st'); st.className = 'st ' + (l === li[4] ? 'hold' : 'ok'); st.textContent = l === li[4] ? 'Approval' : 'Done' }); bar.style.width = '100%' }
          else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); stepf() } }).observe(run)
        }
        const rt = root.querySelector('#rt2'); if (rt) {
          const P = rt.querySelector('#rtp'), Q = rt.querySelector('#rtq'), tk = rt.querySelector('#rttruck'), sg = rt.querySelector('#rtstops'), lb = rt.querySelector('#rtlabels'), st = rt.querySelector('#rtst');
          const S = [['Tendered', 'Request lands'], ['Built', 'Load created'], ['Covered', 'Carrier secured'], ['Dispatched', 'Appointments set'], ['In transit', 'Tracked live'], ['Closed', 'POD matched']];
          const L = P.getTotalLength(), fr = S.map((_, i) => i / (S.length - 1)); Q.style.strokeDasharray = L; Q.style.strokeDashoffset = L;
          const pts = fr.map(f => P.getPointAtLength(f * L));
          sg.innerHTML = pts.map((p, i) => `<circle class="stp" cx="${p.x}" cy="${p.y}" r="9" data-i="${i}"/>`).join('');
          lb.innerHTML = S.map((x, i) => { const p = pts[i], up = i % 2 === 1, tx = i === 0 ? '-12%' : i === S.length - 1 ? '-88%' : '-50%'; return `<div class="rl" data-i="${i}" style="left:${p.x / 6}%;top:calc(${(p.y / 170) * 100}% ${up ? '- 18px' : '+ 18px'});transform:translate(${tx},${up ? '-100%' : '0'})"><b>${x[0]}</b><small>${x[1]}</small></div>` }).join('');
          const put = f => { const d = f * L, p = P.getPointAtLength(d), q = P.getPointAtLength(Math.min(L, d + 1)), a = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI; tk.setAttribute('transform', `translate(${p.x} ${p.y - 12}) rotate(${a})`); Q.style.strokeDashoffset = L - d };
          const mark = i => { rt.querySelectorAll('[data-i]').forEach(e => { const k = +e.dataset.i; e.classList.toggle('done', k < i); e.classList.toggle('cur', k === i) }); st.textContent = i >= S.length ? 'Delivered' : S[i][0] };
          if (RM) { put(1); mark(5) } else {
            put(0); mark(0); let t0 = null, seg = 0; const D = 1500, H = 900;
            const loop = t => {
              if (!rt.isConnected) return; if (t0 === null) t0 = t; const e = t - t0;
              if (seg < S.length - 1) { if (e < H) { } else if (e < H + D) { const p = (e - H) / D, ease = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; put(fr[seg] + (fr[seg + 1] - fr[seg]) * ease) } else { seg++; put(fr[seg]); mark(seg); t0 = t } }
              else { if (e > H * 2.2) { mark(S.length); if (e > H * 4) { seg = 0; put(0); mark(0); t0 = t } } }
              requestAnimationFrame(loop)
            };
            new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); requestAnimationFrame(loop) } }).observe(rt)
          }
        }
        const box = root.querySelector('#msgs'); if (box) {
          const M = [['a', 'Agent', 'Hi, this is Logistics Studio calling about load L-48291, Kansas City to Dallas. Is your truck still open?'], ['c', 'Carrier', 'Yes, we have a truck in the area. What is it paying?'], ['a', 'Agent', 'It is posted at $2,150 all in. Pickup window is 6 to 8 AM.'], ['c', 'Carrier', 'Can you do $2,300?'], ['a', 'Agent', 'I can meet you at $2,200. That is the top of my range for this lane.'], ['c', 'Carrier', 'Deal. Send over the rate con.'], ['t', '', 'Booked at $2,200 · rate con sent · TMS updated']];
          const add = (m) => { const d = document.createElement('div'); d.className = 'mg ' + m[0]; if (m[1]) { const sm = document.createElement('small'); sm.textContent = m[1]; d.append(sm) } d.append(m[2]); box.append(d); while (box.children.length > 6) box.firstChild.remove() };
          if (RM) M.forEach(add); else {
            let i = 0; const nx = () => { if (!box.isConnected) return; if (i >= M.length) { setTimeout(() => { box.innerHTML = ''; i = 0; nx() }, 4000); return } const m = M[i]; if (m[0] === 'a') { const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<i></i><i></i><i></i>'; box.append(t); setTimeout(() => { t.remove(); add(m); i++; setTimeout(nx, 1500) }, 1100) } else { add(m); i++; setTimeout(nx, 1600) } };
            new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); nx() } }).observe(box)
          }
        }
        const stk = root.querySelector('#istack'); if (stk && !RM) { const rows = [...stk.querySelectorAll('.istack-row')]; let cur = 0, tm = null; const set = k => { cur = k; rows.forEach((r, i) => r.classList.toggle('on', i === k)) }; const start = () => { if (!tm) tm = setInterval(() => { if (!stk.isConnected) { clearInterval(tm); return } set((cur + 1) % rows.length) }, 2200) }; const stop = () => { clearInterval(tm); tm = null }; rows.forEach((r, i) => r.addEventListener('mouseenter', () => { stop(); set(i) })); stk.addEventListener('mouseleave', start); start() }
      };
      document.addEventListener('click', e => { const b = e.target.closest('[data-scroll]'); if (b) { const t = document.getElementById(b.dataset.scroll); if (t) t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }) } });
      watchV(document.querySelector('.hero'));
      { const hd = $('.hd'); let ly = scrollY;
        addEventListener('scroll', () => { const y = scrollY, b = document.querySelector('.burger'); if (b?.open || hd.matches(':hover') || hd.matches(':focus-within')) { ly = y; hd.classList.remove('hide'); return } if (y < 120) hd.classList.remove('hide'); else if (y > ly + 6) hd.classList.add('hide'); else if (y < ly - 6) hd.classList.remove('hide'); if (Math.abs(y - ly) > 6) ly = y }, { passive: true });
        hd.addEventListener('focusin', () => hd.classList.remove('hide')) }
      
      const staticAliases={'status-tracker':'shipment-tracking','eta-forecaster':'shipment-tracking'};
      const staticLinks=()=>{
        document.querySelectorAll('a[href^="#"]').forEach(a=>{
          const k=a.getAttribute('href').slice(1), key=staticAliases[k]||k;
          if(key==='home'||all[key]){
            a.dataset.route=key;
            a.href=key==='home'?'index.html':key+'.html';
          }else if(key==='how-it-works' && document.body.dataset.route!=='home') a.href='index.html#how-it-works';
          else if(key==='demo' && document.body.dataset.route!=='book-a-demo') a.href='book-a-demo.html';
        });
        document.querySelectorAll('main img,footer img').forEach(i=>{
          if(!i.hasAttribute('loading'))i.loading='lazy';
          i.decoding='async';
        });
      };
      const routeStatic=()=>{route();staticLinks();};
      addEventListener('hashchange', routeStatic); routeStatic();

      const hz = document.querySelector('.hero'), gl = document.getElementById('glow');
      if (hz && gl) {
        let tx = 0, ty = 0, x = 0, y = 0, raf = 0; const tick = () => { x += (tx - x) * .12; y += (ty - y) * .12; gl.style.transform = `translate(${x}px,${y}px)`; raf = Math.abs(tx - x) + Math.abs(ty - y) > .5 ? requestAnimationFrame(tick) : 0 };
        hz.addEventListener('pointermove', e => { const r = hz.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; if (!x && !y) { x = tx; y = ty } if (!raf) raf = requestAnimationFrame(tick) });
      }

      document.addEventListener('submit', e => {
        const f = e.target.closest('form.demo'); if (!f) return; e.preventDefault(); const m = f.querySelector('.msg');
        const bad = [...f.querySelectorAll('[required]')].find(i => !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
        if (bad) { m.className = 'msg'; m.textContent = 'Please complete ' + bad.parentElement.firstChild.textContent.trim().toLowerCase() + '.'; bad.focus(); return }
        m.className = 'msg ok-msg'; m.textContent = 'Thanks, ' + f.n.value.trim().split(' ')[0] + '. Form submissions are not connected in this preview, so nothing was sent yet.'; f.reset();
      });
    }

// Compact navigation: dismiss desktop menus with Escape, preserving keyboard focus flow.
document.addEventListener('keydown',function(e){
  if(e.key!=='Escape')return;
  const a=document.activeElement;
  if(a&&a.closest&&a.closest('#nav .ni')){
    const item=a.closest('#nav .ni');item.classList.add('nav-dismissed');
    a.blur();const trigger=item.querySelector('.nt');if(trigger)trigger.focus({preventScroll:true});
    item.addEventListener('focusout',function clear(ev){if(!item.contains(ev.relatedTarget)){item.classList.remove('nav-dismissed');item.removeEventListener('focusout',clear)}});
  }
  const b=document.querySelector('.burger');if(b?.open){b.open=false;b.querySelector('summary')?.focus({preventScroll:true})}
});
document.addEventListener('pointerover',function(e){const item=e.target.closest?.('#nav .ni');if(item&&item.classList.contains('nav-dismissed')&&!item.contains(e.relatedTarget))item.classList.remove('nav-dismissed')});
