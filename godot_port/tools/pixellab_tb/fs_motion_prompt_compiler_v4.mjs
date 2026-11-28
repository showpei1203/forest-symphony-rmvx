// FS Motion Prompt Compiler V4. Offline only. No network or dispatch authority.
export function compileMotion(r,action,rules){
 if(!r||!rules.actions.includes(action)||!rules.profiles[r.profile]||!rules.elements[r.element]||![1,2,3].includes(r.stage)||!Array.isArray(r.canvas)||r.canvas.length!==2||r.canvas.some(x=>!Number.isInteger(x)||x<1)||!Array.isArray(r.bbox)||r.bbox.length!==4||!(/^[0-9a-f]{64}$/.test(r.sourceSha||""))||!(/^[0-9a-f]{64}$/.test(r.archiveSha||"")))throw new Error("INVALID_SOURCE_PROFILE_ACTION");
 const [w,h]=r.canvas,[x1,y1,x2,y2]=r.bbox;
 if(x1<0||y1<0||x2>w||y2>h||x2<=x1||y2<=y1)throw new Error("INVALID_BBOX");
 const p=rules.profiles[r.profile],margin=Math.min(x1,y1,w-x2,h-y2);
 let method="same_neutral_cycle",from="identity",to="identity",depends=[],semantic="return to exact neutral; stable native canvas";
 if(action==="attack"){method="distinct_endpoint";to="impact_key";semantic="end at supplied physical impact pose, no return; return track is a separately reviewed playback";}
 if(action==="ko"){method="distinct_endpoint";to="ko_terminal_key";semantic="end at accepted collapsed or slack pose, remain down, never recover or fade";}
 if(action==="revive"){method="derive_reverse_if_valid";from="accepted_ko_terminal";to="identity";depends=["ko"];semantic="reverse exact accepted KO frame order only if biomechanically credible, otherwise separate source-locked recovery generation";}
 if(action==="charge"){method="distinct_endpoint";to="charge_key";semantic="end in clearly sustained loaded posture, no release yet";}
 if(action==="release"){method="distinct_endpoint";from="accepted_charge_terminal";to="release_key";depends=["charge"];semantic="begin at exactly accepted charge endpoint; perform distinct release gesture to supplied release pose, then separately reviewed return track";}
 if(action==="guard")semantic="brace, clearly sustain protective posture mid-clip, then relax to exact neutral; select hold frames separately";
 if(action==="hurt")semantic="one visible recoil and recovery, never attack or simply idle";
 if(action==="stun")semantic="readable unstable posture without damage flashes, then recover neutral";
 const actionText=p.motions[action]; if(!actionText)throw new Error("NO_SPECIFIC_MOTION");
 const prompt=`Exact source ${r.appearance}: ${p.body}. ${p.locks} ${r.facing}. ${rules.stageRules[r.stage]} ${rules.elements[r.element]} ${actionText}. ${semantic}. Native ${w}x${h} canvas, fixed camera and scale, keep entire body within canvas with safe margin${margin<=1?"; source margin is tight, reduce amplitude locally rather than crop":""}. Transparent RGBA, no ground, shadows, added objects, text or external effects.`;
 return {id:r.id+"/"+action,sourceSha:r.sourceSha,archiveId:r.archiveId,archiveSha:r.archiveSha,member:r.member,profile:r.profile,element:r.element,stage:r.stage,canvas:r.canvas,bbox:r.bbox,sourceMargin:margin,method,from,to,depends,prompt,dispatch:"NOT_AUTHORIZED_BY_COMPILER",requiresGuide:method==="distinct_endpoint",visualStatus:"UNTESTED_RULE_CANDIDATE"};
}
export function compileRoster(rules){return rules.roster.flatMap(r=>rules.actions.map(a=>compileMotion(r,a,rules)));}
