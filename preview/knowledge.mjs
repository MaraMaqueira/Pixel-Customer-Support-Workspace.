export const procedures = Object.freeze([
{id:"connect",category:"Technical support",title:"Troubleshoot a connection",description:"Identify whether a connection issue affects one device or several.",keywords:"internet network wifi offline connectivity",steps:["Confirm the affected service and device.","Check whether other devices are affected.","Record the results and escalate if the issue persists."]},
{id:"password",category:"Account access",title:"Password reset guidance",description:"Help a fictional customer regain access safely.",keywords:"login sign in credentials account locked",steps:["Use the approved identity verification process.","Direct the customer to the official reset flow.","Never request or record their password."]},
{id:"invoice",category:"Billing",title:"Explain an invoice",description:"Review billing periods and explain a fictional charge.",keywords:"payment bill charge receipt",steps:["Confirm the billing period using authorized systems.","Explain each relevant charge in plain language.","Escalate unexplained discrepancies to billing."]},
{id:"onboarding",category:"Training",title:"First support conversation",description:"Practice a structured conversation with a fictional customer.",keywords:"onboarding learning training communication",steps:["Listen and summarize the issue.","Set clear expectations.","Document the resolution without unnecessary personal data."]},
{id:"email",category:"Technical support",title:"Investigate email delivery",description:"Collect basic details about delayed or missing messages.",keywords:"mail inbox message spam",steps:["Confirm whether sending or receiving is affected.","Check for a visible error or delivery notice.","Escalate with non-sensitive diagnostic details."]},
{id:"handoff",category:"Operations",title:"Escalate an unresolved case",description:"Create a useful handoff for another support team.",keywords:"ticket escalation transfer incident",steps:["Summarize the issue and work completed.","Include only authorized, relevant information.","Identify the next owner and expected follow-up."]}
]);
export const categories = ["All procedures", ...new Set(procedures.map(p=>p.category))];
const normalize = s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
export function searchProcedures(query="",category="All procedures"){
const terms=normalize(query).split(/\s+/).filter(Boolean);
return procedures.filter(p=>(category==="All procedures"||p.category===category)&&terms.every(t=>normalize([p.title,p.category,p.description,p.keywords,...p.steps].join(" ")).includes(t)));
}
