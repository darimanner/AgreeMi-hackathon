import type { BackendAiAnalysis, BackendMessage } from '../shared/api';

export const demoMessages: BackendMessage[] = [
  {
    "id": "demo-1",
    "chat_id": "demo-chat",
    "author_id": "demo-client",
    "role": "client",
    "content": "Hi Alex! Here are our requirements for the PawCare booking app. Could you review them before we agree on scope?",
    "created_at": "2026-11-23T02:10:02.567325Z",
    "attachments": []
  },
  {
    "id": "demo-2",
    "chat_id": "demo-chat",
    "author_id": "demo-developer",
    "role": "developer",
    "content": "Hi Olivia, sure. Attach the spec here and the AI will flag gaps before we estimate.",
    "created_at": "2026-11-23T02:10:11.823944Z",
    "attachments": []
  },
  {
    "id": "demo-3",
    "chat_id": "demo-chat",
    "author_id": "demo-client",
    "role": "client",
    "content": "Requirements v1 attached.",
    "created_at": "2026-11-23T02:10:15.216425Z",
    "attachments": [
      {
        "id": "demo-4",
        "filename": "PawCare-requirements-v1.pdf",
        "content_type": "application/pdf"
      }
    ]
  },
  {
    "id": "demo-5",
    "chat_id": "demo-chat",
    "author_id": null,
    "role": "ai",
    "content": "**Analysis complete** (score: 45/100)\n\n# PawCare Requirements Review\n\n## Summary\nPawCare is an early-stage requirements document for an online veterinary booking platform serving three clinics. It defines three user roles (pet owner, front desk, vet), a basic booking flow, cancellation and payment rules, notifications, and pet medical history. The document is concise and readable, but it contains a direct contradiction in the cancellation policy, lacks acceptance criteria, and omits several critical functional and non-functional requirements needed for implementation.\n\n## Risks\n- **Contradictory cancellation policy**: The document states owners can cancel at any time free of charge, but also charges 50% for cancellations under 24 hours. This will cause disputes and requires clarification before development.\n- **Unrealistic timeline**: A six-week launch is unlikely given the scope, which includes online payments, medical record storage/downloads, multi-clinic scheduling, and role-based access.\n- **Ambiguous scheduling logic**: Surgery takes longer than 30 minutes, but no duration, slot granularity, or vet availability rules are defined.\n- **Vague notification rule**: Reminders are required \"before the visit\" with no timing, channel, or escalation defined.\n\n## Unrealistic Parts\n- Launching in 6 weeks with online payments, medical history downloads, and confirmed bookings across three clinics is aggressive without a defined MVP scope.\n- \"Owners can cancel a visit at any time free of charge\" conflicts directly with the 24-hour fee rule.\n\n## Missing Requirements\n- Authentication, authorization, and session management.\n- Payment gateway selection, capture, refund, and partial-charge logic.\n- Vet working hours, availability, and time-off management.\n- Service catalog and pricing administration.\n- Exact reminder timing and delivery channels (email, SMS, push).\n- Data privacy, access control, and retention for medical records.\n- Concurrency handling for simultaneous slot bookings.\n\n## Unclear Acceptance Criteria\n- \"The app must be fast\" has no measurable performance threshold.\n- \"Work on phones\" does not specify operating systems, browsers, or responsive vs. native app.\n- \"Before the visit\" does not specify how long before.\n\n## Technical Concerns\n- Race conditions when two owners book the same slot simultaneously.\n- Payment capture versus refund logic when cancellations trigger a 50% fee.\n- Secure storage and role-based access for lab results and visit notes.\n- Timezone handling across clinics and pet owners.\n\n## Recommended Next Steps\n1. Resolve the cancellation policy contradiction with the client.\n2. Define an MVP scope and adjust the six-week timeline or reduce features.\n3. Add acceptance criteria with measurable performance and support targets.\n4. Specify vet availability and slot generation rules.\n5. Select a payment provider and define refund workflows.\n6. Draft security and privacy requirements for medical history data.\n\n- [CRITICAL] **Contradictory cancellation policy**: Clarify whether cancellations are always free, always fee-based under 24 hours, or subject to exceptions. Define the refund workflow and update the requirements.\n- [HIGH] **Surgery duration and slot length undefined**: Define service-specific durations, slot granularity, and how surgery appointments are booked and priced.\n- [MEDIUM] **Reminder timing and channel unspecified**: Specify reminder triggers, lead times, channels, and opt-out behavior.\n- [HIGH] **Six-week launch timeline is unrealistic for stated scope**: Define an MVP feature set, phase post-launch items, or extend the timeline based on a detailed estimate.\n- [HIGH] **Online payment requirements lack provider and refund logic**: Select a payment provider, define capture/refund flows, and specify how the 50% late-cancellation fee is collected.\n- [HIGH] **Vet availability and slot generation not defined**: Add requirements for clinic/vet schedules, working hours, break times, and slot generation logic.\n- [MEDIUM] **Performance and device requirements are not measurable**: Define measurable performance criteria and a device/browser support matrix.\n- [MEDIUM] **No authentication or authorization requirements**: Add authentication, authorization, and access-control requirements for all user roles.\n- [MEDIUM] **Medical history lacks security and access-control requirements**: Specify data encryption, role-based access, audit logs, and applicable privacy compliance for medical records.\n- [INFO] **No acceptance criteria or definition of done**: Add acceptance criteria for each major user story and feature.",
    "created_at": "2026-11-23T02:12:02.402729Z",
    "attachments": []
  },
  {
    "id": "demo-6",
    "chat_id": "demo-chat",
    "author_id": "demo-developer",
    "role": "developer",
    "content": "Thanks Olivia. The AI flagged a few gaps: the cancellation policy contradicts itself, the payment provider is missing and surgery has no duration. Could you update the spec?",
    "created_at": "2026-11-23T02:14:16.668622Z",
    "attachments": []
  },
  {
    "id": "demo-7",
    "chat_id": "demo-chat",
    "author_id": "demo-client",
    "role": "client",
    "content": "Done, v2: Stripe with a 20% deposit, free cancellation up to 24h, visit durations and an admin role.",
    "created_at": "2026-11-23T02:14:20.093504Z",
    "attachments": [
      {
        "id": "demo-8",
        "filename": "PawCare-requirements-v2.pdf",
        "content_type": "application/pdf"
      }
    ]
  },
  {
    "id": "demo-9",
    "chat_id": "demo-chat",
    "author_id": null,
    "role": "ai",
    "content": "**Analysis complete** (score: 45/100)\n\n## Summary\nPawCare is a veterinary clinic booking platform with three clinics and four user roles: pet owner, front desk, vet, and clinic admin. Core features include online booking, Stripe deposits, email/SMS reminders, and pet medical history. The document is readable and outlines the happy path, but it omits critical implementation details for payments, concurrency, security, and regulatory compliance.\n\n## Risks\n- Payment mismatch: a 20% deposit cannot cover a 50% late-cancellation fee, and no refund or capture logic is defined.\n- Concurrency: the 10-minute slot hold lacks locking, expiration, or idempotency, risking double bookings.\n- Compliance: medical data retention is stated, but GDPR/health-data safeguards (consent, encryption, erasure, audit logs) are missing.\n- Timeline: launching booking, Stripe integration, and real-time reminders in 6 weeks is unrealistic.\n\n## Unrealistic Parts\n- Delivering Stripe payments, real-time dashboard updates, and SMS/email reminders within 6 weeks.\n- Expecting real-time front-desk updates without specifying WebSockets, polling, or connection fallback.\n\n## Missing Requirements\n- Authentication, authorization, session management, and password reset for all roles.\n- Vet availability, clinic working hours, timezone handling, and appointment buffers.\n- Cancellation fee collection, no-show definition, and dispute workflow.\n- File-upload security (virus scanning, storage, signed URLs) for 20 MB PDF lab results.\n- GDPR consent, right to erasure, and breach-notification procedures for medical records.\n\n## Unclear Acceptance Criteria\n- \"Real time\" dashboard updates have no latency SLA or delivery technology.\n- \"Under 2 seconds on 4G\" has no defined metric (FCP, LCP) or testing method.\n- No acceptance criteria for deposit refunds, slot expiration, or failed payments.\n\n## Technical Concerns\n- Race conditions during the 10-minute slot hold across three clinics.\n- Stripe webhook handling for failed deposits and partial charges.\n- Secure storage and delivery of 20 MB medical PDFs.\n- Real-time synchronization of bookings across clinics.\n\n## Recommended Next Steps\n1. Extend the launch timeline to 10-12 weeks or reduce MVP scope.\n2. Define payment capture/refund policy and reconcile the 20% deposit with the 50% late fee.\n3. Add database-level locking and a slot-expiration job.\n4. Specify authentication, authorization, and GDPR controls before storing medical data.\n5. Write acceptance criteria using Given/When/Then for each user story.\n6. Select a real-time technology (WebSockets or SSE) and define offline/fallback behavior.\n\n- [HIGH] **Unrealistic launch timeline**: Extend the timeline to at least 10-12 weeks or reduce MVP scope by deferring real-time dashboard or SMS notifications.\n- [HIGH] **Deposit amount does not cover cancellation fee**: Define the payment capture and refund flow, specify if the full amount is authorized at booking, and detail how late fees are collected after the visit.\n- [HIGH] **Slot hold lacks concurrency control**: Implement database-level locking or optimistic concurrency, define a slot-expiration background job, and specify behavior when payment times out.\n- [MEDIUM] **Real-time dashboard undefined**: Specify the real-time mechanism, maximum latency, and offline/fallback behavior for the dashboard.\n- [HIGH] **Medical data compliance gaps**: Add GDPR compliance requirements, encryption, audit logs, data retention/deletion procedures, and breach-notification processes.\n- [HIGH] **Missing authentication and authorization**: Add authentication and authorization requirements including MFA, session timeout, and an RBAC matrix for owners, front desk, vets, and admins.\n- [MEDIUM] **Vague performance requirement**: Specify Core Web Vitals targets, testing methodology (e.g., Lighthouse on throttled 4G), and real-user monitoring.\n- [MEDIUM] **File upload security underspecified**: Add requirements for antivirus scanning, MIME-type validation, encrypted storage, and time-limited signed URLs for medical file downloads.",
    "created_at": "2026-11-23T02:15:52.853053Z",
    "attachments": []
  },
  {
    "id": "demo-10",
    "chat_id": "demo-chat",
    "author_id": null,
    "role": "ai",
    "content": "**Diff v1 → v2** (score: 45 → 45, +0)\n\nThe overall score remained flat at 45/100 between Version A and Version B. Version B removes several earlier findings, including the critical cancellation-policy contradiction, but adds new high-severity issues around deposit coverage, slot concurrency, and GDPR compliance. Authentication and medical-data security findings worsened from medium to high, shifting the risk profile without improving the aggregate score.\n\n- [REMOVED] **Contradictory cancellation policy**: The direct contradiction between free cancellation and the 24-hour fee is no longer listed as a critical finding, though a related payment mismatch remains in Version B.\n- [REMOVED] **Surgery duration and slot length undefined**: This finding is absent from Version B, even though scheduling details remain unspecified elsewhere in the document.\n- [REMOVED] **Reminder timing and channel unspecified**: Version B specifies email and SMS reminders, so this particular gap is no longer flagged as a finding.\n- [REMOVED] **Online payment requirements lack provider and refund logic**: This general payment finding was replaced by a more specific issue about the 20% deposit not covering the 50% late-cancellation fee.\n- [REMOVED] **Vet availability and slot generation not defined**: Version B no longer lists this as a standalone finding, though vet availability remains in the missing requirements list.\n- [REMOVED] **No acceptance criteria or definition of done**: Version B discusses unclear acceptance criteria but does not include this as an info-level finding.\n- [ADDED] **Deposit amount does not cover cancellation fee**: New finding that a 20% deposit cannot cover a 50% late-cancellation fee, with no defined process for collecting the difference or issuing refunds.\n- [ADDED] **Slot hold lacks concurrency control**: New finding that the 10-minute slot hold has no locking, expiration job, or idempotency strategy, risking double bookings.\n- [ADDED] **Real-time dashboard undefined**: New finding that real-time front-desk updates lack a defined technology, latency SLA, or connection fallback behavior.\n- [ADDED] **File upload security underspecified**: New finding that 20 MB PDF lab results lack virus scanning, file-type validation, storage location, and signed URL access control.\n- [WORSENED] **Missing authentication and authorization** (medium → high): Severity increased from medium to high as the absence of authentication, session management, and RBAC is now treated as a critical gap for all roles.\n- [WORSENED] **Medical data compliance gaps** (medium → high): Severity increased from medium to high, now explicitly citing GDPR, consent management, right to erasure, encryption, access logging, and breach notification.",
    "created_at": "2026-11-23T02:16:44.516931Z",
    "attachments": []
  },
  {
    "id": "demo-11",
    "chat_id": "demo-chat",
    "author_id": null,
    "role": "ai",
    "content": "### Executive Summary (v2)\n**Quality Score: 45/100**\n\n## TODO\n\n- [ ] Extend launch timeline to 10-12 weeks or reduce MVP scope to booking, Stripe deposits, and reminders only.\n- [ ] Define payment capture/refund policy to reconcile the 20% deposit with the 50% late-cancellation fee, including partial charge and refund logic.\n- [ ] Implement database-level locking and a scheduled slot-expiration job for the 10-minute hold to prevent double bookings.\n- [ ] Specify GDPR and health-data controls: consent management, right to erasure, encryption at rest/in transit, access logging, and breach-notification procedures.\n- [ ] Define authentication, authorization, session management, role-based access control, and password reset flows for pet owner, front desk, vet, and clinic admin roles.\n- [ ] Select a real-time technology (WebSockets or SSE), define a latency SLA, and specify offline/fallback behavior for front-desk dashboard updates.\n- [ ] Add virus scanning, file-type validation, signed URL delivery, and access control for 20 MB PDF lab result uploads.\n- [ ] Define a concrete performance metric (e.g., LCP), testing tool, and monitoring requirement for the under-2-seconds-on-4G requirement.",
    "created_at": "2026-11-23T02:17:44.516931Z",
    "attachments": []
  },
  {
    "id": "demo-12",
    "chat_id": "demo-chat",
    "author_id": null,
    "role": "system",
    "content": "The PawCare booking app requirements advanced to v2, but the AI review score remained flat at 45/100. Olivia added Stripe with a 20% deposit, free cancellation up to 24 hours, visit durations, and an admin role, resolving the earlier cancellation contradiction. However, high-severity blockers remain: the 20% deposit does not cover the 50% late-cancellation fee, slot holds lack concurrency control, and medical data lacks GDPR/security requirements. The team also needs to resolve the unrealistic six-week timeline, with analysis suggesting a 10-12 week launch or reduced MVP scope.",
    "created_at": "2026-11-23T02:18:44.516931Z",
    "attachments": []
  }
];

