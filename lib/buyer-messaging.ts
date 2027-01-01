// Practical buyer objections; no invented customer identity.
export const objectionGroups = [
 {title:'Websites and growth',questions:[
  {q:'Our website already works. Why change it?',a:'You may not need a rebuild. We review whether the site communicates your value, earns confidence and makes it easy to enquire. Targeted improvements may be enough.'},
  {q:'Most of our work comes from referrals. Does the website matter?',a:'A referred buyer may still check your website before contacting you. Clear services, appropriate proof and an easy next step can support that decision.'},
  {q:'Can I build a website using AI myself?',a:'AI can speed up development, but the offer, buyer journey, trustworthy content, accessibility and testing still need care. We focus on those commercial decisions.'},
  {q:'Can you connect our new website to our existing systems?',a:'Where appropriate, we can scope how enquiries move to your approved tools and who owns follow-up. We assess compatibility and permissions before implementation.'},
 ]},
 {title:'Is AI right for my business?',questions:[
  {q:'Why do I actually need AI?',a:'You may not. AI is useful when repetitive work requires reading, sorting, searching or drafting. Rules handle predictable steps. We find the bottleneck first and assess whether either approach is worth the cost.'},
  {q:'We already have a CRM. Do we need to replace it?',a:'Not necessarily. The opportunity is often connecting your existing tools and removing manual handoffs, rather than replacing working systems.'},
  {q:'We already use ChatGPT. Is that enough?',a:'ChatGPT can help individuals. Connected workflows can receive approved information, apply rules and prepare work for the right person without staff copying prompts or transferring data manually.'},
  {q:'Is my business too small for AI?',a:'The important factors are workload, the value of improving a process and implementation cost. If the likely benefit is too small, we will recommend starting elsewhere.'},
 ]},
 {title:'Costs and implementation',questions:[
  {q:'How much does this cost?',a:'The initial audit is free, with no commitment to a build. We price the agreed website or workflow around its scope, complexity and support needs. Before paid work starts, we explain the build cost, expected running costs and any optional support separately.'},
  {q:'How do I know the investment will be worth it?',a:'We establish a baseline, such as handling time or follow-up completion, and compare the proposed improvement with its cost. If the case for a project is not strong enough, we can discuss a smaller scope or recommend not proceeding. Savings and revenue are not guaranteed.'},
  {q:'How long will implementation take?',a:'This depends on the workflow, existing systems, data access and testing needs. We agree a timetable after discovery. Starting with one process can make implementation more manageable.'},
  {q:'Could I just hire another person instead?',a:'Sometimes hiring is the right answer. We compare the work and the costs. People are best suited to relationships and complex decisions; repeatable preparation and routing may be suitable for automation.'},
 ]},
 {title:'People, reliability and data',questions:[
  {q:'What happens if the AI gets something wrong?',a:'AI can produce incorrect outputs. We agree validation, escalation and human approval points. Uncertain or important decisions can be held for a person to review.'},
  {q:'Will this replace my team or damage customer relationships?',a:'The aim is to reduce routine handling, not replace the relationships your business depends on. Your team retains ownership of important decisions and customer conversations.'},
  {q:'How is sensitive business and customer data handled?',a:'We scope the minimum information and permissions needed, and discuss processing, storage, providers and access before implementation. Security, retention and data protection requirements are assessed for each project.'},
  {q:'Will I be tied to Booth Marketing or one AI provider?',a:'We agree ownership of workflows, accounts, documentation and dependencies before building. Handover or ongoing support can be scoped separately; portability depends on the selected systems.'},
  {q:'What if a workflow stops working?',a:'We agree failure paths, monitoring and escalation appropriate to the workflow. Ongoing support can be scoped separately, with clear recovery steps and ownership.'},
 ]},
 {title:'Getting started',questions:[
  {q:'Do I need to be technical or know what to automate?',a:'No. Bring one problem, even if the process is messy or undocumented. We map how work happens, identify exceptions and decide what should change before introducing automation.'},
  {q:'What happens during the free audit?',a:'We discuss your current workflow, tools and people, where work gets stuck and what an improvement could be worth. It is an initial assessment, with no commitment to paid work.'},
  {q:'What if I am too busy for another project?',a:'We need a focused conversation and input from relevant staff at agreed points, not a technical specification written by you. Starting with one well-defined workflow makes testing and adoption more manageable.'},
 ]},
] as const
