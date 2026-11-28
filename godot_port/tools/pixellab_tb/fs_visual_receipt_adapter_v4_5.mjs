// V45 native visual receipts: transport success is not art approval.
// A compact pilot may reject/hold but cannot promote a full motion set.
export function classifyVisualReceipt(receipt, expected, rawReview=null){
 const sha=x=>typeof x==="string"&&/^[0-9a-f]{64}$/.test(x);
 const errors=[];
 if(!receipt||receipt.dispatch!==true||receipt.http!==202||receipt.uploadHttp!==201||receipt.rootCompleted!==true||receipt.messageBound!==true||receipt.noOtherAssignments!==true||receipt.jobState!=="completed")errors.push("MODEL_EXECUTION_NOT_BOUND");
 if(receipt?.model!==expected.model||receipt?.messageId!==expected.messageId||receipt?.sendId!==expected.sendId)errors.push("WRONG_MODEL_OR_MESSAGE");
 if(!sha(receipt?.attachmentSha)||receipt?.attachmentSha!==expected.attachmentSha||receipt?.sourceArchiveSHA!==expected.sourceArchiveSHA||receipt?.referenceArchiveSHA!==expected.referenceArchiveSHA||receipt?.frameCount!==expected.frameCount)errors.push("UNBOUND_IMAGE_PACKET");
 if(receipt?.reviewMode!=="CONTACT_SEQUENCE_NATIVE_INSET_NOT_VIDEO")errors.push("UNVERIFIED_VISUAL_MODE");
 const raw=rawReview?.reviewText??receipt?.observed??null;
 if(rawReview&&(rawReview.dispatch!==false||rawReview.messageBound!==true||rawReview.inputMessageId!==expected.messageId||!sha(rawReview.replySHA)))errors.push("UNBOUND_GET_ONLY_RECOVERY");
 // Format-normalization does not invent judgments or evidence.
 let decisions=[];
 if(typeof raw==="string"&&raw.length<=2000){
   for(const line of raw.split(/\r?\n/)){
    const cleaned=line.trim().replace(/^[-*]\s+/,"").replace(/^\*\*|\*\*$/g,"");
    const m=cleaned.match(/^S([123])\s*\|\s*(KEEP|HOLD|REJECT)\s*\|\s*(.{8,230})$/i);
    if(m)decisions.push({stage:Number(m[1]),decision:m[2].toUpperCase(),reason:m[3]});
   }
 }
 if(decisions.length!==3||new Set(decisions.map(x=>x.stage)).size!==3)errors.push("DECISIONS_INCOMPLETE");
 return {status:errors.length?"HOLD_RECEIPT_INCOMPLETE":"VISUAL_PILOT_DECISIONS_RECORDED",errors,decisions,fullVisualApproval:false,ownerApproval:false,autoDispatch:false};
}
