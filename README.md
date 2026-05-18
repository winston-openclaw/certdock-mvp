# CertDock MVP

Frontend prototype for an MSP-first Cyber Essentials readiness and evidence portal.

## Product position

**CertDock** helps MSPs and Cyber Essentials consultants manage client readiness, evidence collection, remediation tasks, renewals, and assessor-ready exports from one workspace.

The wedge is deliberately narrow: evidence workflow and renewal management, not a full endpoint security or GRC platform.

## Run locally

```bash
npm install
npm run dev
```

## Current scope

- Portfolio dashboard
- Client readiness list
- Cyber Essentials five-control checklist
- Evidence status mock UI
- Remediation task table
- Assessor export preview
- Responsive marketing/product feel

## Next MVP steps

- Add routes for client detail and evidence upload
- Replace mock data with API/data layer
- Add auth and multi-tenant org model
- Add file storage and audit log
- Build export pack generation
- Validate with MSPs before deep backend investment
