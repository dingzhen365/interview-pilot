import type { InterviewReport, Job, Round, Settings, TestQuestion } from '../types'
type Message={role:'system'|'user'|'assistant';content:string}
export async function chat(settings:Settings,messages:Message[],maxTokens=800,temperature=.5):Promise<string>{
 if(!settings.apiKey.trim()) throw Error('Add an API key in Settings.')
 const base=settings.baseURL.trim().replace(/\/+$/,'')
 const url=new URL(base+'/chat/completions')
 if(!['https:','http:'].includes(url.protocol)) throw Error('Use an http or https API URL.')
 const response=await fetch(url.href,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${settings.apiKey.trim()}`},body:JSON.stringify({model:settings.model,messages,max_tokens:maxTokens,temperature})})
 if(!response.ok) throw Error(`AI request failed (HTTP ${response.status}).`)
 const data=await response.json()
 const content=data?.choices?.[0]?.message?.content
 if(typeof content!=='string'||!content.trim()) throw Error('AI returned no text.')
 return content.trim()
}
export async function aiQuestion(settings:Settings,job:Job,rounds:Round[]):Promise<string>{
 const history:Message[]=rounds.flatMap(r=>[{role:'assistant' as const,content:r.question},{role:'user' as const,content:r.answer}]).slice(-12)
 const result=await chat(settings,[{role:'system',content:`You are a professional interviewer for ${job.title}. Job description: ${job.description.slice(0,5000)}. Ask exactly one clear interview question at a time. Follow up on the candidate's most recent answer when useful. Do not repeat any earlier question. Output only the question.`},...history,{role:'user',content:'Ask the next interview question.'}],800)
 return result.replace(/^["\s]+|["\s]+$/g,'')
}
export async function aiInterviewReport(settings:Settings,job:Job,rounds:Round[]):Promise<InterviewReport>{
 const raw=await chat(settings,[{role:'system',content:'Return strict JSON only, without markdown. Evaluate this mock interview fairly. Schema: {overallScore: number 0-100, dimensions: [{name: string, score: number 1-10}] exactly 5: Professional ability, Clarity, Logic, Job fit, Examples and evidence; roundAnalysis: [{question,answer,referenceAnswer,score,comment}] exactly one per round; strengths: string[]; weaknesses: string[]; suggestions: string[]}. Every roundAnalysis score is 1-10.'},{role:'user',content:JSON.stringify({jobTitle:job.title,jobDescription:job.description,rounds})}],3000,.3)
 const value=JSON.parse(raw) as InterviewReport
 if(typeof value.overallScore!=='number'||value.overallScore<0||value.overallScore>100||!Array.isArray(value.dimensions)||value.dimensions.length!==5||value.dimensions.some(d=>typeof d.name!=='string'||typeof d.score!=='number'||d.score<1||d.score>10)||!Array.isArray(value.roundAnalysis)||value.roundAnalysis.length!==rounds.length||value.roundAnalysis.some(r=>typeof r.question!=='string'||typeof r.answer!=='string'||typeof r.referenceAnswer!=='string'||typeof r.score!=='number'||typeof r.comment!=='string')||!Array.isArray(value.strengths)||!Array.isArray(value.weaknesses)||!Array.isArray(value.suggestions)) throw Error('AI report had an invalid format.')
 return {...value,id:crypto.randomUUID(),kind:'interview',jobTitle:job.title,createdAt:new Date().toISOString(),mode:'AI Mode'}
}
export async function aiTestQuestions(settings:Settings,job:Job):Promise<TestQuestion[]> {
 const raw=await chat(settings,[{role:'system',content:'Return strict JSON only: an array of exactly 10 job-specific questions. First 8 are multiple choice with {id,type:"mcq",prompt,options:[four strings],correctAnswer:one exact option,explanation,keywords:[strings]}. Last 2 have type:"short", prompt, correctAnswer as an example answer, explanation, keywords. No markdown.'},{role:'user',content:`Role: ${job.title}. Description: ${job.description.slice(0,5000)}`}],3000,.3)
 const value=JSON.parse(raw) as TestQuestion[]
 if(!Array.isArray(value)||value.length!==10||value.slice(0,8).some(q=>q.type!=='mcq'||q.options?.length!==4||!q.options.includes(q.correctAnswer))||value.slice(8).some(q=>q.type!=='short')||value.some(q=>typeof q.prompt!=='string'||typeof q.correctAnswer!=='string'||typeof q.explanation!=='string'||!Array.isArray(q.keywords))) throw Error('AI questions had an invalid format.')
 return value.map((q,i)=>({...q,id:String(i+1)}))
}
export async function aiShortScore(settings:Settings,question:TestQuestion,answer:string):Promise<number>{
 const raw=await chat(settings,[{role:'system',content:'Grade the answer from 0 to 10. Return strict JSON only: {"score": number}. Judge accuracy and useful detail.'},{role:'user',content:JSON.stringify({question:question.prompt,reference:question.correctAnswer,answer})}],300,.3)
 const value=JSON.parse(raw)
 if(typeof value.score!=='number'||value.score<0||value.score>10) throw Error('AI score had an invalid format.')
 return value.score
}