export const demoAnalysis: BackendAiAnalysis = {
  "document_markdown": "PawCare: online booking for a vet clinic\nRequirements, version 2. Updated after the review with the developer.\n\n1. Goal\n\nPet owners book visits to our three clinics online instead of calling. The front desk sees all bookings in\none place.\n\n2. Users\n\nPet owner: registers, adds pets, books and cancels visits.\n\nFront desk: sees the schedule of its clinic, confirms bookings, books on behalf of owners who call.\n\nVet: sees own visits for the day and writes visit notes.\n\nClinic admin: manages vets, services, prices and working hours.\n\n3. Booking\n\nAn owner picks a clinic, a vet, a service and a free time slot.\n\nEach service has a fixed duration set by the admin: checkup 30 min, vaccination 15 min, surgery 2\nhours.\n\nFree cancellation up to 24 hours before the visit. Later cancellations and no-shows cost 50% of the\nservice price.\n\nOwners pay a 20% deposit online with Stripe when booking; the rest is paid at the clinic.\n\nTwo owners cannot book the same slot: the slot is held for 10 minutes during payment.\n\n4. Notifications\n\nEmail and SMS reminder 24 hours and 2 hours before the visit.\n\nThe front desk sees new bookings on its dashboard in real time.\n\n5. Pets and medical history\n\nOwners add pets with name, species, breed and date of birth.\n\nVets attach visit notes and lab results (PDF, up to 20 MB) to the pet's history.\n\nOwners can download the full medical history as PDF.\n\nMedical data is stored in the EU and kept for 5 years after the last visit.\n\n6. Other\n\nPages load in under 2 seconds on a 4G phone.\n\nLaunch in 6 weeks with booking and reminders; medical history follows in phase 2.\n\n",
  "analysis_markdown": "## Summary\nPawCare is a veterinary clinic booking platform with three clinics and four user roles: pet owner, front desk, vet, and clinic admin. Core features include online booking, Stripe deposits, email/SMS reminders, and pet medical history. The document is readable and outlines the happy path, but it omits critical implementation details for payments, concurrency, security, and regulatory compliance.\n\n## Risks\n- Payment mismatch: a 20% deposit cannot cover a 50% late-cancellation fee, and no refund or capture logic is defined.\n- Concurrency: the 10-minute slot hold lacks locking, expiration, or idempotency, risking double bookings.\n- Compliance: medical data retention is stated, but GDPR/health-data safeguards (consent, encryption, erasure, audit logs) are missing.\n- Timeline: launching booking, Stripe integration, and real-time reminders in 6 weeks is unrealistic.\n\n## Unrealistic Parts\n- Delivering Stripe payments, real-time dashboard updates, and SMS/email reminders within 6 weeks.\n- Expecting real-time front-desk updates without specifying WebSockets, polling, or connection fallback.\n\n## Missing Requirements\n- Authentication, authorization, session management, and password reset for all roles.\n- Vet availability, clinic working hours, timezone handling, and appointment buffers.\n- Cancellation fee collection, no-show definition, and dispute workflow.\n- File-upload security (virus scanning, storage, signed URLs) for 20 MB PDF lab results.\n- GDPR consent, right to erasure, and breach-notification procedures for medical records.\n\n## Unclear Acceptance Criteria\n- \"Real time\" dashboard updates have no latency SLA or delivery technology.\n- \"Under 2 seconds on 4G\" has no defined metric (FCP, LCP) or testing method.\n- No acceptance criteria for deposit refunds, slot expiration, or failed payments.\n\n## Technical Concerns\n- Race conditions during the 10-minute slot hold across three clinics.\n- Stripe webhook handling for failed deposits and partial charges.\n- Secure storage and delivery of 20 MB medical PDFs.\n- Real-time synchronization of bookings across clinics.\n\n## Recommended Next Steps\n1. Extend the launch timeline to 10-12 weeks or reduce MVP scope.\n2. Define payment capture/refund policy and reconcile the 20% deposit with the 50% late fee.\n3. Add database-level locking and a slot-expiration job.\n4. Specify authentication, authorization, and GDPR controls before storing medical data.\n5. Write acceptance criteria using Given/When/Then for each user story.\n6. Select a real-time technology (WebSockets or SSE) and define offline/fallback behavior.",
  "score": 45,
  "findings": [
    {
      "id": "F-001",
      "quote": "Launch in 6 weeks with booking and reminders; medical history follows in phase 2.",
      "title": "Unrealistic launch timeline",
      "end_line": 53,
      "severity": "high",
      "start_line": 53,
      "explanation": "The document commits to launching booking, Stripe payments, real-time dashboard updates, and email/SMS reminders in 6 weeks. This scope is too large for a secure, tested MVP and ignores compliance review for medical data.",
      "recommendation": "Extend the timeline to at least 10-12 weeks or reduce MVP scope by deferring real-time dashboard or SMS notifications."
    },
    {
      "id": "F-002",
      "quote": "Owners pay a 20% deposit online with Stripe when booking; the rest is paid at the clinic.",
      "title": "Deposit amount does not cover cancellation fee",
      "end_line": 29,
      "severity": "high",
      "start_line": 29,
      "explanation": "Owners pay only a 20% deposit, but late cancellations and no-shows cost 50% of the service price. The document does not explain how the additional 30% is collected, whether the card is charged later, or how refunds work for free cancellations.",
      "recommendation": "Define the payment capture and refund flow, specify if the full amount is authorized at booking, and detail how late fees are collected after the visit."
    },
    {
      "id": "F-003",
      "quote": "Two owners cannot book the same slot: the slot is held for 10 minutes during payment.",
      "title": "Slot hold lacks concurrency control",
      "end_line": 31,
      "severity": "high",
      "start_line": 31,
      "explanation": "The slot is held for 10 minutes during payment, but no locking mechanism, expiration job, or idempotency strategy is specified. Race conditions could allow two owners to book the same slot.",
      "recommendation": "Implement database-level locking or optimistic concurrency, define a slot-expiration background job, and specify behavior when payment times out."
    },
    {
      "id": "F-004",
      "quote": "The front desk sees new bookings on its dashboard in real time.",
      "title": "Real-time dashboard undefined",
      "end_line": 37,
      "severity": "medium",
      "start_line": 37,
      "explanation": "The front desk must see new bookings in real time, but the document does not define the technology (WebSockets, SSE, polling), latency SLA, or fallback behavior during connection loss.",
      "recommendation": "Specify the real-time mechanism, maximum latency, and offline/fallback behavior for the dashboard."
    },
    {
      "id": "F-005",
      "quote": "Medical data is stored in the EU and kept for 5 years after the last visit.",
      "title": "Medical data compliance gaps",
      "end_line": 47,
      "severity": "high",
      "start_line": 47,
      "explanation": "Medical data is stored in the EU and retained for 5 years, but GDPR and health-data requirements are missing: consent management, right to erasure, encryption at rest/in transit, access logging, and breach notification.",
      "recommendation": "Add GDPR compliance requirements, encryption, audit logs, data retention/deletion procedures, and breach-notification processes."
    },
    {
      "id": "F-006",
      "quote": "Pet owner: registers, adds pets, books and cancels visits.",
      "title": "Missing authentication and authorization",
      "end_line": 11,
      "severity": "high",
      "start_line": 11,
      "explanation": "User registration is mentioned, but no authentication mechanism, password policy, session management, role-based access control, or password reset flow is specified for any role.",
      "recommendation": "Add authentication and authorization requirements including MFA, session timeout, and an RBAC matrix for owners, front desk, vets, and admins."
    },
    {
      "id": "F-007",
      "quote": "Pages load in under 2 seconds on a 4G phone.",
      "title": "Vague performance requirement",
      "end_line": 51,
      "severity": "medium",
      "start_line": 51,
      "explanation": "Pages must load in under 2 seconds on a 4G phone, but no metric is defined (FCP, LCP, full load), no testing tool is specified, and no monitoring requirement exists.",
      "recommendation": "Specify Core Web Vitals targets, testing methodology (e.g., Lighthouse on throttled 4G), and real-user monitoring."
    },
    {
      "id": "F-008",
      "quote": "Vets attach visit notes and lab results (PDF, up to 20 MB) to the pet's history.",
      "title": "File upload security underspecified",
      "end_line": 43,
      "severity": "medium",
      "start_line": 43,
      "explanation": "Vets can attach PDF lab results up to 20 MB, but no virus scanning, file-type validation, storage location, or access control (signed URLs) is defined.",
      "recommendation": "Add requirements for antivirus scanning, MIME-type validation, encrypted storage, and time-limited signed URLs for medical file downloads."
    }
  ],
  "generated_at": "2026-11-23T02:15:52.853053Z"
};
