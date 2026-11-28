// Offline only; never a dispatch permission.
export function compileBodyV41(r,action,rules){
 const profile=rules.profiles[r.profile],lock=rules.bodyLocks[r.profile],weight=rules.weights[r.weightClass];
 if(!profile||!lock||!weight||!rules.actions.includes(action)||![1,2,3].includes(r.stage)||!rules.fxPlan[r.element]||!Array.isArray(r.canvas)||!Array.isArray(r.bbox)||!Array.isArray(r.displaySize)||!r.displaySize.every(x=>Number.isFinite(x)&&x>0)||!(r.displayScale>0)||!(r.familyRelativeLongest>0&&r.familyRelativeLongest<=1)||!(/^[a-f0-9]{64}$/.test(r.sourceSha||""))||!(/^[a-f0-9]{64}$/.test(r.archiveSha||"")))throw Error("INVALID_PROFILE_SOURCE_OR_ACTION");
 const [w,h]=r.canvas,[x1,y1,x2,y2]=r.bbox;if(!(w>0&&h>0&&x1>=0&&y1>=0&&x2<=w&&y2<=h&&x2>x1&&y2>y1))throw Error("INVALID_BBOX");
 const margins=[x1,y1,w-x2,h-y2];let route="CYCLE",from="identity",to="identity",dependency=null,endpoint="Return to exact neutral.",playback="nonloop_return_neutral";
 if(["idle","walk","run","stun"].includes(action))playback="loop_candidate";
 if(action==="attack"){route="DISTINCT_KEY";to="impact_key";endpoint="End at supplied impact pose, no return.";playback="impact_then_reviewed_return"}
 if(action==="ko"){route="DISTINCT_KEY";to="ko_terminal_key";endpoint="End supported on ground in supplied limp or collapsed pose, remain down.";playback="nonloop_hold_last"}
 if(action==="revive"){route="DERIVED_IF_VALID";from="accepted_ko_terminal";dependency="ko";endpoint="Recover from exact accepted KO endpoint to exact neutral.";playback="nonloop_return_neutral"}
 if(action==="charge"){route="DISTINCT_KEY";to="charge_key";endpoint="End at loaded pose, hold; do not release.";playback="nonloop_hold_last"}
 if(action==="release"){route="DISTINCT_KEY";from="accepted_charge_terminal";to="release_key";dependency="charge";endpoint="Start at exact accepted charge endpoint, end at distinct release pose.";playback="release_then_reviewed_return"}
 let motion=profile.motions[action];if(!motion)throw Error("MISSING_MOTION");
 // Weight and evolutionary size are selected before prompt construction. The element stays in separate FX metadata.
 const sizeCue=r.familyRelativeLongest<=.5?"Small form; tight, nimble range.":r.familyRelativeLongest<=.8?"Medium form; controlled clear motion.":"Large mature form; readable follow-through without increasing native size.";
 const prompt=`Same exact sprite. ${lock} ${motion}. ${sizeCue} ${weight}. ${endpoint} Same facing, ${w}x${h} fixed canvas, full body inside${Math.min(...margins)<=1?", restrained movement at tight edges":""}. Preserve palette. Transparent background. Body only, no added objects or effects.`;
 const fx=(action==="skill"||action==="charge"||action==="release"||action==="attack")?rules.fxPlan[r.element]:null;
 const duration=action==="hurt"?420:action==="guard"?650:action==="ko"?750:action==="revive"?750:action==="charge"?750:action==="release"?500:action==="attack"?650:action==="stun"?850:action==="idle"?1125:action==="walk"?850:action==="run"?550:750;
 return {id:r.id+"/"+action,sourceSha:r.sourceSha,archiveSha:r.archiveSha,archiveId:r.archiveId,member:r.member,canvas:r.canvas,displaySize:r.displaySize,displayScale:r.displayScale,profile:r.profile,element:r.element,stage:r.stage,route,from,to,dependency,requiresGuide:route==="DISTINCT_KEY",prompt,fx,playback,durationMsProposal:duration,semanticQA:rules.semanticReject[action],margins,dispatch:"OFFLINE_PLAN_ONLY",status:"UNTESTED_V41"};
}
export function planMissingV41(rules,ledger){
 const rows=new Map(ledger.rows.filter(x=>x.identity).map(x=>[x.identity,x]));
 const priorities=["hurt","guard","ko","revive","run","skill","stun","taunt","charge","release","idle","walk","attack"];let jobs=[];
 for(const action of priorities)for(const r of rules.roster){
  const row=rows.get(r.id);if(!row)throw Error("UNREGISTERED_IDENTITY");if(row.motions[action]!=="MISSING")continue;
  const j=compileBodyV41(r,action,rules);
  const state=j.dependency&&(!row.motions[j.dependency]||row.motions[j.dependency]==="MISSING")?"WAIT_DEPENDENCY":j.route==="DISTINCT_KEY"?"WAIT_PINNED_KEY":j.route==="DERIVED_IF_VALID"?"WAIT_ACCEPTED_KO":"PLAN_READY_FOR_BOUNDED_REVIEW";
  jobs.push({...j,state});
 }
 const ready=jobs.filter(x=>x.state==="PLAN_READY_FOR_BOUNDED_REVIEW");
 const batches=[];for(let i=0;i<ready.length;i+=3)batches.push(ready.slice(i,i+3).map(x=>x.id));
 return {schema:41,jobs,batches,maxWave:3,autoDispatch:false,unassigned:ledger.rows.filter(x=>!x.identity).length};
}
