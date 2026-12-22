'use client'
import { useState } from 'react'
import { ArrowDown, ArrowRight, Check, CircleDot, Clock3, Database, FileText, Inbox, MessageSquare, ShieldCheck, Sparkles, Workflow } from 'lucide-react'

const scenarios = [
 {label:'Lead handling',type:'New enquiry',incoming:'New customer enquiry',incomingDetail:'Name, company and message received',action:'Qualify & route',actionDetail:'AI reads the request against agreed criteria',destination:'CRM record prepared',destinationDetail:'Prepare owner, next action and follow-up',review:'Account owner reviews before sending',icon:Inbox},
 {label:'Documents',type:'Document received',incoming:'Supplier invoice received',incomingDetail:'Document added to the approved queue',action:'Extract & validate',actionDetail:'Extract key fields and check completeness',destination:'Approval queue updated',destinationDetail:'Prepare validated information for finance',review:'Finance approves before processing',icon:FileText},
 {label:'Customer support',type:'Support request',incoming:'Customer question received',incomingDetail:'Routine question arrives in the shared inbox',action:'Find & draft',actionDetail:'Search approved knowledge and draft reply',destination:'Reply ready for review',destinationDetail:'Escalate uncertain requests to the team',review:'Team reviews sensitive or uncertain replies',icon:MessageSquare},
] as const

export default function WorkflowDemo() {
  const [active,setActive]=useState(0)
  const [stage,setStage]=useState(0)
  const scenario=scenarios[active]
  const IncomingIcon=scenario.icon
  const steps=[{title:scenario.incoming,detail:scenario.incomingDetail,icon:IncomingIcon},{title:scenario.action,detail:scenario.actionDetail,icon:Sparkles},{title:scenario.destination,detail:scenario.destinationDetail,icon:Database}]
  const select=(index:number)=>{setActive(index);setStage(0)}
  return <div className="studio-demo" aria-label="Interactive illustrative workflow">
    <div className="studio-demo-chrome"><div className="studio-demo-title"><Workflow size={19}/><span>Booth<span className="studio-demo-dot">.</span> <strong>Workflow studio</strong></span></div><span className="studio-demo-badge"><CircleDot size={12}/> Interactive demo</span></div>
    <div className="studio-demo-tabs" aria-label="Choose workflow example">{scenarios.map((s,i)=><button type="button" key={s.label} aria-pressed={active===i} onClick={()=>select(i)}>{s.label}</button>)}</div>
    <div className="studio-demo-body">
      <div className="studio-demo-summary"><div><span>Workflow example</span><h3>{scenario.type}</h3></div><span className="studio-demo-progress"><Clock3 size={13}/>{stage===0?'Ready':stage===3?'Complete':`Step ${stage} of 3`}</span></div>
      <ol className="studio-demo-steps" aria-live="polite">{steps.map(({title,detail,icon:Icon},i)=><li key={title} className={stage>i?'is-complete':''}>
        <div className="studio-demo-node"><div className="studio-node-icon"><Icon size={19}/></div><div className="studio-node-text"><strong>{title}</strong><small>{detail}</small></div><span className="studio-node-state">{stage>i?<Check size={15}/>:<span/>}</span></div>
        {i<steps.length-1?<ArrowDown size={15} className="studio-demo-connector" aria-hidden="true"/>:null}
      </li>)}</ol>
      <div className="studio-demo-review"><ShieldCheck size={19}/><span>{scenario.review}</span></div>
      <div className="studio-demo-actions"><span aria-live="polite">{stage===3?'Simulation complete. No data sent.':'Simulated data · no live connection'}</span><button type="button" onClick={()=>setStage(s=>s===3?0:s+1)}>{stage===3?'Reset demo':stage===0?'Start demo':'Next step'}<ArrowRight size={15}/></button></div>
    </div>
  </div>
}
