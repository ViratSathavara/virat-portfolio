## Summary

Quick Hub is a platform that helps small businesses run campaigns, talk to customers and automate everyday workflows, and I worked on it at Cloudpeak Technologies. I developed automation modules with React.js and NestJS and integrated real-time messaging, WhatsApp support and campaign management.

## The problem

A small business often handles marketing and customer messages by hand. Someone exports a contact list, sends the same offer one chat at a time, and tries to remember who replied. Follow-ups are forgotten when the day gets busy, and conversations live on individual phones where colleagues cannot see them. The product's purpose is to put campaigns, conversations and repeatable steps into one workspace, so a small team can keep up with customers without doing each step manually.

## My role

I was a Software Developer at Cloudpeak Technologies Pvt. Ltd. in Pune from June 2024 to April 2025. On Quick Hub I developed business automation modules using React.js and NestJS, integrated WebSockets, WhatsApp support, campaign management and real-time communication, and improved the responsive interface and frontend performance. Quick Hub was a company product built by a team. It is private, so the picture above is an illustration with sample data, not a real screen.

## What I built and integrated

- **Business automation modules**, so repeated steps run as a workflow instead of a reminder in someone's head.
- **Campaign management**, to prepare and run outreach from one place.
- **Customer communication with WhatsApp support**, because that is where many customers already reply.
- **Real-time messaging over WebSockets**, so new messages appear without refreshing the page.
- **Responsive interface improvements**, for people checking conversations on smaller screens.
- **Frontend performance work**, since an inbox that lags is abandoned quickly.

The stack included React.js, NestJS, GraphQL, WebSockets, Node.js, Express.js and Tailwind CSS.

## What messaging automation has to get right

**Real-time connections drop.** Mobile networks and sleeping laptops break sockets. The interface has to reconnect, fetch what was missed and avoid showing the same message twice.

**Sending is not the same as delivering.** A campaign view should distinguish queued, sent, delivered and failed, so a business does not assume customers received something they never saw.

**Consent matters.** Messaging platforms have rules about who may be contacted and with what. A tool should make opting out easy and respect it across every campaign.

**Long lists need care.** Conversation and contact lists grow quickly. Loading them in pages and rendering only what is visible keeps the screen responsive.

**Automation needs an off switch.** When a customer replies, a person must be able to take over without an automatic message arriving on top of theirs.

## Result

The product offers campaigns, customer conversations, real-time messaging and automation workflows in one workspace, which replaces separate manual steps for a small team. I do not have usage or response figures that I am able to publish.

## What I would improve next

I would add clearer failure reporting for messages and a test mode for workflows before they reach real customers. This kind of work is covered by [automation and API integration](/services/automation-integrations).
