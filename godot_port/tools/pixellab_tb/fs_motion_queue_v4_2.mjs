// Offline-only V4.2 candidate: no network, dispatch or paid generation.
export function planV42(rules,ledger){
 const acts=rules.actions, ids=new Set(), jobs=[], counts={missing:0,ownerAccepted:0,hold:0,review:0,candidate:0,derived:0,unassigned:0};
 const rows=new Map();
 for(const row of ledger.rows){
  if(!row.identity){counts.unassigned++;continue;}
  if(rows.has(row.identity))throw Error("DUPLICATE_IDENTITY");
  rows.set(row.identity,row);
  for(const action of acts){
   const status=row.motions?.[action];
   if(typeof status!=="string")throw Error("MISSING_STATUS");
   let category=status==="MISSING"?"missing":status==="OWNER_ACCEPTED"?"ownerAccepted":/HOLD/.test(status)?"hold":/DERIVED|DERIVATIVE/.test(status)?"derived":/REVIEW/.test(status)?"review":/CANDIDATE/.test(status)?"candidate":null;
   if(!category)throw Error("UNKNOWN_STATUS:"+status);
   counts[category]++;
   if(category!=="ownerAccepted")jobs.push({id:row.identity+"/"+action,identity:row.identity,action,status,category,route:category==="missing"?(action==="revive"?"WAIT_ACCEPTED_KO":action==="release"?"WAIT_ACCEPTED_CHARGE_AND_KEY":["attack","ko","charge"].includes(action)?"WAIT_PINNED_KEY":"FRESH_REVIEW"):category==="hold"?"REPAIR_REVIEW_NO_AUTO_RETRY":"EXISTING_ART_REVIEW_NO_REGEN"});
  }
 }
 for(const r of rules.roster){
  if(ids.has(r.id)||!rows.has(r.id))throw Error("ROSTER_IDENTITY_MISMATCH");
  ids.add(r.id);
  if(rows.get(r.id).sourceArchive!==r.archiveId)throw Error("ARCHIVE_ID_MISMATCH");
 }
 if(ids.size!==rows.size)throw Error("ROSTER_INCOMPLETE");
 const waves=[];
 for(const action of ["hurt","guard"])for(const family of [...new Set(rules.roster.map(r=>r.family))]){
  const rs=rules.roster.filter(r=>r.family===family).sort((a,b)=>a.stage-b.stage);
  const fresh=rs.filter(r=>jobs.some(j=>j.identity===r.id&&j.action===action&&j.route==="FRESH_REVIEW"));
  for(let i=0;i<fresh.length;i+=3)waves.push({family,action,ids:fresh.slice(i,i+3).map(r=>r.id),state:"OFFLINE_BOUNDED_REVIEW_ONLY"});
 }
 return {counts,jobs,waves,autoDispatch:false,covered:counts.ownerAccepted+counts.hold+counts.review+counts.candidate+counts.derived,total:ledger.rows.length*acts.length};
}
