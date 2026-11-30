import { questionBank } from '../data/questionBank.ts'
import type { Job, Round } from '../types.ts'
const keyword = /\b(team|led|built|data|user|testing|design|customer|metric)\b/i
export function firstQuestion(job:Job):string { return questionBank[job.family][0] }
export function nextQuestion(job:Job, rounds:Round[], asked:string[], target:number):string|null {
 if (rounds.length >= target) return null
 const last=rounds.at(-1)
 if (last && rounds.length < target-1) {
  const words=last.answer.trim().split(/\s+/).filter(Boolean)
  const match=last.answer.match(keyword)?.[0].toLowerCase()
  const candidates=[
   ...(words.length<20?['Could you give a concrete example with your specific action and outcome?']:[]),
   ...(match?[`You mentioned ${match}. What was your specific contribution?`]:[]),
   ...(!/\b(for example|when I|in one project|one time)\b/i.test(last.answer)?['Can you ground that in one real situation you experienced?']:[]),
   ...(/\d/.test(last.answer)?['How did you measure that number, and what was the baseline?']:[]),
   ...(/\b(great|better|successful|improved)\b/i.test(last.answer)?['What evidence showed that claim was true?']:[]),
   ...(words.length>=60?['What tradeoff did you consider, and what would you change next time?']:[])
  ]
  const follow=candidates.find(q=>!asked.includes(q))
  if(follow)return follow
 }
 const bank=questionBank[job.family]
 return bank.find(q=>!asked.includes(q)) || `What is another specific example that shows your fit for ${job.title}, and what did you learn from it? (Round ${rounds.length+1})`
}
