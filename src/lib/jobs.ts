import type { Family, Job } from '../types'
import { sampleJobs } from '../data/sampleJobs.ts'
const familyFrom=(title:string):Family=>/design|ux|ui/i.test(title)?'design':/data|analyst|scientist/i.test(title)?'data':/product|manager/i.test(title)?'product':/engineer|developer|software|frontend|backend/i.test(title)?'engineering':'general'
const plain=(html:string)=>{ const el=document.createElement('div');el.innerHTML=html;return el.textContent?.trim()||'' }
export async function fetchJobs():Promise<{jobs:Job[];fallback:boolean}> {
 try {
  const response=await fetch('https://remotive.com/api/remote-jobs',{signal:AbortSignal.timeout(9000)})
  if(!response.ok) throw Error('Feed unavailable')
  const data=await response.json()
  if(!Array.isArray(data.jobs)||!data.jobs.length) throw Error('Feed empty')
  return {fallback:false,jobs:data.jobs.slice(0,60).map((item:Record<string,unknown>)=>({id:`remotive-${item.id}`,title:String(item.title||'Remote role'),company:String(item.company_name||'Company'),location:String(item.candidate_required_location||'Remote'),type:String(item.job_type||'Remote'),salary:item.salary?String(item.salary):undefined,tags:Array.isArray(item.tags)?item.tags.map(String).slice(0,5):[],description:plain(String(item.description||'')),url:String(item.url||''),family:familyFrom(String(item.title||''))}))}
 } catch { return {jobs:sampleJobs,fallback:true} }
}
export function makeImportedJob(title:string,description:string,url?:string):Job {
 return {id:crypto.randomUUID(),title:title.trim()||'Imported role',company:'Imported job',location:'Remote / unspecified',type:'Imported',tags:[],description:description.trim(),url,family:familyFrom(title)}
}
export async function importFromUrl(url:string):Promise<string> {
 const parsed=new URL(url)
 if(!['https:','http:'].includes(parsed.protocol)) throw Error('Use an http or https job URL.')
 let response:Response
 try { response=await fetch(parsed.href,{signal:AbortSignal.timeout(9000)}) }
 catch { throw Error('This site blocks browser fetching or is unavailable. Paste the job description instead.') }
 if(!response.ok) throw Error('The posting could not be fetched.')
 const html=await response.text()
 const doc=new DOMParser().parseFromString(html,'text/html')
 doc.querySelectorAll('script,style,nav,footer,header').forEach(el=>el.remove())
 const description=(doc.body.textContent||'').replace(/\s+/g,' ').trim().slice(0,18000)
 if(!description) throw Error('No readable description was found. Paste the job description instead.')
 return description
}
