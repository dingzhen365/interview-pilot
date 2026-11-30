import { useEffect,useState } from 'react'
import { Menu,X } from 'lucide-react'
import Landing from './pages/Landing'
import Jobs from './pages/Jobs'
import Interview from './pages/Interview'
import WrittenTest from './pages/WrittenTest'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Solve from './pages/Solve'
import ReportView from './components/ReportView'
import { getReports,getSelectedJob,getSettings,setSelectedJob } from './lib/storage'
import type { Job } from './types'
function currentPath(){return window.location.hash.replace(/^#/,'')||'/'}
export default function App(){
 const [path,setPath]=useState(currentPath),[job,setJob]=useState<Job|null>(getSelectedJob),[menu,setMenu]=useState(false)
 const navigate=(next:string)=>{window.location.hash=next;setPath(next);setMenu(false);window.scrollTo(0,0)}
 useEffect(()=>{const onHash=()=>{setPath(currentPath());setMenu(false)};window.addEventListener('hashchange',onHash);return()=>window.removeEventListener('hashchange',onHash)},[])
 const onStart=(nextJob:Job,kind:'interview'|'test')=>{setSelectedJob(nextJob);setJob(nextJob);navigate(kind==='interview'?'/interview':'/test')}
 const links=[['Jobs','/jobs'],['Question Solver','/solve'],['My Reports','/reports'],['Settings','/settings']]
 const report=path.startsWith('/report/')?getReports().find(r=>r.id===path.split('/')[2]):undefined
 return <div className="min-h-screen flex flex-col"><header className="bg-cream border-b border-[#e4ebe4] sticky top-0 z-20"><div className="shell h-[76px] flex items-center justify-between gap-4"><button className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight" onClick={()=>navigate('/')}><span className="h-9 w-9 rounded-xl bg-green text-white flex items-center justify-center text-lg"><span className="text-lg">IP</span></span>InterviewPilot</button><nav className="hidden md:flex items-center gap-7">{links.map(([label,url])=><button key={url} className={`text-sm font-bold ${path===url?'text-green':'text-[#506155] hover:text-green'}`} onClick={()=>navigate(url)}>{label}</button>)}</nav><div className="hidden md:flex items-center gap-3"><span className="badge">{getSettings().apiKey?'AI Mode':'Demo Mode'}</span><button className="btn btn-primary" onClick={()=>navigate('/jobs')}>Start practicing</button></div><button className="md:hidden" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>{menu&&<nav className="md:hidden shell pb-5 flex flex-col gap-3">{links.map(([label,url])=><button key={url} className="text-left font-bold py-2" onClick={()=>navigate(url)}>{label}</button>)}<span className="badge w-fit">{getSettings().apiKey?'AI Mode':'Demo Mode'}</span></nav>}</header><main className="flex-1">{path==='/'?<Landing navigate={navigate}/>:path==='/jobs'?<Jobs onStart={onStart}/>:path==='/interview'?<Interview key={job?.id||'empty'} job={job} navigate={navigate}/>:path==='/test'?<WrittenTest key={job?.id||'empty'} job={job} navigate={navigate}/>:path==='/solve'?<Solve/>:path==='/reports'?<Reports reports={getReports()} navigate={navigate}/>:path==='/settings'?<Settings/>:path.startsWith('/report/')?<div className="shell page max-w-[980px]">{report?<ReportView report={report} navigate={navigate} selectedJobTitle={job?.title}/>:<div className="card p-8"><h1 className="section-title">Report not found</h1><button className="btn btn-primary mt-5" onClick={()=>navigate('/reports')}>My Reports</button></div>}</div>:<div className="shell page"><h1 className="section-title">Page not found</h1><button className="btn btn-primary mt-5" onClick={()=>navigate('/')}>Go home</button></div>}</main><footer className="border-t border-[#e4ebe4] py-8"><div className="shell flex flex-wrap justify-between gap-3 text-xs muted"><span>© {new Date().getFullYear()} InterviewPilot. Practice with purpose.</span><span>Built for focused, accessible interview practice.</span></div></footer></div>
}
