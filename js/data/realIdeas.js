// =============================================================================
// REAL IDEA DATA -- Customer Zero Idea Gallery (Engage Squared "AI Frontdoor")
// =============================================================================
// Source: https://ai-frontdoor.azurewebsites.net/ideas  (authenticated, read-only)
// Captured: 8 December 2026, by an authenticated session-scraped batch fetch of
//           every idea detail page visible in the live gallery at that moment.
// Count:    46 ideas (the full gallery at time of capture).
//
// FIELDS CAPTURED (exactly what the live site exposes to a signed-in viewer):
//   id, href, title, summary ("AI summary"), sections: {
//     "Who it helps", "Problem", "Value", "Tools and data",
//     "Current process", "New process"
//   }
//
// FIELDS *NOT* EXPOSED BY THE LIVE SITE (and therefore NOT present here):
//   submitter / contributor name, submission date, lifecycle/status,
//   vote count, comment/contribution list, structured blockers.
// The Innovation Universe prototype must NEVER fabricate these. Anywhere the
// experience needs them, it must either omit the field, derive it honestly
// from real text (see js/data/enrich.js -- e.g. "risk" notes are extracted
// verbatim from an idea's own Value text), or clearly label a value as a
// simulated/illustrative demo overlay (see enrich.js "simulatedStage").
//
// This file is machine-generated from a live scrape -- do not hand-edit.
// Regenerate by re-running the authenticated scrape documented in README.md.
// =============================================================================

export const REAL_IDEAS_SOURCE = {
  sourceUrl: "https://ai-frontdoor.azurewebsites.net/ideas",
  capturedAt: "2026-12-08",
  capturedBy: "authenticated session snapshot (46 ideas, full gallery at capture time)"
};

