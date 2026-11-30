import type { Job, Report, Settings } from '../types'
const memory = new Map<string,string>()
const get = <T,>(key:string,fallback:T):T => { try { return JSON.parse(localStorage.getItem(key)??memory.get(key)??'null')??fallback } catch { try { return JSON.parse(memory.get(key)??'null')??fallback } catch { return fallback } } }
const put = (key:string,value:unknown):void => { const serialized=JSON.stringify(value); memory.set(key,serialized); try { localStorage.setItem(key,serialized) } catch { /* Keep data for this session. */ } }
export const getSettings = ():Settings => get('interviewpilot.settings',{baseURL:'https://api.openai.com/v1',apiKey:'',model:'gpt-4o-mini'})
export const saveSettings = (value:Settings) => put('interviewpilot.settings',value)
export const getReports = ():Report[] => get('interviewpilot.reports',[])
export const saveReport = (report:Report) => put('interviewpilot.reports',[report,...getReports()].slice(0,100))
export const getImportedJobs = ():Job[] => get('interviewpilot.jobs',[])
export const saveImportedJob = (job:Job) => put('interviewpilot.jobs',[job,...getImportedJobs()])
export const setSelectedJob = (job:Job) => put('interviewpilot.selectedJob',job)
export const getSelectedJob = ():Job|null => get('interviewpilot.selectedJob',null)

export const deleteReport = (id:string) => put('interviewpilot.reports',getReports().filter(r=>r.id!==id))
