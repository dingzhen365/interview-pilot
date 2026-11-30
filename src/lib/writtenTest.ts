import type { Job, TestAnalysis, TestQuestion, TestReport } from '../types'
import { extractKeywords } from './rubric.ts'
export type BankItem = {prompt:string; options:[string,string,string,string]; explanation:string}
const rows:Record<Job['family'],[string,string,string,string,string,string][]> = {
 engineering:[
 ['Which test checks that separate modules work together?','Integration test','Unit snapshot','Lint rule','Color contrast test','Integration tests exercise boundaries between modules.'],
 ['Which HTTP status best signals a missing resource?','404','200','201','503','404 tells a client that the requested resource was not found.'],
 ['What limits damage if a dependency is unavailable?','Timeout and fallback','Infinite retries','Silent failure','Removing logs','A timeout prevents hanging and a fallback preserves a usable path.'],
 ['What is the safest first step for a slow endpoint?','Measure latency by stage','Rewrite everything','Remove validation','Increase font size','Stage measurements reveal the actual bottleneck.'],
 ['Which practice catches regressions before release?','Automated tests','Ignoring failures','Skipping reviews','Testing only after launch','Automated tests check expected behavior each time code changes.'],
 ['What protects a password stored by a service?','Strong one-way hashing','Plain text storage','URL encoding','Client-side hiding','A salted one-way password hash limits exposure if storage is compromised.'],
 ['What makes a code change easier to review?','Small focused commits','Unrelated edits together','No explanation','A single giant diff','Focused changes let reviewers assess intent and risk.'],
 ['What should an accessible form input have?','A programmatic label','Only placeholder text','A decorative icon','No error message','A label gives assistive technology a reliable name for the control.']],
 data:[
 ['What should happen before analysis of a new dataset?','Validate data quality','Assume rows are correct','Delete all nulls','Skip definitions','Validation checks completeness, ranges, and duplicates before conclusions.'],
 ['Which query operation combines related tables?','JOIN','GROUP BY','ORDER BY','LIMIT','JOIN matches rows using a defined key relationship.'],
 ['What does a confidence interval communicate?','A range of plausible estimates','A guaranteed result','The sample size only','The data type','It conveys uncertainty around an estimate under a method.'],
 ['What helps avoid misleading experiment results?','Define metrics before launch','Change the goal after seeing data','Stop at first positive result','Ignore sample size','Predefined metrics reduce selective interpretation.'],
 ['What is a useful first check for a sudden metric drop?','Verify instrumentation','Announce product failure','Delete outliers','Change the chart color','Tracking faults can create apparent changes without user behavior changes.'],
 ['What does GROUP BY do in SQL?','Aggregates rows by keys','Deletes duplicates permanently','Joins databases','Sorts by default','GROUP BY forms groups so aggregate functions can summarize each key.'],
 ['Which chart best compares categories?','Bar chart','Unlabeled pie chart','Scatterplot of dates','Map without location data','Aligned bars make category values easy to compare.'],
 ['What should a dashboard metric include?','Definition and time window','Only a large number','Unexplained colors','Every raw column','A definition and window make the metric interpretable.']],
 product:[
 ['What should guide roadmap priority?','User value and evidence','Loudest request','Random order','Only speed','Evidence and value help compare opportunities against outcomes.'],
 ['What is a good way to discover a user problem?','Observe real tasks','Assume internal opinions','Copy a rival blindly','Skip interviews','Observation reveals friction in actual behavior.'],
 ['What makes a success metric useful?','Tied to user outcome','Easy to inflate','Unrelated to the goal','Hidden from the team','Outcome metrics show whether the user problem improved.'],
 ['How should conflicting feature requests be handled?','Explain tradeoffs','Promise everything','Ignore everyone','Avoid a decision','Tradeoffs make constraints and priorities explicit.'],
 ['What belongs in a clear product requirement?','User need and acceptance criteria','Only a screen color','A fixed implementation detail','No edge cases','Need and criteria describe the problem and testable result.'],
 ['What should follow a disappointing launch?','Investigate funnel and feedback','Declare success','Delete metrics','Build more immediately','Funnel data and feedback identify where expectations broke.'],
 ['Which research question is least leading?','How did you complete this task?','You liked this, right?','Was this perfect?','Would you pay anything?','An open task question invites a description without suggesting an answer.'],
 ['What does activation measure?','First meaningful user value','All page views','Team meeting count','Number of backlog tickets','Activation marks the point a new user experiences core value.']],
 design:[
 ['What supports keyboard access?','Visible focus and logical order','Hover only','Tiny targets','Color alone','Focus visibility and order let keyboard users navigate controls.'],
 ['What is a good prototype test task?','A realistic user goal','A request to praise the design','A tour of every button','A vague preference poll','Realistic goals reveal whether users can complete work.'],
 ['What should an error message explain?','Problem and recovery step','Only a code','A joke','Nothing','People need to know what happened and how to continue.'],
 ['Why use sufficient contrast?','Improve text readability','Make pages heavier','Replace labels','Avoid responsive layouts','Contrast helps people distinguish text from its background.'],
 ['What makes a design decision defensible?','Research and task evidence','Personal taste only','Animation count','File size','Evidence connects the choice to user needs and outcomes.'],
 ['What is the purpose of a design system component?','Consistent reusable behavior','A unique style per page','No documentation','Avoid testing','Shared components keep interactions and accessibility consistent.'],
 ['What should a usability test observe?','Actions and points of confusion','Only stated preferences','Only facilitator opinions','Only page views','Observed behavior exposes friction that opinions may miss.'],
 ['What is progressive disclosure?','Showing detail when needed','Hiding all controls','Showing every option at once','Removing help text','It reduces overload while keeping advanced options available.']],
 general:[
 ['What helps with an unclear task?','Clarify goal and constraints','Start blindly','Ignore feedback','Avoid questions','A clear goal and constraints guide useful action.'],
 ['What makes a handoff effective?','Owner, status, and next step','Only a greeting','No context','A long unstructured chat','Ownership and next steps prevent work from being lost.'],
 ['How should a missed deadline be reported?','Early with impact and recovery plan','After everyone notices','Never','By blaming others','Early notice gives the team time to adjust.'],
 ['What is a constructive response to a mistake?','Fix, learn, and prevent recurrence','Hide it','Repeat it','Shift blame','Addressing the cause improves future work.'],
 ['How can progress be measured?','Define an observable outcome','Count meetings only','Wait until the end','Use impressions alone','Observable outcomes show whether work helped.'],
 ['What helps resolve a team disagreement?','Listen and identify shared goals','Interrupt','Ignore the issue','Escalate every detail','Shared goals make tradeoffs easier to discuss.'],
 ['What should you do with conflicting instructions?','Clarify priorities with owners','Do both silently','Choose randomly','Stop all work','Clarifying priorities avoids wasted effort.'],
 ['What is useful customer feedback?','Specific behavior and context','Only praise','An anonymous score alone','A guess about intent','Context makes feedback actionable.']]
}
// Each tuple has a prompt, one correct choice, three distractors, and a specific explanation.
export const mcqBank:Record<Job['family'],BankItem[]> = Object.fromEntries(Object.entries(rows).map(([family,rows])=>[family,rows.map(row=>({prompt:row[0],options:[row[1],row[2],row[3],row[4]],explanation:row[5]}))])) as Record<Job['family'],BankItem[]>
export function generateTest(job:Job):TestQuestion[]{
 const keys=extractKeywords(job.description).slice(0,4)
 const mcqs=mcqBank[job.family].map((item,i)=>{const shift=i%4;const options=[...item.options.slice(shift),...item.options.slice(0,shift)];return {id:String(i+1),type:'mcq' as const,prompt:item.prompt,options,correctAnswer:item.options[0],explanation:item.explanation,keywords:[keys[i%Math.max(keys.length,1)]||job.title.toLowerCase()]}})
 return [...mcqs,...[0,1].map((i):TestQuestion=>({id:String(9+i),type:'short',prompt:i===0?`For ${job.title}, describe how you would apply ${keys[0]||'a core skill'} to a real task. Include your action and result.`:`At ${job.company}, how would you measure success for work involving ${keys[1]||'the team'}? Name a metric and why it matters.`,correctAnswer:i===0?`I would define a ${keys[0]||'role'} problem, explain my own action, and check the result against a measurable goal.`:`I would agree on a goal for ${keys[1]||'the team'}, select a relevant metric, establish a baseline, and review the result.`,explanation:i===0?'A complete example connects a role skill to a concrete action and measured result.':'A useful metric needs a goal, baseline, and interpretation.',keywords:i===0?[keys[0]||'skill','example','result']:[keys[1]||'team','goal','metric','result']}))]
}
export function scoreShort(answer:string,question:TestQuestion):number{
 const words=answer.trim().split(/\s+/).filter(Boolean)
 if(!words.length)return 0
 if(answer.trim()===question.correctAnswer.trim())return 10
 const coverage=question.keywords.filter(k=>answer.toLowerCase().includes(k.toLowerCase())).length/question.keywords.length
 return Math.min(10,Math.round(5*Math.min(words.length/50,1)+5*coverage))
}
export function scoreTest(job:Job,questions:TestQuestion[],answers:Record<string,string>,shortScores?:Record<string,number>):TestReport{
 const analysis:TestAnalysis[]=questions.map(q=>({question:q.prompt,answer:answers[q.id]||'',correctAnswer:q.correctAnswer,explanation:q.explanation,maxScore:10,score:q.type==='mcq'?(answers[q.id]===q.correctAnswer?10:0):(shortScores?.[q.id]??scoreShort(answers[q.id]||'',q))}))
 const overallScore=Math.round(analysis.reduce((n,a)=>n+a.score,0)/questions.length*10)
 return {id:crypto.randomUUID(),kind:'test',jobTitle:job.title,createdAt:new Date().toISOString(),mode:shortScores?'AI Mode':'Demo Mode',overallScore,analysis,strengths:[`${analysis.filter(a=>a.score>=7).length} answers met the target.`],weaknesses:[`${analysis.filter(a=>a.score<7).length} answers could use more detail or accuracy.`]}
}
