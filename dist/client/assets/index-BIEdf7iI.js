var e0=Object.defineProperty;var t0=(s,e,t)=>e in s?e0(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var N=(s,e,t)=>t0(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const n0={Club:60,Domestic:70,International:80,"Elite Panel":88},fl=[{id:"club-1",tier:"Club",title:"Village Green Cup",venue:"Oakfield Oval",conditions:"day",pitch:"flat",format:"limited",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-2",tier:"Club",title:"County Shield",venue:"Meadowbrook Park",conditions:"overcast",pitch:"green",format:"test",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-3",tier:"Club",title:"Harbour Twilight",venue:"Portside Ground",conditions:"night",pitch:"bouncy",format:"limited",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-4",tier:"Club",title:"Dustbowl Derby",venue:"Redstone Club",conditions:"day",pitch:"dusty",format:"test",overs:1,difficulty:"realistic",requiredAccuracy:60},{id:"dom-1",tier:"Domestic",title:"Metro T20 Trophy",venue:"Apex Arena",conditions:"night",pitch:"flat",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-2",tier:"Domestic",title:"Highland Four-Day",venue:"Lochside Oval",conditions:"overcast",pitch:"green",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-3",tier:"Domestic",title:"Southern Blast",venue:"Velox Stadium",conditions:"day",pitch:"bouncy",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-4",tier:"Domestic",title:"Plateau Championship",venue:"Deccan Bowl",conditions:"day",pitch:"dusty",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"int-1",tier:"International",title:"Emerald Isle Test",venue:"Gale Park",conditions:"overcast",pitch:"green",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-2",tier:"International",title:"Monsoon Cup ODI",venue:"Lotus Dome",conditions:"night",pitch:"dusty",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-3",tier:"International",title:"Outback Series",venue:"Sunburst Oval",conditions:"day",pitch:"bouncy",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-4",tier:"International",title:"Capital Clash",venue:"Crown Pavilion",conditions:"night",pitch:"flat",format:"limited",overs:5,difficulty:"realistic",requiredAccuracy:80},{id:"elite-1",tier:"Elite Panel",title:"World Test Final",venue:"Sovereign Ground",conditions:"overcast",pitch:"green",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-2",tier:"Elite Panel",title:"Champions Night Final",venue:"Aurora Stadium",conditions:"night",pitch:"flat",format:"limited",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-3",tier:"Elite Panel",title:"Desert Decider",venue:"Mirage Arena",conditions:"day",pitch:"dusty",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-4",tier:"Elite Panel",title:"Grand Slam Trophy",venue:"Solaris Oval",conditions:"day",pitch:"bouncy",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88}];function i0(){return{tierIndex:0,assignmentIndex:0,umpireRating:1e3,completedAssignments:[],unlockedVenues:["Oakfield Oval"],activeMatch:null}}const Gt=20.12,mr=1.22,Ta=1.32,Is=.89,uh=.22,ec=1,Mn=.711,s0=.2286,rt=s0/2,Xs=.019,ea=.072,ct=ea/2,r0=.16,o0=1.225,a0=.47,l0=Math.PI*ct*ct,c0=240,At=1/c0,Ns=3,Us=1.5,h0=1.6,u0=.6,tc=1,pl=1.65,Ho=Gt+1.1;function Bs(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ze(s,e,t){return e+s()*(t-e)}function nc(s,e,t){return Math.floor(s()*(t-e+1))+e}function Jt(s,e=.5){return s()<e}function yp(s,e){return e[Math.floor(s()*e.length)]}function Nn(s,...e){let t=s>>>0;for(const n of e)t^=n>>>0,t=Math.imul(t,2246822507)>>>0,t^=t>>>13,t=Math.imul(t,3266489909)>>>0,t^=t>>>16;return t>>>0}function Hl(){return{battingReviews:1,fieldingReviews:1}}function d0(s,e=ea){return s.truth==="UMPIRES_CALL"?!1:s.batFirst||s.batAfterPad?s.batFirst&&s.minMargin>=e:s.minMargin>=e}function f0(s){const{seed:e,decision:t,verdict:n,drsState:i}=s,r={...i};if(t===null||t==="WIDE"||t==="FAIR"||n.missesBody||n.truth==="WIDE"||n.truth==="FAIR")return{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r};if(d0(n,s.maxMargin??ea))return{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r};const o=Bs(Nn(e,202)),a=t==="OUT"?"batting":"fielding";return Math.min(i.battingReviews,i.fieldingReviews)<=0||o()>=.4?{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r}:n.truth==="UMPIRES_CALL"?{reviewed:!0,reviewingTeam:a,banner:"Umpire's call",overturned:!1,nextDrsState:r}:n.truth!==t?{reviewed:!0,reviewingTeam:a,banner:"Decision overturned",overturned:!0,nextDrsState:r}:(r.battingReviews=0,r.fieldingReviews=0,{reviewed:!0,reviewingTeam:a,banner:"Decision stands",overturned:!1,nextDrsState:r})}function bu(s){const e=s.arm==="right"?"Right-arm":"Left-arm";switch(s.style){case"fast":return`${e} fast`;case"fast_medium":return`${e} fast-medium`;case"medium_fast":return`${e} medium-fast`;case"off_spin":return s.arm==="right"?"Right-arm off-spin":"Left-arm orthodox spin";case"leg_spin":return s.arm==="right"?"Right-arm leg-spin":"Left-arm wrist spin (chinaman)"}}const Dt=s=>({special:!0,speedMult:1,turnMult:1,driftMult:1,swingMult:1,seamMult:1,bounceDelta:0,paceRetentionDelta:0,...s}),fo={offBreak:Dt({key:"off_break",name:"Off-break",special:!1}),leftArmBreak:Dt({key:"stock_turn",name:"Stock (turns away)",special:!1}),legBreak:Dt({key:"leg_break",name:"Leg-break",special:!1}),chinaman:Dt({key:"chinaman",name:"Chinaman",special:!1}),seam:Dt({key:"stock",name:"Stock ball",special:!1})},ic={off_spin_right:[Dt({key:"doosra",name:"Doosra",turnMult:-.85,driftMult:-.6}),Dt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.3,bounceDelta:.07,speedMult:.97}),Dt({key:"arm_ball",name:"Arm ball",turnMult:.05,driftMult:-1.4,speedMult:1.08,bounceDelta:-.04,paceRetentionDelta:.04}),Dt({key:"carrom_ball",name:"Carrom ball",turnMult:-.7,driftMult:.2,speedMult:1.04})],off_spin_left:[Dt({key:"arm_ball",name:"Arm ball",turnMult:.05,driftMult:-1.4,speedMult:1.08,bounceDelta:-.04,paceRetentionDelta:.04}),Dt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.3,bounceDelta:.07,speedMult:.97}),Dt({key:"quicker_one",name:"Quicker one",turnMult:.4,speedMult:1.12,bounceDelta:-.03,paceRetentionDelta:.04})],leg_spin_right:[Dt({key:"googly",name:"Googly",turnMult:-.9,driftMult:-.5}),Dt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.2,bounceDelta:.08,speedMult:.97}),Dt({key:"flipper",name:"Flipper",turnMult:.1,driftMult:0,speedMult:1.1,bounceDelta:-.1,paceRetentionDelta:.06}),Dt({key:"slider",name:"Slider",turnMult:.15,driftMult:.4,speedMult:1.06,bounceDelta:-.05,paceRetentionDelta:.04})],leg_spin_left:[Dt({key:"wrong_un",name:"Wrong'un",turnMult:-.9,driftMult:-.5}),Dt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.2,bounceDelta:.08,speedMult:.97}),Dt({key:"flipper",name:"Flipper",turnMult:.1,driftMult:0,speedMult:1.1,bounceDelta:-.1,paceRetentionDelta:.06})],pace:[Dt({key:"inswinging_yorker",name:"Inswinging yorker",swingMult:1.2,swingDir:1,length:"yorker",speedMult:1.02}),Dt({key:"off_cutter",name:"Off-cutter",speedMult:.88,swingMult:.3,seamMult:1.8,seamDir:1}),Dt({key:"leg_cutter",name:"Leg-cutter",speedMult:.88,swingMult:.3,seamMult:1.8,seamDir:-1}),Dt({key:"slower_ball",name:"Slower ball",speedMult:.8,swingMult:.5,seamMult:.6,bounceDelta:-.03}),Dt({key:"reverse_swing",name:"Reverse swing",swingMult:1.3,lateSwing:.8,swingDir:1})]};function p0(s,e,t){const n=t==="easy"?.12:.2,i=e()<n;let r,o;return s.style==="off_spin"?(r=s.arm==="right"?fo.offBreak:fo.leftArmBreak,o=ic[s.arm==="right"?"off_spin_right":"off_spin_left"]):s.style==="leg_spin"?(r=s.arm==="right"?fo.legBreak:fo.chinaman,o=ic[s.arm==="right"?"leg_spin_right":"leg_spin_left"]):(r=fo.seam,o=ic.pace),i?o[Math.floor(e()*o.length)%o.length]:r}function m0(s){return s==="right"?1:-1}const id={yorker:"Yorker",full:"Full",good:"Good length",back_of_length:"Back of a length",short:"Short"};function sd(s,e){if(e)switch(s){case"yorker":return[1.55,1.9];case"full":return[1.9,3];case"good":return[3,4.6];case"back_of_length":case"short":return[4.4,5.2]}switch(s){case"yorker":return[1.55,1.95];case"full":return[1.95,3.4];case"good":return[3.4,6];case"back_of_length":return[6,7.6];case"short":return[7.6,9.2]}}function g0(s,e,t){const n=e();return t==="easy"?n<.35?"full":n<.85?"good":"back_of_length":s?n<.06?"yorker":n<.31?"full":n<.77?"good":"back_of_length":n<.08?"yorker":n<.33?"full":n<.67?"good":n<.9?"back_of_length":"short"}function Ea(s){return Math.atan2(s.x,-s.z)*180/Math.PI}function rd(s,e){let t=s[0];for(const n of s)if(n.t<=e)t=n;else break;return t}function xp(s,e){const t=s.releaseVel,n=Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)*3.6,i=s.batsmanHand==="right"?1:-1,r=Ea(e.samples[1]?.vel??t),o=s.bowler.isSpinner;let a,l=0,c=0;const h=e.bounceTime==null||e.bouncePos==null;if(h)a=Ea(rd(e.samples,e.impactTime-.005).vel)-r;else{const d=e.bounceTime,f=rd(e.samples,d-1e-4).vel,p=Ea(f);a=p-r;const v=s.paceRetention;l=Ea({x:f.x*v+s.seamDeviation+s.spinDeviation,z:f.z*v})-p,c=Math.atan2(Math.abs(f.y)*s.restitution,-f.z*v)*180/Math.PI}const u=d=>Math.round(d*10)/10||0;return{speedKmh:u(n),airLabel:o?"Drift":"Swing",airDeg:u(a*i),pitchLabel:o?"Spin":"Seam",pitchDeg:u(l*i),bounceDeg:u(c),fullToss:h}}function sc(s){const e=Math.abs(s);return e<.1?"0.0°":`${e.toFixed(1)}° ${s>0?"in":"away"}`}function _p(s,e){return e==="right"?s:-s}function v0(s,e){if(s===null)return{zone:"full_toss",margin:1};const t=_p(s,e);return t>rt?{zone:"outside_leg",margin:t-rt}:t<-rt?{zone:"outside_off",margin:-rt-t}:{zone:"in_line",margin:Math.min(rt-Math.abs(t))}}function y0(s,e,t){const n=_p(s,e);if(n>=rt+ct)return{zone:"outside_leg",margin:n-(rt+ct)};if(n>rt)return{zone:"umpires_call",margin:Math.min(n-rt,rt+ct-n)};if(n<-rt){const r=-n-rt;return r>=ct?{zone:"outside_off",margin:r-ct}:t?{zone:"umpires_call",margin:Math.min(r,ct-r)}:{zone:"outside_off",margin:r}}return{zone:"in_line",margin:rt-Math.abs(n)}}function x0(s,e){const t=Math.abs(s),n=t<=rt,i=e>=0&&e<=Mn;if(n&&i){const l=rt-t,c=Math.min(e,Mn-e);return{zone:"hitting",margin:Math.min(l,c)}}const r=Math.max(0,t-rt),o=e<0?-e:Math.max(0,e-Mn),a=Math.hypot(r,o);return a<ct?{zone:"umpires_call",margin:Math.min(a,ct-a)}:{zone:"missing",margin:a-ct}}function _0(s,e){const t=e.shot!=="no_shot",n=v0(s.bouncePos?s.bouncePos.x:null,e.batsmanHand),i=y0(s.impactPos.x,e.batsmanHand,t),r=x0(s.stumpsPos.x,s.stumpsPos.y),o=Math.min(n.margin,i.margin,r.margin);if(s.batFirst)return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!0,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — bat before pad (inside edge)",minMargin:o};if(n.zone==="outside_leg")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — pitched outside leg",minMargin:o};if(i.zone==="outside_leg")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — impact outside leg",minMargin:o};if(i.zone==="outside_off"&&t)return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — impact outside off (shot offered)",minMargin:o};if(r.zone==="missing")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — missing the stumps",minMargin:o};if(i.zone==="umpires_call"||r.zone==="umpires_call"){const h=i.zone==="umpires_call"&&r.zone==="umpires_call"?"impact & wickets":i.zone==="umpires_call"?"impact":"wickets";return{truth:"UMPIRES_CALL",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:`UMPIRE'S CALL — marginal on ${h}`,minMargin:o}}const a=n.zone==="full_toss"?"full toss":n.zone==="outside_off"?"pitched outside off":"pitched in line",l=i.zone==="outside_off"&&!t?"impact outside off (no shot offered)":"impact in line",c=`OUT — ${a}, ${l}, hitting stumps`;return{truth:"OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:c,minMargin:o}}function gt(s){return{x:s.x,y:s.y,z:s.z}}function rc(s,e){const t=Math.hypot(s.x,s.y,s.z);if(t<1e-6)return{ax:0,ay:-9.81,az:0};const n=.5*o0*a0*l0*t/r0;return{ax:-n*s.x,ay:-9.81-n*s.y,az:-n*s.z}}function po(s){const e=[],t=gt(s.releasePos),n=gt(s.releaseVel);let i=0,r=!1,o=null,a=null,l=!1,c=gt(s.padTarget),h=0,u=gt(n),d=!1,f=0,p=!1;const g=Math.ceil(5/At);e.push({t:i,pos:gt(t),vel:gt(n)});for(let P=0;P<g;P++){const k=gt(t),W=i;!d&&s.hasEdge&&s.batFirst&&t.z<=s.padTarget.z+.35&&(n.x+=s.edgeDeflection.x,n.y+=s.edgeDeflection.y,n.z+=s.edgeDeflection.z,d=!0);const V=rc(n);let Z=V.ax;const G=V.ay,Q=V.az;if(!l&&!r){const j=Math.min(1,Math.max(0,(s.releasePos.z-t.z)/Math.max(1,s.releasePos.z-s.padTarget.z))),oe=.4+1.2*j*j*(1+s.lateSwingFactor),Me=.5+1*j*j;Z+=s.swingAccel*oe+s.driftAccel*Me}if(n.x+=Z*At,n.y+=G*At,n.z+=Q*At,t.x+=n.x*At,t.y+=n.y*At,t.z+=n.z*At,i+=At,t.y<=ct&&(t.y=ct,n.y<0&&(!r&&!l&&t.z>.2&&t.z<Gt?(r=!0,o=gt(t),a=i,n.y=Math.abs(n.y)*s.restitution,n.z*=s.paceRetention,n.x=n.x*s.paceRetention+s.seamDeviation+s.spinDeviation):(n.y=Math.abs(n.y)*.45,n.x*=.85,n.z*=.85)),l&&(n.x*=1-2.8*At,n.z*=1-2.8*At)),!l&&!s.missesBody&&t.z<=s.padTarget.z){const j=k.z-t.z,oe=j>1e-6?(k.z-s.padTarget.z)/j:1;h=W+oe*At,c={x:k.x+oe*(t.x-k.x),y:Math.max(ct,k.y+oe*(t.y-k.y)),z:s.padTarget.z},u=gt(n),l=!0;const Me=c.x>=0?1:-1;n.x=Me*(1.8+Math.abs(n.x)*.4),n.y=Math.max(.8,Math.abs(n.y)*.25),n.z=Math.abs(n.z)*.14+.8,!d&&s.hasEdge&&s.batAfterPad&&(n.x+=s.edgeDeflection.x,n.y+=s.edgeDeflection.y,d=!0)}else if(!l&&s.missesBody&&t.z<=0){const j=k.z-t.z,oe=j>1e-6?k.z/j:1;h=W+oe*At,c={x:k.x+oe*(t.x-k.x),y:Math.max(ct,k.y+oe*(t.y-k.y)),z:0},u=gt(n),l=!0,f=h+.35,p=!0}if((P%2===0||l)&&e.push({t:i,pos:gt(t),vel:gt(n)}),l&&!p){const j=i-h,oe=Math.hypot(n.x,n.y,n.z);if((j>=u0&&oe<=h0||j>=tc)&&(f=i,p=!0,j>=tc))break}if(p&&i>=f+.25)break}p||(f=h+tc);const m=[],_=gt(c),x=gt(u);let y=h,E=r,S={x:_.x,y:_.y,z:0},T=!1;m.push({t:y,pos:gt(_),vel:gt(x)});for(let P=0;P<480;P++){const k=gt(_),W=rc(x),V=W.ax+(E?0:s.swingAccel*(1.6+1.2*s.lateSwingFactor)+s.driftAccel*1.5);if(x.x+=V*At,x.y+=W.ay*At,x.z+=W.az*At,_.x+=x.x*At,_.y+=x.y*At,_.z+=x.z*At,y+=At,_.y<=ct&&(_.y=ct,x.y<0&&(x.y=Math.abs(x.y)*s.restitution,x.z*=s.paceRetention,x.x=x.x*s.paceRetention+(E?0:s.seamDeviation+s.spinDeviation),E=!0)),_.z<=0){const Z=k.z-_.z,G=Z>1e-6?k.z/Z:1;S={x:k.x+G*(_.x-k.x),y:Math.max(ct,k.y+G*(_.y-k.y)),z:0},m.push({t:y,pos:gt(S),vel:gt(x)}),T=!0;break}P%2===0&&m.push({t:y,pos:gt(_),vel:gt(x)})}T||(S=gt(_));const C=[],M=gt(s.releasePos),b=gt(s.releaseVel);let I=0,O=!1;C.push({t:I,pos:gt(M),vel:gt(b)});for(let P=0;P<g;P++){const k=rc(b);if(b.x+=k.ax*At,b.y+=k.ay*At,b.z+=k.az*At,M.x+=b.x*At,M.y+=b.y*At,M.z+=b.z*At,I+=At,M.y<=ct&&(M.y=ct,b.y<0&&!O&&(O=!0,b.y=Math.abs(b.y)*s.restitution,b.z*=s.paceRetention,b.x*=s.paceRetention)),P%2===0&&C.push({t:I,pos:gt(M),vel:gt(b)}),M.z<=s.padTarget.z||I>=h){C.push({t:I,pos:gt(M),vel:gt(b)});break}}return{samples:e,naturalSamples:C,predictedSamples:m,bouncePos:o,bounceTime:a,impactPos:c,impactTime:h,ballDeadTime:f,stumpsPos:S,batFirst:s.batFirst,batAfterPad:s.batAfterPad}}const bp=[{name:"M. Siddu",arm:"right",style:"fast",isSpinner:!1},{name:"M. Vance",arm:"left",style:"fast",isSpinner:!1},{name:"T. Sterling",arm:"right",style:"fast_medium",isSpinner:!1},{name:"R. Kalyan",arm:"right",style:"medium_fast",isSpinner:!1},{name:"D. Morales",arm:"left",style:"medium_fast",isSpinner:!1},{name:"A. Perera",arm:"right",style:"off_spin",isSpinner:!0},{name:"K. Thorne",arm:"left",style:"off_spin",isSpinner:!0},{name:"S. Naidoo",arm:"right",style:"leg_spin",isSpinner:!0},{name:"J. Vance-Kerr",arm:"left",style:"leg_spin",isSpinner:!0}];function ya(s){const e=Bs(s),t=yp(e,bp),n=Jt(e,.5)?"over":"around",i=Jt(e,.25)?nc(e,2,6):null,r=Jt(e,.72)?"right":"left",o=["A","A","A","B","B","B"];for(let c=o.length-1;c>0;c--){const h=nc(e,0,c);[o[c],o[h]]=[o[h],o[c]]}const a=Jt(e,.5),l=nc(e,1,6);return{bowler:t,initialSide:n,switchAtBall:i,batsmanHand:r,balance:o,aIsOut:a,ucBall:l}}function b0(s,e,t){const n=Math.min(6,Math.max(1,e))-1;return t==="realistic"&&e===s.ucBall?"UMPIRES_CALL":s.balance[n]==="A"===s.aIsOut?"OUT":"NOT_OUT"}function M0(s,e,t,n){let i;switch(s){case"green":i={restitution:Ze(t,.5,.57),paceRetention:Ze(t,.88,.93),seamMax:e?.2:1.55,spinMult:.55};break;case"dusty":i={restitution:Ze(t,.42,.5)-(Jt(t,.12)?.08:0),paceRetention:Ze(t,.78,.86),seamMax:e?.25:.6,spinMult:1.35};break;case"bouncy":i={restitution:Ze(t,.64,.72),paceRetention:Ze(t,.9,.95),seamMax:e?.12:.7,spinMult:.75};break;case"flat":default:i={restitution:Ze(t,.5,.55),paceRetention:Ze(t,.86,.91),seamMax:e?.1:.35,spinMult:.7};break}return n===1?(i.seamMax*=1.25,i.spinMult*=.65,i.restitution+=.02):n===2?i.spinMult*=.85:n===3?(i.spinMult*=1.25,i.seamMax*=.9):n===4?(i.spinMult*=1.48,i.seamMax*=.8,i.restitution-=.02):n===5&&(i.spinMult*=1.65,i.seamMax*=.68,i.restitution-=.03,(s==="dusty"||s==="flat")&&(i.paceRetention-=.02)),i.restitution=Math.max(.34,Math.min(.76,i.restitution)),i.paceRetention=Math.max(.72,Math.min(.96,i.paceRetention)),i}function S0(s,e,t,n,i,r="easy",o,a){if(n)return{swingAccel:0,lateSwingFactor:0};let l=1;s==="overcast"?l=1.9:s==="night"&&(l=1.35),r==="realistic"&&(l*=s==="overcast"?1.75:s==="night"?1.6:1.45);const c=e==="test"?1.15:.85,h=o??(a===1?"new":"semi"),u=h==="new"?1.35:h==="old"?.32:.9,d=h==="new"?.12:h==="old"?-.1:0,f=a===5&&t==="flat"?.65:1,p=e==="test"?(t==="dusty"||t==="flat")&&Jt(i,.25)?.5:.25:.12,v=Math.max(.05,p+d),g=Jt(i,.5)?1:-1,m=l*c*u*f;return{swingAccel:g*Ze(i,Math.min(.15,m*.4),Math.max(.2,m)),lateSwingFactor:v}}function w0(s,e,t,n){if(!s.isSpinner)return{spinDeviation:0,driftAccel:0,spinRpm:Ze(n,900,1400)};let i=1;s.arm==="right"?i=s.style==="off_spin"?1:-1:i=s.style==="off_spin"?-1:1,e==="left"&&(i*=-1);const o=Jt(n,.14)?Ze(n,.15,.4):Ze(n,.75,1.85)*t,a=i*o,l=-i*Ze(n,.08,.28),c=Ze(n,1800,2600);return{spinDeviation:a,driftAccel:l,spinRpm:c}}function T0(s,e,t){const n=e==="over"?Ze(t,.55,.72):Ze(t,.68,.88);return(s==="right"?e==="over"?-1:1:e==="over"?1:-1)*n}function Mp(s){const{seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,forcedTarget:c,callMode:h="lbw_only",tighterCalls:u=!1,testDay:d,ballAge:f}=s,p=Bs(e),v=i==="right"?1:-1;let g=!1,m=!1,_=!1;if(h==="lbw_wides"){const y=Bs(Nn(e,777)),E=y();E<.13?(g=!0,m=!0):E<.22&&(g=!0,m=!1,l==="realistic"&&y()<.25&&(_=!0))}let x;return c&&c!=="WIDE"&&c!=="FAIR"?x=c:l==="realistic"&&Jt(p,.17)?x="UMPIRES_CALL":x=Jt(p,.5)?"OUT":"NOT_OUT",Sp({seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,targetTruth:x,legSign:v,attempt:0,missesBody:g,isWide:m,wideUmpiresCall:_,tighterCalls:u,testDay:d,ballAge:f})}function Sp(s){const{seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,targetTruth:c,legSign:h,attempt:u,missesBody:d,isWide:f,wideUmpiresCall:p,tighterCalls:v=!1,testDay:g,ballAge:m}=s,_=Bs(Nn(e,u+1));let x="missing_off";if(c==="NOT_OUT"){const Te=_();Te<.24?x="missing_off":Te<.44?x="missing_leg":Te<.66?x="missing_high":Te<.84?x="outside_leg_pitch":x="outside_off_impact"}const y=p0(t,_,l);let E=y.length??g0(t.isSpinner,_,l);x==="missing_high"?E=t.isSpinner||_()<.5?"back_of_length":"short":E==="short"&&c!=="NOT_OUT"&&(E="back_of_length");const S=t.isSpinner?["forward_defence","sweep_miss","slog_sweep_miss","reverse_sweep_miss","flick_miss","drive_miss","no_shot"]:["forward_defence","drive_miss","flick_miss","no_shot"],T=t.isSpinner?["forward_defence","back_defence","sweep_miss","slog_sweep_miss","reverse_sweep_miss","flick_miss","no_shot"]:["forward_defence","back_defence","flick_miss","pull_miss","no_shot"],C=t.isSpinner?["back_defence","flick_miss","no_shot"]:["back_defence","pull_miss","flick_miss","no_shot"];let M=yp(_,E==="yorker"?C:E==="full"?S:E==="good"?T:C);x==="outside_off_impact"&&M==="no_shot"&&(M="forward_defence");const b=t.style==="fast"?Ze(_,138,150):t.style==="fast_medium"?Ze(_,130,140):t.style==="medium_fast"?Ze(_,120,132):Ze(_,78,95),O=(t.isSpinner?Math.min(94,Math.max(78.5,b*y.speedMult)):b*y.speedMult)/3.6,P=m0(i),k=u>=6?.35:u>=2?.65:1,W=M0(o,t.isSpinner,_,g);W.restitution+=y.bounceDelta,W.paceRetention=Math.min(.97,W.paceRetention+y.paceRetentionDelta);const V=S0(r,a,o,t.isSpinner,_,l,m,g);let Z=V.swingAccel*y.swingMult*k;y.swingDir&&(Z=Math.abs(Z)*y.swingDir*P);const G=y.lateSwing??V.lateSwingFactor,Q=l==="realistic";let{spinDeviation:j,driftAccel:oe,spinRpm:Me}=w0(t,i,W.spinMult,_);Q&&(j*=1.3),g&&g>=4&&(oe*=g===5?1.15:1.08);const Pe=g!==void 0&&g>=4?2.75:2.35;j=Math.max(-Pe,Math.min(Pe,j*y.turnMult*k)),oe=Math.max(-.22,Math.min(.22,oe*y.driftMult*k));const q=m==="new"?1.15:m==="old"?.72:1;let ee=t.isSpinner?0:(Jt(_,.5)?1:-1)*Ze(_,.05,W.seamMax*(Q?1.5:1)*q)*k;ee*=y.seamMult,y.seamDir&&!t.isSpinner&&(ee=Math.abs(ee)*y.seamDir*P);const ve={x:T0(t.arm,n,_),y:Ze(_,1.94,2.12),z:Gt-1.05};let ie=M==="forward_defence"||M==="drive_miss"||M==="sweep_miss"||M==="slog_sweep_miss"||M==="reverse_sweep_miss"?Ze(_,1.65,2.05):M==="flick_miss"?Ze(_,1.45,1.75):Ze(_,1.15,1.5);const Le=l==="easy"?ea+.025:.025;let Ie=0,Ue;const[je,re]=sd(E,t.isSpinner);let he=Ze(_,je,re);he<ie+.22&&(ie=Math.max(1.05,he-.22));const D=Q&&!d&&!(c==="NOT_OUT"&&x==="outside_leg_pitch")&&u<4&&Jt(_,.1);D&&t.isSpinner&&x==="missing_high"&&(x=Jt(_,.5)?"missing_off":"missing_leg"),D&&(he=-.8,ie=Math.min(ie,1.45),t.isSpinner||(Z=P*Ze(_,2.2,3.6)*k));const ke=Q&&!d&&c==="UMPIRES_CALL"&&Jt(_,v?.42:.35),ue=Q&&!d&&c==="OUT"&&Jt(_,v?.28:.22);if(d){const Te=Is;Ue=-h*Is;const De=Jt(_,.8);let Ye;p?Ye=Te+Ze(_,-.015,.015):Ye=f?Te+(De?Ze(_,.03,.11):Ze(_,.12,.22)):Te-(De?Ze(_,.03,.11):Ze(_,.12,.22)),Ie=-h*Ye,M="no_shot"}else if(c==="OUT"){const Te=l==="easy"?rt*.55:rt*.92;Ie=Ze(_,-Te,Te)}else if(c==="UMPIRES_CALL")ke?Ie=Ze(_,-rt*.75,rt*.75):Ie=(Jt(_,.5)?1:-1)*(rt+Ze(_,.008,ct*.7));else switch(x){case"missing_off":Ie=-h*Ze(_,rt+Le,rt+Le+(Q?v?.055:.09:.14));break;case"missing_leg":Ie=h*Ze(_,rt+Le,rt+Le+(Q?v?.055:.09:.14));break;case"missing_high":Ie=Ze(_,-.08,.08);break;case"outside_leg_pitch":Ie=h*Ze(_,.08,v?.15:.22);break;case"outside_off_impact":Ie=-h*Ze(_,rt+Le+(v?.01:.03),rt+Le+(v?.08:.15));break}const Ae=!1,me=!1,He=!1,Ee=He?{x:(Jt(_,.5)?1:-1)*(l==="easy"?.9:.35),y:l==="easy"?.35:.12,z:.4}:{x:0,y:0,z:0},L=ve.z/O;let w=(Ie-ve.x)/L;const H=-O;let Y=D?(Te=>{const De=L*1.12;return(Te-ve.y)/De+.5*9.81*De})(x==="missing_high"&&c==="NOT_OUT"?.78:.36):(Te=>{const De=Math.max(.15,(ve.z-Te)/O);return-(ve.y-ct)/De-.5*9.81*De})(he),ye={seed:e,bowler:t,bowlingSide:n,batsmanHand:i,shot:M,conditions:r,pitch:o,format:a,difficulty:l,releasePos:ve,releaseVel:{x:w,y:Y,z:H},swingAccel:Z,lateSwingFactor:G,seamDeviation:ee,spinDeviation:j,driftAccel:oe,spinRpm:Me,restitution:W.restitution,paceRetention:W.paceRetention,padTarget:{x:Ie,y:.35,z:ie},batFirst:Ae,batAfterPad:me,hasEdge:He,edgeDeflection:Ee,appealIntensity:d?_()*.2:_(),variation:y.name,missesBody:d,isWide:f,wideLineX:Ue},ne=po(ye);if(he>1)for(let Te=0;Te<8;Te++){if(!ne.bouncePos)Y-=.4;else{const De=he-ne.bouncePos.z;if(Math.abs(De)<.05)break;Y-=De*.22}w+=(Ie-ne.stumpsPos.x)/L*.6,ye={...ye,releaseVel:{x:w,y:Y,z:H}},ne=po(ye)}else if(D){const Te=x==="missing_high"&&c==="NOT_OUT"?.78:.42;for(let De=0;De<10;De++){if(ne.bouncePos!==null)Y+=.8;else{const Ye=Te-ne.impactPos.y;if(Math.abs(Ye)<.04)break;Y+=Math.max(-.6,Math.min(.6,Ye*1.1))}w+=(Ie-ne.stumpsPos.x)/L*.6,ye={...ye,releaseVel:{x:w,y:Y,z:H}},ne=po(ye)}}const Se=ne.stumpsPos.y,it=Mn+ct+(l==="easy"?ea+.04:.06),fe=D?[.22,Mn*.86]:l==="easy"?[.14,Mn*.72]:[.1,Mn*.86],Ce=Mn+ct+.04,We=ke&&!D?Mn+Ze(_,.006,ct*.72):ue&&!D?Mn-Ze(_,.012,.055):x==="missing_high"&&c==="NOT_OUT"?D?Math.min(Ce,Math.max(Se,it)):Math.max(Se,it):Math.min(Math.max(Se,fe[0]),fe[1]);for(let Te=0;Te<12;Te++){const De=Ie-ne.stumpsPos.x,Ye=We-ne.stumpsPos.y;if((!D||ne.bouncePos===null)&&Math.abs(De)<.008&&Math.abs(Ye)<.025)break;if(w+=De/L*.75,ne.bouncePos!==null)if(D)Y+=.8;else{const F=t.isSpinner?5.6:9.6;if(ne.bouncePos.z>F)Y+=Math.min(.8,(ne.bouncePos.z-he)*.22);else{const ge=Math.max(-.55,Math.min(.55,Ye*1.1));Y-=ge}}else Y+=Math.max(-.4,Math.min(.4,Ye*.9));ye={...ye,releaseVel:{x:w,y:Y,z:H},padTarget:{x:ne.impactPos.x,y:ne.impactPos.y,z:ie}},ne=po(ye)}if(!d&&c==="NOT_OUT"&&x==="outside_leg_pitch"){const Te=h*(rt+Le+.05);ne.bouncePos&&ne.bouncePos.x*h<=rt+.01&&(w+=(Te-ne.bouncePos.x)/Math.max(.2,ne.bounceTime||.35),ye={...ye,releaseVel:{x:w,y:Y,z:H}},ne=po(ye))}let Ge=_0(ne,ye);if(d){let Te=ne.stumpsPos.x;for(let te=1;te<ne.samples.length;te++){const _e=ne.samples[te-1].pos,be=ne.samples[te].pos;if(_e.z>=ec&&be.z<=ec){const qe=_e.z-be.z,It=qe>1e-6?(_e.z-ec)/qe:0;Te=_e.x+It*(be.x-_e.x);break}}const De=Te*h<=0;Ue=De?-h*Is:h*uh;const Ye=De?Is:uh,F=Math.abs(Te),ge=p&&Math.abs(F-Ye)<=.025,K=!ge&&F>Ye;Ge={truth:ge?"UMPIRES_CALL":K?"WIDE":"FAIR",pitching:"outside_off",impact:"outside_off",wickets:"missing",batFirst:!1,batAfterPad:!1,shotOffered:!1,reason:ge?"UMPIRE'S CALL — ball clipped the wide line":K?"WIDE — ball passed outside the wide guideline":"FAIR DELIVERY — ball passed inside the wide guideline",minMargin:ge?.01:.15,missesBody:!0,isWide:K,wideLineX:Ue}}else{const Te=!D&&ne.bouncePos!==null&&ne.bouncePos.z>(t.isSpinner?6:10.2);if((Ge.truth!==c||D&&ne.bouncePos!==null||Te)&&u<12)return Sp({...s,attempt:u+1});Ge={...Ge,missesBody:!1,isWide:!1}}let Re="Full toss";if(ne.bouncePos){const Te=ne.bouncePos.z,De=["yorker","full","good","back_of_length","short"];Re=id.short;for(const Ye of De)if(Te<=sd(Ye,t.isSpinner)[1]){Re=id[Ye];break}}return ye={...ye,lengthLabel:Re},{params:ye,simulation:ne,verdict:Ge}}const E0=2;function A0(s,e,t,n=null){if(s===null||e>Ns||e<0)return{points:0,correct:!1,timedOut:s===null,reviewAdjust:0};if(n?.reviewed&&n.overturned)return{points:-2,correct:!1,timedOut:!1,reviewAdjust:-2};if(!(t==="UMPIRES_CALL"?!0:s===t))return{points:0,correct:!1,timedOut:!1,reviewAdjust:0};const r=e<=Us?5:3,o=n?.reviewed?E0:0;return{points:r+o,correct:!0,timedOut:!1,reviewAdjust:o}}function R0(s,e){if(s<=0)return 0;const t=Math.min(3,1+Math.floor(Math.max(0,e-1)/3)*.5);return Math.round(s*t)}class C0{constructor(){N(this,"ctx",null);N(this,"masterGain",null);N(this,"crowdGain",null);N(this,"sfxGain",null);N(this,"masterVol",.8);N(this,"crowdVol",.75);N(this,"sfxVol",.7);N(this,"muted",!1);N(this,"noiseBuf",null);document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.crowdGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.crowdGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume(),this.noiseBuf||(this.noiseBuf=this.createNoiseBuffer(4))}setVolumes(e,t,n,i){this.masterVol=e,this.crowdVol=t,this.sfxVol=n,this.muted=i,this.applyVolumes()}applyVolumes(){if(!this.ctx||!this.masterGain||!this.crowdGain||!this.sfxGain)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,e,.02),this.crowdGain.gain.setTargetAtTime(this.crowdVol,e,.02),this.sfxGain.gain.setTargetAtTime(this.sfxVol,e,.02)}createNoiseBuffer(e){if(!this.ctx)return null;const t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);let r=0,o=0,a=0;for(let l=0;l<t;l++){const c=Math.random()*2-1;r=.99765*r+c*.099046,o=.963*o+c*.2965164,a=.57*a+c*1.0526913,i[l]=(r+o+a+c*.1848)*.2}return n}connectPanned(e,t){const n=this.ctx;if(n.createStereoPanner){const i=n.createStereoPanner();i.pan.value=t,e.connect(i),i.connect(this.crowdGain)}else e.connect(this.crowdGain)}noiseBurst(e,t,n,i,r,o,a=0,l){const c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuf;const u=c.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(i,e),l&&u.frequency.exponentialRampToValueAtTime(l,e+t),u.Q.value=r;const d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(o,e+Math.min(.04,t*.3)),d.gain.exponentialRampToValueAtTime(1e-4,e+t),h.connect(u),u.connect(d),this.connectPanned(d,a),h.start(e,Math.random()*3),h.stop(e+t+.05)}clap(e,t,n){const i=1100+Math.random()*1300;this.noiseBurst(e,.035+Math.random()*.03,"bandpass",i,1.6,n,t),this.noiseBurst(e,.02,"highpass",3e3,.7,n*.4,t)}applause(){const t=this.ctx.currentTime+.03,n=2.6;for(let i=0;i<30;i++){const r=Math.random()*1.8-.9,o=.17+Math.random()*.1,a=Math.random()*.35,l=n*(.65+Math.random()*.35),c=.4+Math.random()*.3;for(let h=a;h<l;h+=o*(.92+Math.random()*.16)){const u=Math.min(1,h/.3)*Math.min(1,(l-h)/.8);u>.02&&this.clap(t+h,r,c*u)}}}groan(){const e=this.ctx,t=e.currentTime+.03,n=1.5,i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.5,t+.18),i.gain.setValueAtTime(.5,t+.55),i.gain.exponentialRampToValueAtTime(1e-4,t+n);for(const[o,a,l]of[[720,5,1],[1100,6,.55],[2500,8,.12]]){const c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(o,t),c.frequency.exponentialRampToValueAtTime(o*.82,t+n),c.Q.value=a;const h=e.createGain();h.gain.value=l,i.connect(c),c.connect(h),this.connectPanned(h,0)}const r=e.createGain();r.gain.value=.4,r.connect(i);for(let o=0;o<14;o++){const a=e.createOscillator();a.type="sawtooth";const l=(o%3===0?230:150)*(.9+Math.random()*.2),c=t+Math.random()*.12;a.frequency.setValueAtTime(l*1.06,c),a.frequency.exponentialRampToValueAtTime(l,c+.25),a.frequency.exponentialRampToValueAtTime(l*.72,t+n),a.connect(r),a.start(c),a.stop(t+n+.05)}this.noiseBurst(t,n,"bandpass",900,1.2,.25,0,500)}playFootstep(e=!0){if(!this.ctx||!this.sfxGain)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?95:130,t),n.frequency.exponentialRampToValueAtTime(40,t+.05),i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(.001,t+.06),n.connect(i),i.connect(this.sfxGain),n.start(t),n.stop(t+.07)}sfxBurst(e,t,n,i,r,o,a=.002,l){const c=this.ctx;if(!this.noiseBuf||!this.sfxGain)return;const h=c.createBufferSource();h.buffer=this.noiseBuf;const u=c.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(i,e),l&&u.frequency.exponentialRampToValueAtTime(l,e+t),u.Q.value=r;const d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(o,e+a),d.gain.exponentialRampToValueAtTime(1e-4,e+t),h.connect(u),u.connect(d),d.connect(this.sfxGain),h.start(e,Math.random()*3),h.stop(e+t+.03)}sfxBody(e,t,n,i,r){const o=this.ctx,a=o.createOscillator(),l=o.createGain();a.type="sine",a.frequency.setValueAtTime(t,e),a.frequency.exponentialRampToValueAtTime(n,e+i),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(r,e+.003),l.gain.exponentialRampToValueAtTime(1e-4,e+i),a.connect(l),l.connect(this.sfxGain),a.start(e),a.stop(e+i+.02)}playRelease(e,t){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=Math.max(0,Math.min(1,(t-75)/75));this.sfxBody(n,95,42,.11,.3+.15*i),this.sfxBurst(n,.08,"bandpass",900,.8,.12,.004),this.sfxBurst(n+.01,e?.24:.2,"bandpass",e?600:500,1.1,.1+.12*i,e?.07:.05,e?1800:2600),e&&(this.sfxBurst(n+.06,.03,"highpass",2800,.7,.16,.001),this.sfxBody(n+.06,1400,900,.03,.03))}playPitchBounce(e,t=120){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=.6+.4*Math.max(0,Math.min(1,(t-75)/75)),r=e==="bouncy"?240:e==="dusty"?150:e==="green"?185:200,o=e==="bouncy"?2600:e==="dusty"?1300:e==="green"?1600:2100;this.sfxBody(n,r,70,.07,.28*i),this.sfxBurst(n,.05,"lowpass",o,.7,.55*i,.0015),e==="dusty"?this.sfxBurst(n+.004,.12,"bandpass",3800,.8,.08,.004,2200):e==="green"&&this.sfxBurst(n+.003,.06,"bandpass",700,1.2,.1,.003)}playPadImpact(e,t=!1){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=e?n+.012:n;e&&(this.sfxBurst(n,.045,"bandpass",2700,14,t?.5:.22,.001),this.sfxBody(n,1900,1650,.06,t?.08:.035)),this.sfxBody(i,140,55,.1,.38),this.sfxBurst(i,.08,"bandpass",650,.9,.7,.0015,380),this.sfxBurst(i+.002,.035,"bandpass",1700,2.2,.22,.001)}playHowzat(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(220,e),t.frequency.linearRampToValueAtTime(340,e+.18),t.frequency.linearRampToValueAtTime(260,e+.45),n.type="bandpass",n.frequency.setValueAtTime(900,e),n.Q.value=3,i.gain.setValueAtTime(.01,e),i.gain.linearRampToValueAtTime(.28,e+.06),i.gain.exponentialRampToValueAtTime(.001,e+.5),t.connect(n),n.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.52)}playStumpsHit(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=(n,i,r,o)=>{if(!this.ctx||!this.sfxGain)return;const a=[{ratio:1,weight:1,d:o},{ratio:1.58,weight:.65,d:o*.78},{ratio:2.34,weight:.35,d:o*.55}];for(const l of a){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(i*l.ratio,n),h.gain.setValueAtTime(.001,n),h.gain.linearRampToValueAtTime(r*l.weight,n+.002),h.gain.exponentialRampToValueAtTime(8e-4,n+l.d),c.connect(h),h.connect(this.sfxGain),c.start(n),c.stop(n+l.d+.01)}if(this.noiseBuf){const l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(i*2.2,n),c.Q.value=1.8;const h=this.ctx.createGain();h.gain.setValueAtTime(r*.9,n),h.gain.exponentialRampToValueAtTime(.001,n+.01),l.connect(c),c.connect(h),h.connect(this.sfxGain),l.start(n),l.stop(n+.015)}};t(e,690,.24,.055),t(e+.044,830,.2,.05),t(e+.098,1080,.13,.04)}playTimerTick(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(880,e),n.gain.setValueAtTime(.12,e),n.gain.exponentialRampToValueAtTime(.001,e+.06),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.07)}playResultStinger(e){!this.ctx||!this.crowdGain||!this.noiseBuf||(e?this.applause():this.groan())}playUiClick(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(620,e),n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.03),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.04)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mu="170",L0=0,od=1,P0=2,Su=1,dh=2,Pi=3,zi=0,dn=1,Tn=2,as=0,Mr=1,fh=2,ad=3,ld=4,I0=5,Es=100,D0=101,N0=102,U0=103,k0=104,O0=200,F0=201,B0=202,z0=203,ph=204,mh=205,V0=206,H0=207,G0=208,W0=209,$0=210,X0=211,q0=212,K0=213,Y0=214,gh=0,vh=1,yh=2,Ur=3,xh=4,_h=5,bh=6,Mh=7,wu=0,j0=1,Z0=2,ls=0,J0=1,Q0=2,eg=3,wp=4,tg=5,ng=6,ig=7,cd="attached",sg="detached",Tp=300,kr=301,Or=302,Sh=303,wh=304,Gl=306,Un=1e3,ss=1001,wl=1002,yn=1003,Ep=1004,Uo=1005,In=1006,ml=1007,ki=1008,Vi=1009,Ap=1010,Rp=1011,ta=1012,Tu=1013,zs=1014,ai=1015,xa=1016,Eu=1017,Au=1018,Fr=1020,Cp=35902,Lp=1021,Pp=1022,Wn=1023,Ip=1024,Dp=1025,Sr=1026,Br=1027,Ru=1028,Cu=1029,Np=1030,Lu=1031,Pu=1033,gl=33776,vl=33777,yl=33778,xl=33779,Th=35840,Eh=35841,Ah=35842,Rh=35843,Ch=36196,Lh=37492,Ph=37496,Ih=37808,Dh=37809,Nh=37810,Uh=37811,kh=37812,Oh=37813,Fh=37814,Bh=37815,zh=37816,Vh=37817,Hh=37818,Gh=37819,Wh=37820,$h=37821,_l=36492,Xh=36494,qh=36495,Up=36283,Kh=36284,Yh=36285,jh=36286,na=2300,ia=2301,oc=2302,hd=2400,ud=2401,dd=2402,rg=2500,og=0,kp=1,Zh=2,ag=3200,lg=3201,Iu=0,cg=1,Qi="",Ot="srgb",xn="srgb-linear",Wl="linear",Mt="srgb",qs=7680,fd=519,hg=512,ug=513,dg=514,Op=515,fg=516,pg=517,mg=518,gg=519,Jh=35044,pd="300 es",Oi=2e3,Tl=2001;class no{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let md=1234567;const Go=Math.PI/180,zr=180/Math.PI;function Yn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Xt(s,e,t){return Math.max(e,Math.min(t,s))}function Du(s,e){return(s%e+e)%e}function vg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yg(s,e,t){return s!==e?(t-s)/(e-s):0}function Wo(s,e,t){return(1-t)*s+t*e}function xg(s,e,t,n){return Wo(s,e,1-Math.exp(-t*n))}function _g(s,e=1){return e-Math.abs(Du(s,e*2)-e)}function bg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Sg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function wg(s,e){return s+Math.random()*(e-s)}function Tg(s){return s*(.5-Math.random())}function Eg(s){s!==void 0&&(md=s);let e=md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ag(s){return s*Go}function Rg(s){return s*zr}function Cg(s){return(s&s-1)===0&&s!==0}function Lg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ig(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ii={DEG2RAD:Go,RAD2DEG:zr,generateUUID:Yn,clamp:Xt,euclideanModulo:Du,mapLinear:vg,inverseLerp:yg,lerp:Wo,damp:xg,pingpong:_g,smoothstep:bg,smootherstep:Mg,randInt:Sg,randFloat:wg,randFloatSpread:Tg,seededRandom:Eg,degToRad:Ag,radToDeg:Rg,isPowerOfTwo:Cg,ceilPowerOfTwo:Lg,floorPowerOfTwo:Pg,setQuaternionFromProperEuler:Ig,normalize:_t,denormalize:oi};class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e,t,n,i,r,o,a,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],x=i[4],y=i[7],E=i[2],S=i[5],T=i[8];return r[0]=o*v+a*_+l*E,r[3]=o*g+a*x+l*S,r[6]=o*m+a*y+l*T,r[1]=c*v+h*_+u*E,r[4]=c*g+h*x+u*S,r[7]=c*m+h*y+u*T,r[2]=d*v+f*_+p*E,r[5]=d*g+f*x+p*S,r[8]=d*m+f*y+p*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ac.makeScale(e,t)),this}rotate(e){return this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ac=new et;function Fp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function sa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dg(){const s=sa("canvas");return s.style.display="block",s}const gd={};function ko(s){s in gd||(gd[s]=!0,console.warn(s))}function Ng(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ug(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kg(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const at={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Wl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const vd=[.64,.33,.3,.6,.15,.06],yd=[.2126,.7152,.0722],xd=[.3127,.329],_d=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[xn]:{primaries:vd,whitePoint:xd,transfer:Wl,toXYZ:_d,fromXYZ:bd,luminanceCoefficients:yd,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:vd,whitePoint:xd,transfer:Mt,toXYZ:_d,fromXYZ:bd,luminanceCoefficients:yd,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});let Ks;class Og{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ks===void 0&&(Ks=sa("canvas")),Ks.width=e.width,Ks.height=e.height;const n=Ks.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fg=0;class Bp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(lc(i[o].image)):r.push(lc(i[o]))}else r=lc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function lc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Og.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bg=0;class qt extends no{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=ss,i=ss,r=In,o=ki,a=Wn,l=Vi,c=qt.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Yn(),this.name="",this.source=new Bp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Tp;qt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,i=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(f+1)/2,E=(m+1)/2,S=(h+d)/4,T=(u+v)/4,C=(p+g)/4;return x>y&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=T/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=C/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=T/r,i=C/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zg extends no{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new qt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Bp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vs extends zg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zp extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vg extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class an{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==p){let g=1-a;const m=l*d+c*f+h*p+u*v,_=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const E=Math.sqrt(x),S=Math.atan2(E,m*_);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E}const y=a*_;if(l=l*g+d*y,c=c*g+f*y,h=h*g+p*y,u=u*g+v*y,g===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cc=new R,Md=new an;class hi{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),Ra.subVectors(this.max,mo),Ys.subVectors(e.a,mo),js.subVectors(e.b,mo),Zs.subVectors(e.c,mo),Wi.subVectors(js,Ys),$i.subVectors(Zs,js),fs.subVectors(Ys,Zs);let t=[0,-Wi.z,Wi.y,0,-$i.z,$i.y,0,-fs.z,fs.y,Wi.z,0,-Wi.x,$i.z,0,-$i.x,fs.z,0,-fs.x,-Wi.y,Wi.x,0,-$i.y,$i.x,0,-fs.y,fs.x,0];return!hc(t,Ys,js,Zs,Ra)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,Ys,js,Zs,Ra))?!1:(Ca.crossVectors(Wi,$i),t=[Ca.x,Ca.y,Ca.z],hc(t,Ys,js,Zs,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ti=[new R,new R,new R,new R,new R,new R,new R,new R],Qn=new R,Aa=new hi,Ys=new R,js=new R,Zs=new R,Wi=new R,$i=new R,fs=new R,mo=new R,Ra=new R,Ca=new R,ps=new R;function hc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ps.fromArray(s,r);const a=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Hg=new hi,go=new R,uc=new R;class xi{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);const t=go.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(go,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(uc)),this.expandByPoint(go.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new R,dc=new R,La=new R,Xi=new R,fc=new R,Pa=new R,pc=new R;class $l{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){dc.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(dc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(La),a=Xi.dot(this.direction),l=-Xi.dot(La),c=Xi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(dc).addScaledVector(La,d),f}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,i,r){fc.subVectors(t,e),Pa.subVectors(n,e),pc.crossVectors(fc,Pa);let o=this.direction.dot(pc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);const l=a*this.direction.dot(Pa.crossVectors(Xi,Pa));if(l<0)return null;const c=a*this.direction.dot(fc.cross(Xi));if(c<0||l+c>o)return null;const h=-a*Xi.dot(pc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,p,v,g){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,v,g)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gg,e,Wg)}lookAt(e,t,n){const i=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),qi.crossVectors(n,Rn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),qi.crossVectors(n,Rn)),qi.normalize(),Ia.crossVectors(Rn,qi),i[0]=qi.x,i[4]=Ia.x,i[8]=Rn.x,i[1]=qi.y,i[5]=Ia.y,i[9]=Rn.y,i[2]=qi.z,i[6]=Ia.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],x=n[7],y=n[11],E=n[15],S=i[0],T=i[4],C=i[8],M=i[12],b=i[1],I=i[5],O=i[9],P=i[13],k=i[2],W=i[6],V=i[10],Z=i[14],G=i[3],Q=i[7],j=i[11],oe=i[15];return r[0]=o*S+a*b+l*k+c*G,r[4]=o*T+a*I+l*W+c*Q,r[8]=o*C+a*O+l*V+c*j,r[12]=o*M+a*P+l*Z+c*oe,r[1]=h*S+u*b+d*k+f*G,r[5]=h*T+u*I+d*W+f*Q,r[9]=h*C+u*O+d*V+f*j,r[13]=h*M+u*P+d*Z+f*oe,r[2]=p*S+v*b+g*k+m*G,r[6]=p*T+v*I+g*W+m*Q,r[10]=p*C+v*O+g*V+m*j,r[14]=p*M+v*P+g*Z+m*oe,r[3]=_*S+x*b+y*k+E*G,r[7]=_*T+x*I+y*W+E*Q,r[11]=_*C+x*O+y*V+E*j,r[15]=_*M+x*P+y*Z+E*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=u*g*c-v*d*c+v*l*f-a*g*f-u*l*m+a*d*m,x=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,y=h*v*c-p*u*c+p*a*f-o*v*f-h*a*m+o*u*m,E=p*u*l-h*v*l-p*a*d+o*v*d+h*a*g-o*u*g,S=t*_+n*x+i*y+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=_*T,e[1]=(v*d*r-u*g*r-v*i*f+n*g*f+u*i*m-n*d*m)*T,e[2]=(a*g*r-v*l*r+v*i*c-n*g*c-a*i*m+n*l*m)*T,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=x*T,e[5]=(h*g*r-p*d*r+p*i*f-t*g*f-h*i*m+t*d*m)*T,e[6]=(p*l*r-o*g*r-p*i*c+t*g*c+o*i*m-t*l*m)*T,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*T,e[8]=y*T,e[9]=(p*u*r-h*v*r-p*n*f+t*v*f+h*n*m-t*u*m)*T,e[10]=(o*v*r-p*a*r+p*n*c-t*v*c-o*n*m+t*a*m)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*T,e[12]=E*T,e[13]=(h*v*i-p*u*i+p*n*d-t*v*d-h*n*g+t*u*g)*T,e[14]=(p*a*i-o*v*i-p*n*l+t*v*l+o*n*g-t*a*g)*T,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,g=o*u,m=a*u,_=l*c,x=l*h,y=l*u,E=n.x,S=n.y,T=n.z;return i[0]=(1-(v+m))*E,i[1]=(f+y)*E,i[2]=(p-x)*E,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(d+m))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(p+x)*T,i[9]=(g-_)*T,i[10]=(1-(d+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Js.set(i[0],i[1],i[2]).length();const o=Js.set(i[4],i[5],i[6]).length(),a=Js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ei.copy(this);const c=1/r,h=1/o,u=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Oi){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,p;if(a===Oi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Tl)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Oi){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h;let p,v;if(a===Oi)p=(o+r)*u,v=-2*u;else if(a===Tl)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Js=new R,ei=new Xe,Gg=new R(0,0,0),Wg=new R(1,1,1),qi=new R,Ia=new R,Rn=new R,Sd=new Xe,wd=new an;class ui{constructor(e=0,t=0,n=0,i=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class Vp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $g=0;const Td=new R,Qs=new an,Ai=new Xe,Da=new R,vo=new R,Xg=new R,qg=new an,Ed=new R(1,0,0),Ad=new R(0,1,0),Rd=new R(0,0,1),Cd={type:"added"},Kg={type:"removed"},er={type:"childadded",child:null},mc={type:"childremoved",child:null};class wt extends no{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new R,t=new ui,n=new an,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new et}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Ed,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Rd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ed,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(vo,Da,this.up):Ai.lookAt(Da,vo,this.up),this.quaternion.setFromRotationMatrix(Ai),i&&(Ai.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cd),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kg),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cd),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,Xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}wt.DEFAULT_UP=new R(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new R,Ri=new R,gc=new R,Ci=new R,tr=new R,nr=new R,Ld=new R,vc=new R,yc=new R,xc=new R,_c=new ft,bc=new ft,Mc=new ft;class Gn{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ti.subVectors(e,t),i.cross(ti);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ti.subVectors(i,t),Ri.subVectors(n,t),gc.subVectors(e,t);const o=ti.dot(ti),a=ti.dot(Ri),l=ti.dot(gc),c=Ri.dot(Ri),h=Ri.dot(gc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return _c.setScalar(0),bc.setScalar(0),Mc.setScalar(0),_c.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),Mc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_c,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(e,t,n,i){return ti.subVectors(n,t),Ri.subVectors(e,t),ti.cross(Ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ti.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Gn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;tr.subVectors(i,n),nr.subVectors(r,n),vc.subVectors(e,n);const l=tr.dot(vc),c=nr.dot(vc);if(l<=0&&c<=0)return t.copy(n);yc.subVectors(e,i);const h=tr.dot(yc),u=nr.dot(yc);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(tr,o);xc.subVectors(e,r);const f=tr.dot(xc),p=nr.dot(xc);if(p>=0&&f<=p)return t.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(nr,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ld.subVectors(r,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Ld,a);const m=1/(g+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(tr,o).addScaledVector(nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Sc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=Du(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sc(o,r,e+1/3),this.g=Sc(o,r,e),this.b=Sc(o,r,e-1/3)}return at.toWorkingColorSpace(this,i),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=Hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return at.fromWorkingColorSpace(hn.copy(this),e),Math.round(Xt(hn.r*255,0,255))*65536+Math.round(Xt(hn.g*255,0,255))*256+Math.round(Xt(hn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(hn.copy(this),t);const n=hn.r,i=hn.g,r=hn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Ot){at.fromWorkingColorSpace(hn.copy(this),e);const t=hn.r,n=hn.g,i=hn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Na);const n=Wo(Ki.h,Na.h,t),i=Wo(Ki.s,Na.s,t),r=Wo(Ki.l,Na.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Oe;Oe.NAMES=Hp;let Yg=0;class jn extends no{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Yn(),this.name="",this.blending=Mr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ph&&(n.blendSrc=this.blendSrc),this.blendDst!==mh&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ht extends jn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new R,Ua=new de;class Wt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jh,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jh&&(e.usage=this.usage),e}}class El extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gp extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class tt extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let jg=0;const On=new Xe,wc=new wt,ir=new R,Cn=new hi,yo=new hi,jt=new R;class Tt extends no{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?Gp:El)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Cn.min,yo.min),Cn.expandByPoint(jt),jt.addVectors(Cn.max,yo.max),Cn.expandByPoint(jt)):(Cn.expandByPoint(yo.min),Cn.expandByPoint(yo.max))}Cn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(e,c),jt.add(ir)),i=Math.max(i,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new R,l[C]=new R;const c=new R,h=new R,u=new R,d=new de,f=new de,p=new de,v=new R,g=new R;function m(C,M,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(I),a[C].add(v),a[M].add(v),a[b].add(v),l[C].add(g),l[M].add(g),l[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,M=_.length;C<M;++C){const b=_[C],I=b.start,O=b.count;for(let P=I,k=I+O;P<k;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const x=new R,y=new R,E=new R,S=new R;function T(C){E.fromBufferAttribute(i,C),S.copy(E);const M=a[C];x.copy(M),x.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(S,M);const I=y.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,M=_.length;C<M;++C){const b=_[C],I=b.start,O=b.count;for(let P=I,k=I+O;P<k;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pd=new Xe,ms=new $l,ka=new xi,Id=new R,Oa=new R,Fa=new R,Ba=new R,Tc=new R,za=new R,Dd=new R,Va=new R;class $e extends wt{constructor(e=new Tt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Tc.fromBufferAttribute(u,e),o?za.addScaledVector(Tc,h):za.addScaledVector(Tc.sub(t),h))}t.add(za)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(ka.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ka,Id)===null||ms.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Pd.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,E=x;y<E;y+=3){const S=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);i=Ha(this,m,e,n,c,h,u,S,T,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const _=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);i=Ha(this,o,e,n,c,h,u,_,x,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,E=x;y<E;y+=3){const S=y,T=y+1,C=y+2;i=Ha(this,m,e,n,c,h,u,S,T,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const _=g,x=g+1,y=g+2;i=Ha(this,o,e,n,c,h,u,_,x,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Zg(s,e,t,n,i,r,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===zi,a),l===null)return null;Va.copy(a),Va.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Va);return c<t.near||c>t.far?null:{distance:c,point:Va.clone(),object:s}}function Ha(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Oa),s.getVertexPosition(l,Fa),s.getVertexPosition(c,Ba);const h=Zg(s,e,t,n,Oa,Fa,Ba,Dd);if(h){const u=new R;Gn.getBarycoord(Dd,Oa,Fa,Ba,u),i&&(h.uv=Gn.getInterpolatedAttribute(i,a,l,c,u,new de)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=Gn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};Gn.getNormal(Oa,Fa,Ba,d.normal),h.face=d,h.barycoord=u}return h}class $n extends Tt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function p(v,g,m,_,x,y,E,S,T,C,M){const b=y/T,I=E/C,O=y/2,P=E/2,k=S/2,W=T+1,V=C+1;let Z=0,G=0;const Q=new R;for(let j=0;j<V;j++){const oe=j*I-P;for(let Me=0;Me<W;Me++){const Pe=Me*b-O;Q[v]=Pe*_,Q[g]=oe*x,Q[m]=k,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[m]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Me/T),u.push(1-j/C),Z+=1}}for(let j=0;j<C;j++)for(let oe=0;oe<T;oe++){const Me=d+oe+W*j,Pe=d+oe+W*(j+1),q=d+(oe+1)+W*(j+1),ee=d+(oe+1)+W*j;l.push(Me,Pe,ee),l.push(Pe,q,ee),G+=6}a.addGroup(f,G,M),f+=G,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(s){const e={};for(let t=0;t<s.length;t++){const n=Vr(s[t]);for(const i in n)e[i]=n[i]}return e}function Jg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Wp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const $p={clone:Vr,merge:pn};var Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vi extends jn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=Jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Xp extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new R,Nd=new de,Ud=new de;class mn extends Xp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Nd,Ud),t.subVectors(Ud,Nd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Go*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const sr=-90,rr=1;class tv extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new mn(sr,rr,e,t);i.layers=this.layers,this.add(i);const r=new mn(sr,rr,e,t);r.layers=this.layers,this.add(r);const o=new mn(sr,rr,e,t);o.layers=this.layers,this.add(o);const a=new mn(sr,rr,e,t);a.layers=this.layers,this.add(a);const l=new mn(sr,rr,e,t);l.layers=this.layers,this.add(l);const c=new mn(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class qp extends qt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:kr,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nv extends Vs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qp(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:In}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new $n(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:as});r.uniforms.tEquirect.value=t;const o=new $e(i,r),a=t.minFilter;return t.minFilter===ki&&(t.minFilter=In),new tv(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Ec=new R,iv=new R,sv=new et;class ws{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ec.subVectors(n,t).cross(iv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ec),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||sv.getNormalMatrix(e),i=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new xi,Ga=new R;class Nu{constructor(e=new ws,t=new ws,n=new ws,i=new ws,r=new ws,o=new ws){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],v=i[10],g=i[11],m=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,g-f,y-m).normalize(),n[1].setComponents(l+r,d+c,g+f,y+m).normalize(),n[2].setComponents(l+o,d+h,g+p,y+_).normalize(),n[3].setComponents(l-o,d-h,g-p,y-_).normalize(),n[4].setComponents(l-a,d-u,g-v,y-x).normalize(),t===Oi)n[5].setComponents(l+a,d+u,g+v,y+x).normalize();else if(t===Tl)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ga.x=i.normal.x>0?e.max.x:e.min.x,Ga.y=i.normal.y>0?e.max.y:e.min.y,Ga.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Kp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function rv(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class Xn extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const _=m*d-o;for(let x=0;x<c;x++){const y=x*u-r;p.push(y,-_,0),v.push(0,0,1),g.push(x/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const x=_+c*m,y=_+c*(m+1),E=_+1+c*(m+1),S=_+1+c*m;f.push(x,y,S),f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.width,e.height,e.widthSegments,e.heightSegments)}}var ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,av=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,xv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_v=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Jv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ry=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,oy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ly=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,my=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ry=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ky=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ex=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,px=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ex=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ax=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Px=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ix=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ux=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ox=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:ov,alphahash_pars_fragment:av,alphamap_fragment:lv,alphamap_pars_fragment:cv,alphatest_fragment:hv,alphatest_pars_fragment:uv,aomap_fragment:dv,aomap_pars_fragment:fv,batching_pars_vertex:pv,batching_vertex:mv,begin_vertex:gv,beginnormal_vertex:vv,bsdfs:yv,iridescence_fragment:xv,bumpmap_pars_fragment:_v,clipping_planes_fragment:bv,clipping_planes_pars_fragment:Mv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:wv,color_fragment:Tv,color_pars_fragment:Ev,color_pars_vertex:Av,color_vertex:Rv,common:Cv,cube_uv_reflection_fragment:Lv,defaultnormal_vertex:Pv,displacementmap_pars_vertex:Iv,displacementmap_vertex:Dv,emissivemap_fragment:Nv,emissivemap_pars_fragment:Uv,colorspace_fragment:kv,colorspace_pars_fragment:Ov,envmap_fragment:Fv,envmap_common_pars_fragment:Bv,envmap_pars_fragment:zv,envmap_pars_vertex:Vv,envmap_physical_pars_fragment:Jv,envmap_vertex:Hv,fog_vertex:Gv,fog_pars_vertex:Wv,fog_fragment:$v,fog_pars_fragment:Xv,gradientmap_pars_fragment:qv,lightmap_pars_fragment:Kv,lights_lambert_fragment:Yv,lights_lambert_pars_fragment:jv,lights_pars_begin:Zv,lights_toon_fragment:Qv,lights_toon_pars_fragment:ey,lights_phong_fragment:ty,lights_phong_pars_fragment:ny,lights_physical_fragment:iy,lights_physical_pars_fragment:sy,lights_fragment_begin:ry,lights_fragment_maps:oy,lights_fragment_end:ay,logdepthbuf_fragment:ly,logdepthbuf_pars_fragment:cy,logdepthbuf_pars_vertex:hy,logdepthbuf_vertex:uy,map_fragment:dy,map_pars_fragment:fy,map_particle_fragment:py,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:vy,morphinstance_vertex:yy,morphcolor_vertex:xy,morphnormal_vertex:_y,morphtarget_pars_vertex:by,morphtarget_vertex:My,normal_fragment_begin:Sy,normal_fragment_maps:wy,normal_pars_fragment:Ty,normal_pars_vertex:Ey,normal_vertex:Ay,normalmap_pars_fragment:Ry,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Ly,clearcoat_pars_fragment:Py,iridescence_pars_fragment:Iy,opaque_fragment:Dy,packing:Ny,premultiplied_alpha_fragment:Uy,project_vertex:ky,dithering_fragment:Oy,dithering_pars_fragment:Fy,roughnessmap_fragment:By,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:Vy,shadowmap_pars_vertex:Hy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Wy,skinbase_vertex:$y,skinning_pars_vertex:Xy,skinning_vertex:qy,skinnormal_vertex:Ky,specularmap_fragment:Yy,specularmap_pars_fragment:jy,tonemapping_fragment:Zy,tonemapping_pars_fragment:Jy,transmission_fragment:Qy,transmission_pars_fragment:ex,uv_pars_fragment:tx,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ox,backgroundCube_vert:ax,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:dx,distanceRGBA_vert:fx,distanceRGBA_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:vx,linedashed_frag:yx,meshbasic_vert:xx,meshbasic_frag:_x,meshlambert_vert:bx,meshlambert_frag:Mx,meshmatcap_vert:Sx,meshmatcap_frag:wx,meshnormal_vert:Tx,meshnormal_frag:Ex,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Lx,meshtoon_vert:Px,meshtoon_frag:Ix,points_vert:Dx,points_frag:Nx,shadow_vert:Ux,shadow_frag:kx,sprite_vert:Ox,sprite_frag:Fx},xe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},pi={basic:{uniforms:pn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:pn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:pn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:pn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:pn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:pn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:pn([xe.points,xe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:pn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:pn([xe.common,xe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:pn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:pn([xe.sprite,xe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:pn([xe.common,xe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:pn([xe.lights,xe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};pi.physical={uniforms:pn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Wa={r:0,b:0,g:0},vs=new ui,Bx=new Xe;function zx(s,e,t,n,i,r,o){const a=new Oe(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const y=p(_);y===null?m(a,l):y&&y.isColor&&(m(y,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,x){const y=p(x);y&&(y.isCubeTexture||y.mapping===Gl)?(h===void 0&&(h=new $e(new $n(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Vr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vs.copy(x.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(vs)),h.material.toneMapped=at.getTransfer(y.colorSpace)!==Mt,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $e(new Xn(2,2),new vi({name:"BackgroundMaterial",uniforms:Vr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=at.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(Wa,Wp(s)),n.buffers.color.setClear(Wa.r,Wa.g,Wa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:g}}function Vx(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(b,I,O,P,k){let W=!1;const V=u(P,O,I);r!==V&&(r=V,c(r.object)),W=f(b,P,O,k),W&&p(b,P,O,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(b,I,O,P),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,I,O){const P=O.wireframe===!0;let k=n[b.id];k===void 0&&(k={},n[b.id]=k);let W=k[I.id];W===void 0&&(W={},k[I.id]=W);let V=W[P];return V===void 0&&(V=d(l()),W[P]=V),V}function d(b){const I=[],O=[],P=[];for(let k=0;k<t;k++)I[k]=0,O[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:P,object:b,attributes:{},index:null}}function f(b,I,O,P){const k=r.attributes,W=I.attributes;let V=0;const Z=O.getAttributes();for(const G in Z)if(Z[G].location>=0){const j=k[G];let oe=W[G];if(oe===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),j===void 0||j.attribute!==oe||oe&&j.data!==oe.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function p(b,I,O,P){const k={},W=I.attributes;let V=0;const Z=O.getAttributes();for(const G in Z)if(Z[G].location>=0){let j=W[G];j===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(j=b.instanceColor));const oe={};oe.attribute=j,j&&j.data&&(oe.data=j.data),k[G]=oe,V++}r.attributes=k,r.attributesNum=V,r.index=P}function v(){const b=r.newAttributes;for(let I=0,O=b.length;I<O;I++)b[I]=0}function g(b){m(b,0)}function m(b,I){const O=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;O[b]=1,P[b]===0&&(s.enableVertexAttribArray(b),P[b]=1),k[b]!==I&&(s.vertexAttribDivisor(b,I),k[b]=I)}function _(){const b=r.newAttributes,I=r.enabledAttributes;for(let O=0,P=I.length;O<P;O++)I[O]!==b[O]&&(s.disableVertexAttribArray(O),I[O]=0)}function x(b,I,O,P,k,W,V){V===!0?s.vertexAttribIPointer(b,I,O,k,W):s.vertexAttribPointer(b,I,O,P,k,W)}function y(b,I,O,P){v();const k=P.attributes,W=O.getAttributes(),V=I.defaultAttributeValues;for(const Z in W){const G=W[Z];if(G.location>=0){let Q=k[Z];if(Q===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){const j=Q.normalized,oe=Q.itemSize,Me=e.get(Q);if(Me===void 0)continue;const Pe=Me.buffer,q=Me.type,ee=Me.bytesPerElement,ve=q===s.INT||q===s.UNSIGNED_INT||Q.gpuType===Tu;if(Q.isInterleavedBufferAttribute){const ie=Q.data,Le=ie.stride,Ie=Q.offset;if(ie.isInstancedInterleavedBuffer){for(let Ue=0;Ue<G.locationSize;Ue++)m(G.location+Ue,ie.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ue=0;Ue<G.locationSize;Ue++)g(G.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let Ue=0;Ue<G.locationSize;Ue++)x(G.location+Ue,oe/G.locationSize,q,j,Le*ee,(Ie+oe/G.locationSize*Ue)*ee,ve)}else{if(Q.isInstancedBufferAttribute){for(let ie=0;ie<G.locationSize;ie++)m(G.location+ie,Q.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ie=0;ie<G.locationSize;ie++)g(G.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Pe);for(let ie=0;ie<G.locationSize;ie++)x(G.location+ie,oe/G.locationSize,q,j,oe*ee,oe/G.locationSize*ie*ee,ve)}}else if(V!==void 0){const j=V[Z];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(G.location,j);break;case 3:s.vertexAttrib3fv(G.location,j);break;case 4:s.vertexAttrib4fv(G.location,j);break;default:s.vertexAttrib1fv(G.location,j)}}}}_()}function E(){C();for(const b in n){const I=n[b];for(const O in I){const P=I[O];for(const k in P)h(P[k].object),delete P[k];delete I[O]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const O in I){const P=I[O];for(const k in P)h(P[k].object),delete P[k];delete I[O]}delete n[b.id]}function T(b){for(const I in n){const O=n[I];if(O[b.id]===void 0)continue;const P=O[b.id];for(const k in P)h(P[k].object),delete P[k];delete O[b.id]}}function C(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Hx(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Gx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Wn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===xa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Vi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ai&&!C)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:E,maxSamples:S}}function Wx(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new ws,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const _=r?0:n,x=_*4;let y=m.clippingState||null;l.value=y,y=h(p,d,x,f);for(let E=0;E!==x;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=f;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function $x(s){let e=new WeakMap;function t(o,a){return a===Sh?o.mapping=kr:a===wh&&(o.mapping=Or),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sh||a===wh)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new nv(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Uu extends Xp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const vr=4,kd=[.125,.215,.35,.446,.526,.582],As=20,Ac=new Uu,Od=new Oe;let Rc=null,Cc=0,Lc=0,Pc=!1;const Ts=(1+Math.sqrt(5))/2,or=1/Ts,Fd=[new R(-Ts,or,0),new R(Ts,or,0),new R(-or,0,Ts),new R(or,0,Ts),new R(0,Ts,-or),new R(0,Ts,or),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Bd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rc,Cc,Lc),this._renderer.xr.enabled=Pc,e.scissorTest=!1,$a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kr||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:xa,format:Wn,colorSpace:xn,depthBuffer:!1},i=zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xx(r)),this._blurMaterial=qx(r,e,t)}return i}_compileMaterial(e){const t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Ac)}_sceneToCubeUV(e,t,n,i){const a=new mn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Od),h.toneMapping=ls,h.autoClear=!1;const f=new Ht({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),p=new $e(new $n,f);let v=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(Od),v=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const x=this._cubeSize;$a(i,_*x,m>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===kr||e.mapping===Or;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;$a(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ac)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fd[(i-r-1)%Fd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new $e(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*As-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):As;g>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${As}`);const m=[];let _=0;for(let T=0;T<As;++T){const C=T/v,M=Math.exp(-C*C/2);m.push(M),T===0?_+=M:T<g&&(_+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;const y=this._sizeLods[i],E=3*y*(i>x-vr?i-x+vr:0),S=4*(this._cubeSize-y);$a(t,E,S,3*y,2*y),l.setRenderTarget(t),l.render(u,Ac)}}function Xx(s){const e=[],t=[],n=[];let i=s;const r=s-vr+1+kd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-vr?l=kd[o-s+vr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*f),x=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let S=0;S<f;S++){const T=S%3*2/3-1,C=S>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];_.set(M,v*p*S),x.set(d,g*p*S);const b=[S,S,S,S,S,S];y.set(b,m*p*S)}const E=new Tt;E.setAttribute("position",new Wt(_,v)),E.setAttribute("uv",new Wt(x,g)),E.setAttribute("faceIndex",new Wt(y,m)),e.push(E),i>vr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zd(s,e,t){const n=new Vs(s,e,t);return n.texture.mapping=Gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $a(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function qx(s,e,t){const n=new Float32Array(As),i=new R(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Vd(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Hd(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function ku(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Kx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sh||l===wh,h=l===kr||l===Or;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Bd(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Bd(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Yx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ko("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jx(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);for(const p in d.morphAttributes){const v=d.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)e.remove(v[g])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const p in f){const v=f[p];for(let g=0,m=v.length;g<m;g++)e.update(v[g],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let x=0,y=_.length;x<y;x+=3){const E=_[x+0],S=_[x+1],T=_[x+2];d.push(E,S,S,T,T,E)}}else if(p!==void 0){const _=p.array;v=p.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const E=x+0,S=x+1,T=x+2;d.push(E,S,S,T,T,E)}}else return;const g=new(Fp(d)?Gp:El)(d,1);g.version=v;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Zx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,v){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*v[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jx(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Qx(s,e,t){const n=new WeakMap,i=new ft;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const S=new Float32Array(y*E*4*u),T=new zp(S,y,E,u);T.type=ai,T.needsUpdate=!0;const C=x*4;for(let b=0;b<u;b++){const I=g[b],O=m[b],P=_[b],k=y*E*4*b;for(let W=0;W<I.count;W++){const V=W*C;f===!0&&(i.fromBufferAttribute(I,W),S[k+V+0]=i.x,S[k+V+1]=i.y,S[k+V+2]=i.z,S[k+V+3]=0),p===!0&&(i.fromBufferAttribute(O,W),S[k+V+4]=i.x,S[k+V+5]=i.y,S[k+V+6]=i.z,S[k+V+7]=0),v===!0&&(i.fromBufferAttribute(P,W),S[k+V+8]=i.x,S[k+V+9]=i.y,S[k+V+10]=i.z,S[k+V+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new de(y,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function e_(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Yp extends qt{constructor(e,t,n,i,r,o,a,l,c,h=Sr){if(h!==Sr&&h!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Sr&&(n=zs),n===void 0&&h===Br&&(n=Fr),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const jp=new qt,Gd=new Yp(1,1),Zp=new zp,Jp=new Vg,Qp=new qp,Wd=[],$d=[],Xd=new Float32Array(16),qd=new Float32Array(9),Kd=new Float32Array(4);function io(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Wd[i];if(r===void 0&&(r=new Float32Array(i),Wd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Xl(s,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function t_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function n_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function i_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function s_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function r_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;Kd.set(n),s.uniformMatrix2fv(this.addr,!1,Kd),Yt(t,n)}}function o_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;qd.set(n),s.uniformMatrix3fv(this.addr,!1,qd),Yt(t,n)}}function a_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;Xd.set(n),s.uniformMatrix4fv(this.addr,!1,Xd),Yt(t,n)}}function l_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function c_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function h_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function u_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function d_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function f_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function p_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function m_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function g_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Gd.compareFunction=Op,r=Gd):r=jp,t.setTexture2D(e||r,i)}function v_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Jp,i)}function y_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Qp,i)}function x_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Zp,i)}function __(s){switch(s){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return x_}}function b_(s,e){s.uniform1fv(this.addr,e)}function M_(s,e){const t=io(e,this.size,2);s.uniform2fv(this.addr,t)}function S_(s,e){const t=io(e,this.size,3);s.uniform3fv(this.addr,t)}function w_(s,e){const t=io(e,this.size,4);s.uniform4fv(this.addr,t)}function T_(s,e){const t=io(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function E_(s,e){const t=io(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function A_(s,e){const t=io(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function R_(s,e){s.uniform1iv(this.addr,e)}function C_(s,e){s.uniform2iv(this.addr,e)}function L_(s,e){s.uniform3iv(this.addr,e)}function P_(s,e){s.uniform4iv(this.addr,e)}function I_(s,e){s.uniform1uiv(this.addr,e)}function D_(s,e){s.uniform2uiv(this.addr,e)}function N_(s,e){s.uniform3uiv(this.addr,e)}function U_(s,e){s.uniform4uiv(this.addr,e)}function k_(s,e,t){const n=this.cache,i=e.length,r=Xl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||jp,r[o])}function O_(s,e,t){const n=this.cache,i=e.length,r=Xl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Jp,r[o])}function F_(s,e,t){const n=this.cache,i=e.length,r=Xl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Qp,r[o])}function B_(s,e,t){const n=this.cache,i=e.length,r=Xl(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Zp,r[o])}function z_(s){switch(s){case 5126:return b_;case 35664:return M_;case 35665:return S_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return L_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return D_;case 36295:return N_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return B_}}class V_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=__(t.type)}}class H_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z_(t.type)}}class G_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function Yd(s,e){s.seq.push(e),s.map[e.id]=e}function W_(s,e,t){const n=s.name,i=n.length;for(Ic.lastIndex=0;;){const r=Ic.exec(n),o=Ic.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Yd(t,c===void 0?new V_(a,s,e):new H_(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new G_(a),Yd(t,u)),t=u}}}class bl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);W_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function jd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const $_=37297;let X_=0;function q_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Zd=new et;function K_(s){at._getMatrix(Zd,at.workingColorSpace,s);const e=`mat3( ${Zd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case Wl:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Jd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+q_(s.getShaderSource(e),o)}else return i}function Y_(s,e){const t=K_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j_(s,e){let t;switch(e){case J0:t="Linear";break;case Q0:t="Reinhard";break;case eg:t="Cineon";break;case wp:t="ACESFilmic";break;case ng:t="AgX";break;case ig:t="Neutral";break;case tg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xa=new R;function Z_(){at.getLuminanceCoefficients(Xa);const s=Xa.x.toFixed(4),e=Xa.y.toFixed(4),t=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Q_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function eb(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Oo(s){return s!==""}function Qd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ef(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(s){return s.replace(tb,ib)}const nb=new Map;function ib(s,e){let t=nt[e];if(t===void 0){const n=nb.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qh(t)}const sb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(s){return s.replace(sb,rb)}function rb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function nf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ob(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function ab(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case kr:case Or:e="ENVMAP_TYPE_CUBE";break;case Gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Or:e="ENVMAP_MODE_REFRACTION";break}return e}function cb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case wu:e="ENVMAP_BLENDING_MULTIPLY";break;case j0:e="ENVMAP_BLENDING_MIX";break;case Z0:e="ENVMAP_BLENDING_ADD";break}return e}function hb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ub(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ob(t),c=ab(t),h=lb(t),u=cb(t),d=hb(t),f=J_(t),p=Q_(r),v=i.createProgram();let g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Oo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Oo).join(`
`),m.length>0&&(m+=`
`)):(g=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),m=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?nt.tonemapping_pars_fragment:"",t.toneMapping!==ls?j_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),Z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Qh(o),o=Qd(o,t),o=ef(o,t),a=Qh(a),a=Qd(a,t),a=ef(a,t),o=tf(o),a=tf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=_+g+o,y=_+m+a,E=jd(i,i.VERTEX_SHADER,x),S=jd(i,i.FRAGMENT_SHADER,y);i.attachShader(v,E),i.attachShader(v,S),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(I){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(v).trim(),P=i.getShaderInfoLog(E).trim(),k=i.getShaderInfoLog(S).trim();let W=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,S);else{const Z=Jd(i,E,"vertex"),G=Jd(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+Z+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||k==="")&&(V=!1);V&&(I.diagnostics={runnable:W,programLog:O,vertexShader:{log:P,prefix:g},fragmentShader:{log:k,prefix:m}})}i.deleteShader(E),i.deleteShader(S),C=new bl(i,v),M=eb(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,$_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=S,this}let db=0;class fb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new pb(e),t.set(e,n)),n}}class pb{constructor(e){this.id=db++,this.code=e,this.usedTimes=0}}function mb(s,e,t,n,i,r,o){const a=new Vp,l=new fb,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,I,O,P){const k=O.fog,W=P.geometry,V=M.isMeshStandardMaterial?O.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),G=Z&&Z.mapping===Gl?Z.image.height:null,Q=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const j=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oe=j!==void 0?j.length:0;let Me=0;W.morphAttributes.position!==void 0&&(Me=1),W.morphAttributes.normal!==void 0&&(Me=2),W.morphAttributes.color!==void 0&&(Me=3);let Pe,q,ee,ve;if(Q){const xt=pi[Q];Pe=xt.vertexShader,q=xt.fragmentShader}else Pe=M.vertexShader,q=M.fragmentShader,l.update(M),ee=l.getVertexShaderID(M),ve=l.getFragmentShaderID(M);const ie=s.getRenderTarget(),Le=s.state.buffers.depth.getReversed(),Ie=P.isInstancedMesh===!0,Ue=P.isBatchedMesh===!0,je=!!M.map,re=!!M.matcap,he=!!Z,D=!!M.aoMap,ke=!!M.lightMap,ue=!!M.bumpMap,Ae=!!M.normalMap,me=!!M.displacementMap,He=!!M.emissiveMap,Ee=!!M.metalnessMap,L=!!M.roughnessMap,w=M.anisotropy>0,H=M.clearcoat>0,J=M.dispersion>0,ae=M.iridescence>0,Y=M.sheen>0,ye=M.transmission>0,ne=w&&!!M.anisotropyMap,Se=H&&!!M.clearcoatMap,it=H&&!!M.clearcoatNormalMap,fe=H&&!!M.clearcoatRoughnessMap,Ce=ae&&!!M.iridescenceMap,We=ae&&!!M.iridescenceThicknessMap,Ge=Y&&!!M.sheenColorMap,Re=Y&&!!M.sheenRoughnessMap,Te=!!M.specularMap,De=!!M.specularColorMap,Ye=!!M.specularIntensityMap,F=ye&&!!M.transmissionMap,ge=ye&&!!M.thicknessMap,K=!!M.gradientMap,te=!!M.alphaMap,_e=M.alphaTest>0,be=!!M.alphaHash,qe=!!M.extensions;let It=ls;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(It=s.toneMapping);const ln={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Pe,fragmentShader:q,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:ve,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ue,batchingColor:Ue&&P._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,instancingMorph:Ie&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:xn,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:re,envMap:he,envMapMode:he&&Z.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:ke,bumpMap:ue,normalMap:Ae,displacementMap:d&&me,emissiveMap:He,normalMapObjectSpace:Ae&&M.normalMapType===cg,normalMapTangentSpace:Ae&&M.normalMapType===Iu,metalnessMap:Ee,roughnessMap:L,anisotropy:w,anisotropyMap:ne,clearcoat:H,clearcoatMap:Se,clearcoatNormalMap:it,clearcoatRoughnessMap:fe,dispersion:J,iridescence:ae,iridescenceMap:Ce,iridescenceThicknessMap:We,sheen:Y,sheenColorMap:Ge,sheenRoughnessMap:Re,specularMap:Te,specularColorMap:De,specularIntensityMap:Ye,transmission:ye,transmissionMap:F,thicknessMap:ge,gradientMap:K,opaque:M.transparent===!1&&M.blending===Mr&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:_e,alphaHash:be,combine:M.combine,mapUv:je&&v(M.map.channel),aoMapUv:D&&v(M.aoMap.channel),lightMapUv:ke&&v(M.lightMap.channel),bumpMapUv:ue&&v(M.bumpMap.channel),normalMapUv:Ae&&v(M.normalMap.channel),displacementMapUv:me&&v(M.displacementMap.channel),emissiveMapUv:He&&v(M.emissiveMap.channel),metalnessMapUv:Ee&&v(M.metalnessMap.channel),roughnessMapUv:L&&v(M.roughnessMap.channel),anisotropyMapUv:ne&&v(M.anisotropyMap.channel),clearcoatMapUv:Se&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:it&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:We&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(M.sheenRoughnessMap.channel),specularMapUv:Te&&v(M.specularMap.channel),specularColorMapUv:De&&v(M.specularColorMap.channel),specularIntensityMapUv:Ye&&v(M.specularIntensityMap.channel),transmissionMapUv:F&&v(M.transmissionMap.channel),thicknessMapUv:ge&&v(M.thicknessMap.channel),alphaMapUv:te&&v(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ae||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!W.attributes.uv&&(je||te),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Le,skinning:P.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Me,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===Mt,decodeVideoTextureEmissive:He&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===Mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Tn,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&M.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ln.vertexUv1s=c.has(1),ln.vertexUv2s=c.has(2),ln.vertexUv3s=c.has(3),c.clear(),ln}function m(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(_(b,M),x(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const b=p[M.type];let I;if(b){const O=pi[b];I=$p.clone(O.uniforms)}else I=M.uniforms;return I}function E(M,b){let I;for(let O=0,P=h.length;O<P;O++){const k=h[O];if(k.cacheKey===b){I=k,++I.usedTimes;break}}return I===void 0&&(I=new ub(s,b,M,r),h.push(I)),I}function S(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function gb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function vb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function sf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function rf(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,p,v,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),e++,m}function a(u,d,f,p,v,g){const m=o(u,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,p,v,g){const m=o(u,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||vb),n.length>1&&n.sort(d||sf),i.length>1&&i.sort(d||sf)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function yb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new rf,s.set(n,[o])):i>=r.length?(o=new rf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function xb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Oe};break;case"SpotLight":t={position:new R,direction:new R,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function _b(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let bb=0;function Mb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Sb(s){const e=new xb,t=_b(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new Xe,o=new Xe;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,_=0,x=0,y=0,E=0,S=0,T=0;c.sort(Mb);for(let M=0,b=c.length;M<b;M++){const I=c[M],O=I.color,P=I.intensity,k=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*P,u+=O.g*P,d+=O.b*P;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],P);T++}else if(I.isDirectionalLight){const V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Z=I.shadow,G=t.get(I);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=V,f++}else if(I.isSpotLight){const V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(O).multiplyScalar(P),V.distance=k,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[v]=V;const Z=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,Z.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[v]=Z.matrix,I.castShadow){const G=t.get(I);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=W,y++}v++}else if(I.isRectAreaLight){const V=e.get(I);V.color.copy(O).multiplyScalar(P),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=V,g++}else if(I.isPointLight){const V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){const Z=I.shadow,G=t.get(I);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=I.shadow.matrix,x++}n.point[p]=V,p++}else if(I.isHemisphereLight){const V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(P),V.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[m]=V,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==_||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==E||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=f,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=_,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=E,C.numLightProbes=T,n.version=bb++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const x=c[m];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function of(s){const e=new Sb(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function wb(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new of(s),e.set(i,[a])):r>=o.length?(a=new of(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Tb extends jn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ag,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Eb extends jn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cb(s,e,t){let n=new Nu;const i=new de,r=new de,o=new ft,a=new Tb({depthPacking:lg}),l=new Eb,c={},h=t.maxTextureSize,u={[zi]:dn,[dn]:zi,[Tn]:Tn},d=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Ab,fragmentShader:Rb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Tt;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new $e(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let m=this.type;this.render=function(S,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const M=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(as),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const P=m!==Pi&&this.type===Pi,k=m===Pi&&this.type!==Pi;for(let W=0,V=S.length;W<V;W++){const Z=S[W],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const Q=G.getFrameExtents();if(i.multiply(Q),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,G.mapSize.y=r.y)),G.map===null||P===!0||k===!0){const oe=this.type!==Pi?{minFilter:yn,magFilter:yn}:{};G.map!==null&&G.map.dispose(),G.map=new Vs(i.x,i.y,oe),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const j=G.getViewportCount();for(let oe=0;oe<j;oe++){const Me=G.getViewport(oe);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),O.viewport(o),G.updateMatrices(Z,oe),n=G.getFrustum(),y(T,C,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Pi&&_(G,C),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,b,I)};function _(S,T){const C=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Vs(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,C,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,C,f,v,null)}function x(S,T,C,M){let b=null;const I=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=b.uuid,P=T.uuid;let k=c[O];k===void 0&&(k={},c[O]=k);let W=k[P];W===void 0&&(W=b.clone(),k[P]=W,T.addEventListener("dispose",E)),b=W}if(b.visible=T.visible,b.wireframe=T.wireframe,M===Pi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=s.properties.get(b);O.light=C}return b}function y(S,T,C,M,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Pi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const P=e.update(S),k=S.material;if(Array.isArray(k)){const W=P.groups;for(let V=0,Z=W.length;V<Z;V++){const G=W[V],Q=k[G.materialIndex];if(Q&&Q.visible){const j=x(S,Q,M,b);S.onBeforeShadow(s,S,T,C,P,j,G),s.renderBufferDirect(C,null,P,j,S,G),S.onAfterShadow(s,S,T,C,P,j,G)}}}else if(k.visible){const W=x(S,k,M,b);S.onBeforeShadow(s,S,T,C,P,W,null),s.renderBufferDirect(C,null,P,W,S,null),S.onAfterShadow(s,S,T,C,P,W,null)}}const O=S.children;for(let P=0,k=O.length;P<k;P++)y(O[P],T,C,M,b)}function E(S){S.target.removeEventListener("dispose",E);for(const C in c){const M=c[C],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const Lb={[gh]:vh,[yh]:bh,[xh]:Mh,[Ur]:_h,[vh]:gh,[bh]:yh,[Mh]:xh,[_h]:Ur};function Pb(s,e){function t(){let F=!1;const ge=new ft;let K=null;const te=new ft(0,0,0,0);return{setMask:function(_e){K!==_e&&!F&&(s.colorMask(_e,_e,_e,_e),K=_e)},setLocked:function(_e){F=_e},setClear:function(_e,be,qe,It,ln){ln===!0&&(_e*=It,be*=It,qe*=It),ge.set(_e,be,qe,It),te.equals(ge)===!1&&(s.clearColor(_e,be,qe,It),te.copy(ge))},reset:function(){F=!1,K=null,te.set(-1,0,0,0)}}}function n(){let F=!1,ge=!1,K=null,te=null,_e=null;return{setReversed:function(be){if(ge!==be){const qe=e.get("EXT_clip_control");ge?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const It=_e;_e=null,this.setClear(It)}ge=be},getReversed:function(){return ge},setTest:function(be){be?ie(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(be){K!==be&&!F&&(s.depthMask(be),K=be)},setFunc:function(be){if(ge&&(be=Lb[be]),te!==be){switch(be){case gh:s.depthFunc(s.NEVER);break;case vh:s.depthFunc(s.ALWAYS);break;case yh:s.depthFunc(s.LESS);break;case Ur:s.depthFunc(s.LEQUAL);break;case xh:s.depthFunc(s.EQUAL);break;case _h:s.depthFunc(s.GEQUAL);break;case bh:s.depthFunc(s.GREATER);break;case Mh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}te=be}},setLocked:function(be){F=be},setClear:function(be){_e!==be&&(ge&&(be=1-be),s.clearDepth(be),_e=be)},reset:function(){F=!1,K=null,te=null,_e=null,ge=!1}}}function i(){let F=!1,ge=null,K=null,te=null,_e=null,be=null,qe=null,It=null,ln=null;return{setTest:function(xt){F||(xt?ie(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(xt){ge!==xt&&!F&&(s.stencilMask(xt),ge=xt)},setFunc:function(xt,Zn,Si){(K!==xt||te!==Zn||_e!==Si)&&(s.stencilFunc(xt,Zn,Si),K=xt,te=Zn,_e=Si)},setOp:function(xt,Zn,Si){(be!==xt||qe!==Zn||It!==Si)&&(s.stencilOp(xt,Zn,Si),be=xt,qe=Zn,It=Si)},setLocked:function(xt){F=xt},setClear:function(xt){ln!==xt&&(s.clearStencil(xt),ln=xt)},reset:function(){F=!1,ge=null,K=null,te=null,_e=null,be=null,qe=null,It=null,ln=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,_=null,x=null,y=null,E=null,S=null,T=new Oe(0,0,0),C=0,M=!1,b=null,I=null,O=null,P=null,k=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Z>=2);let Q=null,j={};const oe=s.getParameter(s.SCISSOR_BOX),Me=s.getParameter(s.VIEWPORT),Pe=new ft().fromArray(oe),q=new ft().fromArray(Me);function ee(F,ge,K,te){const _e=new Uint8Array(4),be=s.createTexture();s.bindTexture(F,be),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<K;qe++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(ge+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return be}const ve={};ve[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(Ur),ue(!1),Ae(od),ie(s.CULL_FACE),D(as);function ie(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Le(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Ie(F,ge){return u[F]!==ge?(s.bindFramebuffer(F,ge),u[F]=ge,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ue(F,ge){let K=f,te=!1;if(F){K=d.get(ge),K===void 0&&(K=[],d.set(ge,K));const _e=F.textures;if(K.length!==_e.length||K[0]!==s.COLOR_ATTACHMENT0){for(let be=0,qe=_e.length;be<qe;be++)K[be]=s.COLOR_ATTACHMENT0+be;K.length=_e.length,te=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,te=!0);te&&s.drawBuffers(K)}function je(F){return p!==F?(s.useProgram(F),p=F,!0):!1}const re={[Es]:s.FUNC_ADD,[D0]:s.FUNC_SUBTRACT,[N0]:s.FUNC_REVERSE_SUBTRACT};re[U0]=s.MIN,re[k0]=s.MAX;const he={[O0]:s.ZERO,[F0]:s.ONE,[B0]:s.SRC_COLOR,[ph]:s.SRC_ALPHA,[$0]:s.SRC_ALPHA_SATURATE,[G0]:s.DST_COLOR,[V0]:s.DST_ALPHA,[z0]:s.ONE_MINUS_SRC_COLOR,[mh]:s.ONE_MINUS_SRC_ALPHA,[W0]:s.ONE_MINUS_DST_COLOR,[H0]:s.ONE_MINUS_DST_ALPHA,[X0]:s.CONSTANT_COLOR,[q0]:s.ONE_MINUS_CONSTANT_COLOR,[K0]:s.CONSTANT_ALPHA,[Y0]:s.ONE_MINUS_CONSTANT_ALPHA};function D(F,ge,K,te,_e,be,qe,It,ln,xt){if(F===as){v===!0&&(Le(s.BLEND),v=!1);return}if(v===!1&&(ie(s.BLEND),v=!0),F!==I0){if(F!==g||xt!==M){if((m!==Es||y!==Es)&&(s.blendEquation(s.FUNC_ADD),m=Es,y=Es),xt)switch(F){case Mr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fh:s.blendFunc(s.ONE,s.ONE);break;case ad:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ld:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ad:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ld:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,x=null,E=null,S=null,T.set(0,0,0),C=0,g=F,M=xt}return}_e=_e||ge,be=be||K,qe=qe||te,(ge!==m||_e!==y)&&(s.blendEquationSeparate(re[ge],re[_e]),m=ge,y=_e),(K!==_||te!==x||be!==E||qe!==S)&&(s.blendFuncSeparate(he[K],he[te],he[be],he[qe]),_=K,x=te,E=be,S=qe),(It.equals(T)===!1||ln!==C)&&(s.blendColor(It.r,It.g,It.b,ln),T.copy(It),C=ln),g=F,M=!1}function ke(F,ge){F.side===Tn?Le(s.CULL_FACE):ie(s.CULL_FACE);let K=F.side===dn;ge&&(K=!K),ue(K),F.blending===Mr&&F.transparent===!1?D(as):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const te=F.stencilWrite;a.setTest(te),te&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),He(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function ue(F){b!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),b=F)}function Ae(F){F!==L0?(ie(s.CULL_FACE),F!==I&&(F===od?s.cullFace(s.BACK):F===P0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),I=F}function me(F){F!==O&&(V&&s.lineWidth(F),O=F)}function He(F,ge,K){F?(ie(s.POLYGON_OFFSET_FILL),(P!==ge||k!==K)&&(s.polygonOffset(ge,K),P=ge,k=K)):Le(s.POLYGON_OFFSET_FILL)}function Ee(F){F?ie(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function L(F){F===void 0&&(F=s.TEXTURE0+W-1),Q!==F&&(s.activeTexture(F),Q=F)}function w(F,ge,K){K===void 0&&(Q===null?K=s.TEXTURE0+W-1:K=Q);let te=j[K];te===void 0&&(te={type:void 0,texture:void 0},j[K]=te),(te.type!==F||te.texture!==ge)&&(Q!==K&&(s.activeTexture(K),Q=K),s.bindTexture(F,ge||ve[F]),te.type=F,te.texture=ge)}function H(){const F=j[Q];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ge(F){Pe.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Pe.copy(F))}function Re(F){q.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function Te(F,ge){let K=c.get(ge);K===void 0&&(K=new WeakMap,c.set(ge,K));let te=K.get(F);te===void 0&&(te=s.getUniformBlockIndex(ge,F.name),K.set(F,te))}function De(F,ge){const te=c.get(ge).get(F);l.get(ge)!==te&&(s.uniformBlockBinding(ge,te,F.__bindingPointIndex),l.set(ge,te))}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,j={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,_=null,x=null,y=null,E=null,S=null,T=new Oe(0,0,0),C=0,M=!1,b=null,I=null,O=null,P=null,k=null,Pe.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Le,bindFramebuffer:Ie,drawBuffers:Ue,useProgram:je,setBlending:D,setMaterial:ke,setFlipSided:ue,setCullFace:Ae,setLineWidth:me,setPolygonOffset:He,setScissorTest:Ee,activeTexture:L,bindTexture:w,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:ae,texImage2D:Ce,texImage3D:We,updateUBOMapping:Te,uniformBlockBinding:De,texStorage2D:it,texStorage3D:fe,texSubImage2D:Y,texSubImage3D:ye,compressedTexSubImage2D:ne,compressedTexSubImage3D:Se,scissor:Ge,viewport:Re,reset:Ye}}function af(s,e,t,n){const i=Ib(n);switch(t){case Lp:return s*e;case Ip:return s*e;case Dp:return s*e*2;case Ru:return s*e/i.components*i.byteLength;case Cu:return s*e/i.components*i.byteLength;case Np:return s*e*2/i.components*i.byteLength;case Lu:return s*e*2/i.components*i.byteLength;case Pp:return s*e*3/i.components*i.byteLength;case Wn:return s*e*4/i.components*i.byteLength;case Pu:return s*e*4/i.components*i.byteLength;case gl:case vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yl:case xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Eh:case Rh:return Math.max(s,16)*Math.max(e,8)/4;case Th:case Ah:return Math.max(s,8)*Math.max(e,8)/2;case Ch:case Lh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ph:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case zh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $h:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _l:case Xh:case qh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Up:case Kh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Yh:case jh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ib(s){switch(s){case Vi:case Ap:return{byteLength:1,components:1};case ta:case Rp:case xa:return{byteLength:2,components:1};case Eu:case Au:return{byteLength:2,components:4};case zs:case Tu:case ai:return{byteLength:4,components:1};case Cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Db(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return f?new OffscreenCanvas(L,w):sa("canvas")}function v(L,w,H){let J=1;const ae=Ee(L);if((ae.width>H||ae.height>H)&&(J=H/Math.max(ae.width,ae.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Y=Math.floor(J*ae.width),ye=Math.floor(J*ae.height);u===void 0&&(u=p(Y,ye));const ne=w?p(Y,ye):u;return ne.width=Y,ne.height=ye,ne.getContext("2d").drawImage(L,0,0,Y,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Y+"x"+ye+")."),ne}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,w,H,J,ae=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=w;if(w===s.RED&&(H===s.FLOAT&&(Y=s.R32F),H===s.HALF_FLOAT&&(Y=s.R16F),H===s.UNSIGNED_BYTE&&(Y=s.R8)),w===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.R8UI),H===s.UNSIGNED_SHORT&&(Y=s.R16UI),H===s.UNSIGNED_INT&&(Y=s.R32UI),H===s.BYTE&&(Y=s.R8I),H===s.SHORT&&(Y=s.R16I),H===s.INT&&(Y=s.R32I)),w===s.RG&&(H===s.FLOAT&&(Y=s.RG32F),H===s.HALF_FLOAT&&(Y=s.RG16F),H===s.UNSIGNED_BYTE&&(Y=s.RG8)),w===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RG8UI),H===s.UNSIGNED_SHORT&&(Y=s.RG16UI),H===s.UNSIGNED_INT&&(Y=s.RG32UI),H===s.BYTE&&(Y=s.RG8I),H===s.SHORT&&(Y=s.RG16I),H===s.INT&&(Y=s.RG32I)),w===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),H===s.UNSIGNED_INT&&(Y=s.RGB32UI),H===s.BYTE&&(Y=s.RGB8I),H===s.SHORT&&(Y=s.RGB16I),H===s.INT&&(Y=s.RGB32I)),w===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),H===s.UNSIGNED_INT&&(Y=s.RGBA32UI),H===s.BYTE&&(Y=s.RGBA8I),H===s.SHORT&&(Y=s.RGBA16I),H===s.INT&&(Y=s.RGBA32I)),w===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),w===s.RGBA){const ye=ae?Wl:at.getTransfer(J);H===s.FLOAT&&(Y=s.RGBA32F),H===s.HALF_FLOAT&&(Y=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Y=ye===Mt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(L,w){let H;return L?w===null||w===zs||w===Fr?H=s.DEPTH24_STENCIL8:w===ai?H=s.DEPTH32F_STENCIL8:w===ta&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zs||w===Fr?H=s.DEPTH_COMPONENT24:w===ai?H=s.DEPTH_COMPONENT32F:w===ta&&(H=s.DEPTH_COMPONENT16),H}function E(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==yn&&L.minFilter!==In?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function S(L){const w=L.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function T(L){const w=L.target;w.removeEventListener("dispose",T),b(w)}function C(L){const w=n.get(L);if(w.__webglInit===void 0)return;const H=L.source,J=d.get(H);if(J){const ae=J[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(L),Object.keys(J).length===0&&d.delete(H)}n.remove(L)}function M(L){const w=n.get(L);s.deleteTexture(w.__webglTexture);const H=L.source,J=d.get(H);delete J[w.__cacheKey],o.memory.textures--}function b(L){const w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let ae=0;ae<w.__webglFramebuffer[J].length;ae++)s.deleteFramebuffer(w.__webglFramebuffer[J][ae]);else s.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)s.deleteFramebuffer(w.__webglFramebuffer[J]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=L.textures;for(let J=0,ae=H.length;J<ae;J++){const Y=n.get(H[J]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(L)}let I=0;function O(){I=0}function P(){const L=I;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),I+=1,L}function k(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function W(L,w){const H=n.get(L);if(L.isVideoTexture&&me(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,L,w);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+w)}function V(L,w){const H=n.get(L);if(L.version>0&&H.__version!==L.version){q(H,L,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+w)}function Z(L,w){const H=n.get(L);if(L.version>0&&H.__version!==L.version){q(H,L,w);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+w)}function G(L,w){const H=n.get(L);if(L.version>0&&H.__version!==L.version){ee(H,L,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+w)}const Q={[Un]:s.REPEAT,[ss]:s.CLAMP_TO_EDGE,[wl]:s.MIRRORED_REPEAT},j={[yn]:s.NEAREST,[Ep]:s.NEAREST_MIPMAP_NEAREST,[Uo]:s.NEAREST_MIPMAP_LINEAR,[In]:s.LINEAR,[ml]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},oe={[hg]:s.NEVER,[gg]:s.ALWAYS,[ug]:s.LESS,[Op]:s.LEQUAL,[dg]:s.EQUAL,[mg]:s.GEQUAL,[fg]:s.GREATER,[pg]:s.NOTEQUAL};function Me(L,w){if(w.type===ai&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===In||w.magFilter===ml||w.magFilter===Uo||w.magFilter===ki||w.minFilter===In||w.minFilter===ml||w.minFilter===Uo||w.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Q[w.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Q[w.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Q[w.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,j[w.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===yn||w.minFilter!==Uo&&w.minFilter!==ki||w.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Pe(L,w){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",S));const J=w.source;let ae=d.get(J);ae===void 0&&(ae={},d.set(J,ae));const Y=k(w);if(Y!==L.__cacheKey){ae[Y]===void 0&&(ae[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ae[Y].usedTimes++;const ye=ae[L.__cacheKey];ye!==void 0&&(ae[L.__cacheKey].usedTimes--,ye.usedTimes===0&&M(w)),L.__cacheKey=Y,L.__webglTexture=ae[Y].texture}return H}function q(L,w,H){let J=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=s.TEXTURE_3D);const ae=Pe(L,w),Y=w.source;t.bindTexture(J,L.__webglTexture,s.TEXTURE0+H);const ye=n.get(Y);if(Y.version!==ye.__version||ae===!0){t.activeTexture(s.TEXTURE0+H);const ne=at.getPrimaries(at.workingColorSpace),Se=w.colorSpace===Qi?null:at.getPrimaries(w.colorSpace),it=w.colorSpace===Qi||ne===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let fe=v(w.image,!1,i.maxTextureSize);fe=He(w,fe);const Ce=r.convert(w.format,w.colorSpace),We=r.convert(w.type);let Ge=x(w.internalFormat,Ce,We,w.colorSpace,w.isVideoTexture);Me(J,w);let Re;const Te=w.mipmaps,De=w.isVideoTexture!==!0,Ye=ye.__version===void 0||ae===!0,F=Y.dataReady,ge=E(w,fe);if(w.isDepthTexture)Ge=y(w.format===Br,w.type),Ye&&(De?t.texStorage2D(s.TEXTURE_2D,1,Ge,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,Ge,fe.width,fe.height,0,Ce,We,null));else if(w.isDataTexture)if(Te.length>0){De&&Ye&&t.texStorage2D(s.TEXTURE_2D,ge,Ge,Te[0].width,Te[0].height);for(let K=0,te=Te.length;K<te;K++)Re=Te[K],De?F&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Re.width,Re.height,Ce,We,Re.data):t.texImage2D(s.TEXTURE_2D,K,Ge,Re.width,Re.height,0,Ce,We,Re.data);w.generateMipmaps=!1}else De?(Ye&&t.texStorage2D(s.TEXTURE_2D,ge,Ge,fe.width,fe.height),F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe.width,fe.height,Ce,We,fe.data)):t.texImage2D(s.TEXTURE_2D,0,Ge,fe.width,fe.height,0,Ce,We,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){De&&Ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ge,Te[0].width,Te[0].height,fe.depth);for(let K=0,te=Te.length;K<te;K++)if(Re=Te[K],w.format!==Wn)if(Ce!==null)if(De){if(F)if(w.layerUpdates.size>0){const _e=af(Re.width,Re.height,w.format,w.type);for(const be of w.layerUpdates){const qe=Re.data.subarray(be*_e/Re.data.BYTES_PER_ELEMENT,(be+1)*_e/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,be,Re.width,Re.height,1,Ce,qe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Re.width,Re.height,fe.depth,Ce,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Ge,Re.width,Re.height,fe.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?F&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Re.width,Re.height,fe.depth,Ce,We,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,K,Ge,Re.width,Re.height,fe.depth,0,Ce,We,Re.data)}else{De&&Ye&&t.texStorage2D(s.TEXTURE_2D,ge,Ge,Te[0].width,Te[0].height);for(let K=0,te=Te.length;K<te;K++)Re=Te[K],w.format!==Wn?Ce!==null?De?F&&t.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Re.width,Re.height,Ce,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,K,Ge,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?F&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Re.width,Re.height,Ce,We,Re.data):t.texImage2D(s.TEXTURE_2D,K,Ge,Re.width,Re.height,0,Ce,We,Re.data)}else if(w.isDataArrayTexture)if(De){if(Ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ge,fe.width,fe.height,fe.depth),F)if(w.layerUpdates.size>0){const K=af(fe.width,fe.height,w.format,w.type);for(const te of w.layerUpdates){const _e=fe.data.subarray(te*K/fe.data.BYTES_PER_ELEMENT,(te+1)*K/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,fe.width,fe.height,1,Ce,We,_e)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,We,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ge,fe.width,fe.height,fe.depth,0,Ce,We,fe.data);else if(w.isData3DTexture)De?(Ye&&t.texStorage3D(s.TEXTURE_3D,ge,Ge,fe.width,fe.height,fe.depth),F&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,We,fe.data)):t.texImage3D(s.TEXTURE_3D,0,Ge,fe.width,fe.height,fe.depth,0,Ce,We,fe.data);else if(w.isFramebufferTexture){if(Ye)if(De)t.texStorage2D(s.TEXTURE_2D,ge,Ge,fe.width,fe.height);else{let K=fe.width,te=fe.height;for(let _e=0;_e<ge;_e++)t.texImage2D(s.TEXTURE_2D,_e,Ge,K,te,0,Ce,We,null),K>>=1,te>>=1}}else if(Te.length>0){if(De&&Ye){const K=Ee(Te[0]);t.texStorage2D(s.TEXTURE_2D,ge,Ge,K.width,K.height)}for(let K=0,te=Te.length;K<te;K++)Re=Te[K],De?F&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Ce,We,Re):t.texImage2D(s.TEXTURE_2D,K,Ge,Ce,We,Re);w.generateMipmaps=!1}else if(De){if(Ye){const K=Ee(fe);t.texStorage2D(s.TEXTURE_2D,ge,Ge,K.width,K.height)}F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,We,fe)}else t.texImage2D(s.TEXTURE_2D,0,Ge,Ce,We,fe);g(w)&&m(J),ye.__version=Y.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ee(L,w,H){if(w.image.length!==6)return;const J=Pe(L,w),ae=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+H);const Y=n.get(ae);if(ae.version!==Y.__version||J===!0){t.activeTexture(s.TEXTURE0+H);const ye=at.getPrimaries(at.workingColorSpace),ne=w.colorSpace===Qi?null:at.getPrimaries(w.colorSpace),Se=w.colorSpace===Qi||ye===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const it=w.isCompressedTexture||w.image[0].isCompressedTexture,fe=w.image[0]&&w.image[0].isDataTexture,Ce=[];for(let te=0;te<6;te++)!it&&!fe?Ce[te]=v(w.image[te],!0,i.maxCubemapSize):Ce[te]=fe?w.image[te].image:w.image[te],Ce[te]=He(w,Ce[te]);const We=Ce[0],Ge=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),Te=x(w.internalFormat,Ge,Re,w.colorSpace),De=w.isVideoTexture!==!0,Ye=Y.__version===void 0||J===!0,F=ae.dataReady;let ge=E(w,We);Me(s.TEXTURE_CUBE_MAP,w);let K;if(it){De&&Ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Te,We.width,We.height);for(let te=0;te<6;te++){K=Ce[te].mipmaps;for(let _e=0;_e<K.length;_e++){const be=K[_e];w.format!==Wn?Ge!==null?De?F&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,be.width,be.height,Ge,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,Te,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,be.width,be.height,Ge,Re,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,Te,be.width,be.height,0,Ge,Re,be.data)}}}else{if(K=w.mipmaps,De&&Ye){K.length>0&&ge++;const te=Ee(Ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Te,te.width,te.height)}for(let te=0;te<6;te++)if(fe){De?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ce[te].width,Ce[te].height,Ge,Re,Ce[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Te,Ce[te].width,Ce[te].height,0,Ge,Re,Ce[te].data);for(let _e=0;_e<K.length;_e++){const qe=K[_e].image[te].image;De?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,qe.width,qe.height,Ge,Re,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,Te,qe.width,qe.height,0,Ge,Re,qe.data)}}else{De?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ge,Re,Ce[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Te,Ge,Re,Ce[te]);for(let _e=0;_e<K.length;_e++){const be=K[_e];De?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,Ge,Re,be.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,Te,Ge,Re,be.image[te])}}}g(w)&&m(s.TEXTURE_CUBE_MAP),Y.__version=ae.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ve(L,w,H,J,ae,Y){const ye=r.convert(H.format,H.colorSpace),ne=r.convert(H.type),Se=x(H.internalFormat,ye,ne,H.colorSpace),it=n.get(w),fe=n.get(H);if(fe.__renderTarget=w,!it.__hasExternalTextures){const Ce=Math.max(1,w.width>>Y),We=Math.max(1,w.height>>Y);ae===s.TEXTURE_3D||ae===s.TEXTURE_2D_ARRAY?t.texImage3D(ae,Y,Se,Ce,We,w.depth,0,ye,ne,null):t.texImage2D(ae,Y,Se,Ce,We,0,ye,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ae,fe.__webglTexture,0,ue(w)):(ae===s.TEXTURE_2D||ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ae,fe.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(L,w,H){if(s.bindRenderbuffer(s.RENDERBUFFER,L),w.depthBuffer){const J=w.depthTexture,ae=J&&J.isDepthTexture?J.type:null,Y=y(w.stencilBuffer,ae),ye=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=ue(w);Ae(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,Y,w.width,w.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,Y,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Y,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,L)}else{const J=w.textures;for(let ae=0;ae<J.length;ae++){const Y=J[ae],ye=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),Se=x(Y.internalFormat,ye,ne,Y.colorSpace),it=ue(w);H&&Ae(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Se,w.width,w.height):Ae(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,Se,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Se,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);const ae=J.__webglTexture,Y=ue(w);if(w.depthTexture.format===Sr)Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else if(w.depthTexture.format===Br)Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ie(L){const w=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",ae)};J.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=J}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Le(w.__webglFramebuffer,L)}else if(H){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=s.createRenderbuffer(),ie(w.__webglDepthbuffer[J],L,!1);else{const ae=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ie(w.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(L,w,H){const J=n.get(L);w!==void 0&&ve(J.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ie(L)}function je(L){const w=L.texture,H=n.get(L),J=n.get(w);L.addEventListener("dispose",T);const ae=L.textures,Y=L.isWebGLCubeRenderTarget===!0,ye=ae.length>1;if(ye||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=w.version,o.memory.textures++),Y){H.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ne]=[];for(let Se=0;Se<w.mipmaps.length;Se++)H.__webglFramebuffer[ne][Se]=s.createFramebuffer()}else H.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)H.__webglFramebuffer[ne]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ye)for(let ne=0,Se=ae.length;ne<Se;ne++){const it=n.get(ae[ne]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&Ae(L)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){const Se=ae[ne];H.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ne]);const it=r.convert(Se.format,Se.colorSpace),fe=r.convert(Se.type),Ce=x(Se.internalFormat,it,fe,Se.colorSpace,L.isXRRenderTarget===!0),We=ue(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,We,Ce,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,H.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Me(s.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ve(H.__webglFramebuffer[ne][Se],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se);else ve(H.__webglFramebuffer[ne],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);g(w)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ne=0,Se=ae.length;ne<Se;ne++){const it=ae[ne],fe=n.get(it);t.bindTexture(s.TEXTURE_2D,fe.__webglTexture),Me(s.TEXTURE_2D,it),ve(H.__webglFramebuffer,L,it,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,0),g(it)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ne=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,J.__webglTexture),Me(ne,w),w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ve(H.__webglFramebuffer[Se],L,w,s.COLOR_ATTACHMENT0,ne,Se);else ve(H.__webglFramebuffer,L,w,s.COLOR_ATTACHMENT0,ne,0);g(w)&&m(ne),t.unbindTexture()}L.depthBuffer&&Ie(L)}function re(L){const w=L.textures;for(let H=0,J=w.length;H<J;H++){const ae=w[H];if(g(ae)){const Y=_(L),ye=n.get(ae).__webglTexture;t.bindTexture(Y,ye),m(Y),t.unbindTexture()}}}const he=[],D=[];function ke(L){if(L.samples>0){if(Ae(L)===!1){const w=L.textures,H=L.width,J=L.height;let ae=s.COLOR_BUFFER_BIT;const Y=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(L),ne=w.length>1;if(ne)for(let Se=0;Se<w.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Se]);const it=n.get(w[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,H,J,0,0,H,J,ae,s.NEAREST),l===!0&&(he.length=0,D.length=0,he.push(s.COLOR_ATTACHMENT0+Se),L.depthBuffer&&L.resolveDepthBuffer===!1&&(he.push(Y),D.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let Se=0;Se<w.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Se]);const it=n.get(w[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,it,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ue(L){return Math.min(i.maxSamples,L.samples)}function Ae(L){const w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(L){const w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function He(L,w){const H=L.colorSpace,J=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==xn&&H!==Qi&&(at.getTransfer(H)===Mt?(J!==Wn||ae!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Ue,this.setupRenderTarget=je,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ae}function Nb(s,e){function t(n,i=Qi){let r;const o=at.getTransfer(i);if(n===Vi)return s.UNSIGNED_BYTE;if(n===Eu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Au)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ap)return s.BYTE;if(n===Rp)return s.SHORT;if(n===ta)return s.UNSIGNED_SHORT;if(n===Tu)return s.INT;if(n===zs)return s.UNSIGNED_INT;if(n===ai)return s.FLOAT;if(n===xa)return s.HALF_FLOAT;if(n===Lp)return s.ALPHA;if(n===Pp)return s.RGB;if(n===Wn)return s.RGBA;if(n===Ip)return s.LUMINANCE;if(n===Dp)return s.LUMINANCE_ALPHA;if(n===Sr)return s.DEPTH_COMPONENT;if(n===Br)return s.DEPTH_STENCIL;if(n===Ru)return s.RED;if(n===Cu)return s.RED_INTEGER;if(n===Np)return s.RG;if(n===Lu)return s.RG_INTEGER;if(n===Pu)return s.RGBA_INTEGER;if(n===gl||n===vl||n===yl||n===xl)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Th||n===Eh||n===Ah||n===Rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ch||n===Lh||n===Ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ch||n===Lh)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ph)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ih||n===Dh||n===Nh||n===Uh||n===kh||n===Oh||n===Fh||n===Bh||n===zh||n===Vh||n===Hh||n===Gh||n===Wh||n===$h)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ih)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wh)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$h)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===Xh||n===qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Up||n===Kh||n===Yh||n===jh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Ub extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class vn extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kb={type:"move"};class Dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kb)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Bb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new qt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new vi({vertexShader:Ob,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zb extends no{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const v=new Bb,g=t.getContextAttributes();let m=null,_=null;const x=[],y=[],E=new de;let S=null;const T=new mn;T.viewport=new ft;const C=new mn;C.viewport=new ft;const M=[T,C],b=new Ub;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=x[q];return ee===void 0&&(ee=new Dc,x[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=x[q];return ee===void 0&&(ee=new Dc,x[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=x[q];return ee===void 0&&(ee=new Dc,x[q]=ee),ee.getHandSpace()};function P(q){const ee=y.indexOf(q.inputSource);if(ee===-1)return;const ve=x[ee];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||o),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",W);for(let q=0;q<x.length;q++){const ee=y[q];ee!==null&&(y[q]=null,x[q].disconnect(ee))}I=null,O=null,v.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,_=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",k),i.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0){const ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Vs(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ee=null,ve=null,ie=null;g.depth&&(ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?Br:Sr,ve=g.stencil?Fr:zs);const Le={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Le),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Vs(d.textureWidth,d.textureHeight,{format:Wn,type:Vi,depthTexture:new Yp(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(q){for(let ee=0;ee<q.removed.length;ee++){const ve=q.removed[ee],ie=y.indexOf(ve);ie>=0&&(y[ie]=null,x[ie].disconnect(ve))}for(let ee=0;ee<q.added.length;ee++){const ve=q.added[ee];let ie=y.indexOf(ve);if(ie===-1){for(let Ie=0;Ie<x.length;Ie++)if(Ie>=y.length){y.push(ve),ie=Ie;break}else if(y[Ie]===null){y[Ie]=ve,ie=Ie;break}if(ie===-1)break}const Le=x[ie];Le&&Le.connect(ve)}}const V=new R,Z=new R;function G(q,ee,ve){V.setFromMatrixPosition(ee.matrixWorld),Z.setFromMatrixPosition(ve.matrixWorld);const ie=V.distanceTo(Z),Le=ee.projectionMatrix.elements,Ie=ve.projectionMatrix.elements,Ue=Le[14]/(Le[10]-1),je=Le[14]/(Le[10]+1),re=(Le[9]+1)/Le[5],he=(Le[9]-1)/Le[5],D=(Le[8]-1)/Le[0],ke=(Ie[8]+1)/Ie[0],ue=Ue*D,Ae=Ue*ke,me=ie/(-D+ke),He=me*-D;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(He),q.translateZ(me),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Le[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Ee=Ue+me,L=je+me,w=ue-He,H=Ae+(ie-He),J=re*je/L*Ee,ae=he*je/L*Ee;q.projectionMatrix.makePerspective(w,H,J,ae,Ee,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Q(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ee=q.near,ve=q.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),b.near=C.near=T.near=ee,b.far=C.far=T.far=ve,(I!==b.near||O!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,O=b.far),T.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,b.layers.mask=T.layers.mask|C.layers.mask;const ie=q.parent,Le=b.cameras;Q(b,ie);for(let Ie=0;Ie<Le.length;Ie++)Q(Le[Ie],ie);Le.length===2?G(b,T,C):b.projectionMatrix.copy(T.projectionMatrix),j(q,b,ie)};function j(q,ee,ve){ve===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=zr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let oe=null;function Me(q,ee){if(h=ee.getViewerPose(c||o),p=ee,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ie=!1;ve.length!==b.cameras.length&&(b.cameras.length=0,ie=!0);for(let Ie=0;Ie<ve.length;Ie++){const Ue=ve[Ie];let je=null;if(f!==null)je=f.getViewport(Ue);else{const he=u.getViewSubImage(d,Ue);je=he.viewport,Ie===0&&(e.setRenderTargetTextures(_,he.colorTexture,d.ignoreDepthValues?void 0:he.depthStencilTexture),e.setRenderTarget(_))}let re=M[Ie];re===void 0&&(re=new mn,re.layers.enable(Ie),re.viewport=new ft,M[Ie]=re),re.matrix.fromArray(Ue.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ue.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(je.x,je.y,je.width,je.height),Ie===0&&(b.matrix.copy(re.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ie===!0&&b.cameras.push(re)}const Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const Ie=u.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,i.renderState)}}for(let ve=0;ve<x.length;ve++){const ie=y[ve],Le=x[ve];ie!==null&&Le!==void 0&&Le.update(ie,ee,c||o)}oe&&oe(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}const Pe=new Kp;Pe.setAnimationLoop(Me),this.setAnimationLoop=function(q){oe=q},this.dispose=function(){}}}const ys=new ui,Vb=new Xe;function Hb(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Wp(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=e.get(m),x=_.envMap,y=_.envMapRotation;x&&(g.envMap.value=x,ys.copy(y),ys.x*=-1,ys.y*=-1,ys.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),g.envMapRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(ys)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gb(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=i[_.id];y===void 0&&(p(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",g));const E=x.program;n.updateUBOMapping(_,E);const S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){const x=u();_.__bindingPointIndex=x;const y=s.createBuffer(),E=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const x=i[_.id],y=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,T=y.length;S<T;S++){const C=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,b=C.length;M<b;M++){const I=C[M];if(f(I,S,M,E)===!0){const O=I.__offset,P=Array.isArray(I.value)?I.value:[I.value];let k=0;for(let W=0;W<P.length;W++){const V=P[W],Z=v(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,O+k,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,x,y,E){const S=_.value,T=x+"_"+y;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{const C=E[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return E[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function p(_){const x=_.uniforms;let y=0;const E=16;for(let T=0,C=x.length;T<C;T++){const M=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,I=M.length;b<I;b++){const O=M[b],P=Array.isArray(O.value)?O.value:[O.value];for(let k=0,W=P.length;k<W;k++){const V=P[k],Z=v(V),G=y%E,Q=G%Z.boundary,j=G+Q;y+=Q,j!==0&&E-j<Z.storage&&(y+=E-j),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=Z.storage}}}const S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class lf{constructor(e={}){const{canvas:t=Dg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=ls,this.toneMappingExposure=1;const y=this;let E=!1,S=0,T=0,C=null,M=-1,b=null;const I=new ft,O=new ft;let P=null;const k=new Oe(0);let W=0,V=t.width,Z=t.height,G=1,Q=null,j=null;const oe=new ft(0,0,V,Z),Me=new ft(0,0,V,Z);let Pe=!1;const q=new Nu;let ee=!1,ve=!1;const ie=new Xe,Le=new Xe,Ie=new R,Ue=new ft,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function he(){return C===null?G:1}let D=n;function ke(A,B){return t.getContext(A,B)}try{const A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mu}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",be,!1),D===null){const B="webgl2";if(D=ke(B,A),D===null)throw ke(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ue,Ae,me,He,Ee,L,w,H,J,ae,Y,ye,ne,Se,it,fe,Ce,We,Ge,Re,Te,De,Ye,F;function ge(){ue=new Yx(D),ue.init(),De=new Nb(D,ue),Ae=new Gx(D,ue,e,De),me=new Pb(D,ue),Ae.reverseDepthBuffer&&d&&me.buffers.depth.setReversed(!0),He=new Jx(D),Ee=new gb,L=new Db(D,ue,me,Ee,Ae,De,He),w=new $x(y),H=new Kx(y),J=new rv(D),Ye=new Vx(D,J),ae=new jx(D,J,He,Ye),Y=new e_(D,ae,J,He),Ge=new Qx(D,Ae,L),fe=new Wx(Ee),ye=new mb(y,w,H,ue,Ae,Ye,fe),ne=new Hb(y,Ee),Se=new yb,it=new wb(ue),We=new zx(y,w,H,me,Y,f,l),Ce=new Cb(y,Y,Ae),F=new Gb(D,He,Ae,me),Re=new Hx(D,ue,He),Te=new Zx(D,ue,He),He.programs=ye.programs,y.capabilities=Ae,y.extensions=ue,y.properties=Ee,y.renderLists=Se,y.shadowMap=Ce,y.state=me,y.info=He}ge();const K=new zb(y,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(V,Z,!1))},this.getSize=function(A){return A.set(V,Z)},this.setSize=function(A,B,$=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,Z=B,t.width=Math.floor(A*G),t.height=Math.floor(B*G),$===!0&&(t.style.width=A+"px",t.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(V*G,Z*G).floor()},this.setDrawingBufferSize=function(A,B,$){V=A,Z=B,G=$,t.width=Math.floor(A*$),t.height=Math.floor(B*$),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(oe)},this.setViewport=function(A,B,$,X){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,B,$,X),me.viewport(I.copy(oe).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(Me)},this.setScissor=function(A,B,$,X){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,B,$,X),me.scissor(O.copy(Me).multiplyScalar(G).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(A){me.setScissorTest(Pe=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){j=A},this.getClearColor=function(A){return A.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(A=!0,B=!0,$=!0){let X=0;if(A){let z=!1;if(C!==null){const pe=C.texture.format;z=pe===Pu||pe===Lu||pe===Cu}if(z){const pe=C.texture.type,we=pe===Vi||pe===zs||pe===ta||pe===Fr||pe===Eu||pe===Au,Fe=We.getClearColor(),Be=We.getClearAlpha(),Ke=Fe.r,Qe=Fe.g,ze=Fe.b;we?(p[0]=Ke,p[1]=Qe,p[2]=ze,p[3]=Be,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=Ke,v[1]=Qe,v[2]=ze,v[3]=Be,D.clearBufferiv(D.COLOR,0,v))}else X|=D.COLOR_BUFFER_BIT}B&&(X|=D.DEPTH_BUFFER_BIT),$&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Se.dispose(),it.dispose(),Ee.dispose(),w.dispose(),H.dispose(),Y.dispose(),Ye.dispose(),F.dispose(),ye.dispose(),K.dispose(),K.removeEventListener("sessionstart",Yu),K.removeEventListener("sessionend",ju),ds.stop()};function te(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=He.autoReset,B=Ce.enabled,$=Ce.autoUpdate,X=Ce.needsUpdate,z=Ce.type;ge(),He.autoReset=A,Ce.enabled=B,Ce.autoUpdate=$,Ce.needsUpdate=X,Ce.type=z}function be(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qe(A){const B=A.target;B.removeEventListener("dispose",qe),It(B)}function It(A){ln(A),Ee.remove(A)}function ln(A){const B=Ee.get(A).programs;B!==void 0&&(B.forEach(function($){ye.releaseProgram($)}),A.isShaderMaterial&&ye.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,$,X,z,pe){B===null&&(B=je);const we=z.isMesh&&z.matrixWorld.determinant()<0,Fe=Zm(A,B,$,X,z);me.setMaterial(X,we);let Be=$.index,Ke=1;if(X.wireframe===!0){if(Be=ae.getWireframeAttribute($),Be===void 0)return;Ke=2}const Qe=$.drawRange,ze=$.attributes.position;let ht=Qe.start*Ke,Et=(Qe.start+Qe.count)*Ke;pe!==null&&(ht=Math.max(ht,pe.start*Ke),Et=Math.min(Et,(pe.start+pe.count)*Ke)),Be!==null?(ht=Math.max(ht,0),Et=Math.min(Et,Be.count)):ze!=null&&(ht=Math.max(ht,0),Et=Math.min(Et,ze.count));const Ct=Et-ht;if(Ct<0||Ct===1/0)return;Ye.setup(z,X,Fe,$,Be);let _n,pt=Re;if(Be!==null&&(_n=J.get(Be),pt=Te,pt.setIndex(_n)),z.isMesh)X.wireframe===!0?(me.setLineWidth(X.wireframeLinewidth*he()),pt.setMode(D.LINES)):pt.setMode(D.TRIANGLES);else if(z.isLine){let Ve=X.linewidth;Ve===void 0&&(Ve=1),me.setLineWidth(Ve*he()),z.isLineSegments?pt.setMode(D.LINES):z.isLineLoop?pt.setMode(D.LINE_LOOP):pt.setMode(D.LINE_STRIP)}else z.isPoints?pt.setMode(D.POINTS):z.isSprite&&pt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)pt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))pt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ve=z._multiDrawStarts,wi=z._multiDrawCounts,mt=z._multiDrawCount,Jn=Be?J.get(Be).bytesPerElement:1,$s=Ee.get(X).currentProgram.getUniforms();for(let An=0;An<mt;An++)$s.setValue(D,"_gl_DrawID",An),pt.render(Ve[An]/Jn,wi[An])}else if(z.isInstancedMesh)pt.renderInstances(ht,Ct,z.count);else if($.isInstancedBufferGeometry){const Ve=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wi=Math.min($.instanceCount,Ve);pt.renderInstances(ht,Ct,wi)}else pt.render(ht,Ct)};function xt(A,B,$){A.transparent===!0&&A.side===Tn&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,wa(A,B,$),A.side=zi,A.needsUpdate=!0,wa(A,B,$),A.side=Tn):wa(A,B,$)}this.compile=function(A,B,$=null){$===null&&($=A),m=it.get($),m.init(B),x.push(m),$.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),A!==$&&A.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const X=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const pe=z.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){const Fe=pe[we];xt(Fe,$,z),X.add(Fe)}else xt(pe,$,z),X.add(pe)}),x.pop(),m=null,X},this.compileAsync=function(A,B,$=null){const X=this.compile(A,B,$);return new Promise(z=>{function pe(){if(X.forEach(function(we){Ee.get(we).currentProgram.isReady()&&X.delete(we)}),X.size===0){z(A);return}setTimeout(pe,10)}ue.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Zn=null;function Si(A){Zn&&Zn(A)}function Yu(){ds.stop()}function ju(){ds.start()}const ds=new Kp;ds.setAnimationLoop(Si),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(A){Zn=A,K.setAnimationLoop(A),A===null?ds.stop():ds.start()},K.addEventListener("sessionstart",Yu),K.addEventListener("sessionend",ju),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,B,C),m=it.get(A,x.length),m.init(B),x.push(m),Le.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(Le),ve=this.localClippingEnabled,ee=fe.init(this.clippingPlanes,ve),g=Se.get(A,_.length),g.init(),_.push(g),K.enabled===!0&&K.isPresenting===!0){const pe=y.xr.getDepthSensingMesh();pe!==null&&Ql(pe,B,-1/0,y.sortObjects)}Ql(A,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,j),re=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,re&&We.addToRenderList(g,A),this.info.render.frame++,ee===!0&&fe.beginShadows();const $=m.state.shadowsArray;Ce.render($,A,B),ee===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,z=g.transmissive;if(m.setupLights(),B.isArrayCamera){const pe=B.cameras;if(z.length>0)for(let we=0,Fe=pe.length;we<Fe;we++){const Be=pe[we];Ju(X,z,A,Be)}re&&We.render(A);for(let we=0,Fe=pe.length;we<Fe;we++){const Be=pe[we];Zu(g,A,Be,Be.viewport)}}else z.length>0&&Ju(X,z,A,B),re&&We.render(A),Zu(g,A,B);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,B),Ye.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(m=x[x.length-1],ee===!0&&fe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ql(A,B,$,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){X&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Le);const we=Y.update(A),Fe=A.material;Fe.visible&&g.push(A,we,Fe,$,Ue.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){const we=Y.update(A),Fe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ue.copy(we.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4(Le)),Array.isArray(Fe)){const Be=we.groups;for(let Ke=0,Qe=Be.length;Ke<Qe;Ke++){const ze=Be[Ke],ht=Fe[ze.materialIndex];ht&&ht.visible&&g.push(A,we,ht,$,Ue.z,ze)}}else Fe.visible&&g.push(A,we,Fe,$,Ue.z,null)}}const pe=A.children;for(let we=0,Fe=pe.length;we<Fe;we++)Ql(pe[we],B,$,X)}function Zu(A,B,$,X){const z=A.opaque,pe=A.transmissive,we=A.transparent;m.setupLightsView($),ee===!0&&fe.setGlobalState(y.clippingPlanes,$),X&&me.viewport(I.copy(X)),z.length>0&&Sa(z,B,$),pe.length>0&&Sa(pe,B,$),we.length>0&&Sa(we,B,$),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ju(A,B,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Vs(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?xa:Vi,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const pe=m.state.transmissionRenderTarget[X.id],we=X.viewport||I;pe.setSize(we.z,we.w);const Fe=y.getRenderTarget();y.setRenderTarget(pe),y.getClearColor(k),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),re&&We.render($);const Be=y.toneMapping;y.toneMapping=ls;const Ke=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),ee===!0&&fe.setGlobalState(y.clippingPlanes,X),Sa(A,$,X),L.updateMultisampleRenderTarget(pe),L.updateRenderTargetMipmap(pe),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ze=0,ht=B.length;ze<ht;ze++){const Et=B[ze],Ct=Et.object,_n=Et.geometry,pt=Et.material,Ve=Et.group;if(pt.side===Tn&&Ct.layers.test(X.layers)){const wi=pt.side;pt.side=dn,pt.needsUpdate=!0,Qu(Ct,$,X,_n,pt,Ve),pt.side=wi,pt.needsUpdate=!0,Qe=!0}}Qe===!0&&(L.updateMultisampleRenderTarget(pe),L.updateRenderTargetMipmap(pe))}y.setRenderTarget(Fe),y.setClearColor(k,W),Ke!==void 0&&(X.viewport=Ke),y.toneMapping=Be}function Sa(A,B,$){const X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,pe=A.length;z<pe;z++){const we=A[z],Fe=we.object,Be=we.geometry,Ke=X===null?we.material:X,Qe=we.group;Fe.layers.test($.layers)&&Qu(Fe,B,$,Be,Ke,Qe)}}function Qu(A,B,$,X,z,pe){A.onBeforeRender(y,B,$,X,z,pe),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(y,B,$,X,A,pe),z.transparent===!0&&z.side===Tn&&z.forceSinglePass===!1?(z.side=dn,z.needsUpdate=!0,y.renderBufferDirect($,B,X,z,A,pe),z.side=zi,z.needsUpdate=!0,y.renderBufferDirect($,B,X,z,A,pe),z.side=Tn):y.renderBufferDirect($,B,X,z,A,pe),A.onAfterRender(y,B,$,X,z,pe)}function wa(A,B,$){B.isScene!==!0&&(B=je);const X=Ee.get(A),z=m.state.lights,pe=m.state.shadowsArray,we=z.state.version,Fe=ye.getParameters(A,z.state,pe,B,$),Be=ye.getProgramCacheKey(Fe);let Ke=X.programs;X.environment=A.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(A.isMeshStandardMaterial?H:w).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",qe),Ke=new Map,X.programs=Ke);let Qe=Ke.get(Be);if(Qe!==void 0){if(X.currentProgram===Qe&&X.lightsStateVersion===we)return td(A,Fe),Qe}else Fe.uniforms=ye.getUniforms(A),A.onBeforeCompile(Fe,y),Qe=ye.acquireProgram(Fe,Be),Ke.set(Be,Qe),X.uniforms=Fe.uniforms;const ze=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=fe.uniform),td(A,Fe),X.needsLights=Qm(A),X.lightsStateVersion=we,X.needsLights&&(ze.ambientLightColor.value=z.state.ambient,ze.lightProbe.value=z.state.probe,ze.directionalLights.value=z.state.directional,ze.directionalLightShadows.value=z.state.directionalShadow,ze.spotLights.value=z.state.spot,ze.spotLightShadows.value=z.state.spotShadow,ze.rectAreaLights.value=z.state.rectArea,ze.ltc_1.value=z.state.rectAreaLTC1,ze.ltc_2.value=z.state.rectAreaLTC2,ze.pointLights.value=z.state.point,ze.pointLightShadows.value=z.state.pointShadow,ze.hemisphereLights.value=z.state.hemi,ze.directionalShadowMap.value=z.state.directionalShadowMap,ze.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ze.spotShadowMap.value=z.state.spotShadowMap,ze.spotLightMatrix.value=z.state.spotLightMatrix,ze.spotLightMap.value=z.state.spotLightMap,ze.pointShadowMap.value=z.state.pointShadowMap,ze.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Qe,X.uniformsList=null,Qe}function ed(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=bl.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function td(A,B){const $=Ee.get(A);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Zm(A,B,$,X,z){B.isScene!==!0&&(B=je),L.resetTextureUnits();const pe=B.fog,we=X.isMeshStandardMaterial?B.environment:null,Fe=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xn,Be=(X.isMeshStandardMaterial?H:w).get(X.envMap||we),Ke=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qe=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,Et=!!$.morphAttributes.color;let Ct=ls;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ct=y.toneMapping);const _n=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pt=_n!==void 0?_n.length:0,Ve=Ee.get(X),wi=m.state.lights;if(ee===!0&&(ve===!0||A!==b)){const kn=A===b&&X.id===M;fe.setState(X,A,kn)}let mt=!1;X.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==wi.state.version||Ve.outputColorSpace!==Fe||z.isBatchedMesh&&Ve.batching===!1||!z.isBatchedMesh&&Ve.batching===!0||z.isBatchedMesh&&Ve.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ve.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ve.instancing===!1||!z.isInstancedMesh&&Ve.instancing===!0||z.isSkinnedMesh&&Ve.skinning===!1||!z.isSkinnedMesh&&Ve.skinning===!0||z.isInstancedMesh&&Ve.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ve.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ve.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ve.instancingMorph===!1&&z.morphTexture!==null||Ve.envMap!==Be||X.fog===!0&&Ve.fog!==pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==fe.numPlanes||Ve.numIntersection!==fe.numIntersection)||Ve.vertexAlphas!==Ke||Ve.vertexTangents!==Qe||Ve.morphTargets!==ze||Ve.morphNormals!==ht||Ve.morphColors!==Et||Ve.toneMapping!==Ct||Ve.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,Ve.__version=X.version);let Jn=Ve.currentProgram;mt===!0&&(Jn=wa(X,B,z));let $s=!1,An=!1,ho=!1;const Lt=Jn.getUniforms(),fi=Ve.uniforms;if(me.useProgram(Jn.program)&&($s=!0,An=!0,ho=!0),X.id!==M&&(M=X.id,An=!0),$s||b!==A){me.buffers.depth.getReversed()?(ie.copy(A.projectionMatrix),Ug(ie),kg(ie),Lt.setValue(D,"projectionMatrix",ie)):Lt.setValue(D,"projectionMatrix",A.projectionMatrix),Lt.setValue(D,"viewMatrix",A.matrixWorldInverse);const Hi=Lt.map.cameraPosition;Hi!==void 0&&Hi.setValue(D,Ie.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,An=!0,ho=!0)}if(z.isSkinnedMesh){Lt.setOptional(D,z,"bindMatrix"),Lt.setOptional(D,z,"bindMatrixInverse");const kn=z.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Lt.setValue(D,"boneTexture",kn.boneTexture,L))}z.isBatchedMesh&&(Lt.setOptional(D,z,"batchingTexture"),Lt.setValue(D,"batchingTexture",z._matricesTexture,L),Lt.setOptional(D,z,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",z._indirectTexture,L),Lt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",z._colorsTexture,L));const uo=$.morphAttributes;if((uo.position!==void 0||uo.normal!==void 0||uo.color!==void 0)&&Ge.update(z,$,Jn),(An||Ve.receiveShadow!==z.receiveShadow)&&(Ve.receiveShadow=z.receiveShadow,Lt.setValue(D,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fi.envMap.value=Be,fi.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(fi.envMapIntensity.value=B.environmentIntensity),An&&(Lt.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&Jm(fi,ho),pe&&X.fog===!0&&ne.refreshFogUniforms(fi,pe),ne.refreshMaterialUniforms(fi,X,G,Z,m.state.transmissionRenderTarget[A.id]),bl.upload(D,ed(Ve),fi,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(bl.upload(D,ed(Ve),fi,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Lt.setValue(D,"center",z.center),Lt.setValue(D,"modelViewMatrix",z.modelViewMatrix),Lt.setValue(D,"normalMatrix",z.normalMatrix),Lt.setValue(D,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const kn=X.uniformsGroups;for(let Hi=0,Gi=kn.length;Hi<Gi;Hi++){const nd=kn[Hi];F.update(nd,Jn),F.bind(nd,Jn)}}return Jn}function Jm(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Qm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,B,$){Ee.get(A.texture).__webglTexture=B,Ee.get(A.depthTexture).__webglTexture=$;const X=Ee.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=$===void 0,X.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){const $=Ee.get(A);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,$=0){C=A,S=B,T=$;let X=!0,z=null,pe=!1,we=!1;if(A){const Be=Ee.get(A);if(Be.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Be.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Be.__hasExternalTextures)L.rebindTextures(A,Ee.get(A.texture).__webglTexture,Ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ze=A.depthTexture;if(Be.__boundDepthTexture!==ze){if(ze!==null&&Ee.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Ke=A.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(we=!0);const Qe=Ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[B])?z=Qe[B][$]:z=Qe[B],pe=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?z=Ee.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?z=Qe[$]:z=Qe,I.copy(A.viewport),O.copy(A.scissor),P=A.scissorTest}else I.copy(oe).multiplyScalar(G).floor(),O.copy(Me).multiplyScalar(G).floor(),P=Pe;if(me.bindFramebuffer(D.FRAMEBUFFER,z)&&X&&me.drawBuffers(A,z),me.viewport(I),me.scissor(O),me.setScissorTest(P),pe){const Be=Ee.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Be.__webglTexture,$)}else if(we){const Be=Ee.get(A.texture),Ke=B||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.__webglTexture,$||0,Ke)}M=-1},this.readRenderTargetPixels=function(A,B,$,X,z,pe,we){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe){me.bindFramebuffer(D.FRAMEBUFFER,Fe);try{const Be=A.texture,Ke=Be.format,Qe=Be.type;if(!Ae.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&$>=0&&$<=A.height-z&&D.readPixels(B,$,X,z,De.convert(Ke),De.convert(Qe),pe)}finally{const Be=C!==null?Ee.get(C).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,B,$,X,z,pe,we){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe){const Be=A.texture,Ke=Be.format,Qe=Be.type;if(!Ae.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-X&&$>=0&&$<=A.height-z){me.bindFramebuffer(D.FRAMEBUFFER,Fe);const ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ze),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),D.readPixels(B,$,X,z,De.convert(Ke),De.convert(Qe),0);const ht=C!==null?Ee.get(C).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,ht);const Et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ng(D,Et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.deleteBuffer(ze),D.deleteSync(Et),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,$=0){A.isTexture!==!0&&(ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-$),z=Math.floor(A.image.width*X),pe=Math.floor(A.image.height*X),we=B!==null?B.x:0,Fe=B!==null?B.y:0;L.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,we,Fe,z,pe),me.unbindTexture()},this.copyTextureToTexture=function(A,B,$=null,X=null,z=0){A.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],B=arguments[2],z=arguments[3]||0,$=null);let pe,we,Fe,Be,Ke,Qe,ze,ht,Et;const Ct=A.isCompressedTexture?A.mipmaps[z]:A.image;$!==null?(pe=$.max.x-$.min.x,we=$.max.y-$.min.y,Fe=$.isBox3?$.max.z-$.min.z:1,Be=$.min.x,Ke=$.min.y,Qe=$.isBox3?$.min.z:0):(pe=Ct.width,we=Ct.height,Fe=Ct.depth||1,Be=0,Ke=0,Qe=0),X!==null?(ze=X.x,ht=X.y,Et=X.z):(ze=0,ht=0,Et=0);const _n=De.convert(B.format),pt=De.convert(B.type);let Ve;B.isData3DTexture?(L.setTexture3D(B,0),Ve=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Ve=D.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Ve=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const wi=D.getParameter(D.UNPACK_ROW_LENGTH),mt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Jn=D.getParameter(D.UNPACK_SKIP_PIXELS),$s=D.getParameter(D.UNPACK_SKIP_ROWS),An=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Qe);const ho=A.isDataArrayTexture||A.isData3DTexture,Lt=B.isDataArrayTexture||B.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const fi=Ee.get(A),uo=Ee.get(B),kn=Ee.get(fi.__renderTarget),Hi=Ee.get(uo.__renderTarget);me.bindFramebuffer(D.READ_FRAMEBUFFER,kn.__webglFramebuffer),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Gi=0;Gi<Fe;Gi++)ho&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(A).__webglTexture,z,Qe+Gi),A.isDepthTexture?(Lt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,z,Et+Gi),D.blitFramebuffer(Be,Ke,pe,we,ze,ht,pe,we,D.DEPTH_BUFFER_BIT,D.NEAREST)):Lt?D.copyTexSubImage3D(Ve,z,ze,ht,Et+Gi,Be,Ke,pe,we):D.copyTexSubImage2D(Ve,z,ze,ht,Et+Gi,Be,Ke,pe,we);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Lt?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ve,z,ze,ht,Et,pe,we,Fe,_n,pt,Ct.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ve,z,ze,ht,Et,pe,we,Fe,_n,Ct.data):D.texSubImage3D(Ve,z,ze,ht,Et,pe,we,Fe,_n,pt,Ct):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,ze,ht,pe,we,_n,pt,Ct.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,ze,ht,Ct.width,Ct.height,_n,Ct.data):D.texSubImage2D(D.TEXTURE_2D,z,ze,ht,pe,we,_n,pt,Ct);D.pixelStorei(D.UNPACK_ROW_LENGTH,wi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Jn),D.pixelStorei(D.UNPACK_SKIP_ROWS,$s),D.pixelStorei(D.UNPACK_SKIP_IMAGES,An),z===0&&B.generateMipmaps&&D.generateMipmap(Ve),me.unbindTexture()},this.copyTextureToTexture3D=function(A,B,$=null,X=null,z=0){return A.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,X=arguments[1]||null,A=arguments[2],B=arguments[3],z=arguments[4]||0),ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,$,X,z)},this.initRenderTarget=function(A){Ee.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,me.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class $o{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new $o(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Wb extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class em{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new R;class ra{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class oa extends jn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ar;const xo=new R,lr=new R,cr=new R,hr=new de,_o=new de,tm=new Xe,qa=new R,bo=new R,Ka=new R,cf=new de,Nc=new de,hf=new de;class aa extends wt{constructor(e=new oa){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Tt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new em(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new ra(n,3,0,!1)),ar.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=ar,this.material=e,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),tm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ya(qa.set(-.5,-.5,0),cr,o,lr,i,r),Ya(bo.set(.5,-.5,0),cr,o,lr,i,r),Ya(Ka.set(.5,.5,0),cr,o,lr,i,r),cf.set(0,0),Nc.set(1,0),hf.set(1,1);let a=e.ray.intersectTriangle(qa,bo,Ka,!1,xo);if(a===null&&(Ya(bo.set(-.5,.5,0),cr,o,lr,i,r),Nc.set(0,1),a=e.ray.intersectTriangle(qa,Ka,bo,!1,xo),a===null))return;const l=e.ray.origin.distanceTo(xo);l<e.near||l>e.far||t.push({distance:l,point:xo.clone(),uv:Gn.getInterpolation(xo,qa,bo,Ka,cf,Nc,hf,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ya(s,e,t,n,i,r){hr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(_o.x=r*hr.x-i*hr.y,_o.y=i*hr.x+r*hr.y):_o.copy(hr),s.copy(e),s.x+=_o.x,s.y+=_o.y,s.applyMatrix4(tm)}const uf=new R,df=new ft,ff=new ft,$b=new R,pf=new Xe,ja=new R,Uc=new xi,mf=new Xe,kc=new $l;class nm extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cd,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingSphere.expandByPoint(ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(i),e.ray.intersectsSphere(Uc)!==!1&&(mf.copy(i).invert(),kc.copy(e.ray).applyMatrix4(mf),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;df.fromBufferAttribute(i.attributes.skinIndex,e),ff.fromBufferAttribute(i.attributes.skinWeight,e),uf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=ff.getComponent(r);if(o!==0){const a=df.getComponent(r);pf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector($b.copy(uf).applyMatrix4(pf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ou extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class im extends qt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=yn,h=yn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const gf=new Xe,Xb=new Xe;class ql{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Xb;gf.multiplyMatrices(a,t[r]),gf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ql(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new im(t,e,e,Wn,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ou),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Tr extends Wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ur=new Xe,vf=new Xe,Za=[],yf=new hi,qb=new Xe,Mo=new $e,So=new xi;class Al extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,qb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),yf.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(yf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),So.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),e.ray.intersectsSphere(So)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ur),vf.multiplyMatrices(n,ur),Mo.matrixWorld=vf,Mo.raycast(e,Za);for(let o=0,a=Za.length;o<a;o++){const l=Za[o];l.instanceId=r,l.object=this,t.push(l)}Za.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new im(new Float32Array(i*this.count),i,this.count,Ru,ai));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class sm extends jn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rl=new R,Cl=new R,xf=new Xe,wo=new $l,Ja=new xi,Oc=new R,_f=new R;class Kl extends wt{constructor(e=new Tt,t=new sm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Rl.fromBufferAttribute(t,i-1),Cl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Rl.distanceTo(Cl);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(i),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;xf.copy(i).invert(),wo.copy(e.ray).applyMatrix4(xf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){const m=h.getX(v),_=h.getX(v+1),x=Qa(this,e,wo,l,m,_);x&&t.push(x)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(f),m=Qa(this,e,wo,l,v,g);m&&t.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){const m=Qa(this,e,wo,l,v,v+1);m&&t.push(m)}if(this.isLineLoop){const v=Qa(this,e,wo,l,p-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qa(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Rl.fromBufferAttribute(o,i),Cl.fromBufferAttribute(o,r),t.distanceSqToSegment(Rl,Cl,Oc,_f)>n)return;Oc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Oc);if(!(l<e.near||l>e.far))return{distance:l,point:_f.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const bf=new R,Mf=new R;class Kb extends Kl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)bf.fromBufferAttribute(t,i),Mf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bf.distanceTo(Mf);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yb extends Kl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class rm extends jn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sf=new Xe,eu=new $l,el=new xi,tl=new R;class jb extends wt{constructor(e=new Tt,t=new rm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(i),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;Sf.copy(i).invert(),eu.copy(e.ray).applyMatrix4(Sf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const g=c.getX(p);tl.fromBufferAttribute(u,g),wf(tl,g,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)tl.fromBufferAttribute(u,p),wf(tl,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function wf(s,e,t,n,i,r,o){const a=eu.distanceSqToPoint(s);if(a<t){const l=new R;eu.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class so extends qt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new de:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,i=[],r=[],o=[],a=new R,l=new Xe;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Xt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Fu extends _i{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Zb extends Fu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Bu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const nl=new R,Fc=new Bu,Bc=new Bu,zc=new Bu;class Hr extends _i{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(nl.subVectors(i[0],i[1]).add(i[0]),c=nl);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(nl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=nl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Fc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,g),Bc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,g),zc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Bc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),zc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Fc.calc(l),Bc.calc(l),zc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Tf(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Jb(s,e){const t=1-s;return t*t*e}function Qb(s,e){return 2*(1-s)*s*e}function eM(s,e){return s*s*e}function Xo(s,e,t,n){return Jb(s,e)+Qb(s,t)+eM(s,n)}function tM(s,e){const t=1-s;return t*t*t*e}function nM(s,e){const t=1-s;return 3*t*t*s*e}function iM(s,e){return 3*(1-s)*s*s*e}function sM(s,e){return s*s*s*e}function qo(s,e,t,n,i){return tM(s,e)+nM(s,t)+iM(s,n)+sM(s,i)}class om extends _i{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,i.x,r.x,o.x,a.x),qo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rM extends _i{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,i.x,r.x,o.x,a.x),qo(e,i.y,r.y,o.y,a.y),qo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class am extends _i{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oM extends _i{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lm extends _i{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,i.x,r.x,o.x),Xo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cm extends _i{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,i.x,r.x,o.x),Xo(e,i.y,r.y,o.y),Xo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hm extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Tf(a,l.x,c.x,h.x,u.x),Tf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new de().fromArray(i))}return this}}var Ll=Object.freeze({__proto__:null,ArcCurve:Zb,CatmullRomCurve3:Hr,CubicBezierCurve:om,CubicBezierCurve3:rM,EllipseCurve:Fu,LineCurve:am,LineCurve3:oM,QuadraticBezierCurve:lm,QuadraticBezierCurve3:cm,SplineCurve:hm});class aM extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ll[i.type]().fromJSON(i))}return this}}class tu extends aM{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new am(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new lm(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new om(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new hm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Fu(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _a extends Tt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,d=new de,f=new R,p=new R,v=new R;let g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=t;_++){const x=n+_*h*i,y=Math.sin(x),E=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*E,o.push(u.x,u.y,u.z),d.x=_/t,d.y=S/(e.length-1),a.push(d.x,d.y);const T=l[3*S+0]*y,C=l[3*S+1],M=l[3*S+0]*E;c.push(T,C,M)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){const y=x+_*e.length,E=y,S=y+e.length,T=y+e.length+1,C=y+1;r.push(E,S,C),r.push(T,C,S)}this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.points,e.segments,e.phiStart,e.phiLength)}}class en extends _a{constructor(e=1,t=1,n=4,i=8){const r=new tu;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new en(e.radius,e.length,e.capSegments,e.radialSegments)}}class Ko extends Tt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new R,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class sn extends Tt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const v=[],g=n/2;let m=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function _(){const y=new R,E=new R;let S=0;const T=(t-e)/n;for(let C=0;C<=r;C++){const M=[],b=C/r,I=b*(t-e)+e;for(let O=0;O<=i;O++){const P=O/i,k=P*l+a,W=Math.sin(k),V=Math.cos(k);E.x=I*W,E.y=-b*n+g,E.z=I*V,u.push(E.x,E.y,E.z),y.set(W,T,V).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-b),M.push(p++)}v.push(M)}for(let C=0;C<i;C++)for(let M=0;M<r;M++){const b=v[M][C],I=v[M+1][C],O=v[M+1][C+1],P=v[M][C+1];(e>0||M!==0)&&(h.push(b,I,P),S+=3),(t>0||M!==r-1)&&(h.push(I,O,P),S+=3)}c.addGroup(m,S,0),m+=S}function x(y){const E=p,S=new de,T=new R;let C=0;const M=y===!0?e:t,b=y===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),p++;const I=p;for(let O=0;O<=i;O++){const k=O/i*l+a,W=Math.cos(k),V=Math.sin(k);T.x=M*V,T.y=g*b,T.z=M*W,u.push(T.x,T.y,T.z),d.push(0,b,0),S.x=W*.5+.5,S.y=V*.5*b+.5,f.push(S.x,S.y),p++}for(let O=0;O<i;O++){const P=E+O,k=I+O;y===!0?h.push(k,k+1,P):h.push(k+1,k,P),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class um extends tu{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new tu().fromJSON(i))}return this}}const lM={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=dm(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=fM(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let p=t;p<i;p+=t)u=s[p],d=s[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return la(r,o,t,a,l,f,0),o}};function dm(s,e,t,n,i){let r,o;if(i===wM(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Ef(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Ef(r,s[r],s[r+1],o);return o&&Yl(o,o.next)&&(ha(o),o=o.next),o}function Hs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Yl(t,t.next)||zt(t.prev,t,t.next)===0)){if(ha(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function la(s,e,t,n,i,r,o){if(!s)return;!o&&r&&yM(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?hM(s,n,i,r):cM(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),ha(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=uM(Hs(s),e,t),la(s,e,t,n,i,r,2)):o===2&&dM(s,e,t,n,i,r):la(Hs(s),e,t,n,i,r,1);break}}}function cM(s){const e=s.prev,t=s,n=s.next;if(zt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&yr(i,a,r,l,o,c,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hM(s,e,t,n){const i=s.prev,r=s,o=s.next;if(zt(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,m=nu(f,p,e,t,n),_=nu(v,g,e,t,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=m&&y&&y.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&yr(a,h,l,u,c,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&yr(a,h,l,u,c,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&yr(a,h,l,u,c,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&yr(a,h,l,u,c,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function uM(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Yl(i,r)&&fm(i,n,n.next,r)&&ca(i,r)&&ca(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ha(n),ha(n.next),n=s=r),n=n.next}while(n!==s);return Hs(n)}function dM(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bM(o,a)){let l=pm(o,a);o=Hs(o,o.next),l=Hs(l,l.next),la(o,e,t,n,i,r,0),la(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function fM(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=dm(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(_M(c));for(i.sort(pM),r=0;r<i.length;r++)t=mM(i[r],t);return t}function pM(s,e){return s.x-e.x}function mM(s,e){const t=gM(s,e);if(!t)return e;const n=pm(t,s);return Hs(n,n.next),Hs(t,t.next)}function gM(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&yr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ca(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&vM(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function vM(s,e){return zt(s.prev,s,e.prev)<0&&zt(e.next,s,s.next)<0}function yM(s,e,t,n){let i=s;do i.z===0&&(i.z=nu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,xM(i)}function xM(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function nu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function _M(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function yr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function bM(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!MM(s,e)&&(ca(s,e)&&ca(e,s)&&SM(s,e)&&(zt(s.prev,s,e.prev)||zt(s,e.prev,e))||Yl(s,e)&&zt(s.prev,s,s.next)>0&&zt(e.prev,e,e.next)>0)}function zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Yl(s,e){return s.x===e.x&&s.y===e.y}function fm(s,e,t,n){const i=sl(zt(s,e,t)),r=sl(zt(s,e,n)),o=sl(zt(t,n,s)),a=sl(zt(t,n,e));return!!(i!==r&&o!==a||i===0&&il(s,t,e)||r===0&&il(s,n,e)||o===0&&il(t,s,n)||a===0&&il(t,e,n))}function il(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function sl(s){return s>0?1:s<0?-1:0}function MM(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&fm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ca(s,e){return zt(s.prev,s,s.next)<0?zt(s,e,s.next)>=0&&zt(s,s.prev,e)>=0:zt(s,e,s.prev)<0||zt(s,s.next,e)<0}function SM(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function pm(s,e){const t=new iu(s.i,s.x,s.y),n=new iu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ef(s,e,t,n){const i=new iu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ha(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function iu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wM(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Yo{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Yo.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Af(e),Rf(n,e);let o=e.length;t.forEach(Af);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Rf(n,t[l]);const a=lM.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Af(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Rf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class zu extends Tt{constructor(e=new um([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:TM;let x,y=!1,E,S,T,C;m&&(x=m.getSpacedPoints(h),y=!0,d=!1,E=m.computeFrenetFrames(h,!1),S=new R,T=new R,C=new R),d||(g=0,f=0,p=0,v=0);const M=a.extractPoints(c);let b=M.shape;const I=M.holes;if(!Yo.isClockWise(b)){b=b.reverse();for(let re=0,he=I.length;re<he;re++){const D=I[re];Yo.isClockWise(D)&&(I[re]=D.reverse())}}const P=Yo.triangulateShape(b,I),k=b;for(let re=0,he=I.length;re<he;re++){const D=I[re];b=b.concat(D)}function W(re,he,D){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(he,D)}const V=b.length,Z=P.length;function G(re,he,D){let ke,ue,Ae;const me=re.x-he.x,He=re.y-he.y,Ee=D.x-re.x,L=D.y-re.y,w=me*me+He*He,H=me*L-He*Ee;if(Math.abs(H)>Number.EPSILON){const J=Math.sqrt(w),ae=Math.sqrt(Ee*Ee+L*L),Y=he.x-He/J,ye=he.y+me/J,ne=D.x-L/ae,Se=D.y+Ee/ae,it=((ne-Y)*L-(Se-ye)*Ee)/(me*L-He*Ee);ke=Y+me*it-re.x,ue=ye+He*it-re.y;const fe=ke*ke+ue*ue;if(fe<=2)return new de(ke,ue);Ae=Math.sqrt(fe/2)}else{let J=!1;me>Number.EPSILON?Ee>Number.EPSILON&&(J=!0):me<-Number.EPSILON?Ee<-Number.EPSILON&&(J=!0):Math.sign(He)===Math.sign(L)&&(J=!0),J?(ke=-He,ue=me,Ae=Math.sqrt(w)):(ke=me,ue=He,Ae=Math.sqrt(w/2))}return new de(ke/Ae,ue/Ae)}const Q=[];for(let re=0,he=k.length,D=he-1,ke=re+1;re<he;re++,D++,ke++)D===he&&(D=0),ke===he&&(ke=0),Q[re]=G(k[re],k[D],k[ke]);const j=[];let oe,Me=Q.concat();for(let re=0,he=I.length;re<he;re++){const D=I[re];oe=[];for(let ke=0,ue=D.length,Ae=ue-1,me=ke+1;ke<ue;ke++,Ae++,me++)Ae===ue&&(Ae=0),me===ue&&(me=0),oe[ke]=G(D[ke],D[Ae],D[me]);j.push(oe),Me=Me.concat(oe)}for(let re=0;re<g;re++){const he=re/g,D=f*Math.cos(he*Math.PI/2),ke=p*Math.sin(he*Math.PI/2)+v;for(let ue=0,Ae=k.length;ue<Ae;ue++){const me=W(k[ue],Q[ue],ke);ie(me.x,me.y,-D)}for(let ue=0,Ae=I.length;ue<Ae;ue++){const me=I[ue];oe=j[ue];for(let He=0,Ee=me.length;He<Ee;He++){const L=W(me[He],oe[He],ke);ie(L.x,L.y,-D)}}}const Pe=p+v;for(let re=0;re<V;re++){const he=d?W(b[re],Me[re],Pe):b[re];y?(T.copy(E.normals[0]).multiplyScalar(he.x),S.copy(E.binormals[0]).multiplyScalar(he.y),C.copy(x[0]).add(T).add(S),ie(C.x,C.y,C.z)):ie(he.x,he.y,0)}for(let re=1;re<=h;re++)for(let he=0;he<V;he++){const D=d?W(b[he],Me[he],Pe):b[he];y?(T.copy(E.normals[re]).multiplyScalar(D.x),S.copy(E.binormals[re]).multiplyScalar(D.y),C.copy(x[re]).add(T).add(S),ie(C.x,C.y,C.z)):ie(D.x,D.y,u/h*re)}for(let re=g-1;re>=0;re--){const he=re/g,D=f*Math.cos(he*Math.PI/2),ke=p*Math.sin(he*Math.PI/2)+v;for(let ue=0,Ae=k.length;ue<Ae;ue++){const me=W(k[ue],Q[ue],ke);ie(me.x,me.y,u+D)}for(let ue=0,Ae=I.length;ue<Ae;ue++){const me=I[ue];oe=j[ue];for(let He=0,Ee=me.length;He<Ee;He++){const L=W(me[He],oe[He],ke);y?ie(L.x,L.y+x[h-1].y,x[h-1].x+D):ie(L.x,L.y,u+D)}}}q(),ee();function q(){const re=i.length/3;if(d){let he=0,D=V*he;for(let ke=0;ke<Z;ke++){const ue=P[ke];Le(ue[2]+D,ue[1]+D,ue[0]+D)}he=h+g*2,D=V*he;for(let ke=0;ke<Z;ke++){const ue=P[ke];Le(ue[0]+D,ue[1]+D,ue[2]+D)}}else{for(let he=0;he<Z;he++){const D=P[he];Le(D[2],D[1],D[0])}for(let he=0;he<Z;he++){const D=P[he];Le(D[0]+V*h,D[1]+V*h,D[2]+V*h)}}n.addGroup(re,i.length/3-re,0)}function ee(){const re=i.length/3;let he=0;ve(k,he),he+=k.length;for(let D=0,ke=I.length;D<ke;D++){const ue=I[D];ve(ue,he),he+=ue.length}n.addGroup(re,i.length/3-re,1)}function ve(re,he){let D=re.length;for(;--D>=0;){const ke=D;let ue=D-1;ue<0&&(ue=re.length-1);for(let Ae=0,me=h+g*2;Ae<me;Ae++){const He=V*Ae,Ee=V*(Ae+1),L=he+ke+He,w=he+ue+He,H=he+ue+Ee,J=he+ke+Ee;Ie(L,w,H,J)}}}function ie(re,he,D){l.push(re),l.push(he),l.push(D)}function Le(re,he,D){Ue(re),Ue(he),Ue(D);const ke=i.length/3,ue=_.generateTopUV(n,i,ke-3,ke-2,ke-1);je(ue[0]),je(ue[1]),je(ue[2])}function Ie(re,he,D,ke){Ue(re),Ue(he),Ue(ke),Ue(he),Ue(D),Ue(ke);const ue=i.length/3,Ae=_.generateSideWallUV(n,i,ue-6,ue-3,ue-2,ue-1);je(Ae[0]),je(Ae[1]),je(Ae[3]),je(Ae[1]),je(Ae[2]),je(Ae[3])}function Ue(re){i.push(l[re*3+0]),i.push(l[re*3+1]),i.push(l[re*3+2])}function je(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return EM(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ll[i.type]().fromJSON(i)),new zu(n,e.options)}}const TM={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(d,1-p),new de(v,1-m)]:[new de(a,1-l),new de(h,1-u),new de(f,1-p),new de(g,1-m)]}};function EM(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Zt extends Tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const _=[],x=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const S=E/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(S+y,1-x),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){const x=h[m][_+1],y=h[m][_],E=h[m+1][_],S=h[m+1][_+1];(m!==0||o>0)&&f.push(x,y,S),(m!==n-1||l<Math.PI)&&f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ba extends Tt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(v,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ro extends Tt{constructor(e=new cm(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new de;let h=new R;const u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function v(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),_(),m()}function g(x){h=e.getPointAt(x/t,h);const y=o.normals[x],E=o.binormals[x];for(let S=0;S<=i;S++){const T=S/i*Math.PI*2,C=Math.sin(T),M=-Math.cos(T);l.x=M*y.x+C*E.x,l.y=M*y.y+C*E.y,l.z=M*y.z+C*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=t;x++)for(let y=1;y<=i;y++){const E=(i+1)*(x-1)+(y-1),S=(i+1)*x+(y-1),T=(i+1)*x+y,C=(i+1)*(x-1)+y;p.push(E,S,C),p.push(S,T,C)}}function _(){for(let x=0;x<=t;x++)for(let y=0;y<=i;y++)c.x=x/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ro(new Ll[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ut extends jn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Iu,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bi extends ut{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class xs extends jn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Iu,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function rl(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function AM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function RM(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Cf(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function mm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Ma{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class CM extends Ma{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ud:r=e,a=2*t-n;break;case dd:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ud:o=e,l=2*n-t;break;case dd:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,x=(-1-f)*g+(1.5+f)*v+.5*p,y=f*g-f*v;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[c+E]+x*o[l+E]+y*o[u+E];return r}}class LM extends Ma{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class PM extends Ma{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new PM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new LM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new CM(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case ia:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&AM(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=ia;class oo extends Mi{constructor(e,t,n){super(e,t,n)}}oo.prototype.ValueTypeName="bool";oo.prototype.ValueBufferType=Array;oo.prototype.DefaultInterpolation=na;oo.prototype.InterpolantFactoryMethodLinear=void 0;oo.prototype.InterpolantFactoryMethodSmooth=void 0;class gm extends Mi{}gm.prototype.ValueTypeName="color";class Gr extends Mi{}Gr.prototype.ValueTypeName="number";class IM extends Ma{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Wr extends Mi{InterpolantFactoryMethodLinear(e){return new IM(this.times,this.values,this.getValueSize(),e)}}Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;class ao extends Mi{constructor(e,t,n){super(e,t,n)}}ao.prototype.ValueTypeName="string";ao.prototype.ValueBufferType=Array;ao.prototype.DefaultInterpolation=na;ao.prototype.InterpolantFactoryMethodLinear=void 0;ao.prototype.InterpolantFactoryMethodSmooth=void 0;class $r extends Mi{}$r.prototype.ValueTypeName="vector";class DM{constructor(e="",t=-1,n=[],i=rg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(UM(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Mi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=RM(l);l=Cf(l,1,h),c=Cf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Gr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,v){if(f.length!==0){const g=[],m=[];mm(f,g,m,p),g.length!==0&&v.push(new u(d,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){const x=d[p];g.push(x.time),m.push(x.morphTarget===v?1:0)}i.push(new Gr(".morphTargetInfluence["+v+"]",g,m))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n($r,f+".position",d,"pos",i),n(Wr,f+".quaternion",d,"rot",i),n($r,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function NM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gr;case"vector":case"vector2":case"vector3":case"vector4":return $r;case"color":return gm;case"quaternion":return Wr;case"bool":case"boolean":return oo;case"string":return ao}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function UM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=NM(s.type);if(s.times===void 0){const t=[],n=[];mm(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const rs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class kM{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const OM=new kM;class lo{constructor(e){this.manager=e!==void 0?e:OM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}lo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Li={};class FM extends Error{constructor(e,t){super(e),this.response=t}}class vm extends lo{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=rs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:i});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Li[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let v=0;const g=new ReadableStream({start(m){_();function _(){u.read().then(({done:x,value:y})=>{if(x)m.close();else{v+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let S=0,T=h.length;S<T;S++){const C=h[S];C.onProgress&&C.onProgress(E)}m.enqueue(y),_()}},x=>{m.error(x)})}}});return new Response(g)}else throw new FM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{rs.add(e,c);const h=Li[e];delete Li[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class BM extends lo{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=rs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=sa("img");function l(){h(),rs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class zM extends lo{constructor(e){super(e)}load(e,t,n,i){const r=new qt,o=new BM(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class jl extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class VM extends jl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vc=new Xe,Lf=new R,Pf=new R;class Vu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nu,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pf),t.updateMatrixWorld(),Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class HM extends Vu{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=zr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class GM extends jl{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new HM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const If=new Xe,To=new R,Hc=new R;class WM extends Vu{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),To.setFromMatrixPosition(e.matrixWorld),n.position.copy(To),Hc.copy(n.position),Hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hc),n.updateMatrixWorld(),i.makeTranslation(-To.x,-To.y,-To.z),If.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(If)}}class $M extends jl{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new WM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class XM extends Vu{constructor(){super(new Uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class su extends jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new XM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class jo{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class qM extends lo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=rs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return rs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),rs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});rs.add(e,l),r.manager.itemStart(e)}}const Hu="\\[\\]\\.:\\/",KM=new RegExp("["+Hu+"]","g"),Gu="[^"+Hu+"]",YM="[^"+Hu.replace("\\.","")+"]",jM=/((?:WC+[\/:])*)/.source.replace("WC",Gu),ZM=/(WCOD+)?/.source.replace("WCOD",YM),JM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),QM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),e1=new RegExp("^"+jM+ZM+JM+QM+"$"),t1=["material","materials","bones","map"];class n1{constructor(e,t,n){const i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class bt{constructor(e,t,n){this.path=t,this.parsedPath=n||bt.parseTrackName(t),this.node=bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new bt.Composite(e,t,n):new bt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(KM,"")}static parseTrackName(e){const t=e1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);t1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}bt.Composite=n1;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mu);class i1{constructor(e,t){N(this,"camera");N(this,"view","fpv");N(this,"replayMode","lbw");N(this,"src");N(this,"eye",new R);N(this,"target",new R);N(this,"smoothEye",new R);N(this,"smoothTarget",new R);N(this,"hasSmooth",!1);N(this,"portrait",!1);this.camera=e,this.src=t}setView(e){this.view=e,this.hasSmooth=!1}setReplayMode(e){this.replayMode=e}getView(){return this.view}setPortrait(e){this.portrait=e}setFov(e){const t=this.portrait?Math.min(80,e*1.4):e;Math.abs(this.camera.fov-t)>.01&&(this.camera.fov=t,this.camera.updateProjectionMatrix())}update(e,t,n,i){if(t){const r=n*n*(3-2*n);if(this.replayMode==="wide"){this.setFov(46-r*12),this.camera.position.set(0,pl+r*.55,Ho-r*10.5),this.camera.lookAt(0,.35+r*.3,.2);return}this.setFov(44-r*14),this.camera.position.set(0,pl+r*.75,Ho-r*11.5),this.camera.lookAt(0,.55+r*.75,.3*r);return}switch(this.view){case"fpv":{const r=Math.sin(e*.0016)*.005,o=Math.cos(e*9e-4)*.004;this.setFov(46),this.camera.position.set(o,pl+r,Ho),this.camera.lookAt(0,.8,0);break}case"broadcast":this.setFov(13),this.camera.position.set(0,8,Gt+45),this.camera.lookAt(0,.85,1);break;case"keeper":{if(this.src.getKeeperEye(this.eye,this.target),!this.hasSmooth)this.smoothEye.copy(this.eye),this.smoothTarget.copy(this.target),this.hasSmooth=!0;else{const r=1-Math.exp(-i*12);this.smoothEye.lerp(this.eye,r),this.smoothTarget.lerp(this.target,r)}this.setFov(this.src.keeperUp?56:25),this.camera.position.copy(this.smoothEye),this.camera.lookAt(this.smoothTarget);break}}}}const U={hips:0,spine:1,chest:2,neck:3,head:4,shoulderL:5,elbowL:6,wristL:7,shoulderR:8,elbowR:9,wristR:10,hipL:11,kneeL:12,ankleL:13,hipR:14,kneeR:15,ankleR:16},Gs=17,se={hipsPos:51,footL:54,footR:58,batGrip:62,batTip:65,batFace:68,legIK:71,armIK:72,poleL:73,poleR:76},gi=79,s1=.96,r1={shoulderL:[0,0,.08],shoulderR:[0,0,-.08],elbowL:[-.12,0,0],elbowR:[-.12,0,0],hipsPos:[0,s1,0],footL:[.11,0,.03,.1],footR:[-.11,0,.03,-.1],batGrip:[0,.9,.3],batTip:[0,-1,0],batFace:[0,0,1],poleL:[.6,-.4,-1],poleR:[-.6,-.4,-1]};function Sn(s,e){const t=e?new Float32Array(e):new Float32Array(gi),n=e?s:{...r1,...s};for(const r of Object.keys(U)){const o=n[r];if(o){const a=U[r]*3;t[a]=o[0],t[a+1]=o[1],t[a+2]=o[2]}}const i=(r,o)=>{if(o)for(let a=0;a<o.length;a++)t[r+a]=o[a]};return i(se.hipsPos,n.hipsPos),i(se.footL,n.footL),i(se.footR,n.footR),i(se.batGrip,n.batGrip),i(se.batTip,n.batTip),i(se.batFace,n.batFace),i(se.poleL,n.poleL),i(se.poleR,n.poleR),n.legIK!==void 0&&(t[se.legIK]=n.legIK),n.armIK!==void 0&&(t[se.armIK]=n.armIK),t}function Ut(s,e){return Sn(e,s)}const o1=[[U.shoulderL,U.shoulderR],[U.elbowL,U.elbowR],[U.wristL,U.wristR],[U.hipL,U.hipR],[U.kneeL,U.kneeR],[U.ankleL,U.ankleR]],Pl=new Int8Array(Gs);for(let s=0;s<Gs;s++)Pl[s]=s;for(const[s,e]of o1)Pl[s]=e,Pl[e]=s;function ym(s,e){for(let n=0;n<Gs;n++){const i=Pl[n]*3,r=n*3;e[r]=s[i],e[r+1]=-s[i+1],e[r+2]=-s[i+2]}const t=(n,i)=>{e[n]=-s[i],e[n+1]=s[i+1],e[n+2]=s[i+2]};return t(se.hipsPos,se.hipsPos),t(se.footL,se.footR),e[se.footL+3]=-s[se.footR+3],t(se.footR,se.footL),e[se.footR+3]=-s[se.footL+3],t(se.batGrip,se.batGrip),t(se.batTip,se.batTip),t(se.batFace,se.batFace),t(se.poleL,se.poleR),t(se.poleR,se.poleL),e[se.legIK]=s[se.legIK],e[se.armIK]=s[se.armIK],e}function Ii(s,e,t,n){for(let i=0;i<gi;i++)n[i]=s[i]+(e[i]-s[i])*t;return n}function Gc(s,e){return e.set(s),e}class xm{constructor(e,t=!1){N(this,"keys");N(this,"loop");N(this,"duration");this.keys=e,this.loop=t,this.duration=e[e.length-1].t}sample(e,t){const n=this.keys,i=n.length;if(i===1)return Gc(n[0].pose,t);let r=e;if(this.loop)r=(r%this.duration+this.duration)%this.duration;else{if(r<=n[0].t)return Gc(n[0].pose,t);if(r>=n[i-1].t)return Gc(n[i-1].pose,t)}let o=0;for(;o<i-2&&n[o+1].t<=r;)o++;const a=n[o],l=n[o+1],c=o>0?n[o-1]:this.loop?n[i-2]:a,h=o+2<i?n[o+2]:this.loop?n[1]:l,u=Math.max(1e-6,l.t-a.t),d=(r-a.t)/u,f=d*d,p=f*d,v=c.pose,g=a.pose,m=l.pose,_=h.pose;for(let x=0;x<gi;x++){const y=v[x],E=g[x],S=m[x],T=_[x];t[x]=.5*(2*E+(-y+S)*d+(2*y-5*E+4*S-T)*f+(-y+3*E-3*S+T)*p)}return t}}function Qt(s){const e=s<0?0:s>1?1:s;return e*e*(3-2*e)}const tn=Sn({legIK:1,armIK:1,hipsPos:[-.01,.885,-.02],hips:[.14,.18,0],spine:[.16,.06,.02],chest:[.1,.06,0],neck:[.06,.55,0],head:[.14,.72,-.05],footL:[.24,0,.04,.35],footR:[-.23,0,0,.08],batGrip:[0,.84,.29],batTip:[-.1,-.95,-.04],batFace:[1,0,.15],poleL:[.9,-.5,-.1],poleR:[-.5,-.9,.3]}),Fo=Ut(tn,{hipsPos:[-.04,.875,0],hips:[.15,.22,0],spine:[.15,.06,.02],chest:[.08,.07,0],neck:[.04,.55,0],head:[.14,.68,-.05],footR:[-.3,0,.07,.05],footL:[.21,0,.07,.35],batGrip:[-.1,1.06,.25],batTip:[-.4,.86,.2],batFace:[.15,-.35,1],poleL:[.8,-.2,-.4],poleR:[-.6,-.8,.2]}),ol={footR:[-.3,0,.06,.05]},Ji={forward_defence:Ut(tn,{...ol,hipsPos:[.3,.8,.05],hips:[.15,.6,0],spine:[.32,.12,0],chest:[.16,.12,0],neck:[.15,.3,0],head:[.36,.33,-.04],footL:[.8,0,.14,.6],batGrip:[.84,.84,.3],batTip:[-.12,-1,-.02],batFace:[1,-.25,-.1],poleL:[.8,.5,-.4],poleR:[-.1,-1,.5]}),back_defence:Ut(tn,{hipsPos:[-.14,.92,.13],hips:[.08,.38,0],spine:[.1,.1,0],chest:[.06,.08,0],neck:[.1,.45,0],head:[.34,.55,-.03],footR:[-.4,0,.2,.15],footL:[.16,0,.16,.45],batGrip:[.22,1.02,.36],batTip:[.06,-1,-.06],batFace:[1,-.1,-.15],poleL:[.6,.8,-.2],poleR:[-.3,-1,.5]}),flick_miss:Ut(tn,{...ol,hipsPos:[.28,.8,.08],hips:[.16,.45,0],spine:[.26,.18,-.04],chest:[.14,.16,-.03],neck:[.1,.2,0],head:[.34,.28,0],footL:[.72,0,.14,.55],footR:[-.28,0,.08,.1],batGrip:[.64,.84,.14],batTip:[.42,-.42,-.68],batFace:[.35,-.25,-.9],poleL:[.75,.45,-.5],poleR:[-.15,-.95,.45]}),drive_miss:Ut(tn,{...ol,hipsPos:[.36,.78,.07],hips:[.18,.55,0],spine:[.35,.1,0],chest:[.15,.1,0],neck:[.15,.35,0],head:[.38,.35,-.03],footL:[.9,0,.18,.65],batGrip:[.86,.86,.42],batTip:[.35,-.92,.15],batFace:[.9,0,.4],poleL:[.8,.5,-.3],poleR:[-.1,-1,.5]}),sweep_miss:Ut(tn,{hipsPos:[.22,.6,.06],hips:[.24,.52,0],spine:[.26,.14,-.04],chest:[.12,.1,-.03],neck:[.06,.28,0],head:[.18,.4,0],footL:[.8,0,.08,1.2],footR:[-.48,0,-.02,1.05],batGrip:[.6,.64,.12],batTip:[.58,-.18,-.78],batFace:[.35,-.85,-.3],poleL:[.82,.55,-.35],poleR:[0,-.95,.45]}),slog_sweep_miss:Ut(tn,{hipsPos:[.24,.58,.08],hips:[.26,.6,0],spine:[.24,.18,-.05],chest:[.1,.14,-.04],neck:[.06,.24,0],head:[.18,.34,0],footL:[.84,0,.12,1.22],footR:[-.5,0,-.02,1.08],batGrip:[.58,.78,.1],batTip:[.56,.22,-.8],batFace:[.4,-.1,-.9],poleL:[.78,.6,-.35],poleR:[-.1,-.9,.5]}),reverse_sweep_miss:Ut(tn,{hipsPos:[.18,.62,.04],hips:[.24,.36,0],spine:[.26,-.1,.04],chest:[.12,-.12,.03],neck:[.06,.42,0],head:[.18,.55,0],footL:[.74,0,.06,1.15],footR:[-.46,0,-.04,1],batGrip:[.56,.68,.2],batTip:[.52,-.12,.84],batFace:[.42,-.8,.4],poleL:[.65,.45,.45],poleR:[-.35,-.9,-.25]}),pull_miss:Ut(tn,{hipsPos:[-.14,.88,.12],hips:[.08,.52,0],spine:[.1,.22,-.04],chest:[.06,.18,-.03],neck:[.06,.24,0],head:[.26,.32,0],footR:[-.36,0,.16,.18],footL:[.26,0,.08,.65],batGrip:[.26,1.06,.12],batTip:[.54,.06,-.84],batFace:[.35,-.45,-.82],poleL:[.75,.4,-.5],poleR:[-.2,-.85,.45]}),no_shot:Ut(tn,{...ol,hipsPos:[.28,.82,.04],hips:[.12,.55,0],spine:[.22,.12,0],chest:[.1,.1,0],neck:[.12,.35,0],head:[.3,.4,-.03],footL:[.78,0,.12,.55],batGrip:[.05,1.42,.24],batTip:[-.55,.75,.12],batFace:[0,.2,1],poleL:[.5,-.6,.5],poleR:[-.6,-.6,.4]})},a1={flick_miss:Ut(Ji.flick_miss,{hips:[.12,.62,0],spine:[.2,.22,-.04],chest:[.1,.2,-.03],batGrip:[.58,1.12,-.04],batTip:[.52,.12,-.84],batFace:[-.25,-.3,-.92]}),drive_miss:Ut(Ji.drive_miss,{hips:[.12,.75,0],spine:[.2,.25,0],chest:[.05,.1,0],batGrip:[.6,1.5,.22],batTip:[-.3,.85,-.35],batFace:[-.5,0,1],poleL:[.3,1,0],poleR:[0,-.5,1]}),sweep_miss:Ut(Ji.sweep_miss,{hips:[.22,.62,0],spine:[.22,.18,-.04],batGrip:[.54,.78,-.06],batTip:[-.12,.05,-.99],batFace:[.2,-.88,-.35]}),slog_sweep_miss:Ut(Ji.slog_sweep_miss,{hips:[.22,.68,0],spine:[.18,.22,-.05],chest:[.06,.18,-.04],batGrip:[.54,1.06,0],batTip:[-.36,.64,-.68],batFace:[-.3,-.3,-.9]}),reverse_sweep_miss:Ut(Ji.reverse_sweep_miss,{hips:[.22,.24,0],spine:[.22,-.18,.04],chest:[.1,-.2,.03],batGrip:[.5,.78,.26],batTip:[.05,.1,.99],batFace:[.25,-.84,.46]}),pull_miss:Ut(Ji.pull_miss,{hips:[.08,.66,0],spine:[.12,.26,-.04],chest:[.06,.24,-.03],batGrip:[.22,1.14,-.04],batTip:[-.36,.25,-.9],batFace:[-.25,-.35,-.9]})},l1=["back_defence","pull_miss"];function _m(s){return l1.includes(s)}function c1(s){return Ji[s]}function Df(s){const e=Ji[s],t=_m(s),n=Ii(Fo,e,.45,new Float32Array(gi));t?n[se.footR+1]=.1:(n[se.footL]=(Fo[se.footL]+e[se.footL])*.5,n[se.footL+1]=.14,n[se.hipsPos+1]=Math.min(Fo[se.hipsPos+1],e[se.hipsPos+1])+.04);const i=(h,u,d,f)=>{for(let p=0;p<3;p++)h[se.batGrip+p]=u[p],h[se.batTip+p]=d[p],h[se.batFace+p]=f[p]},r=[e[se.batGrip],e[se.batGrip+1],e[se.batGrip+2]],o=Ii(n,e,.78,new Float32Array(gi));switch(s){case"flick_miss":i(n,[.12,1.12,.34],[-.15,.85,.45],[.4,-.2,-.9]),i(o,[.54,.9,.38],[.45,-.58,.42],[.55,-.15,-.82]);break;case"sweep_miss":i(n,[.18,1.08,.36],[-.2,.65,.72],[.55,-.55,-.6]),i(o,[.5,.74,.34],[.35,-.18,.92],[.5,-.78,-.35]);break;case"slog_sweep_miss":i(n,[.06,.96,.38],[-.4,.25,.88],[.7,-.4,-.55]),i(o,[.5,.72,.36],[.5,-.25,.82],[.65,-.35,-.65]);break;case"reverse_sweep_miss":i(n,[.18,.98,.04],[-.24,.55,-.78],[.5,-.58,.62]),i(o,[.42,.72,.12],[.3,-.15,-.94],[.45,-.76,.42]);break;case"pull_miss":i(n,[-.12,1.24,.32],[-.38,.82,.42],[.3,-.3,-.9]),i(o,[.18,1.12,.34],[.32,-.02,.94],[.45,-.4,-.8]);break;case"no_shot":break;default:i(n,[-.06+r[0]*.15,1.16,.27],[-.32,.9,.18],[.2,-.3,1]),i(o,[r[0]*.75,Math.max(r[1],.95)+.08,r[2]],[-.75,-.6,0],[.6,-.2,.6]);break}const a=t?se.footR:se.footL;for(let h=0;h<4;h++)o[a+h]=e[a+h];const l=a1[s]??Ut(e,{}),c=Ut(l,{});return c[se.hipsPos+1]=Math.min(.9,l[se.hipsPos+1]+.07),c[U.spine*3]*=.6,c[U.hips*3]*=.7,c[se.batGrip+1]=.92,c[se.batTip]=.05,c[se.batTip+1]=-1,c[se.batTip+2]=.08,c[se.batFace]=1,c[se.batFace+1]=0,c[se.batFace+2]=.2,new xm([{t:-.42,pose:Fo},{t:-.24,pose:n},{t:-.1,pose:o},{t:0,pose:e},{t:.3,pose:l},{t:1,pose:c},{t:1.8,pose:c}])}const h1={stepLen:1.45,stance:.36,lift:.22,width:.08,bob:.045,hipY:.93,armSwing:.75,elbow:-1.45,lean:.16},u1={stepLen:.95,stance:.42,lift:.13,width:.09,bob:.03,hipY:.94,armSwing:.45,elbow:-1.2,lean:.1},d1={stepLen:.55,stance:.6,lift:.07,width:.1,bob:.018,hipY:.95,armSwing:.3,elbow:-.3,lean:.04},f1=Sn({legIK:1,armIK:0});function Wc(s,e,t,n,i){i.set(n);const r=e.stepLen,o=e.stance,a=s/(2*r);let l=0;for(let h=0;h<2;h++){const u=h===0?0:.5,d=a-u,f=Math.floor(d),p=d-f;h===0&&(l=p);const v=(f+o/2+u)*2*r;let g=v,m=0;if(p>=o){const y=(p-o)/(1-o);g=v+2*r*Qt(y),m=e.lift*t*Math.sin(Math.PI*y)}const _=s+(h===0?.04:-.04);g=_+(g-_)*t;const x=h===0?se.footL:se.footR;i[x]=h===0?e.width:-e.width,i[x+1]=m,i[x+2]=g,i[x+3]=h===0?.06:-.06}const c=2*Math.PI*l;return i[se.hipsPos]=0,i[se.hipsPos+1]=e.hipY-e.bob*t*Math.cos(2*c-2*Math.PI*o),i[se.hipsPos+2]=s,i[U.hips*3]=e.lean*t,i[U.hips*3+1]=.12*t*Math.cos(c),i[U.chest*3+1]=-.14*t*Math.cos(c),i[U.spine*3]=.05*t,i[U.shoulderL*3]=e.armSwing*t*Math.cos(c),i[U.shoulderR*3]=-e.armSwing*t*Math.cos(c),i[U.elbowL*3]=e.elbow*(.4+.6*t),i[U.elbowR*3]=e.elbow*(.4+.6*t),i[se.legIK]=1,i}const Nf=f1;function bm(s){const e=s?.6:1,t=s?1.25:1,n=s?.65:1,i=s?.45:1,r=Sn({legIK:1,hipsPos:[.02,.96+.14*i,-2.2*e],hips:[.05,-.45*n,0],spine:[.05,-.15*n,0],chest:[0,-.2*n,0],neck:[0,.35*n,0],head:[.05,.35*n,0],footL:[.08,.3*i+.05,-1.95*e,-.3],footR:[-.05,.2*i+.05,-2.5*e,-.6],shoulderL:[-1.4,0,.3],elbowL:[-1,0,0],shoulderR:[-1.2,0,-.2],elbowR:[-1.4,0,0]}),o=Sn({legIK:1,hipsPos:[0,.98,-1.05*e],hips:[.05,-1.25*n,.05],spine:[.05,-.2*n,0],chest:[-.05,-.15*n,0],neck:[0,.6*n,0],head:[0,.85*n,0],footR:[0,0,-.95*e,-1.35*n],footL:[.1,.32*(s?.6:1),-.45*e,-.4],shoulderL:[-.2,0,2.5],elbowL:[-.25,0,0],shoulderR:[.25,0,-.5],elbowR:[-.3,0,0]}),a=Sn({legIK:1,hipsPos:[.04,.96,-.5*e],hips:[.1,-.9*n,0],spine:[.08,-.25*n,0],chest:[.05,-.2*n,0],neck:[0,.5*n,0],head:[.05,.7*n,0],footL:[.12,0,.02,-.35*n],footR:[0,0,-.95*e,-1.35*n],shoulderL:[.2,0,1.6],elbowL:[-.8,0,0],shoulderR:[0,0,-1.75],elbowR:[-.05,0,0]}),l=Sn({legIK:1,hipsPos:[.06,.94,-.32*e],hips:[.18*(s?.6:1),-.35*n,0],spine:[.15*(s?.5:1),-.1*n,0],chest:[.1,0,-.05],neck:[0,.15*n,0],head:[.05,.25*n,0],footL:[.12,0,.02,-.35*n],footR:[0,.12,-.75*e,-1.1*n],shoulderL:[.7,0,.45],elbowL:[-1.6,0,0],shoulderR:[0,0,s?-3.05:-2.95],elbowR:[0,0,0],wristR:[s?-.7:-.3,0,0]}),c=Sn({legIK:1,hipsPos:[.08,s?.9:.84,.25*e],hips:[.45*(s?.5:1),.2,0],spine:[.35*(s?.5:1),.15,0],chest:[.2*(s?.6:1),.1,0],neck:[-.25,0,0],head:[-.25,-.1,0],footL:[.12,.02,.02,-.35*n],footR:[.1,.28*(s?.6:1),.55*e,-.2],shoulderL:[1,0,.35],elbowL:[-1.2,0,0],shoulderR:[-.6,0,-4.9],elbowR:[-.3,0,0]}),h=Sn({legIK:1,hipsPos:[.12,.9,1*e],hips:[.3*(s?.5:1),.25,0],spine:[.2,.05,0],chest:[.1,0,0],neck:[-.1,0,0],head:[-.1,-.2,0],footL:[.2,.18,.75*e,-.1],footR:[.1,0,1.15*e,.1],shoulderL:[.5,0,.25],elbowL:[-1.3,0,0],shoulderR:[-.4,0,-6],elbowR:[-.9,0,0]}),u=Sn({legIK:1,hipsPos:[.18,.95,1.9*e],hips:[.12,.3,0],spine:[.1,0,0],chest:[.05,0,0],neck:[-.05,0,0],head:[-.05,-.15,0],footL:[.3,0,2*e,.2],footR:[.1,.05,1.7*e,.3],shoulderL:[.2,0,.15],elbowL:[-.8,0,0],shoulderR:[-.2,0,-6.2],elbowR:[-.6,0,0]});return{clip:new xm([{t:-.55*t,pose:r},{t:-.3*t,pose:o},{t:-.1*t,pose:a},{t:0,pose:l},{t:.22*t,pose:c},{t:.5*t,pose:h},{t:.9*t,pose:u}]),gatherT:-.55*t,gatherZ:-2.2*e,blend:.16*t,run:s?u1:h1,runEndSpeed:s?3.6:6.6,releasePose:l,endT:.9*t}}const Uf=bm(!1),p1=bm(!0),ua=Sn({legIK:1,hipsPos:[0,.5,-.1],hips:[.55,0,0],spine:[.22,0,0],chest:[.1,0,0],neck:[-.35,0,0],head:[-.3,0,0],footL:[.25,0,0,.4],footR:[-.25,0,0,-.4],shoulderL:[-1,0,.12],elbowL:[-.55,0,0],shoulderR:[-1,0,-.12],elbowR:[-.55,0,0]}),kf=Ut(ua,{hipsPos:[0,.76,-.06],hips:[.5,0,0],spine:[.25,0,0],chest:[.05,0,0],neck:[-.35,0,0],head:[-.3,0,0],footL:[.3,0,0,.35],footR:[-.3,0,0,-.35],shoulderL:[-.75,0,.2],elbowL:[-1.05,0,0],wristL:[-.25,-1.1,0],shoulderR:[-.75,0,-.2],elbowR:[-1.05,0,0],wristR:[-.25,1.1,0]}),Of=Ut(ua,{hipsPos:[0,.86,-.06],hips:[.5,0,0],spine:[.25,0,0],neck:[-.42,0,0],head:[-.3,0,0],footL:[.22,0,0,.25],footR:[-.22,0,0,-.25],shoulderL:[-.5,0,.18],elbowL:[-.3,0,0],shoulderR:[-.5,0,-.18],elbowR:[-.3,0,0]}),m1=Ut(ua,{hipsPos:[0,.98,0],hips:[-.05,0,0],spine:[-.1,0,0],chest:[-.05,0,0],neck:[.08,0,0],head:[.1,0,0],footL:[.18,0,.02,.2],footR:[-.18,0,0,-.2],shoulderL:[-2.75,0,.4],elbowL:[-.3,0,0],shoulderR:[-2.75,0,-.4],elbowR:[-.3,0,0]}),Zl=Sn({legIK:1,hipsPos:[0,.95,0],hips:[.04,0,0],footL:[.13,0,.02,.2],footR:[-.13,0,0,-.2],shoulderL:[.05,0,.12],elbowL:[-.25,0,0],shoulderR:[.05,0,-.12],elbowR:[-.25,0,0]}),Mm=Ut(Zl,{hipsPos:[0,.94,0],footL:[.1,0,.3,.05],footR:[-.1,.03,-.3,-.05],shoulderL:[.35,0,.1],shoulderR:[-.35,0,-.1]}),g1=ym(Mm,new Float32Array(gi)),v1=Sn({legIK:1,hipsPos:[0,.72,-.08],hips:[.55,0,0],spine:[.25,0,0],neck:[-.45,0,0],head:[-.35,0,0],footL:[.27,0,0,.3],footR:[-.27,0,0,-.3],shoulderL:[-.95,0,.12],elbowL:[-.5,0,0],shoulderR:[-.95,0,-.12],elbowR:[-.5,0,0]}),y1=Ut(Zl,{hipsPos:[0,.97,0],spine:[-.1,0,0],head:[.08,0,0],shoulderL:[-2.7,0,.35],elbowL:[-.3,0,0],shoulderR:[-2.7,0,-.35],elbowR:[-.3,0,0]}),Ff=Ut(Zl,{shoulderL:[-.35,0,.2],elbowL:[-1.3,0,0],shoulderR:[-.35,0,-.2],elbowR:[-1.3,0,0]}),Bf=Sn({legIK:1,hipsPos:[0,.95,0],hips:[.05,0,0],spine:[.04,0,0],footL:[.12,0,.03,.15],footR:[-.12,0,0,-.15],shoulderL:[.05,0,.14],elbowL:[-.35,0,0],shoulderR:[-.35,0,-.12],elbowR:[-.35,0,0],wristR:[.1,0,0]});function x1(s){for(let e=0;e<51;e++){let t=s[e];for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;s[e]=t}return s}function qn(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Tt;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=zf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const p=zf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function zf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Wt(o,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Vf(s,e){if(e===og)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Zh||e===kp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Zh)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class _1 extends lo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new T1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new k1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new I1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new M1(t)}),this.register(function(t){return new F1(t)}),this.register(function(t){return new B1(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=jo.extractUrlBase(e);o=jo.resolveURL(c,this.path)}else o=jo.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new vm(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sm){try{o[ot.KHR_BINARY_GLTF]=new z1(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Q1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:o[u]=new S1;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[u]=new V1(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[u]=new H1;break;case ot.KHR_MESH_QUANTIZATION:o[u]=new G1;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function b1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class M1{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new su(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $M(h),c.distance=u;break;case"spot":c=new GM(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class S1{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){const i=[];e.color=new Oe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(i)}}class w1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class T1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}}class E1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class A1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class R1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ot)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class C1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class L1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(a[0],a[1],a[2],xn),Promise.all(r)}}class P1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class I1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ot)),Promise.all(r)}}class D1{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class N1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class U1{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class k1{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class O1{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class F1{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class B1{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const v=new Xe,g=new R,m=new an,_=new R(1,1,1),x=new Al(p.geometry,p.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(g,m,_));for(const y in l)if(y==="_COLOR_0"){const E=l[y];x.instanceColor=new Tr(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);wt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Sm="glTF",Eo=12,Hf={JSON:1313821514,BIN:5130562};class z1{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Eo,r=new DataView(e,Eo);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Hf.JSON){const c=new Uint8Array(e,Eo+o,a);this.content=n.decode(c)}else if(l===Hf.BIN){const c=Eo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class V1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=ru[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=ru[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Er[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const v=f.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}u(f)},a,c,xn,d)})})}}class H1{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class G1{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class wm extends Ma{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,v=p-c,g=-2*f+3*d,m=f-d,_=1-g,x=m-d+u;for(let y=0;y!==a;y++){const E=o[v+y+a],S=o[v+y+l]*h,T=o[p+y+a],C=o[p+y]*h;r[y]=_*E+x*S+g*T+m*C}return r}}const W1=new an;class $1 extends wm{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return W1.fromArray(r).normalize().toArray(r),r}}const Vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gf={9728:yn,9729:In,9984:Ep,9985:ml,9986:Uo,9987:ki},Wf={33071:ss,33648:wl,10497:Un},$c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ru={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},X1={CUBICSPLINE:void 0,LINEAR:ia,STEP:na},Xc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function q1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),s.DefaultMaterial}function _s(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Di(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function K1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Y1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function j1(s){let e;const t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qc(t.attributes):e=s.indices+":"+qc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+qc(s.targets[n]);return e}function qc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ou(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Z1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const J1=new Xe;class Q1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new zM(this.options.manager):this.textureLoader=new qM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return _s(r,a,i),Di(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(jo.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=$c[i.type],a=Er[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Wt(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=$c[i.type],c=Er[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,g;if(f&&f!==u){const m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let x=t.cache.get(_);x||(v=new c(a,m*f,i.count*f/h),x=new em(v,f/h),t.cache.add(_,x)),g=new ra(x,l,d%f/h,p)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),g=new Wt(v,l,p);if(i.sparse!==void 0){const m=$c.SCALAR,_=Er[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new _(o[1],x,i.sparse.count*m),S=new c(o[2],y,i.sparse.count*l);a!==null&&(g=new Wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,C=E.length;T<C;T++){const M=E[T];if(g.setX(M,S[T*l]),l>=2&&g.setY(M,S[T*l+1]),l>=3&&g.setZ(M,S[T*l+2]),l>=4&&g.setW(M,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Gf[d.magFilter]||In,h.minFilter=Gf[d.minFilter]||ki,h.wrapS=Wf[d.wrapS]||Un,h.wrapT=Wf[d.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==yn&&h.minFilter!==In,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(v){const g=new qt(v);g.needsUpdate=!0,d(g)}),t.load(jo.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Di(u,o),u.userData.mimeType=o.mimeType||Z1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new rm,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new sm,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ut}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){const u=i[ot.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],xn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ot)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tn);const h=r.alphaMode||Xc.OPAQUE;if(h===Xc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Xc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){const u=r.emissiveFactor;a.emissive=new Oe().setRGB(u[0],u[1],u[2],xn)}return r.emissiveTexture!==void 0&&o!==Ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Di(u,r),t.associations.set(u,{materials:e}),r.extensions&&_s(i,u,r),u})}createUniqueName(e){const t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return $f(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=j1(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=$f(new Tt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?q1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const v=h[f],g=o[f];let m;const _=c[f];if(g.mode===Vn.TRIANGLES||g.mode===Vn.TRIANGLE_STRIP||g.mode===Vn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new nm(v,_):new $e(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Vn.TRIANGLE_STRIP?m.geometry=Vf(m.geometry,kp):g.mode===Vn.TRIANGLE_FAN&&(m.geometry=Vf(m.geometry,Zh));else if(g.mode===Vn.LINES)m=new Kb(v,_);else if(g.mode===Vn.LINE_STRIP)m=new Kl(v,_);else if(g.mode===Vn.LINE_LOOP)m=new Yb(v,_);else if(g.mode===Vn.POINTS)m=new jb(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Y1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Di(m,r),g.extensions&&_s(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&_s(i,u[0],r),u[0];const d=new vn;r.extensions&&_s(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mn(ii.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Uu(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Di(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Xe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ql(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],v=f.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let _=0,x=d.length;_<x;_++){const y=d[_],E=f[_],S=p[_],T=v[_],C=g[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const M=n._createAnimationTracks(y,E,S,T,C);if(M)for(let b=0;b<M.length;b++)m.push(M[b])}return new DM(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,J1)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ou:c.length>1?h=new vn:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Di(h,r),r.extensions&&_s(n,h,r),r.matrix!==void 0){const u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new vn;n.name&&(r.name=i.createUniqueName(n.name)),Di(r,n),n.extensions&&_s(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof jn||d instanceof qt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];ji[r.path]===ji.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ji[r.path]){case ji.weights:c=Gr;break;case ji.rotation:c=Wr;break;case ji.position:case ji.scale:c=$r;break;default:switch(n.itemSize){case 1:c=Gr;break;case 2:case 3:default:c=$r;break}break}const h=i.interpolation!==void 0?X1[i.interpolation]:ia,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+ji[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ou(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Wr?$1:wm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function eS(s,e,t){const n=e.attributes,i=new hi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const h=ou(Er[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new R,l=new R;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const v=ou(Er[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new xi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function $f(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=ru[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return at.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Di(s,e),eS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?K1(s,e.targets,t):s})}function tS(s){const e=new Map,t=new Map,n=s.clone();return Tm(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Tm(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Tm(s.children[n],e.children[n],t)}const nS="/models/cricketer.glb",iS={[U.hips]:"Hips",[U.spine]:"Spine",[U.chest]:"Spine2",[U.neck]:"Neck",[U.head]:"Head",[U.shoulderL]:"LeftArm",[U.elbowL]:"LeftForeArm",[U.wristL]:"LeftHand",[U.shoulderR]:"RightArm",[U.elbowR]:"RightForeArm",[U.wristR]:"RightHand",[U.hipL]:"LeftUpLeg",[U.kneeL]:"LeftLeg",[U.ankleL]:"LeftFoot",[U.hipR]:"RightUpLeg",[U.kneeR]:"RightLeg",[U.ankleR]:"RightFoot"},sS=[[U.neck,U.head,"Neck","Head"],[U.shoulderL,U.elbowL,"LeftArm","LeftForeArm"],[U.elbowL,U.wristL,"LeftForeArm","LeftHand"],[U.shoulderR,U.elbowR,"RightArm","RightForeArm"],[U.elbowR,U.wristR,"RightForeArm","RightHand"],[U.hipL,U.kneeL,"LeftUpLeg","LeftLeg"],[U.kneeL,U.ankleL,"LeftLeg","LeftFoot"],[U.hipR,U.kneeR,"RightUpLeg","RightLeg"],[U.kneeR,U.ankleR,"RightLeg","RightFoot"]],rS=[U.hips,U.spine,U.chest,U.neck,U.head,U.shoulderL,U.elbowL,U.wristL,U.shoulderR,U.elbowR,U.wristR,U.hipL,U.kneeL,U.ankleL,U.hipR,U.kneeR,U.ankleR],oS=8,aS=.87;let Kc=null;const lS=.91;function cS(){return Kc||(Kc=new _1().loadAsync(nS).then(s=>hS(s.scene)).catch(s=>(console.warn("Player model failed to load; using procedural bodies.",s),null))),Kc}function hS(s){let e=null;if(s.traverse(O=>{O.isSkinnedMesh&&(e=O)}),!e)throw new Error("no skinned mesh");const t=e;t.skeleton.pose();let n=t.geometry;n.index&&(n=n.toNonIndexed());const i=n.attributes.uv,r=n.attributes.position.count/3,o=O=>O>.82?0:O>.65?1:O>.47?2:O>.28?3:4;s.updateMatrixWorld(!0);const a=new hi().setFromObject(s,!0),l=a.min.y+(a.max.y-a.min.y)*.058,c=a.min.y+(a.max.y-a.min.y)*.012,h=Math.abs(t.skeleton.getBoneByName("LeftHand").getWorldPosition(new R).z)-.004*(a.max.y-a.min.y),u=n.attributes.position,d=new R,f=new R,p=Array.from({length:oS},()=>[]);for(let O=0;O<r;O++){d.set(0,0,0);for(let k=0;k<3;k++)d.add(f.fromBufferAttribute(u,O*3+k).applyMatrix4(t.matrixWorld));d.multiplyScalar(1/3);let P=o(i.getY(O*3));d.y<c?P=6:d.y<l&&P!==1?P=5:Math.abs(d.z)>h&&d.y>a.min.y+(a.max.y-a.min.y)*.5&&(P=7),p[P].push(O)}const v=p.flat(),g=n,m=new Tt;for(const O of Object.keys(g.attributes)){if(O==="uv"||O==="normal")continue;const P=g.attributes[O],k=P.itemSize,W=P.array.constructor,V=new W(v.length*3*k);v.forEach((Z,G)=>{for(let Q=0;Q<3;Q++)for(let j=0;j<k;j++)V[(G*3+Q)*k+j]=P.array[(Z*3+Q)*k+j]}),m.setAttribute(O,new Wt(V,k,P.normalized))}let _=0;p.forEach((O,P)=>{m.addGroup(_*3,O.length*3,P),_+=O.length}),Em(m),t.geometry=m,t.frustumCulled=!1,t.castShadow=!0,s.updateMatrixWorld(!0);const y=t.skeleton.getBoneByName("LeftUpLeg").getWorldPosition(new R).y,E=new hi().setFromObject(s,!0),S=lS/Math.max(.01,y-E.min.y),T=O=>t.skeleton.getBoneByName(O).getWorldPosition(new R),C=(O,P)=>T(O).distanceTo(T(P))*S,M=T("LeftArm"),b=T("LeftUpLeg"),I={thigh:C("LeftUpLeg","LeftLeg"),shin:C("LeftLeg","LeftFoot"),upperArm:C("LeftArm","LeftForeArm"),forearm:C("LeftForeArm","LeftHand"),hipX:Math.abs(b.z)*S,shoulderX:Math.abs(M.z)*S,shoulderY:(M.y-E.min.y)*S-1.24,ankleY:(T("LeftFoot").y-E.min.y)*S};return{scene:s,scale:S,dims:I}}function Em(s){const e=s.attributes.position,t=e.count,n=new Float32Array(t*3),i=new Map,r=h=>`${e.getX(h).toFixed(4)},${e.getY(h).toFixed(4)},${e.getZ(h).toFixed(4)}`,o=new R,a=new R,l=new R,c=new R;for(let h=0;h<t;h+=3){o.fromBufferAttribute(e,h),a.fromBufferAttribute(e,h+1),l.fromBufferAttribute(e,h+2),c.subVectors(l,a).cross(o.clone().sub(a));for(let u=0;u<3;u++){const d=r(h+u);let f=i.get(d);f||(f=new R,i.set(d,f)),f.add(c)}}for(let h=0;h<t;h++){const u=i.get(r(h)),d=u.length()||1;n[h*3]=u.x/d,n[h*3+1]=u.y/d,n[h*3+2]=u.z/d}s.setAttribute("normal",new Wt(n,3))}const al=new an,ll=new an,dr=new R,Ao=new Xe;class uS{constructor(e,t,n,i){N(this,"root",new vn);N(this,"mesh");N(this,"bones",[]);N(this,"offsets",[]);N(this,"hipsLocal",new R);N(this,"headBone");const r=tS(e.scene);let o=null;r.traverse(l=>{l.isSkinnedMesh&&(o=l)}),this.mesh=o,this.mesh.material=i,this.mesh.frustumCulled=!1,this.root.rotation.y=-Math.PI/2,this.root.scale.setScalar(e.scale),this.root.add(r),n.add(this.root);const a=this.mesh.skeleton;for(let l=0;l<Gs;l++){const c=iS[l];this.bones.push(c?a.getBoneByName(c)??null:null),this.offsets.push(new an)}this.headBone=this.bones[U.head],this.headBone.scale.setScalar(aS),this.calibrate(t,n)}calibrate(e,t){const n=e.map(g=>g.quaternion.clone()),i=e[U.hips].position.clone(),r=t.position.clone(),o=t.quaternion.clone();t.position.set(0,0,0),t.quaternion.identity();for(const g of e)g.quaternion.identity();e[U.hips].position.set(0,.96,0),e[U.shoulderL].rotation.set(0,0,Math.PI/2),e[U.shoulderR].rotation.set(0,0,-Math.PI/2),this.mesh.skeleton.pose(),t.updateMatrixWorld(!0);const a=this.mesh.skeleton,l=new R,c=new R,h=new R,u=new R,d=new an,f=new an,p=new an;for(const[g,m,_,x]of sS){const y=a.getBoneByName(_),E=a.getBoneByName(x);!y||!E||(y.getWorldPosition(l),E.getWorldPosition(c),u.subVectors(c,l).normalize(),e[g].getWorldPosition(l),e[m].getWorldPosition(c),h.subVectors(c,l).normalize(),d.setFromUnitVectors(h,u),e[g].getWorldQuaternion(f),e[g].parent.getWorldQuaternion(p),e[g].quaternion.copy(p.invert().multiply(d.multiply(f))),e[g].updateMatrixWorld(!0))}for(let g=0;g<Gs;g++){const m=this.bones[g];m&&(e[g].getWorldQuaternion(ll),m.getWorldQuaternion(al),this.offsets[g].copy(ll.invert()).multiply(al))}this.bones[U.hips].getWorldPosition(dr),this.hipsLocal.copy(e[U.hips].worldToLocal(dr.clone())),e.forEach((g,m)=>g.quaternion.copy(n[m])),e[U.hips].position.copy(i),t.position.copy(r),t.quaternion.copy(o),t.updateMatrixWorld(!0)}retarget(e){const t=this.bones[U.hips];dr.copy(this.hipsLocal).applyMatrix4(e[U.hips].matrixWorld),t.parent.updateWorldMatrix(!0,!1),Ao.copy(t.parent.matrixWorld).invert(),t.position.copy(dr.applyMatrix4(Ao));for(const n of rS){const i=this.bones[n];i&&(n!==U.hips&&n!==U.spine&&(dr.setFromMatrixPosition(e[n].matrixWorld),Ao.copy(i.parent.matrixWorld).invert(),i.position.copy(dr.applyMatrix4(Ao))),al.setFromRotationMatrix(Ao.extractRotation(e[n].matrixWorld)).multiply(this.offsets[n]),i.parent.getWorldQuaternion(ll),i.quaternion.copy(ll.invert().multiply(al)),i.updateMatrixWorld(!0))}}}const Ro=new R;function Fn(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ro.copy(e),Ro[n]=0,Ro.normalize();const c=.5*o/(o+a),h=1-Ro.angleTo(s)/l;return Math.sign(Ro[t])===1?h*c:a/(o+a)+c+c*(1-h)}class au extends $n{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new R,l=new R,c=new R(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new R,v=.5/i;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:p.set(1,0,0),d[m+0]=Fn(p,l,"z","y",r,n),d[m+1]=1-Fn(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),d[m+0]=1-Fn(p,l,"z","y",r,n),d[m+1]=1-Fn(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),d[m+0]=1-Fn(p,l,"x","z",r,e),d[m+1]=Fn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),d[m+0]=1-Fn(p,l,"x","z",r,e),d[m+1]=1-Fn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),d[m+0]=1-Fn(p,l,"x","y",r,e),d[m+1]=1-Fn(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),d[m+0]=Fn(p,l,"x","y",r,e),d[m+1]=1-Fn(p,l,"y","x",r,t);break}}}const dS=new R(.13,.136,.152),Bo=new R(0,.114,0),Xf=-.38,Co=.58*Math.PI;function Lo(s,e,t=new R){t.set(Math.sin(s)*Math.sin(e),Math.cos(s),Math.sin(s)*Math.cos(e)),t.multiply(dS);const n=Math.cos(Xf),i=Math.sin(Xf),r=t.y*n-t.z*i,o=t.y*i+t.z*n;return t.set(t.x,r,o).add(Bo),t}function Ws(s){for(const t of Object.keys(s.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&s.deleteAttribute(t);s.attributes.normal||s.computeVertexNormals();const e=s.attributes.position.count;if(s.attributes.uv||s.setAttribute("uv",new tt(new Float32Array(e*2),2)),!s.index){const t=[];for(let n=0;n<e;n++)t.push(n);s.setIndex(t)}return s}function Ar(s){return qn(s.map(Ws))}function Po(s,e,t=!1,n=6){const i=new Hr(s,t,"centripetal");return new ro(i,Math.max(8,s.length*3),e,n,t)}function fS(){const s=new Zt(1,36,18,0,Math.PI*2,0,Co),e=s.attributes.position,t=new R;for(let g=0;g<e.count;g++){t.fromBufferAttribute(e,g);const m=Math.acos(ii.clamp(t.y,-1,1)),_=Math.atan2(t.x,t.z);Lo(m,_,t),e.setXYZ(g,t.x,t.y,t.z)}s.computeVertexNormals();const n=26,i=[],r=[],o=new R;for(let g=0;g<=n;g++){const m=-1.05+2.1*g/n;Lo(Co-.03,m,o);const _=new R(o.x-Bo.x,0,o.z-Bo.z).normalize(),x=.062*Math.pow(Math.cos(m/1.05*(Math.PI/2)),.6),y=o.clone().addScaledVector(_,x);if(y.y-=x*.28,i.push(o.x,o.y,o.z,y.x,y.y,y.z),g<n){const E=g*2;r.push(E,E+2,E+1,E+1,E+2,E+3)}}const a=new Tt;a.setAttribute("position",new tt(i,3)),a.setIndex(r),a.computeVertexNormals();const l=Ar([s,a]),c=[];for(let g=0;g<40;g++)c.push(Lo(Co,g/40*Math.PI*2-Math.PI));const h=[];for(let g=0;g<=14;g++){const m=-1+2*g/14,_=Lo(Co-.03,m),x=new R(_.x-Bo.x,0,_.z-Bo.z).normalize(),y=.062*Math.pow(Math.cos(m/1.05*(Math.PI/2)),.6);h.push(_.clone().addScaledVector(x,y).add(new R(0,-y*.28,0)))}const u=Ar([Po(c,.0055,!0,6),Po(h,.0035,!1,5)]),d=[[.112,.176,.9],[.074,.18,.86],[.036,.175,.8],[-.006,.158,.74]],f=(g,m,_,x)=>{const y=[];for(let E=0;E<=10;E++){const S=_+(x-_)*E/10;y.push(new R(Math.sin(S)*m,g,Math.cos(S)*m-.012))}return y},p=[];for(const[g,m,_]of d)p.push(Po(f(g,m,-_,_),.0042));for(const g of[0,.42,-.42,1,-1]){const m=d.map(([_,x,y])=>{const E=g*y;return new R(Math.sin(E)*x,_,Math.cos(E)*x-.012)});p.push(Po(m,Math.abs(g)===1?.0048:.0038))}for(const g of[-1,1]){const m=.9*g,_=new R(Math.sin(m)*.176,.112,Math.cos(m)*.176-.012),x=Lo(Co-.08,(Math.PI/2-.55)*g);p.push(Po([_,_.clone().lerp(x,.5),x],.0055));const y=new sn(.013,.013,.008,12);y.rotateZ(Math.PI/2),y.translate(x.x+g*.002,x.y,x.z),p.push(y)}const v=Ar(p);return{shell:l,trim:u,grille:v}}function Am(s,e,t){const n=new sn(e*.94,e,t,18,1,!1);n.scale(.9,1,1.05),n.translate(0,-s+t*.42,0);const i=new ba(e*.97,.0065,6,22);return i.rotateX(Math.PI/2),i.scale(.9,1,1.05),i.translate(0,-s+t*.88,0),{cuff:n,band:i}}function pS(s){const e=[],t=new au(.078,.125,.128,3,.026);t.translate(0,-.05,.006),e.push(t);for(let a=0;a<4;a++){const l=new en(.0168,.07,4,10);l.rotateX(-.08),l.translate(.003,-.146,-.047+a*.031),e.push(l)}const n=new en(.019,.055,4,10);n.rotateX(.55),n.translate(.004,-.07,.076),e.push(n);const i=Ar(e),{cuff:r,band:o}=Am(s,.05,.09);return{hand:i,cuff:Ws(r),band:Ws(o)}}function mS(s){const e=[],t=new au(.082,.13,.15,3,.03);t.translate(0,-.055,.008),e.push(t);const n=new au(.066,.11,.165,3,.03);n.translate(.006,-.165,-.004),e.push(n);const i=new en(.024,.07,4,10);i.rotateX(.5),i.translate(.006,-.08,.092),e.push(i);const r=new Zt(.05,12,8);r.scale(.4,1.1,.75),r.translate(.012,-.135,.07),e.push(r);const o=Ar(e),{cuff:a,band:l}=Am(s,.056,.1);return{hand:o,cuff:Ws(a),band:Ws(l)}}const qf=-.08,gS=.24,Kf=-.07,Yc=.02;function jc(s){const e=.043+.016*Math.exp(-(((s-.68)/.26)**2)),t=s<.5?1-(1-2*s)**8:1-(2*s-1)**3.2;return e*Math.sqrt(Math.max(0,t))}function Zc(s){const e=(n,i,r)=>{const o=ii.clamp((r-n)/(i-n),0,1);return o*o*(3-2*o)};let t=.104-.05*e(.36,.8,s)-.022*e(.8,1,s);return s>.9&&(t*=Math.sqrt(Math.max(0,1-((s-.9)/.1)**2))*.6+.4),s<.08&&(t*=.9+.1*(s/.08)),t}function vS(){const s=p=>qf+(gS-qf)*p,e=Kf+Yc-.002,t=28,n=16,i=[],r=[];for(let p=0;p<=t;p++){const v=p/t,g=Math.max(.0015,jc(v)*.97),m=Zc(v),_=s(v);for(let x=0;x<=n;x++){const y=x/n*Math.PI,E=Math.sin(y),S=-Math.sign(Math.cos(y))*Math.pow(Math.abs(Math.cos(y)),.75)*g,T=e+Math.pow(E,.6)*m;i.push(S,T,_)}}const o=n+1;for(let p=0;p<t;p++)for(let v=0;v<n;v++){const g=p*o+v,m=(p+1)*o+v;r.push(g,m,g+1,m,m+1,g+1)}const a=new Tt;a.setAttribute("position",new tt(i,3)),a.setIndex(r),a.computeVertexNormals();const l=new um,c=30;for(let p=0;p<=c;p++){const v=p/c,g=jc(v)*1.05+.002;p===0?l.moveTo(g,s(v)):l.lineTo(g,s(v))}for(let p=c;p>=0;p--){const v=p/c;l.lineTo(-(jc(v)*1.05+.002),s(v))}const h=new zu(l,{depth:Yc-.006,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:4});h.rotateX(Math.PI/2),h.translate(0,Kf+Yc-.003,0),h.computeVertexNormals();const u=[];for(const p of[.44,.51,.58,.65]){const v=Zc(p),g=new en(.0028,.03,2,6);g.rotateZ(Math.PI/2),g.translate(0,e+v+.0012,s(p)),u.push(g)}const d=new $n(.022,.03,.006);d.translate(0,e+Zc(0)-.012,s(0)-.001),u.push(d);const f=Ar(u);return{upper:Ws(a),sole:Ws(h),laces:f}}const vt={thigh:.42,shin:.41,upperArm:.29,forearm:.25,hipX:.092,hipY:-.05,shoulderX:.175,shoulderY:.235,ankleY:.08};function Yf(s){return s*s*(3-2*s)}function Io(s,e,t,n,i=.35,r=12,o=9){const a=[];for(let l=0;l<=3;l++){const c=l/3*(Math.PI/2);a.push(new de(Math.max(1e-4,e*Math.sin(c)),e*.75*Math.cos(c)))}for(let l=1;l<o;l++){const c=l/o,h=c<i?e+(t-e)*Yf(c/i):t+(n-t)*Yf((c-i)/(1-i));a.push(new de(h,-s*c))}for(let l=0;l<=3;l++){const c=Math.PI/2+l/3*(Math.PI/2);a.push(new de(Math.max(1e-4,n*Math.sin(c)),-s+n*.75*Math.cos(c)))}return a.reverse(),new _a(a,r)}function Jc(s,e=16){return new _a(s.map(([t,n])=>new de(Math.max(1e-4,t),n)),e)}function Qc(s,e,t,n,i){const r=[];for(let o=0;o<=8;o++){const a=t+(n-t)*o/8;r.push(new R(Math.sin(a)*s,e,Math.cos(a)*s))}return new ro(new Hr(r),12,i,4,!1)}function eh(s,e,t,n,i){const r=[new R(Math.sin(e)*s,t,Math.cos(e)*s),new R(Math.sin(e)*(s+.004),(t+n)/2,Math.cos(e)*(s+.004)),new R(Math.sin(e)*s,n,Math.cos(e)*s)];return new ro(new Hr(r),4,i,4,!1)}const jf={};function yS(s){const e=s==="high",t=e?14:8,n=e?9:5,i=Jc([[0,-.135],[.085,-.125],[.13,-.085],[.148,-.02],[.145,.05],[.132,.1],[0,.11]],t+2);i.scale(1.1,1,.78);const r=Jc([[0,-.02],[.133,-.01],[.136,.08],[.146,.17],[.152,.24],[0,.25]],t+2);r.scale(1.08,1,.74);const o=Jc([[0,-.05],[.15,-.04],[.163,.06],[.172,.16],[.168,.22],[.14,.27],[.085,.3],[0,.31]],t+2);o.scale(1.13,1,.72);const a=new ba(.056,.013,6,t+2);a.rotateX(Math.PI/2),a.scale(1.05,1,.92);const l=new sn(.046,.054,.12,t,1,!0);l.translate(0,.04,0);const c=new Zt(.1,e?24:12,e?18:9);c.scale(.9,1.1,1),c.translate(0,.09,0);const h=new Zt(.02,8,6);h.scale(.8,1.35,1),h.translate(0,.075,.094);const u=new Zt(.024,8,6);u.scale(.45,1.15,.8);const d=new Zt(.106,e?20:10,e?12:7,0,Math.PI*2,0,Math.PI*.5);d.rotateX(-.5),d.scale(.95,1.12,1.05),d.translate(0,.093,-.01);const f=new Zt(.06,t,Math.max(6,t-4));f.scale(1,1,.9),f.translate(0,-.015,0);const p=Io(vt.upperArm,.05,.048,.037,.3,t,n),v=Io(.15,.062,.058,.054,.5,t,3),g=Io(vt.forearm,.038,.041,.027,.3,t,n),m=new Zt(.03,10,8);m.scale(1.15,1.9,.72),m.translate(0,-.055,.005);const _=new en(.011,.035,2,6);_.rotateZ(.5),_.translate(.022,-.04,.018);const x=new en(.011,.035,2,6);x.rotateZ(-.5),x.translate(-.022,-.04,.018);const y=[],E=new sn(.044,.04,.07,12);E.translate(0,-.005,0),y.push(E);const S=new en(.036,.05,4,10);S.scale(.85,1,1.25),S.translate(0,-.075,0),y.push(S);for(let Ue=0;Ue<4;Ue++){const je=new en(.0125,.06,3,8);je.rotateX(-.25),je.translate(0,-.15,-.036+Ue*.024),y.push(je)}const T=new en(.013,.045,3,8);T.rotateX(.6),T.translate(.012,-.095,.05),y.push(T);const C=qn(y),M=[],b=new sn(.05,.046,.07,12);M.push(b);const I=new en(.05,.08,4,12);I.scale(.7,1,1.45),I.translate(0,-.11,0),M.push(I);for(let Ue=0;Ue<4;Ue++){const je=new en(.016,.05,3,8);je.translate(0,-.18,-.048+Ue*.032),M.push(je)}const O=new Zt(.045,10,8);O.scale(.45,1,.9),O.translate(0,-.08,.07),M.push(O);const P=new en(.02,.05,3,8);P.rotateX(.7),P.translate(0,-.08,.09),M.push(P);const k=qn(M),W=Io(vt.thigh,.088,.078,.056,.3,t,n),V=Io(vt.shin,.056,.058,.04,.28,t,n),Z=new en(.043,.15,4,t);Z.rotateX(Math.PI/2),Z.scale(1.05,.72,1),Z.translate(0,-.04,.045);const G=new en(.083,.4,4,t+2);G.scale(1.08,1,.82),G.translate(0,-.2,.03);const Q=new Zt(.088,t,8);Q.scale(1.08,.78,.88),Q.translate(0,.03,.035);const j=new Zt(.121,e?22:12,e?12:7,0,Math.PI*2,0,Math.PI*.56);j.rotateX(-.22),j.scale(.95,1.04,1.06),j.translate(0,.098,-.012);const oe=new sn(.135,.135,.008,18,1,!1,-.95,1.9);oe.scale(.92,1,1.12),oe.rotateX(.2),oe.translate(0,.138,.012);const Me=.122,Pe=qn([Qc(Me,.098,-.95,.95,.0042),Qc(Me+.004,.06,-.85,.85,.0042),Qc(Me-.002,.022,-.7,.7,.0042),eh(Me,0,.018,.1,.0038),eh(Me,.45,.02,.1,.0038),eh(Me,-.45,.02,.1,.0038)]);Pe.translate(0,0,.004);const q=new Zt(.108,e?18:10,8,0,Math.PI*2,0,Math.PI*.5);q.scale(.95,.8,1.04),q.translate(0,.128,-.006);const ee=new sn(.12,.12,.006,16,1,!1,-.85,1.7);ee.scale(.85,1,1.25),ee.rotateX(-.08),ee.translate(0,.136,.02);const ve=new $n(.108,.56,.036,1,4,1);ve.translate(0,-.25-.28,0);const ie=new sn(.03,.022,.5,8,1,!1,Math.PI/2,Math.PI);ie.scale(1.4,1,.9),ie.translate(0,-.25-.3,-.016);const Le=qn([ve,ie]),Ie=new sn(.017,.016,.31,10);return Ie.translate(0,-.09,0),{pelvis:i,abdomen:r,chest:o,collar:a,neck:l,skull:c,nose:h,ear:u,hair:d,deltoid:f,upperArm:p,sleeve:v,forearm:g,hand:m,thumb:_,thumbR:x,batGlove:C,keeperGlove:k,thigh:W,shin:V,shoe:Z,pad:G,kneeRoll:Q,helmetShell:j,helmetPeak:oe,grille:Pe,capCrown:q,capBrim:ee,batBlade:Le,batHandle:Ie}}function xS(s){let e=jf[s];return e||(e=yS(s),jf[s]=e),e}const Zo=["#f7dcc6","#f3d0b4","#eec6a6","#e9bc99","#e3b28d"],Zf=["#1b1512","#2b1d14","#4a3020","#0f0d0c","#6b4a2b"];function fr(s,e){const t=new Oe(s);return t.multiplyScalar(e),`#${t.getHexString()}`}function _S(s,e,t){const r=document.createElement("canvas");r.width=256,r.height=128;const o=r.getContext("2d");o.fillStyle=s,o.fillRect(0,0,256,128);const a=256*.25,l=o.createRadialGradient(a,66,6,a,66,60);l.addColorStop(0,fr(s,1.06)),l.addColorStop(.6,s),l.addColorStop(1,fr(s,.86)),o.fillStyle=l,o.fillRect(0,0,256,128),o.fillStyle="rgba(0,0,0,0.08)",o.fillRect(a+64,0,128,128),o.fillStyle="rgba(200, 80, 70, 0.09)",o.beginPath(),o.ellipse(a-17,76,8,6,0,0,Math.PI*2),o.ellipse(a+17,76,8,6,0,0,Math.PI*2),o.fill(),o.fillStyle=fr(s,.82),o.beginPath(),o.ellipse(a-11,61,8,4.6,0,0,Math.PI*2),o.ellipse(a+11,61,8,4.6,0,0,Math.PI*2),o.fill();for(const h of[a-11,a+11])o.fillStyle="#f4f1ea",o.beginPath(),o.ellipse(h,62,5.2,2.7,0,0,Math.PI*2),o.fill(),o.fillStyle="#3b2a1e",o.beginPath(),o.arc(h,62,2.3,0,Math.PI*2),o.fill(),o.fillStyle="#0b0908",o.beginPath(),o.arc(h,62,1.1,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(30,20,15,0.8)",o.lineWidth=1.2,o.beginPath(),o.ellipse(h,62,5.4,2.9,0,Math.PI*1.05,Math.PI*1.95),o.stroke();o.strokeStyle=e,o.lineCap="round",o.lineWidth=2.4,o.beginPath(),o.moveTo(a-17,55.5),o.quadraticCurveTo(a-11,52.5,a-5,54.5),o.moveTo(a+5,54.5),o.quadraticCurveTo(a+11,52.5,a+17,55.5),o.stroke(),o.strokeStyle=fr(s,.78),o.lineWidth=1.4,o.beginPath(),o.moveTo(a-2,64),o.quadraticCurveTo(a-4,72,a-3,75),o.stroke(),o.fillStyle=fr(s,.7),o.beginPath(),o.ellipse(a-3,76,1.6,1,0,0,Math.PI*2),o.ellipse(a+3,76,1.6,1,0,0,Math.PI*2),o.fill(),o.fillStyle=fr(s,.68),o.beginPath(),o.ellipse(a,84,6.5,1.6,0,0,Math.PI*2),o.fill(),o.fillStyle="rgba(150, 70, 60, 0.55)",o.beginPath(),o.ellipse(a,85.5,5,1.6,0,0,Math.PI),o.fill(),o.fillStyle="rgba(0,0,0,0.07)",o.beginPath(),o.ellipse(a,98,20,8,0,0,Math.PI*2),o.fill(),t&&(o.fillStyle=e,o.globalAlpha=.72,o.beginPath(),o.moveTo(a-22,74),o.quadraticCurveTo(a-20,102,a,104),o.quadraticCurveTo(a+20,102,a+22,74),o.quadraticCurveTo(a+12,90,a,90),o.quadraticCurveTo(a-12,90,a-22,74),o.fill(),o.fillRect(a-7,79,14,2.4),o.globalAlpha=1),o.fillStyle=e,o.fillRect(0,0,256,30),o.fillRect(0,0,Math.max(0,a-44),84),o.fillRect(a+44,0,256-a-44,84),o.beginPath(),o.moveTo(a-34,30),o.quadraticCurveTo(a,40,a+34,30),o.fill(),o.fillRect(a-40,28,6,30),o.fillRect(a+34,28,6,30);const c=new so(r);return c.colorSpace=Ot,c.anisotropy=2,c}function Rm(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d");e.fillStyle="#f7f7f2",e.fillRect(0,0,128,128);for(let n=0;n<16;n++){const i=n*8,r=e.createLinearGradient(i,0,i+8,0);r.addColorStop(0,"rgba(0,0,0,0.12)"),r.addColorStop(.5,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(0,0,0,0.12)"),e.fillStyle=r,e.fillRect(i,0,8,128)}e.fillStyle="rgba(40,40,40,0.25)",e.fillRect(0,34,128,5),e.fillRect(0,84,128,5);const t=new so(s);return t.colorSpace=Ot,t}class bS{constructor(){N(this,"faces",[]);N(this,"skins",[]);N(this,"hairs",[]);N(this,"shoeWhite",new ut({color:15856108,roughness:.6}));N(this,"shoeDark",new ut({color:2369324,roughness:.6}));N(this,"pad");N(this,"gloveBat",new ut({color:15987694,roughness:.75}));N(this,"gloveKeeper",new ut({color:15328470,roughness:.8}));N(this,"grille",new ut({color:10134445,roughness:.35,metalness:.8}));N(this,"batWood",new ut({color:15125656,roughness:.55}));N(this,"batGrip",new ut({color:1844272,roughness:.9}));N(this,"eyes",new ut({color:2365972,roughness:.4}));N(this,"sole",new ut({color:13225169,roughness:.8}));N(this,"hidden",new Ht({visible:!1}));N(this,"mouth",new ut({color:4857370,roughness:.8}));for(let e=0;e<Zo.length;e++){const t=Zo[e],n=Zf[e%Zf.length];this.faces.push(new ut({map:_S(t,n,e%2===1),roughness:.62})),this.skins.push(new ut({color:t,roughness:.62})),this.hairs.push(new ut({color:n,roughness:.85}))}this.pad=new ut({map:Rm(),roughness:.7})}}let th=null;function nh(s,e,t,n){return th||(th=Rm()),{shirt:new ut({color:s,roughness:.82}),trousers:new ut({color:e,roughness:.85}),trim:new ut({color:t,roughness:.7}),helmet:new ut({color:n,roughness:.42,metalness:.08,side:Tn}),pad:new ut({map:th,color:16777215,roughness:.7}),glove:new ut({color:15987694,roughness:.75})}}const Jf={y:.03,z:.109},Cm=new Zt(.022,10,6);Cm.scale(1.2,1,.35);const ih=new R,sh=new R,Qf=new R,ni=new R,Zi=new R,cl=new R,Do=new R,Il=new R,es=new R,si=new R,Dl=new Xe,Rs=new an,xr=new an,pr=new R,bs=new R,Ms=new an,MS=new R(0,1,0);let rh=null;function SS(){return rh||(rh={helmet:fS(),batGlove:pS(vt.forearm),keepGlove:mS(vt.forearm),shoe:vS()}),rh}const oh={headScale:1.16,headLift:-.005,headFwd:.026};class zo{constructor(e,t,n={}){N(this,"root",new vn);N(this,"joints",[]);N(this,"bat",null);N(this,"batMode");N(this,"mirrored",!1);N(this,"headLock","level");N(this,"scratch",new Float32Array(gi));N(this,"lib");N(this,"body");N(this,"bodyMaterials");N(this,"skinSlots",[]);N(this,"faceSlots",[]);N(this,"hairSlots",[]);N(this,"rigidMeshes",[]);N(this,"parts",[]);N(this,"hasLegIK",!1);N(this,"model",null);N(this,"modelMaterials",null);N(this,"mouth",null);N(this,"opacity",1);N(this,"shadowsOn",!0);N(this,"handIsSkin",!0);N(this,"fadeClones",new Map);this.lib=e;const i=n.detail??"high",r=xS(i),o=n.shadows??!0;this.shadowsOn=o;const a=n.skinIndex??1,l=e.skins[a],c=e.faces[a],h=e.hairs[a];this.batMode=n.bat??null;for(let E=0;E<Gs;E++)this.joints.push(new Ou);const u=this.joints,d=this.root,f=!!n.model,p=(E,S,T,C,M=!1)=>{const b=new wt;return u[E].add(b),(!f||M)&&this.parts.push({proxy:b,joint:E,geo:S,mat:T,kind:C,gear:M}),b},v=(E,S=!1)=>(f&&(E.scale.setScalar(oh.headScale*(S?1.08:1)),E.position.set(0,oh.headLift+(S?-.012:0),oh.headFwd+(S?-.012:0))),E);u[U.hips].position.set(0,.96,0),u[U.hips].add(u[U.spine]),u[U.spine].position.set(0,.08,0),u[U.spine].add(u[U.chest]),u[U.chest].position.set(0,.2,0),u[U.chest].add(u[U.neck]),u[U.neck].position.set(0,.275,.005),u[U.neck].add(u[U.head]),u[U.head].position.set(0,.085,.01),u[U.chest].add(u[U.shoulderL]),u[U.shoulderL].position.set(vt.shoulderX,vt.shoulderY,-.012),u[U.shoulderL].add(u[U.elbowL]),u[U.elbowL].position.set(0,-vt.upperArm,0),u[U.elbowL].add(u[U.wristL]),u[U.wristL].position.set(0,-vt.forearm,0),u[U.chest].add(u[U.shoulderR]),u[U.shoulderR].position.set(-vt.shoulderX,vt.shoulderY,-.012),u[U.shoulderR].add(u[U.elbowR]),u[U.elbowR].position.set(0,-vt.upperArm,0),u[U.elbowR].add(u[U.wristR]),u[U.wristR].position.set(0,-vt.forearm,0),u[U.hips].add(u[U.hipL]),u[U.hipL].position.set(vt.hipX,vt.hipY,0),u[U.hipL].add(u[U.kneeL]),u[U.kneeL].position.set(0,-vt.thigh,0),u[U.kneeL].add(u[U.ankleL]),u[U.ankleL].position.set(0,-vt.shin,0),u[U.hips].add(u[U.hipR]),u[U.hipR].position.set(-vt.hipX,vt.hipY,0),u[U.hipR].add(u[U.kneeR]),u[U.kneeR].position.set(0,-vt.thigh,0),u[U.kneeR].add(u[U.ankleR]),u[U.ankleR].position.set(0,-vt.shin,0),p(U.hips,r.pelvis,t.trousers),p(U.spine,r.abdomen,t.shirt),p(U.chest,r.chest,t.shirt),p(U.chest,r.collar,t.trim).position.set(0,.285,.004),p(U.neck,r.neck,l,"skin"),p(U.head,r.skull,c,"face"),p(U.head,r.nose,l,"skin"),p(U.head,r.ear,l,"skin").position.set(.089,.085,-.004),p(U.head,r.ear,l,"skin").position.set(-.089,.085,-.004);const g=f?SS():null;n.helmet&&g?(p(U.head,g.helmet.shell,t.helmet,void 0,!0),p(U.head,g.helmet.trim,e.batGrip,void 0,!0),p(U.head,g.helmet.grille,e.grille,void 0,!0)):n.helmet?(v(p(U.head,r.helmetShell,t.helmet,void 0,!0)),v(p(U.head,r.helmetPeak,t.helmet,void 0,!0)),v(p(U.head,r.grille,e.grille,void 0,!0))):n.cap?(v(p(U.head,r.capCrown,t.helmet,void 0,!0),!0),v(p(U.head,r.capBrim,t.helmet,void 0,!0),!0)):p(U.head,r.hair,h,"hair");for(const E of["L","R"]){const S=E==="L";p(S?U.shoulderL:U.shoulderR,r.deltoid,t.shirt),p(S?U.shoulderL:U.shoulderR,r.upperArm,l,"skin"),p(S?U.shoulderL:U.shoulderR,r.sleeve,t.shirt),p(S?U.elbowL:U.elbowR,r.forearm,l,"skin");const T=S?U.wristL:U.wristR,C=S?U.elbowL:U.elbowR;if(g&&n.gloves){const M=n.gloves==="batting"?g.batGlove:g.keepGlove;p(T,M.hand,t.glove,void 0,!0),p(C,M.cuff,t.glove,void 0,!0),p(C,M.band,t.trim,void 0,!0)}else n.gloves==="batting"?p(T,r.batGlove,t.glove,void 0,!0).scale.setScalar(f?1.12:1):n.gloves==="keeping"?p(T,r.keeperGlove,t.glove,void 0,!0).scale.setScalar(f?1.08:1):(p(T,r.hand,l,"skin"),p(T,S?r.thumb:r.thumbR,l,"skin"));if(p(S?U.hipL:U.hipR,r.thigh,t.trousers),p(S?U.kneeL:U.kneeR,r.shin,t.trousers),n.pads&&(p(S?U.kneeL:U.kneeR,r.pad,t.pad,void 0,!0).scale.set(f?1.12:1,1,f?1.12:1),p(S?U.kneeL:U.kneeR,r.kneeRoll,t.pad,void 0,!0).scale.setScalar(f?1.1:1)),g){const M=S?U.ankleL:U.ankleR;p(M,g.shoe.upper,n.darkShoes?e.shoeDark:e.shoeWhite,void 0,!0),p(M,g.shoe.sole,e.sole,void 0,!0),p(M,g.shoe.laces,e.sole,void 0,!0)}else p(S?U.ankleL:U.ankleR,r.shoe,n.darkShoes?e.shoeDark:e.shoeWhite,void 0,!0)}d.updateMatrixWorld(!0),u[U.hips].updateMatrixWorld(!0);const m=new Map;for(const E of this.parts){const S=E.geo.clone();S.applyMatrix4(E.proxy.matrixWorld);const T=S.attributes.position.count,C=new Uint16Array(T*4),M=new Float32Array(T*4);for(let I=0;I<T;I++)C[I*4]=E.joint,M[I*4]=1;S.setAttribute("skinIndex",new El(C,4)),S.setAttribute("skinWeight",new tt(M,4));let b=m.get(E.mat);b||(b={geos:[],kind:E.kind},m.set(E.mat,b)),b.geos.push(S)}const _=[];this.bodyMaterials=[];for(const[E,S]of m){const T=qn(S.geos,!1);S.geos.forEach(M=>M.dispose());const C=_.length;_.push(T),this.bodyMaterials.push(E),S.kind==="skin"&&this.skinSlots.push(C),S.kind==="face"&&this.faceSlots.push(C),S.kind==="hair"&&this.hairSlots.push(C)}if(_.length===0){const E=new Tt;E.setAttribute("position",new tt([0,0,0,0,0,0,0,0,0],3)),E.setAttribute("normal",new tt([0,1,0,0,1,0,0,1,0],3)),E.setAttribute("skinIndex",new El([0,0,0,0,0,0,0,0,0,0,0,0],4)),E.setAttribute("skinWeight",new tt([1,0,0,0,1,0,0,0,1,0,0,0],4)),E.addGroup(0,3,0),_.push(E),this.bodyMaterials.push(t.shirt)}const x=qn(_,!0);_.forEach(E=>E.dispose());const y=new nm(x,this.bodyMaterials);if(y.castShadow=o,y.frustumCulled=!1,y.add(u[U.hips]),d.add(y),d.updateMatrixWorld(!0),y.bind(new ql(u)),this.body=y,n.model){const E=n.gloves?e.hidden:l,S=[l,e.eyes,n.helmet||n.cap?e.hidden:h,t.shirt,t.trousers,e.hidden,e.hidden,E];this.handIsSkin=!n.gloves,this.modelMaterials=S;const T=new uS(n.model,u,d,S);T.mesh.castShadow=o,this.model=T;const C=new $e(Cm,e.mouth);C.position.set(0,Jf.y,Jf.z),C.scale.set(1,.25,1),u[U.head].add(C),this.mouth=C}if(n.bat){const E=new vn;for(const[S,T]of[[r.batBlade,e.batWood],[r.batHandle,e.batGrip]]){const C=new $e(S,T);C.castShadow=o,E.add(C),this.rigidMeshes.push(C)}n.bat==="grip"?d.add(E):(u[U.wristR].add(E),E.position.set(0,-.06,.01),E.rotation.set(.15,0,0)),this.bat=E}}setSkin(e){const t=(e%Zo.length+Zo.length)%Zo.length;for(const n of this.skinSlots)this.bodyMaterials[n]=this.lib.skins[t];for(const n of this.faceSlots)this.bodyMaterials[n]=this.lib.faces[t];for(const n of this.hairSlots)this.bodyMaterials[n]=this.lib.hairs[t];this.modelMaterials&&(this.modelMaterials[0]=this.lib.skins[t],this.modelMaterials[2]!==this.lib.hidden&&(this.modelMaterials[2]=this.lib.hairs[t]),this.handIsSkin&&(this.modelMaterials[7]=this.lib.skins[t])),this.opacity<1&&this.setOpacity(this.opacity,!0)}setShadows(e){this.shadowsOn=e,this.body.castShadow=e,this.model&&(this.model.mesh.castShadow=e);for(const t of this.rigidMeshes)t.castShadow=e}setMouth(e){this.mouth&&this.mouth.scale.set(1+e*.15,.25+e*1.1,1)}setOpacity(e,t=!1){const n=Math.max(0,Math.min(1,e));if(!t&&Math.abs(n-this.opacity)<.005)return;this.opacity=n;const i=[this.body,...this.rigidMeshes];this.model&&i.push(this.model.mesh),this.mouth&&i.push(this.mouth);const r=(o,a)=>o===this.body?this.bodyMaterials[a]:this.model&&o===this.model.mesh?this.modelMaterials[a]:o.userData.opaque[a];for(const o of i){o.userData.opaque||(o.userData.opaque=[].concat(o.material));const a=Array.isArray(o.material)?o.material.length:1,l=[];for(let c=0;c<a;c++){const h=r(o,c);if(n>=.999){l.push(h);continue}let u=this.fadeClones.get(h);u||(u=h.clone(),u.transparent=!0,this.fadeClones.set(h,u));const d=h,f=u;d.color&&f.color&&f.color.copy(d.color),f.map=d.map??null,u.opacity=n,l.push(u)}o===this.body?o.material=n>=.999?this.bodyMaterials:l:this.model&&o===this.model.mesh?o.material=n>=.999?this.modelMaterials:l:o.material=Array.isArray(o.material)?l:l[0],o.castShadow=n>.6&&this.shadowsOn&&o!==this.mouth}}applyPose(e){const t=this.mirrored?ym(e,this.scratch):e,n=this.joints;for(let l=0;l<Gs;l++){const c=l*3;n[l].rotation.set(t[c],t[c+1],t[c+2])}const i=this.headLock,r=this.mirrored?-1:1;n[U.neck].rotation.y=i==="level"?0:i[0]*r,n[U.neck].rotation.z=i==="level"?0:i[1]*r,n[U.head].rotation.y=i==="level"?0:i[2]*r,n[U.head].rotation.z=i==="level"?0:i[3]*r,n[U.hips].position.set(t[se.hipsPos],t[se.hipsPos+1],t[se.hipsPos+2]);const o=t[se.legIK]>.5,a=t[se.armIK]>.5&&this.batMode==="grip"&&this.bat;if(this.hasLegIK=o,this.batMode==="grip"&&this.bat){const l=this.bat;l.position.set(t[se.batGrip],t[se.batGrip+1],t[se.batGrip+2]),es.set(-t[se.batTip],-t[se.batTip+1],-t[se.batTip+2]).normalize(),si.set(t[se.batFace],t[se.batFace+1],t[se.batFace+2]),si.addScaledVector(es,-si.dot(es)),si.lengthSq()<1e-6&&si.set(0,0,1),si.normalize(),Il.crossVectors(es,si),Dl.makeBasis(Il,es,si),l.quaternion.setFromRotationMatrix(Dl)}this.root.updateMatrixWorld(!0),o&&(this.solveLeg(!0,t),this.solveLeg(!1,t)),a&&this.solveArmsOnBat(t),(o||a)&&(this.root.updateMatrixWorld(!0),o&&(this.orientFoot(!0,t[se.footL+3]),this.orientFoot(!1,t[se.footR+3])),a&&(this.orientHandToBat(U.wristL,U.elbowL),this.orientHandToBat(U.wristR,U.elbowR)),this.root.updateMatrixWorld(!0)),this.model&&this.model.retarget(this.joints)}solveLeg(e,t){const n=e?se.footL:se.footR,i=this.joints[e?U.hipL:U.hipR],r=this.joints[e?U.kneeL:U.kneeR];pr.set(t[n],t[n+1]+vt.ankleY,t[n+2]).applyMatrix4(this.root.matrixWorld);const o=t[n+3],a=e?.25:-.25;bs.set(Math.sin(o)+a,.1,Math.cos(o)),Ms.setFromRotationMatrix(this.root.matrixWorld),bs.applyQuaternion(Ms),ah(i,r,vt.thigh,vt.shin,pr,bs,-1)}solveArmsOnBat(e){const t=this.bat;ih.set(0,0,0).applyMatrix4(t.matrixWorld),sh.set(0,-1,0).transformDirection(t.matrixWorld);const n=!this.mirrored,i=n?U.shoulderL:U.shoulderR,r=n?U.elbowL:U.elbowR,o=n?U.shoulderR:U.shoulderL,a=n?U.elbowR:U.elbowL;Ms.setFromRotationMatrix(this.root.matrixWorld),pr.copy(ih).addScaledVector(sh,-.03);const l=n?se.poleL:se.poleR;bs.set(e[l],e[l+1],e[l+2]).applyQuaternion(Ms),ah(this.joints[i],this.joints[r],vt.upperArm,vt.forearm,pr,bs,1),pr.copy(ih).addScaledVector(sh,.085);const c=n?se.poleR:se.poleL;bs.set(e[c],e[c+1],e[c+2]).applyQuaternion(Ms),ah(this.joints[o],this.joints[a],vt.upperArm,vt.forearm,pr,bs,1)}orientFoot(e,t){const n=this.joints[e?U.kneeL:U.kneeR],i=this.joints[e?U.ankleL:U.ankleR];Rs.setFromRotationMatrix(this.root.matrixWorld),Ms.setFromAxisAngle(MS,t),Rs.multiply(Ms),xr.setFromRotationMatrix(n.matrixWorld).invert(),i.quaternion.copy(xr.multiply(Rs))}orientHandToBat(e,t){const n=this.bat;Rs.setFromRotationMatrix(n.matrixWorld),xr.setFromRotationMatrix(this.joints[t].matrixWorld).invert(),this.joints[e].quaternion.copy(xr.multiply(Rs))}jointWorld(e,t,n,i,r){return r.set(t,n,i).applyMatrix4(this.joints[e].matrixWorld)}bowlingWrist(){return this.mirrored?U.wristL:U.wristR}frontKnee(){return this.mirrored?U.kneeR:U.kneeL}frontAnkle(){return this.mirrored?U.ankleR:U.ankleL}get usesLegIK(){return this.hasLegIK}}function ah(s,e,t,n,i,r,o){const a=s.parent;Qf.copy(s.position).applyMatrix4(a.matrixWorld),ni.subVectors(i,Qf);let l=ni.length();l<1e-5?ni.set(0,-1,0):ni.multiplyScalar(1/l),l=Math.min(Math.max(l,.03),(t+n)*.9995);const c=Math.min(1,Math.max(-1,(t*t+l*l-n*n)/(2*t*l))),h=Math.acos(c),u=Math.min(1,Math.max(-1,(t*t+n*n-l*l)/(2*t*n))),d=Math.PI-Math.acos(u);Zi.copy(r).addScaledVector(ni,-r.dot(ni)),Zi.lengthSq()<1e-8&&(Zi.set(0,0,1).addScaledVector(ni,-ni.z),Zi.lengthSq()<1e-8&&Zi.set(1,0,0)),Zi.normalize(),cl.copy(ni).multiplyScalar(Math.cos(h)).addScaledVector(Zi,Math.sin(h)),Do.copy(ni).addScaledVector(cl,-ni.dot(cl)),Do.lengthSq()<1e-8&&Do.copy(Zi).negate(),Do.normalize(),es.copy(cl).negate(),si.copy(Do).multiplyScalar(o),Il.crossVectors(es,si),Dl.makeBasis(Il,es,si),Rs.setFromRotationMatrix(Dl),xr.setFromRotationMatrix(a.matrixWorld).invert(),s.quaternion.copy(xr.multiply(Rs)),e.rotation.set(-o*d,0,0),s.updateMatrixWorld(!0)}function Ss(s,e,t,n){const i=new zo(s,e,{...n,detail:"low",shadows:!1});i.applyPose(t),i.root.updateMatrixWorld(!0);const r=new Map;for(const c of i.parts){const h=c.geo.clone();h.applyMatrix4(c.proxy.matrixWorld);let u=r.get(c.mat);u||(u=[],r.set(c.mat,u)),u.push(h)}if(i.model){const c=i.model.mesh;c.updateMatrixWorld(!0);const h=c.geometry,u=new R,d=c.material;for(const f of h.groups){const p=new Float32Array(f.count*3);for(let x=0;x<f.count;x++)c.getVertexPosition(f.start+x,u),u.applyMatrix4(c.matrixWorld),p[x*3]=u.x,p[x*3+1]=u.y,p[x*3+2]=u.z;const v=new Tt;v.setAttribute("position",new Wt(p,3)),Em(v),v.setAttribute("uv",new Wt(new Float32Array(f.count*2),2));const g=[];for(let x=0;x<f.count;x++)g.push(x);v.setIndex(g);const m=d[f.materialIndex??0];if(m===s.hidden)continue;let _=r.get(m);_||(_=[],r.set(m,_)),_.push(v)}}const o=[],a=[];for(const[c,h]of r){const u=qn(h,!1);h.forEach(d=>d.dispose()),u&&(o.push(u),a.push(c))}const l=qn(o,!0);return o.forEach(c=>c.dispose()),i.body.geometry.dispose(),i.body.skeleton.dispose(),{geometry:l,materials:a}}const wS=new R(0,1,0);function TS(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}class ES{constructor(e){N(this,"scene");N(this,"lib",new bS);N(this,"batKit");N(this,"fieldKit");N(this,"umpireKit");N(this,"bowler");N(this,"batsman");N(this,"nonStriker");N(this,"keeper");N(this,"fielders",[]);N(this,"figures",{});N(this,"squareLegUmpire",null);N(this,"params",null);N(this,"action",Uf);N(this,"shotClip",Df("forward_defence"));N(this,"runupStart",-2.6);N(this,"runDistance",9);N(this,"veer",1);N(this,"bowlerDy",0);N(this,"strideOffset",new R);N(this,"batEdgeShift",0);N(this,"impactTime",.5);N(this,"keeperStandsUp",!1);N(this,"nsStartZ",0);N(this,"appealTr",1/0);N(this,"appealIntensity",.5);N(this,"bowlerSide",-1);N(this,"pA",new Float32Array(gi));N(this,"pB",new Float32Array(gi));N(this,"pC",new Float32Array(gi));N(this,"tmp",new R);N(this,"tmp2",new R);N(this,"tmp3",new R);N(this,"model",null);N(this,"shadowsOn",!0);N(this,"lastReset",null);N(this,"keeperVisible",!0);N(this,"everyoneHidden",!1);this.scene=e,this.batKit=nh(16052970,15855590,1981023,1781586),this.fieldKit=nh(16052970,15855590,8003371,8003371),this.umpireKit=nh(13227750,2303791,2303791,15722968),[this.bowler,this.batsman,this.nonStriker,this.keeper]=this.createRigs(null),this.bakeFigures(),this.buildFielders(),this.poseIdle(),cS().then(t=>{t&&this.useModel(t)})}createRigs(e){const t=new zo(this.lib,this.fieldKit,{skinIndex:2,model:e}),n=new zo(this.lib,this.batKit,{helmet:!0,pads:!0,gloves:"batting",bat:"grip",skinIndex:1,model:e}),i=new zo(this.lib,this.batKit,{helmet:!0,pads:!0,gloves:"batting",bat:"handR",skinIndex:3,model:e}),r=new zo(this.lib,this.fieldKit,{pads:!0,gloves:"keeping",cap:!0,skinIndex:0,model:e});n.headLock=[tn[U.neck*3+1],tn[U.neck*3+2],tn[U.head*3+1],tn[U.head*3+2]];for(const o of[t,n,i,r]){for(const a of[U.hips,U.spine,U.chest,U.neck,U.head])o.joints[a].rotation.order="YXZ";o.setShadows(this.shadowsOn),this.scene.add(o.root)}return[t,n,i,r]}useModel(e){this.model=e,Object.assign(vt,e.dims);for(const t of[this.bowler,this.batsman,this.nonStriker,this.keeper])this.scene.remove(t.root),t.body.geometry.dispose(),t.body.skeleton.dispose();[this.bowler,this.batsman,this.nonStriker,this.keeper]=this.createRigs(e),this.keeper.root.visible=this.keeperVisible,this.bakeFigures();for(const t of this.fielders)t.mesh.geometry=this.figures.stand.geometry,t.mesh.material=this.figures.stand.materials;if(this.squareLegUmpire){this.squareLegUmpire.geometry.dispose();const t=Ss(this.lib,this.umpireKit,Ff,{cap:!0,skinIndex:3,darkShoes:!0,model:e});this.squareLegUmpire.geometry=t.geometry,this.squareLegUmpire.material=t.materials}this.lastReset?this.resetForDelivery(...this.lastReset):this.poseIdle()}bakeFigures(){for(const t of Object.values(this.figures))t?.geometry.dispose();const e={cap:!0,skinIndex:2,model:this.model};this.figures={stand:Ss(this.lib,this.fieldKit,Zl,e),walkA:Ss(this.lib,this.fieldKit,Mm,e),walkB:Ss(this.lib,this.fieldKit,g1,e),crouch:Ss(this.lib,this.fieldKit,v1,e),appeal:Ss(this.lib,this.fieldKit,y1,e)}}buildFielders(){for(let t=0;t<9;t++){const n=this.figures.stand,i=new $e(n.geometry,n.materials);i.castShadow=!1,this.scene.add(i),this.fielders.push({mesh:i,base:new R,dir:new R,slip:!1})}const e=Ss(this.lib,this.umpireKit,Ff,{cap:!0,skinIndex:3,darkShoes:!0,model:this.model});this.squareLegUmpire=new $e(e.geometry,e.materials),this.scene.add(this.squareLegUmpire)}setFigure(e,t){const n=this.figures[t];e.mesh.geometry!==n.geometry&&(e.mesh.geometry=n.geometry,e.mesh.material=n.materials)}setShadowQuality(e){this.shadowsOn=e;for(const t of[this.bowler,this.batsman,this.nonStriker,this.keeper])t.setShadows(e)}applyFormat(e){const t=(n,i,r,o,a,l,c)=>{n.shirt.color.setHex(i),n.trousers.color.setHex(r),n.trim.color.setHex(o),n.helmet.color.setHex(a),n.pad.color.setHex(l),n.glove.color.setHex(c)};e==="test"?(t(this.batKit,16052970,15855590,1981023,1781586,16777215,15987694),t(this.fieldKit,16052970,15855590,8003371,8003371,16777215,15328470)):(t(this.batKit,5944554,2051705,1456732,1456732,5210032,14150135),t(this.fieldKit,10165562,4853538,15909198,4853538,9056592,15784352))}poseIdle(){this.bowler.root.visible=!1,this.placeDefaultField(!0),this.batsman.mirrored=!1,this.batsman.root.position.set(.14,0,1),this.batsman.root.rotation.y=-Math.PI/2,this.batsman.applyPose(tn),this.keeper.root.position.set(-.6,0,-16.5),this.keeper.applyPose(Of),this.nonStriker.root.position.set(1.25,0,Gt-.9),this.nonStriker.root.rotation.y=Math.PI,this.nonStriker.applyPose(Bf)}placeDefaultField(e,t=1){const r=e?[[-1.9,-16.2,!0],[-3.1,-15.6,!0],[-4.3,-14.8,!0],[-8.5,-10.5,!0],[-24,2,!1],[-26,18,!1],[-12,34,!1],[12,33,!1],[26,2,!1]]:[[-1.2,-1.9,!0],[3,2.3,!0],[-15,1,!1],[-21,15,!1],[-10,30,!1],[10,30,!1],[21,15,!1],[38,-6,!1],[-30,-30,!1]];for(let o=0;o<this.fielders.length;o++){const a=this.fielders[o],[l,c,h]=r[o];a.base.set(l*t,0,c),a.slip=h,a.dir.set(0-a.base.x,0,1.2-a.base.z).normalize(),a.mesh.position.copy(a.base),a.mesh.rotation.y=Math.atan2(a.dir.x,a.dir.z),this.setFigure(a,h?"crouch":"stand")}this.squareLegUmpire&&(this.squareLegUmpire.position.set(22*t,0,1.3),this.squareLegUmpire.rotation.y=t>0?-Math.PI/2:Math.PI/2)}resetForDelivery(e,t,n){this.lastReset=[e,t,n],this.params=e,this.impactTime=t.impactTime,this.appealTr=1/0,this.runupStart=-n;const i=e.bowler.isSpinner;this.action=i?p1:Uf;const r=e.batsmanHand==="right"?1:-1,o=TS(e.bowler.name);this.bowler.setSkin(o%5),this.batsman.setSkin((e.seed>>>3)%5),this.nonStriker.setSkin((e.seed>>>7)%5);const a=this.bowler;a.root.visible=!0,a.mirrored=e.bowler.arm==="left",a.root.rotation.set(0,Math.PI,0),a.root.position.set(0,0,0),a.applyPose(this.action.releasePose);const l=a.bowlingWrist();a.jointWorld(l,0,-.08,.02,this.tmp),a.root.position.set(e.releasePos.x-this.tmp.x,0,e.releasePos.z-this.tmp.z),this.bowlerDy=ii.clamp(e.releasePos.y-this.tmp.y,-.09,.09),this.veer=e.bowlingSide==="over"?1:-1,this.bowlerSide=a.root.position.x<0?-1:1,this.bowler.setOpacity(1),this.batsman.setOpacity(1),this.batsman.setMouth(0),this.action.run;const c=this.action.gatherT-this.runupStart;this.runDistance=this.action.runEndSpeed*c/1.5;const h=this.batsman;h.mirrored=e.batsmanHand==="left",h.root.rotation.set(0,r>0?-Math.PI/2:Math.PI/2,0),h.root.position.set(.14*r,0,1),this.shotClip=Df(e.shot),h.applyPose(c1(e.shot));const u=h.jointWorld(h.frontKnee(),0,0,0,this.tmp),d=h.jointWorld(h.frontAnkle(),0,0,0,this.tmp2),f=h.jointWorld(h.mirrored?U.hipR:U.hipL,0,0,0,this.tmp3);let p,v;if(t.impactPos.y<=u.y+.03){const y=Math.max(t.impactPos.y,d.y+.04),E=ii.clamp((u.y-y)/Math.max(.05,u.y-d.y),-.1,.95);p=u.x+(d.x-u.x)*E,v=u.z+(d.z-u.z)*E}else{const y=ii.clamp((t.impactPos.y-u.y)/Math.max(.05,f.y-u.y),0,.92);p=u.x+(f.x-u.x)*y,v=u.z+(f.z-u.z)*y}const g=t.impactPos.x-p,m=t.impactPos.z-(ct+.07)-v;e.missesBody?this.strideOffset.set(0,0,0):(this.strideOffset.set(g,0,m).applyAxisAngle(wS,-h.root.rotation.y),h.mirrored&&(this.strideOffset.x=-this.strideOffset.x),this.strideOffset.x=ii.clamp(this.strideOffset.x,-.6,.6),this.strideOffset.z=ii.clamp(this.strideOffset.z,-.55,.55)),this.batEdgeShift=e.batFirst?-.15:e.batAfterPad?-.1:0,this.keeperStandsUp=i;const _=-r;i?this.keeper.root.position.set(_*.5,0,-.8):this.keeper.root.position.set(_*.65,0,-16.8),this.keeper.root.rotation.set(0,0,0);const x=e.releasePos.x>0?-1:1;this.nonStriker.root.position.set(x*1.25,0,Gt-.9),this.nonStriker.root.rotation.set(0,Math.PI,0),this.nsStartZ=0,this.placeDefaultField(!i,r),this.update(this.runupStart)}triggerAppeal(e,t){this.appealTr=e,this.appealIntensity=t}clearAppeal(){this.appealTr=1/0}update(e){this.params&&(this.updateBowler(e),this.updateBatsman(e),this.updateKeeper(e),this.updateNonStriker(e),this.updateFielders(e),this.everyoneHidden&&this.applyEveryoneHidden())}bowlerPose(e,t){const n=this.action,i=n.gatherT,r=i-n.blend,o=i-this.runupStart,a=c=>{const h=(c-this.runupStart)/o;if(h<=0)return n.gatherZ-this.runDistance;if(h<=1){const u=.5*h+.5*h*h;return n.gatherZ-this.runDistance+this.runDistance*u}return n.gatherZ+(c-i)*n.runEndSpeed};if(e<r){const c=ii.clamp((e-this.runupStart)/o,0,1),h=Qt(c*5);Wc(a(e),n.run,h,Nf,t)}else if(e<i){Wc(a(e),n.run,1,Nf,this.pB),n.clip.sample(i,this.pC);const c=Qt((e-r)/n.blend);Ii(this.pB,this.pC,c,t),t[se.hipsPos+2]=a(e)}else n.clip.sample(Math.min(e,n.endT),t);const l=Qt((e-i)/.2)*(1-Qt((e-.15)/.3));if(t[se.hipsPos+1]+=this.bowlerDy*l,e<-.22){const c=1.55*(1-Qt((e+.65)/.43)),h=-this.bowlerSide*c*(this.bowler.mirrored?-1:1);t[se.hipsPos]+=h,t[se.footL]+=h,t[se.footR]+=h}if(e>0){const c=this.veer*1.25*Qt(e/(n.endT*.9));t[se.hipsPos]+=c,t[se.footL]+=c,t[se.footR]+=c}if(e>this.appealTr){const c=Qt((e-this.appealTr)/.38);x1(t);const h=this.appealIntensity,u=this.pC;u.set(t);for(const f of[U.spine,U.chest])u[f*3]=-.04,u[f*3+1]=0,u[f*3+2]=0;u[U.hips*3]=.02,u[U.neck*3]=.02,u[U.head*3]=.02,u[U.shoulderR*3]=-.15-.25*(1-h),u[U.shoulderR*3+1]=0,u[U.shoulderR*3+2]=-2.98+.4*(1-h),u[U.elbowR*3]=-.1-.4*(1-h),u[U.elbowR*3+1]=0,u[U.elbowR*3+2]=0,u[U.shoulderL*3]=.05,u[U.shoulderL*3+1]=0,u[U.shoulderL*3+2]=.12,u[U.elbowL*3]=-.3,u[U.elbowL*3+1]=0,u[U.elbowL*3+2]=0,u[se.hipsPos+1]=Math.max(u[se.hipsPos+1],.95);const d=e-this.appealTr;u[se.hipsPos+1]+=h>.6?Math.max(0,Math.sin(Math.min(1,d/.45)*Math.PI))*.08*h:0,Ii(t,u,c,t)}return t}updateBowler(e){if(e<this.runupStart-.01){this.bowler.root.visible=!1;return}this.bowler.root.visible=!0,this.bowler.applyPose(this.bowlerPose(e,this.pA));const t=e-this.appealTr;this.bowler.setMouth(t>0?Math.min(1,t/.15)*(t<1.6?1:Math.max(0,1-(t-1.6)/.3)):0),this.keeper.setMouth(t>.05?Math.min(1,(t-.05)/.15)*(t<1.4?.9:0):0)}updateBatsman(e){const t=this.pA,n=e-this.impactTime;if(e<-.5){t.set(tn);const i=Math.sin(e*2.2)*.006;t[se.hipsPos+1]+=i}else e<0?Ii(tn,Fo,Qt((e+.5)/.5),t):this.shotClip.sample(n,t);if(e>=0){const i=Qt((n+.3)/.22),r=this.strideOffset.x*i,o=this.strideOffset.z*i,l=_m(this.params.shot)?1:.45;t[se.hipsPos]+=r,t[se.hipsPos+2]+=o,t[se.footL]+=r,t[se.footL+2]+=o,t[se.footR]+=r*l,t[se.footR+2]+=o*l,t[se.batGrip]+=r,t[se.batGrip+2]+=o+this.batEdgeShift*Qt((n+.25)/.2)}this.batsman.applyPose(t)}updateKeeper(e){const t=this.pA;if(this.keeperStandsUp){const n=Qt((e+.25)/.35);Ii(ua,kf,n,t)}else{const n=Qt((e+.7)/.55);Ii(Of,ua,n,t);const i=Qt((e-this.impactTime+.25)/.3);i>0&&Ii(t,kf,i*.8,t)}if(e>this.appealTr+.05){const n=Qt((e-this.appealTr-.05)/.35)*(.6+.4*this.appealIntensity);Ii(t,m1,n,t)}this.keeper.applyPose(t)}updateNonStriker(e){const t=Qt((e+1.1)/1.45),n=this.nsStartZ+1.6*t,i=Math.sin(Math.PI*ii.clamp((e+1.1)/1.45,0,1));Wc(n,d1,Math.min(1,i*1.6),Bf,this.pA),this.pA[U.shoulderR*3]=-.3,this.pA[U.elbowR*3]=-.35,this.nonStriker.applyPose(this.pA)}updateFielders(e){const t=ii.clamp((e+1.4)/1.3,0,1),n=Qt(t)*1.6,i=t>0&&t<1,r=e>this.appealTr+.1;for(let o=0;o<this.fielders.length;o++){const a=this.fielders[o];if(a.slip){a.mesh.position.copy(a.base),this.setFigure(a,r?"appeal":"crouch");continue}a.mesh.position.copy(a.base).addScaledVector(a.dir,n),r&&o%2===0?this.setFigure(a,"appeal"):i?this.setFigure(a,Math.floor((e+10)*3.4+o)%2===0?"walkA":"walkB"):this.setFigure(a,"stand")}}getBallInHand(e){return this.bowler.jointWorld(this.bowler.bowlingWrist(),0,-.08,.02,e)}getKeeperEye(e,t){this.keeper.jointWorld(U.head,0,.11,.09,e),this.keeperStandsUp?t.set(e.x*.5,Math.max(.55,e.y*.6),Gt*.62):t.set(e.x*.3,1,5.5)}setBatsmanOpacity(e){this.batsman.setOpacity(e)}setEveryoneVisible(e){this.everyoneHidden=!e,this.applyEveryoneHidden()}applyEveryoneHidden(){const e=!this.everyoneHidden;this.bowler.root.visible=e,this.batsman.root.visible=e,this.nonStriker.root.visible=e,this.keeper.root.visible=e&&this.keeperVisible;for(const t of this.fielders)t.mesh.visible=e;this.squareLegUmpire&&(this.squareLegUmpire.visible=e)}setNonStrikerVisible(e){this.nonStriker.root.visible=e}setBowlerOpacity(e){this.bowler.setOpacity(e)}getBowlerChest(e){return this.bowler.jointWorld(U.chest,0,.1,0,e)}getStrikerCentre(e){return this.batsman.jointWorld(U.hips,0,.2,0,e)}get deliverySide(){return this.bowlerSide}get bowlerVisible(){return this.bowler.root.visible}setKeeperVisible(e){this.keeperVisible=e,this.keeper.root.visible=e}getLegSign(){return this.params?.batsmanHand==="left"?-1:1}get keeperUp(){return this.keeperStandsUp}}function AS(s,e){const t=document.createElement("canvas");t.width=64,t.height=64;const n=t.getContext("2d");n.fillStyle="rgba(15,23,42,0.85)",n.beginPath(),n.arc(32,32,28,0,Math.PI*2),n.fill(),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.fillStyle="#fff",n.font="bold 34px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,32,34);const i=new so(t);i.colorSpace=Ot;const r=new aa(new oa({map:i,depthTest:!1,transparent:!0}));return r.scale.set(.16,.16,1),r.renderOrder=5,r}const lh=ct*.95,Lm=2278750,Pm=15680580,Im=16096779;function RS(s){return s==="in_line"||s==="hitting"||s==="full_toss"?Lm:s==="umpires_call"?Im:Pm}class CS{constructor(e){N(this,"group",new vn);N(this,"scene");N(this,"actual",null);N(this,"predicted",null);N(this,"stumpsBall",null);N(this,"lbwCardCanvas",null);N(this,"lbwCardTex",null);N(this,"lbwCardVerdict",null);N(this,"lbwCardStage",-1);N(this,"bounceT",0);N(this,"impactT",0);N(this,"endT",0);this.scene=e,this.group.visible=!1,this.scene.add(this.group)}show(e,t,n){if(this.clear(),this.group.visible=!0,t.missesBody){const v=n==="right"?1:-1,g=e.stumpsPos.x*v<=0,m=t.wideLineX??(g?-v*Is:v*uh),_=new $e(new Xn(.06,2.6),new Ht({color:t.truth==="UMPIRES_CALL"?Im:t.isWide?Pm:Lm,transparent:!0,opacity:.92,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(m,.016,.05),this.group.add(_)}else this.buildBands(n);const i=[];for(const v of e.samples)v.t<=e.impactTime+1e-4&&i.push(new R(v.pos.x,v.pos.y,v.pos.z));i.push(new R(e.impactPos.x,e.impactPos.y,e.impactPos.z));const r=e.naturalSamples,o=v=>{if(r.length===0)return 0;for(let g=1;g<r.length;g++){const m=r[g-1].pos,_=r[g].pos;if((m.z-v)*(_.z-v)<=0){const x=(v-m.z)/(_.z-m.z||1);return m.x+(_.x-m.x)*x}}return r[r.length-1].pos.x},a=new Oe(16777215),l=new Oe(3718648),c=new Oe(1920728),h=new Oe;this.actual=this.buildTube(i,lh,v=>{const g=Math.abs(v.x-o(v.z));return g<.1?h.copy(a).lerp(l,Math.max(0,(g-.02)/.08)):h.copy(l).lerp(c,Math.min(1,(g-.1)/.15))},1);const u=r.map(v=>new R(v.pos.x,v.pos.y,v.pos.z));if(u.length>=2){const v=[];for(const g of u)(!v.length||v[v.length-1].distanceToSquared(g)>1e-6)&&v.push(g);if(v.length>=2){const g=new Hr(v,!1,"centripetal"),m=g.getLength(),_=.24,x=.42,y=Math.max(1,Math.floor(m/x)),E=new sn(ct*.24,ct*.24,_,8);E.rotateX(Math.PI/2);const S=new Ht({color:15857145,transparent:!0,opacity:.85}),T=new Al(E,S,y),C=new wt,M=new R,b=new R;for(let I=0;I<y;I++){const O=Math.min(1,(I+.5)*x/Math.max(.01,m));g.getPointAt(O,M),g.getTangentAt(O,b),C.position.copy(M),C.lookAt(M.clone().add(b)),C.updateMatrix(),T.setMatrixAt(I,C.matrix)}T.instanceMatrix.needsUpdate=!0,T.renderOrder=3,this.group.add(T)}}const d=e.predictedSamples.map(v=>new R(v.pos.x,v.pos.y,v.pos.z)),f=new Oe(3900150);this.predicted=d.length>=2?this.buildTube(d,lh,()=>f,.8):null,this.bounceT=e.bouncePos?e.bounceTime??0:0,this.impactT=e.impactTime;const p=new $e(new Zt(ct*1.15,18,14),new Ht({color:RS(t.wickets),transparent:!0,opacity:.75}));if(p.position.set(e.stumpsPos.x,e.stumpsPos.y,0),this.group.add(p),this.stumpsBall=p,this.endT=e.predictedSamples.length?e.predictedSamples[e.predictedSamples.length-1].t:e.impactTime,!t.missesBody){const v=n==="right"?-1:1,g=document.createElement("canvas");g.width=512,g.height=280;const m=new so(g);m.colorSpace=Ot;const _=new aa(new oa({map:m,transparent:!0,depthTest:!1}));_.scale.set(.95,.52,1),_.position.set(v*.72,.58,2.8),_.renderOrder=6,this.group.add(_),this.lbwCardCanvas=g,this.lbwCardTex=m,this.lbwCardVerdict=t,this.lbwCardStage=-1}this.setProgress(0,99)}buildTube(e,t,n,i){const r=[];for(const v of e)(!r.length||r[r.length-1].distanceToSquared(v)>1e-6)&&r.push(v);r.length<2&&r.push(r[0].clone().add(new R(0,0,-.01)));const o=new Hr(r,!1,"centripetal"),a=Math.min(400,Math.max(8,Math.round(o.getLength()*14))),l=14,c=new ro(o,a,t,l,!1),h=c.attributes.position,u=new Float32Array(h.count*3),d=new Float32Array(a+1),f=new R;for(let v=0;v<=a;v++){o.getPointAt(v/a,f),d[v]=f.z;const g=n(f);for(let m=0;m<=l;m++){const _=v*(l+1)+m;u[_*3]=g.r,u[_*3+1]=g.g,u[_*3+2]=g.b}}c.setAttribute("color",new Wt(u,3));const p=new $e(c,new ut({vertexColors:!0,roughness:.45,metalness:.05,emissive:2236962,transparent:i<1,opacity:i,depthWrite:i>=.85}));return p.renderOrder=2,this.group.add(p),{mesh:p,ringZ:d,segs:a,radial:l}}setProgress(e,t){const n=(i,r)=>{if(!i)return;let o=0;for(;o<i.segs&&i.ringZ[o+1]>=r;)o++;i.mesh.geometry.setDrawRange(0,o*i.radial*6)};n(this.actual,e<=this.impactT?t:-1e9),n(this.predicted,e<=this.impactT?1e9:t),this.stumpsBall&&(this.stumpsBall.visible=e>=this.endT-.001),this.updateLbwCard(e)}updateLbwCard(e){if(!this.lbwCardCanvas||!this.lbwCardTex||!this.lbwCardVerdict)return;const t=this.lbwCardVerdict,i=!(t.pitching==="full_toss")&&e>=this.bounceT,r=e>=this.impactT,o=e>=this.endT-.001,a=(i?1:0)|(r?2:0)|(o?4:0);if(a===this.lbwCardStage)return;this.lbwCardStage=a;const l=t.pitching==="in_line"?"IN LINE":t.pitching==="full_toss"?"FULL TOSS":t.pitching==="outside_off"?"OUTSIDE OFF":"OUTSIDE LEG",c=t.pitching==="outside_leg"?"#22c55e":"#ef4444",h=t.impact==="in_line"?"IN LINE":t.impact==="umpires_call"?"UMPIRE'S CALL":t.impact==="outside_off"?t.shotOffered?"OUTSIDE OFF":"NO SHOT · OFF":"OUTSIDE LEG",u=t.impact==="in_line"||t.impact==="outside_off"&&!t.shotOffered?"#ef4444":t.impact==="umpires_call"?"#f59e0b":"#22c55e",d=t.wickets==="hitting"?"HITTING":t.wickets==="umpires_call"?"UMPIRE'S CALL":"MISSING",f=t.wickets==="hitting"?"#ef4444":t.wickets==="umpires_call"?"#f59e0b":"#22c55e",p=[{title:"PITCHED",active:i,value:l,color:c},{title:"IMPACT",active:r,value:h,color:u},{title:"WICKETS",active:o,value:d,color:f}],v=this.lbwCardCanvas.getContext("2d"),g=this.lbwCardCanvas.width,m=this.lbwCardCanvas.height;v.clearRect(0,0,g,m),v.save(),v.shadowColor="rgba(0, 0, 0, 0.45)",v.shadowBlur=12,v.shadowOffsetY=4,v.fillStyle="rgba(15, 23, 42, 0.90)",v.beginPath(),v.roundRect(12,10,g-24,m-22,18),v.fill(),v.restore(),v.lineWidth=2,v.strokeStyle="rgba(148, 163, 184, 0.35)",v.beginPath(),v.roundRect(12,10,g-24,m-22,18),v.stroke(),v.fillStyle="#38bdf8",v.beginPath(),v.roundRect(28,22,48,4,2),v.fill(),v.font="bold 16px Arial, sans-serif",v.textBaseline="middle",v.textAlign="left",v.fillStyle="#94a3b8",v.fillText("BALL TRACKING",86,25);const _=44,x=(m-_-18)/3,y=248,E=g-26-y;p.forEach((S,T)=>{const M=_+T*x+5,b=x-10;v.fillStyle="rgba(30, 41, 59, 0.92)",v.beginPath(),v.roundRect(24,M,g-48,b,10),v.fill(),v.font="bold 23px Arial, sans-serif",v.textBaseline="middle",v.textAlign="left",v.fillStyle=S.active?"#f8fafc":"#94a3b8",v.fillText(S.title,40,M+b/2),v.fillStyle=S.active?S.color:"rgba(51, 65, 85, 0.65)",v.beginPath(),v.roundRect(E,M+4,y,b-8,8),v.fill(),v.textAlign="center",v.font="bold 21px Arial, sans-serif",v.fillStyle=S.active?"#ffffff":"#94a3b8",v.fillText(S.active?S.value:"—",E+y/2,M+b/2)}),this.lbwCardTex.needsUpdate=!0}buildBands(e){const t=new Ht({color:3718648,transparent:!0,opacity:.24,depthWrite:!1}),n=new $e(new Xn(rt*2,Gt),t);n.rotation.x=-Math.PI/2,n.position.set(0,.015,Gt/2),this.group.add(n);const i=e==="right"?-1:1,r=new $e(new Xn(1.1,Gt),new Ht({color:6333946,transparent:!0,opacity:.08,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(i*(rt+.55),.014,Gt/2),this.group.add(r);const o=new $e(new Xn(1.1,Gt),new Ht({color:16281969,transparent:!0,opacity:.08,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(-i*(rt+.55),.014,Gt/2),this.group.add(o)}showOver(e,t){this.clear(),this.group.visible=!0,this.buildBands(t),this.actual=null,this.predicted=null;for(const n of e){const i=n.samples.map(l=>new R(l.pos.x,l.pos.y,l.pos.z));if(i.length<2)continue;const r=new Oe(n.color);this.buildTube(i,lh*.8,()=>r,.92);const o=i[i.length-1],a=AS(n.label,n.color);a.position.set(o.x,o.y+.22,o.z+.05),this.group.add(a);for(let l=1;l<n.samples.length;l++)if(n.samples[l].vel.y>0&&n.samples[l-1].vel.y<=0){const c=new $e(new sn(ct*1.4,ct*1.4,.006,18),new Ht({color:r}));c.position.set(n.samples[l].pos.x,.012,n.samples[l].pos.z),this.group.add(c);break}}}get endTime(){return this.endT}hide(){this.group.visible=!1,this.clear()}clear(){for(this.lbwCardCanvas=null,this.lbwCardTex=null,this.lbwCardVerdict=null,this.lbwCardStage=-1;this.group.children.length>0;){const e=this.group.children[0];this.group.remove(e),e instanceof aa?(e.material.map?.dispose(),e.material.dispose()):(e instanceof $e||e instanceof Kl)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}}}const Vt=Gt/2,hl=1.12,ts=3.05,Nl=-2.3,lu=Gt+2.3;function da(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function li(s,e=!0){const t=new so(s);return e&&(t.colorSpace=Ot),t.anisotropy=4,t}function LS(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),i=da(7),r=h=>{const u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=i();return(d,f)=>{const p=d/256*h,v=f/256*h,g=Math.floor(p),m=Math.floor(v),_=p-g,x=v-m,y=_*_*(3-2*_),E=x*x*(3-2*x),S=(M,b)=>u[(b%h+h)%h*h+(M%h+h)%h],T=S(g,m)+(S(g+1,m)-S(g,m))*y,C=S(g,m+1)+(S(g+1,m+1)-S(g,m+1))*y;return T+(C-T)*E}},o=r(8),a=r(32),l=r(128);for(let h=0;h<256;h++)for(let u=0;u<256;u++){const d=o(u,h),f=a(u,h),p=l(u,h),v=(h*256+u)*4;n.data[v]=Math.round((p*.55+f*.3+i()*.15)*255),n.data[v+1]=Math.round((d*.7+f*.3)*255),n.data[v+2]=Math.round(f*255),n.data[v+3]=255}t.putImageData(n,0,0);const c=li(e,!1);return c.wrapS=Un,c.wrapT=Un,c}function PS(s){const n=document.createElement("canvas");n.width=512,n.height=2048;const i=n.getContext("2d"),r=da(s.length*977+13),o=lu-Nl,a=y=>(y-Nl)/o*2048,l=y=>(y+ts/2)/ts*512,c=512/ts,h={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#bfa373"};i.fillStyle=h[s],i.fillRect(0,0,512,2048);for(let y=0;y<60;y++){const E=r()*512,S=r()*2048,T=40+r()*140,C=i.createRadialGradient(E,S,0,E,S,T),M=r()<.5;C.addColorStop(0,M?"rgba(90,70,40,0.10)":"rgba(255,245,215,0.10)"),C.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=C,i.fillRect(E-T,S-T,T*2,T*2)}const u=s==="dusty"?26e3:18e3;for(let y=0;y<u;y++){const E=r()*512,S=r()*2048,T=r();i.fillStyle=T<.5?`rgba(80,60,35,${.08+r()*.12})`:`rgba(255,248,225,${.06+r()*.1})`,i.fillRect(E,S,1+r()*1.5,1+r()*2.5)}const d=s==="green"?26e3:s==="bouncy"?8500:s==="flat"?1500:900;for(let y=0;y<d;y++){const E=r()*512,S=r()*2048,T=90+Math.floor(r()*70);i.strokeStyle=`rgba(${50+Math.floor(r()*40)},${T},${30+Math.floor(r()*25)},${s==="green"?.55:.35})`,i.lineWidth=1,i.beginPath(),i.moveTo(E,S),i.lineTo(E+(r()-.5)*2,S+3+r()*6),i.stroke()}const f=s==="dusty"?140:s==="flat"?12:s==="bouncy"?10:6;i.lineCap="round";for(let y=0;y<f;y++){let E=r()*512,S=r()*2048;i.strokeStyle=`rgba(70,50,30,${s==="dusty"?.5:.3})`,i.lineWidth=s==="dusty"?1.6:1.1,i.beginPath(),i.moveTo(E,S);const T=4+Math.floor(r()*8);for(let C=0;C<T;C++)E+=(r()-.5)*26,S+=(r()-.5)*40,i.lineTo(E,S);i.stroke()}if(s==="bouncy"){const y=i.createLinearGradient(0,0,512,0);y.addColorStop(0,"rgba(255,255,255,0)"),y.addColorStop(.5,"rgba(255,252,240,0.16)"),y.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=y,i.fillRect(0,0,512,2048)}const p=(y,E,S,T,C)=>{const M=i.createRadialGradient(l(y),a(E),0,l(y),a(E),Math.max(S,T)*c);M.addColorStop(0,`rgba(110,82,48,${C})`),M.addColorStop(1,"rgba(110,82,48,0)"),i.save(),i.translate(l(y),a(E)),i.scale(S/Math.max(S,T),T/Math.max(S,T)*(2048/o/c)),i.translate(-l(y),-a(E)),i.fillStyle=M,i.beginPath(),i.arc(l(y),a(E),Math.max(S,T)*c,0,Math.PI*2),i.fill(),i.restore()},v=s==="dusty"?.55:.28;for(const y of[0,Gt]){const E=y===0?1:-1;p(.05,y+E*1.2,.35,.35,.3),p(-.55,y+E*1,.35,.6,v),p(.55,y+E*1,.35,.6,v),p(-.85,y+E*2.6,.32,1.2,v*.8),p(.85,y+E*2.6,.32,1.2,v*.8)}p(0,4.5,.6,2.2,.12),p(0,Gt-4.5,.6,2.2,.12);for(let y=0;y<26;y++){const E=2.5+r()*5,S=(r()-.5)*.9;i.fillStyle="rgba(80,58,34,0.35)",i.beginPath(),i.ellipse(l(S),a(E),3,5,0,0,Math.PI*2),i.fill()}const g=i.createLinearGradient(0,0,14,0);g.addColorStop(0,"rgba(90,120,60,0.55)"),g.addColorStop(1,"rgba(90,120,60,0)"),i.fillStyle=g,i.fillRect(0,0,14,2048),i.save(),i.translate(512,0),i.scale(-1,1),i.fillRect(0,0,14,2048),i.restore(),i.fillStyle="rgba(250,250,246,0.95)";const m=.05,_=(y,E,S)=>{const T=a(S),C=Math.max(3,m*(2048/o));i.fillRect(l(y),T-C/2,l(E)-l(y),C)},x=(y,E,S)=>{const T=Math.max(3,m*c),C=a(Math.min(E,S)),M=a(Math.max(E,S));i.fillRect(l(y)-T/2,C,T,M-C)};for(const y of[0,Gt]){const E=y===0?1:-1;_(-Ta,Ta,y),_(-ts/2,ts/2,y+E*mr),x(-Ta,y+E*mr,y-E*1.22),x(Ta,y+E*mr,y-E*1.22)}return x(-Is,mr,-1.22),x(Is,mr,-1.22),li(n)}function IS(s){const n=document.createElement("canvas");n.width=1024,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,1024,256);const r=da(s==="overcast"?99:42);if(s==="night"){for(let l=0;l<500;l++){const c=r()*.8+.1;i.fillStyle=`rgba(255,255,255,${c*.7})`,i.fillRect(r()*1024,r()*256*.75,1,1)}return li(n)}const o=s==="overcast"?900:260;for(let l=0;l<o;l++){const c=r()*1024,h=Math.pow(r(),.8),u=20+h*(256*.82),d=(s==="overcast"?26:14)+r()*(s==="overcast"?60:34)*(.4+h),f=i.createRadialGradient(c,u,0,c,u,d),p=s==="overcast"?150+Math.floor(r()*60):235+Math.floor(r()*20),v=s==="overcast"?.22:.18+r()*.12;if(f.addColorStop(0,`rgba(${p},${p},${p+4},${v})`),f.addColorStop(1,`rgba(${p},${p},${p},0)`),i.fillStyle=f,!(s==="day"&&r()<.7&&l%6!==0)&&(i.fillRect(c-d,u-d,d*2,d*2),s==="day"))for(let g=0;g<7;g++){const m=c+(r()-.5)*d*2.4,_=u+(r()-.6)*d*.6,x=d*(.5+r()*.6),y=i.createRadialGradient(m,_,0,m,_,x);y.addColorStop(0,`rgba(255,255,255,${.35+r()*.2})`),y.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=y,i.fillRect(m-x,_-x,x*2,x*2)}}const a=li(n);return a.wrapS=Un,a}const ep=[{name:"HOWZAT ARENA",bg:"#1d1d2b",fg:"#fbbf24",accent:"#f472b6"},{name:"ORBITAL",bg:"#101820",fg:"#5eead4",accent:"#5eead4"},{name:"SCANT",bg:"#0f3d7a",fg:"#ffffff",accent:"#ffcc33"},{name:"HOWZAT ARENA",bg:"#7c2d12",fg:"#fde68a",accent:"#fde68a"},{name:"ORBITAL",bg:"#0b6e4f",fg:"#ffffff",accent:"#a7f3d0"},{name:"SCANT",bg:"#c8102e",fg:"#fff6e0",accent:"#ffd166"},{name:"HOWZAT ARENA",bg:"#1b4f9c",fg:"#e0f2fe",accent:"#7dd3fc"},{name:"ORBITAL",bg:"#1d1d2b",fg:"#5eead4",accent:"#fbbf24"}];function tp(){const s=document.createElement("canvas");s.width=2048,s.height=64;const e=s.getContext("2d"),t=s.width/ep.length;return ep.forEach((n,i)=>{const r=i*t,o=e.createLinearGradient(0,0,0,64);o.addColorStop(0,n.bg),o.addColorStop(1,DS(n.bg,.75)),e.fillStyle=o,e.fillRect(r,0,t,64),e.fillStyle=n.accent,e.fillRect(r+8,10,8,44),e.fillStyle=n.fg,e.font='bold 34px "Arial Black", Arial, sans-serif',e.textBaseline="middle",e.textAlign="center",e.fillText(n.name,r+t/2+6,34,t-36)}),li(s)}function DS(s,e){return`#${new Oe(s).multiplyScalar(e).getHexString()}`}function NS(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");e.fillStyle="#3a4250",e.fillRect(0,0,64,64);for(let n=0;n<4;n++){const i=n*16;e.fillStyle="#2a303b",e.fillRect(0,i,64,5),e.fillStyle=n%2===0?"#5b6b85":"#56657d";for(let r=0;r<8;r++)e.fillRect(r*8+1,i+6,6,8)}const t=li(s);return t.wrapS=Un,t.wrapT=Un,t}function US(){const t=document.createElement("canvas");t.width=512,t.height=256;const n=t.getContext("2d"),i=["#e11d48","#2563eb","#f8fafc","#facc15","#16a34a","#f97316","#7c3aed","#0ea5e9"],r=["#f0c6a0","#c98e63","#8d5a38","#e0ac80","#5f3b24","#b97c52","#f3d2b0","#7a4a2e"],o=["#1b1512","#3b2a1e","#0f0d0c","#6b4a2b","#1b1512","#d6b370","#2b1d14","#111"];for(let l=0;l<2;l++)for(let c=0;c<8;c++){const h=c*64,u=l*128,d=h+64/2,f=l===1,p=u+(f?22:36);n.fillStyle=i[c],n.beginPath(),n.moveTo(d-17,p+30),n.quadraticCurveTo(d-19,p+70,d-15,p+92),n.lineTo(d+15,p+92),n.quadraticCurveTo(d+19,p+70,d+17,p+30),n.quadraticCurveTo(d,p+22,d-17,p+30),n.fill(),n.strokeStyle=i[c],n.lineWidth=9,n.lineCap="round",n.beginPath(),f?(n.moveTo(d-14,p+34),n.lineTo(d-24,p+6),n.lineTo(d-22,p-14),n.moveTo(d+14,p+34),n.lineTo(d+24,p+6),n.lineTo(d+22,p-14)):(n.moveTo(d-15,p+34),n.lineTo(d-19,p+62),n.lineTo(d-10,p+74),n.moveTo(d+15,p+34),n.lineTo(d+19,p+62),n.lineTo(d+10,p+74)),n.stroke(),n.fillStyle=r[c],n.beginPath(),f?(n.arc(d-22,p-17,5,0,Math.PI*2),n.arc(d+22,p-17,5,0,Math.PI*2)):(n.arc(d-9,p+75,4.5,0,Math.PI*2),n.arc(d+9,p+75,4.5,0,Math.PI*2)),n.fill(),n.fillRect(d-4,p+18,8,10),n.beginPath(),n.ellipse(d,p+8,11,13,0,0,Math.PI*2),n.fill(),n.fillStyle=o[c],n.beginPath(),n.ellipse(d,p+1,11.5,7.5,0,Math.PI,Math.PI*2),n.fill(),(c===2||c===6)&&(n.fillStyle=c===2?"#1d4ed8":"#dc2626",n.fillRect(d-12,p-6,24,6),n.fillRect(d-2,p-2,16,4)),f&&(c===1||c===5)&&(n.fillStyle="#e5e7eb",n.fillRect(d+21,u+2,2,22),n.fillStyle=c===1?"#f59e0b":"#10b981",n.fillRect(d+23,u+2,18,12)),f&&(n.fillStyle="#334155",n.fillRect(d-13,p+90,11,16),n.fillRect(d+2,p+90,11,16))}const a=li(t);return a.generateMipmaps=!0,a}const kS=`
#include <common>
#include <fog_pars_vertex>
attribute float aVariant;
attribute float aPhase;
attribute float aAngle;
uniform float uTime;
uniform float uSurge;
uniform float uWaveAngle;
uniform float uWaveOn;
varying vec2 vUv;
varying float vShade;
void main() {
  vec3 p = position;
  float idle = sin(uTime * 1.7 + aPhase * 6.283) * 0.02;
  float d = abs(mod(aAngle - uWaveAngle + 3.14159, 6.28318) - 3.14159);
  float wave = uWaveOn * (1.0 - smoothstep(0.0, 0.28, d));
  float surge = uSurge * (0.22 + 0.16 * abs(sin(uTime * 7.0 + aPhase * 12.0)));
  float raise = max(wave, step(0.45, fract(aPhase * 7.13)) * uSurge);
  p.y += idle + surge + wave * 0.42;
  float row = raise > 0.4 ? 1.0 : 0.0;
  vUv = vec2((uv.x + aVariant) / 8.0, (uv.y + (1.0 - row)) / 2.0);
  vShade = 0.82 + 0.3 * fract(aPhase * 3.7);
  #ifdef USE_INSTANCING_COLOR
    vShade *= instanceColor.r;
  #endif
  vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,OS=`
#include <common>
#include <fog_pars_fragment>
uniform sampler2D uMap;
uniform float uLight;
uniform float uDesat;
varying vec2 vUv;
varying float vShade;
void main() {
  vec4 c = texture2D(uMap, vUv);
  if (c.a < 0.5) discard;
  vec3 col = c.rgb * uLight * vShade;
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(l), uDesat);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;class FS{constructor(e){N(this,"scene");N(this,"pitchMesh");N(this,"outfieldMat");N(this,"scoreGroup");N(this,"sightscreenMat",new ut({color:16053492,roughness:.9}));N(this,"hemiLight");N(this,"sunLight");N(this,"fillLight");N(this,"skyMat");N(this,"cloudMat");N(this,"floodHeadMat",new ut({color:14410990,roughness:.4,emissive:0}));N(this,"floodGlows",[]);N(this,"noiseTex",LS());N(this,"skyTextures",{});N(this,"appliedPitch",null);N(this,"appliedConditions",null);N(this,"crowdMesh",null);N(this,"crowdMat");N(this,"seatSlots",[]);N(this,"crowdSurgeUntil",0);N(this,"crowdSurgeStart",0);N(this,"waveStart",-1e9);N(this,"nextWaveAt",25e3);N(this,"scoreCanvas",document.createElement("canvas"));N(this,"scoreTex");N(this,"lastScoreText","");N(this,"strikerStumps",[]);N(this,"strikerBails",[]);N(this,"stumpTilt",[0,0,0]);N(this,"stumpTiltTarget",[0,0,0]);N(this,"stumpLean",[0,0,0]);N(this,"dustGroup",new vn);N(this,"dustSprites",[]);N(this,"dustMat");N(this,"dustTime",-1);N(this,"pitchMark");this.scene=e,this.crowdMat=new vi({uniforms:$p.merge([xe.fog,{uMap:{value:US()},uTime:{value:0},uSurge:{value:0},uWaveAngle:{value:0},uWaveOn:{value:0},uLight:{value:1},uDesat:{value:.35}}]),vertexShader:kS,fragmentShader:OS,fog:!0}),this.scoreCanvas.width=512,this.scoreCanvas.height=256,this.scoreTex=li(this.scoreCanvas);const t=(()=>{const i=document.createElement("canvas");i.width=64,i.height=64;const r=i.getContext("2d"),o=r.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"rgba(255,255,255,0.9)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,64,64),li(i)})();this.dustMat=new oa({map:t,color:14271642,transparent:!0,depthWrite:!1});const n=new Ht({color:5914918,transparent:!0,opacity:.45,depthWrite:!1});this.pitchMark=new $e(new Ko(.05,14),n),this.pitchMark.rotation.x=-Math.PI/2,this.pitchMark.scale.set(1,1.6,1),this.pitchMark.visible=!1,this.scene.add(this.pitchMark),this.buildSky(),this.buildLights(),this.buildGround(),this.buildStumps(),this.buildStands(),this.buildBoundary(),this.buildFloodlights(),this.buildScreens(),this.buildDustPuff(),this.updateScoreboard("1.0",0,null)}buildSky(){this.skyMat=new vi({uniforms:{uTop:{value:new Oe(4163281)},uHorizon:{value:new Oe(13625077)},uSunDir:{value:new R(.4,.6,.5).normalize()},uSunColor:{value:new Oe(16773584)},uSunAmt:{value:1}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_Position = p.xyww;
        }`,fragmentShader:`
        uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uSunAmt;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uTop, pow(h, 0.55));
          float s = max(dot(normalize(vDir), uSunDir), 0.0);
          col += uSunColor * (pow(s, 600.0) * 4.0 + pow(s, 12.0) * 0.25) * uSunAmt;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,side:dn,depthWrite:!1});const e=new $e(new Zt(500,32,16),this.skyMat);e.position.set(0,0,Vt),e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e),this.cloudMat=new Ht({transparent:!0,depthWrite:!1,fog:!1,side:dn});const t=new $e(new sn(420,420,230,48,1,!0),this.cloudMat);t.position.set(0,120,Vt),t.renderOrder=-9,t.frustumCulled=!1,this.scene.add(t)}buildLights(){this.hemiLight=new VM(14478591,4877114,1.1),this.scene.add(this.hemiLight),this.sunLight=new su(16773852,2.6),this.sunLight.position.set(26,42,Vt+24),this.sunLight.target.position.set(0,0,6),this.scene.add(this.sunLight.target),this.sunLight.shadow.mapSize.set(2048,2048);const e=this.sunLight.shadow.camera;e.near=10,e.far=120,e.left=-21,e.right=21,e.top=26,e.bottom=-26,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.025,this.sunLight.shadow.radius=3,this.scene.add(this.sunLight),this.fillLight=new su(15266047,0),this.fillLight.position.set(-30,40,Vt-30),this.fillLight.target.position.set(0,0,6),this.scene.add(this.fillLight.target),this.fillLight.shadow.mapSize.set(1024,1024);const t=this.fillLight.shadow.camera;t.near=10,t.far=120,t.left=-18,t.right=18,t.top=22,t.bottom=-22,this.fillLight.shadow.bias=-5e-4,this.fillLight.shadow.normalBias=.03,this.scene.add(this.fillLight)}setShadowMapSize(e){this.sunLight.shadow.mapSize.x!==e&&(this.sunLight.shadow.mapSize.set(e,e),this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null)}buildGround(){this.outfieldMat=new ut({color:4033082,roughness:.92,metalness:0});const e=this.noiseTex;this.outfieldMat.onBeforeCompile=f=>{f.uniforms.uNoise={value:e},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGPos;
uniform sampler2D uNoise;`).replace("#include <map_fragment>",`
          vec2 gp = vGPos.xz;
          float stripe = smoothstep(0.42, 0.5, fract(gp.x / 8.0)) - smoothstep(0.92, 1.0, fract(gp.x / 8.0));
          float cross = smoothstep(0.45, 0.5, fract((gp.y - ${Vt.toFixed(2)}) / 16.0)) * 0.25;
          vec3 n1 = texture2D(uNoise, gp * 0.31).rgb;
          vec3 n2 = texture2D(uNoise, gp * 0.021).rgb;
          float shade = mix(0.86, 1.08, clamp(stripe + cross * 0.2, 0.0, 1.0));
          shade *= 0.86 + 0.28 * n1.r;
          shade *= 0.9 + 0.2 * n2.g;
          diffuseColor.rgb *= shade;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 1.0, 0.82), (n2.b - 0.45) * 0.35);
          // the square: slightly drier, closer-mown grass around the pitch
          float sq = (1.0 - smoothstep(9.0, 12.0, abs(gp.x))) * (1.0 - smoothstep(12.0, 15.0, abs(gp.y - ${Vt.toFixed(2)})));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.04, 0.86), sq * 0.45);
          `)};const t=new $e(new Ko(80,72),this.outfieldMat);t.rotation.x=-Math.PI/2,t.scale.set(1,hl,1),t.position.set(0,0,Vt),t.receiveShadow=!0,this.scene.add(t);const n=new ut({roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.pitchMesh=new $e(new Xn(ts,lu-Nl),n),this.pitchMesh.rotation.x=-Math.PI/2,this.pitchMesh.position.set(0,.008,(Nl+lu)/2),this.pitchMesh.receiveShadow=!0,this.scene.add(this.pitchMesh);const i=[],r=3.66/2-ts/2;for(const f of[0,Gt]){const p=f===0?1:-1;for(const v of[-1,1]){const g=new Xn(r,.05);g.rotateX(-Math.PI/2),g.translate(v*(ts/2+r/2),.012,f+p*mr),i.push(g)}}const o=new $e(qn(i),new Ht({color:16119280,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));this.scene.add(o);const a=new Ko(.18,10);a.rotateX(-Math.PI/2);const l=72,c=new Al(a,new Ht({color:15921902}),l),h=new Xe;let u=0;const d=27.4;for(let f=0;f<l;f++){const p=f/l*Math.PI*2,v=Math.cos(p)*d;let g=Math.sin(p)*d;g+=g>0?Gt:0,h.makeTranslation(v,.012,g),c.setMatrixAt(u++,h)}c.instanceMatrix.needsUpdate=!0,this.scene.add(c)}buildStumps(){const e=new sn(Xs,Xs,Mn,12),t=new ut({color:15852221,roughness:.45}),n=new en(.0105,rt-.03,2,8);n.rotateZ(Math.PI/2);const i=new ut({color:14201447,roughness:.45});for(const r of[0,Gt]){for(const o of[-rt+Xs,0,rt-Xs]){const a=new vn;a.position.set(o,0,r);const l=new $e(e,t);l.position.y=Mn/2,l.castShadow=!0,a.add(l),this.scene.add(a),r===0&&this.strikerStumps.push(a)}for(const o of[-rt/2,rt/2]){const a=new $e(n,i);a.position.set(o,Mn+.012,r),a.castShadow=!0,this.scene.add(a),r===0&&this.strikerBails.push({mesh:a,home:a.position.clone(),vel:new R,spin:new R,flying:!1})}}}oval(e,t,n,i=0){return n.set(Math.sin(e)*t,i,Vt+Math.cos(e)*t*hl)}buildStands(){const e=NS(),t=96,n=[{r0:77,r1:97,y0:1.2,y1:14,rows:24},{r0:99,r1:116,y0:17,y1:31,rows:20}],i=new xs({map:e}),r=new xs({color:2765117}),o=new xs({color:14015459,side:Tn}),a=new R;for(const p of n){const v=[],g=[],m=[];for(let S=0;S<=t;S++){const T=S/t*Math.PI*2;this.oval(T,p.r0,a,p.y0),v.push(a.x,a.y,a.z),g.push(S/t*220,0),this.oval(T,p.r1,a,p.y1),v.push(a.x,a.y,a.z),g.push(S/t*220,p.rows/4)}for(let S=0;S<t;S++){const T=S*2;m.push(T,T+1,T+2,T+1,T+3,T+2)}const _=new Tt;_.setAttribute("position",new tt(v,3)),_.setAttribute("uv",new tt(g,2)),_.setIndex(m),_.computeVertexNormals();const x=new $e(_,i);this.scene.add(x);const y=new $e(this.ovalBand(p.r0-.05,p.y0-(p===n[0]?1.2:2.6),p.y0,t),r);this.scene.add(y);const E=da(p.r0|0);for(let S=0;S<p.rows;S++){const T=(S+.5)/p.rows,C=p.r0+(p.r1-p.r0)*T,M=p.y0+(p.y1-p.y0)*T+.15,b=2*Math.PI*C*1.06,I=Math.floor(b/.62);for(let O=0;O<I;O++){const P=O/I*Math.PI*2+S%2*.004;Math.min(Math.abs(Math.atan2(Math.sin(P),Math.cos(P))),Math.abs(Math.atan2(Math.sin(P-Math.PI),Math.cos(P-Math.PI))))<.09||E()<.08||(this.oval(P,C,a,M),this.seatSlots.push({x:a.x,y:a.y,z:a.z,ang:P}))}}}const l=tp();l.wrapS=Un,l.repeat.set(6,1);const c=new $e(this.ovalBand(98.2,14.4,16.6,t,!0),new Ht({map:l,side:Tn,color:12895428}));this.scene.add(c),this.scene.add(new $e(this.ovalBand(117,30,36,t),r));const h=[],u=[];for(let p=0;p<=t;p++){const v=p/t*Math.PI*2;this.oval(v,121,a,37.5),h.push(a.x,a.y,a.z),this.oval(v,92,a,41),h.push(a.x,a.y,a.z)}for(let p=0;p<t;p++){const v=p*2;u.push(v,v+1,v+2,v+1,v+3,v+2)}const d=new Tt;d.setAttribute("position",new tt(h,3)),d.setIndex(u),d.computeVertexNormals(),this.scene.add(new $e(d,o));const f=[];for(let p=0;p<32;p++){const v=p/32*Math.PI*2+.05;this.oval(v,118.5,a,0);const g=new sn(.45,.6,40,6);g.translate(a.x,20,a.z),f.push(g)}this.scene.add(new $e(qn(f),r))}ovalBand(e,t,n,i,r=!1){const o=[],a=[],l=[],c=new R;for(let u=0;u<=i;u++){const d=u/i*Math.PI*2;this.oval(d,e,c,t),o.push(c.x,c.y,c.z),this.oval(d,e,c,n),o.push(c.x,c.y,c.z),r?a.push(1-u/i,0,1-u/i,1):a.push(0,0,0,1)}for(let u=0;u<i;u++){const d=u*2;l.push(d,d+1,d+2,d+1,d+3,d+2)}const h=new Tt;return h.setAttribute("position",new tt(o,3)),h.setAttribute("uv",new tt(a,2)),h.setIndex(l),h.computeVertexNormals(),h}buildBoundary(){const e=new $e(new ba(63,.09,6,160),new ut({color:16316658,roughness:.7}));e.rotation.x=Math.PI/2,e.scale.set(1,hl,1),e.position.set(0,.09,Vt),this.scene.add(e);const t=tp();t.wrapS=Un,t.repeat.set(9,1);const n=new $e(this.ovalBand(66.5,0,.95,160,!0),new Ht({map:t,side:Tn,color:12895428}));this.scene.add(n);const i=new $e(this.ovalBand(66.9,0,1.05,80),new xs({color:1777447}));this.scene.add(i);for(const r of[-1,1]){const o=new vn,a=new $e(new $n(18,7.5,.35),this.sightscreenMat);a.position.y=4.4,o.add(a);const l=new xs({color:3817288});for(const c of[-7,0,7]){const h=new $e(new $n(.25,.8,.25),l);h.position.set(c,.4,0),o.add(h)}o.position.set(0,0,Vt+r*73*hl),this.scene.add(o)}}buildFloodlights(){const e=new xs({color:8095124}),t=(()=>{const a=document.createElement("canvas");a.width=128,a.height=128;const l=a.getContext("2d"),c=l.createRadialGradient(64,64,0,64,64,64);return c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.2,"rgba(255,250,235,0.55)"),c.addColorStop(1,"rgba(255,240,210,0)"),l.fillStyle=c,l.fillRect(0,0,128,128),li(a)})(),n=(()=>{const a=document.createElement("canvas");a.width=128,a.height=64;const l=a.getContext("2d");l.fillStyle="#3b4250",l.fillRect(0,0,128,64);for(let c=0;c<4;c++)for(let h=0;h<8;h++)l.fillStyle="#f8fafc",l.beginPath(),l.arc(8+h*16,8+c*16,6,0,Math.PI*2),l.fill();return li(a)})();this.floodHeadMat.map=n,this.floodHeadMat.emissiveMap=n;const i=[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75],r=new R,o=[];for(const a of i){this.oval(a,128,r);const l=new sn(.7,1.5,62,8);l.translate(r.x,31,r.z),o.push(l);const c=new $e(new $n(12,6,.8),this.floodHeadMat);c.position.set(r.x,63,r.z),c.lookAt(0,0,Vt),c.rotateX(-.12),this.scene.add(c);const h=new aa(new oa({map:t,color:16774885,transparent:!0,depthWrite:!1,blending:fh,fog:!1}));h.position.set(r.x*.985,63,Vt+(r.z-Vt)*.985),h.scale.set(34,34,1),h.visible=!1,this.scene.add(h),this.floodGlows.push(h)}this.scene.add(new $e(qn(o),e))}buildScreens(){const e=new $e(new $n(30,15.5,1.2),new xs({color:1382431})),t=new $e(new Xn(28,14),new Ht({map:this.scoreTex,fog:!1}));t.position.z=.62;const n=new vn;n.add(e,t),n.position.set(-34,33,Vt-112),n.lookAt(0,8,Vt),this.scoreGroup=n,this.scene.add(n)}setPortrait(e){this.scoreGroup&&(this.scoreGroup.position.set(e?0:-34,33,Vt-112),this.scoreGroup.lookAt(0,8,Vt))}updateScoreboard(e,t,n,i=null){const r=n===null?"--":`${n.toFixed(1)}s`,o=i===null?"--":`${i.toFixed(1)} km/h`,a=`${e}|${t}|${r}|${o}`;if(a===this.lastScoreText)return;this.lastScoreText=a;const l=this.scoreCanvas.getContext("2d"),c=512,h=256,u=l.createLinearGradient(0,0,0,h);u.addColorStop(0,"#0b1730"),u.addColorStop(1,"#050a16"),l.fillStyle=u,l.fillRect(0,0,c,h),l.fillStyle="#fbbf24",l.font="bold 34px Arial, sans-serif",l.textAlign="center",l.fillText("HOWZAT! THE UMPIRE'S CALL",c/2,46),l.fillStyle="rgba(255,255,255,0.12)",l.fillRect(24,62,c-48,2),l.textAlign="left",l.font="bold 30px Arial, sans-serif",l.fillStyle="#cbd5e1",l.font="bold 26px Arial, sans-serif",l.fillText("OVER",40,102),l.fillText("LAST BALL",40,144),l.fillText("UMPIRE PTS",40,186),l.fillText("DECISION",40,228),l.textAlign="right",l.font="bold 34px Arial, sans-serif",l.fillStyle="#ffffff",l.fillText(e,c-40,104),l.fillStyle="#fde68a",l.fillText(o,c-40,146),l.fillStyle="#4ade80",l.fillText(String(t),c-40,188),l.fillStyle=n!==null&&n<=2?"#f87171":"#38bdf8",l.fillText(r,c-40,230),this.scoreTex.needsUpdate=!0}buildCrowd(e){this.crowdMesh&&(this.scene.remove(this.crowdMesh),this.crowdMesh.geometry.dispose(),this.crowdMesh.dispose());const t=this.seatSlots,n=Math.min(e,t.length),i=new Xn(.62,1.24);i.translate(0,.5,0);const r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=new Al(i,this.crowdMat,n),c=new wt,h=da(1234),u=t.length/n,d=new Oe;for(let f=0;f<n;f++){const p=t[Math.floor(f*u+h()*(u-.001))];c.position.set(p.x,p.y,p.z),c.lookAt(0,p.y,Vt);const v=.92+h()*.16;c.scale.set(v,v,v),c.updateMatrix(),l.setMatrixAt(f,c.matrix),r[f]=Math.floor(h()*8),o[f]=h(),a[f]=p.ang;const g=.85+h()*.25;l.setColorAt(f,d.setRGB(g,g,g))}i.setAttribute("aVariant",new Tr(r,1)),i.setAttribute("aPhase",new Tr(o,1)),i.setAttribute("aAngle",new Tr(a,1)),l.instanceMatrix.needsUpdate=!0,l.frustumCulled=!1,this.crowdMesh=l,this.scene.add(l)}triggerCrowdSurge(e){this.crowdSurgeStart=e,this.crowdSurgeUntil=e+2200}updateCrowd(e){const t=this.crowdMat.uniforms;t.uTime.value=e/1e3;let n=0;if(e<this.crowdSurgeUntil){const r=(e-this.crowdSurgeStart)/(this.crowdSurgeUntil-this.crowdSurgeStart);n=Math.min(1,r*6)*(1-Math.max(0,(r-.6)/.4))}t.uSurge.value=n,e>this.nextWaveAt&&(this.waveStart=e,this.nextWaveAt=e+25e3+e*7.3%2e4);const i=(e-this.waveStart)/9e3;i>=0&&i<=1?(t.uWaveOn.value=Math.min(1,i*8,(1-i)*8),t.uWaveAngle.value=i*Math.PI*2):t.uWaveOn.value=0}buildDustPuff(){for(let e=0;e<14;e++){const t=new aa(this.dustMat);t.scale.setScalar(.1),this.dustSprites.push(t),this.dustGroup.add(t)}this.dustGroup.visible=!1,this.scene.add(this.dustGroup)}triggerDustPuff(e){this.dustGroup.position.set(e.x,.02,e.z),this.dustGroup.visible=!0,this.dustTime=0}dislodgeStumps(e,t,n){const i=[-rt+Xs,0,rt-Xs];let r=0;for(let a=1;a<3;a++)Math.abs(i[a]-e)<Math.abs(i[r]-e)&&(r=a);const o=t<Mn*.5?1:.75;for(let a=0;a<3;a++){const l=Math.abs(a-r);this.stumpTiltTarget[a]=n?l===0?.07:0:l===0?.62*o:l===1?.16:.04,this.stumpLean[a]=n?0:(i[a]-e)*1.2}this.strikerBails.forEach((a,l)=>{const c=Math.abs(a.home.x-e)<=Math.abs(this.strikerBails[1-l].home.x-e);n&&!c||(a.flying=!0,a.vel.set((a.home.x-e)*6+(l?.5:-.5),n?1.5:2.3+Math.random()*.5,-(n?1.2:2.6)),a.spin.set(8+Math.random()*6,Math.random()*4,10+Math.random()*8))})}updateStumps(e){for(let t=0;t<3;t++){const n=1-Math.exp(-e*14);this.stumpTilt[t]+=(this.stumpTiltTarget[t]-this.stumpTilt[t])*n,this.strikerStumps[t]?.rotation.set(-this.stumpTilt[t],0,this.stumpLean[t]*this.stumpTilt[t])}for(const t of this.strikerBails)t.flying&&(t.vel.y-=9.81*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.y+=t.spin.y*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.position.y<=.012&&(t.mesh.position.y=.012,t.vel.multiplyScalar(.35),t.vel.y=Math.abs(t.vel.y)*.25,t.spin.multiplyScalar(.4),t.vel.lengthSq()<.02&&(t.flying=!1,t.mesh.rotation.set(0,t.mesh.rotation.y,Math.PI/2*0))))}resetStumps(){for(let e=0;e<3;e++)this.stumpTilt[e]=this.stumpTiltTarget[e]=0,this.stumpLean[e]=0,this.strikerStumps[e]?.rotation.set(0,0,0);for(const e of this.strikerBails)e.flying=!1,e.mesh.position.copy(e.home),e.mesh.rotation.set(0,0,0)}showPitchMark(e){this.pitchMark.position.set(e.x,.007,e.z),this.pitchMark.visible=!0}hidePitchMark(){this.pitchMark.visible=!1}updateDust(e){if(this.dustTime<0)return;this.dustTime+=e;const t=.9;if(this.dustTime>t){this.dustGroup.visible=!1,this.dustTime=-1;return}const n=this.dustTime/t;this.dustMat.opacity=.55*(1-n)*Math.min(1,n*8);for(let i=0;i<this.dustSprites.length;i++){const r=i/this.dustSprites.length*Math.PI*2+i*.37,o=(.15+i%3*.08)*Math.sqrt(n)*1.4,a=this.dustSprites[i];a.position.set(Math.cos(r)*o,.05+n*(.18+i%4*.05),Math.sin(r)*o*1.3-n*.25),a.scale.setScalar(.12+n*.38)}}applyEnvironment(e,t,n,i,r=!1){if(this.appliedPitch!==t){const l=this.pitchMesh.material;l.map?.dispose();const c=PS(t);l.map=c,l.roughness=t==="bouncy"?.55:t==="green"?.85:.92,l.needsUpdate=!0,this.appliedPitch=t}if(this.sightscreenMat.color.setHex(n==="test"?16053488:1119256),this.appliedConditions!==e){let l=this.skyTextures[e];l||(l=IS(e),this.skyTextures[e]=l),this.cloudMat.map=l,this.cloudMat.needsUpdate=!0,this.appliedConditions=e}const o=this.skyMat.uniforms,a=this.crowdMat.uniforms;e==="day"?(o.uTop.value.setHex(5932984),o.uHorizon.value.setHex(14016744),o.uSunAmt.value=1,this.cloudMat.opacity=1,this.cloudMat.color.setHex(16777215),this.scene.fog=new $o(14016744,140,420),this.hemiLight.color.setHex(14871282),this.hemiLight.groundColor.setHex(5925714),this.hemiLight.intensity=1.05,this.sunLight.color.setHex(16774374),this.sunLight.intensity=2.5,this.sunLight.position.set(26,42,Vt+24),this.sunLight.castShadow=i,this.sunLight.shadow.radius=2.5,this.fillLight.intensity=0,this.fillLight.castShadow=!1,this.floodHeadMat.emissive.setHex(0),this.floodGlows.forEach(l=>l.visible=!1),this.outfieldMat.roughness=.92,this.outfieldMat.color.setHex(5603404),a.uLight.value=.95,a.uDesat.value=.45):e==="night"?(o.uTop.value.setHex(132107),o.uHorizon.value.setHex(1779008),o.uSunAmt.value=0,this.cloudMat.opacity=1,this.cloudMat.color.setHex(16777215),this.scene.fog=new $o(1317936,150,430),this.hemiLight.color.setHex(14412542),this.hemiLight.groundColor.setHex(4679746),this.hemiLight.intensity=1.25,this.sunLight.color.setHex(15857151),this.sunLight.intensity=1.35,this.sunLight.position.set(34,50,Vt+34),this.sunLight.castShadow=i,this.sunLight.shadow.radius=5,this.fillLight.color.setHex(15857151),this.fillLight.intensity=1.05,this.fillLight.position.set(-34,50,Vt-34),this.fillLight.castShadow=i&&r,this.fillLight.shadow.radius=5,this.floodHeadMat.emissive.setHex(16777215),this.floodHeadMat.emissiveIntensity=2.2,this.floodGlows.forEach(l=>l.visible=!0),this.outfieldMat.roughness=.58,this.outfieldMat.color.setHex(4161596),a.uLight.value=.72,a.uDesat.value=.3):(o.uTop.value.setHex(8226708),o.uHorizon.value.setHex(12107977),o.uSunAmt.value=0,this.cloudMat.opacity=1,this.cloudMat.color.setHex(15067115),this.scene.fog=new $o(11844806,110,380),this.hemiLight.color.setHex(15133682),this.hemiLight.groundColor.setHex(5599306),this.hemiLight.intensity=1.7,this.sunLight.color.setHex(15659767),this.sunLight.intensity=.9,this.sunLight.position.set(10,50,Vt+8),this.sunLight.castShadow=i,this.sunLight.shadow.radius=8,this.fillLight.intensity=0,this.fillLight.castShadow=!1,this.floodHeadMat.emissive.setHex(2236962),this.floodGlows.forEach(l=>l.visible=!1),this.outfieldMat.roughness=.95,this.outfieldMat.color.setHex(5076551),a.uLight.value=.82,a.uDesat.value=.45)}}class Ul{constructor(e,t,n,i){N(this,"canvas");N(this,"renderer");N(this,"scene");N(this,"camera");N(this,"qualityManager");N(this,"callbacks");N(this,"audio");N(this,"stadium");N(this,"players");N(this,"cameraCtrl");N(this,"replayVis");N(this,"ballMesh");N(this,"rafId",0);N(this,"isPaused",!1);N(this,"isContextLost",!1);N(this,"lastTimeMs",0);N(this,"phase","idle");N(this,"phaseElapsed",0);N(this,"runupDuration",1.6);N(this,"currentSim",null);N(this,"currentParams",null);N(this,"bounceTriggered",!1);N(this,"impactTriggered",!1);N(this,"appealTriggered",!1);N(this,"deadTriggered",!1);N(this,"lastFootstepAt",0);N(this,"replayDuration",2.6);N(this,"replaySpeed",.4);N(this,"onReplayComplete");N(this,"currentConditions","day");N(this,"currentPitch","flat");N(this,"currentFormat","test");N(this,"tmpVec",new R);N(this,"ballTexRed",Ul.makeBallTexture("#9e1424","#f3e6c8"));N(this,"ballTexWhite",Ul.makeBallTexture("#f4f4ef","#1f2937"));N(this,"overView",!1);N(this,"holdReplayView",!1);N(this,"allowResultOrbit",!1);N(this,"draggingOrbit",!1);N(this,"orbitStarted",!1);N(this,"orbitPointerId",null);N(this,"orbitLastX",0);N(this,"orbitLastY",0);N(this,"orbitDownX",0);N(this,"orbitDownY",0);N(this,"orbitAzimuth",0);N(this,"orbitElevation",.12);N(this,"orbitDist",1);N(this,"orbitTarget",new R(0,1.3,.3));N(this,"handleOrbitPointerDown",e=>{this.phase!=="result"||!this.holdReplayView||!this.allowResultOrbit||this.overView||e.target?.closest("button, input, select, a, .hud-pill, .hud-top-actions, .bottom-actions, .result-card")||(this.draggingOrbit=!0,this.orbitPointerId=e.pointerId,this.orbitDownX=e.clientX,this.orbitDownY=e.clientY,this.orbitLastX=e.clientX,this.orbitLastY=e.clientY)});N(this,"handleOrbitPointerMove",e=>{if(!this.draggingOrbit||e.pointerId!==this.orbitPointerId)return;if(this.phase!=="result"||!this.holdReplayView||!this.allowResultOrbit){this.draggingOrbit=!1,this.orbitPointerId=null;return}const t=e.clientX-this.orbitLastX,n=e.clientY-this.orbitLastY;this.orbitLastX=e.clientX,this.orbitLastY=e.clientY,this.orbitAzimuth-=t*.008,this.orbitElevation=Math.max(.04,Math.min(.72,this.orbitElevation+n*.005)),!this.orbitStarted&&Math.hypot(e.clientX-this.orbitDownX,e.clientY-this.orbitDownY)>4&&(this.orbitStarted=!0,this.callbacks.onResultOrbitStart?.())});N(this,"handleOrbitPointerUp",e=>{e.pointerId===this.orbitPointerId&&(this.draggingOrbit=!1,this.orbitPointerId=null)});N(this,"stumpsHit",!1);N(this,"replayVerdict",null);N(this,"bowlerFade",1);N(this,"tmpA",new R);N(this,"tmpB",new R);N(this,"loop",e=>{if(this.rafId=requestAnimationFrame(this.loop),this.isPaused||this.isContextLost||this.debugHold)return;const t=Math.min(.05,Math.max(1e-4,(e-this.lastTimeMs)/1e3));this.lastTimeMs=e,this.qualityManager.recordFrame(e),this.callbacks.onFpsUpdate(this.qualityManager.getFps(),this.qualityManager.getConfig().tier),this.update(t,e),this.renderer.render(this.scene,this.camera)});N(this,"handleResize",()=>{const e=window.innerWidth,t=window.innerHeight;if(e===0||t===0)return;const n=e/t;this.cameraCtrl?.setPortrait(n<1),this.stadium?.setPortrait(n<1),this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)});N(this,"handleVisibility",()=>{this.isPaused=document.hidden,this.isPaused||(this.lastTimeMs=performance.now())});N(this,"handleContextLost",e=>{e.preventDefault(),this.isContextLost=!0,this.callbacks.onContextLost(!0)});N(this,"handleContextRestored",()=>{this.isContextLost=!1,this.lastTimeMs=performance.now(),this.callbacks.onContextLost(!1)});N(this,"debugHold",!1);N(this,"debugCam",null);this.canvas=e,this.qualityManager=t,this.callbacks=n,this.audio=i,this.scene=new Wb,this.camera=new mn(46,1,.08,1100),this.camera.position.set(0,pl,Ho),this.initRenderer(),this.stadium=new FS(this.scene),this.players=new ES(this.scene),this.cameraCtrl=new i1(this.camera,this.players),this.replayVis=new CS(this.scene),this.buildBall(),this.applyQuality(this.qualityManager.getConfig()),this.applyMatchEnvironment("day","flat","test"),this.handleResize(),window.addEventListener("resize",this.handleResize),window.addEventListener("orientationchange",this.handleResize),window.addEventListener("pointerdown",this.handleOrbitPointerDown),window.addEventListener("pointermove",this.handleOrbitPointerMove),window.addEventListener("pointerup",this.handleOrbitPointerUp),window.addEventListener("pointercancel",this.handleOrbitPointerUp),document.addEventListener("visibilitychange",this.handleVisibility),this.canvas.addEventListener("webglcontextlost",this.handleContextLost,!1),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored,!1),this.lastTimeMs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}initRenderer(){const e=this.qualityManager.getConfig();try{this.renderer=new lf({canvas:this.canvas,antialias:e.antialias,powerPreference:"high-performance"})}catch{this.renderer=new lf({canvas:this.canvas,antialias:!1})}this.renderer.outputColorSpace=Ot,this.renderer.toneMapping=wp,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=e.shadowsEnabled,this.renderer.shadowMap.type=dh}applyQuality(e){const t=Math.min(window.devicePixelRatio||1,e.dprCap),n=this.renderer.shadowMap.enabled!==e.shadowsEnabled;this.renderer.setPixelRatio(t),this.renderer.shadowMap.enabled=e.shadowsEnabled,this.renderer.shadowMap.type=e.tier==="high"?dh:Su,this.stadium?.setShadowMapSize(e.shadowMapSize),this.stadium?.buildCrowd(Math.round(18e3*e.crowdMultiplier)),this.stadium?.applyEnvironment(this.currentConditions,this.currentPitch,this.currentFormat,e.shadowsEnabled,e.tier==="high"),this.players?.setShadowQuality(e.shadowsEnabled),n&&this.scene.traverse(i=>{const r=i.material;Array.isArray(r)?r.forEach(o=>o.needsUpdate=!0):r&&(r.needsUpdate=!0)}),this.handleResize()}applyMatchEnvironment(e,t,n){this.currentConditions=e,this.currentPitch=t,this.currentFormat=n;const i=this.qualityManager.getConfig();if(this.stadium.applyEnvironment(e,t,n,i.shadowsEnabled,i.tier==="high"),this.players.applyFormat(n),this.ballMesh){const r=this.ballMesh.material;r.map=n==="test"?this.ballTexRed:this.ballTexWhite,r.needsUpdate=!0}}setCameraView(e){this.holdReplayView=!1,this.resetOrbitDrag(),this.cameraCtrl.setView(e),this.players.setKeeperVisible(e!=="keeper")}setResultOrbitEnabled(e){this.allowResultOrbit=e,e||this.resetOrbitDrag()}updateScoreboard(e,t,n,i=null){this.stadium.updateScoreboard(e,t,n,i)}getCameraView(){return this.cameraCtrl.getView()}static makeBallTexture(e,t){const n=document.createElement("canvas");n.width=128,n.height=64;const i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,128,64),i.fillStyle="rgba(0,0,0,0.18)",i.fillRect(0,29,128,6),i.fillStyle=t;for(let o=0;o<128;o+=4)i.fillRect(o,28,2,2),i.fillRect(o+1,34,2,2);i.strokeStyle="rgba(0,0,0,0.15)",i.beginPath(),i.moveTo(32,0),i.lineTo(32,64),i.moveTo(96,0),i.lineTo(96,64),i.stroke();const r=new so(n);return r.colorSpace=Ot,r}buildBall(){const e=new Zt(ct,20,14),t=new ut({map:this.ballTexRed,roughness:.32,metalness:.05});this.ballMesh=new $e(e,t),this.ballMesh.castShadow=!0,this.ballMesh.visible=!1,this.scene.add(this.ballMesh)}startDelivery(e,t){this.replayVis.hide(),this.currentParams=e,this.currentSim=t,this.phase="runup",this.phaseElapsed=0,this.runupDuration=e.bowler.isSpinner?1.6:2.6,this.bounceTriggered=!1,this.impactTriggered=!1,this.appealTriggered=!1,this.deadTriggered=!1,this.lastFootstepAt=0,this.ballMesh.visible=!0,this.stadium.hidePitchMark(),this.stadium.resetStumps(),this.holdReplayView=!1,this.overView=!1,this.resetOrbitDrag(),this.applyMatchEnvironment(e.conditions,e.pitch,e.format),this.players.resetForDelivery(e,t,this.runupDuration),this.players.setKeeperVisible(this.cameraCtrl.getView()!=="keeper")}showOverSummary(e){this.overView=!0,this.replayVis.showOver(e,this.currentParams?.batsmanHand??"right"),this.ballMesh.visible=!1,this.players.setEveryoneVisible(!1),this.stadium.resetStumps();const t=this.camera.aspect<1;this.camera.fov=t?46:22,this.camera.updateProjectionMatrix(),this.camera.position.set(0,t?4:3.4,Ho+(t?3.5:4)),this.camera.lookAt(0,t?.6:1.05,7.5)}abortToIdle(){this.clearOverSummary(),this.phase="idle",this.onReplayComplete=void 0,this.replayVis.hide(),this.ballMesh.visible=!1,this.holdReplayView=!1,this.players.setBatsmanOpacity(1)}clearOverSummary(){this.overView&&(this.overView=!1,this.replayVis.hide(),this.players.setEveryoneVisible(!0),this.holdReplayView=!1)}setPhase(e){this.phase=e}setPaused(e){this.isPaused=e,e||(this.lastTimeMs=performance.now())}startReplay(e,t,n=.4){if(!this.currentSim||!this.currentParams){t();return}this.phase="replay",this.phaseElapsed=0,this.replaySpeed=n,this.onReplayComplete=t,this.ballMesh.visible=!0,this.players.setKeeperVisible(!0),this.players.clearAppeal();const i=e.missesBody?"wide":"lbw";this.cameraCtrl.setReplayMode(i),this.replayVis.show(this.currentSim,e,this.currentParams.batsmanHand),this.replayVerdict=e,this.stumpsHit=!1,this.stadium.resetStumps(),this.replayDuration=Math.max(2,this.replayVis.endTime/this.replaySpeed+1.1),this.players.setBatsmanOpacity(i==="lbw"?.35:1)}sampleTrajectory(e,t,n){if(e.length===0)return;if(t<=e[0].t){n.set(e[0].pos.x,e[0].pos.y,e[0].pos.z);return}const i=e[e.length-1];if(t>=i.t){n.set(i.pos.x,i.pos.y,i.pos.z);return}let r=0,o=e.length-1;for(;o-r>1;){const h=r+o>>1;e[h].t<=t?r=h:o=h}const a=e[r],l=e[o],c=(t-a.t)/Math.max(1e-6,l.t-a.t);n.set(a.pos.x+c*(l.pos.x-a.pos.x),a.pos.y+c*(l.pos.y-a.pos.y),a.pos.z+c*(l.pos.z-a.pos.z))}update(e,t){if(this.phaseElapsed+=e,this.stadium.updateCrowd(t),this.stadium.updateDust(e),this.stadium.updateStumps(e),this.phase==="replay"&&this.currentSim){const i=Math.min(this.replayVis.endTime,this.phaseElapsed*this.replaySpeed);if(i<=this.currentSim.impactTime?this.sampleTrajectory(this.currentSim.samples,i,this.tmpVec):this.sampleTrajectory(this.currentSim.predictedSamples,i,this.tmpVec),this.ballMesh.position.copy(this.tmpVec),this.replayVis.setProgress(i,this.tmpVec.z),!this.stumpsHit&&this.replayVerdict&&!this.replayVerdict.missesBody&&i>=this.replayVis.endTime-.001&&this.replayVerdict.wickets!=="missing"&&(this.stumpsHit=!0,this.stadium.dislodgeStumps(this.currentSim.stumpsPos.x,this.currentSim.stumpsPos.y,this.replayVerdict.wickets==="umpires_call"),this.audio.playStumpsHit()),this.players.update(i),this.cameraCtrl.update(t,!0,Math.min(1,this.phaseElapsed*this.replaySpeed/Math.max(.1,this.replayVis.endTime)),e),this.updateBowlerClearance(e),this.phaseElapsed>=this.replayDuration){this.phase="result",this.holdReplayView=!0,this.stadium.resetStumps(),this.initResultOrbit();const r=this.onReplayComplete;this.onReplayComplete=void 0,r?.()}return}if(this.phase==="runup"&&this.currentParams){const i=Math.min(1,this.phaseElapsed/this.runupDuration);this.players.update(this.phaseElapsed-this.runupDuration),this.players.getBallInHand(this.tmpVec),this.ballMesh.position.copy(this.tmpVec);const r=this.currentParams.bowler.isSpinner?.28:.24-i*.08;if(this.phaseElapsed-this.lastFootstepAt>=r&&(this.lastFootstepAt=this.phaseElapsed,this.audio.playFootstep(!0)),i>=1){this.phase="delivery",this.phaseElapsed=0,this.ballMesh.visible=!0;const o=this.currentParams.releaseVel;this.audio.playRelease(this.currentParams.bowler.isSpinner,Math.hypot(o.x,o.y,o.z)*3.6)}}else if((this.phase==="delivery"||this.phase==="appeal"||this.phase==="decision")&&this.currentSim&&this.currentParams){const i=this.phaseElapsed;if(this.sampleTrajectory(this.currentSim.samples,i,this.tmpVec),this.ballMesh.position.copy(this.tmpVec),this.ballMesh.rotation.x-=e*(this.currentParams.spinRpm/60)*2,this.players.update(i),!this.bounceTriggered&&this.currentSim.bounceTime!==null&&this.currentSim.bouncePos!==null&&i>=this.currentSim.bounceTime){this.bounceTriggered=!0;const r=this.currentParams.releaseVel;this.audio.playPitchBounce(this.currentParams.pitch,Math.hypot(r.x,r.y,r.z)*3.6),this.stadium.showPitchMark(this.currentSim.bouncePos),this.currentParams.pitch==="dusty"&&this.stadium.triggerDustPuff(this.currentSim.bouncePos)}!this.impactTriggered&&i>=this.currentSim.impactTime&&(this.impactTriggered=!0,this.currentParams.missesBody||this.audio.playPadImpact(this.currentParams.hasEdge,this.currentParams.difficulty==="easy")),!this.appealTriggered&&i>=this.currentSim.impactTime+.15&&(this.appealTriggered=!0,this.phase="appeal",this.players.triggerAppeal(i,this.currentParams.appealIntensity),this.stadium.triggerCrowdSurge(t),this.audio.playHowzat(),this.callbacks.onAppeal(this.currentParams.appealIntensity)),!this.deadTriggered&&i>=this.currentSim.ballDeadTime&&(this.deadTriggered=!0,this.phase="decision",this.callbacks.onBallDead())}if(!this.overView){if(this.phase==="result"&&this.holdReplayView){if(this.allowResultOrbit&&this.orbitStarted){const i=Math.cos(this.orbitElevation)*this.orbitDist;this.camera.position.set(this.orbitTarget.x+Math.sin(this.orbitAzimuth)*i,this.orbitTarget.y+Math.sin(this.orbitElevation)*this.orbitDist,this.orbitTarget.z+Math.cos(this.orbitAzimuth)*i),this.camera.lookAt(this.orbitTarget)}return}this.cameraCtrl.update(t,!1,0,e),this.updateBowlerClearance(e)}}initResultOrbit(){const e=this.replayVerdict?.missesBody??!1;this.orbitTarget.set(0,e?.65:1.3,e?.2:.3);const t=this.camera.position.x-this.orbitTarget.x,n=this.camera.position.y-this.orbitTarget.y,i=this.camera.position.z-this.orbitTarget.z,r=Math.max(.5,Math.hypot(t,i));this.orbitDist=Math.max(1,Math.hypot(r,n)),this.orbitAzimuth=Math.atan2(t,i),this.orbitElevation=Math.max(.04,Math.min(.72,Math.atan2(n,r))),this.orbitStarted=!1,this.draggingOrbit=!1,this.orbitPointerId=null}resetOrbitDrag(){this.draggingOrbit=!1,this.orbitStarted=!1,this.orbitPointerId=null}updateBowlerClearance(e){let t=1;if((this.phase==="replay"||this.cameraCtrl.getView()==="fpv")&&this.players.bowlerVisible&&this.currentParams){const r=this.camera.position,o=this.players.getStrikerCentre(this.tmpA).sub(r),a=this.players.getBowlerChest(this.tmpB).sub(r),l=o.length(),c=a.length();if(c<1.2)t=.25;else if(c<l-1){const h=o.angleTo(a);h<.2&&(t=.3+.7*Math.max(0,(h-.1)/.1))}}const i=1-Math.exp(-e*10);this.bowlerFade+=(t-this.bowlerFade)*i,this.players.setBowlerOpacity(this.bowlerFade>.98?1:this.bowlerFade)}debugPause(e){this.debugHold=e,this.lastTimeMs=performance.now()}debugStep(e){const t=Math.max(1,Math.round(e*60));let n=performance.now();for(let i=0;i<t;i++)n+=1e3/60,this.update(1/60,n);if(this.debugCam){const i=this.debugCam;this.camera.position.set(i[0],i[1],i[2]),this.camera.lookAt(i[3],i[4],i[5]),this.camera.fov=i[6]??40,this.camera.updateProjectionMatrix(),this.players.setKeeperVisible(!0)}this.renderer.render(this.scene,this.camera)}debugCamera(e){this.debugCam=e}debugInfo(){const e=this.renderer.info;return{calls:e.render.calls,triangles:e.render.triangles,textures:e.memory.textures,geometries:e.memory.geometries,phase:this.phase}}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),window.removeEventListener("orientationchange",this.handleResize),document.removeEventListener("visibilitychange",this.handleVisibility),this.canvas.removeEventListener("webglcontextlost",this.handleContextLost),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.renderer.dispose()}}const BS={low:{tier:"low",dprCap:1.15,shadowsEnabled:!1,shadowMapSize:512,antialias:!0,crowdMultiplier:.25,postProcessing:!1},medium:{tier:"medium",dprCap:1.65,shadowsEnabled:!0,shadowMapSize:1024,antialias:!0,crowdMultiplier:.7,postProcessing:!1},high:{tier:"high",dprCap:2,shadowsEnabled:!0,shadowMapSize:2048,antialias:!0,crowdMultiplier:1,postProcessing:!0}};class zS{constructor(e="auto",t){N(this,"setting","auto");N(this,"activeTier");N(this,"onTierChange");N(this,"frameCount",0);N(this,"lastSampleTime",0);N(this,"currentFps",60);N(this,"lowFpsSeconds",0);this.setting=e,this.onTierChange=t,this.activeTier=e==="auto"?this.detectInitialTier():e}detectInitialTier(){if(typeof navigator>"u")return"high";const e=navigator.userAgent,t=/Android/i.test(e),n=/iPhone|iPad|iPod/i.test(e),i=navigator.hardwareConcurrency||4,r=typeof window<"u"&&window.devicePixelRatio||1;return t||n?i>=8&&r>=2.5||n&&i>=6&&r>=3?"high":t||i>=4?"medium":"low":i>=4?"high":"medium"}setSetting(e){this.setting=e;const t=e==="auto"?this.detectInitialTier():e;t!==this.activeTier&&(this.activeTier=t,this.lowFpsSeconds=0,this.onTierChange?.(this.getConfig()))}getSetting(){return this.setting}getConfig(){return BS[this.activeTier]}getFps(){return this.currentFps}recordFrame(e){if(this.lastSampleTime===0){this.lastSampleTime=e;return}this.frameCount++;const t=e-this.lastSampleTime;t>=1e3&&(this.currentFps=Math.round(this.frameCount*1e3/t),this.frameCount=0,this.lastSampleTime=e,this.setting==="auto"&&(this.currentFps<35?(this.lowFpsSeconds++,this.lowFpsSeconds>=3&&(this.stepDown(),this.lowFpsSeconds=0)):this.lowFpsSeconds=0))}stepDown(){this.activeTier==="high"?(this.activeTier="medium",this.onTierChange?.(this.getConfig())):this.activeTier==="medium"&&(this.activeTier="low",this.onTierChange?.(this.getConfig()))}}const VS="modulepreload",HS=function(s){return"/"+s},np={},Wu=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=o(t.map(c=>{if(c=HS(c),c in np)return;np[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":VS,h||(d.as="script"),d.crossOrigin="",d.href=c,l&&d.setAttribute("nonce",l),document.head.appendChild(d),h)return new Promise((f,p)=>{d.addEventListener("load",f),d.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const GS=s=>{const e=new Map;e.set("web",{name:"web"});const t=s.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},n=(r,o)=>{t.platforms.set(r,o)},i=r=>{t.platforms.has(r)&&(t.currentPlatform=t.platforms.get(r))};return t.addPlatform=n,t.setPlatform=i,t},WS=s=>s.CapacitorPlatforms=GS(s),Dm=WS(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Dm.addPlatform;Dm.setPlatform;var Xr;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(Xr||(Xr={}));class ch extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}}const $S=s=>{var e,t;return s?.androidBridge?"android":!((t=(e=s?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},XS=s=>{var e,t,n,i,r;const o=s.CapacitorCustomPlatform||null,a=s.Capacitor||{},l=a.Plugins=a.Plugins||{},c=s.CapacitorPlatforms,h=()=>o!==null?o.name:$S(s),u=((e=c?.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||h,d=()=>u()!=="web",f=((t=c?.currentPlatform)===null||t===void 0?void 0:t.isNativePlatform)||d,p=T=>{const C=y.get(T);return!!(C?.platforms.has(u())||m(T))},v=((n=c?.currentPlatform)===null||n===void 0?void 0:n.isPluginAvailable)||p,g=T=>{var C;return(C=a.PluginHeaders)===null||C===void 0?void 0:C.find(M=>M.name===T)},m=((i=c?.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||g,_=T=>s.console.error(T),x=(T,C,M)=>Promise.reject(`${M} does not have an implementation of "${C}".`),y=new Map,E=(T,C={})=>{const M=y.get(T);if(M)return console.warn(`Capacitor plugin "${T}" already registered. Cannot register plugins twice.`),M.proxy;const b=u(),I=m(T);let O;const P=async()=>(!O&&b in C?O=typeof C[b]=="function"?O=await C[b]():O=C[b]:o!==null&&!O&&"web"in C&&(O=typeof C.web=="function"?O=await C.web():O=C.web),O),k=(j,oe)=>{var Me,Pe;if(I){const q=I?.methods.find(ee=>oe===ee.name);if(q)return q.rtype==="promise"?ee=>a.nativePromise(T,oe.toString(),ee):(ee,ve)=>a.nativeCallback(T,oe.toString(),ee,ve);if(j)return(Me=j[oe])===null||Me===void 0?void 0:Me.bind(j)}else{if(j)return(Pe=j[oe])===null||Pe===void 0?void 0:Pe.bind(j);throw new ch(`"${T}" plugin is not implemented on ${b}`,Xr.Unimplemented)}},W=j=>{let oe;const Me=(...Pe)=>{const q=P().then(ee=>{const ve=k(ee,j);if(ve){const ie=ve(...Pe);return oe=ie?.remove,ie}else throw new ch(`"${T}.${j}()" is not implemented on ${b}`,Xr.Unimplemented)});return j==="addListener"&&(q.remove=async()=>oe()),q};return Me.toString=()=>`${j.toString()}() { [capacitor code] }`,Object.defineProperty(Me,"name",{value:j,writable:!1,configurable:!1}),Me},V=W("addListener"),Z=W("removeListener"),G=(j,oe)=>{const Me=V({eventName:j},oe),Pe=async()=>{const ee=await Me;Z({eventName:j,callbackId:ee},oe)},q=new Promise(ee=>Me.then(()=>ee({remove:Pe})));return q.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Pe()},q},Q=new Proxy({},{get(j,oe){switch(oe){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return I?G:V;case"removeListener":return Z;default:return W(oe)}}});return l[T]=Q,y.set(T,{name:T,proxy:Q,platforms:new Set([...Object.keys(C),...I?[b]:[]])}),Q},S=((r=c?.currentPlatform)===null||r===void 0?void 0:r.registerPlugin)||E;return a.convertFileSrc||(a.convertFileSrc=T=>T),a.getPlatform=u,a.handleError=_,a.isNativePlatform=f,a.isPluginAvailable=v,a.pluginMethodNoop=x,a.registerPlugin=S,a.Exception=ch,a.DEBUG=!!a.DEBUG,a.isLoggingEnabled=!!a.isLoggingEnabled,a.platform=a.getPlatform(),a.isNative=a.isNativePlatform(),a},qS=s=>s.Capacitor=XS(s),di=qS(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),co=di.registerPlugin;di.Plugins;class Nm{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e);const o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){const i=this.listeners[e];if(!i){if(n){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}i.forEach(r=>r(t))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:n=>{this.notifyListeners(t,n)}}}unimplemented(e="not implemented"){return new di.Exception(e,Xr.Unimplemented)}unavailable(e="not available"){return new di.Exception(e,Xr.Unavailable)}async removeListener(e,t){const n=this.listeners[e];if(!n)return;const i=n.indexOf(t);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(n=>{this.notifyListeners(e,n)}))}}const ip=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),sp=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class KS extends Nm{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(n=>{if(n.length<=0)return;let[i,r]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=sp(i).trim(),r=sp(r).trim(),t[i]=r}),t}async setCookie(e){try{const t=ip(e.key),n=ip(e.value),i=`; expires=${(e.expires||"").replace("expires=","")}`,r=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${n||""}${i}; path=${r}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}co("CapacitorCookies",{web:()=>new KS});const YS=async s=>new Promise((e,t)=>{const n=new FileReader;n.onload=()=>{const i=n.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>t(i),n.readAsDataURL(s)}),jS=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,r,o)=>(i[r]=s[e[o]],i),{})},ZS=(s,e=!0)=>s?Object.entries(s).reduce((n,i)=>{const[r,o]=i;let a,l;return Array.isArray(o)?(l="",o.forEach(c=>{a=e?encodeURIComponent(c):c,l+=`${r}=${a}&`}),l.slice(0,-1)):(a=e?encodeURIComponent(o):o,l=`${r}=${a}`),`${n}&${l}`},"").substr(1):null,JS=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),i=jS(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[o,a]of Object.entries(s.data||{}))r.set(o,a);t.body=r.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const r=new FormData;if(s.data instanceof FormData)s.data.forEach((a,l)=>{r.append(l,a)});else for(const a of Object.keys(s.data))r.append(a,s.data[a]);t.body=r;const o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class QS extends Nm{async request(e){const t=JS(e,e.webFetchExtra),n=ZS(e.params,e.shouldEncodeUrlParams),i=n?`${e.url}?${n}`:e.url,r=await fetch(i,t),o=r.headers.get("content-type")||"";let{responseType:a="text"}=r.ok?e:{};o.includes("application/json")&&(a="json");let l,c;switch(a){case"arraybuffer":case"blob":c=await r.blob(),l=await YS(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const h={};return r.headers.forEach((u,d)=>{h[d]=u}),{data:l,headers:h,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}co("CapacitorHttp",{web:()=>new QS});const hh=co("App",{web:()=>Wu(()=>import("./web-CTtA-o96.js"),[]).then(s=>new s.AppWeb)});var rp;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(rp||(rp={}));var op;(function(s){s.None="NONE",s.Slide="SLIDE",s.Fade="FADE"})(op||(op={}));const ap=co("StatusBar"),lp=co("KeepAwake",{web:()=>Wu(()=>import("./web-TMlkJiqO.js"),[]).then(s=>new s.KeepAwakeWeb)});class kl{static isNative(){return di.isNativePlatform()}static async init(e){if(this.isNative()){try{await ap.hide()}catch{}await hh.addListener("backButton",()=>{e.onBackButton()}),await hh.addListener("appStateChange",({isActive:t})=>{t?(ap.hide().catch(()=>{}),e.onResume()):e.onPause()})}}static async setKeepAwake(e){if(this.isNative())try{e?await lp.keepAwake():await lp.allowSleep()}catch{}}static async exitApp(){this.isNative()&&await hh.exitApp()}}const $u=co("Preferences",{web:()=>Wu(()=>import("./web-CNRh7jdH.js"),[]).then(s=>new s.PreferencesWeb)}),ew={},Xu="howzat_jwt",Um=(ew?.VITE_API_BASE_URL||"").replace(/\/+$/,"");let Jo=null;function tw(){return Um}async function km(){if(!di.isNativePlatform())return null;if(Jo)return Jo;const{value:s}=await $u.get({key:Xu});return Jo=s,s}async function cp(s){!di.isNativePlatform()||!s||(Jo=s,await $u.set({key:Xu,value:s}))}async function nw(){Jo=null,di.isNativePlatform()&&await $u.remove({key:Xu})}async function Bn(s,e){const t={"Content-Type":"application/json",...e?.headers||{}};if(di.isNativePlatform()){const r=await km();r&&(t.Authorization=`Bearer ${r}`)}let n;try{n=await fetch(`${Um}${s}`,{credentials:di.isNativePlatform()?"omit":"include",...e,headers:t})}catch{throw new Error("Can't reach the HOWZAT server. Check your connection, or play as Guest.")}const i=await n.json().catch(()=>null);if(i===null&&!n.ok)throw new Error("Can't reach the HOWZAT server. Make sure it is running (npm run dev:server), or play as Guest.");if(!n.ok)throw new Error(i.error||`Request failed (${n.status})`);return i??{}}function qu(s){const e=Date.parse(s);return Number.isFinite(e)?Math.max(0,Math.floor((Date.now()-e)/864e5)):0}function Om(s,e,t){if(!s)return"";const n=s.rank!==null?`#${s.rank}`:"Outside Top 10",i=e==="all"?` · ${qu(s.entry.createdAt)}d ago`:"";return`<div class="my-best-banner">Your Best (${t}): <strong>${n}</strong> · Streak <strong>${s.entry.streak}</strong> · <strong>${s.entry.points}</strong> pts${i}</div>`}const un={me:()=>Bn("/api/auth/me"),login:async(s,e)=>{const t=await Bn("/api/auth/login",{method:"POST",body:JSON.stringify({email:s,password:e})});return await cp(t.token),t},signup:async(s,e,t)=>{const n=await Bn("/api/auth/signup",{method:"POST",body:JSON.stringify({name:s,email:e,password:t,clientId:ks()})});return await cp(n.token),n},logout:async()=>(await nw(),Bn("/api/auth/logout",{method:"POST"})),getCareer:()=>Bn("/api/career"),saveCareer:s=>Bn("/api/career",{method:"PUT",body:JSON.stringify(s)}),getStats:()=>Bn("/api/stats"),recordBallStat:s=>Bn("/api/stats/ball",{method:"POST",body:JSON.stringify(s)}),submitStreak:s=>Bn("/api/stats/streak",{method:"POST",body:JSON.stringify({...s,clientId:ks()})}),getStreakLeaderboard:(s="daily",e="green")=>Bn(`/api/stats/leaderboard?period=${s}&pitch=${encodeURIComponent(e)}&clientId=${encodeURIComponent(ks())}`),getDailyLeaderboard:(s,e)=>Bn(`/api/stats/daily?dateKey=${encodeURIComponent(s)}&clientId=${encodeURIComponent(e)}`),submitDailyCompletion:s=>Bn("/api/stats/daily",{method:"POST",body:JSON.stringify(s)})};function cu(s,e){return`howzat_daily_done_${e?`user_${e}`:`guest_${ks()}`}_${s}`}function Fm(s,e){return`howzat_daily_done_info_${e?`user_${e}`:`guest_${ks()}`}_${s}`}function ks(){const s="howzat_client_id";let e=localStorage.getItem(s);return e||(e=typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`c-${Date.now()}-${Math.random().toString(36).slice(2,10)}`,localStorage.setItem(s,e)),e}class iw{constructor(e){N(this,"ws",null);N(this,"onMessage");this.onMessage=e}async connect(){let e;if(di.isNativePlatform()){const n=tw().replace(/^https:\/\//i,"wss://").replace(/^http:\/\//i,"ws://"),i=await km();e=`${n}/ws${i?`?token=${encodeURIComponent(i)}`:""}`}else e=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws`;return new Promise((t,n)=>{this.ws=new WebSocket(e),this.ws.onopen=()=>t(),this.ws.onerror=()=>n(new Error("WebSocket connection failed")),this.ws.onmessage=i=>{try{this.onMessage(JSON.parse(i.data))}catch{}},this.ws.onclose=()=>{this.onMessage({type:"disconnected"})}})}isConnected(){return this.ws!==null&&this.ws.readyState===WebSocket.OPEN}send(e){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}joinRandom(e){this.send({type:"join_random",playerName:e})}cancelRandom(){this.send({type:"cancel_random"})}createRoom(e,t,n){this.send({type:"create_room",settings:e,playerName:t,code:n})}joinRoom(e,t){this.send({type:"join_room",code:e,playerName:t})}startRoom(){this.send({type:"start_room"})}rematch(){this.send({type:"rematch"})}sendDecision(e,t,n){this.send({type:"decision",ballIndex:e,decision:t,decisionTime:n})}sendReplayDone(e){this.send({type:"replay_done",ballIndex:e})}sendReadyNext(e){this.send({type:"ready_next",ballIndex:e})}close(){this.ws?.close(),this.ws=null}}function sw(s=new Date){const e=s.getTime()+198e5;return new Date(e).toISOString().slice(0,10)}function hp(s){const[e,t,n]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1,n-1)).toISOString().slice(0,10)}function rw(s){const e=new Date(s);if(Number.isNaN(e.getTime()))return"";const t=new Date(e.getTime()+5.5*36e5);let n=t.getUTCHours();const i=String(t.getUTCMinutes()).padStart(2,"0"),r=n>=12?"PM":"AM";return n=n%12||12,`${n}:${i} ${r}`}function ow(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function st(s,e){return e[Math.floor(s()*e.length)]}function up(s,e){const t=Array.from({length:s},(i,r)=>r),n=Bs(e);for(let i=s-1;i>0;i--){const r=Math.floor(n()*(i+1));[t[i],t[r]]=[t[r],t[i]]}return t}function aw(s){return s%5===0&&s>=5&&s<=30}function lw(s){const[e,t,n]=s.split("-").map(Number),i=aw(n),r=Date.UTC(2026,0,1),o=Date.UTC(e,t-1,n);if(o>=r){let l=0,c=0,h=2026,u=1;for(;h<e||h===e&&u<t;){const p=new Date(Date.UTC(h,u,0)).getUTCDate(),v=p>=30?6:5;l+=v,c+=p-v,u++,u>12&&(u=1,h++)}const d=Math.min(6,Math.floor((n-1)/5)),f=n-1-d;return{isHandpicked:i,index:i?l+d:c+f}}const a=Math.round((r-o)/864e5);return{isHandpicked:i,index:Math.abs(a)}}function dp(s,e,t){const n=Math.floor(e/s),i=e%s,r=up(s,Nn(t,n));if(n>0&&s>1){const o=up(s,Nn(t,n-1));r[0]===o[s-1]&&([r[0],r[1]]=[r[1],r[0]])}return r[i]}function cw(s=sw()){const e=ow(s),t=Bs(Nn(e,99)),n=[()=>{const l=st(t,[12,15]),c=l===12?st(t,[50,55,60]):st(t,[65,70,75]),h=st(t,[4,5]);return{title:"Spin Trap",description:`Score ${c}+ pts in ${l} balls on a Day ${h} Dusty pitch (Old ball · Spinners only · Max 2 wrong)`,conditions:"night",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"spin",streakMode:!1,maxBalls:l,maxWrong:2,testDay:h,ballAge:"old",goalType:"points",goalValue:c}},()=>{const l=st(t,[10,12,14]);return{title:"Seam Sudden Death",description:`Reach a Streak of ${l} on a Day 1 Green pitch (New ball · Overcast · Seamers only · No lives)`,conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!0,maxBalls:30,drsLivesEnabled:!1,testDay:1,ballAge:"new",goalType:"streak",goalValue:l}},()=>{const l=st(t,[40,45,50]);return{title:"1.5-Second Blitz",description:`Score ${l}+ pts in 12 balls with a 1.5s timer from Ball 1 (Bouncy · Day)`,conditions:"day",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,decisionLimitSec:1.5,goalType:"points",goalValue:l}},()=>{const l=st(t,[13,15,17]);return{title:"DRS Lifeline",description:`Reach a Streak of ${l} on a Flat pitch with DRS Lives unlocked from Ball 1`,conditions:"day",pitch:"flat",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!0,maxBalls:30,drsLivesEnabled:!0,goalType:"streak",goalValue:l}},()=>({title:"Perfect Over",description:"Judge all 6 balls correctly in 1 Over (Overcast · Green · 0 mistakes)",conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"all",streakMode:!1,maxBalls:6,maxWrong:0,goalType:"correct",goalValue:6}),()=>{const l=st(t,[15,18]),c=l===15?st(t,[65,70]):st(t,[75,80,85]);return{title:"Night Eagle Eye",description:`Score ${c}+ pts in ${l} balls under floodlights (Bouncy · Night · LBW & Wides)`,conditions:"night",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:l,goalType:"points",goalValue:c}},()=>{const l=st(t,[50,55,60]);return{title:"Keeper's Eye",description:`Score ${l}+ pts in 12 balls locked to Keeper View (Dusty · Spinners only · Max 2 wrong)`,conditions:"day",pitch:"dusty",format:"limited",callMode:"lbw_wides",bowlerFilter:"spin",streakMode:!1,maxBalls:12,cameraLock:"keeper",maxWrong:2,goalType:"points",goalValue:l}},()=>{const l=st(t,[1,2]);return{title:"Broadcast Booth",description:`Get ${12-l}+ correct in 12 balls locked to Broadcast View (Bouncy · Max ${l} wrong)`,conditions:"day",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,cameraLock:"broadcast",maxWrong:l,goalType:"correct",goalValue:12-l}},()=>{const l=st(t,[10,12]);return{title:"Umpire's Stand",description:`Reach a Streak of ${l} locked to Umpire FPV (Day 1 Green · New ball · No lives)`,conditions:"day",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!0,maxBalls:30,cameraLock:"fpv",drsLivesEnabled:!1,testDay:1,ballAge:"new",goalType:"streak",goalValue:l}},()=>{const l=st(t,[45,50,55]);return{title:"TV Umpire Blitz",description:`Score ${l}+ pts in 12 balls with a 2.0s timer in Broadcast View (Flat · Night)`,conditions:"night",pitch:"flat",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,decisionLimitSec:2,cameraLock:"broadcast",goalType:"points",goalValue:l}},()=>{const l=st(t,[11,13,15]),c=st(t,[4,5]);return{title:"Keeper's Stump Mic",description:`Reach a Streak of ${l} in Keeper View on Day ${c} Dusty pitch (Old ball · Spinners · DRS Lives from Ball 1)`,conditions:"overcast",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"spin",streakMode:!0,maxBalls:30,cameraLock:"keeper",drsLivesEnabled:!0,testDay:c,ballAge:"old",goalType:"streak",goalValue:l}},()=>({title:"Deadeye 1.5",description:"Get 8+ correct in 9 balls with a 1.5s timer in Umpire FPV (Flat · Seamers · Max 1 wrong)",conditions:"day",pitch:"flat",format:"limited",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!1,maxBalls:9,decisionLimitSec:1.5,cameraLock:"fpv",maxWrong:1,goalType:"correct",goalValue:8}),()=>{const l=st(t,[1,2]);return{title:"Floodlight Survival",description:`Get ${12-l}+ correct in 12 balls under lights (Green · Night · Max ${l} wrong)`,conditions:"night",pitch:"green",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,maxWrong:l,goalType:"correct",goalValue:12-l}},()=>{const l=st(t,[12,15]),c=l===12?st(t,[55,60]):st(t,[70,75]);return{title:"Bouncer Barrage",description:`Score ${c}+ pts in ${l} balls vs Seamers on a Bouncy pitch (Overcast · Max 2 wrong)`,conditions:"overcast",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"seam",streakMode:!1,maxBalls:l,maxWrong:2,goalType:"points",goalValue:c}},()=>{const l=st(t,[12,14,16]),c=st(t,[3,4]);return{title:"Floodlight Lifeline",description:`Reach a Streak of ${l} on Day ${c} Dusty pitch at Night (2.0s timer · DRS Lives from Ball 1)`,conditions:"night",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!0,maxBalls:30,decisionLimitSec:2,drsLivesEnabled:!0,testDay:c,ballAge:"semi",goalType:"streak",goalValue:l}},()=>{const l=st(t,[50,55,60]);return{title:"Day 5 Flat Grind",description:`Score ${l}+ pts in 12 balls on a Day 5 Flat pitch (Old ball · Very little swing · Max 2 wrong)`,conditions:"day",pitch:"flat",format:"test",callMode:"lbw_only",bowlerFilter:"all",streakMode:!1,maxBalls:12,maxWrong:2,testDay:5,ballAge:"old",goalType:"points",goalValue:l}},()=>{const l=st(t,[50,55,60]);return{title:"Morning Seam Test",description:`Score ${l}+ pts in 12 balls vs Right-Arm Seamers on Day 1 Green (New ball · Overcast · Max 2 wrong)`,conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"seam",bowlerArmFilter:"right",streakMode:!1,maxBalls:12,maxWrong:2,testDay:1,ballAge:"new",goalType:"points",goalValue:l}},()=>{const l=st(t,[1,2]);return{title:"Left-Arm Angle",description:`Get ${12-l}+ correct in 12 balls vs Left-Arm Seamers (Bouncy · LBW & Wides · Max ${l} wrong)`,conditions:"day",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"seam",bowlerArmFilter:"left",streakMode:!1,maxBalls:12,maxWrong:l,goalType:"correct",goalValue:12-l}},()=>{const l=st(t,[50,55,60]);return{title:"Twilight Turners",description:`Score ${l}+ pts in 12 balls vs Right-Arm Spinners at Night (Day 3 Dusty · Semi ball)`,conditions:"night",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"spin",bowlerArmFilter:"right",streakMode:!1,maxBalls:12,testDay:3,ballAge:"semi",goalType:"points",goalValue:l}},()=>{const l=st(t,[7,8]);return{title:"Flat Track Speed",description:`Make ${l}+ Fast Calls (<= 1.5s) in 12 balls with a 2.0s timer (Flat · Day · LBW & Wides)`,conditions:"day",pitch:"flat",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,decisionLimitSec:2,goalType:"fastCalls",goalValue:l}},()=>{const l=st(t,[10,11,12]);return{title:"High Bounce Survival",description:`Reach a Streak of ${l} on a Day 1 Bouncy pitch (New ball · Seamers · Overcast · No lives)`,conditions:"overcast",pitch:"bouncy",format:"test",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!0,maxBalls:30,drsLivesEnabled:!1,testDay:1,ballAge:"new",goalType:"streak",goalValue:l}},()=>{const l=st(t,[1,2]);return{title:"Right-Arm Spin Puzzle",description:`Get ${10-l}+ correct in 10 balls vs Right-Arm Spinners in Keeper View (Day 4 Dusty · Old ball · Max ${l} wrong)`,conditions:"day",pitch:"dusty",format:"limited",callMode:"lbw_only",bowlerFilter:"spin",bowlerArmFilter:"right",streakMode:!1,maxBalls:10,cameraLock:"keeper",maxWrong:l,testDay:4,ballAge:"old",goalType:"correct",goalValue:10-l}},()=>({title:"Short Sharp Spell",description:"Get 5+ correct in 6 balls vs Seamers on Day 2 Green pitch (New ball · LBW & Wides · Max 1 wrong)",conditions:"day",pitch:"green",format:"test",callMode:"lbw_wides",bowlerFilter:"seam",streakMode:!1,maxBalls:6,maxWrong:1,testDay:2,ballAge:"new",goalType:"correct",goalValue:5}),()=>{const l=st(t,[65,70]);return{title:"Wide Line Watcher",description:`Score ${l}+ pts in 15 balls locked to Broadcast View (Flat · Night · LBW & Wides)`,conditions:"night",pitch:"flat",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:15,cameraLock:"broadcast",goalType:"points",goalValue:l}},()=>{const l=st(t,[12,13]);return{title:"Day 3 Wear & Tear",description:`Get ${l}+ correct in 15 balls on a Day 3 Dusty pitch (Semi ball · LBW & Wides · Max 2 wrong)`,conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:15,maxWrong:2,testDay:3,ballAge:"semi",goalType:"correct",goalValue:l}},()=>{const l=st(t,[50,55]);return{title:"Late-Afternoon Drift",description:`Score ${l}+ pts in 12 balls vs Left-Arm Spinners on Day 4 Dusty (Overcast · Old ball)`,conditions:"overcast",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"spin",bowlerArmFilter:"left",streakMode:!1,maxBalls:12,testDay:4,ballAge:"old",goalType:"points",goalValue:l}},()=>{const l=st(t,[10,12]);return{title:"Sudden-Death Quickfire",description:`Reach a Streak of ${l} at Night with a 2.0s timer (Flat · No DRS Lives)`,conditions:"night",pitch:"flat",format:"limited",callMode:"lbw_only",bowlerFilter:"all",streakMode:!0,maxBalls:30,decisionLimitSec:2,drsLivesEnabled:!1,goalType:"streak",goalValue:l}},()=>{const l=st(t,[50,55]);return{title:"Bouncy Keeper Watch",description:`Score ${l}+ pts in 12 balls in Keeper View on a Day 2 Bouncy pitch (Semi ball · Max 2 wrong)`,conditions:"day",pitch:"bouncy",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,cameraLock:"keeper",maxWrong:2,testDay:2,ballAge:"semi",goalType:"points",goalValue:l}},()=>{const l=st(t,[75,80]);return{title:"Overcast Swing Marathon",description:`Score ${l}+ pts in 18 balls vs Seamers on Day 1 Green (New ball · Overcast · Max 2 wrong)`,conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!1,maxBalls:18,maxWrong:2,testDay:1,ballAge:"new",goalType:"points",goalValue:l}},()=>({title:"Umpire's Pressure Test",description:"Get 8+ correct in 10 balls vs Left-Arm Seamers in Umpire FPV (Night · Day 2 Green · New ball · Max 2 wrong)",conditions:"night",pitch:"green",format:"test",callMode:"lbw_wides",bowlerFilter:"seam",bowlerArmFilter:"left",streakMode:!1,maxBalls:10,cameraLock:"fpv",maxWrong:2,testDay:2,ballAge:"new",goalType:"correct",goalValue:8})],i=[()=>{const l=st(t,[22,24,26]);return{title:"Super Over Shootout",description:`Score ${l}+ pts in 1 Over (6 balls) with a 1.5s timer & 0 mistakes (Day 1 Green · New ball)`,conditions:"overcast",pitch:"green",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:6,decisionLimitSec:1.5,maxWrong:0,testDay:1,ballAge:"new",goalType:"points",goalValue:l}},()=>{const l=st(t,[50,55,60]);return{title:"Left-Arm Rough",description:`Score ${l}+ pts in 12 balls vs Left-Arm bowlers on Day 5 Dusty pitch (Old ball · Max 2 wrong)`,conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"all",bowlerArmFilter:"left",streakMode:!1,maxBalls:12,maxWrong:2,testDay:5,ballAge:"old",goalType:"points",goalValue:l}},()=>{const l=st(t,[7,8]);return{title:"Reflex Gauntlet",description:`Make ${l}+ Fast Calls (<= 1.5s) in 12 balls (Bouncy · Day · LBW & Wides)`,conditions:"day",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,goalType:"fastCalls",goalValue:l}},()=>({title:"No-Mercy DRS",description:"Get 10+ correct in 12 balls on a Day 3 Dusty pitch — any overturned DRS fails immediately",conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"all",streakMode:!1,maxBalls:12,testDay:3,ballAge:"semi",failOnOverturnedDrs:!0,goalType:"correct",goalValue:10}),()=>{const l=st(t,[6,7]);return{title:"Keeper Reflex Blitz",description:`Make ${l}+ Fast Calls (<= 1.5s) in 10 balls locked to Keeper View (Max 2 wrong)`,conditions:"night",pitch:"dusty",format:"limited",callMode:"lbw_wides",bowlerFilter:"spin",streakMode:!1,maxBalls:10,cameraLock:"keeper",maxWrong:2,goalType:"fastCalls",goalValue:l}},()=>({title:"Broadcast Zero-Error",description:"Judge all 9 balls correctly in Broadcast View (Day 2 Flat · 0 wrong · No overturned DRS)",conditions:"day",pitch:"flat",format:"test",callMode:"lbw_only",bowlerFilter:"all",streakMode:!1,maxBalls:9,cameraLock:"broadcast",maxWrong:0,testDay:2,ballAge:"semi",failOnOverturnedDrs:!0,goalType:"correct",goalValue:9}),()=>({title:"Ashes Morning Session",description:"Reach a Streak of 14 on Day 1 Green pitch (New ball · Overcast · Umpire FPV · No lives)",conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!0,maxBalls:30,cameraLock:"fpv",drsLivesEnabled:!1,testDay:1,ballAge:"new",goalType:"streak",goalValue:14}),()=>({title:"Day 5 Rank Turner",description:"Get 11+ correct in 12 balls on Day 5 Dusty pitch (Old ball · Spinners · Keeper View · Max 1 wrong)",conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"spin",streakMode:!1,maxBalls:12,cameraLock:"keeper",maxWrong:1,testDay:5,ballAge:"old",goalType:"correct",goalValue:11}),()=>({title:"Lightning TV Umpire",description:"Make 8+ Fast Calls (<= 1.5s) in 12 balls in Broadcast View (Night · LBW & Wides · Max 2 wrong)",conditions:"night",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,cameraLock:"broadcast",maxWrong:2,goalType:"fastCalls",goalValue:8}),()=>({title:"Right-Arm Swing Clinic",description:"Score 60+ pts in 12 balls vs Right-Arm Seamers (Day 1 Green · New ball · Overcast · Max 2 wrong)",conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_wides",bowlerFilter:"seam",bowlerArmFilter:"right",streakMode:!1,maxBalls:12,maxWrong:2,testDay:1,ballAge:"new",goalType:"points",goalValue:60}),()=>({title:"Midnight Sudden Death",description:"Reach a Streak of 15 at Night with 1.5s timer & no DRS Lives (Bouncy · All bowlers)",conditions:"night",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!0,maxBalls:30,decisionLimitSec:1.5,drsLivesEnabled:!1,goalType:"streak",goalValue:15}),()=>({title:"DRS Lifeline Marathon",description:"Reach a Streak of 18 on Day 4 Dusty pitch with DRS Lives from Ball 1 (Old ball · No overturned DRS)",conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!0,maxBalls:30,drsLivesEnabled:!0,failOnOverturnedDrs:!0,testDay:4,ballAge:"old",goalType:"streak",goalValue:18}),()=>({title:"Left-Arm Spin Trap",description:"Get 10+ correct in 12 balls vs Left-Arm Spinners on Day 5 Dusty (Old ball · Keeper View)",conditions:"overcast",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"spin",bowlerArmFilter:"left",streakMode:!1,maxBalls:12,cameraLock:"keeper",maxWrong:2,testDay:5,ballAge:"old",goalType:"correct",goalValue:10}),()=>({title:"Zero-Tolerance Over",description:"Score 28+ pts in 6 balls with 1.5s timer, 0 mistakes & no overturned DRS (Umpire FPV)",conditions:"night",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:6,decisionLimitSec:1.5,cameraLock:"fpv",maxWrong:0,failOnOverturnedDrs:!0,goalType:"points",goalValue:28}),()=>({title:"Bouncy Fortress",description:"Score 75+ pts in 15 balls on a Day 2 Bouncy pitch (Semi ball · Seamers · Max 2 wrong)",conditions:"day",pitch:"bouncy",format:"test",callMode:"lbw_wides",bowlerFilter:"seam",streakMode:!1,maxBalls:15,maxWrong:2,testDay:2,ballAge:"semi",goalType:"points",goalValue:75}),()=>({title:"Pure Instincts",description:"Make 9+ Fast Calls (<= 1.5s) in 12 balls in Umpire FPV (Day 3 Flat · Semi ball)",conditions:"day",pitch:"flat",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,cameraLock:"fpv",testDay:3,ballAge:"semi",goalType:"fastCalls",goalValue:9}),()=>({title:"Keeper Night Watch",description:"Score 65+ pts in 15 balls locked to Keeper View at Night (Spinners · Day 4 Dusty · Old ball)",conditions:"night",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"spin",streakMode:!1,maxBalls:15,cameraLock:"keeper",maxWrong:2,testDay:4,ballAge:"old",goalType:"points",goalValue:65}),()=>({title:"Grand Finale Gauntlet",description:"Get 14+ correct in 15 balls in Broadcast View (Day 5 Dusty · Old ball · Max 1 wrong · No overturned DRS)",conditions:"overcast",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:15,cameraLock:"broadcast",maxWrong:1,failOnOverturnedDrs:!0,testDay:5,ballAge:"old",goalType:"correct",goalValue:14}),()=>({title:"Golden Arm Gauntlet",description:"Get 11+ correct in 12 balls vs Left-Arm Seamers (Day 1 Green · New ball · Max 1 wrong · No overturned DRS)",conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_wides",bowlerFilter:"seam",bowlerArmFilter:"left",streakMode:!1,maxBalls:12,maxWrong:1,failOnOverturnedDrs:!0,testDay:1,ballAge:"new",goalType:"correct",goalValue:11}),()=>({title:"Fifth-Day Dustbowl",description:"Reach a Streak of 16 on Day 5 Dusty pitch (Old ball · Spinners · Umpire FPV · No lives)",conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"spin",streakMode:!0,maxBalls:30,cameraLock:"fpv",drsLivesEnabled:!1,testDay:5,ballAge:"old",goalType:"streak",goalValue:16}),()=>({title:"Two-Second Broadcast",description:"Score 60+ pts in 12 balls in Broadcast View with a 2.0s timer (Night · Bouncy · Max 1 wrong)",conditions:"night",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,decisionLimitSec:2,cameraLock:"broadcast",maxWrong:1,goalType:"points",goalValue:60}),()=>({title:"Night Spinner Siege",description:"Score 70+ pts in 15 balls vs Right-Arm Spinners at Night (Day 5 Dusty · Old ball · Max 2 wrong · No overturned DRS)",conditions:"night",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"spin",bowlerArmFilter:"right",streakMode:!1,maxBalls:15,maxWrong:2,failOnOverturnedDrs:!0,testDay:5,ballAge:"old",goalType:"points",goalValue:70}),()=>({title:"Speedster Super Over",description:"Make 6 Fast Calls (<= 1.5s) in 6 balls vs Right-Arm Seamers (Day · Bouncy · Umpire FPV · 0 wrong)",conditions:"day",pitch:"bouncy",format:"limited",callMode:"lbw_only",bowlerFilter:"seam",bowlerArmFilter:"right",streakMode:!1,maxBalls:6,decisionLimitSec:1.5,cameraLock:"fpv",maxWrong:0,goalType:"fastCalls",goalValue:6}),()=>({title:"Elite Panel Audit",description:"Get 17+ correct in 18 balls (Day 3 Flat · Overcast · LBW & Wides · Max 1 wrong · No overturned DRS)",conditions:"overcast",pitch:"flat",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:18,maxWrong:1,failOnOverturnedDrs:!0,testDay:3,ballAge:"semi",goalType:"correct",goalValue:17})],{isHandpicked:r,index:o}=lw(s),a=r?i[dp(i.length,o,1397247831)]:n[dp(n.length,o,1213159258)];return{dateKey:s,seed:Nn(e,12345),...a()}}function ul(s){return s.toUpperCase().replace(/\s/g,"")}const Ml=`<svg class="cal-19-svg" viewBox="0 0 24 24" aria-hidden="true">
  <defs>
    <linearGradient id="calRed" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f87171"/>
      <stop offset="100%" stop-color="#dc2626"/>
    </linearGradient>
    <linearGradient id="calBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="85%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
    <clipPath id="calClip">
      <rect x="2" y="3.5" width="20" height="18.5" rx="4"/>
    </clipPath>
  </defs>
  <g clip-path="url(#calClip)">
    <rect x="2" y="3.5" width="20" height="18.5" fill="url(#calBody)"/>
    <rect x="2" y="3.5" width="20" height="5.8" fill="url(#calRed)"/>
    <rect x="2" y="9.3" width="20" height="0.7" fill="rgba(0,0,0,0.12)"/>
  </g>
  <rect x="2" y="3.5" width="20" height="18.5" rx="4" fill="none" stroke="rgba(15,23,42,0.18)" stroke-width="0.6"/>
  <rect x="6.6" y="1.5" width="2.2" height="3.8" rx="1.1" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/>
  <rect x="15.2" y="1.5" width="2.2" height="3.8" rx="1.1" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/>
  <text x="12" y="18.8" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif" font-size="10.2" font-weight="800" fill="#111827" letter-spacing="-0.4">19</text>
</svg>`,qr="howzat_active_streak",Ku=5;function Bm(s){const e=`${s.seed}|${s.currentStreak}|${s.points}|${s.ballsJudged}|${s.streakLives}|${s.streakLifeBurned?1:0}|howzat_s1`;let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function hw(){try{const s=localStorage.getItem(qr);if(!s)return null;const e=JSON.parse(s);return!e||typeof e.currentStreak!="number"||e.currentStreak<Ku||typeof e.sig!="number"||e.sig!==Bm(e)?null:e}catch{return null}}class uw{constructor(e,t){N(this,"el");N(this,"callbacks");N(this,"user",null);N(this,"isGuest",!1);N(this,"screen","auth");N(this,"errorMsg","");N(this,"careerSave",null);N(this,"stats",null);N(this,"appSettings");N(this,"mpClient",null);N(this,"mpMyId","");N(this,"mpQueueStatus","");N(this,"mpRoomCode","");N(this,"mpHostId","");N(this,"mpPlayers",[]);N(this,"mpError","");N(this,"mpPlayerName","");N(this,"mpStep","choice");N(this,"mpCreateMode","overs");N(this,"mpRandomStartAt",null);N(this,"mpRandomTimer",0);this.callbacks=e,this.appSettings=t,this.el=document.createElement("div"),this.el.id="menu-overlay",document.getElementById("app").appendChild(this.el),this.checkSession()}async checkSession(){try{const e=await un.me();this.user=e.user,this.isGuest=!1,this.careerSave=await un.getCareer(),this.screen="home"}catch{this.isGuest=!0,this.screen="home"}this.render()}show(e){e&&(this.screen=e),this.el.classList.remove("hidden"),this.render()}hide(){this.clearRandomCountdown(),this.el.classList.add("hidden")}clearRandomCountdown(){window.clearInterval(this.mpRandomTimer),this.mpRandomTimer=0,this.mpRandomStartAt=null}isVisible(){return!this.el.classList.contains("hidden")}handleBack(){return this.screen==="signup"?(this.screen="auth",this.render(),!0):this.screen==="auth"?(this.screen="home",this.render(),!0):["quickplay","career","stats","settings","multiplayer","leaderboard"].includes(this.screen)?(this.screen="home",this.render(),!0):!1}getUser(){return this.user}getMpMyId(){return this.mpMyId}getCareerSave(){return this.careerSave}setCareerSave(e){this.careerSave=e}render(){this.screen==="auth"?this.renderAuth():this.screen==="signup"?this.renderSignup():this.screen==="home"?this.renderHome():this.screen==="quickplay"?this.renderQuickPlay():this.screen==="daily"?this.renderDaily():this.screen==="career"?this.renderCareer():this.screen==="stats"?this.renderStats():this.screen==="settings"?this.renderSettings():this.screen==="multiplayer"?this.renderMultiplayer():this.screen==="leaderboard"&&this.renderLeaderboard()}renderAuth(){this.el.innerHTML=`
      <div class="menu-card">
        <h1 class="menu-title">HOWZAT! The Umpire's Call</h1>
        <p class="menu-sub">You are the on-field umpire. ${Ns} seconds to judge every LBW.</p>
        <form id="login-form">
          <div class="form-group">
            <label>Email</label>
            <input class="form-input" type="email" id="login-email" required placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input class="form-input" type="password" id="login-pw" required placeholder="••••••••" />
          </div>
          ${this.errorMsg?`<div class="err-text">${this.errorMsg}</div>`:""}
          <button class="menu-btn" type="submit">Login</button>
        </form>
        <button class="menu-btn secondary" id="btn-auth-back">Back</button>
      </div>
    `,document.getElementById("login-form")?.addEventListener("submit",async e=>{e.preventDefault(),this.errorMsg="";const t=document.getElementById("login-email").value,n=document.getElementById("login-pw").value;try{const i=await un.login(t,n);this.user=i.user,this.isGuest=!1,this.careerSave=await un.getCareer(),this.screen="home",this.render()}catch(i){this.errorMsg=i.message,this.render()}}),document.getElementById("btn-auth-back")?.addEventListener("click",()=>{this.errorMsg="",this.screen="home",this.render()})}renderSignup(){this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Create Account</h2>
        <p class="menu-sub">Password must be 8+ characters with at least one number.</p>
        <form id="signup-form">
          <div class="form-group">
            <label>Name</label>
            <input class="form-input" type="text" id="su-name" required maxlength="24" placeholder="Display name for leaderboards" />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input class="form-input" type="email" id="su-email" required placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input class="form-input" type="password" id="su-pw" required minlength="8" placeholder="••••••••" />
          </div>
          ${this.errorMsg?`<div class="err-text">${this.errorMsg}</div>`:""}
          <button class="menu-btn" type="submit">Sign up</button>
        </form>
        <button class="menu-btn secondary" id="btn-back-auth">Back to Main Menu</button>
      </div>
    `,document.getElementById("signup-form")?.addEventListener("submit",async e=>{e.preventDefault(),this.errorMsg="";const t=document.getElementById("su-name").value.trim(),n=document.getElementById("su-email").value,i=document.getElementById("su-pw").value;try{const r=await un.signup(t,n,i);this.user=r.user,this.isGuest=!1,this.careerSave=await un.getCareer(),this.screen="home",this.render()}catch(r){this.errorMsg=r.message,this.render()}}),document.getElementById("btn-back-auth")?.addEventListener("click",()=>{this.errorMsg="",this.screen="home",this.render()})}renderHome(){const e=hw(),t=e?`<div style="max-width:350px;margin:0 auto 8px;"><button class="menu-btn success" id="btn-resume-streak" style="margin-top:0;padding:9px 12px;font-size:13.5px;">🔥 Resume Streak (Streak: ${e.currentStreak} · ${e.points} pts)</button></div>`:"";if(!this.user){this.el.innerHTML=`
        <div class="menu-card">
          <div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:4px;">
            <button id="btn-settings" style="background:none;border:none;padding:2px 4px;cursor:pointer;color:#cbd5e1;font-size:12px;font-weight:700;">⚙️ Settings</button>
          </div>
          <h1 class="menu-title">🏏 HOWZAT! <span style="font-size:15px;color:#fbbf24;font-weight:700;">The Umpire's Call</span></h1>
          <div class="welcome-hero">
            <div class="welcome-hero-lead">Hi Cricket Fanatic, you are at the right place!</div>
            <div class="welcome-hero-body">
              Step onto the pitch, <strong>be in the shoes of the umpire</strong>, and see the game from their eyes now.
            </div>
            <div class="welcome-hero-cta">
              <span>Come, Let's start!</span>
              <span class="welcome-hero-sig">— Siddu</span>
            </div>
          </div>
          ${t}
          <div class="welcome-actions">
            <button class="menu-btn success" id="btn-qp">Quick Play</button>
            <button class="menu-btn" id="btn-mp">Multiplayer</button>
          </div>
          <div style="max-width:350px;margin:8px auto 0;">
            <button class="menu-btn" id="btn-daily" style="margin-top:0;padding:9px 12px;font-size:13.5px;background:linear-gradient(135deg,#b45309,#d97706);">${Ml} Daily Challenge</button>
          </div>
          <div style="text-align:center;margin-top:12px;font-size:12px;color:#cbd5e1;">
            Save career &amp; stats:
            <a href="#" id="btn-home-login" style="color:#38bdf8;font-weight:700;text-decoration:underline;margin-left:4px;">Login</a>
            <span style="opacity:0.5;margin:0 4px;">·</span>
            <a href="#" id="btn-home-signup" style="color:#4ade80;font-weight:700;text-decoration:underline;">Sign Up</a>
          </div>
        </div>
      `,document.getElementById("btn-resume-streak")?.addEventListener("click",()=>{e&&(this.hide(),this.callbacks.onResumeStreak?.(e))}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.screen="settings",this.render()}),document.getElementById("btn-qp")?.addEventListener("click",()=>{this.screen="quickplay",this.render()}),document.getElementById("btn-daily")?.addEventListener("click",()=>{this.screen="daily",this.render()}),document.getElementById("btn-mp")?.addEventListener("click",()=>{this.screen="multiplayer",this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.mpStep="choice",this.render(),this.ensureMpClient()}),document.getElementById("btn-home-login")?.addEventListener("click",a=>{a.preventDefault(),this.errorMsg="",this.screen="auth",this.render()}),document.getElementById("btn-home-signup")?.addEventListener("click",a=>{a.preventDefault(),this.errorMsg="",this.screen="signup",this.render()});return}const n=this.careerSave?.activeMatch,i=n?fl.find(a=>a.id===n.assignmentId):null,r=this.user?.name||this.user?.email.split("@")[0]||"Umpire",o=this.careerSave?.umpireRating??1e3;this.el.innerHTML=`
      <div class="menu-card">
        <div style="display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-bottom:4px;">
          <button id="btn-settings" style="background:none;border:none;padding:2px 4px;cursor:pointer;color:#cbd5e1;font-size:12px;font-weight:700;">⚙️ Settings</button>
          <a href="#" id="btn-logout" style="color:#f87171;font-size:12px;font-weight:700;text-decoration:underline;">Logout</a>
        </div>
        <h1 class="menu-title">🏏 HOWZAT! <span style="font-size:15px;color:#fbbf24;font-weight:700;">The Umpire's Call</span></h1>
        <div class="welcome-hero">
          <div class="welcome-hero-lead">Hi Cricket Fanatic, you are at the right place!</div>
          <div class="welcome-hero-body">
            Step onto the pitch, <strong>be in the shoes of the umpire</strong>, and see the game from their eyes now.
          </div>
          <div class="welcome-hero-cta">
            <span>Come, Let's start!</span>
            <span class="welcome-hero-sig">— Siddu</span>
          </div>
        </div>
        <p class="menu-sub" style="margin-bottom:10px;">Welcome <strong>${r}</strong> · Career Points: <strong>${o}</strong></p>
        ${t}
        ${i?`<div style="max-width:350px;margin:0 auto 8px;"><button class="menu-btn success" id="btn-resume" style="margin-top:0;padding:9px 12px;font-size:13.5px;">Resume Career: ${i.title} (Over ${n.over}.${n.ballInOver})</button></div>`:""}
        <div class="welcome-actions">
          <button class="menu-btn success" id="btn-qp">Quick Play</button>
          <button class="menu-btn" id="btn-mp">Multiplayer</button>
        </div>
        <div style="max-width:350px;margin:8px auto 0;">
          <button class="menu-btn" id="btn-daily" style="margin-top:0;padding:9px 12px;font-size:13.5px;background:linear-gradient(135deg,#b45309,#d97706);">${Ml} Daily Challenge</button>
        </div>
        <div class="welcome-actions" style="margin-top:8px;">
          <button class="menu-btn" id="btn-career">Career Mode</button>
          <button class="menu-btn secondary" id="btn-stats">Stats</button>
        </div>
      </div>
    `,document.getElementById("btn-resume-streak")?.addEventListener("click",()=>{e&&(this.hide(),this.callbacks.onResumeStreak?.(e))}),document.getElementById("btn-resume")?.addEventListener("click",()=>{i&&(this.hide(),this.callbacks.onStartCareerMatch(i,!0))}),document.getElementById("btn-qp")?.addEventListener("click",()=>{this.screen="quickplay",this.render()}),document.getElementById("btn-daily")?.addEventListener("click",()=>{this.screen="daily",this.render()}),document.getElementById("btn-career")?.addEventListener("click",()=>{this.screen="career",this.render()}),document.getElementById("btn-mp")?.addEventListener("click",()=>{this.screen="multiplayer",this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.mpStep="choice",this.render(),this.ensureMpClient()}),document.getElementById("btn-stats")?.addEventListener("click",async()=>{this.stats=await un.getStats(),this.screen="stats",this.render()}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.screen="settings",this.render()}),document.getElementById("btn-logout")?.addEventListener("click",async a=>{a.preventDefault(),await un.logout(),this.user=null,this.isGuest=!0,this.careerSave=null,this.screen="home",this.render()})}async renderDaily(){const e=cw(),t=ks(),n=this.user?.id??null,i=cu(e.dateKey,n),r=Fm(e.dateKey,n),o=localStorage.getItem(i)==="1"||!n&&localStorage.getItem(`howzat_daily_done_${e.dateKey}`)==="1";let a=null;try{const u=localStorage.getItem(r)??(n?null:localStorage.getItem(`howzat_daily_done_info_${e.dateKey}`));u&&(a=JSON.parse(u))}catch{a=null}const l=this.user?.name||this.user?.email.split("@")[0]||this.mpPlayerName||localStorage.getItem("howzat_player_name")||"";let c=!1;const h=(u,d,f,p="")=>{const v=e.bowlerFilter==="spin"?"Spinners only":e.bowlerFilter==="seam"?"Seamers only":"All bowlers",g=e.bowlerArmFilter?`${e.bowlerArmFilter==="left"?"Left-arm":"Right-arm"} · ${v}`:v,m=e.testDay?` · Test Day ${e.testDay}`:"",_=e.ballAge?` · ${e.ballAge.toUpperCase()} ball`:"";if(c){const I=f===null?`<div style="opacity:0.75;font-size:12px;padding:14px 0;">Loading today's completions...</div>`:f.length===0?`<div style="opacity:0.75;font-size:12px;padding:14px 0;">No one has completed today's challenge yet. Be the first!</div>`:`<div style="max-height:260px;overflow-y:auto;margin-top:8px;">
                  <div style="display:grid;grid-template-columns:28px 1fr 56px;gap:4px;font-size:11px;opacity:0.7;padding:3px 0;border-bottom:1px solid rgba(148,163,184,0.2);">
                    <span>#</span><span>Player</span><span style="text-align:right;">Pts</span>
                  </div>
                  ${f.map((O,P)=>`<div style="display:grid;grid-template-columns:28px 1fr 56px;gap:4px;font-size:12px;padding:5px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                          <span>#${P+1}</span>
                          <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${O.name}${O.isGuest?" (G)":""}</strong>
                          <span style="text-align:right;">${O.points}</span>
                        </div>`).join("")}
                </div>`;this.el.innerHTML=`
          <div class="menu-card">
            <h2 class="menu-title">🏆 Today's Leaderboard</h2>
            <p class="menu-sub">${e.dateKey} · ${e.title} · Earliest First</p>
            ${I}
            <button class="menu-btn secondary" id="btn-daily-lb-back" style="margin-top:12px;">Back</button>
          </div>
        `,document.getElementById("btn-daily-lb-back")?.addEventListener("click",()=>{c=!1,h(u,d,f)});return}const x=d??a,y=d&&f?f.findIndex(I=>I.id===d.id)+1:0,E=x?.name||l||"Umpire",S=x?.completedAt?rw(x.completedAt):"Today",T=u?`
          <div class="stat-box" style="margin:10px 0;background:rgba(21,128,61,0.18);border:1px solid rgba(74,222,128,0.45);text-align:left;padding:10px 12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="color:#f8fafc;font-size:14px;">${E}</strong>
              <span style="color:#86efac;font-weight:800;font-size:13px;">✅ Completed</span>
            </div>
            <div style="font-size:12px;color:#cbd5e1;line-height:1.55;">
              <div>Completed at: <strong>${S}</strong>${y>0?` &nbsp;·&nbsp; Rank: <strong>#${y}</strong>`:""}</div>
              ${x?`<div>Points: <strong>${x.points}</strong> &nbsp;·&nbsp; Streak: <strong>${x.streak}</strong> &nbsp;·&nbsp; Balls: <strong>${x.ballsJudged}</strong></div>`:""}
            </div>
          </div>
        `:`
          ${this.user?"":`<div class="form-group" style="margin-top:8px;">
                  <label>Your Name</label>
                  <input class="form-input" id="daily-name" maxlength="24" placeholder="Enter your name" value="${l.replace(/"/g,"&quot;")}" />
                 </div>`}
          ${p?`<div class="err-text">${p}</div>`:""}
          <button class="menu-btn success" id="btn-start-daily">Start Challenge</button>
        `;let C=0,M=u?e.dateKey:hp(e.dateKey);for(;C<365&&(localStorage.getItem(cu(M,n))==="1"||!n&&localStorage.getItem(`howzat_daily_done_${M}`)==="1");)C++,M=hp(M);const b=C>0?` &nbsp;·&nbsp; <span style="color:#fbbf24;font-weight:800;">🔥 ${C}-Day Streak</span>`:"";this.el.innerHTML=`
        <div class="menu-card">
          <h2 class="menu-title">${Ml} Daily Challenge</h2>
          <p class="menu-sub">${e.dateKey} · <strong>${e.title}</strong>${b}</p>
          <div style="padding:10px 12px;border-radius:10px;background:rgba(15,23,42,0.55);border:1px solid rgba(251,191,36,0.35);text-align:left;font-size:13px;line-height:1.45;margin-bottom:8px;">
            <div style="font-weight:800;color:#fbbf24;margin-bottom:6px;">${e.description}</div>
            <ul style="margin:0 0 0 16px;padding:0;font-size:12px;opacity:0.9;line-height:1.5;">
              <li><strong>Format:</strong> ${e.format==="test"?"Test":"Limited Overs"} · ${e.callMode==="lbw_wides"?"LBW & Wides":"LBW Only"}</li>
              <li><strong>Conditions:</strong> ${e.pitch.toUpperCase()} pitch · ${e.conditions.toUpperCase()} · ${g}${m}${_}</li>
              <li><strong>${e.goalType==="streak"?"Timer":"Limit"}:</strong> ${e.goalType==="streak"?"":`${e.maxBalls} balls · `}${(e.decisionLimitSec??Ns).toFixed(1)}s per decision</li>
              ${e.cameraLock?`<li><strong>Camera View:</strong> Locked to ${e.cameraLock.toUpperCase()}</li>`:""}
              ${e.maxWrong!==void 0?`<li><strong>Mistake Limit:</strong> Max ${e.maxWrong} wrong call${e.maxWrong===1?"":"s"}</li>`:""}
              ${e.failOnOverturnedDrs?"<li><strong>DRS Rule:</strong> Any overturned DRS fails immediately</li>":""}
              ${e.streakMode?`<li><strong>Lives:</strong> ${e.drsLivesEnabled?"DRS Lives unlocked from Ball 1 (max 1)":"Sudden Death — No DRS Lives"}</li>`:""}
            </ul>
          </div>
          ${T}
          <button class="menu-btn" id="btn-daily-lb" style="margin-top:8px;">🏆 Today's Leaderboard</button>
          <button class="menu-btn secondary" id="btn-daily-back" style="margin-top:8px;">Back</button>
        </div>
      `,document.getElementById("btn-daily-lb")?.addEventListener("click",()=>{c=!0,h(u,d,f)}),document.getElementById("btn-daily-back")?.addEventListener("click",()=>{this.screen="home",this.render()}),document.getElementById("btn-start-daily")?.addEventListener("click",()=>{const I=document.getElementById("daily-name"),O=(I?I.value:l).trim().slice(0,24);if(!this.user&&!O){h(u,d,f,"Please enter your name first.");return}O&&(this.mpPlayerName=O,localStorage.setItem("howzat_player_name",O)),this.hide(),this.callbacks.onStartDailyChallenge(e,O||"Umpire")})};h(o,null,null);try{const u=await un.getDailyLeaderboard(e.dateKey,t);if(this.screen==="daily"){const d=n?u.completedByClient:o||u.completedByClient;u.completedByClient?localStorage.setItem(i,"1"):n&&(localStorage.removeItem(i),localStorage.removeItem(r)),u.myEntry&&localStorage.setItem(r,JSON.stringify(u.myEntry)),h(d,u.myEntry,u.entries)}}catch{this.screen==="daily"&&h(o,null,[])}}renderQuickPlay(){this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Quick Play</h2>
        <p class="menu-sub">${this.isGuest?"Guest session (stats not saved)":"Custom match setup"}</p>
        <div class="menu-grid">
          <div class="form-group">
            <label>Format / Kit</label>
            <select class="form-select" id="qp-format">
              <option value="test">Test (White / Red Ball)</option>
              <option value="limited">Limited Overs (Sky-Blue / White)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Pitch</label>
            <select class="form-select" id="qp-pitch">
              <option value="" selected>Please select</option>
              <option value="green">Green (Seam)</option>
              <option value="dusty">Dusty (Spin)</option>
              <option value="bouncy">Bouncy</option>
              <option value="flat">Flat</option>
            </select>
            <div id="qp-pitch-err" style="display:none;color:#f87171;font-size:12px;margin-top:4px;font-weight:600;">Please select a pitch type.</div>
          </div>
          <div class="form-group">
            <label>Conditions</label>
            <select class="form-select" id="qp-cond">
              <option value="day">Day</option>
              <option value="night">Night (Floodlights)</option>
              <option value="overcast">Overcast</option>
            </select>
          </div>
          <div class="form-group">
            <label>Play Mode</label>
            <select class="form-select" id="qp-mode">
              <option value="streak" selected>Streak (Sudden Death)</option>
              <option value="standard">Standard (Overs)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Calls</label>
            <select class="form-select" id="qp-calls">
              <option value="lbw_wides" selected>LBW and Wides</option>
              <option value="lbw_only">LBW Only</option>
            </select>
          </div>
          <div class="form-group">
            <label>Overs</label>
            <select class="form-select" id="qp-overs" disabled style="opacity:0.45;cursor:not-allowed;">
              <option value="" selected>N/A</option>
            </select>
          </div>
          <div class="form-group">
            <label>Difficulty</label>
            <select class="form-select" id="qp-diff">
              <option value="realistic">Realistic</option>
              <option value="easy">Easy</option>
            </select>
          </div>
          <div class="form-group">
            <label>Camera</label>
            <select class="form-select" id="qp-cam">
              <option value="fpv">Umpire FPV</option>
              <option value="broadcast">Broadcast</option>
              <option value="keeper">Keeper</option>
            </select>
          </div>
        </div>
        <button class="menu-btn success" id="btn-start-qp">Start Match</button>
        <button class="menu-btn" id="btn-qp-leaderboard">🏆 Top 10 Streaks</button>
        <button class="menu-btn secondary" id="btn-qp-back">Back</button>
      </div>
    `;const e=document.getElementById("qp-mode"),t=document.getElementById("qp-overs"),n=document.getElementById("qp-diff"),i=document.getElementById("qp-calls"),r=()=>{if(!e||!t)return;e.value==="streak"?(t.innerHTML='<option value="" selected>N/A</option>',t.disabled=!0,t.style.opacity="0.45",t.style.cursor="not-allowed",n&&(n.value="realistic",n.disabled=!0,n.style.opacity="0.45",n.style.cursor="not-allowed"),i&&(i.value="lbw_wides",i.disabled=!0,i.style.opacity="0.45",i.style.cursor="not-allowed")):(t.innerHTML=`
          <option value="1">1 Over (6 balls)</option>
          <option value="3">3 Overs (18 balls)</option>
          <option value="5">5 Overs (30 balls)</option>
        `,t.disabled=!1,t.style.opacity="1",t.style.cursor="pointer",n&&(n.disabled=!1,n.style.opacity="1",n.style.cursor="pointer"),i&&(i.disabled=!1,i.style.opacity="1",i.style.cursor="pointer"))};e?.addEventListener("change",r),r();const o=document.getElementById("qp-pitch"),a=document.getElementById("qp-pitch-err");o?.addEventListener("change",()=>{o.value&&(a&&(a.style.display="none"),o.style.borderColor="")}),document.getElementById("btn-start-qp")?.addEventListener("click",()=>{const l=document.getElementById("qp-pitch").value;if(!l){a&&(a.style.display="block"),o&&(o.style.borderColor="#ef4444");return}const c=document.getElementById("qp-mode").value==="streak",h=Number(document.getElementById("qp-overs").value),u={conditions:document.getElementById("qp-cond").value,pitch:l,format:document.getElementById("qp-format").value,overs:h===1||h===3||h===5?h:1,difficulty:c?"realistic":document.getElementById("qp-diff").value,camera:document.getElementById("qp-cam").value,callMode:c?"lbw_wides":document.getElementById("qp-calls").value,streakMode:c};this.hide(),this.callbacks.onStartQuickPlay(u)}),document.getElementById("btn-qp-leaderboard")?.addEventListener("click",()=>{this.screen="leaderboard",this.render()}),document.getElementById("btn-qp-mp")?.addEventListener("click",()=>{this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.screen="multiplayer",this.render(),this.ensureMpClient()}),document.getElementById("btn-qp-back")?.addEventListener("click",()=>{this.screen="home",this.render()})}renderCareer(){const e=this.careerSave,n=["Club","Domestic","International","Elite Panel"][e?.tierIndex??0]??"Club",i=fl.filter(r=>r.tier===n).map(r=>{const o=e?.completedAssignments.includes(r.id);return`
          <div class="stat-box" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <div>
              <div style="font-weight:800;">${r.title} ${o?"✅":""}</div>
              <div style="font-size:12px;color:#94a3b8;">${r.venue} · ${r.conditions} · ${r.pitch} · ${r.overs} ov · Req: ${r.requiredAccuracy}%</div>
            </div>
            <button class="menu-btn" style="width:auto;margin:0;padding:8px 14px;" data-assign="${r.id}">Play</button>
          </div>
        `}).join("");this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Career — ${n}</h2>
        <p class="menu-sub">Pass threshold: ${n0[n]}% · Rating: ${e?.umpireRating??1e3}</p>
        ${i}
        <button class="menu-btn secondary" id="btn-car-back">Back</button>
      </div>
    `,document.querySelectorAll("[data-assign]").forEach(r=>{r.addEventListener("click",()=>{const o=r.getAttribute("data-assign"),a=fl.find(l=>l.id===o);a&&(this.hide(),this.callbacks.onStartCareerMatch(a,!1))})}),document.getElementById("btn-car-back")?.addEventListener("click",()=>{this.screen="home",this.render()})}renderStats(){const e=this.stats;if(!e)return;const t=e.ballsJudged?Math.round(e.correctCount/e.ballsJudged*100):0,n=e.outTotal?Math.round(e.outCorrect/e.outTotal*100):0,i=e.notOutTotal?Math.round(e.notOutCorrect/e.notOutTotal*100):0,r=e.ballsJudged?(e.totalDecisionTime/e.ballsJudged).toFixed(2):"0.00",o=a=>Object.entries(a).map(([l,c])=>`${l}: ${c.total?Math.round(c.correct/c.total*100):0}% (${c.total})`).join(" · ")||"No data yet";this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Umpire Statistics</h2>
        <div class="stat-grid">
          <div class="stat-box"><div class="stat-label">Matches</div><div class="stat-val">${e.matches}</div></div>
          <div class="stat-box"><div class="stat-label">Balls Judged</div><div class="stat-val">${e.ballsJudged}</div></div>
          <div class="stat-box"><div class="stat-label">Accuracy</div><div class="stat-val">${t}%</div></div>
          <div class="stat-box"><div class="stat-label">Avg Decision</div><div class="stat-val">${r}s</div></div>
          <div class="stat-box"><div class="stat-label">OUT Acc</div><div class="stat-val">${n}%</div></div>
          <div class="stat-box"><div class="stat-label">NOT OUT Acc</div><div class="stat-val">${i}%</div></div>
          <div class="stat-box"><div class="stat-label">Total / Best Pts</div><div class="stat-val">${e.totalPoints} / ${e.bestPoints}</div></div>
          <div class="stat-box"><div class="stat-label">Best Streak / DRS Overturned</div><div class="stat-val">${e.bestStreak} / ${e.overturnedByDrs}</div></div>
        </div>
        <div class="stat-box" style="margin-bottom:8px;">
          <div class="stat-label">By Pitch</div>
          <div style="font-size:13px;">${o(e.byPitch)}</div>
        </div>
        <div class="stat-box" style="margin-bottom:12px;">
          <div class="stat-label">By Condition</div>
          <div style="font-size:13px;">${o(e.byCondition)}</div>
        </div>
        <button class="menu-btn secondary" id="btn-st-back">Back</button>
      </div>
    `,document.getElementById("btn-st-back")?.addEventListener("click",()=>{this.screen="home",this.render()})}renderSettings(){const e=this.appSettings;this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Settings</h2>
        <div class="form-group">
          <label>Master Volume (${Math.round(e.masterVol*100)}%)</label>
          <input type="range" min="0" max="1" step="0.05" value="${e.masterVol}" id="set-master" style="width:100%;" />
        </div>
        <div class="form-group">
          <label>Crowd Reaction Volume (${Math.round(e.crowdVol*100)}%)</label>
          <input type="range" min="0" max="1" step="0.05" value="${e.crowdVol}" id="set-crowd" style="width:100%;" />
        </div>
        <div class="form-group">
          <label>Effects Volume (${Math.round(e.sfxVol*100)}%)</label>
          <input type="range" min="0" max="1" step="0.05" value="${e.sfxVol}" id="set-sfx" style="width:100%;" />
        </div>
        <div class="form-group">
          <label><input type="checkbox" id="set-mute" ${e.muted?"checked":""} /> Mute Audio</label>
        </div>
        <div class="form-group">
          <label>Graphics Quality</label>
          <select class="form-select" id="set-qual">
            <option value="auto" ${e.quality==="auto"?"selected":""}>Auto</option>
            <option value="low" ${e.quality==="low"?"selected":""}>Low</option>
            <option value="medium" ${e.quality==="medium"?"selected":""}>Medium</option>
            <option value="high" ${e.quality==="high"?"selected":""}>High</option>
          </select>
        </div>
        <div class="form-group">
          <label><input type="checkbox" id="set-fps" ${e.showFps?"checked":""} /> Show FPS Counter</label>
        </div>
        <button class="menu-btn success" id="btn-set-save">Save & Back</button>
      </div>
    `,document.getElementById("btn-set-save")?.addEventListener("click",()=>{this.appSettings={masterVol:Number(document.getElementById("set-master").value),crowdVol:Number(document.getElementById("set-crowd").value),sfxVol:Number(document.getElementById("set-sfx").value),muted:document.getElementById("set-mute").checked,quality:document.getElementById("set-qual").value,showFps:document.getElementById("set-fps").checked},this.callbacks.onSettingsChange(this.appSettings),this.screen="home",this.render()})}async ensureMpClient(){if(!this.mpClient?.isConnected()){this.mpClient?.close(),this.mpClient=new iw(e=>{const t=String(e.type??"");if(t==="connected")this.mpMyId=String(e.userId??"");else if(t==="disconnected")this.clearRandomCountdown(),this.mpClient=null;else if(t==="error")this.mpError=String(e.message??"Error"),this.screen==="multiplayer"&&this.render();else if(t==="matchmaking_status")this.mpQueueStatus=`Searching... (${e.playersFound}/${e.maxPlayers??10} players found, max 20s)`,this.screen==="multiplayer"&&this.render();else if(t==="random_match_found"){const n=typeof e.serverNow=="number"?e.serverNow-Date.now():0,i=!!e.withBots;this.mpRandomStartAt=typeof e.startAt=="number"?e.startAt-n:Date.now()+5e3;const r=()=>{if(!this.mpRandomStartAt)return;const o=Math.max(0,Math.ceil((this.mpRandomStartAt-Date.now())/1e3));this.mpQueueStatus=i?`No players found — starting with bots in ${o}s...`:`Match found! Match will start in ${o}s...`;const a=document.getElementById("mp-queue-status");a?a.textContent=this.mpQueueStatus:this.screen==="multiplayer"&&this.render()};window.clearInterval(this.mpRandomTimer),r(),this.mpRandomTimer=window.setInterval(r,250)}else if(t==="room_state")if(this.mpRoomCode=String(e.code??""),this.mpHostId=String(e.hostId??""),this.mpPlayers=e.players??[],e.isPrivate&&e.state==="lobby"){const n=typeof e.serverNow=="number"?e.serverNow-Date.now():0;this.hide(),this.callbacks.onEnterMultiplayerLobby(this.mpClient,{code:this.mpRoomCode,hostId:this.mpHostId,myId:this.mpMyId,settings:e.settings,players:this.mpPlayers,soloCloseAt:typeof e.soloCloseAt=="number"?e.soloCloseAt-n:null,autoStartAt:typeof e.autoStartAt=="number"?e.autoStartAt-n:null})}else this.screen==="multiplayer"&&this.render();else if(t==="room_closed")this.mpRoomCode="",this.mpError=String(e.reason??"Room closed."),this.show("multiplayer");else if(t==="match_start"){this.clearRandomCountdown(),this.mpQueueStatus="";const n=e.settings,i=e.players??[],r=!!this.mpRoomCode,o=r?this.mpHostId===this.mpMyId:!1;this.hide(),this.callbacks.onStartMultiplayerMatch(this.mpClient,n,i,r,o)}});try{await this.mpClient.connect()}catch(e){this.mpError=e.message,this.render()}}}renderMultiplayer(){if(this.mpRoomCode){const t=this.mpHostId===this.mpMyId,n=this.mpPlayers.map(i=>`<div class="stat-box" style="margin-bottom:6px;">${i.name} ${i.id===this.mpHostId?"👑":""}</div>`).join("");this.el.innerHTML=`
        <div class="menu-card">
          <h2 class="menu-title">Private Room: ${this.mpRoomCode}</h2>
          <p class="menu-sub">Share this 6-character code (${this.mpPlayers.length}/6 players)</p>
          ${n}
          ${t?'<button class="menu-btn success" id="btn-mp-start">Start Match</button>':'<p class="menu-sub">Waiting for host to start...</p>'}
          <button class="menu-btn secondary" id="btn-mp-leave">Leave Room</button>
        </div>
      `,document.getElementById("btn-mp-start")?.addEventListener("click",()=>this.mpClient?.startRoom()),document.getElementById("btn-mp-leave")?.addEventListener("click",()=>{this.mpClient?.close(),this.mpClient=null,this.mpRoomCode="",this.screen=this.isGuest?"quickplay":"home",this.render()});return}if(this.mpPlayerName||(this.mpPlayerName=this.user?.name||this.user?.email.split("@")[0]||localStorage.getItem("howzat_player_name")||""),this.mpStep==="choice"){this.el.innerHTML=`
        <div class="menu-card">
          <h2 class="menu-title">Multiplayer</h2>
          <p class="menu-sub">Enter your name, then choose Join, Create, or Online Random (max 8 private / 10 random).</p>
          ${this.mpError?`<div class="err-text">${this.mpError}</div>`:""}
          <div class="form-group">
            <label>Your Player Name (unique in room)</label>
            <input class="form-input" id="mp-player-name" maxlength="24" placeholder="Enter your name" value="${this.mpPlayerName.replace(/"/g,"&quot;")}" />
          </div>
          <div class="menu-grid" style="margin-top:8px;">
            <button class="menu-btn success" id="btn-mp-go-join" style="margin:0;">Join Room</button>
            <button class="menu-btn" id="btn-mp-go-create" style="margin:0;">Create Room</button>
          </div>
          <button class="menu-btn success" id="btn-mp-random" style="margin-top:8px;">Online Random (3 Overs · LBW &amp; Wides)</button>
          ${this.mpQueueStatus?`<div id="mp-queue-status" style="font-size:13px;color:#38bdf8;margin-top:6px;">${this.mpQueueStatus}</div>`:""}
          <div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:rgba(15,23,42,0.55);border:1px solid rgba(148,163,184,0.22);text-align:left;font-size:12px;line-height:1.45;color:#cbd5e1;">
            <div style="font-weight:800;color:#f8fafc;margin-bottom:4px;">📋 Multiplayer Rules &amp; Timers</div>
            <ul style="margin:0;padding-left:16px;">
              <li><strong>Decision (${Ns.toFixed(1)}s):</strong> &le; ${Us.toFixed(1)}s = <strong>+5 pts</strong> · &gt; ${Us.toFixed(1)}s = <strong>+3 pts</strong> · Wrong/Timeout = 0 pts</li>
              <li><strong>DRS Review:</strong> <strong>+2 pts</strong> if your call stands · <strong>-2 pts</strong> if overturned (adds <strong>+3s</strong> to over timer)</li>
              <li><strong>Over Pace:</strong> <strong>60s per over</strong> (+10s/wide) — unfinished balls are forfeited (<strong>0 pts</strong>) · <strong>3s</strong> next ball · <strong>4s</strong> between overs</li>
            </ul>
          </div>
          <button class="menu-btn secondary" id="btn-mp-back">Back</button>
        </div>
      `;const t=document.getElementById("mp-player-name");t?.addEventListener("input",()=>{this.mpPlayerName=t.value});const n=()=>{const i=(t?.value??this.mpPlayerName).trim().slice(0,24);return i?(this.mpPlayerName=i,localStorage.setItem("howzat_player_name",i),this.mpError="",!0):(this.mpError="Please enter your player name first.",this.render(),!1)};document.getElementById("btn-mp-go-join")?.addEventListener("click",()=>{n()&&(this.mpStep="join",this.render())}),document.getElementById("btn-mp-go-create")?.addEventListener("click",()=>{n()&&(this.mpStep="create",this.render())}),document.getElementById("btn-mp-random")?.addEventListener("click",async()=>{n()&&(await this.ensureMpClient(),this.mpClient?.joinRandom(this.mpPlayerName))}),document.getElementById("btn-mp-back")?.addEventListener("click",()=>{this.mpError="",this.screen="home",this.render()});return}if(this.mpStep==="join"){this.el.innerHTML=`
        <div class="menu-card">
          <h2 class="menu-title">Join Room</h2>
          <p class="menu-sub">Playing as <strong>${this.mpPlayerName}</strong></p>
          ${this.mpError?`<div class="err-text">${this.mpError}</div>`:""}
          <div class="form-group">
            <label>Room ID (4-10 characters)</label>
            <input class="form-input" id="mp-join-code" maxlength="10" placeholder="ABC123" style="text-transform:uppercase;" />
          </div>
          <button class="menu-btn success" id="btn-mp-join">Join Private Room</button>
          <button class="menu-btn secondary" id="btn-mp-step-back">Back</button>
        </div>
      `;const t=document.getElementById("mp-join-code");t?.addEventListener("input",()=>{t.value=ul(t.value)}),document.getElementById("btn-mp-join")?.addEventListener("click",async()=>{this.mpError="";const n=ul(t?.value??"");if(n.length<4||n.length>10){this.mpError="Enter a 4-10 character room ID.",this.render();return}await this.ensureMpClient(),this.mpClient?.joinRoom(n,this.mpPlayerName)}),document.getElementById("btn-mp-step-back")?.addEventListener("click",()=>{this.mpError="",this.mpStep="choice",this.render()});return}this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Create Room</h2>
        <p class="menu-sub">Playing as <strong>${this.mpPlayerName}</strong> · Max 8 players</p>
        ${this.mpError?`<div class="err-text">${this.mpError}</div>`:""}
        <div class="form-group">
          <label>Room ID (optional, 4-10 chars)</label>
          <input class="form-input" id="mp-create-code" maxlength="10" placeholder="Leave blank to auto-generate" style="text-transform:uppercase;" />
        </div>
        <div class="menu-grid">
          <select class="form-select" id="mp-mode">
            <option value="overs" ${this.mpCreateMode==="overs"?"selected":""}>Mode: Overs</option>
            <option value="time_attack" ${this.mpCreateMode==="time_attack"?"selected":""}>Mode: Time Attack</option>
          </select>
          ${this.mpCreateMode==="time_attack"?`<select class="form-select" id="mp-duration">
                  <option value="3" selected>3 Minutes</option><option value="5">5 Minutes</option>
                </select>`:`<select class="form-select" id="mp-overs">
                  <option value="1">1 Over</option><option value="3" selected>3 Overs</option><option value="5">5 Overs</option>
                </select>`}
          <select class="form-select" id="mp-format">
            <option value="test">Test</option><option value="limited">Limited</option>
          </select>
          <select class="form-select" id="mp-pitch">
            <option value="flat">Flat</option><option value="green">Green</option><option value="dusty">Dusty</option><option value="bouncy">Bouncy</option>
          </select>
          <select class="form-select" id="mp-cond">
            <option value="day">Day</option><option value="night">Night</option><option value="overcast">Overcast</option>
          </select>
          <select class="form-select" id="mp-calls">
            <option value="lbw_wides" selected>LBW and Wides</option><option value="lbw_only">LBW Only</option>
          </select>
          <select class="form-select" id="mp-cam">
            <option value="fpv">Umpire FPV</option><option value="broadcast">Broadcast</option><option value="keeper">Keeper</option>
          </select>
        </div>
        ${this.mpCreateMode==="time_attack"?'<p class="menu-sub" style="margin:6px 0 0;font-size:11.5px;opacity:0.85;">Score the most points in the window · Same overs &amp; bowlers for all · 0.5x replay · Manual Next · Fixed clock (no bonus time for DRS/wides) · Wrong = 0 pts, DRS overturned = -2 pts, DRS stands = +2 pts.</p>':'<p class="menu-sub" style="margin:6px 0 0;font-size:11.5px;opacity:0.85;">Same fixed overs for all · 60s per over (+10s/wide, +3s/DRS) · Unfinished balls = 0 pts · 0.4x replay · 3s auto next · 4s break between overs · Wrong = 0 pts, DRS overturned = -2 pts, DRS stands = +2 pts.</p>'}
        <button class="menu-btn" id="btn-mp-create">Create Room</button>
        <button class="menu-btn secondary" id="btn-mp-step-back">Back</button>
      </div>
    `;const e=document.getElementById("mp-create-code");e?.addEventListener("input",()=>{e.value=ul(e.value)}),document.getElementById("mp-mode")?.addEventListener("change",t=>{this.mpCreateMode=t.target.value==="time_attack"?"time_attack":"overs",this.render()}),document.getElementById("btn-mp-create")?.addEventListener("click",async()=>{this.mpError="";const t=ul(e?.value??"");if(t&&!/^[A-Z0-9]{4,10}$/.test(t)){this.mpError="Room ID must be 4-10 letters or numbers.",this.render();return}await this.ensureMpClient();const n=this.mpCreateMode,i={conditions:document.getElementById("mp-cond").value,pitch:document.getElementById("mp-pitch").value,format:document.getElementById("mp-format").value,overs:n==="time_attack"?3:Number(document.getElementById("mp-overs").value),camera:document.getElementById("mp-cam").value,callMode:document.getElementById("mp-calls").value,mode:n,durationMin:n==="time_attack"?Number(document.getElementById("mp-duration").value):void 0};this.mpClient?.createRoom(i,this.mpPlayerName,t||void 0)}),document.getElementById("btn-mp-step-back")?.addEventListener("click",()=>{this.mpError="",this.mpClient?.cancelRandom(),this.mpStep="choice",this.render()})}async renderLeaderboard(e="daily",t="green"){const n=["green","dusty","bouncy","flat"],i={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#bfa373"};this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">🏆 Top 10 Streaks</h2>
        <div class="lb-seg">
          <button class="lb-seg-btn ${e==="daily"?"active":""}" data-lb="daily">Daily</button>
          <button class="lb-seg-btn ${e==="weekly"?"active":""}" data-lb="weekly">Weekly</button>
          <button class="lb-seg-btn ${e==="monthly"?"active":""}" data-lb="monthly">Monthly</button>
          <button class="lb-seg-btn ${e==="all"?"active":""}" data-lb="all">All Time</button>
        </div>
        <div class="pitch-chips">
          ${n.map(o=>`<button class="pitch-chip ${t===o?"active":""}" data-lbp="${o}">
                  <span class="pitch-dot" style="background:${i[o]}"></span>${o}
                </button>`).join("")}
        </div>
        <div id="lb-rows" style="font-size:13px;min-height:120px;max-height:48vh;overflow:auto;">Loading...</div>
        <button class="menu-btn secondary" id="btn-lb-back">Back</button>
      </div>
    `,this.el.querySelectorAll("[data-lb]").forEach(o=>{o.addEventListener("click",()=>{this.renderLeaderboard(o.getAttribute("data-lb"),t)})}),this.el.querySelectorAll("[data-lbp]").forEach(o=>{o.addEventListener("click",()=>{this.renderLeaderboard(e,o.getAttribute("data-lbp"))})}),document.getElementById("btn-lb-back")?.addEventListener("click",()=>{this.screen="home",this.render()});const r=document.getElementById("lb-rows");if(r)try{const o=await un.getStreakLeaderboard(e,t);if(o.entries.length===0){const a=e==="all"?"all time":e;r.innerHTML=`<div style="opacity:0.75;padding:12px 0;">No ${t}-pitch streaks for ${a} yet.</div>`}else{const a=e==="all",l=a?"24px 1fr 44px 48px 38px 38px":"34px 1fr 64px 64px",c=a?"4px":"6px";r.innerHTML=`
          <div style="display:grid;grid-template-columns:${l};gap:${c};font-size:11px;font-weight:800;opacity:0.7;padding:4px 8px;">
            <span>#</span><span>Name</span><span style="text-align:right;">${a?"Strk":"Streak"}</span><span style="text-align:right;">${a?"Pts":"Points"}</span>${a?'<span style="text-align:right;">Lives</span><span style="text-align:right;">Days</span>':""}
          </div>
          ${o.entries.map((h,u)=>{const d=h.isMine?"background:rgba(250,204,21,0.28);border-color:#eab308;":"";return`<div class="stat-box" style="display:grid;grid-template-columns:${l};gap:${c};align-items:center;margin-bottom:4px;padding:6px 8px;${d}">
                  <span>#${u+1}</span>
                  <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${h.name}${h.isGuest?" (G)":""}</strong>
                  <span style="text-align:right;">${h.streak}</span>
                  <span style="text-align:right;">${h.points}</span>
                  ${a?`<span style="text-align:right;opacity:0.85;">${h.lives_burnt??"-"}</span><span style="text-align:right;opacity:0.85;">${qu(h.createdAt)}</span>`:""}
                </div>`}).join("")}
          ${Om(o.myBest??null,e,t)}
        `}}catch{r.innerHTML='<div style="opacity:0.75;padding:12px 0;">Could not reach server leaderboard.</div>'}}}function fp(s,e,t,n,i,r){s.beginPath(),s.moveTo(e+r,t),s.arcTo(e+n,t,e+n,t+i,r),s.arcTo(e+n,t+i,e,t+i,r),s.arcTo(e,t+i,e,t,r),s.arcTo(e,t,e+n,t,r),s.closePath()}async function dw(s){const n=document.createElement("canvas");n.width=720,n.height=320;const i=n.getContext("2d");if(!i)return null;const r=i.createLinearGradient(0,0,720,320);r.addColorStop(0,"#0f172a"),r.addColorStop(.55,"#064e3b"),r.addColorStop(1,"#0f172a"),i.fillStyle=r,i.fillRect(0,0,720,320),i.strokeStyle="rgba(250, 204, 21, 0.55)",i.lineWidth=4,fp(i,14,14,692,292,22),i.stroke(),i.fillStyle="#facc15",i.font="800 22px system-ui, -apple-system, sans-serif",i.textAlign="left",i.fillText("🏏 HOWZAT UMPIRE",42,62);const o=s.pitch.charAt(0).toUpperCase()+s.pitch.slice(1),a=s.mode==="daily"?`DAILY · ${s.dateKey??""}`:`STREAK · ${o.toUpperCase()} PITCH`;i.font="700 16px system-ui, -apple-system, sans-serif";const l=i.measureText(a).width+28;i.fillStyle="rgba(255, 255, 255, 0.14)",fp(i,678-l,38,l,34,17),i.fill(),i.fillStyle="#e2e8f0",i.textAlign="center",i.fillText(a,678-l/2,60),i.textAlign="left",i.fillStyle="#cbd5e1",i.font="700 18px system-ui, -apple-system, sans-serif",i.fillText(`👤 ${s.playerName}   •   📅 ${s.dateLabel}`,42,98);const c=s.ballsJudged>0?Math.round(s.correctCount/s.ballsJudged*100):0;i.textAlign="left",s.mode==="daily"?(i.fillStyle=s.dailyCompleted?"#4ade80":"#f87171",i.font="900 38px system-ui, -apple-system, sans-serif",i.fillText(s.dailyCompleted?"CHALLENGE COMPLETED!":"CHALLENGE FAILED",42,154),i.fillStyle="#ffffff",i.font="700 24px system-ui, -apple-system, sans-serif",i.fillText(`Accuracy: ${s.correctCount}/${s.ballsJudged} (${c}%)   •   Points: ${s.points}`,42,200)):(i.fillStyle="#ffffff",i.font="900 44px system-ui, -apple-system, sans-serif",i.fillText(`🔥 STREAK: ${s.streak}`,42,158),i.fillStyle="#cbd5e1",i.font="700 24px system-ui, -apple-system, sans-serif",i.fillText(`Points: ${s.points}   •   Lives Burnt: ${s.livesBurnt}`,42,202)),i.strokeStyle="rgba(255, 255, 255, 0.16)",i.lineWidth=2,i.beginPath(),i.moveTo(42,232),i.lineTo(678,232),i.stroke();const h=s.mode==="streak"?"Can you beat my streak?  •  Howzat Umpire":"Can you beat my call?  •  Howzat Umpire";return i.fillStyle="#94a3b8",i.font="600 15px system-ui, -apple-system, sans-serif",i.textAlign="left",i.fillText(h,42,286),i.fillStyle="#94a3b8",i.font="600 12px system-ui, -apple-system, sans-serif",i.textAlign="right",i.fillText("Official Call by",678,264),i.fillStyle="#fde68a",i.font='italic 700 26px "Brush Script MT", "Segoe Script", "Snell Roundhand", cursive',i.fillText("Siddu",678,290),new Promise(u=>n.toBlob(d=>u(d),"image/png"))}const fw=document.getElementById("game-canvas"),pw=document.getElementById("hud");let Ol={masterVol:.8,crowdVol:.75,sfxVol:.7,muted:!1,quality:"auto",showFps:!0},Ne={conditions:"day",pitch:"flat",format:"test",overs:1,difficulty:"realistic",camera:"fpv"},nn=null,le=null,hu="Umpire",ri=!1,Fl=!1,kt=0,uu=0,Rr=null,cs=null,Rt=0,En=0,hs=!1,rn=0,Cr=0,Nt=0,Ln=0,Os=!1,Kr=0,_r=0,Yr=!1,jr=!1,Bl=0,us=!1,Jl=!1,Fs=!1,Qo=!1,bn="daily",Ui="green",ns=[],Ds=null,gr=null,du=!1,Fi=!1,Ni=!1,yi=Math.floor(Date.now()%1e6),Pt=1,Bt=0,Hn=ya(Nn(yi,Pt)),gn=Hl(),Lr=null,Dn=null,St=null,fa="",dt=!1,wn="overs",is=0,mi=!1,ci=null;const mw=3;let fu=0,zl=0,pa=!1;function zm(s){const e=Math.max(0,Math.ceil(s/1e3)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}function Cs(){window.clearInterval(zl),zl=0,pa=!1}function Vm(){if(wn==="time_attack")return mi?"Final standings":"Next";const s=Zr>=Ne.overs*6;if(pa)return"Waiting for the other umpires…";const e=Math.max(0,Math.ceil((fu-performance.now())/1e3));return`${s?"Final standings":"Bowl next"} (${e}s)`}function gw(){Cs(),wn!=="time_attack"&&(fu=performance.now()+mw*1e3,zl=window.setInterval(()=>{if(performance.now()>=fu){Hm();return}const s=document.getElementById("btn-mp-next");s&&(s.textContent=Vm())},200))}function Hm(){if(!(pa||!ci)){if(wn==="time_attack"&&mi){mi=!1,window.clearInterval(os),os=0,ce="match_over",Je();return}window.clearInterval(zl),wn!=="time_attack"&&(pa=!0),ci.sendReadyNext(Zr),Je()}}let Ls=[],Pr=[],Zr=0,pu=!1,mu=!1,Jr=[],Ft=null,Vo=0,ma="",ga="",No=!1,dl=!1,Pn=0,os=0,br=0,Gm=0,Wm=0,zn=0,Ir=[],pp="result",ce="ready",Qr=0,gu=0,va=0;function Dr(){cancelAnimationFrame(gu),window.clearTimeout(va),va=0}let $m="",vu="60 fps (auto)",Xm=!1,yu=3;const lt=new C0,qm=new zS(Ol.quality,s=>{yt.applyQuality(s)}),yt=new Ul(fw,qm,{onAppeal:s=>{ce==="bowling"&&(ce="appeal",Je(s>.5?"HOWZAT!!":"HOWZAT!"))},onBallDead:()=>{to&&(Nr=to.speedKmh),(ce==="bowling"||ce==="appeal")&&(ce="deciding",Qr=performance.now(),yu=3,yw())},onContextLost:s=>{Xm=s,Je()},onFpsUpdate:(s,e)=>{vu=`${s} fps (${e})`;const t=document.getElementById("fps-meter");t&&(t.textContent=vu)},onResultOrbitStart:()=>{ce==="match_over"&&Ne.streakMode&&Nt>0&&!Qo||(Ni=!0,Je())}},lt),on=new uw({onStartQuickPlay:s=>{lt.unlock(),dt=!1,nn=null,le=null,localStorage.removeItem(qr),cs=null,Ps(s)},onResumeStreak:s=>{lt.unlock(),dt=!1,nn=null,le=null,localStorage.removeItem(qr),cs=null,Ps(s.settings,s.seed),Jl=!0,Pt=s.over,Bt=s.ballInOver,kt=s.points,rn=s.correct,Rt=s.ballsJudged,En=s.legalBallsJudged,Nt=s.currentStreak,_r=s.multiplierStreak,Ln=s.streakLives,Os=s.streakLifeBurned,Kr=s.livesBurntCount??(s.streakLifeBurned?1:0),us=s.streak10Shown,gn={...s.drsState},Fi=!1,ce="ready",Je()},onStartDailyChallenge:(s,e)=>{lt.unlock(),dt=!1,nn=null,le=s,hu=e,ri=!1,Fl=!1;const t=Math.max(1,Math.ceil(s.maxBalls/6));Ps({conditions:s.conditions,pitch:s.pitch,format:s.format,overs:t,difficulty:"realistic",camera:s.cameraLock??"fpv",callMode:s.callMode,streakMode:s.streakMode,testDay:s.testDay,ballAge:s.ballAge}),s.streakMode&&s.drsLivesEnabled&&(us=!0)},onStartCareerMatch:(s,e)=>{lt.unlock(),dt=!1,nn=s;const t=on.getCareerSave();if(e&&t?.activeMatch){const n=t.activeMatch;yi=n.seed,Pt=n.over,Bt=n.ballInOver,kt=n.points,rn=n.correct,Rt=n.ballsJudged,gn={battingReviews:n.battingReviews,fieldingReviews:n.fieldingReviews},Hn=ya(Nn(yi,Pt)),Ne={conditions:s.conditions,pitch:s.pitch,format:s.format,overs:s.overs,difficulty:s.difficulty,camera:"fpv"},ce="ready",yt.applyMatchEnvironment(Ne.conditions,Ne.pitch,Ne.format),yt.setCameraView("fpv"),Je()}else Ps({conditions:s.conditions,pitch:s.pitch,format:s.format,overs:s.overs,difficulty:s.difficulty,camera:"fpv"})},onEnterMultiplayerLobby:(s,e)=>{lt.unlock(),dt=!0,wn=e.settings.mode==="time_attack"?"time_attack":"overs",is=0,mi=!1,ci=s,Ft=e,ma=e.code,ga=e.myId,Ls=e.players,Pr=e.players,pu=!0,mu=e.hostId===e.myId,Ne={conditions:e.settings.conditions,pitch:e.settings.pitch,format:e.settings.format,overs:e.settings.overs,difficulty:"realistic",camera:e.settings.camera,callMode:e.settings.callMode??"lbw_wides"},yt.applyMatchEnvironment(Ne.conditions,Ne.pitch,Ne.format),yt.setCameraView(Ne.camera),ce="mp_lobby",window.clearInterval(Vo),Vo=window.setInterval(()=>{ce==="mp_lobby"?Je():window.clearInterval(Vo)},1e3),Je()},onStartMultiplayerMatch:(s,e,t,n,i)=>{window.clearInterval(Vo),window.clearInterval(zn),zn=0,br=0,Cs(),Zr=0,Pn=0,wn=e.mode==="time_attack"?"time_attack":"overs",is=0,mi=!1,Ft?.code&&(ma=Ft.code),ga=on.getMpMyId(),Ft=null,lt.unlock(),dt=!0,ci=s,Ls=t,Pr=t,pu=n,mu=i,Jr=[],nn=null,Ps({conditions:e.conditions,pitch:e.pitch,format:e.format,overs:e.overs,difficulty:"realistic",camera:e.camera,callMode:e.callMode??"lbw_wides"}),s.onMessage=r=>{const o=String(r.type??"");if(o==="ball_start"){if(wn==="time_attack"&&mi)return;if(Cs(),window.clearInterval(zn),zn=0,br=0,Dr(),Pn=Number(r.overDeadlineAt??Pn),typeof r.matchDeadlineAt=="number"&&r.matchDeadlineAt>0){const l=typeof r.serverNow=="number"?r.serverNow-Date.now():0;is=r.matchDeadlineAt-l}!os&&(wn==="time_attack"?is>0:Pn>0)&&(os=window.setInterval(()=>{if(dt&&ce!=="match_over"&&ce!=="mp_lobby")if(wn==="time_attack"){const l=document.getElementById("mp-time-rem");l&&(l.textContent=zm(is-Date.now()))}else{const l=document.getElementById("mp-over-rem"),c=Math.max(0,Math.ceil((Pn-Date.now())/1e3));l&&(l.textContent=`${c}s`),ce==="mp_waiting_over"&&Je()}},250)),Zr=Number(r.ballIndex),Pt=Number(r.over),Bt=Number(r.ballInOver),Bt===1&&Pt>1&&(gn=Hl()),Lr=null,fa=r.switchNotice?`Bowler switches to ${r.bowlingSide} the wicket!`:"";const a=Mp({seed:Number(r.ballSeed),bowler:r.bowler,bowlingSide:r.bowlingSide,batsmanHand:r.batsmanHand,conditions:Ne.conditions,pitch:Ne.pitch,format:Ne.format,difficulty:"realistic",forcedTarget:r.target??void 0,callMode:r.callMode??Ne.callMode??"lbw_wides"});Dn=a.params,to=xp(a.params,a.simulation),Bt===1&&(Ir=[],fa=`Over ${Pt}: ${a.params.bowler.name} — ${bu(a.params.bowler)}, ${a.params.bowlingSide} the wicket`),Km(a.params,a.simulation),St=a.verdict,ce="bowling",Je(),yt.startDelivery(Dn,a.simulation)}else if(o==="waiting_over")Cs(),Pn=Number(r.overDeadlineAt??Pn),ce="mp_waiting_over",Je();else if(o==="over_ended"){Cs(),Dr(),(ce==="bowling"||ce==="appeal"||ce==="deciding"||ce==="replay")&&yt.abortToIdle();const a=typeof r.serverNow=="number"?r.serverNow-Date.now():0;Gm=Number(r.completedOver??Pt),Wm=Number(r.nextOver??Pt+1),br=(typeof r.nextOverAt=="number"?r.nextOverAt:Date.now()+4e3)-a,ce="mp_over_break",window.clearInterval(zn),zn=window.setInterval(()=>{ce==="mp_over_break"?Je():(window.clearInterval(zn),zn=0)},250),Je()}else if(o==="over_deadline"||o==="your_ball_outcome")typeof r.overDeadlineAt=="number"&&r.overDeadlineAt>Pn&&(Pn=r.overDeadlineAt);else if(o==="leaderboard")Ls=r.players??Ls,ce!=="drs_intro"&&ce!=="replay"&&(Pr=Ls,Je());else if(o==="match_end"){if(Cs(),window.clearInterval(os),window.clearInterval(zn),os=0,zn=0,br=0,Jr=r.standings??[],wn==="time_attack"&&(ce==="drs_intro"||ce==="replay")){mi=!0,Je();return}wn==="time_attack"&&(ce==="bowling"||ce==="appeal"||ce==="deciding")&&(Dr(),yt.abortToIdle()),mi=!1,ce="match_over",Je()}}},onSettingsChange:s=>{Ol=s,lt.setVolumes(s.masterVol,s.crowdVol,s.sfxVol,s.muted),qm.setSetting(s.quality),Je()}},Ol);function Ps(s,e){kl.setKeepAwake(!0),Ne=s,yi=e??Math.floor(Date.now()%1e6),Pt=1,Bt=0,kt=0,cs=null,Rt=0,En=0,hs=!1,rn=0,Cr=0,Nt=0,Ln=0,Os=!1,Kr=0,_r=0,Yr=!1,jr=!1,us=!1,Jl=!1,Fs=!1,window.clearTimeout(Bl),Qo=!1,bn="daily",Ui=s.pitch,ns=[],Ds=null,gr=null,gn=Hl(),Nr=null,Hn=ya(Nn(yi,Pt)),Fi=!dt,Ni=!1,yt.setResultOrbitEnabled(!dt),ce="ready",yt.applyMatchEnvironment(s.conditions,s.pitch,s.format),yt.setCameraView(s.camera),Je()}function Vl(){le=null,ri=!1,localStorage.removeItem(qr),cs=null,Fi=!1,Yr=!1,jr=!1,us=!1,Jl=!1,Fs=!1,window.clearTimeout(Bl),window.clearInterval(Vo),window.clearInterval(os),window.clearInterval(zn),os=0,zn=0,br=0,Pn=0,ma="",ga="",Ft=null,Dr(),Cs(),dt&&(ci?.close(),ci=null,dt=!1,wn="overs",is=0,mi=!1),yt.abortToIdle(),ce="ready",kl.setKeepAwake(!1),on.show("home")}function vw(){lt.unlock(),lt.playUiClick();let s="";if(ce!=="match_over"&&(s=dt?"Leave this multiplayer match and go to the home screen?":nn?"Go to the home screen? Career progress is saved up to the last completed ball.":"Go to the home screen? This Quick Play match will end."),s){const e=performance.now();yt.setPaused(!0);const t=confirm(s);if(yt.setPaused(!1),Qr+=performance.now()-e,!t){if(ce==="deciding"){const n=Math.max(0,eo()*1e3-(performance.now()-Qr));window.clearTimeout(va),va=window.setTimeout(()=>{ce==="deciding"&&Kn(null,eo())},n)}return}}Vl()}function eo(){return le?.decisionLimitSec?le.decisionLimitSec:Ne.streakMode&&Os?1.5:Ns}function yw(){Fi=!1,Dr();const s=eo(),e=s<=1.5?1:1.5;va=window.setTimeout(()=>{ce==="deciding"&&Kn(null,s)},s*1e3);const t=()=>{if(ce!=="deciding")return;const n=(performance.now()-Qr)/1e3,i=Math.max(0,s-n);if(i<=0){Kn(null,s);return}const r=document.getElementById("timer-val"),o=document.getElementById("timer-ring");r&&(r.textContent=i.toFixed(1)),yt.updateScoreboard(Ym(),kt,i,Nr),o&&o.classList.toggle("urgent",i<=e),i<=e&&Math.ceil(i)<yu&&(yu=Math.ceil(i),lt.playTimerTick()),gu=requestAnimationFrame(t)};Je(),gu=requestAnimationFrame(t)}function xw(){Fi=!1,Ni=!1,lt.unlock(),lt.playUiClick();const s=!!(le&&!Ne.streakMode),e=s?le.maxBalls:Ne.overs*6,t=s?Rt:En;if(!Ne.streakMode&&t>=e){ce="match_over",Je();return}if(Bt>=6&&!hs&&ce==="result"){ce="ready",yt.clearOverSummary(),Je();return}const n=hs;hs=!1,n||Bt++,Bt>6&&(Pt++,Bt=1,Hn=ya(Nn(yi,Pt)),gn=Hl()),Bt===1&&!n&&(Ir=[]),Lr=null;const r=Hn.switchAtBall!==null&&Bt>=Hn.switchAtBall?Hn.initialSide==="over"?"around":"over":Hn.initialSide;fa=n?s?"Wide — counts toward ball limit!":"Wide — extra ball to be bowled!":Hn.switchAtBall===Bt?`Bowler switches to ${r} the wicket!`:"";let o=Hn.bowler;if(le&&(le.bowlerFilter!=="all"||le.bowlerArmFilter)){const c=bp.filter(h=>!(le.bowlerFilter==="spin"&&!h.isSpinner||le.bowlerFilter==="seam"&&h.isSpinner||le.bowlerArmFilter&&h.arm!==le.bowlerArmFilter));c.length>0&&(o=c[(Pt+Bt)%c.length])}const a=Nn(yi,Pt,Bt,Rt),l=Mp({seed:a,bowler:o,bowlingSide:r,batsmanHand:Hn.batsmanHand,conditions:Ne.conditions,pitch:Ne.pitch,format:Ne.format,difficulty:Ne.difficulty,forcedTarget:b0(Hn,Bt,Ne.difficulty),callMode:Ne.callMode??"lbw_only",tighterCalls:!!(Ne.streakMode&&Nt>=10),testDay:Ne.testDay,ballAge:Ne.ballAge});Dn=l.params,to=xp(l.params,l.simulation),Km(l.params,l.simulation),St=l.verdict,ce="bowling",Je(),yt.startDelivery(Dn,l.simulation)}async function _w(s,e,t,n,i){if(!(!on.getUser()||!St))try{if(await un.recordBallStat({correct:s,points:e,decisionTime:t,truth:St.truth,overturned:n,pitch:Ne.pitch,conditions:Ne.conditions,matchCompleted:i,matchPoints:kt}),nn){const r=on.getCareerSave()??i0();if(i){if((Rt>0?Math.round(rn/Rt*100):0)>=nn.requiredAccuracy&&!r.completedAssignments.includes(nn.id)){r.completedAssignments.push(nn.id),r.umpireRating+=50;const l=["Club","Domestic","International","Elite Panel"];fl.filter(h=>h.tier===nn.tier&&r.completedAssignments.includes(h.id)).length>=4&&r.tierIndex<l.length-1&&r.tierIndex++,r.unlockedVenues.includes(nn.venue)||r.unlockedVenues.push(nn.venue)}r.activeMatch=null}else r.activeMatch={assignmentId:nn.id,seed:yi,over:Pt,ballInOver:Bt,points:kt,correct:rn,ballsJudged:Rt,battingReviews:gn.battingReviews,fieldingReviews:gn.fieldingReviews};on.setCareerSave(r),await un.saveCareer(r)}}catch(r){console.warn("Persist error:",r)}}function Kn(s,e){if(ce!=="deciding"||!St||!Dn)return;Dr();const t=eo(),n=e!==void 0?e:(performance.now()-Qr)/1e3;if(e===void 0&&n>t+.05){Kn(null,t);return}const i=Math.min(t,Math.max(0,n));cs={drsLeft:Math.min(gn.battingReviews,gn.fieldingReviews),lives:Ln,lifeBurned:Os,fastCorrect:Cr,legalBalls:En};const o=Ne.streakMode&&!le?.drsLivesEnabled&&Pt===2&&Bt<=3&&Nt<10?{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:gn}:f0({seed:Dn.seed,decision:s,verdict:St,drsState:gn,maxMargin:Ne.streakMode&&Ln>0?.05:void 0});gn=o.nextDrsState,Lr=o;const a=A0(s,i,St.truth,o);Rt++,St.truth==="WIDE"?hs=!0:(hs=!1,En++);let l=a.points,c=!1,h=!1,u=!1;if(a.correct)rn++,i<=Us&&Cr++,Ne.streakMode&&(Nt++,_r++,l=R0(a.points,_r),(le?le.drsLivesEnabled:Nt>=10)&&Ln<1&&o.reviewed&&o.banner==="Decision stands"&&(Ln++,c=!0),!le&&!us&&Nt>=10&&(us=!0,u=!0));else if(Ne.streakMode)if(Ln>0&&!o.overturned)Ln--,Os=!0,Kr++,_r=0,h=!0,l=-10;else{const b=`howzat_guest_best_streak_${Ne.pitch}`,I=Number(localStorage.getItem(b)||"0");Nt>I&&localStorage.setItem(b,String(Nt))}const d=kt;kt=Math.max(0,kt+l),uu=kt-d,Rr=a.correct;const f=!!(le&&!Ne.streakMode),p=le?le.maxBalls:Ne.overs*6,v=f?Rt:En;let g=Ne.streakMode?!a.correct&&!h:v>=p;if(le){const b=Rt-rn,I=le.maxWrong!==void 0&&b>le.maxWrong,O=!!(le.failOnOverturnedDrs&&o.overturned),P=!I&&!O&&(le.goalType==="points"?kt>=le.goalValue:le.goalType==="streak"?Nt>=le.goalValue:le.goalType==="fastCalls"?Cr>=le.goalValue:rn>=le.goalValue);if(I||O)ri=!1,g=!0;else if(P&&(ri=!0,g=!0,!Fl)){Fl=!0;const k=on.getUser()?.id??null;localStorage.setItem(cu(le.dateKey,k),"1"),localStorage.setItem(Fm(le.dateKey,k),JSON.stringify({name:hu,points:kt,streak:Nt,ballsJudged:Rt,completedAt:new Date().toISOString()})),un.submitDailyCompletion({dateKey:le.dateKey,clientId:ks(),name:hu,points:kt,streak:Nt,ballsJudged:Rt,isGuest:!on.getUser()})}}if(!le&&!dt&&Ne.streakMode){if(g)localStorage.removeItem(qr),cs=null;else if(!Jl&&Nt>=Ku)try{const b={settings:Ne,seed:yi,over:Pt,ballInOver:Bt,points:kt,correct:rn,ballsJudged:Rt,legalBallsJudged:En,currentStreak:Nt,multiplierStreak:_r,streakLives:Ln,streakLifeBurned:Os,livesBurntCount:Kr,streak10Shown:us,drsState:gn};localStorage.setItem(qr,JSON.stringify({...b,sig:Bm(b)}))}catch{}}dt&&ci?ci.sendDecision(Zr,s,i):_w(a.correct,l,i,o.overturned,g),Ne.streakMode&&g&&Nt===0&&Sl(bn,Ui);const m=a.timedOut?`TIME OUT (${l} pts)`:o.overturned?`OVERTURNED BY DRS (${l} pts)`:a.correct?`CORRECT (+${l} pts${a.reviewAdjust>0?`, incl. +${a.reviewAdjust} review stood`:""})`:`WRONG (${l} pts)`,_=St.pitching==="outside_leg"?"drs-green":"drs-red",x=St.impact==="in_line"||St.impact==="outside_off"&&!St.shotOffered?"drs-red":St.impact==="umpires_call"?"drs-amber":"drs-green",y=St.wickets==="hitting"?"drs-red":St.wickets==="umpires_call"?"drs-amber":"drs-green",E=b=>b.replace("_"," ").toUpperCase(),S=St.impact==="outside_off"&&!St.shotOffered?"NO SHOT · OFF":E(St.impact),T=o.reviewed?`
      <div class="drs-panels">
        <div class="drs-panel ${_}">
          <div class="drs-panel-label">Pitching</div>
          <div class="drs-panel-val">${E(St.pitching)}</div>
        </div>
        <div class="drs-panel ${x}">
          <div class="drs-panel-label">Impact</div>
          <div class="drs-panel-val">${S}</div>
        </div>
        <div class="drs-panel ${y}">
          <div class="drs-panel-label">Wickets</div>
          <div class="drs-panel-val">${E(St.wickets)}</div>
        </div>
      </div>
      <div style="margin-top:4px;font-weight:800;font-size:16px;color:#b45309;">${o.banner}</div>
    `:"",C=c?`<div style="font-size:13px;font-weight:800;color:#15803d;margin-top:4px;">❤️ +1 Life Earned via DRS! (${Ln} ${Ln===1?"life":"lives"})</div>`:h?`<div style="font-size:13px;font-weight:800;color:#b45309;margin-top:4px;">💔 Life Burned! (${l} pts · ${Ln} left · 1.5s timer active · Points multiplier reset to 1x)</div>`:"";$m=`
    <div class="result-card">
      <div style="font-size:20px;font-weight:800;margin-bottom:6px;color:${a.correct?"#15803d":"#b91c1c"}">${m}</div>
      <div style="font-size:14px;opacity:0.9;margin-bottom:6px;">${St.reason}</div>
      <div style="font-size:12px;opacity:0.75;">Decision time: ${i.toFixed(2)}s</div>
      ${C}
      ${xu()}
      ${T}
    </div>
  `;const M=()=>{ce!=="drs_intro"&&ce!=="deciding"||(ce="replay",Je(),yt.startReplay(St,()=>{uu=0,Rr=null,cs=null,lt.playResultStinger(a.correct),dt?(ce="result",Pr=mi&&Jr.length>0?Jr:Ls,ci?.sendReplayDone(Zr),gw(),Je()):(ce=g?"match_over":"result",(c||h)&&ce==="result"?(Yr=c,jr=h,window.clearTimeout(Bl),Bl=window.setTimeout(()=>{Yr=!1,jr=!1,u&&ce==="result"&&(Fs=!0),ce==="result"&&Je()},1300)):u&&ce==="result"&&(Fs=!0),Je())},dt&&wn==="time_attack"?.5:.4))};o.reviewed?(ce="drs_intro",Je(),setTimeout(M,1200)):M()}let to=null,Nr=null;function xu(){if(!to)return"";const s=to,e=s.fullToss?`${s.airLabel} ${sc(s.airDeg)} (full toss)`:`${s.airLabel} ${sc(s.airDeg)}`,t=s.fullToss?"":` · ${s.pitchLabel} ${sc(s.pitchDeg)} · Bounce ${s.bounceDeg.toFixed(1)}°`;return`<div class="delivery-stats">${Dn?.variation?`${Dn.variation} · ${Dn.lengthLabel??""} · `:""}${s.speedKmh.toFixed(1)} km/h · ${e}${t}</div>`}function Km(s,e){Ir.push({samples:e.samples.filter(t=>t.t<=e.impactTime+1e-4),label:`${s.variation??"Ball"} · ${s.lengthLabel??""}`})}const mp=["#f8fafc","#facc15","#38bdf8","#f472b6","#4ade80","#fb923c"];function _u(){const s=!!(le&&!Ne.streakMode),e=s?le.maxBalls:Ne.overs*6,t=s?Rt:En;return!Ne.streakMode&&t>=e?null:Bt===0?{over:Pt,plan:Hn}:Bt>=6&&!hs?{over:Pt+1,plan:ya(Nn(yi,Pt+1))}:null}async function Sl(s=bn,e=Ui){bn=s,Ui=e,du=!0,Je();try{const t=await un.getStreakLeaderboard(s,e);ns=t.entries,Ds=t.myBest??null}catch{ns=[],Ds=null}du=!1,Je()}const gp="https://howzat-umpire-sid.cloud.run/";function bw(){const s=Rt>0?Math.round(rn/Rt*100):0;if(le){const t=ri?"🎉 Completed":"❌ Failed";return` ${gp}
🏏 Howzat Daily (${le.dateKey})
${t} · ${rn}/${Rt} (${s}%) · ${kt} pts`}const e=Ne.pitch.charAt(0).toUpperCase()+Ne.pitch.slice(1);return` ${gp}
🏏 Howzat Streak (${e} Pitch)
🔥 Streak: ${Nt} · ${kt} pts`}function Mw(){const s=_u();if(!s)return"";const e=s.plan.bowler,t=s.plan.batsmanHand==="right"?"right-handed":"left-handed";return`<div class="over-intro">
    <div class="over-intro-k">Over ${s.over}</div>
    <div class="over-intro-name">${e.name}</div>
    <div class="over-intro-type">${bu(e)}</div>
    <div class="over-intro-sub">${s.plan.initialSide} the wicket · to a ${t} batsman</div>
  </div>`}function Ym(){const s=ce==="drs_intro"||ce==="replay",e=s&&!hs?Math.max(0,En-1):En,t=Math.floor(e/6),n=e%6;if(le&&!Ne.streakMode){const i=s&&Rr!==null?Math.max(0,Rt-1):Rt,r=Math.max(0,i-e);if(r>0)return`${t}.${n} + ${r}w`}return`${t}.${n}`}function Sw(){if(le){const n=le.bowlerFilter==="spin"?"Spinners only":le.bowlerFilter==="seam"?"Seamers only":"All bowlers",i=le.bowlerArmFilter?`${le.bowlerArmFilter==="left"?"Left-arm":"Right-arm"} · ${n}`:n,r=le.decisionLimitSec??Ns,o=le.testDay?` · Day ${le.testDay}`:"",a=le.ballAge?` · ${le.ballAge.toUpperCase()} ball`:"",l=le.cameraLock?`<li><strong>Camera View:</strong> Locked to <strong>${le.cameraLock.toUpperCase()}</strong> view.</li>`:"",c=le.maxWrong!==void 0?`<li><strong>Mistake Limit:</strong> Max <strong>${le.maxWrong}</strong> wrong call${le.maxWrong===1?"":"s"} allowed.</li>`:"",h=le.failOnOverturnedDrs?"<li><strong>DRS Rule:</strong> Any overturned DRS ends the challenge immediately.</li>":"",u=le.streakMode?le.drsLivesEnabled?"<li><strong>DRS Lives:</strong> Unlocked from Ball 1 — successful DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max 1). Overturned DRS ends the challenge.</li>":"<li><strong>Sudden Death:</strong> No DRS lives — one wrong call or overturned DRS ends the challenge.</li>":"";return`
      <div class="result-card" style="max-width:340px;text-align:left;pointer-events:auto;">
        <div style="font-size:18px;font-weight:900;margin-bottom:6px;text-align:center;">${Ml} Daily: ${le.title}</div>
        <ul style="margin:0 0 10px 18px;padding:0;font-size:13px;line-height:1.45;">
          <li><strong>Today's Goal:</strong> ${le.description}</li>
          <li><strong>Conditions:</strong> ${le.pitch.toUpperCase()} pitch · ${le.conditions.toUpperCase()} · ${i}${o}${a}</li>
          <li><strong>${le.goalType==="streak"?"Timer":"Limit"}:</strong> ${le.goalType==="streak"?"":`${le.maxBalls} balls (incl. wides) · `}<strong>${r.toFixed(1)}s</strong> per decision</li>
          ${l}
          ${c}
          ${h}
          ${u}
          <li><strong>Scoring:</strong> Fast (&le; ${Us.toFixed(1)}s) +5 pts · Standard +3 pts · DRS stands +2 / overturned -2</li>
        </ul>
        <button id="btn-close-scoring" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">Got it</button>
      </div>
    `}const s=dt?"Multiplayer":Ne.streakMode?"Streak Challenge":"Quick Play",e=Ne.streakMode?`<li><strong>Streak Multiplier:</strong> Up to <strong>3x</strong> (+0.5x every 3 correct).</li>
       <li><strong>DRS Lives:</strong> After streak <strong>10</strong>, each successful DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max <strong>1</strong> life at a time). Burning a life deducts <strong>10 pts</strong>, saves your streak, resets points multiplier to <strong>1x</strong>, and locks timer to <strong>1.5s</strong> (5 pts/call) for the rest of the run.</li>
       <li><strong>Overturned DRS:</strong> Ends your streak immediately.</li>
       <li><strong>Crash Recovery:</strong> Streaks of <strong>${Ku}+</strong> can be resumed <strong>once</strong> per run from the Home screen if your browser reloads.</li>`:"",t=dt?"<li><strong>Multiplayer Over Limit:</strong> <strong>60s per over</strong> (+10s per wide) — unfinished balls are forfeited (0 pts). Wait only after each over!</li>":"";return`
    <div class="result-card" style="max-width:340px;text-align:left;pointer-events:auto;">
      <div style="font-size:18px;font-weight:900;margin-bottom:6px;text-align:center;">📋 ${s} Scoring</div>
      <ul style="margin:0 0 10px 18px;padding:0;font-size:13px;line-height:1.45;">
        <li><strong>Fast Call (&le; ${Us.toFixed(1)}s):</strong> +5 pts</li>
        <li><strong>Standard Call (${Us.toFixed(1)}s – ${Ns.toFixed(1)}s):</strong> +3 pts</li>
        <li><strong>Wrong / Time Out:</strong> 0 pts</li>
        <li><strong>DRS Review:</strong> +2 pts if stands · -2 pts if overturned</li>
        ${e}
        ${t}
        ${dt?"":"<li><strong>360° Trajectory View:</strong> After replay, drag the screen to rotate around the ball path.</li>"}
      </ul>
      <button id="btn-close-scoring" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">Got it</button>
    </div>
  `}function Je(s=""){const e=ce==="drs_intro"||ce==="replay",t=e?cs:null,n=e?kt-uu:kt,i=e&&Rr!==null?Math.max(0,Rt-1):Rt,r=e&&Rr===!0?Math.max(0,rn-1):rn,o=e&&Rr===!0?Math.max(0,Nt-1):Nt,a=t?t.drsLeft:Math.min(gn.battingReviews,gn.fieldingReviews),l=t?t.lives:Ln,c=t?t.lifeBurned:Os,h=t?t.fastCorrect:Cr;yt.updateScoreboard(Ym(),n,ce==="deciding"?eo():null,Nr);const u=i>0?Math.round(r/i*100):0,d=!!(le&&!Ne.streakMode),f=le?le.maxBalls:Ne.overs*6,p=Math.max(0,f-(d?i:t?t.legalBalls:En)),v=Dn?`${Dn.bowler.name}, ${bu(Dn.bowler)}, ${Dn.bowlingSide} the wicket`:"Ready at the crease",g=Nr!==null?` &nbsp;|&nbsp; <strong>Last ball:</strong> ${Nr.toFixed(1)} km/h`:"";let m="";if(Xm)m='<div class="caption-banner">Restoring WebGL Context...</div>';else if(ce==="mp_lobby"&&Ft){const P=Ft.players.filter(Q=>!Q.disconnected),k=Date.now(),W=P.length<2?Ft.soloCloseAt?`Waiting for at least 2 players... (auto-closing in ${Math.max(0,Math.ceil((Ft.soloCloseAt-k)/1e3))}s)`:"Waiting for at least 2 players...":Ft.autoStartAt?`Auto-starting in ${Math.max(0,Math.ceil((Ft.autoStartAt-k)/1e3))}s...`:"Ready to start!",Z=(dl?Ft.players:Ft.players.slice(0,3)).map((Q,j)=>`<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid rgba(15,23,42,0.08);font-size:13px;">
            <span>${j+1}. <strong>${Q.name}</strong> ${Q.id===Ft.hostId?"👑":""}</span>
            <span>${Q.disconnected?"Disconnected":"Ready"}</span>
          </div>`).join(""),G=Ft.players.length>3?`<button id="btn-toggle-mp-lobby" style="margin-bottom:8px;padding:3px 10px;border-radius:6px;border:1px solid rgba(15,23,42,0.2);background:#e2e8f0;color:#0f172a;font-size:11px;font-weight:700;cursor:pointer;">${dl?"Minimize":`Expand (${Ft.players.length})`}</button>`:"";m=`
      <div class="result-card" style="min-width:290px;pointer-events:auto;">
        <div style="font-size:20px;font-weight:900;margin-bottom:4px;">Room: ${Ft.code}</div>
        <div style="font-size:12px;opacity:0.8;margin-bottom:8px;">${Ft.settings.mode==="time_attack"?`⏱ Time Attack (${Ft.settings.durationMin===5?5:3} min) · `:""}Share code · ${P.length}/8 players</div>
        <div style="text-align:left;margin-bottom:6px;">${Z}</div>
        ${G}
        <div style="font-size:13px;font-weight:700;color:${P.length<2?"#b45309":"#15803d"};">${W}</div>
      </div>
    `}else if(ce==="mp_waiting_over"){const P=Math.max(0,Math.ceil((Pn-Date.now())/1e3));m=`
      <div class="result-card">
        <div style="font-size:19px;font-weight:900;margin-bottom:4px;">Over ${Pt} Complete!</div>
        <div style="font-size:13px;opacity:0.85;">Waiting for other umpires... (${P}s)</div>
      </div>
    `}else if(ce==="mp_over_break"){const P=Math.max(0,Math.ceil((br-Date.now())/1e3));m=`
      <div class="result-card">
        <div style="font-size:19px;font-weight:900;margin-bottom:4px;">Over ${Gm} Ended!</div>
        <div style="font-size:13px;opacity:0.85;">Starting new over (${Wm}/${Ne.overs}) in ${P}s...</div>
      </div>
    `}else if(Fi&&ce!=="deciding"&&ce!=="match_over")m=Sw();else if(ce==="ready"&&!dt&&_u())m=Mw();else if(ce==="over_view")m=`<div class="over-legend"><div class="over-legend-t">Over ${Pt} — all deliveries (actual path)</div>${Ir.map((P,k)=>`<div><span class="dot" style="background:${mp[k%6]}"></span>${k+1}. ${P.label}</div>`).join("")}</div>`;else if(ce==="bowling"&&fa)m=`<div class="caption-banner" style="font-size:15px;">${fa}</div>`;else if(ce==="appeal"&&s)m=`<div class="caption-banner">${s}</div>`;else if(ce==="deciding")m=`
      <div id="timer-ring" class="timer-ring">
        <span id="timer-val">${eo().toFixed(1)}</span>
      </div>
    `;else if(ce==="drs_intro"&&Lr)m="";else if(ce==="replay")m='<div class="hud-pill" style="font-weight:700;">Ball Tracking Replay (0.4x)</div>';else if(ce==="result")m=Fs?`
        <div class="result-card streak-milestone-card" style="max-width:340px;text-align:left;pointer-events:auto;">
          <div style="font-size:19px;font-weight:900;margin-bottom:6px;text-align:center;color:#b45309;">🔥 Streak 10 Reached!</div>
          <p style="font-size:13px;margin:0 0 8px 0;opacity:0.9;">From the next ball, <strong>DRS Lives</strong> are active:</p>
          <ul style="margin:0 0 12px 18px;padding:0;font-size:13px;line-height:1.45;">
            <li>Each successful DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max <strong>1</strong> life at a time).</li>
            <li>Burning a life deducts <strong>10 pts</strong>, saves your streak, resets points multiplier to <strong>1x</strong>, and locks timer to <strong>1.5s</strong> (5 pts/call) for the rest of the run.</li>
            <li><strong>Overturned DRS</strong> ends your streak immediately without using lives.</li>
          </ul>
          <button id="btn-close-streak10" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">OK</button>
        </div>
      `:Ni?"":$m;else if(ce==="match_over")if(dt&&Jr.length>0)m=`
        <div class="result-card">
          <div style="font-size:20px;font-weight:900;margin-bottom:8px;">Final Standings</div>
          ${Jr.map((k,W)=>`<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;">
              <span>#${W+1} ${k.name}${k.disconnected?" (DC)":""}</span>
              <strong>${k.points} pts (${k.ballsJudged?Math.round(k.correct/k.ballsJudged*100):0}%)</strong>
            </div>`).join("")}
        </div>
      `;else{const P=nn?.requiredAccuracy,k=P?u>=P?`<div style="color:#15803d;font-weight:800;margin-top:6px;">Assignment Passed! (Required ${P}%)</div>`:`<div style="color:#b91c1c;font-weight:800;margin-top:6px;">Assignment Failed (Required ${P}%)</div>`:"";if(le){const W=le.goalType==="points"?kt:le.goalType==="streak"?Nt:le.goalType==="fastCalls"?Cr:rn,V=!ri&&St&&le.streakMode?`<div style="font-size:13px;font-weight:700;color:#b91c1c;margin-top:5px;">Last ball: ${St.reason}</div>${xu()}`:"",Z=Math.max(0,Rt-En),G=!le.streakMode&&Z>0?`<div>Overs: <strong>${Math.floor(En/6)}.${En%6} + ${Z} ${Z===1?"wide":"wides"}</strong></div>`:"";m=`
          <div class="result-card" style="min-width:280px;">
            <div style="font-size:22px;font-weight:900;margin-bottom:6px;color:${ri?"#15803d":"#b91c1c"};">${ri?"🎉 Challenge Completed!":"❌ Challenge Failed"}</div>
            <div style="font-size:13px;opacity:0.85;margin-bottom:6px;">${le.description}</div>
            <div>Progress: <strong>${W}/${le.goalValue}</strong> &nbsp;|&nbsp; Points: <strong>${kt}</strong></div>
            <div>Accuracy: <strong>${u}%</strong> (${rn}/${Rt})</div>
            ${G}
            ${V}
            <div><button id="btn-share-result" class="btn-share-result">📤 Share Result</button></div>
          </div>
        `}else if(Ne.streakMode){const W=on.getUser()?.name||on.getUser()?.email.split("@")[0]||localStorage.getItem("howzat_player_name")||"Umpire",V=Nt>0&&!Qo,Z=V?`<div style="margin-top:8px;padding:6px 8px;border-radius:8px;background:#cbd5e1;display:inline-flex;gap:6px;justify-content:center;align-items:center;">
              <input id="streak-name-input" value="${W}" maxlength="24" placeholder="Your name" style="height:30px;box-sizing:border-box;padding:4px 8px;border-radius:6px;border:1px solid #94a3b8;font-size:13px;width:135px;" />
              <button id="btn-submit-streak" class="btn" style="height:30px;min-height:0;min-width:0;padding:0 12px;border-radius:6px;border:none;background:#2563eb;color:#fff;font-size:13px;font-weight:700;cursor:pointer;">Save</button>
            </div>`:"",G={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#bfa373"},Q=V?"":`<div class="lb-seg" style="margin-top:8px;">
              <button class="lb-seg-btn ${bn==="daily"?"active":""}" data-sp="daily">Daily</button>
              <button class="lb-seg-btn ${bn==="weekly"?"active":""}" data-sp="weekly">Weekly</button>
              <button class="lb-seg-btn ${bn==="monthly"?"active":""}" data-sp="monthly">Monthly</button>
              <button class="lb-seg-btn ${bn==="all"?"active":""}" data-sp="all">All Time</button>
            </div>
            <div class="pitch-chips">
              ${["green","dusty","bouncy","flat"].map(Pe=>`<button class="pitch-chip ${Ui===Pe?"active":""}" data-sp-pitch="${Pe}" style="${Ui===Pe?"background:#1e293b;color:#fbbf24;":"background:#f1f5f9;color:#0f172a;"}">
                      <span class="pitch-dot" style="background:${G[Pe]}"></span>${Pe}
                    </button>`).join("")}
            </div>`,j=V?"":du?'<div style="font-size:12px;opacity:0.7;margin-top:8px;">Loading Top 10...</div>':ns.length>0?(()=>{const Pe=bn==="all",q=Pe?"24px 1fr 40px 44px 36px 34px":"28px 1fr 54px 54px",ee=gr?ns.findIndex(ie=>ie.id===gr):-1,ve=ee>=0&&(!Ds||Ds.rank===null||ns[ee].streak>=Ds.entry.streak)?{rank:ee+1,entry:ns[ee]}:Ds;return`${Q}<div style="margin-top:6px;text-align:left;max-height:170px;overflow:auto;font-size:12px;">
                  <div style="display:grid;grid-template-columns:${q};gap:4px;font-size:11px;font-weight:800;opacity:0.65;padding:3px 4px;">
                    <span>#</span><span>Name</span><span style="text-align:right;">${Pe?"Strk":"Streak"}</span><span style="text-align:right;">${Pe?"Pts":"Points"}</span>${Pe?'<span style="text-align:right;">Lives</span><span style="text-align:right;">Days</span>':""}
                  </div>
                  ${ns.map((ie,Le)=>{const Ue=!!(gr&&ie.id===gr)?"background:rgba(250,204,21,0.34);box-shadow:inset 0 0 0 1px #eab308;border-radius:6px;padding:3px 4px;":"padding:3px 4px;border-bottom:1px solid rgba(15,23,42,0.08);";return`<div style="display:grid;grid-template-columns:${q};gap:4px;align-items:center;${Ue}">
                          <span>#${Le+1}</span>
                          <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ie.name}${ie.isGuest?" (G)":""}</strong>
                          <span style="text-align:right;">${ie.streak}</span>
                          <span style="text-align:right;">${ie.points}</span>
                          ${Pe?`<span style="text-align:right;opacity:0.85;">${ie.lives_burnt??"-"}</span><span style="text-align:right;opacity:0.85;">${qu(ie.createdAt)}</span>`:""}
                        </div>`}).join("")}
                  ${Om(ve,bn,Ui)}
                </div>`})():`${Q}<div style="font-size:12px;opacity:0.7;margin-top:6px;">No ${Ui}-pitch streaks for ${bn==="all"?"all time":bn} yet.</div>`,oe=St?`<div style="font-size:13px;font-weight:700;color:#b91c1c;margin-top:5px;">Last ball: ${St.reason}</div>${xu()}`:"",Me=!V;yt.setResultOrbitEnabled(!dt&&(!Me||Ni)),m=Ni?"":`
          <div class="result-card" style="min-width:290px;position:relative;">
            <button id="btn-close-streak-lb" aria-label="Close leaderboard" title="Close to view 360° replay" style="position:absolute;top:8px;right:8px;width:34px;height:34px;min-width:34px;min-height:34px;padding:0;border-radius:50%;border:1px solid rgba(15,23,42,0.18);background:rgba(15,23,42,0.08);color:#0f172a;font-size:16px;font-weight:800;line-height:32px;text-align:center;cursor:pointer;pointer-events:auto;touch-action:manipulation;">✕</button>
            <div style="font-size:21px;font-weight:900;margin-bottom:4px;padding:0 28px;">Streak Ended!</div>
            <div>Best Streak: <strong>${Nt}</strong> &nbsp;|&nbsp; Points: <strong>${kt}</strong></div>
            ${Qo?'<div><button id="btn-share-result" class="btn-share-result">📤 Share Result</button></div>':""}
            ${oe}
            ${Z}
            ${j}
          </div>
        `}else m=`
          <div class="result-card">
            <div style="font-size:22px;font-weight:900;margin-bottom:6px;">Match Complete!</div>
            <div>Total Points: <strong>${kt}</strong></div>
            <div>Accuracy: <strong>${u}%</strong> (${rn}/${Rt})</div>
            ${k}
          </div>
        `}let _="";const x=Bt>=6&&Ir.length>0,y=!dt&&x&&(ce==="result"||ce==="match_over"||ce==="ready"&&Bt>=6)?'<button id="btn-view-over" class="btn btn-secondary-pill">🎯 View over</button>':"";if(ce==="mp_lobby"&&Ft){const P=Ft.players.filter(W=>!W.disconnected).length;_=`
      <div class="bottom-actions">
        ${Ft.hostId===Ft.myId?`<button id="btn-mp-lobby-start" class="btn btn-primary" ${P<2?'disabled style="opacity:0.55;"':""}>${P<2?"Waiting for 2+ Players":"Start Match"}</button>`:""}
        <button id="btn-mp-lobby-leave" class="btn btn-secondary-pill">Leave Room</button>
      </div>
    `}else if(ce==="over_view")_='<button id="btn-close-over" class="btn btn-primary">Close</button>';else if(dt&&ce==="result")_=`<div class="bottom-actions"><button id="btn-mp-next" class="btn btn-primary" ${pa?"disabled":""}>${Vm()}</button></div>`;else if(!dt&&(ce==="ready"||ce==="result")){if(!Yr&&!jr&&!Fs){const P=ce==="ready"?_u()?"Start over":"Bowl":"Next";_=`<div class="bottom-actions">${y}<button id="btn-bowl" class="btn btn-primary">${P}</button></div>`}}else if(ce==="match_over"){const P=!dt&&!nn&&(!le||!ri),W=P?`<button id="btn-play-again" class="btn btn-primary">${le?"Try Again":"Play Again"}</button>`:"",V=`<button id="btn-back-menu" class="btn btn-primary" ${P?'style="background:#475569;"':""}>Main Menu</button>`;_=dt&&pu&&mu?'<div style="display:flex;gap:10px;margin:0 auto;"><button id="btn-rematch" class="btn btn-primary">Rematch</button><button id="btn-back-menu" class="btn btn-primary" style="background:#475569;">Menu</button></div>':y&&P?`<div class="bottom-actions bottom-actions--stacked">${y}<div class="bottom-actions-pair">${W}${V}</div></div>`:`<div class="bottom-actions">${y}${W}${V}</div>`}else ce==="deciding"&&(_=!!St?.missesBody?`
      <div class="decision-row">
        <button id="btn-wide" class="btn btn-decide btn-wide" aria-label="Wide (W)">
          <span class="btn-ico">↔️</span><span class="btn-lbl">WIDE</span><kbd>W</kbd>
        </button>
        <button id="btn-fair" class="btn btn-decide btn-not-out" aria-label="Fair (F)">
          <span class="btn-ico">✅</span><span class="btn-lbl">FAIR</span><kbd>F</kbd>
        </button>
      </div>
    `:`
      <div class="decision-row">
        <button id="btn-out" class="btn btn-decide btn-out" aria-label="Out (Y)">
          <span class="btn-ico">☝️</span><span class="btn-lbl">OUT</span><kbd>Y</kbd>
        </button>
        <button id="btn-not-out" class="btn btn-decide btn-not-out" aria-label="Not out (N)">
          <span class="btn-ico">✋</span><span class="btn-lbl">NOT OUT</span><kbd>N</kbd>
        </button>
      </div>
    `);const E=!dt&&!le?.cameraLock&&(ce==="ready"||ce==="result"),S=Pr.length>0?Pr:Ls,T=S.map((P,k)=>({p:P,rank:k+1}));let C=T;if(!No&&T.length>3){const P=T.findIndex(k=>k.p.id===ga);P>=3?C=[T[0],T[1],T[P]]:C=T.slice(0,3)}const M=dt?`<div class="hud-pill hud-mp-board" style="font-size:11px;min-width:140px;pointer-events:auto;">
        ${ma?`<div style="font-weight:800;color:#fbbf24;margin-bottom:3px;">Room: ${ma}</div>`:""}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;gap:6px;">
          <span style="font-weight:800;">Leaderboard</span>
          ${S.length>3?`<button id="btn-toggle-mp-board" aria-label="${No?"Collapse leaderboard":"Expand leaderboard"}" style="width:20px;height:20px;padding:0;line-height:18px;text-align:center;border-radius:5px;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.14);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">${No?"−":"+"}</button>`:""}
        </div>
        ${C.map(({p:P,rank:k})=>{const W=P.id===ga;return`<div style="${W?"color:#4ade80;font-weight:800;":""}">${k}. ${P.name}${W?" (You)":""}${P.disconnected?" (DC)":""}: <strong>${P.points}</strong></div>`}).join("")}
      </div>`:"",b={fpv:"Umpire",broadcast:"Broadcast",keeper:"Keeper"},I=E?`<div class="hud-cam-row">
        ${["fpv","broadcast","keeper"].map(P=>`<button data-cam="${P}" class="hud-cam-btn ${yt.getCameraView()===P?"active":""}">${b[P]}</button>`).join("")}
      </div>`:"";pw.innerHTML=`
    <div class="hud-top">
      <div class="hud-pill hud-stats">
        <div>${dt&&wn==="time_attack"?`<span style="white-space:nowrap;"><strong>Pts:</strong>&nbsp;${n}</span> | <span style="white-space:nowrap;"><strong>Time:</strong>&nbsp;<span id="mp-time-rem">${is>0?zm(is-Date.now()):"--:--"}</span></span> | <span style="white-space:nowrap;"><strong>Over:</strong>&nbsp;${Pt}</span> | <span style="white-space:nowrap;"><strong>Acc:</strong>&nbsp;${u}%</span>`:`<span style="white-space:nowrap;"><strong>Pts:</strong>&nbsp;${n}</span> | ${le?le.goalType==="streak"?`<span style="white-space:nowrap;"><strong>Streak:</strong>&nbsp;${o}/${le.goalValue}</span>${le.drsLivesEnabled?` | <span style="white-space:nowrap;"><strong>❤️:</strong>&nbsp;${l}</span>`:""}${c?" | <strong>⚡1.5s</strong>":""}`:`<span style="white-space:nowrap;"><strong>${le.goalType==="fastCalls"?"Fast":"Goal"}:</strong>&nbsp;${le.goalType==="points"?n:le.goalType==="fastCalls"?h:r}/${le.goalValue}</span> | <span style="white-space:nowrap;"><strong>Left:</strong>&nbsp;${p}</span>${le.maxWrong!==void 0?` | <span style="white-space:nowrap;"><strong>Wrong:</strong>&nbsp;${Math.max(0,i-r)}/${le.maxWrong}</span>`:""}`:Ne.streakMode?`<span style="white-space:nowrap;"><strong>Streak:</strong>&nbsp;${o}</span> | <span style="white-space:nowrap;"><strong>❤️:</strong>&nbsp;${l}</span>${c?" | <strong>⚡1.5s</strong>":""}`:`<span style="white-space:nowrap;"><strong>Over:</strong>&nbsp;${Pt}/${Ne.overs}</span> | <span style="white-space:nowrap;"><strong>Acc:</strong>&nbsp;${u}%</span> | <span style="white-space:nowrap;"><strong>Left:</strong>&nbsp;${p}</span>`}${dt&&Pn>0&&ce!=="mp_lobby"&&ce!=="mp_over_break"&&ce!=="match_over"?` | <span style="white-space:nowrap;"><strong>Time:</strong>&nbsp;<span id="mp-over-rem">${Math.max(0,Math.ceil((Pn-Date.now())/1e3))}s</span></span>`:""}`}${g}</div>
        <div style="font-size:12px;opacity:0.8;">${v} | <span style="white-space:nowrap;">DRS:&nbsp;${a}/1</span></div>
        ${I}
      </div>
      <div class="hud-top-right">
        ${M}
        <div class="hud-top-actions">
          ${ce==="match_over"&&Ne.streakMode&&Ni?'<button id="btn-reopen-streak-lb" class="hud-home" aria-label="Show Leaderboard" title="Show Leaderboard">🏆</button>':""}
          ${ce==="ready"||ce==="result"?'<button id="btn-scoring-help" class="hud-home" aria-label="Scoring Rules" title="Scoring Rules">?</button>':""}
          <button id="btn-home" class="hud-home" aria-label="Home" title="Home">🏠</button>
          ${Ol.showFps?`<div class="hud-pill" id="fps-meter">${vu}</div>`:""}
        </div>
      </div>
    </div>
    <div class="hud-center">
      ${m}
    </div>
    ${ce==="drs_intro"&&Lr?`<div class="drs-review-pop">${Lr.reviewingTeam==="batting"?"📺 BATTER REVIEWS!":"📺 BOWLER REVIEWS!"}</div>`:""}
    ${Yr?'<div class="life-earned-pop">❤️ +1 LIFE EARNED!</div>':""}
    ${jr?'<div class="life-burned-pop">💔 LIFE BURNT!</div>':""}
    <div class="hud-bottom">${_}</div>
  `,document.getElementById("btn-bowl")?.addEventListener("click",xw),document.getElementById("btn-close-streak10")?.addEventListener("click",()=>{lt.playUiClick(),Fs=!1,Je()}),document.getElementById("btn-mp-lobby-start")?.addEventListener("click",()=>{lt.unlock(),lt.playUiClick(),ci?.startRoom()}),document.getElementById("btn-mp-lobby-leave")?.addEventListener("click",Vl),document.getElementById("btn-toggle-mp-lobby")?.addEventListener("click",()=>{dl=!dl,Je()}),document.getElementById("btn-toggle-mp-board")?.addEventListener("click",()=>{No=!No,Je()}),document.getElementById("btn-mp-next")?.addEventListener("click",()=>{lt.unlock(),lt.playUiClick(),Hm()}),document.getElementById("btn-view-over")?.addEventListener("click",()=>{pp=ce,ce="over_view",yt.showOverSummary(Ir.map((P,k)=>({samples:P.samples,color:mp[k%6],label:String(k+1)}))),Je()}),document.getElementById("btn-close-over")?.addEventListener("click",()=>{ce=pp,yt.clearOverSummary(),Je()}),document.getElementById("btn-rematch")?.addEventListener("click",()=>ci?.rematch()),document.getElementById("btn-play-again")?.addEventListener("click",()=>{if(lt.unlock(),lt.playUiClick(),le){ri=!1,Fl=!1,Ps(Ne),le.streakMode&&le.drsLivesEnabled&&(us=!0);return}Ps(Ne)}),document.getElementById("btn-back-menu")?.addEventListener("click",Vl),document.getElementById("btn-home")?.addEventListener("click",vw),document.getElementById("btn-close-scoring")?.addEventListener("click",()=>{lt.unlock(),lt.playUiClick(),Fi=!1,Je()}),document.getElementById("btn-scoring-help")?.addEventListener("click",()=>{lt.unlock(),lt.playUiClick(),Fi=!Fi,Je()}),document.getElementById("btn-close-streak-lb")?.addEventListener("click",()=>{lt.playUiClick(),Ni=!0,yt.setResultOrbitEnabled(!dt),Je()}),document.getElementById("btn-reopen-streak-lb")?.addEventListener("click",()=>{lt.playUiClick(),Ni=!1,Je()}),document.getElementById("btn-out")?.addEventListener("click",()=>Kn("OUT")),document.getElementById("btn-not-out")?.addEventListener("click",()=>Kn("NOT_OUT")),document.getElementById("btn-wide")?.addEventListener("click",()=>Kn("WIDE")),document.getElementById("btn-fair")?.addEventListener("click",()=>Kn("FAIR")),document.getElementById("btn-submit-streak")?.addEventListener("click",async()=>{const k=(document.getElementById("streak-name-input")?.value??"").trim()||"Umpire";localStorage.setItem("howzat_player_name",k),Qo=!0;try{gr=(await un.submitStreak({name:k,streak:Nt,points:kt,callMode:Ne.callMode??"lbw_only",pitch:Ne.pitch,isGuest:!on.getUser(),lives_burnt:Kr})).entry?.id??null}catch{}Sl(bn,Ne.pitch)});let O=!1;document.getElementById("btn-share-result")?.addEventListener("click",async()=>{if(O)return;O=!0,lt.playUiClick();const P=document.getElementById("btn-share-result");P&&(P.disabled=!0);try{const k=bw(),V=document.getElementById("streak-name-input")?.value?.trim()||on.getUser()?.name||on.getUser()?.email.split("@")[0]||localStorage.getItem("howzat_player_name")||"Umpire",Z=le?.dateKey??new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),G=await dw({mode:le?"daily":"streak",playerName:V,dateLabel:Z,dateKey:le?.dateKey,dailyCompleted:ri,pitch:le?.pitch??Ne.pitch,streak:Nt,points:kt,correctCount:rn,ballsJudged:Rt,livesBurnt:Kr});if(G){const Q=new File([G],"howzat-result.png",{type:"image/png"}),j=navigator;if(typeof j.share=="function"&&(!j.canShare||j.canShare({files:[Q]}))){const q=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);if(!q)try{await navigator.clipboard?.writeText(k)}catch{}try{await j.share(q?{files:[Q],title:"Howzat Umpire",text:k}:{files:[Q]}),P&&(P.textContent=q?"✅ Shared!":"✅ Shared! (Text Copied)",window.setTimeout(()=>{P.isConnected&&(P.textContent="📤 Share Result")},2e3))}catch{}return}const Me=URL.createObjectURL(G),Pe=document.createElement("a");Pe.href=Me,Pe.download="howzat-result.png",document.body.appendChild(Pe),Pe.click(),document.body.removeChild(Pe),window.setTimeout(()=>URL.revokeObjectURL(Me),1e3)}try{navigator.clipboard?.writeText&&await navigator.clipboard.writeText(k)}catch{}P&&(P.textContent=G?"✅ Image Saved!":"✅ Copied!",window.setTimeout(()=>{P.isConnected&&(P.textContent="📤 Share Result")},2e3))}finally{O=!1,P&&P.isConnected&&(P.disabled=!1)}}),document.querySelectorAll("[data-sp]").forEach(P=>{P.addEventListener("click",()=>{Sl(P.getAttribute("data-sp"),Ui)})}),document.querySelectorAll("[data-sp-pitch]").forEach(P=>{P.addEventListener("click",()=>{Sl(bn,P.getAttribute("data-sp-pitch"))})}),document.querySelectorAll("[data-cam]").forEach(P=>{P.addEventListener("click",()=>{const k=P.getAttribute("data-cam");yt.setCameraView(k),Je()})})}let vp=window.innerHeight>window.innerWidth;window.addEventListener("resize",()=>{const s=window.innerHeight>window.innerWidth;s!==vp&&ce!=="appeal"&&(vp=s,Je())});window.addEventListener("keydown",s=>{if(ce!=="deciding")return;const e=s.key.toLowerCase();St?.missesBody?e==="w"?Kn("WIDE"):(e==="f"||e==="n")&&Kn("FAIR"):e==="y"?Kn("OUT"):e==="n"&&Kn("NOT_OUT")});Je();kl.init({onBackButton:()=>{if(on.isVisible()){on.handleBack()||confirm("Exit HOWZAT!?")&&kl.exitApp();return}yt.setPaused(!0),lt.suspend();const s=performance.now();confirm("Pause / Quit match?")?(yt.setPaused(!1),lt.resume(),Vl()):(Qr+=performance.now()-s,yt.setPaused(!1),lt.resume())},onPause:()=>{if(yt.setPaused(!0),lt.suspend(),nn&&on.getUser()){const s=on.getCareerSave();s&&un.saveCareer(s)}},onResume:()=>{yt.setPaused(!1),lt.resume()}});function jm(s){if(document.getElementById("runtime-err-banner"))return;const e=document.createElement("div");e.id="runtime-err-banner",e.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.82);display:flex;align-items:center;justify-content:center;padding:18px;",e.innerHTML=`
    <div class="result-card" style="max-width:340px;text-align:center;">
      <div style="font-size:18px;font-weight:900;color:#b91c1c;margin-bottom:6px;">Something went wrong</div>
      <div style="font-size:13px;opacity:0.85;margin-bottom:12px;">${s||"An unexpected error occurred."}</div>
      <div style="display:flex;gap:8px;justify-content:center;">
        <button id="btn-err-continue" class="btn btn-primary" style="background:#475569;padding:8px 14px;font-size:13px;">Continue</button>
        <button id="btn-err-reload" class="btn btn-primary" style="padding:8px 14px;font-size:13px;">Reload</button>
      </div>
    </div>
  `,document.body.appendChild(e),document.getElementById("btn-err-continue")?.addEventListener("click",()=>e.remove()),document.getElementById("btn-err-reload")?.addEventListener("click",()=>location.reload())}window.addEventListener("error",s=>{jm(s.message)});window.addEventListener("unhandledrejection",s=>{const e=s.reason instanceof Error?s.reason.message:String(s.reason??"Unexpected promise error");jm(e)});export{Nm as W};
