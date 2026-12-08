## Summary

This is an internal HR platform that covers attendance, leave, payroll and employee documents, built as a team project. The outcome is a single system where attendance data flows toward leave balances, loss-of-pay calculations and monthly payslips.

## The problem

In many companies, attendance lives in a time-tracking tool, leave requests arrive by message or email, and payroll is worked out in a spreadsheet at the end of the month. Someone has to reconcile all three. A missed entry or a copied row can change what a person is paid, and employees have no easy way to check their own balance. Documents and policies add another set of folders. An HR system has to connect these so the month-end figures come from records, not memory.

## My role

I am listing this as a team project that is still being developed. It is a private, internal system, so I show no real screens, names or data, and the company is not identified. This page describes what the system does so that you can judge the kind of workflow involved. For the detail of which parts I personally worked on, please ask me directly and I will answer within what I am allowed to share.

## What the system includes

- **Attendance synchronisation** from a time-tracking tool, so hours are not typed twice.
- **Leave balances and policy rules**, so a request is checked against the same rules for everyone.
- **Monthly payroll and PDF payslips**, produced from the attendance and leave records.
- **Loss-of-pay calculation**, which runs automatically from those records.
- **Policies and a document vault**, so current policies and employee files have one home.
- **Onboarding records**, so a new joiner's information is captured once.

The drawing above is an illustration with sample data. It is there to show the shape of a dashboard like this and is not a screen from the real system.

## What an HR and payroll system has to get right

**Access by role.** Salary and documents are sensitive. An employee should see their own records, a manager their team's leave, and only authorised HR staff payroll. These checks belong on the server, not only in the interface.

**Calculations you can explain.** When pay changes, someone will ask why. Each figure should be traceable to the days, leave and rules that produced it, and a payroll month should be locked once it is finalised so that history does not shift.

**Sync that fails loudly.** If attendance cannot be fetched, the system should say so before payroll runs, rather than treating missing days as absence.

**Corrections with a record.** People forget to clock in. Manual corrections are necessary, but they should show who changed what and when.

**Plain language for employees.** Most users open an HR system rarely. Leave balances, request status and payslips should be easy to find without training.

## Result

Attendance, leave, payroll and HR records are handled in one internal system, with attendance sync and loss-of-pay calculations automated. I have no time-saved or error-rate figures that I can publish, so none are claimed.

## What I would improve next

I would add a pre-payroll checklist that lists unresolved attendance and leave items before anyone can finalise a month. Related service: [ERP, HR and dashboard development](/services/erp-hr-systems).
