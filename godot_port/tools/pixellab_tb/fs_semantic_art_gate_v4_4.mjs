// FS V4.4 offline evidence gate and repair prompt adapter. No network, paid dispatch or automated art approval. Human/model visual evidence required.
export function semanticRequirements(profile,action){
 const common=["head_readable","face_identity_stable","anatomy_stable","palette_fx_separate","full_body_inside","temporal_coherence","action_readable","native_scale_readable"];
 const specific={idle:["breathing_not_travel"],walk:["locomotion_cycle"],run:["locomotion_cycle","run_distinct_from_walk"],attack:["anticipation_impact_recovery"],hurt:["recoil_not_translation"],ko:["grounded_terminal","nonloop_hold"],revive:["starts_at_accepted_ko","ends_at_neutral"],guard:["protective_pose","sustained_brace"],skill:["distinct_cast_gesture"],stun:["unsteady_recovery_not_ko"],taunt:["challenge_not_travel"],charge:["distinct_loaded_terminal"],release:["starts_at_accepted_charge","distinct_release"]};
 if(!specific[action])throw Error("UNKNOWN_ACTION");
 if(profile==="winged_wyvern"&&["walk","run"].includes(action))common.push("bilateral_wingbeat","wings_attached","downstroke_visible","upstroke_recovery");
 if(profile==="chelonian")common.push("rigid_shell","eye_anchor_stable");
 if(["rolling_core","armored_quadruped"].includes(profile))common.push("eye_distinct_from_fissures","rigid_armor");
 return [...common,...specific[action]];
}

export function evaluateV44(spec,evidence){
 const reasons=[];const sha=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s);
 const needed=semanticRequirements(spec.profile,spec.action);
 if(!sha(spec.sourceSha)||!sha(spec.clipSha)||!sha(spec.reviewPacketSha))reasons.push("INVALID_ARTIFACT_PIN");
 if(!evidence||evidence.sourceSha!==spec.sourceSha||evidence.clipSha!==spec.clipSha||evidence.reviewPacketSha!==spec.reviewPacketSha||evidence.id!==spec.id)reasons.push("STALE_OR_UNBOUND_EVIDENCE");
 if(spec.identityState!=="ART_REVIEW_CANDIDATE"&&spec.identityState!=="OWNER_ACCEPTED")reasons.push("SOURCE_IDENTITY_HOLD");
 if(evidence?.technical!=="PASS")reasons.push("TECHNICAL_NOT_PASS");
 if(evidence?.ownerRejected===true)reasons.push("OWNER_REJECTED");
 const completeReview=r=>r&&r.mode==="VISUAL_NATIVE_AND_SEQUENCE"&&r.frameCount===spec.frameCount&&r.reviewerId&&r.receiptId&&r.clipSha===spec.clipSha&&r.sourceSha===spec.sourceSha&&r.reviewPacketSha===spec.reviewPacketSha;
 const primary=evidence?.primary,secondary=evidence?.secondary;
 if(!completeReview(primary))reasons.push("PRIMARY_VISUAL_MISSING");
 if(!completeReview(secondary)||secondary.reviewerId===primary?.reviewerId||secondary.receiptId===primary?.receiptId||secondary.independent!==true)reasons.push("INDEPENDENT_VISUAL_MISSING");
 for(const k of needed){
   for(const [label,rev] of [["PRIMARY",primary],["INDEPENDENT",secondary]]){
    if(rev?.checks?.[k]?.status!=="PASS"||typeof rev.checks[k].evidence!=="string"||!rev.checks[k].evidence.trim())reasons.push(label+"_"+k.toUpperCase());
   }
 }
 return {id:spec.id,status:reasons.length?"HOLD":"DUAL_VISUAL_CANDIDATE",reasons,ownerArt:evidence?.ownerAccepted===true&&reasons.length===0?"OWNER_ACCEPTED":"PENDING",autoDispatch:false};
}

export function repairPlanV44(row,action,base){
 const id=row.identity||row.id,profile=base.profile,prior=base.prompt||"";
 let sourceGate="SOURCE_VISUAL_GATE",route=base.route||"CYCLE",prompt=prior,keys=[];
 if(id.startsWith("SHJ_FIRE_001/")){sourceGate="HOLD_FACE_SOURCE_REPAIR";prompt="Use revised source only after face approval. Keep a clearly readable head, one visible eye for the fixed side view, eye distinct from bright mineral cracks, muzzle and skull silhouette clear. "+prior;}
 if(id.startsWith("SHJ_EARTH_001/")){prompt="Preserve the source eye, pupil contrast and position relative to the skull, not shell or canvas; no extra eyes, pupil drift, flicker or shape swaps. "+prior;}
 if(profile==="winged_wyvern"&&action==="run"){route="PINNED_WINGBEAT_CYCLE";keys=["exact_neutral_upstroke","reviewed_midstroke","reviewed_full_downstroke","exact_neutral_upstroke"];prompt="Fast travel flight. Both attached membrane wings execute a clearly visible full upstroke, midstroke, downstroke and recovery around fixed shoulders; faster than WALK, not a rigid hover, no wing disappearance or crushing. "+prior;}
 return {...base,id:id+"/"+action,sourceGate,route,keys,prompt,requiredChecks:semanticRequirements(profile,action),dispatch:"OFFLINE_REVIEW_ONLY"};
}
