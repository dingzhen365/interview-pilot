import type { InterviewReport, Job, Round } from '../types.ts'
export const extractKeywords=(text:string):string[]=>[...new Set((text.toLowerCase().match(/[a-z]{4,}/g)||[]).filter(w=>!['with','this','that','from','have','will','your','work','team','role','into','using','their','would','about','more'].includes(w)))].slice(0,18)
export function answerScore(answer:string,job:Job):{score:number; coverage:number; example:boolean; structured:boolean} {
 const words=answer.trim().split(/\s+/).filter(Boolean)
 const keys=extractKeywords(job.description)
 const coverage=keys.length?keys.filter(k=>answer.toLowerCase().includes(k)).length/Math.min(keys.length,8):0
 const example=/\b(for example|for instance|\d+|built|led|created|improved|designed|tested|analyzed|shipped|measured|resolved)\b/i.test(answer)
 const structured=/\b(first|then|next|finally|because|result|outcome|therefore|so that)\b/i.test(answer)
 const length=Math.min(words.length/75,1)
 return {score:Math.max(1,Math.min(10,Math.round(1+3*length+3*Math.min(coverage*2,1)+2*Number(example)+Number(structured)))),coverage,example,structured}
}
function referenceFor(question:string,job:Job):string {
 const q=question.toLowerCase(), keys=extractKeywords(job.description).slice(0,2).join(' and ')||job.title
 if(/tell me|describe a time|project|proud|decision you/.test(q))return `Use one relevant situation, your specific action, and a measured result. Explain how it used ${keys} in a ${job.title} context.`
 if(/test|validate|quality|accessible/.test(q))return `Explain the checks you would run, likely edge cases, and how you would verify a result involving ${keys}.`
 if(/metric|measure|dashboard|drop|slow|investigate/.test(q))return `Define a baseline, inspect possible causes, test a hypothesis, and report the outcome using ${keys}.`
 if(/disagree|conflict|feedback|stakeholder|teammate/.test(q))return `Describe the competing views, how you listened and chose a tradeoff, and the outcome for the team working on ${keys}.`
 if(/first|learn|question|motivat/.test(q))return `Connect your background to ${keys}, name a focused learning goal, and explain why this ${job.title} role fits.`
 return `Lay out concrete steps, relevant tradeoffs, and a way to verify success for ${question.toLowerCase().replace(/[?.]$/,'')} using ${keys}.`
}
function commentFor(s:ReturnType<typeof answerScore>,job:Job):string {
 const missing=[!s.example?'no concrete example or evidence':null,!s.structured?'no clear action-to-result structure':null,s.coverage<.15?`few keywords from the ${job.title} description`:null].filter(Boolean)
 return missing.length?`Improve this answer: ${missing.join(', ')}.`:'Strong example, clear sequence, and relevant job details.'
}
export function scoreInterview(job:Job,rounds:Round[]):InterviewReport {
 const scores=rounds.map(r=>answerScore(r.answer,job))
 const avg=(fn:(s:ReturnType<typeof answerScore>)=>number)=>scores.length?scores.reduce((n,s)=>n+fn(s),0)/scores.length:0
 const overallScore=rounds.length?Math.round(avg(s=>s.score)*10):0
 const dimensions=[
  {name:'Professional ability',score:Math.max(1,Math.round(avg(s=>1+9*Math.min(s.coverage*2,1))))},
  {name:'Clarity',score:Math.max(1,Math.round(avg(s=>s.structured?8:Math.max(2,s.score-2))))},
  {name:'Logic',score:Math.max(1,Math.round(avg(s=>s.example?Math.min(10,s.score+1):Math.max(2,s.score-2))))},
  {name:'Job fit',score:Math.max(1,Math.round(avg(s=>1+9*Math.min(s.coverage*2,1))))},
  {name:'Examples and evidence',score:Math.max(1,Math.round(avg(s=>s.example?Math.min(10,s.score+1):Math.max(2,s.score-3))))}
 ]
 return {id:crypto.randomUUID(),kind:'interview',jobTitle:job.title,createdAt:new Date().toISOString(),mode:'Demo Mode',overallScore,dimensions,roundAnalysis:rounds.map((r,i)=>({ ...r,referenceAnswer:referenceFor(r.question,job),score:scores[i].score,comment:commentFor(scores[i],job)})),strengths:[avg(s=>s.example?1:0)>=.5?'Used concrete examples':'Completed a focused practice session',avg(s=>s.coverage)>=.25?'Connected answers to the job description':'Showed willingness to reflect'],weaknesses:[avg(s=>s.coverage)<.25?'Connect more answers to the role’s key skills':'Make your contribution more precise',avg(s=>s.structured?1:0)<.5?'Give answers a clearer beginning, action, and result':'Add measurable outcomes'],suggestions:['Use one specific example for each answer.','Describe your action and the result in a simple sequence.','Review the job description and practice its core skills.']}
}
