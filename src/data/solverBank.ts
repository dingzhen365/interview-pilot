import type { Family } from '../types'
export type SolvedExample={family:Family;question:string;answer:string;steps:string[];keywords:string[]}
const examples:[Family,string,string,string[],string[]][]=[
 ['engineering','How do you test an API?','Use unit, integration, and contract tests.',['Define expected requests and responses.','Test success, errors, and boundaries.','Run automated tests in CI.'],['api','test']],
 ['engineering','How do you debug a slow page?','Measure loading, rendering, and network time.',['Reproduce with performance tools.','Find the dominant bottleneck.','Change one cause and remeasure.'],['slow','page']],
 ['engineering','What is a database index?','A structure that speeds lookup at a write and storage cost.',['Identify frequent query filters.','Add an index on useful columns.','Compare query plans and write cost.'],['database','index']],
 ['engineering','How do you secure user passwords?','Store salted one-way hashes.',['Use a modern password hashing function.','Never log plain passwords.','Test authentication and reset flows.'],['password','secure']],
 ['data','How do you handle missing data?','Inspect why values are missing before imputing or excluding.',['Measure missingness by group.','Check whether it biases the result.','Choose and document a treatment.'],['missing','data']],
 ['data','What is an A/B test?','A randomized comparison of variants on a predefined metric.',['Set a hypothesis and primary metric.','Randomly assign users.','Analyze effect and uncertainty.'],['ab','test']],
 ['data','How do you validate a dataset?','Check completeness, types, ranges, and duplicates.',['Define expected schema.','Run quality checks.','Investigate anomalies before analysis.'],['validate','dataset']],
 ['data','What is a SQL join?','A way to combine related rows from tables using keys.',['Choose the relationship key.','Choose inner or outer behavior.','Check row counts and duplicates.'],['sql','join']],
 ['product','How do you prioritize features?','Compare user value, evidence, effort, and risk.',['Define the user problem.','Score expected impact and effort.','Explain tradeoffs and revisit outcomes.'],['prioritize','features']],
 ['product','What is an activation metric?','A measure of when a new user first receives core value.',['Define meaningful behavior.','Instrument the event.','Track cohorts and validate relevance.'],['activation','metric']],
 ['product','How do you write requirements?','Describe the user need and testable acceptance criteria.',['State the problem.','Define constraints and success.','Review edge cases with the team.'],['requirements']],
 ['product','How do you investigate a failed launch?','Compare funnel data with user feedback.',['Verify tracking.','Locate the drop-off.','Interview users and test a fix.'],['launch','failed']],
 ['design','What makes a form accessible?','Labels, keyboard operation, clear errors, and sufficient contrast.',['Associate labels with inputs.','Test keyboard and screen reader flows.','Provide actionable validation feedback.'],['accessible','form']],
 ['design','How do you run a usability test?','Observe people doing realistic tasks.',['Set a research question.','Give neutral tasks.','Record friction and iterate.'],['usability','test']],
 ['design','What is a design system?','Reusable patterns for consistent interfaces and behavior.',['Document components and states.','Include accessibility rules.','Review adoption and exceptions.'],['design','system']],
 ['design','How do you choose between prototypes?','Test both against user tasks and success criteria.',['Define the task and criteria.','Observe representative users.','Compare results and constraints.'],['prototypes']],
 ['general','How do you manage competing deadlines?','Clarify impact and agree on priorities.',['List work and deadlines.','Discuss tradeoffs with owners.','Update the plan and communicate progress.'],['deadlines']],
 ['general','How do you resolve a team conflict?','Listen, identify shared goals, and agree on a decision.',['Hear each view.','Separate facts from assumptions.','Choose a next step and follow up.'],['conflict','team']],
 ['general','How do you respond to a mistake?','Fix the immediate issue and prevent recurrence.',['Acknowledge the impact.','Correct the error.','Document a process improvement.'],['mistake']],
 ['general','How do you handle customer feedback?','Understand the context, then prioritize an action.',['Ask about the task and impact.','Find patterns across feedback.','Respond and measure improvement.'],['customer','feedback']]
]
export const solverBank:SolvedExample[]=examples.map(([family,question,answer,steps,keywords])=>({family,question,answer,steps,keywords}))
