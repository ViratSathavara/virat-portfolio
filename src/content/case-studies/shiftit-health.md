## Summary

SHIFTit Health is a U.S. healthcare workforce platform, and I worked on its web portal for administrators and companies while at Coddit64. The outcome is one browser-based portal where shifts, workers, invoices, analytics, messaging and labour rules are managed together.

## The problem

A hospital shift is not just a time slot. It needs a worker with the right role, it has to respect labour rules, and once worked it turns into an invoice. When those steps live in separate tools, people copy details by hand, an unsuitable worker can be offered a shift, and managers cannot see which shifts are still open. The portal exists to keep that chain in one place, so the person creating a shift and the person billing for it work from the same record.

## My role

I was an Assistant System Engineer at Coddit64 (July 2025 to January 2026) and worked on the web portal. My part was frontend development: building and optimising responsive dashboards with Next.js and connecting them to REST APIs. I built modules for shift management, analytics, invoice management and real-time communication, and implemented the role-based shift eligibility and labour law configuration screens. The platform as a whole was a company product built by a team, and I do not claim the parts I did not work on.

## What I built

- **Management dashboards** for administrators and companies, so each group opens the portal on the information it acts on.
- **Shift creation and management**, because every other part of the product depends on an accurate shift record.
- **Analytics views**, to show what is happening across shifts without exporting data first.
- **Invoice management**, so billing follows from the work recorded in the portal.
- **Real-time communication**, for the questions and changes that cannot wait for an email.
- **Role-based eligibility**, so a shift is matched to workers whose role allows them to take it.
- **Labour law configuration**, so rules are set as data in the product instead of being remembered by whoever schedules.

The stack on the frontend was Next.js, TypeScript, Tailwind CSS and Material UI, talking to REST APIs.

## What this kind of portal has to get right

**Permissions are part of the interface.** Hiding a button is not security, and the server must enforce access. The screen still has to match what the person is allowed to do, or users hit errors they cannot understand.

**Rules should be explained, not just applied.** If a worker is not eligible for a shift, the person scheduling needs to know which rule blocked it. A silent empty list sends them back to a spreadsheet.

**Dense data needs states.** Tables and dashboards need loading, empty and error states designed from the start. A blank table that could mean "no shifts" or "request failed" is a real risk in healthcare scheduling.

## Result

The portal brings shift management, analytics, invoicing, real-time communication and eligibility rules into one web application. Before and after figures such as time saved or fill rate are not published here, because I only publish numbers I can back up.

## What I would improve next

I would keep tightening performance on the heaviest tables and add more accessibility checks for keyboard use. Similar work sits under my [ERP, HR and dashboard development](/services/erp-hr-systems) service.
