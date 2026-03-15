# vision.md — Parcorp

## Project
Parcorp

## Context
Parcorp is a client growth operation for selling a personal-trainer offer/course.

Current commercial stack:
- Traffic: Facebook Ads
- Landing page: WordPress + Elementor
- Checkout: Hub.la
- Upsell page: WordPress
- Course delivery: Hub.la

Reference offer currently being sold:
- https://saizenschool.com.br/wmc-curso/

## Goal
Build a local-only operator system that lets Henry run this business alone with much better visibility, faster decisions, and gradually increasing operational leverage.

This is not a production SaaS at first.
This is an internal growth-operator tool and workflow stack.

## What growth operator means here
The operator owns the full growth machine end-to-end:
- ad traffic performance
- funnel conversion rates
- landing-page performance
- checkout performance
- upsell performance
- revenue vs spend
- experiment tracking
- playbooks and decision rules
- repetitive operational actions across the stack

The operator should be able to answer every day:
- what is working?
- what is broken?
- where is money leaking?
- what should change next?
- what can be automated safely?

## Core north-star numbers
The main numbers are:
- revenue
- ad spend
- ROAS
- conversion rate for every funnel phase:
  - impressions
  - clicks
  - page views
  - checkout visits
  - sales
  - upsells

## Funnel
Facebook Ads -> WordPress/Elementor landing page -> Hub.la checkout -> WordPress upsell page -> Hub.la course delivery

## Pricing
Known current prices:
- one page at 197 USD
- another page at 297 USD

The system must help discover where pricing differs and which funnel/page is tied to which pricing logic.

## Access and integration requirements
Non-negotiable integrations to support over time:
- Facebook Ads data
- Hub.la checkout / sales / delivery data
- WordPress / Elementor funnel data where possible
- Google Drive / Google Sheets / related Google workspace documents

Google access goal:
- both browser-level usability and structured integration over time

Facebook access goal:
- do this by the book through the API
- browser access may help with setup, but do not bot or automate Facebook Ads through suspicious browser behavior for now

## 5-step execution plan

### Step 1 — Visibility
Create a simple local dashboard with frontend + backend working locally.
No auth, no production hardening, no performance optimization obsession.
The goal is one trustworthy place to see the business.

This step includes:
- local app
- connectors/import layer for the necessary providers
- unified dashboard
- core funnel metrics
- simple operator views

Henry is still the operator.

### Step 2 — Assisted operations
Give Mira the ability to help with small operational actions.
Examples:
- check Google Sheets
- update data in Sheets
- inspect campaign state
- make simple low-risk updates when appropriate

Henry is still the operator.
Mira assists with execution.

### Step 3 — Operating system
Define the business strategy layer clearly:
- metrics
- targets
- playbooks
- systems
- rules
- structures
- what Mira can do alone
- what needs approval

At this step Mira has enough context to help run the business with Henry, not just observe it.

### Step 4 — Semi-automation
Create rule-based and workflow-based actions that can safely move parts of the business without manual repetition.
Examples:
- alerts
- reporting loops
- automated checks
- small rule-based actions
- structured operating workflows

Henry is still the operator, but Mira has enough context and systems to run meaningful parts with him.

### Step 5 — Advanced workflows
Build advanced workflows that can materially move metrics and harden the system.
Examples:
- creative generation pipelines
- funnel iteration workflows
- testing systems
- more advanced rule engines
- higher-confidence operational automations

## Product philosophy
- Start local
- Start simple
- Start operator-first
- Start with visibility before automation
- Prefer useful tools over big platforms
- Prefer trustworthy data over flashy dashboards
- Build leverage gradually

## Likely first software shape
Version 1 should probably include:
- dashboard
- funnel metrics
- experiment tracker
- creative tracker
- daily operator view
- notes / actions / next-step layer

## Key design constraint
The software should help a single strong operator run the business better first.
Only after that should it become more automated.

## Main open questions for implementation
- What exact APIs/exports are available from each provider?
- What data is easiest to trust first?
- What actions are safe enough for Mira to do in step 2?
- What should stay manual even after step 4?
- How should Google browser access and structured integration coexist?
