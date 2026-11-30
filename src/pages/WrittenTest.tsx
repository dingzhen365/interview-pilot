import { useEffect,useRef,useState } from 'react'
import WrittenTestView from '../components/WrittenTestView'
import { aiShortScore,aiTestQuestions } from '../lib/llm'
import { getSettings,saveReport } from '../lib/storage'
import { generateTest,scoreTest } from '../lib/writtenTest'
import type { Job,TestQuestion } from '../types'
export default function WrittenTest({job,navigate}:{job:Job|null;navigate:(path:string)=>void}){
 const [started,setStarted]=useState(false),[seconds,setSeconds]=useState(900),[questions,setQuestions]=useState<TestQuestion[]>(job?generateTest(job):[]),[answers,setAnswers]=useState<Record<string,string>>({}),[busy,setBusy]=useState(false),[notice,setNotice]=useState('')
 const submitted=useRef(false),settings=getSettings(),ai=!!settings.apiKey.trim()
 const submit=async()=>{if(!job||submitted.current)return;submitted.current=true;setBusy(true);let shortScores:Record<string,number>|undefined;let fallback='';if(ai){try{shortScores={};for(const q of questions.filter(q=>q.type==='short'))shortScores[q.id]=await aiShortScore(settings,q,answers[q.id]||'')}catch{shortScores=undefined;fallback='AI scoring unavailable. Short answers were scored with the Demo Mode rubric.'}}const report=scoreTest(job,questions,answers,shortScores);if(fallback)report.fallback=fallback;saveReport(report);navigate('/report/'+report.id)}
 const submitRef=useRef(submit);submitRef.current=submit
 useEffect(()=>{if(!started)return;const timer=window.setInterval(()=>setSeconds(s=>{if(s<=1){window.clearInterval(timer);void submitRef.current();return 0}return s-1}),1000);return()=>window.clearInterval(timer)},[started])
 if(!job)return <div className="shell page"><h1 className="section-title">Choose a job first</h1><button className="btn btn-primary mt-5" onClick={()=>navigate('/jobs')}>Browse jobs</button></div>
 const begin=async()=>{if(ai){setBusy(true);try{setQuestions(await aiTestQuestions(settings,job))}catch{setNotice('AI questions unavailable. Using the local test generator.')}setBusy(false)}setStarted(true)}
 return <div className="shell page max-w-[920px]"><div className="flex flex-wrap justify-between gap-4"><div><span className="eyebrow">Written test</span><h1 className="section-title mt-2">{job.title}</h1></div><span className="badge">{ai?'AI Mode':'Demo Mode — scripted interviewer, no API key needed'}</span></div>{notice&&<p className="rounded-xl bg-[#fff3db] p-4 text-sm mt-5">{notice}</p>}{!started?<div className="card p-8 mt-8"><h2 className="text-xl font-extrabold">A focused 15-minute test</h2><p className="muted mt-3 leading-7">Answer 8 multiple-choice questions and 2 short-answer questions based on this role. The timer starts when you begin. Your answers are scored automatically.</p><button className="btn btn-primary mt-7" disabled={busy} onClick={begin}>{busy?'Preparing questions...':'Start written test'}</button></div>:<div className="mt-8"><WrittenTestView questions={questions} answers={answers} setAnswer={(id,value)=>setAnswers(a=>({...a,[id]:value}))} seconds={seconds} onSubmit={submit} busy={busy}/></div>}</div>
}
