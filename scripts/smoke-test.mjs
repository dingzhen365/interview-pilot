import assert from 'node:assert/strict'
import { sampleJobs } from '../src/data/sampleJobs.ts'
import { solverBank } from '../src/data/solverBank.ts'
import { firstQuestion, nextQuestion } from '../src/lib/demoInterviewer.ts'
import { scoreInterview } from '../src/lib/rubric.ts'
import { generateTest, scoreTest } from '../src/lib/writtenTest.ts'
import { keyPoints, answerCoach } from '../src/lib/copilot.ts'
import { localSolve } from '../src/lib/solver.ts'
import { makeImportedJob } from '../src/lib/jobs.ts'
import { getSettings, saveSettings, getReports, saveReport, getImportedJobs, saveImportedJob, getSelectedJob, setSelectedJob } from '../src/lib/storage.ts'

let failures=0
function check(group,run){
 try { run(); console.log(`PASS ${group}`) }
 catch(error){ failures++; console.error(`FAIL ${group}: ${error.stack||error}`) }
}
const job=sampleJobs[0]
const longAnswer='I led a cross functional team to build a reliable service for customers. First we interviewed users and reviewed data to understand the main issue. Then I designed the implementation with engineering and product partners, tested each API boundary, and documented the decisions. We measured the baseline response time, shipped the change in stages, and found that median latency improved by 25 percent. I shared the metric with the team and planned follow up work based on customer feedback.'

check('Mock interview',()=>{
 for(const family of ['engineering','data','product','design','general']){
  const role={...job,family}
  assert.ok(firstQuestion(role)?.trim(),`missing first question for ${family}`)
 }
 const asked=[firstQuestion(job)],rounds=[]
 for(let i=0;i<5;i++){
  rounds.push({question:asked.at(-1),answer:`Example ${i}: I built a service with my team and measured ${i+10}% improvement.`})
  const next=nextQuestion(job,rounds,asked,7)
  assert.ok(next?.trim())
  assert.ok(!asked.includes(next),'question repeated')
  asked.push(next)
 }
 assert.equal(new Set(asked).size,6)
 const initial=firstQuestion(job)
 const short=nextQuestion(job,[{question:initial,answer:'ok'}],[initial],6)
 const detailed=nextQuestion(job,[{question:initial,answer:longAnswer}],[initial],6)
 assert.notEqual(short,detailed)
})

check('Rubric',()=>{
 const rounds=[
  {question:'Tell me about a project you built.',answer:longAnswer},
  {question:'How would you test an API for accessibility and quality?',answer:'First I would test the API, check errors, and measure whether users can finish the task.'},
  {question:'Which metric would you investigate after a drop?',answer:'I would check the baseline metric, investigate the data, and explain the result to my team.'}
 ]
 const report=scoreInterview(job,rounds)
 assert.ok(report.overallScore>=0&&report.overallScore<=100)
 assert.equal(report.dimensions.length,5)
 report.dimensions.forEach(d=>assert.ok(d.score>=1&&d.score<=10))
 assert.equal(report.roundAnalysis.length,3)
 report.roundAnalysis.forEach(r=>assert.ok(r.referenceAnswer?.trim()))
 assert.equal(new Set(report.roundAnalysis.map(r=>r.referenceAnswer)).size,3)
 for(const field of ['strengths','weaknesses','suggestions'])assert.ok(report[field]?.some(x=>x.trim()))
})

check('Written test',()=>{
 const questions=generateTest(job),mcqs=questions.filter(q=>q.type==='mcq'),short=questions.filter(q=>q.type==='short')
 assert.equal(questions.length,10)
 assert.equal(mcqs.length,8)
 assert.equal(short.length,2)
 assert.equal(new Set(mcqs.map(q=>q.prompt)).size,8)
 mcqs.forEach(q=>assert.equal(q.options.length,4))
 const correct=Object.fromEntries(questions.map(q=>[q.id,q.correctAnswer]))
 assert.equal(scoreTest(job,questions,correct).overallScore,100)
 const wrong={...correct}
 mcqs.forEach(q=>{wrong[q.id]=q.options.find(x=>x!==q.correctAnswer)})
 assert.ok(scoreTest(job,questions,wrong).overallScore<50)
})

check('Copilot',()=>{
 const points=keyPoints(job,firstQuestion(job))
 assert.ok(points.length>=3&&points.length<=5&&points.every(x=>x.trim()))
 const draft='I did some work yesterday there'
 const coach=answerCoach(job,firstQuestion(job),draft)
 assert.equal(coach.wordCount,draft.split(/\s+/).length)
 assert.ok(coach.hints.length>=1)
})

check('Solver',()=>{
 const banked=solverBank[0]
 const match=localSolve(banked.question,banked.family)
 assert.ok(match.answer.trim()&&match.steps.length&& !match.label.includes('General method'))
 const unknown=localSolve('Explain the orbital mechanics of a purple teapot near Jupiter', 'engineering')
 assert.match(unknown.label,/general method/i)
 assert.ok(unknown.answer.trim()&&unknown.steps.length)
})

check('Jobs',()=>{
 assert.ok(sampleJobs.length>=6)
 assert.ok(new Set(sampleJobs.map(x=>x.family)).size>=4)
 const imported=makeImportedJob('  New role  ','  Description text  ')
 assert.equal(imported.title,'New role')
 assert.equal(imported.description,'Description text')
})

check('Blocked browser storage',()=>{
 Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){throw Error('Storage blocked')}})
 const settings=getSettings()
 saveSettings({...settings,model:'offline-test'})
 assert.equal(getSettings().model,'offline-test')
 saveImportedJob(job)
 assert.equal(getImportedJobs()[0].id,job.id)
 setSelectedJob(job)
 assert.equal(getSelectedJob().id,job.id)
 const report=scoreInterview(job,[{question:firstQuestion(job),answer:longAnswer}])
 saveReport(report)
 assert.equal(getReports()[0].id,report.id)
 delete globalThis.localStorage
})

if(failures){console.error(`${failures} smoke group(s) failed`);process.exitCode=1}
else console.log('All 7 smoke groups passed.')
