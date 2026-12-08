## Summary

Adtorise PMS is a platform where marketing agencies bring Google, Meta and Bing ad performance, projects, teams and reports into one place. I worked across the whole platform, including the dashboards, report-generation automation, role-based access, API integration and deployment pipelines.

## The problem

An agency running ads for several clients usually checks each ad network separately. Revenue, cost per acquisition, click-through rate and conversions sit in different accounts, with different layouts. Someone then copies figures into a spreadsheet to build the client report, and repeats it next month. The work is slow, easy to get wrong, and it hides the question the client actually asks: is the money working? A single platform has to collect the figures, show them consistently and turn them into reports.

## My role

This was a team project, and I worked on it across the product rather than on a single screen. My work covered dashboards for ad-platform figures such as revenue, CPA and CTR, automating report generation, role-based access, REST API integration and the CI/CD deployment pipelines. The platform is still being developed. Colleagues worked on it too, so this page describes the product and my areas of work without claiming that every part of it is mine alone.

## What I built

- **Connected ad accounts** for Google, Meta and Bing, so figures arrive in the product instead of being retyped.
- **Unified dashboards** showing revenue, CPA, CTR and conversions, so an account manager compares channels in one view.
- **Projects, clients and team management**, because reports only make sense when they are tied to who the work is for and who is doing it.
- **Role-based access**, so people see the clients and actions that belong to their role.
- **Report generation automation**, to remove the repeated copy-and-paste step from the reporting cycle.
- **Alerts**, so a change can be noticed before the monthly review.
- **A public product page** that explains the features, steps and plans to new agencies.
- **Deployment pipelines**, so releases follow the same checked steps each time.

The product is built with Next.js, TypeScript and Tailwind CSS, with REST APIs behind it.

## What a reporting dashboard has to get right

**One definition per metric.** Ad networks count conversions and attribute revenue differently. A dashboard has to say which source a number came from and over which dates, or two honest figures look like a mistake.

**Failure must be visible.** If one ad account cannot be reached, showing zero is worse than showing nothing. The screen should say that data is missing or stale and when it was last updated.

**Load what is needed.** Reporting pages tempt you to fetch everything at once. Loading by date range and by section keeps the first view quick, and charts need text values alongside them so they are readable without colour alone.

## Result

Agencies can see ad performance from three networks, manage projects and teams and generate reports inside one product, instead of assembling the same information by hand from separate accounts. I have not published hours saved or user numbers, because I do not have figures I can share.

## What I would improve next

I would add clearer freshness labels on every figure and more automated checks around report output. This work connects to my [automation and API integration](/services/automation-integrations) service.
