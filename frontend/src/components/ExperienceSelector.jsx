const levels=[['fresher','🌱 Fresher','0–1 years'],['intermediate','⚡ Intermediate','2–4 years'],['senior','🏗️ Senior / Architect','5+ years']];
export default function ExperienceSelector({level,onChange}){return <div className="levels">{levels.map(([id,label,sub])=><button key={id} className={level===id?'chosen':''} onClick={()=>onChange(id)}><b>{label}</b><small>{sub}</small></button>)}</div>}
