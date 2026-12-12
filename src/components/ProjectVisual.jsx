import { ArrowUpRight, BriefcaseBusiness, ChartNoAxesCombined, Sparkles } from 'lucide-react';

function DashboardVisual() {
  return <div className="mock-window dashboard-mock"><div className="mock-top"><span className="mock-dots"><i/><i/><i/></span><span>hisaabi.app / overview</span><span className="mock-avatar">HS</span></div><div className="mock-body"><aside className="mock-sidebar"><b>h.</b><i/><i/><i/><i/></aside><div className="mock-content"><div className="mock-welcome"><div><small>OVERVIEW</small><b>Your shop, in control.</b></div><span>+ New sale</span></div><div className="mock-stats"><div><small>Total sales</small><b>Rs. 84,250</b><em>↗ 12.8%</em></div><div><small>Products</small><b>248</b><em>In stock</em></div><div><small>Orders</small><b>36</b><em>This month</em></div></div><div className="mock-chart"><div className="chart-label"><b>Sales overview</b><small>Last 7 days</small></div><div className="chart-bars">{[35,56,44,75,51,88,66,96,62,78,49,85].map((h,i)=><i key={i} style={{height:`${h}%`}} />)}</div></div></div></div></div>;
}
function CareerVisual() {
  return <div className="mock-window career-mock"><div className="career-nav"><b><span>career</span>spring.</b><span>Find a role&nbsp;&nbsp;&nbsp; Companies&nbsp;&nbsp;&nbsp; Sign in</span></div><div className="career-inner"><small>YOUR NEXT CHAPTER STARTS HERE</small><b>Find work that<br/><em>moves you forward.</em></b><div className="career-search"><span>⌕ &nbsp; Job title or keyword</span><span>⌖ &nbsp; Location</span><strong>Search jobs ↗</strong></div><div className="career-tags"><i>Product Designer</i><i>Frontend Developer</i><i>Remote</i></div></div></div>;
}
function AiVisual() {
  return <div className="mock-window ai-mock"><div className="ai-head"><span className="ai-symbol"><Sparkles size={16}/></span><b>prepmint<span>.ai</span></b><small>YOUR AI STUDY SPACE</small></div><div className="ai-card"><small>LET'S GET PREPARED</small><b>What are you<br/>working towards?</b><p>Turn your goals into a plan you can follow.</p><div className="ai-prompt">Help me prepare for my next interview <ArrowUpRight size={15}/></div></div><div className="ai-orbit orbit-one"/><div className="ai-orbit orbit-two"/></div>;
}
export default function ProjectVisual({ type }) {
  return <div className={`project-visual visual-${type}`}>{type==='dashboard'?<DashboardVisual/>:type==='careers'?<CareerVisual/>:<AiVisual/>}</div>;
}
