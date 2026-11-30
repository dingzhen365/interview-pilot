import type { Family } from '../types'
import { mcqBank } from './writtenTest.ts'
import { solverBank } from '../data/solverBank.ts'
export type Solution={question:string;family:Family;answer:string;steps:string[];label:string;createdAt:string}
const words=(s:string)=>new Set((s.toLowerCase().match(/[a-z]{3,}/g)||[]).filter(w=>!['the','and','how','what','which','would','with','this','that','you','your','for'].includes(w)))
const overlap=(a:string,b:string)=>{const x=words(a),y=words(b);return [...x].filter(w=>y.has(w)).length/Math.max(1,Math.min(x.size,y.size))}
export function localSolve(question:string,family:Family):Solution{
 const examples=solverBank.filter(x=>x.family===family)
 const matched=examples.map(x=>({x,score:overlap(question,x.question+' '+x.keywords.join(' '))})).sort((a,b)=>b.score-a.score)[0]
 const mcq=mcqBank[family].map(x=>({x,score:overlap(question,x.prompt)})).sort((a,b)=>b.score-a.score)[0]
 if(mcq&&mcq.score>=.5&&(!matched||mcq.score>matched.score))return {question,family,answer:mcq.x.options[0],steps:[`Recognize the topic: ${mcq.x.prompt}`,mcq.x.explanation,'Check the answer against the options and the question wording.'],label:'Local multiple-choice match',createdAt:new Date().toISOString()}
 if(matched&&matched.score>=.4)return {question,family,answer:matched.x.answer,steps:matched.x.steps,label:'Local solved example',createdAt:new Date().toISOString()}
 return {question,family,answer:'General method — no exact match in the local bank.',steps:[`Restate the question: ${question}`,`Identify the key ${family} concepts and any constraints.`, 'Work through a concrete approach, showing assumptions and intermediate steps.','Verify the result against the question, edge cases, and available evidence.'],label:'General method — no exact match in the local bank',createdAt:new Date().toISOString()}
}
const key='interviewpilot.solutions'
let sessionSolutions:Solution[]=[]
export function getSolutions():Solution[]{try{return JSON.parse(localStorage.getItem(key)||'null')??sessionSolutions}catch{return sessionSolutions}}
export function saveSolution(s:Solution){sessionSolutions=[s,...getSolutions()].slice(0,20);try{localStorage.setItem(key,JSON.stringify(sessionSolutions))}catch{/* Keep this session's solutions. */}}
