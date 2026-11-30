import type { Job } from '../types'
import { extractKeywords } from './rubric.ts'
const topic=(job:Job)=>extractKeywords(job.description).slice(0,3).join(', ')||job.title
export function keyPoints(job:Job,question:string):string[]{
 const q=question.toLowerCase(),context=`Connect your answer to ${topic(job)}.`
 if(/tell me|about you|motivat|background/.test(q))return ['Summarize your relevant background.','Explain why this role interests you.',context]
 if(/time|project|disagree|feedback|mistake|proud/.test(q))return ['Situation: give the context and task.','Action: name your own contribution.','Result: include evidence or a number.',context]
 if(/how would|design|test|validate|technical|api|sql/.test(q))return ['Outline your approach in steps.','Name a tradeoff or edge case.','Explain testing and how success is measured.',context]
 return ['Clarify the goal and constraints.','Name the people affected and your steps.','Describe the expected outcome.',context]
}
export function answerCoach(job:Job,question:string,draft:string){
 const wordCount=draft.trim()?draft.trim().split(/\s+/).length:0
 const hasExample=/\b(for example|for instance|one time|when I|I built|I led|I designed|I analyzed|\d+%?)\b/i.test(draft)
 const hasStructure=/\b(first|then|next|finally|because|result|outcome|therefore|so that)\b/i.test(draft)
 const keys=extractKeywords(job.description).slice(0,8)
 const keywordCoverage=keys.length?keys.filter(k=>draft.toLowerCase().includes(k)).length/keys.length:0
 const hints:string[]=[]
 if(wordCount<35)hints.push('Add enough detail to explain your action and result.')
 if(!hasExample)hints.push('Add a concrete example, ideally with a number or outcome.')
 if(!hasStructure)hints.push('Use a clear sequence: situation, action, result.')
 if(keywordCoverage<.2)hints.push(`Connect this to ${topic(job)}.`)
 if(/how would|design|test/.test(question.toLowerCase())&&!/\b(test|check|verify|measure)\b/i.test(draft))hints.push('Say how you would verify your approach.')
 return {wordCount,hasExample,hasStructure,keywordCoverage,hints:hints.slice(0,4)}
}