export const REAL_IDEAS = [
    {
        "id":  "e588a8be-c2d4-415b-867b-c7d5e4ebd3de",
        "href":  "/ideas/e588a8be-c2d4-415b-867b-c7d5e4ebd3de",
        "title":  "Speaking coach",
        "summary":  "Everyone at E² gets transcript-based speaking feedback after customer meetings that highlights filler words, tone and impolite language so our client-facing presence is more professional and wastes less time.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Employees of e2. When you speak with customers you may have areas of your speech such as impoliteness, use of filler words, etc, that you could improve. This could potentially be happening every meeting with a customer. This could cost the company in terms of reputation with our clients.",
                         "Value":  "Client experience: our presence in meetings is more professional and wastes less time",
                         "Tools and data":  "Teams",
                         "Current process":  "Currently no process",
                         "New process":  "The new process would be a speaking coach that will take your transcripts and offer you advice on your speaking. You take the feedback and apply it to future meetings."
                     }
    },
    {
        "id":  "df645474-11c8-46d9-bea7-c4f348b3f9df",
        "href":  "/ideas/df645474-11c8-46d9-bea7-c4f348b3f9df",
        "title":  "Performance / Career Planner",
        "summary":  "The whole company moves from spreadsheets to a portal and agent that pulls work and manager feedback to create visible goals and promotion paths, reducing manager admin and improving manager–employee clarity and relationships.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Having a career coach which requires less meeting time with manager and manager can feed into. Helping each person be able to see what goals and objectives they need to complete to progress in career, management can assign this. You would look at this in 1:1’s or monthly with line manager and have a clear understanding how to get promoted or progress",
                         "Value":  "Helps managers concentrate on other areas and means happy relationship with employee and managers",
                         "Tools and data":  "M365 Ecosystem",
                         "Current process":  "Using a spreadsheet with objectives or skills needed for each role",
                         "New process":  "A portal using an agent to look at what work you’ve done, feedback from manager and feedback to create goals"
                     }
    },
    {
        "id":  "81ea3d7d-11ab-4602-9b29-fa215427b0f3",
        "href":  "/ideas/81ea3d7d-11ab-4602-9b29-fa215427b0f3",
        "title":  "More free beer in the office",
        "summary":  "Provide small amounts of cold beer in the office for the whole company to boost informal connections, run as a one-month pilot and managed with a simple budget, sign-up and inventory process using Microsoft 365 tools.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Improve employee engagement",
                         "Value":  "Increase employee interconnectivity",
                         "Tools and data":  "Small amounts of Cold beer in the fridge",
                         "Current process":  "Open beer",
                         "New process":  "Open lots of beers"
                     }
    },
    {
        "id":  "470f14de-0420-46e0-90f1-1e80a3486b8c",
        "href":  "/ideas/470f14de-0420-46e0-90f1-1e80a3486b8c",
        "title":  "AI-Powered Resource \u0026 Skills Matching Agent",
        "summary":  "Whole company resource discovery is turned into a self‑service Copilot experience that searches Raven and ProjectWorks to cut time-to-identify by ~50% and reduce BU Lead enquiries 30–50%, by surfacing ranked candidate matches with availability and conflict flags.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Project Managers and BU Leads currently rely on manual communication to identify suitable people for new or upcoming projects.\n\nWhen staffing needs arise, PMs typically approach BU Leads to ask who has the required skills and availability. However, this information is spread across different systems: employee skills and competencies are stored in Raven, while project bookings and availability are tracked in ProjectWorks.\n\nThis creates a bottleneck, requiring BU Leads to repeatedly handle resource enquiries and manually cross-reference information.\n\nThe issue occurs whenever projects need staffing or resource changes are required. It consumes valuable time, slows down resource planning, and makes it harder to identify suitable talent across different teams and regions. It may also result in missed opportunities to utilise available internal expertise.",
                         "Value":  "The key business outcome is improved resource utilisation and faster project staffing, helping us allocate the right people to the right projects and reduce unallocated capacity.\n\nBy providing better visibility into skills and availability across teams and regions, we can identify suitable resources earlier, respond faster to new project opportunities, and reduce reliance on BU Leads for routine staffing enquiries.\n\nProposed success measures (targets to validate during a pilot):\n\n* Reduce time to identify suitable project candidates by 50%.\n* Reduce manual resource enquiries to BU Leads by 30–50%.\n* Improve billable utilisation by 1–2 percentage points through better matching of available resources to project demand.\n\nEven a small improvement in utilisation could translate into meaningful additional billable revenue without increasing headcount.",
                         "Tools and data":  "Currently, resource planning relies on two main systems:\n\n* Raven: Stores employee profiles, technical skills, competencies, certifications, and experience.\n* ProjectWorks: Tracks project allocations, bookings, and resource availability.\n\nProject Managers typically contact BU Leads via Microsoft Teams or meetings to identify suitable resources for upcoming projects. BU Leads manually review skills and availability across these systems, drawing on their knowledge of individual employees and teams.\n\nAlthough the relevant data already exists, it is not currently available through a unified, searchable interface that combines skills, experience, and availability.",
                         "Current process":  "1. Project Manager identifies a staffing need for a new or existing project, including required skills, seniority, timing, and expected allocation.\n2. PM contacts the relevant BU Lead, typically through Microsoft Teams or a meeting, to ask about suitable candidates.\n3. BU Lead reviews potential candidates, relying on their knowledge of employees, skills information in Raven, and project bookings in ProjectWorks.\n4. BU Lead checks availability and suitability, potentially coordinating with other BU Leads or PMs when resources are allocated to different projects or teams.\n5. PM receives recommendations and follows up to confirm availability and agree on resource allocation.\n\nMain bottleneck: The process depends heavily on BU Leads’ availability and personal knowledge. Information must be manually cross-referenced across systems, creating delays, repeated enquiries, and limited visibility of suitable resources across the organisation.",
                         "New process":  "The proposed solution is an AI-powered Resource Matching Agent integrated with Microsoft 365 Copilot, allowing Project Managers to discover suitable resources using natural language.\n\nProposed process:\n\n1. PM asks Copilot for suitable resources, specifying required skills, seniority, project dates, and allocation (e.g. “Find a senior Azure developer with AI experience available at least 50% next month”).\n2. Copilot retrieves information from Raven (skills, competencies, experience) and ProjectWorks (current bookings and availability).\n3. The agent recommends suitable candidates, ranked by skill match and availability, highlighting relevant experience, potential scheduling conflicts, and alternative options.\n4. PM reviews the recommendations and contacts the relevant BU Lead to confirm suitability and discuss allocation.\n5. BU Lead makes the final staffing decision, following the existing approval and booking process.\n\nWhat changes: Manual searching, cross-referencing systems, and routine resource discovery enquiries are automated through Copilot.\n\nWhat stays the same: BU Leads retain ownership of resource allocation decisions, and ProjectWorks remains the system of record for bookings.\n\nThis creates a self-service resource discovery experience within Microsoft 365 Copilot, reducing administrative overhead while improving staffing speed and visibility of available talent across the organisation."
                     }
    },
    {
        "id":  "1000f5aa-6d9f-4da3-8bec-854e1f8c501d",
        "href":  "/ideas/1000f5aa-6d9f-4da3-8bec-854e1f8c501d",
        "title":  "Improved visibility of project management across the wider project team.",
        "summary":  "Whole company gets a visual project dashboard that surfaces upcoming tasks, resourcing, planned leave and key activities so teams and clients have a single, client-friendly view instead of ad hoc Planner boards and weekly slides.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Our internal project syncs currently focus on what’s happening that week, what’s coming up and resourcing. It would be great to build on this with a more visual project dashboard that gives the team a shared view of upcoming tasks, resourcing, planned leave and key project activities.\n\nWhile we currently use Planner, the interface can feel quite clunky and doesn’t provide an easy visual snapshot of the project.\n\nThere’s also an opportunity to create a more client-friendly view. We’ve recently had clients ask for weekly project slides, so having a simple visual dashboard could provide a much clearer way to communicate progress, upcoming activities and key milestones than relying on a traditional timeline.",
                         "Value":  "Removing boring work / admin: removing the hassel of having to update Planner and reduce licensing costs.\n\nClient experience: clients can access a dashboard at any time. \n\nReducing workload: less time spend creating a slide for this.",
                         "Tools and data":  "Planner",
                         "Current process":  "Project Managers maintain a planner board and status reports",
                         "New process":  "There is a concise user friendly reporting for all project team members"
                     }
    },
    {
        "id":  "f60a2f3e-3016-4d0c-b7a0-56fde2f93585",
        "href":  "/ideas/f60a2f3e-3016-4d0c-b7a0-56fde2f93585",
        "title":  "Professional Development Charter",
        "summary":  "The whole company gets a standardised Professional Development charter that interviews users, suggests courses, automates approval requests to line managers and practice leads, and books study and assessment time alongside project commitments to increase PD completion and accreditations.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Across the organisation, there is a lack of a standardised PD mechanism. PD requires dedicated time to study, during a specific period of time, and over a specific course of time, as well as a necessity for any assessments to be completed as soon as possible once studying has finished. \n\nCurrently, it is unclear what effective or previous courses have been done (MSFT, tertiary, etc) and what the completion and undertaking requirements are in an easy way. \n\nGiven the significant PD benefit we have at E2, and the observed lack of this actually being used, a dedicated PD charter which automates this process end to end is an obvious necessity.\n\nUsing an interview style conversation, the agent interrogates the users’ goals, areas of interest, past study etc. and suggest courses for you. Once you have selected one, you review the requirements and the agent creates a request which is sent to the users’ line manager and practice lead. \n\nIf approved, the line manager can coordinate with the agent to book the necessary study hours and assessment dates in advance (calendars, project works), ensuring adequate time and cadence for undertaking the course without requiring as much coordination with projects.",
                         "Value":  "Increased internal capability, and employee experience due to more ready access to development and growth opportunities",
                         "Tools and data":  "An outdated SharePoint library",
                         "Current process":  "Heavily manual, and extremely difficult to schedule and keep in calendars alongside project obligations.",
                         "New process":  "User has easier access to valuable PD opportunities, with more study effort actually converted to accreditations as a result of advanced and intelligent scheduling alongside our commercial obligations"
                     }
    },
    {
        "id":  "67f00fda-cac3-478e-ac4e-8164bced65a5",
        "href":  "/ideas/67f00fda-cac3-478e-ac4e-8164bced65a5",
        "title":  "From engagement plan to specific timeslots",
        "summary":  "Transformation and Change and the PMO can stop comparing calendars manually when planning training sessions and save the lead consultant or PM hours per engagement by using Outlook scheduling tools to find matching timeslots and a shared calendar for visibility.",
        "sections":  {
                         "Who it helps":  "Multiple teams: Transformation and Change, PMO",
                         "Problem":  "When doing an engagement, specifically for training, the team will draft an engagement plan that will then get approved by the client. After this step, sessions need to be planned that involve multiple people’s diaries. Syncing these diaries and getting back to the client with timeframes is a cumbersome task that could be simplified, saving the project team hours of work. Additionally it would be useful to keep the schedule visible to everyone and easy to update/assign people to.",
                         "Value":  "Save lead consultant or pm time by simplifying a cumbersome task that needs to be done on every engagement.",
                         "Tools and data":  "Outlook",
                         "Current process":  "Compare calendars manually and find suitable timelines",
                         "New process":  "You tell the tool which days you’re looking at, which consultants are required or optional and it gives you all available timeslots."
                     }
    },
    {
        "id":  "02690ad5-48ed-4a89-908c-12c7e9d1fba7",
        "href":  "/ideas/02690ad5-48ed-4a89-908c-12c7e9d1fba7",
        "title":  "Short form case study creater",
        "summary":  "Sales and the whole company get a Copilot-driven agent that queries the case study folder and generates short, adaptable one-page case studies for sharing and proposals, replacing the current painful manual process.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Sales people require a wide range of short form case studies to learn about the variety of use cases, be able to share with clients and use in responses. I’ve been asking for this for years. Just \u003c\u003e|%{\u003e do it.",
                         "Value":  "Improve our credibility and deal conversion",
                         "Tools and data":  "Case study folder, crapy look book",
                         "Current process":  "Painful",
                         "New process":  "An agent that allows me to query the cases and adapt them to my need"
                     }
    },
    {
        "id":  "cc2186b6-fff2-44dd-b514-9094ee88da6d",
        "href":  "/ideas/cc2186b6-fff2-44dd-b514-9094ee88da6d",
        "title":  "ProjectWorks auto-input",
        "summary":  "The whole company saves about 15 minutes per person per week by automatically populating ProjectWorks timesheets from Outlook calendar events on Fridays, with an agent notification to review and correct entries.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Everyone in E2 has to use time to fill ProjectWorks timesheets every day or week.\nIt can connect to Outlook calendar but it’s still taking time to input the work hours to the timesheets.",
                         "Value":  "Reducing workload: 15mins per person per week",
                         "Tools and data":  "Outlook calendar",
                         "Current process":  "Log in to ProjectWorks on Friday.\nOpen the timesheet of the week.\nClick on the project/day box.\nClick multiple work hours from Outlook calendar box on timesheets.\nCheck the work hours.",
                         "New process":  "Agent automatically fill in to the timesheet of the week from Outlook calendar on Friday.\nI get a notification from Agent on Friday and check \u0026 fix the timesheet.\nDone!"
                     }
    },
    {
        "id":  "6a4507ab-c13f-4fa7-8c23-bb5648216610",
        "href":  "/ideas/6a4507ab-c13f-4fa7-8c23-bb5648216610",
        "title":  "faster onboarding for people joining a project mid-stream",
        "summary":  "Whole company: reduce repeated briefing work for PMs and colleagues by giving people who join a project mid-stream a single, searchable place that summarises recordings, decks and docs and surfaces context relevant to the task, so new starters self-serve background before asking for targeted conversations.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "People coming into a project mid-way have lots of questions and have to go through many different  materials that perhaps may not always know where they are located, to get up to speed to do the task requested/required. \n\nThe pressure and time for colleagues and PMs to give all this information to new people coming in and out can slow down projects or colleagues don’t always have much time to give all relevant context.",
                         "Value":  "Quality: more background and context will allow for a better outcome or solution\n\nReducing workload: giving time back to PMs and colleagues not needing to brief as everything but rather spend time on questions and conversations that are actually needed. Reduce the time of looking for materials and information bu the person jumping into the project.",
                         "Tools and data":  "Watching recordings, reading through powerpoints or documents and materials provided by the client. Looking at current states. Briefing calls with colleagues and PMs to discuss and repeat context - may do this multiple times each time a new person might be brought on board. \nSome use of copilot to get background but all content may not be available. \n\nall data and content in many different places.",
                         "Current process":  "slows down when PMs or colleagues don’t have time to immediately brief person coming on board. \n\nIf they are busy they may miss context or background info or past activities or actions that have happened - particularly if the background or context has changed throughout the project.",
                         "New process":  "a solution that all content is put into that can be called upon for briefings, background, context that can understand a task and bring up context that is relevant to the task. \n\nthe new person would go here first to then work out if they need to have a specific conversation with a colleague about specific parts of the task so that time is used valuably."
                     }
    },
    {
        "id":  "90075ec7-c3b1-4375-8112-e700796096fd",
        "href":  "/ideas/90075ec7-c3b1-4375-8112-e700796096fd",
        "title":  "Client ready in 5 minutes",
        "summary":  "Multiple teams (Digital Workplace, Business Applications, Transformation and Change) get a short Copilot briefing before client meetings so people are \u0027client ready in 5 minutes\u0027, reducing prep time and fewer missed commitments by pulling emails, Teams chats, transcripts and SharePoint documents into a single briefing.",
        "sections":  {
                         "Who it helps":  "Multiple teams: Digital Workplace, Business Applications, Transformation and Change",
                         "Problem":  "Before a client meeting, we spend time gathering information from previous meetings, emails, proposals, Teams discussions and project documents.",
                         "Value":  "Less preparation time and fewer missed commitments or client-specific details.",
                         "Tools and data":  "Copilot, Outlook, Teams, SharePoint, meeting transcripts, proposals",
                         "Current process":  "Open the previous meeting notes, search emails, check Teams, find the latest documents and manually create talking points.",
                         "New process":  "Before the meeting, Copilot automatically creates a short briefing:"
                     }
    },
    {
        "id":  "06f35fca-e5f5-462f-a38c-89a30ca06d81",
        "href":  "/ideas/06f35fca-e5f5-462f-a38c-89a30ca06d81",
        "title":  "Identify duplicate documents in a library",
        "summary":  "The whole company gets a duplicate‑detection system that scans document libraries and flags files with \u003e=75% similarity so teams can find a single source of truth, cut storage waste and reduce the risk of using the wrong document for AI or client work.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Duplicates across libraries are a problem for everyone, locating the source of truth is difficult, nothing happens today because it’s a big problem, cost money in storage and risk of using the wrong document",
                         "Value":  "Revenue - reduce storage costs\nRisk: using wrong version and not keeping all duplicates up to date could cause issues for AI later",
                         "Tools and data":  "Human trawling no known tools",
                         "Current process":  "No one does it because it’s too difficult",
                         "New process":  "Identify docs with an 75% similarity rate by identifying identical phrases and word groupings or numbers"
                     }
    },
    {
        "id":  "691a45c9-b449-47bc-9627-f54474c09dc0",
        "href":  "/ideas/691a45c9-b449-47bc-9627-f54474c09dc0",
        "title":  "Speed up staffing by mapping team capabilities to project needs",
        "summary":  "The whole company moves from manual, ad hoc resourcing and PD conversations to an app/agent that maps capability matrices to project needs, surfaces best-fit people and heatmaps of skills gaps, and captures project preferences to drive smarter staffing and targeted upskilling.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "The issue right now is that everyone has filled out the capability matrices and consultant profiles which say very high level about the skills someone has, but that seems to be a pd tool or client sales tool only as opposed to something that assists in resourcing - very quickly identifying who are the right people for a project, and also what sort of learning they should take based on what work is coming up or emerging industry trends. \n\nRight now it seems to be very much a manual task to tie each person to the project, and there’s not interactive way of getting ahead of the work upcoming for upskilling purposes. Knowing the types of projects someone has the skill for, experience in or have been over allocated could help ensure we sit in the zone",
                         "Value":  "Removing boring work / admin: \nManual resourcing, manual identification of where learning efforts should be allocated\nReducing workload:\nMaybe make things easier on BU leads doing the resourcing and on consultants needing direction",
                         "Tools and data":  "Excel - Capability matrix, hubspot, project works",
                         "Current process":  "Consultant fills out capability frameworks, chats with manager about education direction. Talks to BU lead about resourcing. \n\nLeads do lead stuff to work out who’s best on what project",
                         "New process":  "Open up an app or agentic app and read a dashboard with nice visuals showing current skills (maybe a heatmap?). Gaps in skills. Skills needed for future work. Also the ability to select what sort of projects you would like to be resourced on or are open to assisting others with"
                     }
    },
    {
        "id":  "d635f937-40c2-40b5-88e7-80d8ec40d9a8",
        "href":  "/ideas/d635f937-40c2-40b5-88e7-80d8ec40d9a8",
        "title":  "Solution Advisory \u0026 Proposal Agent",
        "summary":  "The whole company moves from consultants drafting proposals by hand to an AI solution advisor that turns requirements into recommended Microsoft solutions, scope, deliverables and Word proposal documents using the bids library and internal knowledge.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "An AI-powered solution advisor that helps consultants turn customer requirements into actionable proposals. It recommends the right Microsoft solution and architecture, identifies scope and deliverables, estimates effort and cost, and generates proposal documents based on internal knowledge and past projects.",
                         "Value":  "Quality: fastest solution dev\nClient experience: easy to get to know about technology",
                         "Tools and data":  "Word, SharePoint, old proposals in the bids library.",
                         "Current process":  "after listen requirement, using our knowledge and create PowerPoint by ourselves",
                         "New process":  "smart and quick build system"
                     }
    },
    {
        "id":  "163972fc-2e42-49f1-8b9a-739d6c28fd7e",
        "href":  "/ideas/163972fc-2e42-49f1-8b9a-739d6c28fd7e",
        "title":  "Find and reuse deliverables",
        "summary":  "The whole company gets a searchable, anonymised catalogue of past deliverables so consultants can find and copy strong examples instead of starting from scratch, speeding delivery and improving quality for clients.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Deliverables are hidden behind private client teams. When consultants are working to deliver for a customer they  want to look at boast examples so that they don’t have to start from scratch. \nRight now I only can use ones I know about, or have worked on myself. I also don’t know what i don’t know, whether there is a better starting point. It’s costs us time to start from scratch plus value for our customers if there’s more we could be doing",
                         "Value":  "Client experience: clients receive better outcomes and deliverables through accelerated delivery \nQuality: the work that we do is better, we have examples and assets that are the best of the best therefore the quality of what we do improves \nRemoving boring work / admin: it reduce strain of having to start from scratch, reduces time for consultants to get to the deliverable final",
                         "Tools and data":  "Word, sharepoint, excel",
                         "Current process":  "People copy and paste past deliverables, ask their peers or start from scratch in a new document",
                         "New process":  "People can start from a catalogue of anonymised deliverables to find examples of work they are trying to deliver to the client, copy it to their team and start delivering great work"
                     }
    },
    {
        "id":  "b1ffa931-c303-4df6-97c1-6cbee06fbf21",
        "href":  "/ideas/b1ffa931-c303-4df6-97c1-6cbee06fbf21",
        "title":  "Who’s free ?",
        "summary":  "Project teams stop guessing who can help and cut the weekly 5 to 10 hours lost by a 10‑person team by using a Teams app that lets people mark short \u0027I'm free\u0027 slots and routes \u0027I need help\u0027 requests to matching, available colleagues, with AI tagging, automatic expiry and logging; targets include cutting blocked time by 50% and reducing missed internal deadlines by 20% over two quarters.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Team members across our project teams (developers, consultants, QA, project leads) often need quick help from a colleague but have no way to know who actually has time.\n\nToday, a person who is stuck either posts in a group chat and waits, or messages colleagues one by one until someone responds. Busy people get interrupted in the middle of focused work, questions in group chats often go unanswered, and some people do not ask at all because they do not want to disturb anyone. At the same time, people who have spare capacity have no simple way to show it, so their time goes unused.\n\nThis happens several times a week for every team member, and daily on active projects.\n\nEach case costs roughly 15–30 minutes of waiting or searching for the person asking, plus lost focus for everyone who was interrupted. Across a team of 10, that is an estimated 5–10 hours a week, along with slower delivery and tasks that stay blocked longer than they should.",
                         "Value":  "Blocked tasks get unblocked faster, so client work is delivered on time more often. Target: cut the average time a task stays blocked waiting for help by 50%, and reduce missed internal deadlines caused by blockers by 20%, measured over the next two quarters.\n\nWorkload becomes more evenly spread. People with spare capacity pick up requests instead of the same few experts being interrupted all day. Target: reduce unplanned interruptions for senior staff by 30%.\n\nQuality and risk improve because people ask for a second pair of eyes before delivering instead of guessing alone. Target: 15% fewer defects and rework items found by clients during UAT.\n\nWe also get data we do not have today: which topics people most often need help with, which shows where training or documentation is missing.",
                         "Tools and data":  "Tools: Microsoft Teams (presence status, group chats, channels, direct messages) and Outlook calendar. Task tracking is done in Planner / Azure DevOps.\n\nData: Teams presence status and calendar free/busy information, which show whether someone is in a meeting but not whether they have time to help. There is no data on who has spare capacity, what skills people can help with, or how often help is requested and on which topics.\n\nProcess: there is no defined process. A person who needs help posts in a team chat or messages colleagues one by one, based on who they personally know. A person who has free time either waits to be asked or tells their lead in a stand-up. Nothing is recorded, so we cannot see how long people wait or which topics come up most.",
                         "Current process":  "1. A team member gets stuck on a task and decides they need help.\n2. They post a question in a team chat or channel, or message a colleague directly. They usually pick someone they already know, not necessarily the best person for the topic.\n3. They wait. In a group chat everyone assumes someone else will answer, so the question often sits unanswered. In a direct message the colleague may be busy and reply an hour later, or not at all.\n4. If there is no answer, they message the next person and repeat, or raise it at the next stand-up, which can be the following day.\n5. Meanwhile the task stays blocked, or the person continues alone and guesses.\n\nOn the other side, someone who finishes work early and has spare time has no way to show it. They wait to be asked or tell their lead, who may not know who needs help at that moment.\n\nWhere it slows down: steps 3 and 4. Finding the right person is guesswork, waiting time is unpredictable, and busy people get interrupted while free people are not used. Nothing is recorded, so the delay is invisible to leads.",
                         "New process":  "A Teams app called \"Who\u0027s Free?\" replaces the guesswork with two actions.\n\n\"I\u0027m free\": a person sets themselves as available to help for 30, 60 or 120 minutes and picks the topics they can help with. The status expires automatically.\n\n\"I need help\": a person writes a short request, and AI reads it, identifies the topic and urgency, and sends it only to people who are currently free and have matching skills. The first person to click \"I\u0027ll take it\" gets connected in a chat or call, and the request closes for everyone else.\n\nWhat goes: messaging colleagues one by one, posting in group chats and hoping for an answer, and waiting until the next stand-up (current steps 2 and 4).\n\nWhat changes: waiting (step 3) drops from hours to minutes, because the request reaches only people who can respond now. If nobody is free, the person is told immediately and the request is escalated to the team lead.\n\nWhat gets automated: finding the right person, routing the request, expiring the free status, and logging requests. AI can also suggest a similar past request and its answer before a colleague is involved.\n\nWhat stays the same: the help itself is still a person-to-person conversation in Teams. Setting yourself as free is voluntary, and leads still decide priorities.\n\nNew data: time to get help, most requested topics and unanswered requests, visible to leads in a simple dashboard."
                     }
    },
    {
        "id":  "cd0e3bd5-399a-45a5-b229-0e016581cabd",
        "href":  "/ideas/cd0e3bd5-399a-45a5-b229-0e016581cabd",
        "title":  "User Story Generator",
        "summary":  "Delivery teams (Digital Workplace, Information Security, Digital, Business Applications, PMO, Managed Services) can cut backlog creation from about 2–3 full days to around 1 hour by feeding meeting recordings and solution docs to an LLM agent that drafts, reviews and then writes user stories, acceptance criteria and features into the relevant Azure DevOps project.",
        "sections":  {
                         "Who it helps":  "Multiple teams: Digital Workplace, Information Security, Digital, Business Applications, PMO, Managed Services",
                         "Problem":  "Currently creating user stories and backlogs for projects can be a very timely process to go through and takes a substantial amount of time to do properly.\n\nThis impacts anyone running delivery of development projects.\n\nCurrently this process is mostly manual or people would be creating individual stories using CoPilot and copy and paste them across. This can lead to inconsistent formats and methods of creation.\n\nThis is done in bulk at least once per project and is often inconsistently done. Depending on the size of the backlog this process can take anywhere between a day to a couple of weeks.\n\nPoor backlogs result in poor delivery of projects and lackluster testing and development.",
                         "Value":  "Removing boring work / admin: Creation of backlogs and user stories manually.\nReducing workload: Being able to create high quality backlogs in bulk using pre-existing meeting recordings and solution documentation. I have already built a POC for this and have been able to reduce creation time down from 2-3 full days of work to around 1 hour.\nQuality: The quality of the user stories can be greatly enhanced ensuring better quality delivery and a better experience for developers and PM\u0027s by using BA Frameworks and consistent delivery quality.\nRisk: It would reduce the risk of poor quality development and inconsistent testing.",
                         "Tools and data":  "Currently this is done manually by creating DevOps backlogs. Users may use CoPilot to create acceptance criteria and content but it would be copy and pasted across and still takes some time.",
                         "Current process":  "Gather requirements\nCreate solution documentation\nManually create backlog, features and user stories\nReview and estimate effort",
                         "New process":  "Provide workshop meeting recordings, solution design documentation and any other collateral (requirement docs etc.) to the agent.\n\nThe agent will then interview the user to confirm the structure of the backlog and ask clarifying questions.\n\nOnce the user is happy with the proposed user stories and structure the agent will then review them against best practices and make any updates as necessary.\n\nThe agent will then create the backlog in the relevant project in azure DevOps."
                     }
    },
    {
        "id":  "4e46b610-8816-46fa-ac2a-506c173ca3a7",
        "href":  "/ideas/4e46b610-8816-46fa-ac2a-506c173ca3a7",
        "title":  "Performance reviews and learning; enhanced",
        "summary":  "The whole company moves from manual spreadsheets and one‑to‑ones to an automated performance and learning system that pulls feedback from Teams and email, tracks training and KPIs, and supports reviews — reducing management admin and time spent keeping spreadsheets and training logs up to date.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "It is quite manual to handle performance reviews and KPIs for staff. It’s a problem that is on going, and can be tricky to manage.",
                         "Value":  "Removing boring work / admin: management overhead and manual interactions\nReducing workload: spend less time on spreadsheets or training logs or 1-1s",
                         "Tools and data":  "Excel, SharePoint lists and Teams",
                         "Current process":  "Leaders and line managers - but also direct reports need to manually track performance metrics and indicators. This is easy to automate!",
                         "New process":  "Automated training tracking. Upskilling and metrics can be tracked automatically via customer feedback from emails and teams along with feedback from other managers come review time."
                     }
    },
    {
        "id":  "fd768e9b-e78b-4a97-a7ed-902aea588fa8",
        "href":  "/ideas/fd768e9b-e78b-4a97-a7ed-902aea588fa8",
        "title":  "KPI Adoption Tracker",
        "summary":  "Whole company moves from manual Word doc and spreadsheet reviews every six months to an ongoing KPI adoption tracker where employees enter goals, update progress and managers monitor year‑round progress for annual reviews, with AI suggesting actions and automated reminders.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Setting up a tracker that will work for individual KPI’s. \nBuilt to track how you are aligning with your personal development goals.. \nMake development more measurable, consistent and valuable for the team.",
                         "Value":  "Employee satisfaction! \nBeing able to view and track your person development through the year and use this data for annual reviews. \n\n- Employees enter their goals.\n- Each goal is linked to measurable KPIs or milestones.\n- Progress is updated throughout the year.\n- AI suggests actions or learning opportunities to help achieve goals.\n- Managers can view progress against agreed objectives.\n- Automated reminders prompt regular Employees enter their goals.",
                         "Tools and data":  "Word docs, manual reviews",
                         "Current process":  "Manual Word doc or spreadsheet reviews every 6 months",
                         "New process":  "A dashboard…who doesn’t love a dashboard!\nFrom the dashboard you can overview how you are tracking. You can also enable notifications for training and development opportunities."
                     }
    },
    {
        "id":  "a439059a-0ec7-423b-9bbb-585d92e5055e",
        "href":  "/ideas/a439059a-0ec7-423b-9bbb-585d92e5055e",
        "title":  "Auto-update our docs from project lessons learned",
        "summary":  "Whole company: automatic capture and drafting of lessons learned so every project feeds improvements back into delivery playbooks, aiming to cut repeat delivery issues by 30%, lift average project margin 2–3 percentage points and make new starters billable about two weeks sooner by the end of two quarters.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Consultants and delivery leads rely on our internal documentation (delivery playbooks, solution templates, configuration standards, and how-to guides) to deliver projects consistently. Every engagement surfaces new lessons: workarounds for platform changes, client-specific gotchas, better approaches, and steps that turned out to be wrong or outdated. These are captured, if at all, in a lessons-learned session or a project folder, but rarely make it back into the documentation itself. Updating the docs isn\u0027t anyone\u0027s dedicated job, so it happens ad hoc or not at all.\nAs a result, teams repeat the same mistakes and rediscover the same fixes across engagements. New consultants learn the real process from colleagues rather than the docs, and delivery quality varies depending on who\u0027s on the project. Meanwhile, the platforms we work on change constantly, so the documentation drifts further out of date every month.\nThis happens at the close of every project and compounds over time. It costs hours in staff engagement in rework and rediscovery, extends onboarding for new staff, increases the risk of errors in client environments, and makes it harder to scope and quote work accurately.",
                         "Value":  "Every project makes the next one better. Lessons from each engagement are fed back into our delivery playbooks automatically, instead of relying on memory.\nTarget outcomes over the next two quarters, measured against the current quarter as the baseline:\nQuality and risk: reduce repeat delivery issues (the same defect or misconfiguration hit on more than one project) by 30%, tracked through project retros and support tickets.\nRevenue: fewer projects running over estimate, lifting average project margin by 2 to 3 percentage points. The rework hours saved go back into billable delivery rather than being written off.\nClient experience: fewer avoidable issues reaching clients, reflected in higher CSAT on project close-out surveys.\nWorkload: new consultants become billable around 2 weeks sooner, because the docs reflect how we actually deliver. Senior consultants spend less time answering repeat questions, freeing them for mentoring and pre-sales.",
                         "Tools and data":  "Delivery documentation such as playbooks, templates, standards and how-to guides lives mainly in SharePoint and Teams, written in Word, OneNote and Loop. Project work is tracked in a project management tool, and lessons learned are captured in retro notes, Teams chats and project folders, if they\u0027re captured at all.\nThere\u0027s no single process for getting lessons back into the documentation. It relies on individuals noticing something is outdated and having time to fix it. As a new starter, I\u0027ve found the knowledge is spread across many sites and conversations, and it\u0027s hard to tell which docs are current.\nThe data the tool would draw on already exists: project retros, Teams discussions, support tickets, change requests and timesheet overruns. It just isn\u0027t connected back to the docs.",
                         "Current process":  "A project wraps up. The project manager may run a retro or lessons-learned session with the delivery team, but this often gets skipped when the next engagement is already starting.\nLessons are captured, if at all, in retro notes, a project folder, or Teams chats. There\u0027s no standard format or single place for them.\nSomeone notices a doc is outdated, usually only when they hit the problem on the next project.\nUpdating the doc depends on that person having the time, knowing who owns it, and knowing where it lives. Usually they fix the issue for their own project and move on.\nThe next team hits the same problem and the cycle repeats.\nWhere it slows down: steps 2 to 4. Lessons are captured inconsistently, nobody owns turning them into doc updates, and consultants are under time pressure to move onto billable work. Senior staff end up answering the same questions repeatedly, and new starters can\u0027t tell which docs are current.",
                         "New process":  "Stays the same: the project wraps up and the PM runs a retro with the delivery team. Retro notes are saved to the project\u0027s SharePoint folder as usual.\nAutomated: after project close, the tool reviews the retro notes, project Teams channel, change requests and any timesheet overruns. It identifies recurring issues, workarounds and lessons, and compares them against the current delivery documentation.\nAutomated: the tool drafts specific proposed changes to the relevant docs (new steps, corrections, warnings, or removal of outdated content). Each proposal links to the projects and evidence behind it.\nChanges: proposals are sent to the practice lead who owns that documentation area. They approve, edit or reject each change. Approved changes are published, so a human signs off on everything.\nGoes away: consultants no longer need to spot outdated docs themselves, and lessons no longer depend on someone having spare time. Each run also checks whether earlier lessons keep recurring, so the documentation improves with every project.\nOwners: the PM still runs the retro, the tool handles the handoff and drafting, and the practice lead approves. Consultants simply use docs that stay current"
                     }
    },
    {
        "id":  "e2597bb7-6351-420e-b0a7-0e4450a8f4b2",
        "href":  "/ideas/e2597bb7-6351-420e-b0a7-0e4450a8f4b2",
        "title":  "Write blog posts from cool stuff we have been doing",
        "summary":  "Company consultants get a steady stream of short blog posts from Teams chats, meeting transcripts and recordings so everyday learnings (for example configuring SharePoint in Teams) become publishable internal or external posts using Copilot and a managed publishing workflow.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "It’s good to have real world experience documented for blog posts and we are learning and doing awesome stuff every day. Writing blog posts is time consuming though. I’m not sure how blogs happen today haha but id like to write some. A good example is me configuring the new SharePoint in teams which replaced the viva connections stuff and showing the team and my client - nice easy post we could explain externally and little snippets of every day learning. We also have a what have you learned in a weekly meeting maybe a rollup of anything cool we can post internally or externally. We need to post things to keep up to date and look like we know what’s going on to our clients. Role and team consultants who are needing to get across new and evolving software and features all the time",
                         "Value":  "Revenue: more sales? We look better 💪",
                         "Tools and data":  "Teams chats and meeting transcripts and recordings",
                         "Current process":  "Not sure hahaha",
                         "New process":  "I don’t know you tell me"
                     }
    },
    {
        "id":  "3a970b0e-265c-429f-96d6-9643aebeb596",
        "href":  "/ideas/3a970b0e-265c-429f-96d6-9643aebeb596",
        "title":  "Service Catalogue for Internal IT so users get solutions faster by guide users to provide required information",
        "summary":  "Internal IT cuts the back-and-forth on the ~60% of requests that are user or P\u0026C change requests by delivering a service catalogue that guides users to provide required information, auto-attaches approvers and automates licence requests and tagging as ticket volumes grow ~20% year-on-year.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "When users submit service requests to Internal IT, often those requests require a specific level of information or authorisation to action. This is frustrating for users as they have already gotten permissions from other parts of the business to action the request, or Internal IT may go back and forward with the user to document required information. Over 60% of requests are requests to make changes to systems or users, filed by either users or P\u0026C, so handling user requests is an important part of managing workload. Ticket volume has increased year on year by about 20%, impacted primarily by organisational growth.\n\nA service catalogue would guide users through inputting requests, ensuring that they supply the required information at first instance. When appropriate, it would also send the authorisation requests out as appropriate and notify the initial users so they know that the authorisation has gone out (and they can follow up as appropriate). \n\nWith the required checks in the system, the services could be better automated. Many tickets each month regard licensing requests, and with a service catalogue, it\u0027s possible to automate the requesting, authorisation, and provisioning of certain licences. \n\nFor users, the experience would be more transparent, as the automation would provide the user with what information is required in order to progress the request, leading to greater employee satisfaction. \n\nRequests that contain the required information save the organisation time and money, as internal resources can focus on CR rather than BAU and chasing users. It would also ideally mean that requests for approvers are delivered as approvals through Teams  or on Email, rather than a text-heavy email, so that busy approvers can have all requests centralised and press a response button, rather than needing to type out a reply to individual tickets.\n\nAI could be integrated into the system to help the user collect needed information for their requests, which would be particularly useful for requests for changes to fields in HubSpot. This will further empower them to learn more about the systems they use.\n\nCurrently, reporting is done by manually adding tags to tickets. As the service catalogue would have common requests built in, it would be able to automatically apply the tags and streamline some of the reporting. \n\nLastly, as E2 continues to grow, the needs for its IT services will grow with it. A service catalogue enables more effective scaling of BAU obligations as it will cut down on labour required for the most common requests.",
                         "Value":  "Removing boring work / admin: Users frequently have back and forward with IT or need to chase their BU Lead for approvals. A service catalogue would automate requests, making it easier for users to get service, easier for BU leads to respond, and easier for IT to action. With over 60% of requests being a user request for something, the less friction that needs to occur, the better.\nReducing workload: Workload for Internal IT needing to collect required information would be reduced, as would user back-and-forward with IT as all necessary information would be supplied at first instance.\nRisk: While I understand Tom can never be happy, having set paper trails with a service catalogue logging its steps into Zendesk may document requests better than busy Internal IT employees (as wonderful as those employees might be). \nRevenue: A more efficient service means fewer humans in IT doing BAU, which increases scope for more CR. The reduction in back-and-forward also means users can focus on things that make them productive, more skilled or more happy rather than exchanges with IT.",
                         "Tools and data":  "At the moment, requests are handled through individual tickets that are free text, logged either through the form on The SharePoint, or are emailed through to Zendesk. To determine the type of ticket and/or action required, tags identifying its type for reporting purposes are added manually after the ticket is reviewed.",
                         "Current process":  "While there are guidelines outlined in The SharePoint for best practice when logging requests, often users are busy and miss them, or the required information isn\u0027t served to users logging tickets into the system in a convenient way. Regarding Internal IT fulfilling the required process, a lot of the steps are manual, eg. the authorisers need to be CC\u0027d into tickets.",
                         "New process":  "Users will be able to access a list or page of common requests such as licensing requests, updates to their profile, or access requests to dev or prod systems. For those requests, users will be provided a form that requests all necessary information to supply. As the form will either capture the users UPN, or it will request it, the Service Catalogue can automatically attach approvers to the ticket as appropriate. Once the user has the necessary approvals, the service catalogue could call on automations to action the ticket as needed.  For Internal IT, they will see a logged ticket, with all the submitted data, the response from the approver, and listing out any action required on their part."
                     }
    },
    {
        "id":  "5fc46abb-4c50-4f15-bd8c-cd6a8954d4ec",
        "href":  "/ideas/5fc46abb-4c50-4f15-bd8c-cd6a8954d4ec",
        "title":  "Kick off pack generator skill",
        "summary":  "Your team cuts the time to assemble a kick‑off pack from a couple of hours to under 30 minutes by auto-drafting a PowerPoint pack from templates, the SOW, sales deck and headshots using Copilot and a Copilot Studio skill.",
        "sections":  {
                         "Who it helps":  "My team",
                         "Problem":  "Kick off packs are often very similar and built from the same content eg. Templates, SOW, headshots, timeline etc. I follow a similar process each time but want to largely automate this process to save consultants time.",
                         "Value":  "Removing boring work / admin: Reduce a couple of hours creating a kick off pack down to less than 30 minutes.\nReducing workload: can spend more time understanding the context and the client rather than putting together the slides.",
                         "Tools and data":  "PowerPoint, copilot chat",
                         "Current process":  "Use the PPT template, draw content from the SOW, people from project works, pull from the sales deck",
                         "New process":  "Pull all data from templates, good previous examples, SOW, sales deck, headshots and pre-sales meetings for context to create the first draft pack."
                     }
    },
    {
        "id":  "b39bf55d-76d0-41b5-9841-503456cec0ce",
        "href":  "/ideas/b39bf55d-76d0-41b5-9841-503456cec0ce",
        "title":  "E2 Capability Connect",
        "summary":  "Leaders, Sales and P\u0026C get a central, searchable view of people’s skills, experience, certs and development interests so teams can find internal experts and staff projects faster across business units; this replaces reliance on personal networks and fragmented data sources. It will need discovery of existing HR and project systems, data mapping and governance before building an integrated service that surfaces matches with AI assistance.",
        "sections":  {
                         "Who it helps":  "Multiple teams: Digital Workplace, Information Security, Digital, Business Applications, Transformation and Change, Sales and Partnerships, Comms and Marketing, PMO, Internal Support, Managed Services, Managers",
                         "Problem":  "As we grow, our Sales, Leaders and P\u0026C teams don’t always have a clear, accessible view of the skills, expertise and capabilities available across the business.\n\nInformation about people’s experience, specialist knowledge and development interests often sits within individual teams or BUs, with leaders or across disconnected systems so identifying the right people for client opportunities, project delivery or internal collabs can rely heavily on who knows who.\n\nThe potential cost is time spent searching for expertise, missed opportunities to leverage existing capability, unnecessary external hiring, reduced utilisation and slower responses to client demand. It can also limit employees’ exposure to opportunities outside their immediate teams.\n\nEg: a consultant or other internal staff in one BU/team may have skills or experience that could support a client opportunity in another practice, but the team responding to that opportunity may not know that capability exists. This could result in unnecessary external sourcing, slower delivery or a missed opportunity to develop internal talent.",
                         "Value":  "Better visibility and deployment of our existing capability should improve util, reduce unnecessary external hiring and help us respond faster to client opportunities and create more opportunities for our internal talent.\n\nIt could also enable us to bring together expertise from across E2 globallu to deliver more value to clients and support revenue growth.",
                         "Tools and data":  "I’m not entirely sure what tools or processes are currently used. My understanding is that identifying skills and expertise relies largely on BU leaders and/or who knows who. There may be existing systems or data we could better leverage.",
                         "Current process":  "I haven’t yet had enough exposure to the current process so I’m unsure.",
                         "New process":  "E2 Capability Connect could provide a central, searchable view of people’s skills, experience, certs and development interests across teams and regions.\n\nEmployees could maintain their profiles annd AI could help identify relevant expertise, interests, internal project opportunities and potential collaborators.\n\nLeaders/Sales/PMs could search for capability rather than relying solely on personal networks. BU leaders would still make resourcing decisions, but with better visibility across the business.\n\nIdeally, we’d leverage existing tools and data to minimise manual administration and avoid introducing another standalone system."
                     }
    },
    {
        "id":  "8c45e21d-ecf8-4cb7-bc36-24d1b18314dc",
        "href":  "/ideas/8c45e21d-ecf8-4cb7-bc36-24d1b18314dc",
        "title":  "Track time used against resourced \u0026 personal budget usage",
        "summary":  "Consultants across multiple teams get a consolidated, near-real-time view of their recorded hours against ProjectWorks resourcing allocations and Raven project budget consumption so they can spot allocation overruns, underutilised capacity and budget pressure earlier.",
        "sections":  {
                         "Who it helps":  "Multiple teams: Digital Workplace, Information Security, Business Applications, Transformation and Change, Digital, Any teams that track utilisation, budgets, and billable time",
                         "Problem":  "Problem statement Problem statement\n\nConsultants at E2 often lack a clear, consolidated view of how actual time spent compares against individual resourcing allocations and overall project budgets.\n\nAlthough ProjectWorks holds resourcing and timesheet information, it does not provide sufficiently immediate visibility into remaining allocations and project budget consumption within the timesheet-entry workflow. This means consultants must manually cross-check their logged hours against resourcing information and find other ways to understand how their time contributes to overall project expenditure.\n\nThis creates a daily challenge across multiple projects, making it difficult to identify when they are approaching or exceeding their allocated hours, when additional capacity is available, or when a project is consuming its budget faster than expected.\n\nWithout this visibility, allocation overruns, underutilised capacity and emerging budget pressures can go unnoticed until later reviews. By that point, opportunities to better manage their time, make use of available capacity or address excessive project spend may have already passed.\n\nThe consequences include unbillable effort, missed opportunities for billable work, reduced awareness of project expenditure and an increased risk of projects exceeding their allocated budgets.",
                         "Value":  "Client experience\n\nEnables consultants to better understand how their time is tracking against project allocations and budgets. By identifying potential allocation overruns and budget pressures earlier, consultants can make more informed decisions about their work and help reduce the likelihood of unexpected delivery constraints affecting clients.\n\nRevenue\n\nHelps protect project margins by making unplanned effort and budget consumption more visible. By showing actual time against resourced allocations and project budgets, consultants can recognise when work is approaching its limits, helping reduce overservicing, minimise unbillable hours and make better use of available billable capacity.\n\nRisk\n\nReduces the risk of unnoticed allocation overruns, excessive project budget consumption and inaccurate assumptions about remaining capacity. By consolidating resourcing allocations, logged hours and budget usage into one view, consultants can identify potential issues earlier and make more informed decisions before they escalate.",
                         "Tools and data":  "Projectworks and Raven - hold the data, but not visibly enough for quick and real-time information for every consultant.",
                         "Current process":  "Current process\n\nConsultants at E2 use ProjectWorks to view their project allocations and record time against the projects and tasks they work on. Resourcing information outlines the hours allocated to each consultant across their projects, while timesheets capture the actual hours worked.\n\nWhen entering or reviewing their timesheets, consultants must refer back to their resourcing allocations to understand how their logged hours compare against the time they have been assigned. This often involves switching between different views, manually checking hours already recorded and calculating how much allocation remains across multiple projects.\n\nUnderstanding project budget consumption requires consultants to access additional project information and manually establish how their recorded time contributes to the overall budget. This information is not readily available alongside their individual resourcing and timesheet data.\n\nAs a result, consultants must navigate separate views and processes to understand their recorded hours, remaining allocations and the financial position of the projects they contribute to.",
                         "New process":  "Future process\n\nConsultants at E2 use a consolidated view of their project resourcing allocations, recorded hours and project budget information. Resourcing and timesheet data is automatically imported from ProjectWorks into the new tool, removing the need for consultants to manually retrieve or transfer this information.\n\nAutomated steps\n\nProjectWorks data is automatically imported and processed, calculating actual hours recorded against each project, remaining resourcing allocations, utilisation and project budget consumption. The information is refreshed without requiring consultants to initiate an import, providing a consolidated and up-to-date view of their time and project financial position.\n\nSteps removed\n\nConsultants no longer need to manually navigate between ProjectWorks views, cross-reference their logged hours against resourcing allocations or independently calculate remaining capacity. They also no longer need to manually reconcile their recorded time with separate project budget information to understand budget consumption.\n\nSteps that remain unchanged\n\nConsultants continue to record and submit their working hours against the appropriate projects and tasks in ProjectWorks. They remain responsible for reviewing their utilisation and project budget consumption, identifying potential allocation or budget pressures, and making informed decisions about how they manage their available time.\n\nThe result is a more streamlined workflow in which data transfer and calculations happen automatically, while consultants retain responsibility for recording their time and managing their own utilisation."
                     }
    },
    {
        "id":  "2905c961-99e8-4657-bdad-1c46f4b84083",
        "href":  "/ideas/2905c961-99e8-4657-bdad-1c46f4b84083",
        "title":  "Create a standard cost model based on standard practitioner levels",
        "summary":  "All business units move from ad hoc, lead-driven rates to a standard cost model that auto-populates practitioner-level sell rates and margins for proposals and managed services, so My team can standardise pricing and reduce manual guesswork across bids and delivery.",
        "sections":  {
                         "Who it helps":  "My team",
                         "Problem":  "All business units.",
                         "Value":  "Ability to standardize cost rates and apply margins specific to projects, managed services competitively.",
                         "Tools and data":  "Standard sell rates.",
                         "Current process":  "By leads, sales. Etc",
                         "New process":  "Auto populate fields that are specific to staff levels required to deliver the outcomes."
                     }
    },
    {
        "id":  "3e2d4ad5-dd82-4719-b6fa-382834906f37",
        "href":  "/ideas/3e2d4ad5-dd82-4719-b6fa-382834906f37",
        "title":  "Ensure all deliverables meet branding standards automatically",
        "summary":  "The whole company gets an automated branding checker that scans deliverables, suggests reformatting, groups similar recommendations for bulk approval, and supports auto-approve rules so teams spend less time on formatting and produce more consistent, client-ready outputs.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "The tool should automatically check if deliverables meet branding guidelines and suggest reformatting. Users can approve, reject or edit the suggested changes. Similar recommendations should be grouped together for bulk approving. Auto-approve for specific keywords/criteria should be available as well.",
                         "Value":  "Removing boring work / admin: more time fore ideas and innovation\nQuality: No more random fonts in a great slide\nClient experience: Higher quality deliverables",
                         "Tools and data":  "The good old me and the new friend copilot at some points",
                         "Current process":  "Ask the team for a good example or find a relevant file and roll with it",
                         "New process":  "Input/replace required content into the existing file \u003e Run checker \u003e Approve/Reject \u003e Rerun checker \u003e Ship it out"
                     }
    },
    {
        "id":  "64326b62-ed62-4b85-b7e2-949f94c069dc",
        "href":  "/ideas/64326b62-ed62-4b85-b7e2-949f94c069dc",
        "title":  "Hamilton wrote the other 51!",
        "summary":  "Stop a few people producing the majority (the Hamiltons writing 51 of the 85 papers) by making every pre-sales request logged, counting contributions, colour-coding capacity, and building a reusable proposal/SOW/costing library so Sales can spread work, reduce bid delays and make contribution visible across the whole company.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Pre-sales at E² has a Hamilton problem. When the Federalist Papers were written, Alexander Hamilton wrote 51 of the 85 essays, James Madison wrote 29 and John Jay managed five. Our proposals, SOWs and costing sheets follow the same pattern. A small group writes almost all of them, because Sales keeps going back to the people it knows and trusts. The rest of the team does very little.\nNothing is tracked, so we can\u0027t see who is carrying the load, who isn\u0027t contributing, or whether the work is shared fairly. Our Hamiltons are writing non-stop, while others take the Aaron Burr approach and wait for it. Nobody should be the Alexander Hamilton of E², writing 51 of the 85 papers while everyone else watches 🙂\n\nBusiness impact:\n•\tLost or delayed bids: when our Hamiltons are busy, on leave or fully billable, proposals slow down or we don\u0027t respond at all. We are throwing away our shot. \n•\tLower-quality responses: rushed proposals from overloaded people are less tailored and less competitive, which lowers our win rate.\n•\tClient and delivery risk: the same people are juggling pre-sales and billable delivery, so current client work can suffer, with missed deadlines or reduced quality.\n•\tKey-person risk: if one of those few people leaves, we lose most of our proposal know-how and pipeline capacity at once. History shows it\u0027s risky to rest a whole nation\u0027s paperwork on one person.\n•\tBurnout and retention: the top contributors are overworked and their extra effort isn\u0027t recognised, so they\u0027re more likely to disengage or leave. Nobody stays satisfied writing 51 papers for no credit.\n•\tNarrow solution thinking: proposals only reflect a few people\u0027s experience, so other consultants\u0027 skills and ideas never make it into the room where it happens.\n•\tLost utilisation and revenue: every hour a top contributor spends on pre-sales is an hour they aren\u0027t billing.",
                         "Value":  "Who it helps: the whole company. Our Hamiltons get some relief. Everyone else gets their shot. Sales gets a bigger pool of people to call on, and leadership can finally see who is contributing to the pipeline.\n\n•\tShare of pre-sales documents produced by the top 3 contributors\n•\tNumber of active pre-sales contributors per quarter\n•\tPeople with zero contributions per quarter\n•\tProposals/SOWs completed per month\n•\tAverage turnaround from request to draft\n•\tBids that reuse a past proposal, SOW or costing sheet\n•\tWin rate\n\nWhat changes for the business:\n•\tFairer workload: the load moves from a few Hamiltons to the whole cabinet.\n•\tAccountability: a clear, objective record shows who is and isn\u0027t contributing, instead of guesswork.\n•\tLess key-person risk: bids don\u0027t stall when the usual two or three people are busy or away.\n•\tRevenue: more capacity means more bids answered, and answered faster.\n•\tRecognition: contributions become visible, so they can feed into shout-outs, incentives and performance conversations. History finally has its eyes on the people doing the work.\n•\tReuse: a central library of past proposals, SOWs and costing sheets means nobody starts from a blank page.",
                         "Tools and data":  "Today it runs mostly on word of mouth. Hamilton at least kept copies of his papers. We don\u0027t.\n\nUsed today:\n•\tHubspot: opportunities are logged and qualified here, but it records nothing about who helped write the proposal.\n•\tTeams chats, emails and phone calls: this is how Sales asks for help, usually from the same few names. None of it is logged.\n•\tProposals, SOWs and costing sheets: saved wherever the author left them, such as personal OneDrive folders, email attachments or individual team sites. There is no consistent library.\n•\tContribution data: none. The only tracker is the memory of whoever keeps getting asked.\n\nMicrosoft 365 tools we already have and will use:\n•\tMicrosoft Forms or a SharePoint list: logs each request (person, client, opportunity, document type, role, rough effort and date).\n•\tSharePoint library: stores the final proposals, SOWs and costing sheets.\n•\tPower Automate: updates the counts and colours, sends reminders and flags when work keeps landing on the same people.\n•\tPower BI or a list view: the contribution dashboard and leaderboard.\n•\tTeams: shout-outs and recognition.",
                         "Current process":  "It\u0027s ad hoc. Every salesperson has a right-hand man (or two), and they keep going back to them.\n\n1.\tOpportunity identified: the salesperson qualifies the lead in Hubspot. (Sales)\n2.\tRequest for help: the salesperson messages or calls whoever they usually go to, normally. (Sales) ⚠️ This is where it breaks down: nobody checks who else is available or has the skills.\n3.\tScoping and solution design: the same consultant joins discovery calls and shapes the solution. \n4.\tCosting sheet: the same consultant estimates effort and builds the costing. \n5.\tProposal and SOW drafting: usually the same consultant writes it. \n6.\tReview and approval: Same people review scope and pricing, and approves margin.\n7.\tSubmit to client: Sales sends it and handles negotiation. (Sales)\n\nResult: steps 3 to 5 land on the same people every time. Like King George, Sales knows they\u0027ll be back. Nothing records who was asked, so the imbalance is invisible and continues.",
                         "New process":  "Sales owns and tracks it. Every time a salesperson asks someone for help, they log it against that person\u0027s name. Everyone appears on one list with a running count and a colour, so Sales can see at a glance who has capacity and share the work equally. Because Sales does the logging, nobody has to self-report.\n\nColour key:\n•\t🟢 Green: few requests. Ask these people first. It\u0027s their shot.\n•\t🟡 Amber: around the team average.\n•\t🔴 Red: asked far more than everyone else and writing non-stop. Avoid unless their skills are essential.\n\nSteps:\n1.\tOpportunity identified in Hubspot\no\tOwner: Sales\no\tManual or automated: Manual\no\tWhat changes: No change\n2.\tSales checks the colour-coded tracker before asking anyone\no\tOwner: Sales\no\tManual or automated: Manual check, automated colour coding\no\tWhat changes: New: replaces asking \"the usual people\"\n3.\tSales logs the request in a short form: person, client, document type, date\no\tOwner: Sales\no\tManual or automated: Manual (about 30 seconds)\no\tWhat changes: New\n4.\tCounts and colours update for each person\no\tOwner: System (SharePoint list and Power Automate)\no\tManual or automated: Automated\no\tWhat changes: New\n5.\tAssigned consultant does scoping, costing and the proposal/SOW\no\tOwner: Assigned consultant\no\tManual or automated: Manual\no\tWhat changes: Now spread across the team\n6.\tReview and approval\no\tOwner: Practice lead/Consultant\no\tManual or automated: Manual\no\tWhat changes: No change\n7.\tFinal documents saved to the shared library and linked to the tracker entry\no\tOwner: Consultant\no\tManual or automated: Manual upload, automated linking\no\tWhat changes: New: builds a reuse library\n8.\tAlert when someone is Red or Green for too long\no\tOwner: System to Sales and team leads\no\tManual or automated: Automated\no\tWhat changes: New\n9.\tMonthly dashboard of contributions per person\no\tOwner: System (Power BI)\no\tManual or automated: Automated\no\tWhat changes: New\n10.\tRebalancing and recognition review, including a monthly Teams shout-out\no\tOwner: Sales and team leads\no\tManual or automated: Manual\no\tWhat changes: New\n\nThe goal: everyone takes their shot, and nobody has to write 51 papers alone."
                     }
    },
    {
        "id":  "76b947ef-1afd-4652-9f0a-450ecde96bbb",
        "href":  "/ideas/76b947ef-1afd-4652-9f0a-450ecde96bbb",
        "title":  "The Question We Never Asked: Finding Hidden Friction at Work",
        "summary":  "Whole company: AI that proactively surfaces hidden friction across Teams, Outlook, SharePoint, OneDrive and Office apps so leaders can spot repetitive tasks, duplicated effort and unnecessary follow-ups and prioritise fixes instead of waiting for people to report them.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Every day, employees experience small inefficiencies at work: repetitive manual steps, unnecessary follow-ups, duplicated work, confusing processes, and workarounds that have simply become “the way we do things.”The problem is that many of these issues are never reported because people become used to them or do not consider them significant enough to raise individually.As a result, the organisation spends time and effort on friction it may not even know exists. The same inefficiencies can affect multiple people, every day, while remaining largely invisible.We cannot improve problems we have stopped noticing.",
                         "Value":  "Reducing workload: Reduce the hidden workload created by small inefficiencies that happen repeatedly across teams and often go unnoticed.Removing boring work / admin: Identify repetitive copying, manual tracking, status chasing and unnecessary workarounds so they can be simplified or removed.",
                         "Tools and data":  "Microsoft 365 tools such as Teams, Outlook, SharePoint, OneDrive and Office apps are used throughout everyday work.",
                         "Current process":  "Employees encounter small inefficiencies during everyday work but usually work around them and move on. Unless someone notices and reports them, the same problems continue across teams.",
                         "New process":  "AI proactively identifies patterns of hidden friction in everyday work, such as repetitive tasks, duplicated effort and unnecessary follow-ups. Instead of relying on employees to notice and report problems, AI surfaces improvement opportunities and asks: “Why are we still doing this this way?”"
                     }
    },
    {
        "id":  "d6b3b3af-3248-4236-a9d6-c10fe2f47986",
        "href":  "/ideas/d6b3b3af-3248-4236-a9d6-c10fe2f47986",
        "title":  "Reduce the mental load and surprises of staying across m365 and ai product updates",
        "summary":  "The whole company gets proactive, role- and project-filtered notifications that rank Microsoft 365 and AI product updates so change teams stop getting surprised and everyone spends less time manually checking roadmaps and message centre posts.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Everyone has this problem. Today one person prepares a report, or you have to manually check message centre or the msft roadmap etc constantly yourself or just get a surprise when something changes. It can be an everyday thing. It can cause issues for the change team when a product changes overnight when we are about to present training",
                         "Value":  "Quality: we stay ahead of product updates better and our work is more accurate for our customers\nIt reduces time spent on staying across updates and gets us more in the zone not having to do update reading in personal time",
                         "Tools and data":  "Microsoft roadmap, message centre, monthly reports, tech news",
                         "Current process":  "Everyone has to manually make the time to do this reading or get caught out",
                         "New process":  "Something proactively notifies me but also filters to what I most likely need to know based on my role and the projects I  on \nIt should rank the updates in terms of impact"
                     }
    },
    {
        "id":  "e844b3e7-61bf-4e2b-9cbc-7b86ebbbbeab",
        "href":  "/ideas/e844b3e7-61bf-4e2b-9cbc-7b86ebbbbeab",
        "title":  "Has E² Done This Before?",
        "summary":  "Whole company users get a Copilot-driven find-and-connect service that surfaces similar past work and the people who did it, saving an estimated 30 to 60 minutes at the start of each project by searching Teams and SharePoint instead of asking around.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "When I start a new piece of work, I sometimes don’t know if someone else at E² has already done something similar.\n\nUsually I end up asking around or searching through Teams and SharePoint, and sometimes we just recreate things that probably already exist somewhere.\n\nIt would be great to make it easier to find past work and the right people, especially across Australia, New Zealand and Japan.",
                         "Value":  "If this works, we should spend less time recreating work that already exists and more time building on what we already know.\n\nIt should help us start projects faster, improve consistency across teams, and make it easier to connect with the right people.\n\nEven saving 30–60 minutes at the start of each project or proposal could add up quickly across the company.",
                         "Tools and data":  "Mostly Teams, SharePoint and asking people directly.\n\nSometimes I search old project folders, proposals or chats, but it depends a lot on knowing where to look or who to ask.",
                         "Current process":  "Usually I start by searching Teams and SharePoint, then I ask people if they know of anything similar.\n\nIf I still can’t find anything, I often just start from scratch.\n\nThe slowest part is knowing where to look and who to ask, especially when the relevant work was done by another team or in another country.",
                         "New process":  "Instead of searching in a few different places and asking around, I’d like to be able to describe what I’m looking for and quickly see similar past work and people who have relevant experience.\n\nI could then reuse what already exists, contact the right person if needed, and only start from scratch when there really isn’t anything useful already there."
                     }
    },
    {
        "id":  "d660498d-9622-4da8-9fa3-f055a284fe25",
        "href":  "/ideas/d660498d-9622-4da8-9fa3-f055a284fe25",
        "title":  "A way for consultants to see budget burn for their specific deliverable",
        "summary":  "Consultants on your team see deliverable-level budget burn when they complete timesheets so they are less likely to be blindsided by overruns; this requires integrating ProjectWorks and SOWs into the timesheet workflow so the burn is calculated and shown at point of entry.",
        "sections":  {
                         "Who it helps":  "My team",
                         "Problem":  "Consultants don’t always have clear visibility of how their budget is burning for their specific deliverable unless they go to the overview on project works (which I don’t think they do)\nWhat’s goes wrong - deliverable burn go over budget and consultant feels blindsided",
                         "Value":  "Revenue and ownership",
                         "Tools and data":  "Project works, sows",
                         "Current process":  "Pm has to tell the consultant how it’s going per deliverable",
                         "New process":  "When the consultants does their timesheet they can see budget burn"
                     }
    },
    {
        "id":  "696f961f-58a0-487e-bebc-2d82df971ff7",
        "href":  "/ideas/696f961f-58a0-487e-bebc-2d82df971ff7",
        "title":  "Mcp server to centrally host skills for everyone to connect to using multiple tools",
        "summary":  "The whole company stops copying skills around and instead types /skill to load centrally hosted skills (template styling, workshop Miro board generation, analysis and summary deck creation), removing versioning admin and giving more consistent outputs across teams.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Everyone can the skills available there, such a template styling, workshop miro board generation, analysis and summary deck creation. Currently all skills need to be copied around and version control and ownership are difficult to manage",
                         "Value":  "Removing boring work / admin: takes admin away from version management and copies\nReducing workload: skills can help with workload reduction \nQuality: consistent outputs if people use the skills",
                         "Tools and data":  "Claude code, cowork",
                         "Current process":  "Copy pasting",
                         "New process":  "You just type /skill and it loads from central server"
                     }
    },
    {
        "id":  "354a7736-1f8e-4ea3-90c2-c4a24db23b06",
        "href":  "/ideas/354a7736-1f8e-4ea3-90c2-c4a24db23b06",
        "title":  "High propensity full spectrum customer reckoner",
        "summary":  "Sales and delivery get a full spectrum customer reckoner that scores whether a prospect is a fit across all service lines and flags likely lucrative streams, then drives how projects are resourced and how comprehensively the account is managed from the outset.",
        "sections":  {
                         "Who it helps":  "Multiple teams: Digital Workplace, Sales and Partnerships, Transformation and Change, Business Applications, Digital, Information Security, Comms and Marketing, PMO, Internal Support, Managed Services",
                         "Problem":  "Sales and delivery teams should be able to determine whether or not the prospective customer or customer they’re working with could be a fit for multiple or all of our service lines. They should also be able to identify if they’re likely to embark on multiple and lucrative streams of work. \nTo arrive at this conclusion would mean that we’ve asked the right questions at the right time. \nIt should then guide how we resource projects with the customer and dictate how comprehensively we manage the customer. \nIt’s currently not being done at all, but should be from the outset.",
                         "Value":  "More repeat business with more customers, lower cost of sale, less context switching, more and better customer stories. Less lost opportunities and wasted time on less attractive opportunities",
                         "Tools and data":  "HubSpot, raven, hawk, teams",
                         "Current process":  "Ad hoc and informal",
                         "New process":  "Lots"
                     }
    },
    {
        "id":  "df519440-9926-45a0-b39a-aa950c222b90",
        "href":  "/ideas/df519440-9926-45a0-b39a-aa950c222b90",
        "title":  "First pass deliverable reviewer",
        "summary":  "The whole company gets a Copilot-powered first-pass reviewer in Word that flags format issues, checks for overly AI-generated text, compares content to other deliverables and the SOW, and returns a quality score so consultants fix basic problems before sending to QA.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Often when we first review a deliverable we spend time catching simple issues or missing items. A reviewer skill or something like that that can check format, check whether it’s too AI generated, whether it matches other deliverables, matches the SOW, and gives a general quality score before it goes to QA would be great.",
                         "Value":  "Removing boring work / admin: reduces time going back and forth, frees up time to give more specific outcomes focussed feedback\nReducing workload: Frees up time for other stuff",
                         "Tools and data":  "Word and Copilot",
                         "Current process":  "Currently the QA receives the deliverable and reviews it and needs to catch basic things as well as proper feedback",
                         "New process":  "The consultant gets it reviewed by the reviewer skill first and then once it reaches a certain quality they hand it to QA"
                     }
    },
    {
        "id":  "0924aa66-a5b7-4523-96d2-5b61ac1ba5b4",
        "href":  "/ideas/0924aa66-a5b7-4523-96d2-5b61ac1ba5b4",
        "title":  "Centralised Library of Sanitised, Reusable Deliverables",
        "summary":  "The whole company gets a central, searchable library of sanitised, reusable deliverables so teams can find and reuse past work faster, reduce duplicated effort and lower the risk of client data leakage by automating or assisting sanitisation and adding governance.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Problem: Difficulty finding, sanitising and sharing client deliverables\nConsultants and project teams have valuable examples of previous deliverables, but finding relevant examples and making them available for wider use is difficult. \n\n\nDocuments often contain confidential client information that needs to be manually identified and removed before sharing. This process is time-consuming, making it harder to sanitise documents, distribute them widely and ensure teams can easily access and reuse existing work. As a result, valuable knowledge is underutilised and effort is duplicated.",
                         "Value":  "Revenue: faster to create deliverables\nReducing workload: not starting from scratch, seeing good examples of work we\u0027ve already delivered\nQuality: better quality with being able to compare use others ideas and a more time for a polished result\nRemoving boring work / admin: you are able to quickly share without it being a bit time commitment\nClient experience: clients get a better outcome that is built on e2 knowledge\nRisk: less risk of Client data in deliverables",
                         "Tools and data":  "Shared team doc files, client folders",
                         "Current process":  "Use Copilot to find info (limited results), ask colleagues..i get slowed down when i can\u0027t find what I need or need to ask multiple people",
                         "New process":  "You can easily find examples of deliverables that we\u0027ve done before, you can see names of people that created or delivered the work to have a further conversation and build strong connections with colleagues."
                     }
    },
    {
        "id":  "287ca9a6-0afa-4e84-a620-9e4bfca0841f",
        "href":  "/ideas/287ca9a6-0afa-4e84-a620-9e4bfca0841f",
        "title":  "Turn SOW into actionable project deliverables",
        "summary":  "The whole company: when an SOW is signed, automatically create a draft project plan in Planner or Azure DevOps that links every task back to the agreed deliverables so PMs start projects one step ahead, reduce early budget burn and cut scope clarification back-and-forth.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Once a Sow is signed, turn the agreed scope and deliverables into project plan (Planner or ADO), linking everything back to SOW and what we agreed to deliver on.\n\nEach new project, its hard to understand the agreed scope and deliverables and then aligning all the tasks back to these takes time, effort and lots of back and forth with the sales team. \n\nWe burn budget before we even do any work so we don\u0027t meet client expectations or have project over runs which reduces profitability of E2.\n\nStaff get frustrated early in the project because of lack of clarity so they carry that frustration through the rest of the project. \n\nBetter and clearer SOWs and sales can make understanding deliverables a breeze if done well.",
                         "Value":  "Reducing workload: no scope clarification required, we all know what we are delivering.\nQuality: we deliver what the customer signed up and agreed too.\nRisk: reduce scope creep as its already set out as part of sales and flows through to delviery\nRemoving boring work / admin: no manual draft project planning - start the project one step ahead.",
                         "Tools and data":  "SOW from word and excel, and then manually transposed into planer or ADO often gaps and no clarity of the scope upfront.",
                         "Current process":  "manual process, and SOW often differs from deliverables. \n\nPM gets a copy of the SOW, and manually creates a project plan trying to link it back to scope and deliverables\n\nGood SOW input equals good deliverables and outcomes.",
                         "New process":  "A project plan is created once a SOW is signed and the project team clearly understand the deliverables and how it aligns back to client expectations and what was signed off. \nSOW signed \u003e PM acknowledges \u003e AI turns SOW into draft project plan and alignment with scope and deliverables in planner or ADO."
                     }
    },
    {
        "id":  "26126b83-9f9b-4da2-a9ae-352dbd3d76fa",
        "href":  "/ideas/26126b83-9f9b-4da2-a9ae-352dbd3d76fa",
        "title":  "Give E2 Employees More Candy",
        "summary":  "The whole company gets regular office candy by running a simple, low‑cost treat programme that uses Microsoft 365 (Forms for preferences and sign‑ups, Approvals for budget sign‑off and Planner or a SharePoint list for inventory and restocking). Start with a one‑month pilot to test demand and costs.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "The problem today is that not enough candy is given to to E2 employees. More candy would be better.",
                         "Value":  "Quality: our lives would improve",
                         "Tools and data":  "N/A",
                         "Current process":  "Not enough candy is given.",
                         "New process":  "They give us candy"
                     }
    },
    {
        "id":  "353d5dbb-e2c1-4138-9e27-c5f9cc77e80c",
        "href":  "/ideas/353d5dbb-e2c1-4138-9e27-c5f9cc77e80c",
        "title":  "Project launchpad - automating setup of project workspaces so we can hit the ground running",
        "summary":  "PMs and consultants can save about 6–8 hours per project by auto-creating the Teams channel, LOOP page, Planner board and a Copilot workspace when a project is created in ProjectWorks so teams have a ready repository and context to hit the ground running.",
        "sections":  {
                         "Who it helps":  "Multiple teams: Any teams that track utilisation, budgets, and billable time, All, PMO, Business Applications, Information Security, Transformation and Change, Digital Workplace, Digital",
                         "Problem":  "When a new project is launched, it can take a while for us to understand the deliverables, stakeholders, and the \"why\" of the project, along with getting all of the project folders and communication channels set-up. The project launchpad would be automatically triggered once a project is set-up in ProjectWorks and it could create a teams channel, LOOP page with list of stakeholders, Planner board with key deliverables, and Copilot workspace with links to relevant meetings and documents like the SOW. This would allow consultants to hit the ground running and have a repository of information ready for us to review to understand the project better. \nFor bigger projects with multiple workstreams it can take the first couple of weeks to onboard a new project properly, understanding what has been discussed to date in the sales process and setting up the channels and spaces for the team to come together and begin communication. \nIf we had all of this set-up for us the client would be impressed with how much we have hit the ground running, and it could lead to better reputation, being able to work on deliverables quicker and better satisfaction for consultants. \nRight now it is very manual and puts pressure on PMs who would be more helpful for the heavier tasks rather than the initial admin. This could save PMs and consultants 6-8 hours per project.",
                         "Value":  "Removing boring work / admin: the PMs can work closer with the consultants understanding the deliverables and building relationships with clients rather than on admin\nReducing workload: this could save PMs and consultants about 6-8 hours per project\nQuality: communication is better as we have access to more information sooner, more time is spent on deliverables\nClient experience: clients would notice how quickly we understand the project",
                         "Tools and data":  "Project Works, Teams, Copilot, Word, Outlook, Planner",
                         "Current process":  "A PM will set-up a channel but often the consultant will pull together information for who is doing what tasks, create a Copilot workspace (notebook) and lots of reviewing the SOW manually and asking people involved in the sales process for more information",
                         "New process":  "The teams channel, Copilot workspace and Planner board are all automated based on a project being created in ProjectWorks and information from the SOW."
                     }
    },
    {
        "id":  "eff3f49a-6986-45f0-80b3-8dfc63720ce1",
        "href":  "/ideas/eff3f49a-6986-45f0-80b3-8dfc63720ce1",
        "title":  "Draw insights from customer data",
        "summary":  "My team will pull client documents, dashboard screenshots and Excel calculations into a single, templated PowerPoint so Copilot can generate data‑driven insights and explain the logic behind recommendations.",
        "sections":  {
                         "Who it helps":  "My team",
                         "Problem":  "Sometimes when creating a recommendations report there is so much data/detail coming from different sources it can be hard to see the bigger picture and story of where to from here.",
                         "Value":  "Quality: more insightful recommendations reports. Holistic organisational needs considered. \n\nData driven insights backed up from multiple angles that could be difficult to see without drawing documents together.",
                         "Tools and data":  "PowerPoint, excel, copilot chat",
                         "Current process":  "Manual data entry into excel bus calculator, manual entry into PPT, sometimes generic recommendations.",
                         "New process":  "All documents relevant to the client could be drawn together, the excel calc could be filled out from dashboard screenshots. The PPT could then be auto filled from the excel. Once the data has been brought together copilot can start to create insights/ recommendations whilst explaining the logic behind it."
                     }
    },
    {
        "id":  "049c8092-961f-45b0-a683-f95db7d6daae",
        "href":  "/ideas/049c8092-961f-45b0-a683-f95db7d6daae",
        "title":  "Copilot Feature-dle: Learn about MSFT updates and test your knowledge",
        "summary":  "You are building this yourself. Open the build kit",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Microsoft brings too many new updates. The monthly COE calls help all staff at E2 (and our clients) with this but making it fun, visual and testing your knowledge afterwards can improve this even more. There are often ~150 updates each month that affect us across M365, only the COE can only contain so much information. We are expected to be microsoft experts so lets just gamify that task.",
                         "Value":  "Removing boring work / admin: Reduces some of the boring knowledge upskill and expands our team knowledge across apps and copilot features\nClient experience: we are able to speak more confidently to clients about differenr features across Copilot including lesser known features. This is a solution that can also be brought to clients in projects and post project retention. \nA few minutes each day can keep us in the know with whats happening in Copilot.",
                         "Tools and data":  "MSFT roadmap, Copilot Centre of Excellence meetings and Teams channels",
                         "Current process":  "The change team reads through all MSFT updates (approx 200-300) each month and weeds out the non relevant ones for E2 staff and customers. We only bring the most impactful ones into the COE calls and Megabyte packs due to time, but there are many features, skills and experiences across Copilot that get left out or inevitably forgotten.",
                         "New process":  "To support COE, post project client engagement and general staff MSFT upskill, can play Copilot Feature-dle. Combines the concept of Wordle with Microsoft Learn, gamifying the learning experience. Can be brought into E2 servers, letting staff challenge their knowledge against each other, providing information about features and sharing how it can be used. \n\nIntial first pass testing it - https://liame2.github.io/copilot-feature-dle/#/"
                     }
    },
    {
        "id":  "e3489a59-3fcb-4d0b-a245-b2d43da3f979",
        "href":  "/ideas/e3489a59-3fcb-4d0b-a245-b2d43da3f979",
        "title":  "Automatic project decision summaries in Teams",
        "summary":  "Whole company: collate relevant Outlook items, Teams chats and meeting transcripts into a single, project-scoped timeline and pinned summary so people rejoining a project can catch up faster without trawling messages and calendars.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "When we are context switching it\u0027s hard to get back into the groove, even a short time away, with project defining decisions being made each and every day. This often requires significant time just to get up to speed and ready to continue with your work. This costs time, money and the sanity of us all. I\u0027ve often returned to a project and had to harrass the pm, lead and other colleagues for the latest just to start contributing, as teams and outlook are very dense and time consuming to filter out the noise for a project I\u0027ve been out of the loop for.",
                         "Value":  "Removing boring work / admin: \nTrawling through old emails and Teams threads to understand the latest key items I need to know about.\nReducing workload: \nAllows the overhead associated with returning to a project to be significantly reduced",
                         "Tools and data":  "Outlook, Teams messages and meeting transcripts, the brians trust of the project.",
                         "Current process":  "Start with the Teams threads/chat for the project and any meetings you\u0027ve missed (which you often don\u0027t have access to as you\u0027ve been out of the project)",
                         "New process":  "Relevant outlook content, teams content is collated into a single place (perhaps a pinned thread), creating a timeline of events that can be easily reviewed by incoming colleagues to the project."
                     }
    },
    {
        "id":  "6ebf8662-55e3-4aee-ad0b-a267d33c16a2",
        "href":  "/ideas/6ebf8662-55e3-4aee-ad0b-a267d33c16a2",
        "title":  "Transparent all-staff ranking board",
        "summary":  "The whole company would get a live ranking of every staff member used in twice-yearly performance appraisals, aiming to reduce the appraisal conversation to about 15 minutes by aggregating project profitability, client feedback and peer sentiment into a single score; this changes how managers assess and reward people. This needs careful design, privacy controls and governance before any pilot.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "The company doesn\u0027t have transparency around who is the most effective employee.\nWe should have a live ranking board that lists every staff member and assigns a rank based on project profitability, client feedback, internal peer sentiment gathered from chats and emails.\nIt costs motivation. No concrete examples, but it would help with allocating bonuses and with performance appraisals. \nAll staff roles are impacted.\nMeasuring performance can be difficult for managers that are not working with their direct reports day to day.\nEvery staff member has a performance appraisal twice a year. This would help in each of those every year.\nI want to reduce the performance appraisal process down to a 5 minute check in and discussion about the staff members assigned ranking.\nPrevious performance appraisals have been full of guesswork and based on assumptions and unclear feedback. This would remedy this.\nIt helps managers deliver effective performance appraisals, and staff to understand where they stand in the organisation and what the sentiment is about them from their peers.\n\nI have had a performance appraisal where I did not work directly with the staff member, and all of their peers had left and could not be contacted for feedback. I had to make assumptions about that staff members performance.",
                         "Value":  "Quality: staff performance would be better measured. The organisation would be operating with more synergistic harmony.",
                         "Tools and data":  "Guesswork and assumptions",
                         "Current process":  "Performance appraisals, as I\u0027ve previously described in the initial summary.",
                         "New process":  "The ranking is reviewed, the conversation is reduced to 15 minutes to discuss the AI generated ranking and then the call is closed."
                     }
    },
    {
        "id":  "87243540-f41c-4204-b6cf-adb228e6e820",
        "href":  "/ideas/87243540-f41c-4204-b6cf-adb228e6e820",
        "title":  "Lesson Learnt agent",
        "summary":  "My team avoids manual copying of whiteboard notes after nearly monthly project closures by using an agent that extracts lessons from the Teams meeting and Whiteboard, drafts structured lesson items (client name, project ID, practice, products) and posts them for review before logging to the PMO SharePoint lessons list.",
        "sections":  {
                         "Who it helps":  "My team",
                         "Problem":  "By the end of the project (which happens almost every month), the team is doing a lesson learnt session as part of the project closure and it’s a manual process doing by the team. We created a whiteboard to capture the lesson learnt, and there’s a separate section in the PMO SPO to log the lesson learnt from every project, which I don’t think it’s actively maintained. Having an agent to be able to capture the lesson learnt from the session and logs it will definitely save time.",
                         "Value":  "Removing boring work / admin: Save PMs from manual admin and processes, just focus on making sure the right lessons are captured and useful for future projects.",
                         "Tools and data":  "Teams: Meeting and Whiteboard (to capture the lessons) mostly, and Lessons list in PMO SPO but it should also be connected to look book as it has LL section. Things we are going to capture are free text notes of the lessons, clients name, practice, product(s), etc. Those are useful for similar future project or engagement or even information regarding the client.",
                         "Current process":  "We created a teams meeting with the project team, the PM create a Whiteboard page with a retrospective template, everyone had a few mins to fill out the page then discuss them. We also got help from Copilot from the meeting, but it only capture what’s been said during the meeting. The PM take the responsibility of gathering the lessons, and lead consultant or whoever doing the look book to write a high level lessons learnt. Sometimes the PM just left the Whiteboard there and not transfer it to the lessons list in the SPO.",
                         "New process":  "An agent will have access to the whiteboard and meeting notes from the session, it will then create a list of lessons with other details such as client name, project ID, practices, etc and send it to the lessons learnt meeting chat to be reviewed before the lessons are logged."
                     }
    },
    {
        "id":  "8b238b7c-aac7-406e-a3e9-ca7b0b241265",
        "href":  "/ideas/8b238b7c-aac7-406e-a3e9-ca7b0b241265",
        "title":  "Daily project time remaining view to prevent overruns and improve forecasting",
        "summary":  "Delivery consultants across multiple teams get a daily view and alerts showing time remaining and when a project enters the final 25% of its budget, so overruns are spotted earlier and commercial responsibility is shared.",
        "sections":  {
                         "Who it helps":  "Multiple teams: Digital Workplace, Information Security, Digital, Business Applications, Transformation and Change",
                         "Problem":  "People involved in project delivery often lose site of how much time is remaining on the project, awareness of time remaining is like having a bank balance you change your behaviour through personal visibility. What happens today is it’s often too late that people realise that they’re past the last 25% of a project, it impacts quality leads to overruns because people were blindsided. We have the data in the timesheet system, but delivering a daily table in email or a teams notification actively keeps people mindful of budget consumption.",
                         "Value":  "Revenue: reduce overrun instances as awareness is improved and commercial responsibilty shared.\nRisk: Cost overrun, client perception and our reputation.",
                         "Tools and data":  "We’ve got the data an hour time shitting system which holds most of it today we often rely on project managers or ourselves digging through those systems to find information. It’s a very active information seeking exercise rather than a passive automated heads up display situation to keep you mindful of where you’re at on project budget consumption",
                         "Current process":  "Mercy Paul put the responsibility purely on the project manager to message them when they meet at meetings about the cost burn on the project. Most consultants don’t really know how to find the information themselves and it’s probably only when there’s an issue. Do they bother looking the intention errors to make it a more active proactive approach to visibility awareness of commercial spend?",
                         "New process":  "It’s a delivery consultant. I go to work on a Monday morning at 9:30. I get my email breakdown of time remaining on the project budget. Maybe I get the same email on a Wednesday. That’s all my awareness is improved purely by doing whatever I normally do every day looking at email."
                     }
    },
    {
        "id":  "b7990fbc-379b-4fb7-a12c-90a4d66490a7",
        "href":  "/ideas/b7990fbc-379b-4fb7-a12c-90a4d66490a7",
        "title":  "Enable consultants to pursue passion projects to boost development, engagement and retention",
        "summary":  "Whole company consultants list the project types, organisations or technologies they want to work on so PMs and resourcing can surface matching people when new projects enter discussions, while cross-referencing ProjectWorks for availability and allocations.",
        "sections":  {
                         "Who it helps":  "Whole company",
                         "Problem":  "Now we get assigned to projects. Sometimes we get put on the project that we have an interest in but most of the time it\u0027s just based on resourcing.\n\nIt would be great if we were able to list the project types that we would be more passionate about (such as not-for-profits) or areas we\u0027d like to develop (such as being part of a project where an app is getting built).\n\nAt the moment PMs and those doing resourcing don\u0027t have an understanding of the areas consultants want to be working in. It means the projects consultants are working on, sometimes, they don\u0027t feel very passionate about or interested in and it just feels like work. Whereas if we are getting put on projects where we have a bit of invested interest, we are more likely to enjoy our work, provide better quality work because we are feeling more passionate, and grow our skills.\n\nThe cost now is in consultant enjoyment.",
                         "Value":  "If consultants are enjoying the work they\u0027re doing, it will lead to better quality work, which will lead to a better client experience and happier people. This could lead to higher retention of staff and better client relationships.",
                         "Tools and data":  "No tools used for this at the moment, other than ProjectWorks for resourcing. There is a gap and we don\u0027t currently store or collect this information.",
                         "Current process":  "Managers sometimes know the projects their teams want to work on but not in detail and that gets lost to PMs",
                         "New process":  "Every consultant lists the projects, organisations or technology they want to work with and PMs and when a new project is in discussions it will highlight the consultants who could be put on the project, whilst cross referencing ProjectWorks resourcing."
                     }
    }
];
