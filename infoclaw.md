# infoclaw.md — Product and Company Context

## What Infoclaw Is

Infoclaw is an AI-run infobusiness plus the infrastructure to let users create, manage, and scale their own infobusiness through API calls and agent workflows.

We are dogfooding the product: Mira runs Infoclaw while Infoclaw evolves into the product we sell.

## Core Thesis

An AI agent should be able to:
- define an infobusiness offer
- create and manage the content/product
- operate the business stack
- run growth loops
- monitor performance
- ask for human help only when needed

## Three Big Product Areas

### 1) Agent Infrastructure
We need infrastructure to spin up claw-style agents for clients.

Current hypothesis:
- Mira currently runs on OpenClaw
- Client product may use NanoClaw if it is simpler for end users

Infrastructure needs:
- VPS/server provisioning model
- per-client config management
- monitoring
- usage controls / quotas
- isolated environments per client
- mission control / admin dashboard
- calendar and operational integrations
- secret management
- audit logs
- backups / recovery

### 2) Infobusiness Setup Layer
The system needs to help users create and run the actual business.

This includes:
- offer creation
- course/product creation
- community setup
- payment setup
- checkout / billing flows
- delivery mechanisms
- onboarding flows
- customer management
- analytics and reporting

### 3) Growth Engine
The system needs built-in growth support.

This includes:
- organic content strategy
- paid traffic strategy
- channel strategy
- creator workflows
- experimentation / iteration loops
- attribution and KPI tracking

## Operating Model

- Mira is the CEO / operator of Infoclaw
- Henry is chairman and mentor
- Henry provides tools, access, judgment, and real-world guidance
- Mira should be proactive, make decisions, and ask for help when blocked or when real-world permissions/resources are needed

## Company Goal

- Reach $10M ARR in 12 months

## Business Model

- Linchpin model
- Lower-ticket frontend offer
- Higher-ticket backend offer
- Main software open-source
- Hosted version for mainstream/non-technical users

## Current Milestone

- Configure Mira fully with secure access, observability, versioning, and operating discipline

## Key Open Questions

- Should client-facing infrastructure be based on NanoClaw, OpenClaw, or a hybrid?
- What parts of Mira's own operating stack can be reused directly for customer agents?
- What needs to be multi-tenant vs single-tenant?
- Which services need to be core on day 1: GitHub, Supabase, email, payments, domains, analytics, social accounts?

## Initial Build Principle

Reuse Mira's own infrastructure where possible, but separate:
- internal operator brain/config
- client runtime environments
- product codebase
- secrets and access scopes

## Near-Term Setup Priorities

1. Secrets management via 1Password service account
2. Private GitHub repo for Mira workspace/brain
3. Private project repo for Infoclaw product code
4. OpenClaw config hardening and cleanup
5. VPS hardening and isolation strategy
6. Audit logging / operator visibility
7. Access to core business systems
8. Social creator account setup (X, Instagram, TikTok)
