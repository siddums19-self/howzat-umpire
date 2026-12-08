var $m=Object.defineProperty;var Xm=(s,e,t)=>e in s?$m(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var N=(s,e,t)=>Xm(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const qm={Club:60,Domestic:70,International:80,"Elite Panel":88},rl=[{id:"club-1",tier:"Club",title:"Village Green Cup",venue:"Oakfield Oval",conditions:"day",pitch:"flat",format:"limited",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-2",tier:"Club",title:"County Shield",venue:"Meadowbrook Park",conditions:"overcast",pitch:"green",format:"test",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-3",tier:"Club",title:"Harbour Twilight",venue:"Portside Ground",conditions:"night",pitch:"bouncy",format:"limited",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-4",tier:"Club",title:"Dustbowl Derby",venue:"Redstone Club",conditions:"day",pitch:"dusty",format:"test",overs:1,difficulty:"realistic",requiredAccuracy:60},{id:"dom-1",tier:"Domestic",title:"Metro T20 Trophy",venue:"Apex Arena",conditions:"night",pitch:"flat",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-2",tier:"Domestic",title:"Highland Four-Day",venue:"Lochside Oval",conditions:"overcast",pitch:"green",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-3",tier:"Domestic",title:"Southern Blast",venue:"Velox Stadium",conditions:"day",pitch:"bouncy",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-4",tier:"Domestic",title:"Plateau Championship",venue:"Deccan Bowl",conditions:"day",pitch:"dusty",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"int-1",tier:"International",title:"Emerald Isle Test",venue:"Gale Park",conditions:"overcast",pitch:"green",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-2",tier:"International",title:"Monsoon Cup ODI",venue:"Lotus Dome",conditions:"night",pitch:"dusty",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-3",tier:"International",title:"Outback Series",venue:"Sunburst Oval",conditions:"day",pitch:"bouncy",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-4",tier:"International",title:"Capital Clash",venue:"Crown Pavilion",conditions:"night",pitch:"flat",format:"limited",overs:5,difficulty:"realistic",requiredAccuracy:80},{id:"elite-1",tier:"Elite Panel",title:"World Test Final",venue:"Sovereign Ground",conditions:"overcast",pitch:"green",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-2",tier:"Elite Panel",title:"Champions Night Final",venue:"Aurora Stadium",conditions:"night",pitch:"flat",format:"limited",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-3",tier:"Elite Panel",title:"Desert Decider",venue:"Mirage Arena",conditions:"day",pitch:"dusty",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-4",tier:"Elite Panel",title:"Grand Slam Trophy",venue:"Solaris Oval",conditions:"day",pitch:"bouncy",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88}];function Km(){return{tierIndex:0,assignmentIndex:0,umpireRating:1e3,completedAssignments:[],unlockedVenues:["Oakfield Oval"],activeMatch:null}}const Vt=20.12,ar=1.22,va=1.32,Es=.89,ch=.22,Zl=1,bn=.711,Ym=.2286,it=Ym/2,Fs=.019,Go=.072,at=Go/2,jm=.16,Zm=1.225,Jm=.47,Qm=Math.PI*at*at,e0=240,At=1/e0,As=4,Rs=2,t0=1.6,n0=.6,Jl=1,ol=1.65,Lo=Vt+1.1;function Ps(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Je(s,e,t){return e+s()*(t-e)}function Ql(s,e,t){return Math.floor(s()*(t-e+1))+e}function Zt(s,e=.5){return s()<e}function dp(s,e){return e[Math.floor(s()*e.length)]}function Xn(s,...e){let t=s>>>0;for(const n of e)t^=n>>>0,t=Math.imul(t,2246822507)>>>0,t^=t>>>13,t=Math.imul(t,3266489909)>>>0,t^=t>>>16;return t>>>0}function Fl(){return{battingReviews:1,fieldingReviews:1}}function i0(s,e=Go){return s.truth==="UMPIRES_CALL"?!1:s.batFirst||s.batAfterPad?s.batFirst&&s.minMargin>=e:s.minMargin>=e}function s0(s){const{seed:e,decision:t,verdict:n,drsState:i}=s,r={...i};if(t===null||t==="WIDE"||t==="FAIR"||n.missesBody||n.truth==="WIDE"||n.truth==="FAIR")return{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r};if(i0(n,s.maxMargin??Go))return{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r};const o=Ps(Xn(e,202)),a=t==="OUT"?"batting":"fielding";return Math.min(i.battingReviews,i.fieldingReviews)<=0||o()>=.4?{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r}:n.truth==="UMPIRES_CALL"?{reviewed:!0,reviewingTeam:a,banner:"Umpire's call",overturned:!1,nextDrsState:r}:n.truth!==t?{reviewed:!0,reviewingTeam:a,banner:"Decision overturned",overturned:!0,nextDrsState:r}:(r.battingReviews=0,r.fieldingReviews=0,{reviewed:!0,reviewingTeam:a,banner:"Decision stands",overturned:!1,nextDrsState:r})}function xu(s){const e=s.arm==="right"?"Right-arm":"Left-arm";switch(s.style){case"fast":return`${e} fast`;case"fast_medium":return`${e} fast-medium`;case"medium_fast":return`${e} medium-fast`;case"off_spin":return s.arm==="right"?"Right-arm off-spin":"Left-arm orthodox spin";case"leg_spin":return s.arm==="right"?"Right-arm leg-spin":"Left-arm wrist spin (chinaman)"}}const Pt=s=>({special:!0,speedMult:1,turnMult:1,driftMult:1,swingMult:1,seamMult:1,bounceDelta:0,paceRetentionDelta:0,...s}),eo={offBreak:Pt({key:"off_break",name:"Off-break",special:!1}),leftArmBreak:Pt({key:"stock_turn",name:"Stock (turns away)",special:!1}),legBreak:Pt({key:"leg_break",name:"Leg-break",special:!1}),chinaman:Pt({key:"chinaman",name:"Chinaman",special:!1}),seam:Pt({key:"stock",name:"Stock ball",special:!1})},ec={off_spin_right:[Pt({key:"doosra",name:"Doosra",turnMult:-.85,driftMult:-.6}),Pt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.3,bounceDelta:.07,speedMult:.97}),Pt({key:"arm_ball",name:"Arm ball",turnMult:.05,driftMult:-1.4,speedMult:1.08,bounceDelta:-.04,paceRetentionDelta:.04}),Pt({key:"carrom_ball",name:"Carrom ball",turnMult:-.7,driftMult:.2,speedMult:1.04})],off_spin_left:[Pt({key:"arm_ball",name:"Arm ball",turnMult:.05,driftMult:-1.4,speedMult:1.08,bounceDelta:-.04,paceRetentionDelta:.04}),Pt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.3,bounceDelta:.07,speedMult:.97}),Pt({key:"quicker_one",name:"Quicker one",turnMult:.4,speedMult:1.12,bounceDelta:-.03,paceRetentionDelta:.04})],leg_spin_right:[Pt({key:"googly",name:"Googly",turnMult:-.9,driftMult:-.5}),Pt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.2,bounceDelta:.08,speedMult:.97}),Pt({key:"flipper",name:"Flipper",turnMult:.1,driftMult:0,speedMult:1.1,bounceDelta:-.1,paceRetentionDelta:.06}),Pt({key:"slider",name:"Slider",turnMult:.15,driftMult:.4,speedMult:1.06,bounceDelta:-.05,paceRetentionDelta:.04})],leg_spin_left:[Pt({key:"wrong_un",name:"Wrong'un",turnMult:-.9,driftMult:-.5}),Pt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.2,bounceDelta:.08,speedMult:.97}),Pt({key:"flipper",name:"Flipper",turnMult:.1,driftMult:0,speedMult:1.1,bounceDelta:-.1,paceRetentionDelta:.06})],pace:[Pt({key:"inswinging_yorker",name:"Inswinging yorker",swingMult:1.2,swingDir:1,length:"yorker",speedMult:1.02}),Pt({key:"off_cutter",name:"Off-cutter",speedMult:.88,swingMult:.3,seamMult:1.8,seamDir:1}),Pt({key:"leg_cutter",name:"Leg-cutter",speedMult:.88,swingMult:.3,seamMult:1.8,seamDir:-1}),Pt({key:"slower_ball",name:"Slower ball",speedMult:.8,swingMult:.5,seamMult:.6,bounceDelta:-.03}),Pt({key:"reverse_swing",name:"Reverse swing",swingMult:1.3,lateSwing:.8,swingDir:1})]};function r0(s,e,t){const n=t==="easy"?.12:.2,i=e()<n;let r,o;return s.style==="off_spin"?(r=s.arm==="right"?eo.offBreak:eo.leftArmBreak,o=ec[s.arm==="right"?"off_spin_right":"off_spin_left"]):s.style==="leg_spin"?(r=s.arm==="right"?eo.legBreak:eo.chinaman,o=ec[s.arm==="right"?"leg_spin_right":"leg_spin_left"]):(r=eo.seam,o=ec.pace),i?o[Math.floor(e()*o.length)%o.length]:r}function o0(s){return s==="right"?1:-1}const td={yorker:"Yorker",full:"Full",good:"Good length",back_of_length:"Back of a length",short:"Short"};function nd(s,e){if(e)switch(s){case"yorker":return[1.55,1.9];case"full":return[1.9,3];case"good":return[3,4.6];case"back_of_length":case"short":return[4.4,5.2]}switch(s){case"yorker":return[1.55,1.95];case"full":return[1.95,3.4];case"good":return[3.4,6];case"back_of_length":return[6,7.6];case"short":return[7.6,9.2]}}function a0(s,e,t){const n=e();return t==="easy"?n<.35?"full":n<.85?"good":"back_of_length":s?n<.06?"yorker":n<.31?"full":n<.77?"good":"back_of_length":n<.08?"yorker":n<.33?"full":n<.67?"good":n<.9?"back_of_length":"short"}function ya(s){return Math.atan2(s.x,-s.z)*180/Math.PI}function id(s,e){let t=s[0];for(const n of s)if(n.t<=e)t=n;else break;return t}function fp(s,e){const t=s.releaseVel,n=Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)*3.6,i=s.batsmanHand==="right"?1:-1,r=ya(e.samples[1]?.vel??t),o=s.bowler.isSpinner;let a,l=0,c=0;const h=e.bounceTime==null||e.bouncePos==null;if(h)a=ya(id(e.samples,e.impactTime-.005).vel)-r;else{const d=e.bounceTime,f=id(e.samples,d-1e-4).vel,p=ya(f);a=p-r;const v=s.paceRetention;l=ya({x:f.x*v+s.seamDeviation+s.spinDeviation,z:f.z*v})-p,c=Math.atan2(Math.abs(f.y)*s.restitution,-f.z*v)*180/Math.PI}const u=d=>Math.round(d*10)/10||0;return{speedKmh:u(n),airLabel:o?"Drift":"Swing",airDeg:u(a*i),pitchLabel:o?"Spin":"Seam",pitchDeg:u(l*i),bounceDeg:u(c),fullToss:h}}function tc(s){const e=Math.abs(s);return e<.1?"0.0°":`${e.toFixed(1)}° ${s>0?"in":"away"}`}function pp(s,e){return e==="right"?s:-s}function l0(s,e){if(s===null)return{zone:"full_toss",margin:1};const t=pp(s,e);return t>it?{zone:"outside_leg",margin:t-it}:t<-it?{zone:"outside_off",margin:-it-t}:{zone:"in_line",margin:Math.min(it-Math.abs(t))}}function c0(s,e,t){const n=pp(s,e);if(n>=it+at)return{zone:"outside_leg",margin:n-(it+at)};if(n>it)return{zone:"umpires_call",margin:Math.min(n-it,it+at-n)};if(n<-it){const r=-n-it;return r>=at?{zone:"outside_off",margin:r-at}:t?{zone:"umpires_call",margin:Math.min(r,at-r)}:{zone:"outside_off",margin:r}}return{zone:"in_line",margin:it-Math.abs(n)}}function h0(s,e){const t=Math.abs(s),n=t<=it,i=e>=0&&e<=bn;if(n&&i){const l=it-t,c=Math.min(e,bn-e);return{zone:"hitting",margin:Math.min(l,c)}}const r=Math.max(0,t-it),o=e<0?-e:Math.max(0,e-bn),a=Math.hypot(r,o);return a<at?{zone:"umpires_call",margin:Math.min(a,at-a)}:{zone:"missing",margin:a-at}}function u0(s,e){const t=e.shot!=="no_shot",n=l0(s.bouncePos?s.bouncePos.x:null,e.batsmanHand),i=c0(s.impactPos.x,e.batsmanHand,t),r=h0(s.stumpsPos.x,s.stumpsPos.y),o=Math.min(n.margin,i.margin,r.margin);if(s.batFirst)return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!0,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — bat before pad (inside edge)",minMargin:o};if(n.zone==="outside_leg")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — pitched outside leg",minMargin:o};if(i.zone==="outside_leg")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — impact outside leg",minMargin:o};if(i.zone==="outside_off"&&t)return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — impact outside off (shot offered)",minMargin:o};if(r.zone==="missing")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — missing the stumps",minMargin:o};if(i.zone==="umpires_call"||r.zone==="umpires_call"){const h=i.zone==="umpires_call"&&r.zone==="umpires_call"?"impact & wickets":i.zone==="umpires_call"?"impact":"wickets";return{truth:"UMPIRES_CALL",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:`UMPIRE'S CALL — marginal on ${h}`,minMargin:o}}const a=n.zone==="full_toss"?"full toss":n.zone==="outside_off"?"pitched outside off":"pitched in line",l=i.zone==="outside_off"&&!t?"impact outside off (no shot offered)":"impact in line",c=`OUT — ${a}, ${l}, hitting stumps`;return{truth:"OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:c,minMargin:o}}function pt(s){return{x:s.x,y:s.y,z:s.z}}function nc(s,e){const t=Math.hypot(s.x,s.y,s.z);if(t<1e-6)return{ax:0,ay:-9.81,az:0};const n=.5*Zm*Jm*Qm*t/jm;return{ax:-n*s.x,ay:-9.81-n*s.y,az:-n*s.z}}function to(s){const e=[],t=pt(s.releasePos),n=pt(s.releaseVel);let i=0,r=!1,o=null,a=null,l=!1,c=pt(s.padTarget),h=0,u=pt(n),d=!1,f=0,p=!1;const m=Math.ceil(5/At);e.push({t:i,pos:pt(t),vel:pt(n)});for(let k=0;k<m;k++){const O=pt(t),X=i;!d&&s.hasEdge&&s.batFirst&&t.z<=s.padTarget.z+.35&&(n.x+=s.edgeDeflection.x,n.y+=s.edgeDeflection.y,n.z+=s.edgeDeflection.z,d=!0);const H=nc(n);let Z=H.ax;const G=H.ay,re=H.az;if(!l&&!r){const q=Math.min(1,Math.max(0,(s.releasePos.z-t.z)/Math.max(1,s.releasePos.z-s.padTarget.z))),se=.4+1.2*q*q*(1+s.lateSwingFactor),be=.5+1*q*q;Z+=s.swingAccel*se+s.driftAccel*be}if(n.x+=Z*At,n.y+=G*At,n.z+=re*At,t.x+=n.x*At,t.y+=n.y*At,t.z+=n.z*At,i+=At,t.y<=at&&(t.y=at,n.y<0&&(!r&&!l&&t.z>.2&&t.z<Vt?(r=!0,o=pt(t),a=i,n.y=Math.abs(n.y)*s.restitution,n.z*=s.paceRetention,n.x=n.x*s.paceRetention+s.seamDeviation+s.spinDeviation):(n.y=Math.abs(n.y)*.45,n.x*=.85,n.z*=.85)),l&&(n.x*=1-2.8*At,n.z*=1-2.8*At)),!l&&!s.missesBody&&t.z<=s.padTarget.z){const q=O.z-t.z,se=q>1e-6?(O.z-s.padTarget.z)/q:1;h=X+se*At,c={x:O.x+se*(t.x-O.x),y:Math.max(at,O.y+se*(t.y-O.y)),z:s.padTarget.z},u=pt(n),l=!0;const be=c.x>=0?1:-1;n.x=be*(1.8+Math.abs(n.x)*.4),n.y=Math.max(.8,Math.abs(n.y)*.25),n.z=Math.abs(n.z)*.14+.8,!d&&s.hasEdge&&s.batAfterPad&&(n.x+=s.edgeDeflection.x,n.y+=s.edgeDeflection.y,d=!0)}else if(!l&&s.missesBody&&t.z<=0){const q=O.z-t.z,se=q>1e-6?O.z/q:1;h=X+se*At,c={x:O.x+se*(t.x-O.x),y:Math.max(at,O.y+se*(t.y-O.y)),z:0},u=pt(n),l=!0,f=h+.35,p=!0}if((k%2===0||l)&&e.push({t:i,pos:pt(t),vel:pt(n)}),l&&!p){const q=i-h,se=Math.hypot(n.x,n.y,n.z);if((q>=n0&&se<=t0||q>=Jl)&&(f=i,p=!0,q>=Jl))break}if(p&&i>=f+.25)break}p||(f=h+Jl);const g=[],_=pt(c),x=pt(u);let y=h,E=r,S={x:_.x,y:_.y,z:0},T=!1;g.push({t:y,pos:pt(_),vel:pt(x)});for(let k=0;k<480;k++){const O=pt(_),X=nc(x),H=X.ax+(E?0:s.swingAccel*(1.6+1.2*s.lateSwingFactor)+s.driftAccel*1.5);if(x.x+=H*At,x.y+=X.ay*At,x.z+=X.az*At,_.x+=x.x*At,_.y+=x.y*At,_.z+=x.z*At,y+=At,_.y<=at&&(_.y=at,x.y<0&&(x.y=Math.abs(x.y)*s.restitution,x.z*=s.paceRetention,x.x=x.x*s.paceRetention+(E?0:s.seamDeviation+s.spinDeviation),E=!0)),_.z<=0){const Z=O.z-_.z,G=Z>1e-6?O.z/Z:1;S={x:O.x+G*(_.x-O.x),y:Math.max(at,O.y+G*(_.y-O.y)),z:0},g.push({t:y,pos:pt(S),vel:pt(x)}),T=!0;break}k%2===0&&g.push({t:y,pos:pt(_),vel:pt(x)})}T||(S=pt(_));const L=[],b=pt(s.releasePos),M=pt(s.releaseVel);let R=0,U=!1;L.push({t:R,pos:pt(b),vel:pt(M)});for(let k=0;k<m;k++){const O=nc(M);if(M.x+=O.ax*At,M.y+=O.ay*At,M.z+=O.az*At,b.x+=M.x*At,b.y+=M.y*At,b.z+=M.z*At,R+=At,b.y<=at&&(b.y=at,M.y<0&&!U&&(U=!0,M.y=Math.abs(M.y)*s.restitution,M.z*=s.paceRetention,M.x*=s.paceRetention)),k%2===0&&L.push({t:R,pos:pt(b),vel:pt(M)}),b.z<=s.padTarget.z||R>=h){L.push({t:R,pos:pt(b),vel:pt(M)});break}}return{samples:e,naturalSamples:L,predictedSamples:g,bouncePos:o,bounceTime:a,impactPos:c,impactTime:h,ballDeadTime:f,stumpsPos:S,batFirst:s.batFirst,batAfterPad:s.batAfterPad}}const mp=[{name:"M. Siddu",arm:"right",style:"fast",isSpinner:!1},{name:"M. Vance",arm:"left",style:"fast",isSpinner:!1},{name:"T. Sterling",arm:"right",style:"fast_medium",isSpinner:!1},{name:"R. Kalyan",arm:"right",style:"medium_fast",isSpinner:!1},{name:"D. Morales",arm:"left",style:"medium_fast",isSpinner:!1},{name:"A. Perera",arm:"right",style:"off_spin",isSpinner:!0},{name:"K. Thorne",arm:"left",style:"off_spin",isSpinner:!0},{name:"S. Naidoo",arm:"right",style:"leg_spin",isSpinner:!0},{name:"J. Vance-Kerr",arm:"left",style:"leg_spin",isSpinner:!0}];function ha(s){const e=Ps(s),t=dp(e,mp),n=Zt(e,.5)?"over":"around",i=Zt(e,.25)?Ql(e,2,6):null,r=Zt(e,.72)?"right":"left",o=["A","A","A","B","B","B"];for(let c=o.length-1;c>0;c--){const h=Ql(e,0,c);[o[c],o[h]]=[o[h],o[c]]}const a=Zt(e,.5),l=Ql(e,1,6);return{bowler:t,initialSide:n,switchAtBall:i,batsmanHand:r,balance:o,aIsOut:a,ucBall:l}}function d0(s,e,t){const n=Math.min(6,Math.max(1,e))-1;return t==="realistic"&&e===s.ucBall?"UMPIRES_CALL":s.balance[n]==="A"===s.aIsOut?"OUT":"NOT_OUT"}function f0(s,e,t,n){let i;switch(s){case"green":i={restitution:Je(t,.5,.57),paceRetention:Je(t,.88,.93),seamMax:e?.2:1.55,spinMult:.55};break;case"dusty":i={restitution:Je(t,.42,.5)-(Zt(t,.12)?.08:0),paceRetention:Je(t,.78,.86),seamMax:e?.25:.6,spinMult:1.35};break;case"bouncy":i={restitution:Je(t,.64,.72),paceRetention:Je(t,.9,.95),seamMax:e?.12:.7,spinMult:.75};break;case"flat":default:i={restitution:Je(t,.5,.55),paceRetention:Je(t,.86,.91),seamMax:e?.1:.35,spinMult:.7};break}return n===1?(i.seamMax*=1.25,i.spinMult*=.65,i.restitution+=.02):n===2?i.spinMult*=.85:n===3?(i.spinMult*=1.25,i.seamMax*=.9):n===4?(i.spinMult*=1.48,i.seamMax*=.8,i.restitution-=.02):n===5&&(i.spinMult*=1.65,i.seamMax*=.68,i.restitution-=.03,(s==="dusty"||s==="flat")&&(i.paceRetention-=.02)),i.restitution=Math.max(.34,Math.min(.76,i.restitution)),i.paceRetention=Math.max(.72,Math.min(.96,i.paceRetention)),i}function p0(s,e,t,n,i,r="easy",o,a){if(n)return{swingAccel:0,lateSwingFactor:0};let l=1;s==="overcast"?l=1.9:s==="night"&&(l=1.35),r==="realistic"&&(l*=s==="overcast"?1.75:s==="night"?1.6:1.45);const c=e==="test"?1.15:.85,h=o??(a===1?"new":"semi"),u=h==="new"?1.35:h==="old"?.32:.9,d=h==="new"?.12:h==="old"?-.1:0,f=a===5&&t==="flat"?.65:1,p=e==="test"?(t==="dusty"||t==="flat")&&Zt(i,.25)?.5:.25:.12,v=Math.max(.05,p+d),m=Zt(i,.5)?1:-1,g=l*c*u*f;return{swingAccel:m*Je(i,Math.min(.15,g*.4),Math.max(.2,g)),lateSwingFactor:v}}function m0(s,e,t,n){if(!s.isSpinner)return{spinDeviation:0,driftAccel:0,spinRpm:Je(n,900,1400)};let i=1;s.arm==="right"?i=s.style==="off_spin"?1:-1:i=s.style==="off_spin"?-1:1,e==="left"&&(i*=-1);const o=Zt(n,.14)?Je(n,.15,.4):Je(n,.75,1.85)*t,a=i*o,l=-i*Je(n,.08,.28),c=Je(n,1800,2600);return{spinDeviation:a,driftAccel:l,spinRpm:c}}function g0(s,e,t){const n=e==="over"?Je(t,.55,.72):Je(t,.68,.88);return(s==="right"?e==="over"?-1:1:e==="over"?1:-1)*n}function gp(s){const{seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,forcedTarget:c,callMode:h="lbw_only",tighterCalls:u=!1,testDay:d,ballAge:f}=s,p=Ps(e),v=i==="right"?1:-1;let m=!1,g=!1,_=!1;if(h==="lbw_wides"){const y=Ps(Xn(e,777)),E=y();E<.13?(m=!0,g=!0):E<.22&&(m=!0,g=!1,l==="realistic"&&y()<.25&&(_=!0))}let x;return c&&c!=="WIDE"&&c!=="FAIR"?x=c:l==="realistic"&&Zt(p,.17)?x="UMPIRES_CALL":x=Zt(p,.5)?"OUT":"NOT_OUT",vp({seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,targetTruth:x,legSign:v,attempt:0,missesBody:m,isWide:g,wideUmpiresCall:_,tighterCalls:u,testDay:d,ballAge:f})}function vp(s){const{seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,targetTruth:c,legSign:h,attempt:u,missesBody:d,isWide:f,wideUmpiresCall:p,tighterCalls:v=!1,testDay:m,ballAge:g}=s,_=Ps(Xn(e,u+1));let x="missing_off";if(c==="NOT_OUT"){const Te=_();Te<.24?x="missing_off":Te<.44?x="missing_leg":Te<.66?x="missing_high":Te<.84?x="outside_leg_pitch":x="outside_off_impact"}const y=r0(t,_,l);let E=y.length??a0(t.isSpinner,_,l);x==="missing_high"?E=t.isSpinner||_()<.5?"back_of_length":"short":E==="short"&&c!=="NOT_OUT"&&(E="back_of_length");const S=t.isSpinner?["forward_defence","sweep_miss","flick_miss","drive_miss","no_shot"]:["forward_defence","drive_miss","flick_miss","no_shot"],T=t.isSpinner?["forward_defence","back_defence","sweep_miss","flick_miss","no_shot"]:["forward_defence","back_defence","flick_miss","no_shot"],L=["back_defence","flick_miss","no_shot"];let b=dp(_,E==="yorker"?L:E==="full"?S:E==="good"?T:L);x==="outside_off_impact"&&b==="no_shot"&&(b="forward_defence");const M=t.style==="fast"?Je(_,138,150):t.style==="fast_medium"?Je(_,130,140):t.style==="medium_fast"?Je(_,120,132):Je(_,78,95),U=(t.isSpinner?Math.min(94,Math.max(78.5,M*y.speedMult)):M*y.speedMult)/3.6,k=o0(i),O=u>=6?.35:u>=2?.65:1,X=f0(o,t.isSpinner,_,m);X.restitution+=y.bounceDelta,X.paceRetention=Math.min(.97,X.paceRetention+y.paceRetentionDelta);const H=p0(r,a,o,t.isSpinner,_,l,g,m);let Z=H.swingAccel*y.swingMult*O;y.swingDir&&(Z=Math.abs(Z)*y.swingDir*k);const G=y.lateSwing??H.lateSwingFactor,re=l==="realistic";let{spinDeviation:q,driftAccel:se,spinRpm:be}=m0(t,i,X.spinMult,_);re&&(q*=1.3),m&&m>=4&&(se*=m===5?1.15:1.08);const $e=m!==void 0&&m>=4?2.75:2.35;q=Math.max(-$e,Math.min($e,q*y.turnMult*O)),se=Math.max(-.22,Math.min(.22,se*y.driftMult*O));const Y=g==="new"?1.15:g==="old"?.72:1;let ee=t.isSpinner?0:(Zt(_,.5)?1:-1)*Je(_,.05,X.seamMax*(re?1.5:1)*Y)*O;ee*=y.seamMult,y.seamDir&&!t.isSpinner&&(ee=Math.abs(ee)*y.seamDir*k);const xe={x:g0(t.arm,n,_),y:Je(_,1.94,2.12),z:Vt-1.05};let ae=b==="forward_defence"||b==="drive_miss"||b==="sweep_miss"?Je(_,1.65,2.05):Je(_,1.15,1.5);const Pe=l==="easy"?Go+.025:.025;let Ie=0,De;const[je,ie]=nd(E,t.isSpinner);let le=Je(_,je,ie);le<ae+.22&&(ae=Math.max(1.05,le-.22));const I=re&&!d&&!(c==="NOT_OUT"&&x==="outside_leg_pitch")&&u<4&&Zt(_,.1);I&&t.isSpinner&&x==="missing_high"&&(x=Zt(_,.5)?"missing_off":"missing_leg"),I&&(le=-.8,ae=Math.min(ae,1.45),t.isSpinner||(Z=k*Je(_,2.2,3.6)*O));const Ne=re&&!d&&c==="UMPIRES_CALL"&&Zt(_,v?.42:.35),ce=re&&!d&&c==="OUT"&&Zt(_,v?.28:.22);if(d){const Te=Es;De=-h*Es;const Le=Zt(_,.8);let Ye;p?Ye=Te+Je(_,-.015,.015):Ye=f?Te+(Le?Je(_,.03,.11):Je(_,.12,.22)):Te-(Le?Je(_,.03,.11):Je(_,.12,.22)),Ie=-h*Ye,b="no_shot"}else if(c==="OUT"){const Te=l==="easy"?it*.55:it*.92;Ie=Je(_,-Te,Te)}else if(c==="UMPIRES_CALL")Ne?Ie=Je(_,-it*.75,it*.75):Ie=(Zt(_,.5)?1:-1)*(it+Je(_,.008,at*.7));else switch(x){case"missing_off":Ie=-h*Je(_,it+Pe,it+Pe+(re?v?.055:.09:.14));break;case"missing_leg":Ie=h*Je(_,it+Pe,it+Pe+(re?v?.055:.09:.14));break;case"missing_high":Ie=Je(_,-.08,.08);break;case"outside_leg_pitch":Ie=h*Je(_,.08,v?.15:.22);break;case"outside_off_impact":Ie=-h*Je(_,it+Pe+(v?.01:.03),it+Pe+(v?.08:.15));break}const Ae=!1,me=!1,Ve=!1,Ee=Ve?{x:(Zt(_,.5)?1:-1)*(l==="easy"?.9:.35),y:l==="easy"?.35:.12,z:.4}:{x:0,y:0,z:0},P=xe.z/U;let w=(Ie-xe.x)/P;const V=-U;let j=I?(Te=>{const Le=P*1.12;return(Te-xe.y)/Le+.5*9.81*Le})(x==="missing_high"&&c==="NOT_OUT"?.78:.36):(Te=>{const Le=Math.max(.15,(xe.z-Te)/U);return-(xe.y-at)/Le-.5*9.81*Le})(le),ve={seed:e,bowler:t,bowlingSide:n,batsmanHand:i,shot:b,conditions:r,pitch:o,format:a,difficulty:l,releasePos:xe,releaseVel:{x:w,y:j,z:V},swingAccel:Z,lateSwingFactor:G,seamDeviation:ee,spinDeviation:q,driftAccel:se,spinRpm:be,restitution:X.restitution,paceRetention:X.paceRetention,padTarget:{x:Ie,y:.35,z:ae},batFirst:Ae,batAfterPad:me,hasEdge:Ve,edgeDeflection:Ee,appealIntensity:d?_()*.2:_(),variation:y.name,missesBody:d,isWide:f,wideLineX:De},te=to(ve);if(le>1)for(let Te=0;Te<8;Te++){if(!te.bouncePos)j-=.4;else{const Le=le-te.bouncePos.z;if(Math.abs(Le)<.05)break;j-=Le*.22}w+=(Ie-te.stumpsPos.x)/P*.6,ve={...ve,releaseVel:{x:w,y:j,z:V}},te=to(ve)}else if(I){const Te=x==="missing_high"&&c==="NOT_OUT"?.78:.42;for(let Le=0;Le<10;Le++){if(te.bouncePos!==null)j+=.8;else{const Ye=Te-te.impactPos.y;if(Math.abs(Ye)<.04)break;j+=Math.max(-.6,Math.min(.6,Ye*1.1))}w+=(Ie-te.stumpsPos.x)/P*.6,ve={...ve,releaseVel:{x:w,y:j,z:V}},te=to(ve)}}const Se=te.stumpsPos.y,nt=bn+at+(l==="easy"?Go+.04:.06),ue=I?[.22,bn*.86]:l==="easy"?[.14,bn*.72]:[.1,bn*.86],Ce=bn+at+.04,Ge=Ne&&!I?bn+Je(_,.006,at*.72):ce&&!I?bn-Je(_,.012,.055):x==="missing_high"&&c==="NOT_OUT"?I?Math.min(Ce,Math.max(Se,nt)):Math.max(Se,nt):Math.min(Math.max(Se,ue[0]),ue[1]);for(let Te=0;Te<12;Te++){const Le=Ie-te.stumpsPos.x,Ye=Ge-te.stumpsPos.y;if((!I||te.bouncePos===null)&&Math.abs(Le)<.008&&Math.abs(Ye)<.025)break;if(w+=Le/P*.75,te.bouncePos!==null)if(I)j+=.8;else{const F=t.isSpinner?5.6:9.6;if(te.bouncePos.z>F)j+=Math.min(.8,(te.bouncePos.z-le)*.22);else{const ge=Math.max(-.55,Math.min(.55,Ye*1.1));j-=ge}}else j+=Math.max(-.4,Math.min(.4,Ye*.9));ve={...ve,releaseVel:{x:w,y:j,z:V},padTarget:{x:te.impactPos.x,y:te.impactPos.y,z:ae}},te=to(ve)}if(!d&&c==="NOT_OUT"&&x==="outside_leg_pitch"){const Te=h*(it+Pe+.05);te.bouncePos&&te.bouncePos.x*h<=it+.01&&(w+=(Te-te.bouncePos.x)/Math.max(.2,te.bounceTime||.35),ve={...ve,releaseVel:{x:w,y:j,z:V}},te=to(ve))}let He=u0(te,ve);if(d){let Te=te.stumpsPos.x;for(let Q=1;Q<te.samples.length;Q++){const _e=te.samples[Q-1].pos,Me=te.samples[Q].pos;if(_e.z>=Zl&&Me.z<=Zl){const qe=_e.z-Me.z,Lt=qe>1e-6?(_e.z-Zl)/qe:0;Te=_e.x+Lt*(Me.x-_e.x);break}}const Le=Te*h<=0;De=Le?-h*Es:h*ch;const Ye=Le?Es:ch,F=Math.abs(Te),ge=p&&Math.abs(F-Ye)<=.025,K=!ge&&F>Ye;He={truth:ge?"UMPIRES_CALL":K?"WIDE":"FAIR",pitching:"outside_off",impact:"outside_off",wickets:"missing",batFirst:!1,batAfterPad:!1,shotOffered:!1,reason:ge?"UMPIRE'S CALL — ball clipped the wide line":K?"WIDE — ball passed outside the wide guideline":"FAIR DELIVERY — ball passed inside the wide guideline",minMargin:ge?.01:.15,missesBody:!0,isWide:K,wideLineX:De}}else{const Te=!I&&te.bouncePos!==null&&te.bouncePos.z>(t.isSpinner?6:10.2);if((He.truth!==c||I&&te.bouncePos!==null||Te)&&u<12)return vp({...s,attempt:u+1});He={...He,missesBody:!1,isWide:!1}}let Re="Full toss";if(te.bouncePos){const Te=te.bouncePos.z,Le=["yorker","full","good","back_of_length","short"];Re=td.short;for(const Ye of Le)if(Te<=nd(Ye,t.isSpinner)[1]){Re=td[Ye];break}}return ve={...ve,lengthLabel:Re},{params:ve,simulation:te,verdict:He}}const v0=2;function y0(s,e,t,n=null){if(s===null||e>As||e<0)return{points:0,correct:!1,timedOut:s===null,reviewAdjust:0};if(n?.reviewed&&n.overturned)return{points:-2,correct:!1,timedOut:!1,reviewAdjust:-2};if(!(t==="UMPIRES_CALL"?!0:s===t))return{points:0,correct:!1,timedOut:!1,reviewAdjust:0};const r=e<=Rs?5:3,o=n?.reviewed?v0:0;return{points:r+o,correct:!0,timedOut:!1,reviewAdjust:o}}function x0(s,e){if(s<=0)return 0;const t=Math.min(3,1+Math.floor(Math.max(0,e-1)/3)*.5);return Math.round(s*t)}class _0{constructor(){N(this,"ctx",null);N(this,"masterGain",null);N(this,"crowdGain",null);N(this,"sfxGain",null);N(this,"masterVol",.8);N(this,"crowdVol",.75);N(this,"sfxVol",.7);N(this,"muted",!1);N(this,"noiseBuf",null);document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.crowdGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.crowdGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume(),this.noiseBuf||(this.noiseBuf=this.createNoiseBuffer(4))}setVolumes(e,t,n,i){this.masterVol=e,this.crowdVol=t,this.sfxVol=n,this.muted=i,this.applyVolumes()}applyVolumes(){if(!this.ctx||!this.masterGain||!this.crowdGain||!this.sfxGain)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,e,.02),this.crowdGain.gain.setTargetAtTime(this.crowdVol,e,.02),this.sfxGain.gain.setTargetAtTime(this.sfxVol,e,.02)}createNoiseBuffer(e){if(!this.ctx)return null;const t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);let r=0,o=0,a=0;for(let l=0;l<t;l++){const c=Math.random()*2-1;r=.99765*r+c*.099046,o=.963*o+c*.2965164,a=.57*a+c*1.0526913,i[l]=(r+o+a+c*.1848)*.2}return n}connectPanned(e,t){const n=this.ctx;if(n.createStereoPanner){const i=n.createStereoPanner();i.pan.value=t,e.connect(i),i.connect(this.crowdGain)}else e.connect(this.crowdGain)}noiseBurst(e,t,n,i,r,o,a=0,l){const c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuf;const u=c.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(i,e),l&&u.frequency.exponentialRampToValueAtTime(l,e+t),u.Q.value=r;const d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(o,e+Math.min(.04,t*.3)),d.gain.exponentialRampToValueAtTime(1e-4,e+t),h.connect(u),u.connect(d),this.connectPanned(d,a),h.start(e,Math.random()*3),h.stop(e+t+.05)}clap(e,t,n){const i=1100+Math.random()*1300;this.noiseBurst(e,.035+Math.random()*.03,"bandpass",i,1.6,n,t),this.noiseBurst(e,.02,"highpass",3e3,.7,n*.4,t)}applause(){const t=this.ctx.currentTime+.03,n=2.6;for(let i=0;i<30;i++){const r=Math.random()*1.8-.9,o=.17+Math.random()*.1,a=Math.random()*.35,l=n*(.65+Math.random()*.35),c=.4+Math.random()*.3;for(let h=a;h<l;h+=o*(.92+Math.random()*.16)){const u=Math.min(1,h/.3)*Math.min(1,(l-h)/.8);u>.02&&this.clap(t+h,r,c*u)}}}groan(){const e=this.ctx,t=e.currentTime+.03,n=1.5,i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.5,t+.18),i.gain.setValueAtTime(.5,t+.55),i.gain.exponentialRampToValueAtTime(1e-4,t+n);for(const[o,a,l]of[[720,5,1],[1100,6,.55],[2500,8,.12]]){const c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(o,t),c.frequency.exponentialRampToValueAtTime(o*.82,t+n),c.Q.value=a;const h=e.createGain();h.gain.value=l,i.connect(c),c.connect(h),this.connectPanned(h,0)}const r=e.createGain();r.gain.value=.4,r.connect(i);for(let o=0;o<14;o++){const a=e.createOscillator();a.type="sawtooth";const l=(o%3===0?230:150)*(.9+Math.random()*.2),c=t+Math.random()*.12;a.frequency.setValueAtTime(l*1.06,c),a.frequency.exponentialRampToValueAtTime(l,c+.25),a.frequency.exponentialRampToValueAtTime(l*.72,t+n),a.connect(r),a.start(c),a.stop(t+n+.05)}this.noiseBurst(t,n,"bandpass",900,1.2,.25,0,500)}playFootstep(e=!0){if(!this.ctx||!this.sfxGain)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?95:130,t),n.frequency.exponentialRampToValueAtTime(40,t+.05),i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(.001,t+.06),n.connect(i),i.connect(this.sfxGain),n.start(t),n.stop(t+.07)}sfxBurst(e,t,n,i,r,o,a=.002,l){const c=this.ctx;if(!this.noiseBuf||!this.sfxGain)return;const h=c.createBufferSource();h.buffer=this.noiseBuf;const u=c.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(i,e),l&&u.frequency.exponentialRampToValueAtTime(l,e+t),u.Q.value=r;const d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(o,e+a),d.gain.exponentialRampToValueAtTime(1e-4,e+t),h.connect(u),u.connect(d),d.connect(this.sfxGain),h.start(e,Math.random()*3),h.stop(e+t+.03)}sfxBody(e,t,n,i,r){const o=this.ctx,a=o.createOscillator(),l=o.createGain();a.type="sine",a.frequency.setValueAtTime(t,e),a.frequency.exponentialRampToValueAtTime(n,e+i),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(r,e+.003),l.gain.exponentialRampToValueAtTime(1e-4,e+i),a.connect(l),l.connect(this.sfxGain),a.start(e),a.stop(e+i+.02)}playRelease(e,t){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=Math.max(0,Math.min(1,(t-75)/75));this.sfxBody(n,95,42,.11,.3+.15*i),this.sfxBurst(n,.08,"bandpass",900,.8,.12,.004),this.sfxBurst(n+.01,e?.24:.2,"bandpass",e?600:500,1.1,.1+.12*i,e?.07:.05,e?1800:2600),e&&(this.sfxBurst(n+.06,.03,"highpass",2800,.7,.16,.001),this.sfxBody(n+.06,1400,900,.03,.03))}playPitchBounce(e,t=120){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=.6+.4*Math.max(0,Math.min(1,(t-75)/75)),r=e==="bouncy"?240:e==="dusty"?150:e==="green"?185:200,o=e==="bouncy"?2600:e==="dusty"?1300:e==="green"?1600:2100;this.sfxBody(n,r,70,.07,.28*i),this.sfxBurst(n,.05,"lowpass",o,.7,.55*i,.0015),e==="dusty"?this.sfxBurst(n+.004,.12,"bandpass",3800,.8,.08,.004,2200):e==="green"&&this.sfxBurst(n+.003,.06,"bandpass",700,1.2,.1,.003)}playPadImpact(e,t=!1){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=e?n+.012:n;e&&(this.sfxBurst(n,.045,"bandpass",2700,14,t?.5:.22,.001),this.sfxBody(n,1900,1650,.06,t?.08:.035)),this.sfxBody(i,140,55,.1,.38),this.sfxBurst(i,.08,"bandpass",650,.9,.7,.0015,380),this.sfxBurst(i+.002,.035,"bandpass",1700,2.2,.22,.001)}playHowzat(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(220,e),t.frequency.linearRampToValueAtTime(340,e+.18),t.frequency.linearRampToValueAtTime(260,e+.45),n.type="bandpass",n.frequency.setValueAtTime(900,e),n.Q.value=3,i.gain.setValueAtTime(.01,e),i.gain.linearRampToValueAtTime(.28,e+.06),i.gain.exponentialRampToValueAtTime(.001,e+.5),t.connect(n),n.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.52)}playStumpsHit(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=(n,i,r,o)=>{if(!this.ctx||!this.sfxGain)return;const a=[{ratio:1,weight:1,d:o},{ratio:1.58,weight:.65,d:o*.78},{ratio:2.34,weight:.35,d:o*.55}];for(const l of a){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(i*l.ratio,n),h.gain.setValueAtTime(.001,n),h.gain.linearRampToValueAtTime(r*l.weight,n+.002),h.gain.exponentialRampToValueAtTime(8e-4,n+l.d),c.connect(h),h.connect(this.sfxGain),c.start(n),c.stop(n+l.d+.01)}if(this.noiseBuf){const l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(i*2.2,n),c.Q.value=1.8;const h=this.ctx.createGain();h.gain.setValueAtTime(r*.9,n),h.gain.exponentialRampToValueAtTime(.001,n+.01),l.connect(c),c.connect(h),h.connect(this.sfxGain),l.start(n),l.stop(n+.015)}};t(e,690,.24,.055),t(e+.044,830,.2,.05),t(e+.098,1080,.13,.04)}playTimerTick(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(880,e),n.gain.setValueAtTime(.12,e),n.gain.exponentialRampToValueAtTime(.001,e+.06),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.07)}playResultStinger(e){!this.ctx||!this.crowdGain||!this.noiseBuf||(e?this.applause():this.groan())}playUiClick(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(620,e),n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.03),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.04)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _u="170",b0=0,sd=1,M0=2,bu=1,hh=2,Ci=3,Oi=0,un=1,wn=2,ts=0,pr=1,uh=2,rd=3,od=4,S0=5,_s=100,w0=101,T0=102,E0=103,A0=104,R0=200,C0=201,L0=202,P0=203,dh=204,fh=205,I0=206,D0=207,N0=208,U0=209,k0=210,O0=211,F0=212,B0=213,z0=214,ph=0,mh=1,gh=2,Tr=3,vh=4,yh=5,xh=6,_h=7,Mu=0,V0=1,H0=2,ns=0,G0=1,W0=2,$0=3,yp=4,X0=5,q0=6,K0=7,ad="attached",Y0="detached",xp=300,Er=301,Ar=302,bh=303,Mh=304,Bl=306,In=1e3,Qi=1001,vl=1002,vn=1003,_p=1004,So=1005,Ln=1006,al=1007,Di=1008,Fi=1009,bp=1010,Mp=1011,Wo=1012,Su=1013,Is=1014,ri=1015,ua=1016,wu=1017,Tu=1018,Rr=1020,Sp=35902,wp=1021,Tp=1022,Vn=1023,Ep=1024,Ap=1025,mr=1026,Cr=1027,Eu=1028,Au=1029,Rp=1030,Ru=1031,Cu=1033,ll=33776,cl=33777,hl=33778,ul=33779,Sh=35840,wh=35841,Th=35842,Eh=35843,Ah=36196,Rh=37492,Ch=37496,Lh=37808,Ph=37809,Ih=37810,Dh=37811,Nh=37812,Uh=37813,kh=37814,Oh=37815,Fh=37816,Bh=37817,zh=37818,Vh=37819,Hh=37820,Gh=37821,dl=36492,Wh=36494,$h=36495,Cp=36283,Xh=36284,qh=36285,Kh=36286,$o=2300,Xo=2301,ic=2302,ld=2400,cd=2401,hd=2402,j0=2500,Z0=0,Lp=1,Yh=2,J0=3200,Q0=3201,Lu=0,eg=1,Yi="",Nt="srgb",yn="srgb-linear",zl="linear",xt="srgb",Bs=7680,ud=519,tg=512,ng=513,ig=514,Pp=515,sg=516,rg=517,og=518,ag=519,jh=35044,dd="300 es",Ni=2e3,yl=2001;class Wr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fd=1234567;const Po=Math.PI/180,Lr=180/Math.PI;function qn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function $t(s,e,t){return Math.max(e,Math.min(t,s))}function Pu(s,e){return(s%e+e)%e}function lg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function cg(s,e,t){return s!==e?(t-s)/(e-s):0}function Io(s,e,t){return(1-t)*s+t*e}function hg(s,e,t,n){return Io(s,e,1-Math.exp(-t*n))}function ug(s,e=1){return e-Math.abs(Pu(s,e*2)-e)}function dg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function fg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function pg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function mg(s,e){return s+Math.random()*(e-s)}function gg(s){return s*(.5-Math.random())}function vg(s){s!==void 0&&(fd=s);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yg(s){return s*Po}function xg(s){return s*Lr}function _g(s){return(s&s-1)===0&&s!==0}function bg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Mg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Sg(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function si(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function vt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ti={DEG2RAD:Po,RAD2DEG:Lr,generateUUID:qn,clamp:$t,euclideanModulo:Pu,mapLinear:lg,inverseLerp:cg,lerp:Io,damp:hg,pingpong:ug,smoothstep:dg,smootherstep:fg,randInt:pg,randFloat:mg,randFloatSpread:gg,seededRandom:vg,degToRad:yg,radToDeg:xg,isPowerOfTwo:_g,ceilPowerOfTwo:bg,floorPowerOfTwo:Mg,setQuaternionFromProperEuler:Sg,normalize:vt,denormalize:si};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qe{constructor(e,t,n,i,r,o,a,l,c){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],_=i[1],x=i[4],y=i[7],E=i[2],S=i[5],T=i[8];return r[0]=o*v+a*_+l*E,r[3]=o*m+a*x+l*S,r[6]=o*g+a*y+l*T,r[1]=c*v+h*_+u*E,r[4]=c*m+h*x+u*S,r[7]=c*g+h*y+u*T,r[2]=d*v+f*_+p*E,r[5]=d*m+f*x+p*S,r[8]=d*g+f*y+p*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sc=new Qe;function Ip(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wg(){const s=qo("canvas");return s.style.display="block",s}const pd={};function wo(s){s in pd||(pd[s]=!0,console.warn(s))}function Tg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Eg(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ag(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ot={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===xt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?zl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const md=[.64,.33,.3,.6,.15,.06],gd=[.2126,.7152,.0722],vd=[.3127,.329],yd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[yn]:{primaries:md,whitePoint:vd,transfer:zl,toXYZ:yd,fromXYZ:xd,luminanceCoefficients:gd,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:md,whitePoint:vd,transfer:xt,toXYZ:yd,fromXYZ:xd,luminanceCoefficients:gd,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}});let zs;class Rg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=qo("canvas")),zs.width=e.width,zs.height=e.height;const n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cg=0;class Dp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(rc(i[o].image)):r.push(rc(i[o]))}else r=rc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Rg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lg=0;class Xt extends Wr{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=Qi,i=Qi,r=Ln,o=Di,a=Vn,l=Fi,c=Xt.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=qn(),this.name="",this.source=new Dp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=xp;Xt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,n=0,i=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(f+1)/2,E=(g+1)/2,S=(h+d)/4,T=(u+v)/4,L=(p+m)/4;return x>y&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=T/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=L/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=T/r,i=L/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pg extends Wr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Xt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Dp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ds extends Pg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Np extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ig extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==p){let m=1-a;const g=l*d+c*f+h*p+u*v,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const E=Math.sqrt(x),S=Math.atan2(E,g*_);m=Math.sin(m*S)/E,a=Math.sin(a*S)/E}const y=a*_;if(l=l*m+d*y,c=c*m+f*y,h=h*m+p*y,u=u*m+v*y,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oc=new C,_d=new rn;class li{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),_a.subVectors(this.max,no),Vs.subVectors(e.a,no),Hs.subVectors(e.b,no),Gs.subVectors(e.c,no),Vi.subVectors(Hs,Vs),Hi.subVectors(Gs,Hs),as.subVectors(Vs,Gs);let t=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-as.z,as.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,as.z,0,-as.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-as.y,as.x,0];return!ac(t,Vs,Hs,Gs,_a)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,Vs,Hs,Gs,_a))?!1:(ba.crossVectors(Vi,Hi),t=[ba.x,ba.y,ba.z],ac(t,Vs,Hs,Gs,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Si=[new C,new C,new C,new C,new C,new C,new C,new C],Zn=new C,xa=new li,Vs=new C,Hs=new C,Gs=new C,Vi=new C,Hi=new C,as=new C,no=new C,_a=new C,ba=new C,ls=new C;function ac(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ls.fromArray(s,r);const a=i.x*Math.abs(ls.x)+i.y*Math.abs(ls.y)+i.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Dg=new li,io=new C,lc=new C;class vi{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);const t=io.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(io,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(lc)),this.expandByPoint(io.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new C,cc=new C,Ma=new C,Gi=new C,hc=new C,Sa=new C,uc=new C;class Vl{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){cc.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(cc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ma),a=Gi.dot(this.direction),l=-Gi.dot(Ma),c=Gi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(cc).addScaledVector(Ma,d),f}intersectSphere(e,t){wi.subVectors(e.center,this.origin);const n=wi.dot(this.direction),i=wi.dot(wi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,i,r){hc.subVectors(t,e),Sa.subVectors(n,e),uc.crossVectors(hc,Sa);let o=this.direction.dot(uc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);const l=a*this.direction.dot(Sa.crossVectors(Gi,Sa));if(l<0)return null;const c=a*this.direction.dot(hc.cross(Gi));if(c<0||l+c>o)return null;const h=-a*Gi.dot(uc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,p,v,m){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,v,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ng,e,Ug)}lookAt(e,t,n){const i=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Wi.crossVectors(n,En),Wi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Wi.crossVectors(n,En)),Wi.normalize(),wa.crossVectors(En,Wi),i[0]=Wi.x,i[4]=wa.x,i[8]=En.x,i[1]=Wi.y,i[5]=wa.y,i[9]=En.y,i[2]=Wi.z,i[6]=wa.z,i[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],x=n[7],y=n[11],E=n[15],S=i[0],T=i[4],L=i[8],b=i[12],M=i[1],R=i[5],U=i[9],k=i[13],O=i[2],X=i[6],H=i[10],Z=i[14],G=i[3],re=i[7],q=i[11],se=i[15];return r[0]=o*S+a*M+l*O+c*G,r[4]=o*T+a*R+l*X+c*re,r[8]=o*L+a*U+l*H+c*q,r[12]=o*b+a*k+l*Z+c*se,r[1]=h*S+u*M+d*O+f*G,r[5]=h*T+u*R+d*X+f*re,r[9]=h*L+u*U+d*H+f*q,r[13]=h*b+u*k+d*Z+f*se,r[2]=p*S+v*M+m*O+g*G,r[6]=p*T+v*R+m*X+g*re,r[10]=p*L+v*U+m*H+g*q,r[14]=p*b+v*k+m*Z+g*se,r[3]=_*S+x*M+y*O+E*G,r[7]=_*T+x*R+y*X+E*re,r[11]=_*L+x*U+y*H+E*q,r[15]=_*b+x*k+y*Z+E*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+g*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=u*m*c-v*d*c+v*l*f-a*m*f-u*l*g+a*d*g,x=p*d*c-h*m*c-p*l*f+o*m*f+h*l*g-o*d*g,y=h*v*c-p*u*c+p*a*f-o*v*f-h*a*g+o*u*g,E=p*u*l-h*v*l-p*a*d+o*v*d+h*a*m-o*u*m,S=t*_+n*x+i*y+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=_*T,e[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*g-n*d*g)*T,e[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*g+n*l*g)*T,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=x*T,e[5]=(h*m*r-p*d*r+p*i*f-t*m*f-h*i*g+t*d*g)*T,e[6]=(p*l*r-o*m*r-p*i*c+t*m*c+o*i*g-t*l*g)*T,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*T,e[8]=y*T,e[9]=(p*u*r-h*v*r-p*n*f+t*v*f+h*n*g-t*u*g)*T,e[10]=(o*v*r-p*a*r+p*n*c-t*v*c-o*n*g+t*a*g)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*T,e[12]=E*T,e[13]=(h*v*i-p*u*i+p*n*d-t*v*d-h*n*m+t*u*m)*T,e[14]=(p*a*i-o*v*i-p*n*l+t*v*l+o*n*m-t*a*m)*T,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,m=o*u,g=a*u,_=l*c,x=l*h,y=l*u,E=n.x,S=n.y,T=n.z;return i[0]=(1-(v+g))*E,i[1]=(f+y)*E,i[2]=(p-x)*E,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(d+g))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(p+x)*T,i[9]=(m-_)*T,i[10]=(1-(d+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ws.set(i[0],i[1],i[2]).length();const o=Ws.set(i[4],i[5],i[6]).length(),a=Ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Jn.copy(this);const c=1/r,h=1/o,u=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ni){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,p;if(a===Ni)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===yl)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ni){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h;let p,v;if(a===Ni)p=(o+r)*u,v=-2*u;else if(a===yl)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ws=new C,Jn=new Xe,Ng=new C(0,0,0),Ug=new C(1,1,1),Wi=new C,wa=new C,En=new C,bd=new Xe,Md=new rn;class ci{constructor(e=0,t=0,n=0,i=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class Up{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kg=0;const Sd=new C,$s=new rn,Ti=new Xe,Ta=new C,so=new C,Og=new C,Fg=new rn,wd=new C(1,0,0),Td=new C(0,1,0),Ed=new C(0,0,1),Ad={type:"added"},Bg={type:"removed"},Xs={type:"childadded",child:null},dc={type:"childremoved",child:null};class Mt extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new C,t=new ci,n=new rn,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Qe}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Up,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(wd,e)}rotateY(e){return this.rotateOnAxis(Td,e)}rotateZ(e){return this.rotateOnAxis(Ed,e)}translateOnAxis(e,t){return Sd.copy(e).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wd,e)}translateY(e){return this.translateOnAxis(Td,e)}translateZ(e){return this.translateOnAxis(Ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(so,Ta,this.up):Ti.lookAt(Ta,so,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),$s.setFromRotationMatrix(Ti),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ad),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ad),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Mt.DEFAULT_UP=new C(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new C,Ei=new C,fc=new C,Ai=new C,qs=new C,Ks=new C,Rd=new C,pc=new C,mc=new C,gc=new C,vc=new ut,yc=new ut,xc=new ut;class zn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qn.subVectors(e,t),i.cross(Qn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qn.subVectors(i,t),Ei.subVectors(n,t),fc.subVectors(e,t);const o=Qn.dot(Qn),a=Qn.dot(Ei),l=Qn.dot(fc),c=Ei.dot(Ei),h=Ei.dot(fc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return vc.setScalar(0),yc.setScalar(0),xc.setScalar(0),vc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),xc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(xc,r.z),o}static isFrontFacing(e,t,n,i){return Qn.subVectors(n,t),Ei.subVectors(e,t),Qn.cross(Ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Qn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return zn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;qs.subVectors(i,n),Ks.subVectors(r,n),pc.subVectors(e,n);const l=qs.dot(pc),c=Ks.dot(pc);if(l<=0&&c<=0)return t.copy(n);mc.subVectors(e,i);const h=qs.dot(mc),u=Ks.dot(mc);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(qs,o);gc.subVectors(e,r);const f=qs.dot(gc),p=Ks.dot(gc);if(p>=0&&f<=p)return t.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ks,a);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Rd.subVectors(r,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Rd,a);const g=1/(m+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(qs,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function _c(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Pu(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_c(o,r,e+1/3),this.g=_c(o,r,e),this.b=_c(o,r,e-1/3)}return ot.toWorkingColorSpace(this,i),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){const n=kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ot.fromWorkingColorSpace(ln.copy(this),e),Math.round($t(ln.r*255,0,255))*65536+Math.round($t(ln.g*255,0,255))*256+Math.round($t(ln.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(ln.copy(this),t);const n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Nt){ot.fromWorkingColorSpace(ln.copy(this),e);const t=ln.r,n=ln.g,i=ln.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ea);const n=Io($i.h,Ea.h,t),i=Io($i.s,Ea.s,t),r=Io($i.l,Ea.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Ue;Ue.NAMES=kp;let zg=0;class Kn extends Wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=qn(),this.name="",this.blending=pr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dh&&(n.blendSrc=this.blendSrc),this.blendDst!==fh&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ud&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bt extends Kn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new C,Aa=new he;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jh&&(e.usage=this.usage),e}}class xl extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Op extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class et extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Vg=0;const Nn=new Xe,bc=new Mt,Ys=new C,An=new li,ro=new li,Yt=new C;class Tt extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?Op:xl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(An.min,ro.min),An.expandByPoint(Yt),Yt.addVectors(An.max,ro.max),An.expandByPoint(Yt)):(An.expandByPoint(ro.min),An.expandByPoint(ro.max))}An.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),Yt.add(Ys)),i=Math.max(i,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new C,l[L]=new C;const c=new C,h=new C,u=new C,d=new he,f=new he,p=new he,v=new C,m=new C;function g(L,b,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(R),a[L].add(v),a[b].add(v),a[M].add(v),l[L].add(m),l[b].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,b=_.length;L<b;++L){const M=_[L],R=M.start,U=M.count;for(let k=R,O=R+U;k<O;k+=3)g(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const x=new C,y=new C,E=new C,S=new C;function T(L){E.fromBufferAttribute(i,L),S.copy(E);const b=a[L];x.copy(b),x.sub(E.multiplyScalar(E.dot(b))).normalize(),y.crossVectors(S,b);const R=y.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,R)}for(let L=0,b=_.length;L<b;++L){const M=_[L],R=M.start,U=M.count;for(let k=R,O=R+U;k<O;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cd=new Xe,cs=new Vl,Ra=new vi,Ld=new C,Ca=new C,La=new C,Pa=new C,Mc=new C,Ia=new C,Pd=new C,Da=new C;class We extends Mt{constructor(e=new Tt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Mc.fromBufferAttribute(u,e),o?Ia.addScaledVector(Mc,h):Ia.addScaledVector(Mc.sub(t),h))}t.add(Ia)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(Ra.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Ra,Ld)===null||cs.origin.distanceToSquared(Ld)>(e.far-e.near)**2))&&(Cd.copy(r).invert(),cs.copy(e.ray).applyMatrix4(Cd),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,E=x;y<E;y+=3){const S=a.getX(y),T=a.getX(y+1),L=a.getX(y+2);i=Na(this,g,e,n,c,h,u,S,T,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const _=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=Na(this,o,e,n,c,h,u,_,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,E=x;y<E;y+=3){const S=y,T=y+1,L=y+2;i=Na(this,g,e,n,c,h,u,S,T,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const _=m,x=m+1,y=m+2;i=Na(this,o,e,n,c,h,u,_,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Hg(s,e,t,n,i,r,o,a){let l;if(e.side===un?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Oi,a),l===null)return null;Da.copy(a),Da.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:s}}function Na(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ca),s.getVertexPosition(l,La),s.getVertexPosition(c,Pa);const h=Hg(s,e,t,n,Ca,La,Pa,Pd);if(h){const u=new C;zn.getBarycoord(Pd,Ca,La,Pa,u),i&&(h.uv=zn.getInterpolatedAttribute(i,a,l,c,u,new he)),r&&(h.uv1=zn.getInterpolatedAttribute(r,a,l,c,u,new he)),o&&(h.normal=zn.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new C,materialIndex:0};zn.getNormal(Ca,La,Pa,d.normal),h.face=d,h.barycoord=u}return h}class Hn extends Tt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function p(v,m,g,_,x,y,E,S,T,L,b){const M=y/T,R=E/L,U=y/2,k=E/2,O=S/2,X=T+1,H=L+1;let Z=0,G=0;const re=new C;for(let q=0;q<H;q++){const se=q*R-k;for(let be=0;be<X;be++){const $e=be*M-U;re[v]=$e*_,re[m]=se*x,re[g]=O,c.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[g]=S>0?1:-1,h.push(re.x,re.y,re.z),u.push(be/T),u.push(1-q/L),Z+=1}}for(let q=0;q<L;q++)for(let se=0;se<T;se++){const be=d+se+X*q,$e=d+se+X*(q+1),Y=d+(se+1)+X*(q+1),ee=d+(se+1)+X*q;l.push(be,$e,ee),l.push($e,Y,ee),G+=6}a.addGroup(f,G,b),f+=G,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function fn(s){const e={};for(let t=0;t<s.length;t++){const n=Pr(s[t]);for(const i in n)e[i]=n[i]}return e}function Gg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Fp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Bp={clone:Pr,merge:fn};var Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends Kn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class zp extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new C,Id=new he,Dd=new he;class pn extends zp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Dd),t.subVectors(Dd,Id)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Po*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const js=-90,Zs=1;class Xg extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new pn(js,Zs,e,t);i.layers=this.layers,this.add(i);const r=new pn(js,Zs,e,t);r.layers=this.layers,this.add(r);const o=new pn(js,Zs,e,t);o.layers=this.layers,this.add(o);const a=new pn(js,Zs,e,t);a.layers=this.layers,this.add(a);const l=new pn(js,Zs,e,t);l.layers=this.layers,this.add(l);const c=new pn(js,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Vp extends Xt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Er,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qg extends Ds{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vp(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hn(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ts});r.uniforms.tEquirect.value=t;const o=new We(i,r),a=t.minFilter;return t.minFilter===Di&&(t.minFilter=Ln),new Xg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Sc=new C,Kg=new C,Yg=new Qe;class ys{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Sc.subVectors(n,t).cross(Kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Sc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Yg.getNormalMatrix(e),i=this.coplanarPoint(Sc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new vi,Ua=new C;class Iu{constructor(e=new ys,t=new ys,n=new ys,i=new ys,r=new ys,o=new ys){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],v=i[10],m=i[11],g=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,m-f,y-g).normalize(),n[1].setComponents(l+r,d+c,m+f,y+g).normalize(),n[2].setComponents(l+o,d+h,m+p,y+_).normalize(),n[3].setComponents(l-o,d-h,m-p,y-_).normalize(),n[4].setComponents(l-a,d-u,m-v,y-x).normalize(),t===Ni)n[5].setComponents(l+a,d+u,m+v,y+x).normalize();else if(t===yl)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ua.x=i.normal.x>0?e.max.x:e.min.x,Ua.y=i.normal.y>0?e.max.y:e.min.y,Ua.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function jg(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class Gn extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const _=g*d-o;for(let x=0;x<c;x++){const y=x*u-r;p.push(y,-_,0),v.push(0,0,1),m.push(x/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){const x=_+c*g,y=_+c*(g+1),E=_+1+c*(g+1),S=_+1+c*g;f.push(x,y,S),f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iv=`#ifdef USE_AOMAP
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
#endif`,sv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rv=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hv=`#ifdef USE_IRIDESCENCE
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
#endif`,uv=`#ifdef USE_BUMPMAP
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_v=`#define PI 3.141592653589793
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
} // validated`,bv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fv=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hv=`uniform bool receiveShadow;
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
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kv=`PhysicalMaterial material;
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
#endif`,Yv=`struct PhysicalMaterial {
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
}`,jv=`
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`#ifdef USE_MORPHTARGETS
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
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,my=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xy=`#ifdef USE_NORMALMAP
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
#endif`,_y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,by=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,yx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,Sx=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Zg,alphahash_pars_fragment:Jg,alphamap_fragment:Qg,alphamap_pars_fragment:ev,alphatest_fragment:tv,alphatest_pars_fragment:nv,aomap_fragment:iv,aomap_pars_fragment:sv,batching_pars_vertex:rv,batching_vertex:ov,begin_vertex:av,beginnormal_vertex:lv,bsdfs:cv,iridescence_fragment:hv,bumpmap_pars_fragment:uv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:pv,clipping_planes_vertex:mv,color_fragment:gv,color_pars_fragment:vv,color_pars_vertex:yv,color_vertex:xv,common:_v,cube_uv_reflection_fragment:bv,defaultnormal_vertex:Mv,displacementmap_pars_vertex:Sv,displacementmap_vertex:wv,emissivemap_fragment:Tv,emissivemap_pars_fragment:Ev,colorspace_fragment:Av,colorspace_pars_fragment:Rv,envmap_fragment:Cv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Pv,envmap_pars_vertex:Iv,envmap_physical_pars_fragment:Gv,envmap_vertex:Dv,fog_vertex:Nv,fog_pars_vertex:Uv,fog_fragment:kv,fog_pars_fragment:Ov,gradientmap_pars_fragment:Fv,lightmap_pars_fragment:Bv,lights_lambert_fragment:zv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Hv,lights_toon_fragment:Wv,lights_toon_pars_fragment:$v,lights_phong_fragment:Xv,lights_phong_pars_fragment:qv,lights_physical_fragment:Kv,lights_physical_pars_fragment:Yv,lights_fragment_begin:jv,lights_fragment_maps:Zv,lights_fragment_end:Jv,logdepthbuf_fragment:Qv,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ny,map_fragment:iy,map_pars_fragment:sy,map_particle_fragment:ry,map_particle_pars_fragment:oy,metalnessmap_fragment:ay,metalnessmap_pars_fragment:ly,morphinstance_vertex:cy,morphcolor_vertex:hy,morphnormal_vertex:uy,morphtarget_pars_vertex:dy,morphtarget_vertex:fy,normal_fragment_begin:py,normal_fragment_maps:my,normal_pars_fragment:gy,normal_pars_vertex:vy,normal_vertex:yy,normalmap_pars_fragment:xy,clearcoat_normal_fragment_begin:_y,clearcoat_normal_fragment_maps:by,clearcoat_pars_fragment:My,iridescence_pars_fragment:Sy,opaque_fragment:wy,packing:Ty,premultiplied_alpha_fragment:Ey,project_vertex:Ay,dithering_fragment:Ry,dithering_pars_fragment:Cy,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Py,shadowmap_pars_fragment:Iy,shadowmap_pars_vertex:Dy,shadowmap_vertex:Ny,shadowmask_pars_fragment:Uy,skinbase_vertex:ky,skinning_pars_vertex:Oy,skinning_vertex:Fy,skinnormal_vertex:By,specularmap_fragment:zy,specularmap_pars_fragment:Vy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Gy,transmission_fragment:Wy,transmission_pars_fragment:$y,uv_pars_fragment:Xy,uv_pars_vertex:qy,uv_vertex:Ky,worldpos_vertex:Yy,background_vert:jy,background_frag:Zy,backgroundCube_vert:Jy,backgroundCube_frag:Qy,cube_vert:ex,cube_frag:tx,depth_vert:nx,depth_frag:ix,distanceRGBA_vert:sx,distanceRGBA_frag:rx,equirect_vert:ox,equirect_frag:ax,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:hx,meshbasic_frag:ux,meshlambert_vert:dx,meshlambert_frag:fx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:vx,meshphong_vert:yx,meshphong_frag:xx,meshphysical_vert:_x,meshphysical_frag:bx,meshtoon_vert:Mx,meshtoon_frag:Sx,points_vert:wx,points_frag:Tx,shadow_vert:Ex,shadow_frag:Ax,sprite_vert:Rx,sprite_frag:Cx},ye={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},di={basic:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:fn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:fn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:fn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:fn([ye.points,ye.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:fn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:fn([ye.common,ye.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:fn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:fn([ye.sprite,ye.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:fn([ye.common,ye.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:fn([ye.lights,ye.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};di.physical={uniforms:fn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const ka={r:0,b:0,g:0},us=new ci,Lx=new Xe;function Px(s,e,t,n,i,r,o){const a=new Ue(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const y=p(_);y===null?g(a,l):y&&y.isColor&&(g(y,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const y=p(x);y&&(y.isCubeTexture||y.mapping===Bl)?(h===void 0&&(h=new We(new Hn(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Pr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),us.copy(x.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(us)),h.material.toneMapped=ot.getTransfer(y.colorSpace)!==xt,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new We(new Gn(2,2),new pi({name:"BackgroundMaterial",uniforms:Pr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ot.getTransfer(y.colorSpace)!==xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,x){_.getRGB(ka,Fp(s)),n.buffers.color.setClear(ka.r,ka.g,ka.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,g(a,l)},render:v,addToRenderList:m}}function Ix(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(M,R,U,k,O){let X=!1;const H=u(k,U,R);r!==H&&(r=H,c(r.object)),X=f(M,k,U,O),X&&p(M,k,U,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(M,R,U,k),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,R,U){const k=U.wireframe===!0;let O=n[M.id];O===void 0&&(O={},n[M.id]=O);let X=O[R.id];X===void 0&&(X={},O[R.id]=X);let H=X[k];return H===void 0&&(H=d(l()),X[k]=H),H}function d(M){const R=[],U=[],k=[];for(let O=0;O<t;O++)R[O]=0,U[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,R,U,k){const O=r.attributes,X=R.attributes;let H=0;const Z=U.getAttributes();for(const G in Z)if(Z[G].location>=0){const q=O[G];let se=X[G];if(se===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),q===void 0||q.attribute!==se||se&&q.data!==se.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function p(M,R,U,k){const O={},X=R.attributes;let H=0;const Z=U.getAttributes();for(const G in Z)if(Z[G].location>=0){let q=X[G];q===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));const se={};se.attribute=q,q&&q.data&&(se.data=q.data),O[G]=se,H++}r.attributes=O,r.attributesNum=H,r.index=k}function v(){const M=r.newAttributes;for(let R=0,U=M.length;R<U;R++)M[R]=0}function m(M){g(M,0)}function g(M,R){const U=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;U[M]=1,k[M]===0&&(s.enableVertexAttribArray(M),k[M]=1),O[M]!==R&&(s.vertexAttribDivisor(M,R),O[M]=R)}function _(){const M=r.newAttributes,R=r.enabledAttributes;for(let U=0,k=R.length;U<k;U++)R[U]!==M[U]&&(s.disableVertexAttribArray(U),R[U]=0)}function x(M,R,U,k,O,X,H){H===!0?s.vertexAttribIPointer(M,R,U,O,X):s.vertexAttribPointer(M,R,U,k,O,X)}function y(M,R,U,k){v();const O=k.attributes,X=U.getAttributes(),H=R.defaultAttributeValues;for(const Z in X){const G=X[Z];if(G.location>=0){let re=O[Z];if(re===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){const q=re.normalized,se=re.itemSize,be=e.get(re);if(be===void 0)continue;const $e=be.buffer,Y=be.type,ee=be.bytesPerElement,xe=Y===s.INT||Y===s.UNSIGNED_INT||re.gpuType===Su;if(re.isInterleavedBufferAttribute){const ae=re.data,Pe=ae.stride,Ie=re.offset;if(ae.isInstancedInterleavedBuffer){for(let De=0;De<G.locationSize;De++)g(G.location+De,ae.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let De=0;De<G.locationSize;De++)m(G.location+De);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let De=0;De<G.locationSize;De++)x(G.location+De,se/G.locationSize,Y,q,Pe*ee,(Ie+se/G.locationSize*De)*ee,xe)}else{if(re.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)g(G.location+ae,re.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ae=0;ae<G.locationSize;ae++)m(G.location+ae);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let ae=0;ae<G.locationSize;ae++)x(G.location+ae,se/G.locationSize,Y,q,se*ee,se/G.locationSize*ae*ee,xe)}}else if(H!==void 0){const q=H[Z];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(G.location,q);break;case 3:s.vertexAttrib3fv(G.location,q);break;case 4:s.vertexAttrib4fv(G.location,q);break;default:s.vertexAttrib1fv(G.location,q)}}}}_()}function E(){L();for(const M in n){const R=n[M];for(const U in R){const k=R[U];for(const O in k)h(k[O].object),delete k[O];delete R[U]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const U in R){const k=R[U];for(const O in k)h(k[O].object),delete k[O];delete R[U]}delete n[M.id]}function T(M){for(const R in n){const U=n[R];if(U[M.id]===void 0)continue;const k=U[M.id];for(const O in k)h(k[O].object),delete k[O];delete U[M.id]}}function L(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Dx(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Vn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const L=T===ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Fi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ri&&!L)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:E,maxSamples:S}}function Ux(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new ys,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,x=_*4;let y=g.clippingState||null;l.value=y,y=h(p,d,x,f);for(let E=0;E!==x;++E)y[E]=t[E];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,y=f;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function kx(s){let e=new WeakMap;function t(o,a){return a===bh?o.mapping=Er:a===Mh&&(o.mapping=Ar),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===bh||a===Mh)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new qg(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Du extends zp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const lr=4,Nd=[.125,.215,.35,.446,.526,.582],bs=20,wc=new Du,Ud=new Ue;let Tc=null,Ec=0,Ac=0,Rc=!1;const xs=(1+Math.sqrt(5))/2,Js=1/xs,kd=[new C(-xs,Js,0),new C(xs,Js,0),new C(-Js,0,xs),new C(Js,0,xs),new C(0,xs,-Js),new C(0,xs,Js),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class Od{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,Ec,Ac),this._renderer.xr.enabled=Rc,e.scissorTest=!1,Oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:ua,format:Vn,colorSpace:yn,depthBuffer:!1},i=Fd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(r)),this._blurMaterial=Fx(r,e,t)}return i}_compileMaterial(e){const t=new We(this._lodPlanes[0],e);this._renderer.compile(t,wc)}_sceneToCubeUV(e,t,n,i){const a=new pn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ud),h.toneMapping=ns,h.autoClear=!1;const f=new Bt({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),p=new We(new Hn,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Ud),v=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):_===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const x=this._cubeSize;Oa(i,_*x,g>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Er||e.mapping===Ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Oa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,wc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kd[(i-r-1)%kd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new We(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);const g=[];let _=0;for(let T=0;T<bs;++T){const L=T/v,b=Math.exp(-L*L/2);g.push(b),T===0?_+=b:T<m&&(_+=2*b)}for(let T=0;T<g.length;T++)g[T]=g[T]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;const y=this._sizeLods[i],E=3*y*(i>x-lr?i-x+lr:0),S=4*(this._cubeSize-y);Oa(t,E,S,3*y,2*y),l.setRenderTarget(t),l.render(u,wc)}}function Ox(s){const e=[],t=[],n=[];let i=s;const r=s-lr+1+Nd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-lr?l=Nd[o-s+lr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,m=2,g=1,_=new Float32Array(v*p*f),x=new Float32Array(m*p*f),y=new Float32Array(g*p*f);for(let S=0;S<f;S++){const T=S%3*2/3-1,L=S>2?0:-1,b=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];_.set(b,v*p*S),x.set(d,m*p*S);const M=[S,S,S,S,S,S];y.set(M,g*p*S)}const E=new Tt;E.setAttribute("position",new Ht(_,v)),E.setAttribute("uv",new Ht(x,m)),E.setAttribute("faceIndex",new Ht(y,g)),e.push(E),i>lr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fd(s,e,t){const n=new Ds(s,e,t);return n.texture.mapping=Bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Fx(s,e,t){const n=new Float32Array(bs),i=new C(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Bd(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function zd(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Nu(){return`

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
	`}function Bx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===bh||l===Mh,h=l===Er||l===Ar;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Od(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Od(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&wo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vx(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);for(const p in d.morphAttributes){const v=d.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const p in f){const v=f[p];for(let m=0,g=v.length;m<g;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let x=0,y=_.length;x<y;x+=3){const E=_[x+0],S=_[x+1],T=_[x+2];d.push(E,S,S,T,T,E)}}else if(p!==void 0){const _=p.array;v=p.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const E=x+0,S=x+1,T=x+2;d.push(E,S,S,T,T,E)}}else return;const m=new(Ip(d)?Op:xl)(d,1);m.version=v;const g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Hx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];t.update(m,n,1)}function u(d,f,p,v){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let g=0;for(let _=0;_<p;_++)g+=f[_]*v[_];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gx(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Wx(s,e,t){const n=new WeakMap,i=new ut;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const S=new Float32Array(y*E*4*u),T=new Np(S,y,E,u);T.type=ri,T.needsUpdate=!0;const L=x*4;for(let M=0;M<u;M++){const R=m[M],U=g[M],k=_[M],O=y*E*4*M;for(let X=0;X<R.count;X++){const H=X*L;f===!0&&(i.fromBufferAttribute(R,X),S[O+H+0]=i.x,S[O+H+1]=i.y,S[O+H+2]=i.z,S[O+H+3]=0),p===!0&&(i.fromBufferAttribute(U,X),S[O+H+4]=i.x,S[O+H+5]=i.y,S[O+H+6]=i.z,S[O+H+7]=0),v===!0&&(i.fromBufferAttribute(k,X),S[O+H+8]=i.x,S[O+H+9]=i.y,S[O+H+10]=i.z,S[O+H+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new he(y,E)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function $x(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Gp extends Xt{constructor(e,t,n,i,r,o,a,l,c,h=mr){if(h!==mr&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===mr&&(n=Is),n===void 0&&h===Cr&&(n=Rr),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Wp=new Xt,Vd=new Gp(1,1),$p=new Np,Xp=new Ig,qp=new Vp,Hd=[],Gd=[],Wd=new Float32Array(16),$d=new Float32Array(9),Xd=new Float32Array(4);function $r(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Hd[i];if(r===void 0&&(r=new Float32Array(i),Hd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Hl(s,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Xx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),Kt(t,e)}}function Kx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),Kt(t,e)}}function Yx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),Kt(t,e)}}function jx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;Xd.set(n),s.uniformMatrix2fv(this.addr,!1,Xd),Kt(t,n)}}function Zx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;$d.set(n),s.uniformMatrix3fv(this.addr,!1,$d),Kt(t,n)}}function Jx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;Wd.set(n),s.uniformMatrix4fv(this.addr,!1,Wd),Kt(t,n)}}function Qx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function e_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),Kt(t,e)}}function t_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),Kt(t,e)}}function n_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),Kt(t,e)}}function i_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function s_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),Kt(t,e)}}function r_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),Kt(t,e)}}function o_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),Kt(t,e)}}function a_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Vd.compareFunction=Pp,r=Vd):r=Wp,t.setTexture2D(e||r,i)}function l_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xp,i)}function c_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||qp,i)}function h_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||$p,i)}function u_(s){switch(s){case 5126:return Xx;case 35664:return qx;case 35665:return Kx;case 35666:return Yx;case 35674:return jx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Qx;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function d_(s,e){s.uniform1fv(this.addr,e)}function f_(s,e){const t=$r(e,this.size,2);s.uniform2fv(this.addr,t)}function p_(s,e){const t=$r(e,this.size,3);s.uniform3fv(this.addr,t)}function m_(s,e){const t=$r(e,this.size,4);s.uniform4fv(this.addr,t)}function g_(s,e){const t=$r(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function v_(s,e){const t=$r(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function y_(s,e){const t=$r(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function x_(s,e){s.uniform1iv(this.addr,e)}function __(s,e){s.uniform2iv(this.addr,e)}function b_(s,e){s.uniform3iv(this.addr,e)}function M_(s,e){s.uniform4iv(this.addr,e)}function S_(s,e){s.uniform1uiv(this.addr,e)}function w_(s,e){s.uniform2uiv(this.addr,e)}function T_(s,e){s.uniform3uiv(this.addr,e)}function E_(s,e){s.uniform4uiv(this.addr,e)}function A_(s,e,t){const n=this.cache,i=e.length,r=Hl(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Wp,r[o])}function R_(s,e,t){const n=this.cache,i=e.length,r=Hl(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Xp,r[o])}function C_(s,e,t){const n=this.cache,i=e.length,r=Hl(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||qp,r[o])}function L_(s,e,t){const n=this.cache,i=e.length,r=Hl(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||$p,r[o])}function P_(s){switch(s){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return b_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return w_;case 36295:return T_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return L_}}class I_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}}class D_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}}class N_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Cc=/(\w+)(\])?(\[|\.)?/g;function qd(s,e){s.seq.push(e),s.map[e.id]=e}function U_(s,e,t){const n=s.name,i=n.length;for(Cc.lastIndex=0;;){const r=Cc.exec(n),o=Cc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){qd(t,c===void 0?new I_(a,s,e):new D_(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new N_(a),qd(t,u)),t=u}}}class fl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);U_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Kd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const k_=37297;let O_=0;function F_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Yd=new Qe;function B_(s){ot._getMatrix(Yd,ot.workingColorSpace,s);const e=`mat3( ${Yd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case zl:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function jd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+F_(s.getShaderSource(e),o)}else return i}function z_(s,e){const t=B_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function V_(s,e){let t;switch(e){case G0:t="Linear";break;case W0:t="Reinhard";break;case $0:t="Cineon";break;case yp:t="ACESFilmic";break;case q0:t="AgX";break;case K0:t="Neutral";break;case X0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fa=new C;function H_(){ot.getLuminanceCoefficients(Fa);const s=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function W_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function To(s){return s!==""}function Zd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const X_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(s){return s.replace(X_,K_)}const q_=new Map;function K_(s,e){let t=tt[e];if(t===void 0){const n=q_.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zh(t)}const Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(s){return s.replace(Y_,j_)}function j_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ef(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Z_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function J_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Er:case Ar:e="ENVMAP_TYPE_CUBE";break;case Bl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ar:e="ENVMAP_MODE_REFRACTION";break}return e}function eb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mu:e="ENVMAP_BLENDING_MULTIPLY";break;case V0:e="ENVMAP_BLENDING_MIX";break;case H0:e="ENVMAP_BLENDING_ADD";break}return e}function tb(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nb(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Z_(t),c=J_(t),h=Q_(t),u=eb(t),d=tb(t),f=G_(t),p=W_(r),v=i.createProgram();let m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(To).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(To).join(`
`),g.length>0&&(g+=`
`)):(m=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),g=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?tt.tonemapping_pars_fragment:"",t.toneMapping!==ns?V_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,z_("linearToOutputTexel",t.outputColorSpace),H_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),o=Zh(o),o=Zd(o,t),o=Jd(o,t),a=Zh(a),a=Zd(a,t),a=Jd(a,t),o=Qd(o),a=Qd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=_+m+o,y=_+g+a,E=Kd(i,i.VERTEX_SHADER,x),S=Kd(i,i.FRAGMENT_SHADER,y);i.attachShader(v,E),i.attachShader(v,S),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(R){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(E).trim(),O=i.getShaderInfoLog(S).trim();let X=!0,H=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,S);else{const Z=jd(i,E,"vertex"),G=jd(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+Z+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||O==="")&&(H=!1);H&&(R.diagnostics={runnable:X,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:O,prefix:g}})}i.deleteShader(E),i.deleteShader(S),L=new fl(i,v),b=$_(i,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,k_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=S,this}let ib=0;class sb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new rb(e),t.set(e,n)),n}}class rb{constructor(e){this.id=ib++,this.code=e,this.usedTimes=0}}function ob(s,e,t,n,i,r,o){const a=new Up,l=new sb,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,R,U,k){const O=U.fog,X=k.geometry,H=b.isMeshStandardMaterial?U.environment:null,Z=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),G=Z&&Z.mapping===Bl?Z.image.height:null,re=p[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=q!==void 0?q.length:0;let be=0;X.morphAttributes.position!==void 0&&(be=1),X.morphAttributes.normal!==void 0&&(be=2),X.morphAttributes.color!==void 0&&(be=3);let $e,Y,ee,xe;if(re){const gt=di[re];$e=gt.vertexShader,Y=gt.fragmentShader}else $e=b.vertexShader,Y=b.fragmentShader,l.update(b),ee=l.getVertexShaderID(b),xe=l.getFragmentShaderID(b);const ae=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),Ie=k.isInstancedMesh===!0,De=k.isBatchedMesh===!0,je=!!b.map,ie=!!b.matcap,le=!!Z,I=!!b.aoMap,Ne=!!b.lightMap,ce=!!b.bumpMap,Ae=!!b.normalMap,me=!!b.displacementMap,Ve=!!b.emissiveMap,Ee=!!b.metalnessMap,P=!!b.roughnessMap,w=b.anisotropy>0,V=b.clearcoat>0,J=b.dispersion>0,oe=b.iridescence>0,j=b.sheen>0,ve=b.transmission>0,te=w&&!!b.anisotropyMap,Se=V&&!!b.clearcoatMap,nt=V&&!!b.clearcoatNormalMap,ue=V&&!!b.clearcoatRoughnessMap,Ce=oe&&!!b.iridescenceMap,Ge=oe&&!!b.iridescenceThicknessMap,He=j&&!!b.sheenColorMap,Re=j&&!!b.sheenRoughnessMap,Te=!!b.specularMap,Le=!!b.specularColorMap,Ye=!!b.specularIntensityMap,F=ve&&!!b.transmissionMap,ge=ve&&!!b.thicknessMap,K=!!b.gradientMap,Q=!!b.alphaMap,_e=b.alphaTest>0,Me=!!b.alphaHash,qe=!!b.extensions;let Lt=ns;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Lt=s.toneMapping);const on={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:$e,fragmentShader:Y,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:xe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:De,batchingColor:De&&k._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&k.instanceColor!==null,instancingMorph:Ie&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:yn,alphaToCoverage:!!b.alphaToCoverage,map:je,matcap:ie,envMap:le,envMapMode:le&&Z.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Ne,bumpMap:ce,normalMap:Ae,displacementMap:d&&me,emissiveMap:Ve,normalMapObjectSpace:Ae&&b.normalMapType===eg,normalMapTangentSpace:Ae&&b.normalMapType===Lu,metalnessMap:Ee,roughnessMap:P,anisotropy:w,anisotropyMap:te,clearcoat:V,clearcoatMap:Se,clearcoatNormalMap:nt,clearcoatRoughnessMap:ue,dispersion:J,iridescence:oe,iridescenceMap:Ce,iridescenceThicknessMap:Ge,sheen:j,sheenColorMap:He,sheenRoughnessMap:Re,specularMap:Te,specularColorMap:Le,specularIntensityMap:Ye,transmission:ve,transmissionMap:F,thicknessMap:ge,gradientMap:K,opaque:b.transparent===!1&&b.blending===pr&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:_e,alphaHash:Me,combine:b.combine,mapUv:je&&v(b.map.channel),aoMapUv:I&&v(b.aoMap.channel),lightMapUv:Ne&&v(b.lightMap.channel),bumpMapUv:ce&&v(b.bumpMap.channel),normalMapUv:Ae&&v(b.normalMap.channel),displacementMapUv:me&&v(b.displacementMap.channel),emissiveMapUv:Ve&&v(b.emissiveMap.channel),metalnessMapUv:Ee&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:te&&v(b.anisotropyMap.channel),clearcoatMapUv:Se&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:nt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:He&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(b.sheenRoughnessMap.channel),specularMapUv:Te&&v(b.specularMap.channel),specularColorMapUv:Le&&v(b.specularColorMap.channel),specularIntensityMapUv:Ye&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:ge&&v(b.thicknessMap.channel),alphaMapUv:Q&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ae||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(je||Q),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:je&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===xt,decodeVideoTextureEmissive:Ve&&b.emissiveMap.isVideoTexture===!0&&ot.getTransfer(b.emissiveMap.colorSpace)===xt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wn,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&b.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return on.vertexUv1s=c.has(1),on.vertexUv2s=c.has(2),on.vertexUv3s=c.has(3),c.clear(),on}function g(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(M,b),x(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const M=p[b.type];let R;if(M){const U=di[M];R=Bp.clone(U.uniforms)}else R=b.uniforms;return R}function E(b,M){let R;for(let U=0,k=h.length;U<k;U++){const O=h[U];if(O.cacheKey===M){R=O,++R.usedTimes;break}}return R===void 0&&(R=new nb(s,M,b,r),h.push(R)),R}function S(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:L}}function ab(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function lb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function tf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function nf(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,p,v,m){let g=s[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},s[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=v,g.group=m),e++,g}function a(u,d,f,p,v,m){const g=o(u,d,f,p,v,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function l(u,d,f,p,v,m){const g=o(u,d,f,p,v,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function c(u,d){t.length>1&&t.sort(u||lb),n.length>1&&n.sort(d||tf),i.length>1&&i.sort(d||tf)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function cb(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new nf,s.set(n,[o])):i>=r.length?(o=new nf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function hb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ue};break;case"SpotLight":t={position:new C,direction:new C,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function ub(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let db=0;function fb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function pb(s){const e=new hb,t=ub(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,r=new Xe,o=new Xe;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,_=0,x=0,y=0,E=0,S=0,T=0;c.sort(fb);for(let b=0,M=c.length;b<M;b++){const R=c[b],U=R.color,k=R.intensity,O=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*k,u+=U.g*k,d+=U.b*k;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],k);T++}else if(R.isDirectionalLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,G=t.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=R.shadow.matrix,_++}n.directional[f]=H,f++}else if(R.isSpotLight){const H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(U).multiplyScalar(k),H.distance=O,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[v]=H;const Z=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,Z.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[v]=Z.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=X,y++}v++}else if(R.isRectAreaLight){const H=e.get(R);H.color.copy(U).multiplyScalar(k),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=H,m++}else if(R.isPointLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){const Z=R.shadow,G=t.get(R);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=R.shadow.matrix,x++}n.point[p]=H,p++}else if(R.isHemisphereLight){const H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(k),H.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[g]=H,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==g||L.numDirectionalShadows!==_||L.numPointShadows!==x||L.numSpotShadows!==y||L.numSpotMaps!==E||L.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,L.directionalLength=f,L.pointLength=p,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=g,L.numDirectionalShadows=_,L.numPointShadows=x,L.numSpotShadows=y,L.numSpotMaps=E,L.numLightProbes=T,n.version=db++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0;const m=h.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){const x=c[g];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function sf(s){const e=new pb(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function mb(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new sf(s),e.set(i,[a])):r>=o.length?(a=new sf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class gb extends Kn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vb extends Kn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xb=`uniform sampler2D shadow_pass;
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
}`;function _b(s,e,t){let n=new Iu;const i=new he,r=new he,o=new ut,a=new gb({depthPacking:Q0}),l=new vb,c={},h=t.maxTextureSize,u={[Oi]:un,[un]:Oi,[wn]:wn},d=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:yb,fragmentShader:xb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Tt;p.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new We(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let g=this.type;this.render=function(S,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ts),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=g!==Ci&&this.type===Ci,O=g===Ci&&this.type!==Ci;for(let X=0,H=S.length;X<H;X++){const Z=S[X],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const re=G.getFrameExtents();if(i.multiply(re),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/re.x),i.x=r.x*re.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/re.y),i.y=r.y*re.y,G.mapSize.y=r.y)),G.map===null||k===!0||O===!0){const se=this.type!==Ci?{minFilter:vn,magFilter:vn}:{};G.map!==null&&G.map.dispose(),G.map=new Ds(i.x,i.y,se),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const q=G.getViewportCount();for(let se=0;se<q;se++){const be=G.getViewport(se);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),U.viewport(o),G.updateMatrices(Z,se),n=G.getFrustum(),y(T,L,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Ci&&_(G,L),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,R)};function _(S,T){const L=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ds(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,L,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,L,f,v,null)}function x(S,T,L,b){let M=null;const R=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=L.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const U=M.uuid,k=T.uuid;let O=c[U];O===void 0&&(O={},c[U]=O);let X=O[k];X===void 0&&(X=M.clone(),O[k]=X,T.addEventListener("dispose",E)),M=X}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Ci?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=L}return M}function y(S,T,L,b,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ci)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);const k=e.update(S),O=S.material;if(Array.isArray(O)){const X=k.groups;for(let H=0,Z=X.length;H<Z;H++){const G=X[H],re=O[G.materialIndex];if(re&&re.visible){const q=x(S,re,b,M);S.onBeforeShadow(s,S,T,L,k,q,G),s.renderBufferDirect(L,null,k,q,S,G),S.onAfterShadow(s,S,T,L,k,q,G)}}}else if(O.visible){const X=x(S,O,b,M);S.onBeforeShadow(s,S,T,L,k,X,null),s.renderBufferDirect(L,null,k,X,S,null),S.onAfterShadow(s,S,T,L,k,X,null)}}const U=S.children;for(let k=0,O=U.length;k<O;k++)y(U[k],T,L,b,M)}function E(S){S.target.removeEventListener("dispose",E);for(const L in c){const b=c[L],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const bb={[ph]:mh,[gh]:xh,[vh]:_h,[Tr]:yh,[mh]:ph,[xh]:gh,[_h]:vh,[yh]:Tr};function Mb(s,e){function t(){let F=!1;const ge=new ut;let K=null;const Q=new ut(0,0,0,0);return{setMask:function(_e){K!==_e&&!F&&(s.colorMask(_e,_e,_e,_e),K=_e)},setLocked:function(_e){F=_e},setClear:function(_e,Me,qe,Lt,on){on===!0&&(_e*=Lt,Me*=Lt,qe*=Lt),ge.set(_e,Me,qe,Lt),Q.equals(ge)===!1&&(s.clearColor(_e,Me,qe,Lt),Q.copy(ge))},reset:function(){F=!1,K=null,Q.set(-1,0,0,0)}}}function n(){let F=!1,ge=!1,K=null,Q=null,_e=null;return{setReversed:function(Me){if(ge!==Me){const qe=e.get("EXT_clip_control");ge?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const Lt=_e;_e=null,this.setClear(Lt)}ge=Me},getReversed:function(){return ge},setTest:function(Me){Me?ae(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(Me){K!==Me&&!F&&(s.depthMask(Me),K=Me)},setFunc:function(Me){if(ge&&(Me=bb[Me]),Q!==Me){switch(Me){case ph:s.depthFunc(s.NEVER);break;case mh:s.depthFunc(s.ALWAYS);break;case gh:s.depthFunc(s.LESS);break;case Tr:s.depthFunc(s.LEQUAL);break;case vh:s.depthFunc(s.EQUAL);break;case yh:s.depthFunc(s.GEQUAL);break;case xh:s.depthFunc(s.GREATER);break;case _h:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=Me}},setLocked:function(Me){F=Me},setClear:function(Me){_e!==Me&&(ge&&(Me=1-Me),s.clearDepth(Me),_e=Me)},reset:function(){F=!1,K=null,Q=null,_e=null,ge=!1}}}function i(){let F=!1,ge=null,K=null,Q=null,_e=null,Me=null,qe=null,Lt=null,on=null;return{setTest:function(gt){F||(gt?ae(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(gt){ge!==gt&&!F&&(s.stencilMask(gt),ge=gt)},setFunc:function(gt,Yn,bi){(K!==gt||Q!==Yn||_e!==bi)&&(s.stencilFunc(gt,Yn,bi),K=gt,Q=Yn,_e=bi)},setOp:function(gt,Yn,bi){(Me!==gt||qe!==Yn||Lt!==bi)&&(s.stencilOp(gt,Yn,bi),Me=gt,qe=Yn,Lt=bi)},setLocked:function(gt){F=gt},setClear:function(gt){on!==gt&&(s.clearStencil(gt),on=gt)},reset:function(){F=!1,ge=null,K=null,Q=null,_e=null,Me=null,qe=null,Lt=null,on=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,v=!1,m=null,g=null,_=null,x=null,y=null,E=null,S=null,T=new Ue(0,0,0),L=0,b=!1,M=null,R=null,U=null,k=null,O=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Z=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=Z>=2);let re=null,q={};const se=s.getParameter(s.SCISSOR_BOX),be=s.getParameter(s.VIEWPORT),$e=new ut().fromArray(se),Y=new ut().fromArray(be);function ee(F,ge,K,Q){const _e=new Uint8Array(4),Me=s.createTexture();s.bindTexture(F,Me),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<K;qe++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(ge+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return Me}const xe={};xe[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(s.DEPTH_TEST),o.setFunc(Tr),ce(!1),Ae(sd),ae(s.CULL_FACE),I(ts);function ae(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Pe(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Ie(F,ge){return u[F]!==ge?(s.bindFramebuffer(F,ge),u[F]=ge,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function De(F,ge){let K=f,Q=!1;if(F){K=d.get(ge),K===void 0&&(K=[],d.set(ge,K));const _e=F.textures;if(K.length!==_e.length||K[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,qe=_e.length;Me<qe;Me++)K[Me]=s.COLOR_ATTACHMENT0+Me;K.length=_e.length,Q=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,Q=!0);Q&&s.drawBuffers(K)}function je(F){return p!==F?(s.useProgram(F),p=F,!0):!1}const ie={[_s]:s.FUNC_ADD,[w0]:s.FUNC_SUBTRACT,[T0]:s.FUNC_REVERSE_SUBTRACT};ie[E0]=s.MIN,ie[A0]=s.MAX;const le={[R0]:s.ZERO,[C0]:s.ONE,[L0]:s.SRC_COLOR,[dh]:s.SRC_ALPHA,[k0]:s.SRC_ALPHA_SATURATE,[N0]:s.DST_COLOR,[I0]:s.DST_ALPHA,[P0]:s.ONE_MINUS_SRC_COLOR,[fh]:s.ONE_MINUS_SRC_ALPHA,[U0]:s.ONE_MINUS_DST_COLOR,[D0]:s.ONE_MINUS_DST_ALPHA,[O0]:s.CONSTANT_COLOR,[F0]:s.ONE_MINUS_CONSTANT_COLOR,[B0]:s.CONSTANT_ALPHA,[z0]:s.ONE_MINUS_CONSTANT_ALPHA};function I(F,ge,K,Q,_e,Me,qe,Lt,on,gt){if(F===ts){v===!0&&(Pe(s.BLEND),v=!1);return}if(v===!1&&(ae(s.BLEND),v=!0),F!==S0){if(F!==m||gt!==b){if((g!==_s||y!==_s)&&(s.blendEquation(s.FUNC_ADD),g=_s,y=_s),gt)switch(F){case pr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uh:s.blendFunc(s.ONE,s.ONE);break;case rd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case od:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case pr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case rd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case od:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,x=null,E=null,S=null,T.set(0,0,0),L=0,m=F,b=gt}return}_e=_e||ge,Me=Me||K,qe=qe||Q,(ge!==g||_e!==y)&&(s.blendEquationSeparate(ie[ge],ie[_e]),g=ge,y=_e),(K!==_||Q!==x||Me!==E||qe!==S)&&(s.blendFuncSeparate(le[K],le[Q],le[Me],le[qe]),_=K,x=Q,E=Me,S=qe),(Lt.equals(T)===!1||on!==L)&&(s.blendColor(Lt.r,Lt.g,Lt.b,on),T.copy(Lt),L=on),m=F,b=!1}function Ne(F,ge){F.side===wn?Pe(s.CULL_FACE):ae(s.CULL_FACE);let K=F.side===un;ge&&(K=!K),ce(K),F.blending===pr&&F.transparent===!1?I(ts):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ve(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(F){M!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),M=F)}function Ae(F){F!==b0?(ae(s.CULL_FACE),F!==R&&(F===sd?s.cullFace(s.BACK):F===M0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),R=F}function me(F){F!==U&&(H&&s.lineWidth(F),U=F)}function Ve(F,ge,K){F?(ae(s.POLYGON_OFFSET_FILL),(k!==ge||O!==K)&&(s.polygonOffset(ge,K),k=ge,O=K)):Pe(s.POLYGON_OFFSET_FILL)}function Ee(F){F?ae(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function P(F){F===void 0&&(F=s.TEXTURE0+X-1),re!==F&&(s.activeTexture(F),re=F)}function w(F,ge,K){K===void 0&&(re===null?K=s.TEXTURE0+X-1:K=re);let Q=q[K];Q===void 0&&(Q={type:void 0,texture:void 0},q[K]=Q),(Q.type!==F||Q.texture!==ge)&&(re!==K&&(s.activeTexture(K),re=K),s.bindTexture(F,ge||xe[F]),Q.type=F,Q.texture=ge)}function V(){const F=q[re];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ge(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function He(F){$e.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),$e.copy(F))}function Re(F){Y.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Te(F,ge){let K=c.get(ge);K===void 0&&(K=new WeakMap,c.set(ge,K));let Q=K.get(F);Q===void 0&&(Q=s.getUniformBlockIndex(ge,F.name),K.set(F,Q))}function Le(F,ge){const Q=c.get(ge).get(F);l.get(ge)!==Q&&(s.uniformBlockBinding(ge,Q,F.__bindingPointIndex),l.set(ge,Q))}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},re=null,q={},u={},d=new WeakMap,f=[],p=null,v=!1,m=null,g=null,_=null,x=null,y=null,E=null,S=null,T=new Ue(0,0,0),L=0,b=!1,M=null,R=null,U=null,k=null,O=null,$e.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Pe,bindFramebuffer:Ie,drawBuffers:De,useProgram:je,setBlending:I,setMaterial:Ne,setFlipSided:ce,setCullFace:Ae,setLineWidth:me,setPolygonOffset:Ve,setScissorTest:Ee,activeTexture:P,bindTexture:w,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:oe,texImage2D:Ce,texImage3D:Ge,updateUBOMapping:Te,uniformBlockBinding:Le,texStorage2D:nt,texStorage3D:ue,texSubImage2D:j,texSubImage3D:ve,compressedTexSubImage2D:te,compressedTexSubImage3D:Se,scissor:He,viewport:Re,reset:Ye}}function rf(s,e,t,n){const i=Sb(n);switch(t){case wp:return s*e;case Ep:return s*e;case Ap:return s*e*2;case Eu:return s*e/i.components*i.byteLength;case Au:return s*e/i.components*i.byteLength;case Rp:return s*e*2/i.components*i.byteLength;case Ru:return s*e*2/i.components*i.byteLength;case Tp:return s*e*3/i.components*i.byteLength;case Vn:return s*e*4/i.components*i.byteLength;case Cu:return s*e*4/i.components*i.byteLength;case ll:case cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hl:case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wh:case Eh:return Math.max(s,16)*Math.max(e,8)/4;case Sh:case Th:return Math.max(s,8)*Math.max(e,8)/2;case Ah:case Rh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ch:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case kh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case dl:case Wh:case $h:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cp:case Xh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qh:case Kh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sb(s){switch(s){case Fi:case bp:return{byteLength:1,components:1};case Wo:case Mp:case ua:return{byteLength:2,components:1};case wu:case Tu:return{byteLength:2,components:4};case Is:case Su:case ri:return{byteLength:4,components:1};case Sp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function wb(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return f?new OffscreenCanvas(P,w):qo("canvas")}function v(P,w,V){let J=1;const oe=Ee(P);if((oe.width>V||oe.height>V)&&(J=V/Math.max(oe.width,oe.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(J*oe.width),ve=Math.floor(J*oe.height);u===void 0&&(u=p(j,ve));const te=w?p(j,ve):u;return te.width=j,te.height=ve,te.getContext("2d").drawImage(P,0,0,j,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+j+"x"+ve+")."),te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(P,w,V,J,oe=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=w;if(w===s.RED&&(V===s.FLOAT&&(j=s.R32F),V===s.HALF_FLOAT&&(j=s.R16F),V===s.UNSIGNED_BYTE&&(j=s.R8)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(j=s.R8UI),V===s.UNSIGNED_SHORT&&(j=s.R16UI),V===s.UNSIGNED_INT&&(j=s.R32UI),V===s.BYTE&&(j=s.R8I),V===s.SHORT&&(j=s.R16I),V===s.INT&&(j=s.R32I)),w===s.RG&&(V===s.FLOAT&&(j=s.RG32F),V===s.HALF_FLOAT&&(j=s.RG16F),V===s.UNSIGNED_BYTE&&(j=s.RG8)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(j=s.RG8UI),V===s.UNSIGNED_SHORT&&(j=s.RG16UI),V===s.UNSIGNED_INT&&(j=s.RG32UI),V===s.BYTE&&(j=s.RG8I),V===s.SHORT&&(j=s.RG16I),V===s.INT&&(j=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(j=s.RGB8UI),V===s.UNSIGNED_SHORT&&(j=s.RGB16UI),V===s.UNSIGNED_INT&&(j=s.RGB32UI),V===s.BYTE&&(j=s.RGB8I),V===s.SHORT&&(j=s.RGB16I),V===s.INT&&(j=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),V===s.UNSIGNED_INT&&(j=s.RGBA32UI),V===s.BYTE&&(j=s.RGBA8I),V===s.SHORT&&(j=s.RGBA16I),V===s.INT&&(j=s.RGBA32I)),w===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),w===s.RGBA){const ve=oe?zl:ot.getTransfer(J);V===s.FLOAT&&(j=s.RGBA32F),V===s.HALF_FLOAT&&(j=s.RGBA16F),V===s.UNSIGNED_BYTE&&(j=ve===xt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(P,w){let V;return P?w===null||w===Is||w===Rr?V=s.DEPTH24_STENCIL8:w===ri?V=s.DEPTH32F_STENCIL8:w===Wo&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Is||w===Rr?V=s.DEPTH_COMPONENT24:w===ri?V=s.DEPTH_COMPONENT32F:w===Wo&&(V=s.DEPTH_COMPONENT16),V}function E(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==Ln?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){const w=P.target;w.removeEventListener("dispose",S),L(w),w.isVideoTexture&&h.delete(w)}function T(P){const w=P.target;w.removeEventListener("dispose",T),M(w)}function L(P){const w=n.get(P);if(w.__webglInit===void 0)return;const V=P.source,J=d.get(V);if(J){const oe=J[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&b(P),Object.keys(J).length===0&&d.delete(V)}n.remove(P)}function b(P){const w=n.get(P);s.deleteTexture(w.__webglTexture);const V=P.source,J=d.get(V);delete J[w.__cacheKey],o.memory.textures--}function M(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let oe=0;oe<w.__webglFramebuffer[J].length;oe++)s.deleteFramebuffer(w.__webglFramebuffer[J][oe]);else s.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)s.deleteFramebuffer(w.__webglFramebuffer[J]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=P.textures;for(let J=0,oe=V.length;J<oe;J++){const j=n.get(V[J]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(P)}let R=0;function U(){R=0}function k(){const P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function O(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function X(P,w){const V=n.get(P);if(P.isVideoTexture&&me(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,P,w);return}}t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function H(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Y(V,P,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function Z(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Y(V,P,w);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function G(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){ee(V,P,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}const re={[In]:s.REPEAT,[Qi]:s.CLAMP_TO_EDGE,[vl]:s.MIRRORED_REPEAT},q={[vn]:s.NEAREST,[_p]:s.NEAREST_MIPMAP_NEAREST,[So]:s.NEAREST_MIPMAP_LINEAR,[Ln]:s.LINEAR,[al]:s.LINEAR_MIPMAP_NEAREST,[Di]:s.LINEAR_MIPMAP_LINEAR},se={[tg]:s.NEVER,[ag]:s.ALWAYS,[ng]:s.LESS,[Pp]:s.LEQUAL,[ig]:s.EQUAL,[og]:s.GEQUAL,[sg]:s.GREATER,[rg]:s.NOTEQUAL};function be(P,w){if(w.type===ri&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ln||w.magFilter===al||w.magFilter===So||w.magFilter===Di||w.minFilter===Ln||w.minFilter===al||w.minFilter===So||w.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,re[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,re[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,re[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,q[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,q[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,se[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vn||w.minFilter!==So&&w.minFilter!==Di||w.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $e(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",S));const J=w.source;let oe=d.get(J);oe===void 0&&(oe={},d.set(J,oe));const j=O(w);if(j!==P.__cacheKey){oe[j]===void 0&&(oe[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[j].usedTimes++;const ve=oe[P.__cacheKey];ve!==void 0&&(oe[P.__cacheKey].usedTimes--,ve.usedTimes===0&&b(w)),P.__cacheKey=j,P.__webglTexture=oe[j].texture}return V}function Y(P,w,V){let J=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=s.TEXTURE_3D);const oe=$e(P,w),j=w.source;t.bindTexture(J,P.__webglTexture,s.TEXTURE0+V);const ve=n.get(j);if(j.version!==ve.__version||oe===!0){t.activeTexture(s.TEXTURE0+V);const te=ot.getPrimaries(ot.workingColorSpace),Se=w.colorSpace===Yi?null:ot.getPrimaries(w.colorSpace),nt=w.colorSpace===Yi||te===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ue=v(w.image,!1,i.maxTextureSize);ue=Ve(w,ue);const Ce=r.convert(w.format,w.colorSpace),Ge=r.convert(w.type);let He=x(w.internalFormat,Ce,Ge,w.colorSpace,w.isVideoTexture);be(J,w);let Re;const Te=w.mipmaps,Le=w.isVideoTexture!==!0,Ye=ve.__version===void 0||oe===!0,F=j.dataReady,ge=E(w,ue);if(w.isDepthTexture)He=y(w.format===Cr,w.type),Ye&&(Le?t.texStorage2D(s.TEXTURE_2D,1,He,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,He,ue.width,ue.height,0,Ce,Ge,null));else if(w.isDataTexture)if(Te.length>0){Le&&Ye&&t.texStorage2D(s.TEXTURE_2D,ge,He,Te[0].width,Te[0].height);for(let K=0,Q=Te.length;K<Q;K++)Re=Te[K],Le?F&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Re.width,Re.height,Ce,Ge,Re.data):t.texImage2D(s.TEXTURE_2D,K,He,Re.width,Re.height,0,Ce,Ge,Re.data);w.generateMipmaps=!1}else Le?(Ye&&t.texStorage2D(s.TEXTURE_2D,ge,He,ue.width,ue.height),F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue.width,ue.height,Ce,Ge,ue.data)):t.texImage2D(s.TEXTURE_2D,0,He,ue.width,ue.height,0,Ce,Ge,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Le&&Ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,He,Te[0].width,Te[0].height,ue.depth);for(let K=0,Q=Te.length;K<Q;K++)if(Re=Te[K],w.format!==Vn)if(Ce!==null)if(Le){if(F)if(w.layerUpdates.size>0){const _e=rf(Re.width,Re.height,w.format,w.type);for(const Me of w.layerUpdates){const qe=Re.data.subarray(Me*_e/Re.data.BYTES_PER_ELEMENT,(Me+1)*_e/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,Me,Re.width,Re.height,1,Ce,qe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Re.width,Re.height,ue.depth,Ce,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,He,Re.width,Re.height,ue.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?F&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Re.width,Re.height,ue.depth,Ce,Ge,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,K,He,Re.width,Re.height,ue.depth,0,Ce,Ge,Re.data)}else{Le&&Ye&&t.texStorage2D(s.TEXTURE_2D,ge,He,Te[0].width,Te[0].height);for(let K=0,Q=Te.length;K<Q;K++)Re=Te[K],w.format!==Vn?Ce!==null?Le?F&&t.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Re.width,Re.height,Ce,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,K,He,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?F&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Re.width,Re.height,Ce,Ge,Re.data):t.texImage2D(s.TEXTURE_2D,K,He,Re.width,Re.height,0,Ce,Ge,Re.data)}else if(w.isDataArrayTexture)if(Le){if(Ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,He,ue.width,ue.height,ue.depth),F)if(w.layerUpdates.size>0){const K=rf(ue.width,ue.height,w.format,w.type);for(const Q of w.layerUpdates){const _e=ue.data.subarray(Q*K/ue.data.BYTES_PER_ELEMENT,(Q+1)*K/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,ue.width,ue.height,1,Ce,Ge,_e)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ge,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,ue.width,ue.height,ue.depth,0,Ce,Ge,ue.data);else if(w.isData3DTexture)Le?(Ye&&t.texStorage3D(s.TEXTURE_3D,ge,He,ue.width,ue.height,ue.depth),F&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ge,ue.data)):t.texImage3D(s.TEXTURE_3D,0,He,ue.width,ue.height,ue.depth,0,Ce,Ge,ue.data);else if(w.isFramebufferTexture){if(Ye)if(Le)t.texStorage2D(s.TEXTURE_2D,ge,He,ue.width,ue.height);else{let K=ue.width,Q=ue.height;for(let _e=0;_e<ge;_e++)t.texImage2D(s.TEXTURE_2D,_e,He,K,Q,0,Ce,Ge,null),K>>=1,Q>>=1}}else if(Te.length>0){if(Le&&Ye){const K=Ee(Te[0]);t.texStorage2D(s.TEXTURE_2D,ge,He,K.width,K.height)}for(let K=0,Q=Te.length;K<Q;K++)Re=Te[K],Le?F&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Ce,Ge,Re):t.texImage2D(s.TEXTURE_2D,K,He,Ce,Ge,Re);w.generateMipmaps=!1}else if(Le){if(Ye){const K=Ee(ue);t.texStorage2D(s.TEXTURE_2D,ge,He,K.width,K.height)}F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce,Ge,ue)}else t.texImage2D(s.TEXTURE_2D,0,He,Ce,Ge,ue);m(w)&&g(J),ve.__version=j.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ee(P,w,V){if(w.image.length!==6)return;const J=$e(P,w),oe=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);const j=n.get(oe);if(oe.version!==j.__version||J===!0){t.activeTexture(s.TEXTURE0+V);const ve=ot.getPrimaries(ot.workingColorSpace),te=w.colorSpace===Yi?null:ot.getPrimaries(w.colorSpace),Se=w.colorSpace===Yi||ve===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const nt=w.isCompressedTexture||w.image[0].isCompressedTexture,ue=w.image[0]&&w.image[0].isDataTexture,Ce=[];for(let Q=0;Q<6;Q++)!nt&&!ue?Ce[Q]=v(w.image[Q],!0,i.maxCubemapSize):Ce[Q]=ue?w.image[Q].image:w.image[Q],Ce[Q]=Ve(w,Ce[Q]);const Ge=Ce[0],He=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),Te=x(w.internalFormat,He,Re,w.colorSpace),Le=w.isVideoTexture!==!0,Ye=j.__version===void 0||J===!0,F=oe.dataReady;let ge=E(w,Ge);be(s.TEXTURE_CUBE_MAP,w);let K;if(nt){Le&&Ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Te,Ge.width,Ge.height);for(let Q=0;Q<6;Q++){K=Ce[Q].mipmaps;for(let _e=0;_e<K.length;_e++){const Me=K[_e];w.format!==Vn?He!==null?Le?F&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,Me.width,Me.height,He,Me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,Te,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,Me.width,Me.height,He,Re,Me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,Te,Me.width,Me.height,0,He,Re,Me.data)}}}else{if(K=w.mipmaps,Le&&Ye){K.length>0&&ge++;const Q=Ee(Ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Te,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ue){Le?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ce[Q].width,Ce[Q].height,He,Re,Ce[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Te,Ce[Q].width,Ce[Q].height,0,He,Re,Ce[Q].data);for(let _e=0;_e<K.length;_e++){const qe=K[_e].image[Q].image;Le?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,qe.width,qe.height,He,Re,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,Te,qe.width,qe.height,0,He,Re,qe.data)}}else{Le?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,He,Re,Ce[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Te,He,Re,Ce[Q]);for(let _e=0;_e<K.length;_e++){const Me=K[_e];Le?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,He,Re,Me.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,Te,He,Re,Me.image[Q])}}}m(w)&&g(s.TEXTURE_CUBE_MAP),j.__version=oe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function xe(P,w,V,J,oe,j){const ve=r.convert(V.format,V.colorSpace),te=r.convert(V.type),Se=x(V.internalFormat,ve,te,V.colorSpace),nt=n.get(w),ue=n.get(V);if(ue.__renderTarget=w,!nt.__hasExternalTextures){const Ce=Math.max(1,w.width>>j),Ge=Math.max(1,w.height>>j);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,j,Se,Ce,Ge,w.depth,0,ve,te,null):t.texImage2D(oe,j,Se,Ce,Ge,0,ve,te,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,oe,ue.__webglTexture,0,ce(w)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,oe,ue.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(P,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){const J=w.depthTexture,oe=J&&J.isDepthTexture?J.type:null,j=y(w.stencilBuffer,oe),ve=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=ce(w);Ae(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,j,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,te,j,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,j,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,P)}else{const J=w.textures;for(let oe=0;oe<J.length;oe++){const j=J[oe],ve=r.convert(j.format,j.colorSpace),te=r.convert(j.type),Se=x(j.internalFormat,ve,te,j.colorSpace),nt=ce(w);V&&Ae(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,Se,w.width,w.height):Ae(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,Se,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Se,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);const oe=J.__webglTexture,j=ce(w);if(w.depthTexture.format===mr)Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(w.depthTexture.format===Cr)Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ie(P){const w=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",oe)};J.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=J}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Pe(w.__webglFramebuffer,P)}else if(V){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=s.createRenderbuffer(),ae(w.__webglDepthbuffer[J],P,!1);else{const oe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ae(w.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(P,w,V){const J=n.get(P);w!==void 0&&xe(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ie(P)}function je(P){const w=P.texture,V=n.get(P),J=n.get(w);P.addEventListener("dispose",T);const oe=P.textures,j=P.isWebGLCubeRenderTarget===!0,ve=oe.length>1;if(ve||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=w.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[te]=[];for(let Se=0;Se<w.mipmaps.length;Se++)V.__webglFramebuffer[te][Se]=s.createFramebuffer()}else V.__webglFramebuffer[te]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)V.__webglFramebuffer[te]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ve)for(let te=0,Se=oe.length;te<Se;te++){const nt=n.get(oe[te]);nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let te=0;te<oe.length;te++){const Se=oe[te];V.__webglColorRenderbuffer[te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[te]);const nt=r.convert(Se.format,Se.colorSpace),ue=r.convert(Se.type),Ce=x(Se.internalFormat,nt,ue,Se.colorSpace,P.isXRRenderTarget===!0),Ge=ce(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Ce,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,V.__webglColorRenderbuffer[te])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),be(s.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)xe(V.__webglFramebuffer[te][Se],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se);else xe(V.__webglFramebuffer[te],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);m(w)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let te=0,Se=oe.length;te<Se;te++){const nt=oe[te],ue=n.get(nt);t.bindTexture(s.TEXTURE_2D,ue.__webglTexture),be(s.TEXTURE_2D,nt),xe(V.__webglFramebuffer,P,nt,s.COLOR_ATTACHMENT0+te,s.TEXTURE_2D,0),m(nt)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let te=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,J.__webglTexture),be(te,w),w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)xe(V.__webglFramebuffer[Se],P,w,s.COLOR_ATTACHMENT0,te,Se);else xe(V.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,te,0);m(w)&&g(te),t.unbindTexture()}P.depthBuffer&&Ie(P)}function ie(P){const w=P.textures;for(let V=0,J=w.length;V<J;V++){const oe=w[V];if(m(oe)){const j=_(P),ve=n.get(oe).__webglTexture;t.bindTexture(j,ve),g(j),t.unbindTexture()}}}const le=[],I=[];function Ne(P){if(P.samples>0){if(Ae(P)===!1){const w=P.textures,V=P.width,J=P.height;let oe=s.COLOR_BUFFER_BIT;const j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(P),te=w.length>1;if(te)for(let Se=0;Se<w.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Se]);const nt=n.get(w[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,V,J,0,0,V,J,oe,s.NEAREST),l===!0&&(le.length=0,I.length=0,le.push(s.COLOR_ATTACHMENT0+Se),P.depthBuffer&&P.resolveDepthBuffer===!1&&(le.push(j),I.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),te)for(let Se=0;Se<w.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Se]);const nt=n.get(w[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,nt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ce(P){return Math.min(i.maxSamples,P.samples)}function Ae(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(P){const w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Ve(P,w){const V=P.colorSpace,J=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==yn&&V!==Yi&&(ot.getTransfer(V)===xt?(J!==Vn||oe!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=De,this.setupRenderTarget=je,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ae}function Tb(s,e){function t(n,i=Yi){let r;const o=ot.getTransfer(i);if(n===Fi)return s.UNSIGNED_BYTE;if(n===wu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Sp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bp)return s.BYTE;if(n===Mp)return s.SHORT;if(n===Wo)return s.UNSIGNED_SHORT;if(n===Su)return s.INT;if(n===Is)return s.UNSIGNED_INT;if(n===ri)return s.FLOAT;if(n===ua)return s.HALF_FLOAT;if(n===wp)return s.ALPHA;if(n===Tp)return s.RGB;if(n===Vn)return s.RGBA;if(n===Ep)return s.LUMINANCE;if(n===Ap)return s.LUMINANCE_ALPHA;if(n===mr)return s.DEPTH_COMPONENT;if(n===Cr)return s.DEPTH_STENCIL;if(n===Eu)return s.RED;if(n===Au)return s.RED_INTEGER;if(n===Rp)return s.RG;if(n===Ru)return s.RG_INTEGER;if(n===Cu)return s.RGBA_INTEGER;if(n===ll||n===cl||n===hl||n===ul)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sh||n===wh||n===Th||n===Eh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ah||n===Rh||n===Ch)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ah||n===Rh)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ch)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lh||n===Ph||n===Ih||n===Dh||n===Nh||n===Uh||n===kh||n===Oh||n===Fh||n===Bh||n===zh||n===Vh||n===Hh||n===Gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ph)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===Wh||n===$h)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cp||n===Xh||n===qh||n===Kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Eb extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class gn extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ab={type:"move"};class Lc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ab)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cb=`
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

}`;class Lb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Xt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pi({vertexShader:Rb,fragmentShader:Cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pb extends Wr{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const v=new Lb,m=t.getContextAttributes();let g=null,_=null;const x=[],y=[],E=new he;let S=null;const T=new pn;T.viewport=new ut;const L=new pn;L.viewport=new ut;const b=[T,L],M=new Eb;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=x[Y];return ee===void 0&&(ee=new Lc,x[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=x[Y];return ee===void 0&&(ee=new Lc,x[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=x[Y];return ee===void 0&&(ee=new Lc,x[Y]=ee),ee.getHandSpace()};function k(Y){const ee=y.indexOf(Y.inputSource);if(ee===-1)return;const xe=x[ee];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,c||o),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",X);for(let Y=0;Y<x.length;Y++){const ee=y[Y];ee!==null&&(y[Y]=null,x[Y].disconnect(ee))}R=null,U=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,i=null,_=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",O),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ds(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,xe=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Cr:mr,xe=m.stencil?Rr:Is);const Pe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ds(d.textureWidth,d.textureHeight,{format:Vn,type:Fi,depthTexture:new Gp(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),$e.setContext(i),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(Y){for(let ee=0;ee<Y.removed.length;ee++){const xe=Y.removed[ee],ae=y.indexOf(xe);ae>=0&&(y[ae]=null,x[ae].disconnect(xe))}for(let ee=0;ee<Y.added.length;ee++){const xe=Y.added[ee];let ae=y.indexOf(xe);if(ae===-1){for(let Ie=0;Ie<x.length;Ie++)if(Ie>=y.length){y.push(xe),ae=Ie;break}else if(y[Ie]===null){y[Ie]=xe,ae=Ie;break}if(ae===-1)break}const Pe=x[ae];Pe&&Pe.connect(xe)}}const H=new C,Z=new C;function G(Y,ee,xe){H.setFromMatrixPosition(ee.matrixWorld),Z.setFromMatrixPosition(xe.matrixWorld);const ae=H.distanceTo(Z),Pe=ee.projectionMatrix.elements,Ie=xe.projectionMatrix.elements,De=Pe[14]/(Pe[10]-1),je=Pe[14]/(Pe[10]+1),ie=(Pe[9]+1)/Pe[5],le=(Pe[9]-1)/Pe[5],I=(Pe[8]-1)/Pe[0],Ne=(Ie[8]+1)/Ie[0],ce=De*I,Ae=De*Ne,me=ae/(-I+Ne),Ve=me*-I;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ve),Y.translateZ(me),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pe[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Ee=De+me,P=je+me,w=ce-Ve,V=Ae+(ae-Ve),J=ie*je/P*Ee,oe=le*je/P*Ee;Y.projectionMatrix.makePerspective(w,V,J,oe,Ee,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function re(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ee=Y.near,xe=Y.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(xe=v.depthFar)),M.near=L.near=T.near=ee,M.far=L.far=T.far=xe,(R!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,U=M.far),T.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,M.layers.mask=T.layers.mask|L.layers.mask;const ae=Y.parent,Pe=M.cameras;re(M,ae);for(let Ie=0;Ie<Pe.length;Ie++)re(Pe[Ie],ae);Pe.length===2?G(M,T,L):M.projectionMatrix.copy(T.projectionMatrix),q(Y,M,ae)};function q(Y,ee,xe){xe===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Lr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let se=null;function be(Y,ee){if(h=ee.getViewerPose(c||o),p=ee,h!==null){const xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ae=!1;xe.length!==M.cameras.length&&(M.cameras.length=0,ae=!0);for(let Ie=0;Ie<xe.length;Ie++){const De=xe[Ie];let je=null;if(f!==null)je=f.getViewport(De);else{const le=u.getViewSubImage(d,De);je=le.viewport,Ie===0&&(e.setRenderTargetTextures(_,le.colorTexture,d.ignoreDepthValues?void 0:le.depthStencilTexture),e.setRenderTarget(_))}let ie=b[Ie];ie===void 0&&(ie=new pn,ie.layers.enable(Ie),ie.viewport=new ut,b[Ie]=ie),ie.matrix.fromArray(De.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(De.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(je.x,je.y,je.width,je.height),Ie===0&&(M.matrix.copy(ie.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ae===!0&&M.cameras.push(ie)}const Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Ie=u.getDepthInformation(xe[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,i.renderState)}}for(let xe=0;xe<x.length;xe++){const ae=y[xe],Pe=x[xe];ae!==null&&Pe!==void 0&&Pe.update(ae,ee,c||o)}se&&se(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}const $e=new Hp;$e.setAnimationLoop(be),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}}const ds=new ci,Ib=new Xe;function Db(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Fp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,x,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,ds.copy(y),ds.x*=-1,ds.y*=-1,ds.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),m.envMapRotation.value.setFromMatrix4(Ib.makeRotationFromEuler(ds)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=x*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nb(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=i[_.id];y===void 0&&(p(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",m));const E=x.program;n.updateUBOMapping(_,E);const S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){const x=u();_.__bindingPointIndex=x;const y=s.createBuffer(),E=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const x=i[_.id],y=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,T=y.length;S<T;S++){const L=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=L.length;b<M;b++){const R=L[b];if(f(R,S,b,E)===!0){const U=R.__offset,k=Array.isArray(R.value)?R.value:[R.value];let O=0;for(let X=0;X<k.length;X++){const H=k[X],Z=v(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,U+O,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,O),O+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,x,y,E){const S=_.value,T=x+"_"+y;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{const L=E[T];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return E[T]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function p(_){const x=_.uniforms;let y=0;const E=16;for(let T=0,L=x.length;T<L;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,R=b.length;M<R;M++){const U=b[M],k=Array.isArray(U.value)?U.value:[U.value];for(let O=0,X=k.length;O<X;O++){const H=k[O],Z=v(H),G=y%E,re=G%Z.boundary,q=G+re;y+=re,q!==0&&E-q<Z.storage&&(y+=E-q),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=Z.storage}}}const S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function g(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}class of{constructor(e={}){const{canvas:t=wg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=ns,this.toneMappingExposure=1;const y=this;let E=!1,S=0,T=0,L=null,b=-1,M=null;const R=new ut,U=new ut;let k=null;const O=new Ue(0);let X=0,H=t.width,Z=t.height,G=1,re=null,q=null;const se=new ut(0,0,H,Z),be=new ut(0,0,H,Z);let $e=!1;const Y=new Iu;let ee=!1,xe=!1;const ae=new Xe,Pe=new Xe,Ie=new C,De=new ut,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function le(){return L===null?G:1}let I=n;function Ne(A,B){return t.getContext(A,B)}try{const A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_u}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Me,!1),I===null){const B="webgl2";if(I=Ne(B,A),I===null)throw Ne(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ce,Ae,me,Ve,Ee,P,w,V,J,oe,j,ve,te,Se,nt,ue,Ce,Ge,He,Re,Te,Le,Ye,F;function ge(){ce=new zx(I),ce.init(),Le=new Tb(I,ce),Ae=new Nx(I,ce,e,Le),me=new Mb(I,ce),Ae.reverseDepthBuffer&&d&&me.buffers.depth.setReversed(!0),Ve=new Gx(I),Ee=new ab,P=new wb(I,ce,me,Ee,Ae,Le,Ve),w=new kx(y),V=new Bx(y),J=new jg(I),Ye=new Ix(I,J),oe=new Vx(I,J,Ve,Ye),j=new $x(I,oe,J,Ve),He=new Wx(I,Ae,P),ue=new Ux(Ee),ve=new ob(y,w,V,ce,Ae,Ye,ue),te=new Db(y,Ee),Se=new cb,nt=new mb(ce),Ge=new Px(y,w,V,me,j,f,l),Ce=new _b(y,j,Ae),F=new Nb(I,Ve,Ae,me),Re=new Dx(I,ce,Ve),Te=new Hx(I,ce,Ve),Ve.programs=ve.programs,y.capabilities=Ae,y.extensions=ce,y.properties=Ee,y.renderLists=Se,y.shadowMap=Ce,y.state=me,y.info=Ve}ge();const K=new Pb(y,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(H,Z,!1))},this.getSize=function(A){return A.set(H,Z)},this.setSize=function(A,B,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,Z=B,t.width=Math.floor(A*G),t.height=Math.floor(B*G),W===!0&&(t.style.width=A+"px",t.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(H*G,Z*G).floor()},this.setDrawingBufferSize=function(A,B,W){H=A,Z=B,G=W,t.width=Math.floor(A*W),t.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(se)},this.setViewport=function(A,B,W,$){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,B,W,$),me.viewport(R.copy(se).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(be)},this.setScissor=function(A,B,W,$){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,B,W,$),me.scissor(U.copy(be).multiplyScalar(G).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(A){me.setScissorTest($e=A)},this.setOpaqueSort=function(A){re=A},this.setTransparentSort=function(A){q=A},this.getClearColor=function(A){return A.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(A=!0,B=!0,W=!0){let $=0;if(A){let z=!1;if(L!==null){const pe=L.texture.format;z=pe===Cu||pe===Ru||pe===Au}if(z){const pe=L.texture.type,we=pe===Fi||pe===Is||pe===Wo||pe===Rr||pe===wu||pe===Tu,ke=Ge.getClearColor(),Oe=Ge.getClearAlpha(),Ke=ke.r,Ze=ke.g,Fe=ke.b;we?(p[0]=Ke,p[1]=Ze,p[2]=Fe,p[3]=Oe,I.clearBufferuiv(I.COLOR,0,p)):(v[0]=Ke,v[1]=Ze,v[2]=Fe,v[3]=Oe,I.clearBufferiv(I.COLOR,0,v))}else $|=I.COLOR_BUFFER_BIT}B&&($|=I.DEPTH_BUFFER_BIT),W&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Se.dispose(),nt.dispose(),Ee.dispose(),w.dispose(),V.dispose(),j.dispose(),Ye.dispose(),F.dispose(),ve.dispose(),K.dispose(),K.removeEventListener("sessionstart",qu),K.removeEventListener("sessionend",Ku),os.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=Ve.autoReset,B=Ce.enabled,W=Ce.autoUpdate,$=Ce.needsUpdate,z=Ce.type;ge(),Ve.autoReset=A,Ce.enabled=B,Ce.autoUpdate=W,Ce.needsUpdate=$,Ce.type=z}function Me(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qe(A){const B=A.target;B.removeEventListener("dispose",qe),Lt(B)}function Lt(A){on(A),Ee.remove(A)}function on(A){const B=Ee.get(A).programs;B!==void 0&&(B.forEach(function(W){ve.releaseProgram(W)}),A.isShaderMaterial&&ve.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,$,z,pe){B===null&&(B=je);const we=z.isMesh&&z.matrixWorld.determinant()<0,ke=Hm(A,B,W,$,z);me.setMaterial($,we);let Oe=W.index,Ke=1;if($.wireframe===!0){if(Oe=oe.getWireframeAttribute(W),Oe===void 0)return;Ke=2}const Ze=W.drawRange,Fe=W.attributes.position;let lt=Ze.start*Ke,Et=(Ze.start+Ze.count)*Ke;pe!==null&&(lt=Math.max(lt,pe.start*Ke),Et=Math.min(Et,(pe.start+pe.count)*Ke)),Oe!==null?(lt=Math.max(lt,0),Et=Math.min(Et,Oe.count)):Fe!=null&&(lt=Math.max(lt,0),Et=Math.min(Et,Fe.count));const Rt=Et-lt;if(Rt<0||Rt===1/0)return;Ye.setup(z,$,ke,W,Oe);let xn,dt=Re;if(Oe!==null&&(xn=J.get(Oe),dt=Te,dt.setIndex(xn)),z.isMesh)$.wireframe===!0?(me.setLineWidth($.wireframeLinewidth*le()),dt.setMode(I.LINES)):dt.setMode(I.TRIANGLES);else if(z.isLine){let Be=$.linewidth;Be===void 0&&(Be=1),me.setLineWidth(Be*le()),z.isLineSegments?dt.setMode(I.LINES):z.isLineLoop?dt.setMode(I.LINE_LOOP):dt.setMode(I.LINE_STRIP)}else z.isPoints?dt.setMode(I.POINTS):z.isSprite&&dt.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)dt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))dt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Be=z._multiDrawStarts,Mi=z._multiDrawCounts,ft=z._multiDrawCount,jn=Oe?J.get(Oe).bytesPerElement:1,Os=Ee.get($).currentProgram.getUniforms();for(let Tn=0;Tn<ft;Tn++)Os.setValue(I,"_gl_DrawID",Tn),dt.render(Be[Tn]/jn,Mi[Tn])}else if(z.isInstancedMesh)dt.renderInstances(lt,Rt,z.count);else if(W.isInstancedBufferGeometry){const Be=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Mi=Math.min(W.instanceCount,Be);dt.renderInstances(lt,Rt,Mi)}else dt.render(lt,Rt)};function gt(A,B,W){A.transparent===!0&&A.side===wn&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,ga(A,B,W),A.side=Oi,A.needsUpdate=!0,ga(A,B,W),A.side=wn):ga(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),g=nt.get(W),g.init(B),x.push(g),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),A!==W&&A.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),g.setupLights();const $=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const pe=z.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){const ke=pe[we];gt(ke,W,z),$.add(ke)}else gt(pe,W,z),$.add(pe)}),x.pop(),g=null,$},this.compileAsync=function(A,B,W=null){const $=this.compile(A,B,W);return new Promise(z=>{function pe(){if($.forEach(function(we){Ee.get(we).currentProgram.isReady()&&$.delete(we)}),$.size===0){z(A);return}setTimeout(pe,10)}ce.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Yn=null;function bi(A){Yn&&Yn(A)}function qu(){os.stop()}function Ku(){os.start()}const os=new Hp;os.setAnimationLoop(bi),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(A){Yn=A,K.setAnimationLoop(A),A===null?os.stop():os.start()},K.addEventListener("sessionstart",qu),K.addEventListener("sessionend",Ku),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,B,L),g=nt.get(A,x.length),g.init(B),x.push(g),Pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Pe),xe=this.localClippingEnabled,ee=ue.init(this.clippingPlanes,xe),m=Se.get(A,_.length),m.init(),_.push(m),K.enabled===!0&&K.isPresenting===!0){const pe=y.xr.getDepthSensingMesh();pe!==null&&jl(pe,B,-1/0,y.sortObjects)}jl(A,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(re,q),ie=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ie&&Ge.addToRenderList(m,A),this.info.render.frame++,ee===!0&&ue.beginShadows();const W=g.state.shadowsArray;Ce.render(W,A,B),ee===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,z=m.transmissive;if(g.setupLights(),B.isArrayCamera){const pe=B.cameras;if(z.length>0)for(let we=0,ke=pe.length;we<ke;we++){const Oe=pe[we];ju($,z,A,Oe)}ie&&Ge.render(A);for(let we=0,ke=pe.length;we<ke;we++){const Oe=pe[we];Yu(m,A,Oe,Oe.viewport)}}else z.length>0&&ju($,z,A,B),ie&&Ge.render(A),Yu(m,A,B);L!==null&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(y,A,B),Ye.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(g=x[x.length-1],ee===!0&&ue.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function jl(A,B,W,$){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){$&&De.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);const we=j.update(A),ke=A.material;ke.visible&&m.push(A,we,ke,W,De.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){const we=j.update(A),ke=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),De.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),De.copy(we.boundingSphere.center)),De.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(ke)){const Oe=we.groups;for(let Ke=0,Ze=Oe.length;Ke<Ze;Ke++){const Fe=Oe[Ke],lt=ke[Fe.materialIndex];lt&&lt.visible&&m.push(A,we,lt,W,De.z,Fe)}}else ke.visible&&m.push(A,we,ke,W,De.z,null)}}const pe=A.children;for(let we=0,ke=pe.length;we<ke;we++)jl(pe[we],B,W,$)}function Yu(A,B,W,$){const z=A.opaque,pe=A.transmissive,we=A.transparent;g.setupLightsView(W),ee===!0&&ue.setGlobalState(y.clippingPlanes,W),$&&me.viewport(R.copy($)),z.length>0&&ma(z,B,W),pe.length>0&&ma(pe,B,W),we.length>0&&ma(we,B,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ju(A,B,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new Ds(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?ua:Fi,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const pe=g.state.transmissionRenderTarget[$.id],we=$.viewport||R;pe.setSize(we.z,we.w);const ke=y.getRenderTarget();y.setRenderTarget(pe),y.getClearColor(O),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),ie&&Ge.render(W);const Oe=y.toneMapping;y.toneMapping=ns;const Ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),ee===!0&&ue.setGlobalState(y.clippingPlanes,$),ma(A,W,$),P.updateMultisampleRenderTarget(pe),P.updateRenderTargetMipmap(pe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Fe=0,lt=B.length;Fe<lt;Fe++){const Et=B[Fe],Rt=Et.object,xn=Et.geometry,dt=Et.material,Be=Et.group;if(dt.side===wn&&Rt.layers.test($.layers)){const Mi=dt.side;dt.side=un,dt.needsUpdate=!0,Zu(Rt,W,$,xn,dt,Be),dt.side=Mi,dt.needsUpdate=!0,Ze=!0}}Ze===!0&&(P.updateMultisampleRenderTarget(pe),P.updateRenderTargetMipmap(pe))}y.setRenderTarget(ke),y.setClearColor(O,X),Ke!==void 0&&($.viewport=Ke),y.toneMapping=Oe}function ma(A,B,W){const $=B.isScene===!0?B.overrideMaterial:null;for(let z=0,pe=A.length;z<pe;z++){const we=A[z],ke=we.object,Oe=we.geometry,Ke=$===null?we.material:$,Ze=we.group;ke.layers.test(W.layers)&&Zu(ke,B,W,Oe,Ke,Ze)}}function Zu(A,B,W,$,z,pe){A.onBeforeRender(y,B,W,$,z,pe),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(y,B,W,$,A,pe),z.transparent===!0&&z.side===wn&&z.forceSinglePass===!1?(z.side=un,z.needsUpdate=!0,y.renderBufferDirect(W,B,$,z,A,pe),z.side=Oi,z.needsUpdate=!0,y.renderBufferDirect(W,B,$,z,A,pe),z.side=wn):y.renderBufferDirect(W,B,$,z,A,pe),A.onAfterRender(y,B,W,$,z,pe)}function ga(A,B,W){B.isScene!==!0&&(B=je);const $=Ee.get(A),z=g.state.lights,pe=g.state.shadowsArray,we=z.state.version,ke=ve.getParameters(A,z.state,pe,B,W),Oe=ve.getProgramCacheKey(ke);let Ke=$.programs;$.environment=A.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(A.isMeshStandardMaterial?V:w).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",qe),Ke=new Map,$.programs=Ke);let Ze=Ke.get(Oe);if(Ze!==void 0){if($.currentProgram===Ze&&$.lightsStateVersion===we)return Qu(A,ke),Ze}else ke.uniforms=ve.getUniforms(A),A.onBeforeCompile(ke,y),Ze=ve.acquireProgram(ke,Oe),Ke.set(Oe,Ze),$.uniforms=ke.uniforms;const Fe=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=ue.uniform),Qu(A,ke),$.needsLights=Wm(A),$.lightsStateVersion=we,$.needsLights&&(Fe.ambientLightColor.value=z.state.ambient,Fe.lightProbe.value=z.state.probe,Fe.directionalLights.value=z.state.directional,Fe.directionalLightShadows.value=z.state.directionalShadow,Fe.spotLights.value=z.state.spot,Fe.spotLightShadows.value=z.state.spotShadow,Fe.rectAreaLights.value=z.state.rectArea,Fe.ltc_1.value=z.state.rectAreaLTC1,Fe.ltc_2.value=z.state.rectAreaLTC2,Fe.pointLights.value=z.state.point,Fe.pointLightShadows.value=z.state.pointShadow,Fe.hemisphereLights.value=z.state.hemi,Fe.directionalShadowMap.value=z.state.directionalShadowMap,Fe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Fe.spotShadowMap.value=z.state.spotShadowMap,Fe.spotLightMatrix.value=z.state.spotLightMatrix,Fe.spotLightMap.value=z.state.spotLightMap,Fe.pointShadowMap.value=z.state.pointShadowMap,Fe.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=Ze,$.uniformsList=null,Ze}function Ju(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=fl.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Qu(A,B){const W=Ee.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Hm(A,B,W,$,z){B.isScene!==!0&&(B=je),P.resetTextureUnits();const pe=B.fog,we=$.isMeshStandardMaterial?B.environment:null,ke=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:yn,Oe=($.isMeshStandardMaterial?V:w).get($.envMap||we),Ke=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ze=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Fe=!!W.morphAttributes.position,lt=!!W.morphAttributes.normal,Et=!!W.morphAttributes.color;let Rt=ns;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Rt=y.toneMapping);const xn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,dt=xn!==void 0?xn.length:0,Be=Ee.get($),Mi=g.state.lights;if(ee===!0&&(xe===!0||A!==M)){const Dn=A===M&&$.id===b;ue.setState($,A,Dn)}let ft=!1;$.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Mi.state.version||Be.outputColorSpace!==ke||z.isBatchedMesh&&Be.batching===!1||!z.isBatchedMesh&&Be.batching===!0||z.isBatchedMesh&&Be.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Be.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Be.instancing===!1||!z.isInstancedMesh&&Be.instancing===!0||z.isSkinnedMesh&&Be.skinning===!1||!z.isSkinnedMesh&&Be.skinning===!0||z.isInstancedMesh&&Be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Be.instancingMorph===!1&&z.morphTexture!==null||Be.envMap!==Oe||$.fog===!0&&Be.fog!==pe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ue.numPlanes||Be.numIntersection!==ue.numIntersection)||Be.vertexAlphas!==Ke||Be.vertexTangents!==Ze||Be.morphTargets!==Fe||Be.morphNormals!==lt||Be.morphColors!==Et||Be.toneMapping!==Rt||Be.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,Be.__version=$.version);let jn=Be.currentProgram;ft===!0&&(jn=ga($,B,z));let Os=!1,Tn=!1,Jr=!1;const Ct=jn.getUniforms(),ui=Be.uniforms;if(me.useProgram(jn.program)&&(Os=!0,Tn=!0,Jr=!0),$.id!==b&&(b=$.id,Tn=!0),Os||M!==A){me.buffers.depth.getReversed()?(ae.copy(A.projectionMatrix),Eg(ae),Ag(ae),Ct.setValue(I,"projectionMatrix",ae)):Ct.setValue(I,"projectionMatrix",A.projectionMatrix),Ct.setValue(I,"viewMatrix",A.matrixWorldInverse);const Bi=Ct.map.cameraPosition;Bi!==void 0&&Bi.setValue(I,Ie.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&Ct.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ct.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Tn=!0,Jr=!0)}if(z.isSkinnedMesh){Ct.setOptional(I,z,"bindMatrix"),Ct.setOptional(I,z,"bindMatrixInverse");const Dn=z.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Ct.setValue(I,"boneTexture",Dn.boneTexture,P))}z.isBatchedMesh&&(Ct.setOptional(I,z,"batchingTexture"),Ct.setValue(I,"batchingTexture",z._matricesTexture,P),Ct.setOptional(I,z,"batchingIdTexture"),Ct.setValue(I,"batchingIdTexture",z._indirectTexture,P),Ct.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&Ct.setValue(I,"batchingColorTexture",z._colorsTexture,P));const Qr=W.morphAttributes;if((Qr.position!==void 0||Qr.normal!==void 0||Qr.color!==void 0)&&He.update(z,W,jn),(Tn||Be.receiveShadow!==z.receiveShadow)&&(Be.receiveShadow=z.receiveShadow,Ct.setValue(I,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ui.envMap.value=Oe,ui.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(ui.envMapIntensity.value=B.environmentIntensity),Tn&&(Ct.setValue(I,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&Gm(ui,Jr),pe&&$.fog===!0&&te.refreshFogUniforms(ui,pe),te.refreshMaterialUniforms(ui,$,G,Z,g.state.transmissionRenderTarget[A.id]),fl.upload(I,Ju(Be),ui,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(fl.upload(I,Ju(Be),ui,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ct.setValue(I,"center",z.center),Ct.setValue(I,"modelViewMatrix",z.modelViewMatrix),Ct.setValue(I,"normalMatrix",z.normalMatrix),Ct.setValue(I,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Dn=$.uniformsGroups;for(let Bi=0,zi=Dn.length;Bi<zi;Bi++){const ed=Dn[Bi];F.update(ed,jn),F.bind(ed,jn)}}return jn}function Gm(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Wm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,B,W){Ee.get(A.texture).__webglTexture=B,Ee.get(A.depthTexture).__webglTexture=W;const $=Ee.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){const W=Ee.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,W=0){L=A,S=B,T=W;let $=!0,z=null,pe=!1,we=!1;if(A){const Oe=Ee.get(A);if(Oe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Oe.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Oe.__hasExternalTextures)P.rebindTextures(A,Ee.get(A.texture).__webglTexture,Ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Fe=A.depthTexture;if(Oe.__boundDepthTexture!==Fe){if(Fe!==null&&Ee.has(Fe)&&(A.width!==Fe.image.width||A.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const Ke=A.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(we=!0);const Ze=Ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[B])?z=Ze[B][W]:z=Ze[B],pe=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?z=Ee.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?z=Ze[W]:z=Ze,R.copy(A.viewport),U.copy(A.scissor),k=A.scissorTest}else R.copy(se).multiplyScalar(G).floor(),U.copy(be).multiplyScalar(G).floor(),k=$e;if(me.bindFramebuffer(I.FRAMEBUFFER,z)&&$&&me.drawBuffers(A,z),me.viewport(R),me.scissor(U),me.setScissorTest(k),pe){const Oe=Ee.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Oe.__webglTexture,W)}else if(we){const Oe=Ee.get(A.texture),Ke=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,W||0,Ke)}b=-1},this.readRenderTargetPixels=function(A,B,W,$,z,pe,we){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(ke=ke[we]),ke){me.bindFramebuffer(I.FRAMEBUFFER,ke);try{const Oe=A.texture,Ke=Oe.format,Ze=Oe.type;if(!Ae.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-$&&W>=0&&W<=A.height-z&&I.readPixels(B,W,$,z,Le.convert(Ke),Le.convert(Ze),pe)}finally{const Oe=L!==null?Ee.get(L).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,$,z,pe,we){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(ke=ke[we]),ke){const Oe=A.texture,Ke=Oe.format,Ze=Oe.type;if(!Ae.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-$&&W>=0&&W<=A.height-z){me.bindFramebuffer(I.FRAMEBUFFER,ke);const Fe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Fe),I.bufferData(I.PIXEL_PACK_BUFFER,pe.byteLength,I.STREAM_READ),I.readPixels(B,W,$,z,Le.convert(Ke),Le.convert(Ze),0);const lt=L!==null?Ee.get(L).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,lt);const Et=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tg(I,Et,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Fe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pe),I.deleteBuffer(Fe),I.deleteSync(Et),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,W=0){A.isTexture!==!0&&(wo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);const $=Math.pow(2,-W),z=Math.floor(A.image.width*$),pe=Math.floor(A.image.height*$),we=B!==null?B.x:0,ke=B!==null?B.y:0;P.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,we,ke,z,pe),me.unbindTexture()},this.copyTextureToTexture=function(A,B,W=null,$=null,z=0){A.isTexture!==!0&&(wo("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],B=arguments[2],z=arguments[3]||0,W=null);let pe,we,ke,Oe,Ke,Ze,Fe,lt,Et;const Rt=A.isCompressedTexture?A.mipmaps[z]:A.image;W!==null?(pe=W.max.x-W.min.x,we=W.max.y-W.min.y,ke=W.isBox3?W.max.z-W.min.z:1,Oe=W.min.x,Ke=W.min.y,Ze=W.isBox3?W.min.z:0):(pe=Rt.width,we=Rt.height,ke=Rt.depth||1,Oe=0,Ke=0,Ze=0),$!==null?(Fe=$.x,lt=$.y,Et=$.z):(Fe=0,lt=0,Et=0);const xn=Le.convert(B.format),dt=Le.convert(B.type);let Be;B.isData3DTexture?(P.setTexture3D(B,0),Be=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Be=I.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Be=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const Mi=I.getParameter(I.UNPACK_ROW_LENGTH),ft=I.getParameter(I.UNPACK_IMAGE_HEIGHT),jn=I.getParameter(I.UNPACK_SKIP_PIXELS),Os=I.getParameter(I.UNPACK_SKIP_ROWS),Tn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Rt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Rt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ze);const Jr=A.isDataArrayTexture||A.isData3DTexture,Ct=B.isDataArrayTexture||B.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const ui=Ee.get(A),Qr=Ee.get(B),Dn=Ee.get(ui.__renderTarget),Bi=Ee.get(Qr.__renderTarget);me.bindFramebuffer(I.READ_FRAMEBUFFER,Dn.__webglFramebuffer),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let zi=0;zi<ke;zi++)Jr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(A).__webglTexture,z,Ze+zi),A.isDepthTexture?(Ct&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,z,Et+zi),I.blitFramebuffer(Oe,Ke,pe,we,Fe,lt,pe,we,I.DEPTH_BUFFER_BIT,I.NEAREST)):Ct?I.copyTexSubImage3D(Be,z,Fe,lt,Et+zi,Oe,Ke,pe,we):I.copyTexSubImage2D(Be,z,Fe,lt,Et+zi,Oe,Ke,pe,we);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ct?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Be,z,Fe,lt,Et,pe,we,ke,xn,dt,Rt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Be,z,Fe,lt,Et,pe,we,ke,xn,Rt.data):I.texSubImage3D(Be,z,Fe,lt,Et,pe,we,ke,xn,dt,Rt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,z,Fe,lt,pe,we,xn,dt,Rt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,z,Fe,lt,Rt.width,Rt.height,xn,Rt.data):I.texSubImage2D(I.TEXTURE_2D,z,Fe,lt,pe,we,xn,dt,Rt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mi),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft),I.pixelStorei(I.UNPACK_SKIP_PIXELS,jn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Os),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tn),z===0&&B.generateMipmaps&&I.generateMipmap(Be),me.unbindTexture()},this.copyTextureToTexture3D=function(A,B,W=null,$=null,z=0){return A.isTexture!==!0&&(wo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,A=arguments[2],B=arguments[3],z=arguments[4]||0),wo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,W,$,z)},this.initRenderTarget=function(A){Ee.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){S=0,T=0,L=null,me.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}class Do{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new Do(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ub extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Kp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new C;class Ko{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ko(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yo extends Kn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qs;const oo=new C,er=new C,tr=new C,nr=new he,ao=new he,Yp=new Xe,Ba=new C,lo=new C,za=new C,af=new he,Pc=new he,lf=new he;class jo extends Mt{constructor(e=new Yo){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Tt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kp(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new Ko(n,3,0,!1)),Qs.setAttribute("uv",new Ko(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),Yp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Va(Ba.set(-.5,-.5,0),tr,o,er,i,r),Va(lo.set(.5,-.5,0),tr,o,er,i,r),Va(za.set(.5,.5,0),tr,o,er,i,r),af.set(0,0),Pc.set(1,0),lf.set(1,1);let a=e.ray.intersectTriangle(Ba,lo,za,!1,oo);if(a===null&&(Va(lo.set(-.5,.5,0),tr,o,er,i,r),Pc.set(0,1),a=e.ray.intersectTriangle(Ba,za,lo,!1,oo),a===null))return;const l=e.ray.origin.distanceTo(oo);l<e.near||l>e.far||t.push({distance:l,point:oo.clone(),uv:zn.getInterpolation(oo,Ba,lo,za,af,Pc,lf,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Va(s,e,t,n,i,r){nr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ao.x=r*nr.x-i*nr.y,ao.y=i*nr.x+r*nr.y):ao.copy(nr),s.copy(e),s.x+=ao.x,s.y+=ao.y,s.applyMatrix4(Yp)}const cf=new C,hf=new ut,uf=new ut,kb=new C,df=new Xe,Ha=new C,Ic=new vi,ff=new Xe,Dc=new Vl;class jp extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ad,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ha),this.boundingSphere.expandByPoint(Ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ic.copy(this.boundingSphere),Ic.applyMatrix4(i),e.ray.intersectsSphere(Ic)!==!1&&(ff.copy(i).invert(),Dc.copy(e.ray).applyMatrix4(ff),!(this.boundingBox!==null&&Dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ad?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;hf.fromBufferAttribute(i.attributes.skinIndex,e),uf.fromBufferAttribute(i.attributes.skinWeight,e),cf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=uf.getComponent(r);if(o!==0){const a=hf.getComponent(r);df.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(kb.copy(cf).applyMatrix4(df),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Uu extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Zp extends Xt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=vn,h=vn,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const pf=new Xe,Ob=new Xe;class Gl{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Ob;pf.multiplyMatrices(a,t[r]),pf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Gl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Zp(t,e,e,Vn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Uu),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class vr extends Ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ir=new Xe,mf=new Xe,Ga=[],gf=new li,Fb=new Xe,co=new We,ho=new vi;class _l extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),gf.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(gf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),ho.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ir),mf.multiplyMatrices(n,ir),co.matrixWorld=mf,co.raycast(e,Ga);for(let o=0,a=Ga.length;o<a;o++){const l=Ga[o];l.instanceId=r,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zp(new Float32Array(i*this.count),i,this.count,Eu,ri));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jp extends Kn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const bl=new C,Ml=new C,vf=new Xe,uo=new Vl,Wa=new vi,Nc=new C,yf=new C;class Wl extends Mt{constructor(e=new Tt,t=new Jp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)bl.fromBufferAttribute(t,i-1),Ml.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=bl.distanceTo(Ml);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(i),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;vf.copy(i).invert(),uo.copy(e.ray).applyMatrix4(vf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){const g=h.getX(v),_=h.getX(v+1),x=$a(this,e,uo,l,g,_);x&&t.push(x)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=$a(this,e,uo,l,v,m);g&&t.push(g)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){const g=$a(this,e,uo,l,v,v+1);g&&t.push(g)}if(this.isLineLoop){const v=$a(this,e,uo,l,p-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $a(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(bl.fromBufferAttribute(o,i),Ml.fromBufferAttribute(o,r),t.distanceSqToSegment(bl,Ml,Nc,yf)>n)return;Nc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Nc);if(!(l<e.near||l>e.far))return{distance:l,point:yf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const xf=new C,_f=new C;class Bb extends Wl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)xf.fromBufferAttribute(t,i),_f.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xf.distanceTo(_f);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zb extends Wl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Qp extends Kn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bf=new Xe,Jh=new Vl,Xa=new vi,qa=new C;class Vb extends Mt{constructor(e=new Tt,t=new Qp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(i),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;bf.copy(i).invert(),Jh.copy(e.ray).applyMatrix4(bf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const m=c.getX(p);qa.fromBufferAttribute(u,m),Mf(qa,m,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)qa.fromBufferAttribute(u,p),Mf(qa,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Mf(s,e,t,n,i,r,o){const a=Jh.distanceSqToPoint(s);if(a<t){const l=new C;Jh.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Xr extends Xt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new he:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new C,i=[],r=[],o=[],a=new C,l=new Xe;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos($t(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos($t(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ku extends yi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hb extends ku{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ou(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Ka=new C,Uc=new Ou,kc=new Ou,Oc=new Ou;class Ir extends yi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ka.subVectors(i[0],i[1]).add(i[0]),c=Ka);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ka.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Uc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),kc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),Oc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Oc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Uc.calc(l),kc.calc(l),Oc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sf(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Gb(s,e){const t=1-s;return t*t*e}function Wb(s,e){return 2*(1-s)*s*e}function $b(s,e){return s*s*e}function No(s,e,t,n){return Gb(s,e)+Wb(s,t)+$b(s,n)}function Xb(s,e){const t=1-s;return t*t*t*e}function qb(s,e){const t=1-s;return 3*t*t*s*e}function Kb(s,e){return 3*(1-s)*s*s*e}function Yb(s,e){return s*s*s*e}function Uo(s,e,t,n,i){return Xb(s,e)+qb(s,t)+Kb(s,n)+Yb(s,i)}class em extends yi{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(e,i.x,r.x,o.x,a.x),Uo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jb extends yi{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(e,i.x,r.x,o.x,a.x),Uo(e,i.y,r.y,o.y,a.y),Uo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tm extends yi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zb extends yi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nm extends yi{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(No(e,i.x,r.x,o.x),No(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class im extends yi{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(No(e,i.x,r.x,o.x),No(e,i.y,r.y,o.y),No(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sm extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Sf(a,l.x,c.x,h.x,u.x),Sf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new he().fromArray(i))}return this}}var Sl=Object.freeze({__proto__:null,ArcCurve:Hb,CatmullRomCurve3:Ir,CubicBezierCurve:em,CubicBezierCurve3:jb,EllipseCurve:ku,LineCurve:tm,LineCurve3:Zb,QuadraticBezierCurve:nm,QuadraticBezierCurve3:im,SplineCurve:sm});class Jb extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Sl[i.type]().fromJSON(i))}return this}}class Qh extends Jb{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tm(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new nm(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new em(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new sm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new ku(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class da extends Tt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=$t(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new C,d=new he,f=new C,p=new C,v=new C;let m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=t;_++){const x=n+_*h*i,y=Math.sin(x),E=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*E,o.push(u.x,u.y,u.z),d.x=_/t,d.y=S/(e.length-1),a.push(d.x,d.y);const T=l[3*S+0]*y,L=l[3*S+1],b=l[3*S+0]*E;c.push(T,L,b)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){const y=x+_*e.length,E=y,S=y+e.length,T=y+e.length+1,L=y+1;r.push(E,S,L),r.push(T,L,S)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.points,e.segments,e.phiStart,e.phiLength)}}class en extends da{constructor(e=1,t=1,n=4,i=8){const r=new Qh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new en(e.radius,e.length,e.capSegments,e.radialSegments)}}class ko extends Tt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new C,h=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nn extends Tt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const v=[],m=n/2;let g=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function _(){const y=new C,E=new C;let S=0;const T=(t-e)/n;for(let L=0;L<=r;L++){const b=[],M=L/r,R=M*(t-e)+e;for(let U=0;U<=i;U++){const k=U/i,O=k*l+a,X=Math.sin(O),H=Math.cos(O);E.x=R*X,E.y=-M*n+m,E.z=R*H,u.push(E.x,E.y,E.z),y.set(X,T,H).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-M),b.push(p++)}v.push(b)}for(let L=0;L<i;L++)for(let b=0;b<r;b++){const M=v[b][L],R=v[b+1][L],U=v[b+1][L+1],k=v[b][L+1];(e>0||b!==0)&&(h.push(M,R,k),S+=3),(t>0||b!==r-1)&&(h.push(R,U,k),S+=3)}c.addGroup(g,S,0),g+=S}function x(y){const E=p,S=new he,T=new C;let L=0;const b=y===!0?e:t,M=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),p++;const R=p;for(let U=0;U<=i;U++){const O=U/i*l+a,X=Math.cos(O),H=Math.sin(O);T.x=b*H,T.y=m*M,T.z=b*X,u.push(T.x,T.y,T.z),d.push(0,M,0),S.x=X*.5+.5,S.y=H*.5*M+.5,f.push(S.x,S.y),p++}for(let U=0;U<i;U++){const k=E+U,O=R+U;y===!0?h.push(O,O+1,k):h.push(O+1,O,k),L+=3}c.addGroup(g,L,y===!0?1:2),g+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rm extends Qh{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Qh().fromJSON(i))}return this}}const Qb={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=om(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=sM(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let p=t;p<i;p+=t)u=s[p],d=s[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Zo(r,o,t,a,l,f,0),o}};function om(s,e,t,n,i){let r,o;if(i===mM(s,e,t,n)>0)for(r=e;r<t;r+=n)o=wf(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=wf(r,s[r],s[r+1],o);return o&&$l(o,o.next)&&(Qo(o),o=o.next),o}function Ns(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&($l(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Qo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&cM(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?tM(s,n,i,r):eM(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Qo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=nM(Ns(s),e,t),Zo(s,e,t,n,i,r,2)):o===2&&iM(s,e,t,n,i,r):Zo(Ns(s),e,t,n,i,r,1);break}}}function eM(s){const e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&cr(i,a,r,l,o,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tM(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Ot(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=eu(f,p,e,t,n),_=eu(v,m,e,t,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=g&&y&&y.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&cr(a,h,l,u,c,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&cr(a,h,l,u,c,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&cr(a,h,l,u,c,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&cr(a,h,l,u,c,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nM(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!$l(i,r)&&am(i,n,n.next,r)&&Jo(i,r)&&Jo(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Qo(n),Qo(n.next),n=s=r),n=n.next}while(n!==s);return Ns(n)}function iM(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dM(o,a)){let l=lm(o,a);o=Ns(o,o.next),l=Ns(l,l.next),Zo(o,e,t,n,i,r,0),Zo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function sM(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=om(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(uM(c));for(i.sort(rM),r=0;r<i.length;r++)t=oM(i[r],t);return t}function rM(s,e){return s.x-e.x}function oM(s,e){const t=aM(s,e);if(!t)return e;const n=lm(t,s);return Ns(n,n.next),Ns(t,t.next)}function aM(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&cr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Jo(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&lM(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function lM(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function cM(s,e,t,n){let i=s;do i.z===0&&(i.z=eu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,hM(i)}function hM(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function eu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function uM(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function cr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function dM(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!fM(s,e)&&(Jo(s,e)&&Jo(e,s)&&pM(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||$l(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function $l(s,e){return s.x===e.x&&s.y===e.y}function am(s,e,t,n){const i=ja(Ot(s,e,t)),r=ja(Ot(s,e,n)),o=ja(Ot(t,n,s)),a=ja(Ot(t,n,e));return!!(i!==r&&o!==a||i===0&&Ya(s,t,e)||r===0&&Ya(s,n,e)||o===0&&Ya(t,s,n)||a===0&&Ya(t,e,n))}function Ya(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ja(s){return s>0?1:s<0?-1:0}function fM(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&am(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Jo(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function pM(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function lm(s,e){const t=new tu(s.i,s.x,s.y),n=new tu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wf(s,e,t,n){const i=new tu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mM(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Oo{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Oo.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Tf(e),Ef(n,e);let o=e.length;t.forEach(Tf);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Ef(n,t[l]);const a=Qb.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Tf(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ef(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Fu extends Tt{constructor(e=new rm([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new et(i,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:gM;let x,y=!1,E,S,T,L;g&&(x=g.getSpacedPoints(h),y=!0,d=!1,E=g.computeFrenetFrames(h,!1),S=new C,T=new C,L=new C),d||(m=0,f=0,p=0,v=0);const b=a.extractPoints(c);let M=b.shape;const R=b.holes;if(!Oo.isClockWise(M)){M=M.reverse();for(let ie=0,le=R.length;ie<le;ie++){const I=R[ie];Oo.isClockWise(I)&&(R[ie]=I.reverse())}}const k=Oo.triangulateShape(M,R),O=M;for(let ie=0,le=R.length;ie<le;ie++){const I=R[ie];M=M.concat(I)}function X(ie,le,I){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(le,I)}const H=M.length,Z=k.length;function G(ie,le,I){let Ne,ce,Ae;const me=ie.x-le.x,Ve=ie.y-le.y,Ee=I.x-ie.x,P=I.y-ie.y,w=me*me+Ve*Ve,V=me*P-Ve*Ee;if(Math.abs(V)>Number.EPSILON){const J=Math.sqrt(w),oe=Math.sqrt(Ee*Ee+P*P),j=le.x-Ve/J,ve=le.y+me/J,te=I.x-P/oe,Se=I.y+Ee/oe,nt=((te-j)*P-(Se-ve)*Ee)/(me*P-Ve*Ee);Ne=j+me*nt-ie.x,ce=ve+Ve*nt-ie.y;const ue=Ne*Ne+ce*ce;if(ue<=2)return new he(Ne,ce);Ae=Math.sqrt(ue/2)}else{let J=!1;me>Number.EPSILON?Ee>Number.EPSILON&&(J=!0):me<-Number.EPSILON?Ee<-Number.EPSILON&&(J=!0):Math.sign(Ve)===Math.sign(P)&&(J=!0),J?(Ne=-Ve,ce=me,Ae=Math.sqrt(w)):(Ne=me,ce=Ve,Ae=Math.sqrt(w/2))}return new he(Ne/Ae,ce/Ae)}const re=[];for(let ie=0,le=O.length,I=le-1,Ne=ie+1;ie<le;ie++,I++,Ne++)I===le&&(I=0),Ne===le&&(Ne=0),re[ie]=G(O[ie],O[I],O[Ne]);const q=[];let se,be=re.concat();for(let ie=0,le=R.length;ie<le;ie++){const I=R[ie];se=[];for(let Ne=0,ce=I.length,Ae=ce-1,me=Ne+1;Ne<ce;Ne++,Ae++,me++)Ae===ce&&(Ae=0),me===ce&&(me=0),se[Ne]=G(I[Ne],I[Ae],I[me]);q.push(se),be=be.concat(se)}for(let ie=0;ie<m;ie++){const le=ie/m,I=f*Math.cos(le*Math.PI/2),Ne=p*Math.sin(le*Math.PI/2)+v;for(let ce=0,Ae=O.length;ce<Ae;ce++){const me=X(O[ce],re[ce],Ne);ae(me.x,me.y,-I)}for(let ce=0,Ae=R.length;ce<Ae;ce++){const me=R[ce];se=q[ce];for(let Ve=0,Ee=me.length;Ve<Ee;Ve++){const P=X(me[Ve],se[Ve],Ne);ae(P.x,P.y,-I)}}}const $e=p+v;for(let ie=0;ie<H;ie++){const le=d?X(M[ie],be[ie],$e):M[ie];y?(T.copy(E.normals[0]).multiplyScalar(le.x),S.copy(E.binormals[0]).multiplyScalar(le.y),L.copy(x[0]).add(T).add(S),ae(L.x,L.y,L.z)):ae(le.x,le.y,0)}for(let ie=1;ie<=h;ie++)for(let le=0;le<H;le++){const I=d?X(M[le],be[le],$e):M[le];y?(T.copy(E.normals[ie]).multiplyScalar(I.x),S.copy(E.binormals[ie]).multiplyScalar(I.y),L.copy(x[ie]).add(T).add(S),ae(L.x,L.y,L.z)):ae(I.x,I.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){const le=ie/m,I=f*Math.cos(le*Math.PI/2),Ne=p*Math.sin(le*Math.PI/2)+v;for(let ce=0,Ae=O.length;ce<Ae;ce++){const me=X(O[ce],re[ce],Ne);ae(me.x,me.y,u+I)}for(let ce=0,Ae=R.length;ce<Ae;ce++){const me=R[ce];se=q[ce];for(let Ve=0,Ee=me.length;Ve<Ee;Ve++){const P=X(me[Ve],se[Ve],Ne);y?ae(P.x,P.y+x[h-1].y,x[h-1].x+I):ae(P.x,P.y,u+I)}}}Y(),ee();function Y(){const ie=i.length/3;if(d){let le=0,I=H*le;for(let Ne=0;Ne<Z;Ne++){const ce=k[Ne];Pe(ce[2]+I,ce[1]+I,ce[0]+I)}le=h+m*2,I=H*le;for(let Ne=0;Ne<Z;Ne++){const ce=k[Ne];Pe(ce[0]+I,ce[1]+I,ce[2]+I)}}else{for(let le=0;le<Z;le++){const I=k[le];Pe(I[2],I[1],I[0])}for(let le=0;le<Z;le++){const I=k[le];Pe(I[0]+H*h,I[1]+H*h,I[2]+H*h)}}n.addGroup(ie,i.length/3-ie,0)}function ee(){const ie=i.length/3;let le=0;xe(O,le),le+=O.length;for(let I=0,Ne=R.length;I<Ne;I++){const ce=R[I];xe(ce,le),le+=ce.length}n.addGroup(ie,i.length/3-ie,1)}function xe(ie,le){let I=ie.length;for(;--I>=0;){const Ne=I;let ce=I-1;ce<0&&(ce=ie.length-1);for(let Ae=0,me=h+m*2;Ae<me;Ae++){const Ve=H*Ae,Ee=H*(Ae+1),P=le+Ne+Ve,w=le+ce+Ve,V=le+ce+Ee,J=le+Ne+Ee;Ie(P,w,V,J)}}}function ae(ie,le,I){l.push(ie),l.push(le),l.push(I)}function Pe(ie,le,I){De(ie),De(le),De(I);const Ne=i.length/3,ce=_.generateTopUV(n,i,Ne-3,Ne-2,Ne-1);je(ce[0]),je(ce[1]),je(ce[2])}function Ie(ie,le,I,Ne){De(ie),De(le),De(Ne),De(le),De(I),De(Ne);const ce=i.length/3,Ae=_.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);je(Ae[0]),je(Ae[1]),je(Ae[3]),je(Ae[1]),je(Ae[2]),je(Ae[3])}function De(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function je(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vM(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Sl[i.type]().fromJSON(i)),new Fu(n,e.options)}}const gM={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new he(r,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-u),new he(d,1-p),new he(v,1-g)]:[new he(a,1-l),new he(h,1-u),new he(f,1-p),new he(m,1-g)]}};function vM(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class jt extends Tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new C,d=new C,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const _=[],x=g/n;let y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const S=E/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(S+y,1-x),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const x=h[g][_+1],y=h[g][_],E=h[g+1][_],S=h[g+1][_+1];(g!==0||o>0)&&f.push(x,y,S),(g!==n-1||l<Math.PI)&&f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fa extends Tt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(v,m,_),o.push(m,g,_)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class qr extends Tt{constructor(e=new im(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new he;let h=new C;const u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function v(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),_(),g()}function m(x){h=e.getPointAt(x/t,h);const y=o.normals[x],E=o.binormals[x];for(let S=0;S<=i;S++){const T=S/i*Math.PI*2,L=Math.sin(T),b=-Math.cos(T);l.x=b*y.x+L*E.x,l.y=b*y.y+L*E.y,l.z=b*y.z+L*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=t;x++)for(let y=1;y<=i;y++){const E=(i+1)*(x-1)+(y-1),S=(i+1)*x+(y-1),T=(i+1)*x+y,L=(i+1)*(x-1)+y;p.push(E,S,L),p.push(S,T,L)}}function _(){for(let x=0;x<=t;x++)for(let y=0;y<=i;y++)c.x=x/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new qr(new Sl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ct extends Kn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xi extends ct{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fs extends Kn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Za(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function yM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xM(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Af(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function cm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class pa{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class _M extends pa{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ld,endingEnd:ld}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case cd:r=e,a=2*t-n;break;case hd:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cd:o=e,l=2*n-t;break;case hd:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,x=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+_*o[c+E]+x*o[l+E]+y*o[u+E];return r}}class bM extends pa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class MM extends pa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class _i{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new MM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _M(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $o:t=this.InterpolantFactoryMethodDiscrete;break;case Xo:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&yM(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ic,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Xo;class Kr extends _i{constructor(e,t,n){super(e,t,n)}}Kr.prototype.ValueTypeName="bool";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=$o;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;class hm extends _i{}hm.prototype.ValueTypeName="color";class Dr extends _i{}Dr.prototype.ValueTypeName="number";class SM extends pa{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Nr extends _i{InterpolantFactoryMethodLinear(e){return new SM(this.times,this.values,this.getValueSize(),e)}}Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Yr extends _i{constructor(e,t,n){super(e,t,n)}}Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=$o;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ur extends _i{}Ur.prototype.ValueTypeName="vector";class wM{constructor(e="",t=-1,n=[],i=j0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=qn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(EM(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(_i.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=xM(l);l=Af(l,1,h),c=Af(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Dr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,v){if(f.length!==0){const m=[],g=[];cm(f,m,g,p),m.length!==0&&v.push(new u(d,m,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const m=[],g=[];for(let _=0;_!==d[p].morphTargets.length;++_){const x=d[p];m.push(x.time),g.push(x.morphTarget===v?1:0)}i.push(new Dr(".morphTargetInfluence["+v+"]",m,g))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(Ur,f+".position",d,"pos",i),n(Nr,f+".quaternion",d,"rot",i),n(Ur,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function TM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dr;case"vector":case"vector2":case"vector3":case"vector4":return Ur;case"color":return hm;case"quaternion":return Nr;case"bool":case"boolean":return Kr;case"string":return Yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function EM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=TM(s.type);if(s.times===void 0){const t=[],n=[];cm(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const es={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class AM{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const RM=new AM;class jr{constructor(e){this.manager=e!==void 0?e:RM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}jr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ri={};class CM extends Error{constructor(e,t){super(e),this.response=t}}class um extends jr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=es.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:i});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ri[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let v=0;const m=new ReadableStream({start(g){_();function _(){u.read().then(({done:x,value:y})=>{if(x)g.close();else{v+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let S=0,T=h.length;S<T;S++){const L=h[S];L.onProgress&&L.onProgress(E)}g.enqueue(y),_()}},x=>{g.error(x)})}}});return new Response(m)}else throw new CM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{es.add(e,c);const h=Ri[e];delete Ri[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Ri[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ri[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class LM extends jr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=es.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=qo("img");function l(){h(),es.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class PM extends jr{constructor(e){super(e)}load(e,t,n,i){const r=new Xt,o=new LM(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Xl extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class IM extends Xl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Fc=new Xe,Rf=new C,Cf=new C;class Bu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Iu,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rf),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class DM extends Bu{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Lr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class NM extends Xl{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new DM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Lf=new Xe,fo=new C,Bc=new C;class UM extends Bu{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(fo),Bc.copy(n.position),Bc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bc),n.updateMatrixWorld(),i.makeTranslation(-fo.x,-fo.y,-fo.z),Lf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf)}}class kM extends Xl{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new UM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class OM extends Bu{constructor(){super(new Du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nu extends Xl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new OM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Fo{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class FM extends jr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=es.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return es.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),es.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});es.add(e,l),r.manager.itemStart(e)}}const zu="\\[\\]\\.:\\/",BM=new RegExp("["+zu+"]","g"),Vu="[^"+zu+"]",zM="[^"+zu.replace("\\.","")+"]",VM=/((?:WC+[\/:])*)/.source.replace("WC",Vu),HM=/(WCOD+)?/.source.replace("WCOD",zM),GM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),WM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),$M=new RegExp("^"+VM+HM+GM+WM+"$"),XM=["material","materials","bones","map"];class qM{constructor(e,t,n){const i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(BM,"")}static parseTrackName(e){const t=$M.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);XM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=qM;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_u}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_u);class KM{constructor(e,t){N(this,"camera");N(this,"view","fpv");N(this,"replayMode","lbw");N(this,"src");N(this,"eye",new C);N(this,"target",new C);N(this,"smoothEye",new C);N(this,"smoothTarget",new C);N(this,"hasSmooth",!1);N(this,"portrait",!1);this.camera=e,this.src=t}setView(e){this.view=e,this.hasSmooth=!1}setReplayMode(e){this.replayMode=e}getView(){return this.view}setPortrait(e){this.portrait=e}setFov(e){const t=this.portrait?Math.min(80,e*1.4):e;Math.abs(this.camera.fov-t)>.01&&(this.camera.fov=t,this.camera.updateProjectionMatrix())}update(e,t,n,i){if(t){const r=n*n*(3-2*n);if(this.replayMode==="wide"){this.setFov(46-r*12),this.camera.position.set(0,ol+r*.55,Lo-r*10.5),this.camera.lookAt(0,.35+r*.3,.2);return}this.setFov(44-r*14),this.camera.position.set(0,ol+r*.75,Lo-r*11.5),this.camera.lookAt(0,.55+r*.75,.3*r);return}switch(this.view){case"fpv":{const r=Math.sin(e*.0016)*.005,o=Math.cos(e*9e-4)*.004;this.setFov(46),this.camera.position.set(o,ol+r,Lo),this.camera.lookAt(0,.8,0);break}case"broadcast":this.setFov(15),this.camera.position.set(.9,9.5,Vt+36),this.camera.lookAt(0,.9,3);break;case"keeper":{if(this.src.getKeeperEye(this.eye,this.target),!this.hasSmooth)this.smoothEye.copy(this.eye),this.smoothTarget.copy(this.target),this.hasSmooth=!0;else{const r=1-Math.exp(-i*12);this.smoothEye.lerp(this.eye,r),this.smoothTarget.lerp(this.target,r)}this.setFov(this.src.keeperUp?56:25),this.camera.position.copy(this.smoothEye),this.camera.lookAt(this.smoothTarget);break}}}}const D={hips:0,spine:1,chest:2,neck:3,head:4,shoulderL:5,elbowL:6,wristL:7,shoulderR:8,elbowR:9,wristR:10,hipL:11,kneeL:12,ankleL:13,hipR:14,kneeR:15,ankleR:16},Us=17,ne={hipsPos:51,footL:54,footR:58,batGrip:62,batTip:65,batFace:68,legIK:71,armIK:72,poleL:73,poleR:76},fi=79,YM=.96,jM={shoulderL:[0,0,.08],shoulderR:[0,0,-.08],elbowL:[-.12,0,0],elbowR:[-.12,0,0],hipsPos:[0,YM,0],footL:[.11,0,.03,.1],footR:[-.11,0,.03,-.1],batGrip:[0,.9,.3],batTip:[0,-1,0],batFace:[0,0,1],poleL:[.6,-.4,-1],poleR:[-.6,-.4,-1]};function Mn(s,e){const t=e?new Float32Array(e):new Float32Array(fi),n=e?s:{...jM,...s};for(const r of Object.keys(D)){const o=n[r];if(o){const a=D[r]*3;t[a]=o[0],t[a+1]=o[1],t[a+2]=o[2]}}const i=(r,o)=>{if(o)for(let a=0;a<o.length;a++)t[r+a]=o[a]};return i(ne.hipsPos,n.hipsPos),i(ne.footL,n.footL),i(ne.footR,n.footR),i(ne.batGrip,n.batGrip),i(ne.batTip,n.batTip),i(ne.batFace,n.batFace),i(ne.poleL,n.poleL),i(ne.poleR,n.poleR),n.legIK!==void 0&&(t[ne.legIK]=n.legIK),n.armIK!==void 0&&(t[ne.armIK]=n.armIK),t}function Jt(s,e){return Mn(e,s)}const ZM=[[D.shoulderL,D.shoulderR],[D.elbowL,D.elbowR],[D.wristL,D.wristR],[D.hipL,D.hipR],[D.kneeL,D.kneeR],[D.ankleL,D.ankleR]],wl=new Int8Array(Us);for(let s=0;s<Us;s++)wl[s]=s;for(const[s,e]of ZM)wl[s]=e,wl[e]=s;function dm(s,e){for(let n=0;n<Us;n++){const i=wl[n]*3,r=n*3;e[r]=s[i],e[r+1]=-s[i+1],e[r+2]=-s[i+2]}const t=(n,i)=>{e[n]=-s[i],e[n+1]=s[i+1],e[n+2]=s[i+2]};return t(ne.hipsPos,ne.hipsPos),t(ne.footL,ne.footR),e[ne.footL+3]=-s[ne.footR+3],t(ne.footR,ne.footL),e[ne.footR+3]=-s[ne.footL+3],t(ne.batGrip,ne.batGrip),t(ne.batTip,ne.batTip),t(ne.batFace,ne.batFace),t(ne.poleL,ne.poleR),t(ne.poleR,ne.poleL),e[ne.legIK]=s[ne.legIK],e[ne.armIK]=s[ne.armIK],e}function Li(s,e,t,n){for(let i=0;i<fi;i++)n[i]=s[i]+(e[i]-s[i])*t;return n}function zc(s,e){return e.set(s),e}class fm{constructor(e,t=!1){N(this,"keys");N(this,"loop");N(this,"duration");this.keys=e,this.loop=t,this.duration=e[e.length-1].t}sample(e,t){const n=this.keys,i=n.length;if(i===1)return zc(n[0].pose,t);let r=e;if(this.loop)r=(r%this.duration+this.duration)%this.duration;else{if(r<=n[0].t)return zc(n[0].pose,t);if(r>=n[i-1].t)return zc(n[i-1].pose,t)}let o=0;for(;o<i-2&&n[o+1].t<=r;)o++;const a=n[o],l=n[o+1],c=o>0?n[o-1]:this.loop?n[i-2]:a,h=o+2<i?n[o+2]:this.loop?n[1]:l,u=Math.max(1e-6,l.t-a.t),d=(r-a.t)/u,f=d*d,p=f*d,v=c.pose,m=a.pose,g=l.pose,_=h.pose;for(let x=0;x<fi;x++){const y=v[x],E=m[x],S=g[x],T=_[x];t[x]=.5*(2*E+(-y+S)*d+(2*y-5*E+4*S-T)*f+(-y+3*E-3*S+T)*p)}return t}}function Qt(s){const e=s<0?0:s>1?1:s;return e*e*(3-2*e)}const Sn=Mn({legIK:1,armIK:1,hipsPos:[-.01,.885,-.02],hips:[.14,.18,0],spine:[.16,.06,.02],chest:[.1,.06,0],neck:[.06,.55,0],head:[.14,.72,-.05],footL:[.24,0,.04,.35],footR:[-.23,0,0,.08],batGrip:[0,.84,.29],batTip:[-.1,-.95,-.04],batFace:[1,0,.15],poleL:[.9,-.5,-.1],poleR:[-.5,-.9,.3]}),Eo=Jt(Sn,{hipsPos:[-.04,.875,0],hips:[.15,.22,0],spine:[.15,.06,.02],chest:[.08,.07,0],neck:[.04,.55,0],head:[.14,.68,-.05],footR:[-.3,0,.07,.05],footL:[.21,0,.07,.35],batGrip:[-.1,1.06,.25],batTip:[-.4,.86,.2],batFace:[.15,-.35,1],poleL:[.8,-.2,-.4],poleR:[-.6,-.8,.2]}),Ja={footR:[-.3,0,.06,.05]},Bo={forward_defence:Jt(Sn,{...Ja,hipsPos:[.3,.8,.05],hips:[.15,.6,0],spine:[.32,.12,0],chest:[.16,.12,0],neck:[.15,.3,0],head:[.36,.33,-.04],footL:[.8,0,.14,.6],batGrip:[.84,.84,.3],batTip:[-.12,-1,-.02],batFace:[1,-.25,-.1],poleL:[.8,.5,-.4],poleR:[-.1,-1,.5]}),back_defence:Jt(Sn,{hipsPos:[-.14,.92,.13],hips:[.08,.38,0],spine:[.1,.1,0],chest:[.06,.08,0],neck:[.1,.45,0],head:[.34,.55,-.03],footR:[-.4,0,.2,.15],footL:[.16,0,.16,.45],batGrip:[.22,1.02,.36],batTip:[.06,-1,-.06],batFace:[1,-.1,-.15],poleL:[.6,.8,-.2],poleR:[-.3,-1,.5]}),flick_miss:Jt(Sn,{...Ja,hipsPos:[.24,.83,.02],hips:[.12,.85,0],spine:[.25,.3,0],chest:[.12,.25,0],neck:[.1,0,0],head:[.34,.05,0],footL:[.68,0,.04,.5],batGrip:[.62,.98,.5],batTip:[.55,-.75,-.1],batFace:[.55,0,-.8],poleL:[.6,.4,-.6],poleR:[-.2,-1,.4]}),drive_miss:Jt(Sn,{...Ja,hipsPos:[.36,.78,.07],hips:[.18,.55,0],spine:[.35,.1,0],chest:[.15,.1,0],neck:[.15,.35,0],head:[.38,.35,-.03],footL:[.9,0,.18,.65],batGrip:[.86,.86,.42],batTip:[.35,-.92,.15],batFace:[.9,0,.4],poleL:[.8,.5,-.3],poleR:[-.1,-1,.5]}),sweep_miss:Jt(Sn,{hipsPos:[.18,.58,.06],hips:[.35,.65,0],spine:[.4,.15,0],chest:[.15,.1,0],neck:[.1,.25,0],head:[.28,.35,0],footL:[.78,0,.14,.6],footR:[-.4,0,0,.1],batGrip:[.74,.56,.38],batTip:[.3,-.25,.92],batFace:[.5,-.85,0],poleL:[.8,.6,-.3],poleR:[0,-1,.4]}),no_shot:Jt(Sn,{...Ja,hipsPos:[.28,.82,.04],hips:[.12,.55,0],spine:[.22,.12,0],chest:[.1,.1,0],neck:[.12,.35,0],head:[.3,.4,-.03],footL:[.78,0,.12,.55],batGrip:[.05,1.42,.24],batTip:[-.55,.75,.12],batFace:[0,.2,1],poleL:[.5,-.6,.5],poleR:[-.6,-.6,.4]})},JM={flick_miss:Jt(Bo.flick_miss,{hips:[.12,1.1,0],spine:[.22,.35,0],batGrip:[.55,1.18,-.12],batTip:[.7,-.25,-.65],batFace:[0,-.3,-1]}),drive_miss:Jt(Bo.drive_miss,{hips:[.12,.75,0],spine:[.2,.25,0],chest:[.05,.1,0],batGrip:[.6,1.5,.22],batTip:[-.3,.85,-.35],batFace:[-.5,0,1],poleL:[.3,1,0],poleR:[0,-.5,1]}),sweep_miss:Jt(Bo.sweep_miss,{hips:[.35,.9,0],batGrip:[.8,.62,-.12],batTip:[.35,-.1,-.93],batFace:[.4,-.9,0]})};function QM(s){return Bo[s]}function Pf(s){const e=Bo[s],t=s==="back_defence",n=Li(Eo,e,.45,new Float32Array(fi));t?n[ne.footR+1]=.1:(n[ne.footL]=(Eo[ne.footL]+e[ne.footL])*.5,n[ne.footL+1]=.14,n[ne.hipsPos+1]=Math.min(Eo[ne.hipsPos+1],e[ne.hipsPos+1])+.04);const i=(h,u,d,f)=>{for(let p=0;p<3;p++)h[ne.batGrip+p]=u[p],h[ne.batTip+p]=d[p],h[ne.batFace+p]=f[p]},r=[e[ne.batGrip],e[ne.batGrip+1],e[ne.batGrip+2]];s!=="no_shot"&&i(n,[-.06+r[0]*.15,1.16,.27],[-.32,.9,.18],[.2,-.3,1]);const o=Li(n,e,.78,new Float32Array(fi));s!=="no_shot"&&s!=="sweep_miss"&&i(o,[r[0]*.75,Math.max(r[1],.95)+.08,r[2]],[-.75,-.6,0],[.6,-.2,.6]);const a=t?ne.footR:ne.footL;for(let h=0;h<4;h++)o[a+h]=e[a+h];const l=JM[s]??Jt(e,{}),c=Jt(l,{});return c[ne.hipsPos+1]=Math.min(.9,l[ne.hipsPos+1]+.07),c[D.spine*3]*=.6,c[D.hips*3]*=.7,c[ne.batGrip+1]=.92,c[ne.batTip]=.05,c[ne.batTip+1]=-1,c[ne.batTip+2]=.08,c[ne.batFace]=1,c[ne.batFace+1]=0,c[ne.batFace+2]=.2,new fm([{t:-.42,pose:Eo},{t:-.24,pose:n},{t:-.1,pose:o},{t:0,pose:e},{t:.3,pose:l},{t:1,pose:c},{t:1.8,pose:c}])}const e1={stepLen:1.45,stance:.36,lift:.22,width:.08,bob:.045,hipY:.93,armSwing:.75,elbow:-1.45,lean:.16},t1={stepLen:.95,stance:.42,lift:.13,width:.09,bob:.03,hipY:.94,armSwing:.45,elbow:-1.2,lean:.1},n1={stepLen:.55,stance:.6,lift:.07,width:.1,bob:.018,hipY:.95,armSwing:.3,elbow:-.3,lean:.04},i1=Mn({legIK:1,armIK:0});function Vc(s,e,t,n,i){i.set(n);const r=e.stepLen,o=e.stance,a=s/(2*r);let l=0;for(let h=0;h<2;h++){const u=h===0?0:.5,d=a-u,f=Math.floor(d),p=d-f;h===0&&(l=p);const v=(f+o/2+u)*2*r;let m=v,g=0;if(p>=o){const y=(p-o)/(1-o);m=v+2*r*Qt(y),g=e.lift*t*Math.sin(Math.PI*y)}const _=s+(h===0?.04:-.04);m=_+(m-_)*t;const x=h===0?ne.footL:ne.footR;i[x]=h===0?e.width:-e.width,i[x+1]=g,i[x+2]=m,i[x+3]=h===0?.06:-.06}const c=2*Math.PI*l;return i[ne.hipsPos]=0,i[ne.hipsPos+1]=e.hipY-e.bob*t*Math.cos(2*c-2*Math.PI*o),i[ne.hipsPos+2]=s,i[D.hips*3]=e.lean*t,i[D.hips*3+1]=.12*t*Math.cos(c),i[D.chest*3+1]=-.14*t*Math.cos(c),i[D.spine*3]=.05*t,i[D.shoulderL*3]=e.armSwing*t*Math.cos(c),i[D.shoulderR*3]=-e.armSwing*t*Math.cos(c),i[D.elbowL*3]=e.elbow*(.4+.6*t),i[D.elbowR*3]=e.elbow*(.4+.6*t),i[ne.legIK]=1,i}const If=i1;function pm(s){const e=s?.6:1,t=s?1.25:1,n=s?.65:1,i=s?.45:1,r=Mn({legIK:1,hipsPos:[.02,.96+.14*i,-2.2*e],hips:[.05,-.45*n,0],spine:[.05,-.15*n,0],chest:[0,-.2*n,0],neck:[0,.35*n,0],head:[.05,.35*n,0],footL:[.08,.3*i+.05,-1.95*e,-.3],footR:[-.05,.2*i+.05,-2.5*e,-.6],shoulderL:[-1.4,0,.3],elbowL:[-1,0,0],shoulderR:[-1.2,0,-.2],elbowR:[-1.4,0,0]}),o=Mn({legIK:1,hipsPos:[0,.98,-1.05*e],hips:[.05,-1.25*n,.05],spine:[.05,-.2*n,0],chest:[-.05,-.15*n,0],neck:[0,.6*n,0],head:[0,.85*n,0],footR:[0,0,-.95*e,-1.35*n],footL:[.1,.32*(s?.6:1),-.45*e,-.4],shoulderL:[-.2,0,2.5],elbowL:[-.25,0,0],shoulderR:[.25,0,-.5],elbowR:[-.3,0,0]}),a=Mn({legIK:1,hipsPos:[.04,.96,-.5*e],hips:[.1,-.9*n,0],spine:[.08,-.25*n,0],chest:[.05,-.2*n,0],neck:[0,.5*n,0],head:[.05,.7*n,0],footL:[.12,0,.02,-.35*n],footR:[0,0,-.95*e,-1.35*n],shoulderL:[.2,0,1.6],elbowL:[-.8,0,0],shoulderR:[0,0,-1.75],elbowR:[-.05,0,0]}),l=Mn({legIK:1,hipsPos:[.06,.94,-.32*e],hips:[.18*(s?.6:1),-.35*n,0],spine:[.15*(s?.5:1),-.1*n,0],chest:[.1,0,-.05],neck:[0,.15*n,0],head:[.05,.25*n,0],footL:[.12,0,.02,-.35*n],footR:[0,.12,-.75*e,-1.1*n],shoulderL:[.7,0,.45],elbowL:[-1.6,0,0],shoulderR:[0,0,s?-3.05:-2.95],elbowR:[0,0,0],wristR:[s?-.7:-.3,0,0]}),c=Mn({legIK:1,hipsPos:[.08,s?.9:.84,.25*e],hips:[.45*(s?.5:1),.2,0],spine:[.35*(s?.5:1),.15,0],chest:[.2*(s?.6:1),.1,0],neck:[-.25,0,0],head:[-.25,-.1,0],footL:[.12,.02,.02,-.35*n],footR:[.1,.28*(s?.6:1),.55*e,-.2],shoulderL:[1,0,.35],elbowL:[-1.2,0,0],shoulderR:[-.6,0,-4.9],elbowR:[-.3,0,0]}),h=Mn({legIK:1,hipsPos:[.12,.9,1*e],hips:[.3*(s?.5:1),.25,0],spine:[.2,.05,0],chest:[.1,0,0],neck:[-.1,0,0],head:[-.1,-.2,0],footL:[.2,.18,.75*e,-.1],footR:[.1,0,1.15*e,.1],shoulderL:[.5,0,.25],elbowL:[-1.3,0,0],shoulderR:[-.4,0,-6],elbowR:[-.9,0,0]}),u=Mn({legIK:1,hipsPos:[.18,.95,1.9*e],hips:[.12,.3,0],spine:[.1,0,0],chest:[.05,0,0],neck:[-.05,0,0],head:[-.05,-.15,0],footL:[.3,0,2*e,.2],footR:[.1,.05,1.7*e,.3],shoulderL:[.2,0,.15],elbowL:[-.8,0,0],shoulderR:[-.2,0,-6.2],elbowR:[-.6,0,0]});return{clip:new fm([{t:-.55*t,pose:r},{t:-.3*t,pose:o},{t:-.1*t,pose:a},{t:0,pose:l},{t:.22*t,pose:c},{t:.5*t,pose:h},{t:.9*t,pose:u}]),gatherT:-.55*t,gatherZ:-2.2*e,blend:.16*t,run:s?t1:e1,runEndSpeed:s?3.6:6.6,releasePose:l,endT:.9*t}}const Df=pm(!1),s1=pm(!0),ea=Mn({legIK:1,hipsPos:[0,.5,-.1],hips:[.55,0,0],spine:[.22,0,0],chest:[.1,0,0],neck:[-.35,0,0],head:[-.3,0,0],footL:[.25,0,0,.4],footR:[-.25,0,0,-.4],shoulderL:[-1,0,.12],elbowL:[-.55,0,0],shoulderR:[-1,0,-.12],elbowR:[-.55,0,0]}),Nf=Jt(ea,{hipsPos:[0,.76,-.06],hips:[.5,0,0],spine:[.25,0,0],chest:[.05,0,0],neck:[-.35,0,0],head:[-.3,0,0],footL:[.3,0,0,.35],footR:[-.3,0,0,-.35],shoulderL:[-.75,0,.2],elbowL:[-1.05,0,0],wristL:[-.25,-1.1,0],shoulderR:[-.75,0,-.2],elbowR:[-1.05,0,0],wristR:[-.25,1.1,0]}),Uf=Jt(ea,{hipsPos:[0,.86,-.06],hips:[.5,0,0],spine:[.25,0,0],neck:[-.42,0,0],head:[-.3,0,0],footL:[.22,0,0,.25],footR:[-.22,0,0,-.25],shoulderL:[-.5,0,.18],elbowL:[-.3,0,0],shoulderR:[-.5,0,-.18],elbowR:[-.3,0,0]}),r1=Jt(ea,{hipsPos:[0,.98,0],hips:[-.05,0,0],spine:[-.1,0,0],chest:[-.05,0,0],neck:[.08,0,0],head:[.1,0,0],footL:[.18,0,.02,.2],footR:[-.18,0,0,-.2],shoulderL:[-2.75,0,.4],elbowL:[-.3,0,0],shoulderR:[-2.75,0,-.4],elbowR:[-.3,0,0]}),ql=Mn({legIK:1,hipsPos:[0,.95,0],hips:[.04,0,0],footL:[.13,0,.02,.2],footR:[-.13,0,0,-.2],shoulderL:[.05,0,.12],elbowL:[-.25,0,0],shoulderR:[.05,0,-.12],elbowR:[-.25,0,0]}),mm=Jt(ql,{hipsPos:[0,.94,0],footL:[.1,0,.3,.05],footR:[-.1,.03,-.3,-.05],shoulderL:[.35,0,.1],shoulderR:[-.35,0,-.1]}),o1=dm(mm,new Float32Array(fi)),a1=Mn({legIK:1,hipsPos:[0,.72,-.08],hips:[.55,0,0],spine:[.25,0,0],neck:[-.45,0,0],head:[-.35,0,0],footL:[.27,0,0,.3],footR:[-.27,0,0,-.3],shoulderL:[-.95,0,.12],elbowL:[-.5,0,0],shoulderR:[-.95,0,-.12],elbowR:[-.5,0,0]}),l1=Jt(ql,{hipsPos:[0,.97,0],spine:[-.1,0,0],head:[.08,0,0],shoulderL:[-2.7,0,.35],elbowL:[-.3,0,0],shoulderR:[-2.7,0,-.35],elbowR:[-.3,0,0]}),kf=Jt(ql,{shoulderL:[-.35,0,.2],elbowL:[-1.3,0,0],shoulderR:[-.35,0,-.2],elbowR:[-1.3,0,0]}),Of=Mn({legIK:1,hipsPos:[0,.95,0],hips:[.05,0,0],spine:[.04,0,0],footL:[.12,0,.03,.15],footR:[-.12,0,0,-.15],shoulderL:[.05,0,.14],elbowL:[-.35,0,0],shoulderR:[-.35,0,-.12],elbowR:[-.35,0,0],wristR:[.1,0,0]});function c1(s){for(let e=0;e<51;e++){let t=s[e];for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;s[e]=t}return s}function Wn(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Tt;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Ff(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const p=Ff(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Ff(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Ht(o,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Bf(s,e){if(e===Z0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Yh||e===Lp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Yh)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class h1 extends jr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new m1(t)}),this.register(function(t){return new g1(t)}),this.register(function(t){return new T1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new y1(t)}),this.register(function(t){return new x1(t)}),this.register(function(t){return new _1(t)}),this.register(function(t){return new b1(t)}),this.register(function(t){return new p1(t)}),this.register(function(t){return new M1(t)}),this.register(function(t){return new v1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new S1(t)}),this.register(function(t){return new d1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new C1(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Fo.extractUrlBase(e);o=Fo.resolveURL(c,this.path)}else o=Fo.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new um(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===gm){try{o[rt.KHR_BINARY_GLTF]=new L1(e)}catch(u){i&&i(u);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new G1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:o[u]=new f1;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[u]=new P1(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[u]=new I1;break;case rt.KHR_MESH_QUANTIZATION:o[u]=new D1;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function u1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class d1{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],yn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new nu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new kM(h),c.distance=u;break;case"spot":c=new NM(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class f1{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){const i=[];e.color=new Ue(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Nt))}return Promise.all(i)}}class p1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class m1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}}class g1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class v1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class y1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Nt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class x1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class _1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],yn),Promise.all(r)}}class b1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class M1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],yn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Nt)),Promise.all(r)}}class S1{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class w1{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class T1{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class E1{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class A1{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class R1{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class C1{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Fn.TRIANGLES&&c.mode!==Fn.TRIANGLE_STRIP&&c.mode!==Fn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const v=new Xe,m=new C,g=new rn,_=new C(1,1,1),x=new _l(p.geometry,p.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,y),l.SCALE&&_.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,v.compose(m,g,_));for(const y in l)if(y==="_COLOR_0"){const E=l[y];x.instanceColor=new vr(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Mt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const gm="glTF",po=12,zf={JSON:1313821514,BIN:5130562};class L1{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,po),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-po,r=new DataView(e,po);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===zf.JSON){const c=new Uint8Array(e,po+o,a);this.content=n.decode(c)}else if(l===zf.BIN){const c=po+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class P1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=iu[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=iu[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=yr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const v=f.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}u(f)},a,c,yn,d)})})}}class I1{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class D1{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class vm extends pa{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,v=p-c,m=-2*f+3*d,g=f-d,_=1-m,x=g-d+u;for(let y=0;y!==a;y++){const E=o[v+y+a],S=o[v+y+l]*h,T=o[p+y+a],L=o[p+y]*h;r[y]=_*E+x*S+m*T+g*L}return r}}const N1=new rn;class U1 extends vm{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return N1.fromArray(r).normalize().toArray(r),r}}const Fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vf={9728:vn,9729:Ln,9984:_p,9985:al,9986:So,9987:Di},Hf={33071:Qi,33648:vl,10497:In},Hc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},iu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},k1={CUBICSPLINE:void 0,LINEAR:Xo,STEP:$o},Gc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function O1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),s.DefaultMaterial}function ps(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function F1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function B1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function z1(s){let e;const t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wc(t.attributes):e=s.indices+":"+Wc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Wc(s.targets[n]);return e}function Wc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function su(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function V1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const H1=new Xe;class G1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new u1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new PM(this.options.manager):this.textureLoader=new FM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new um(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ps(r,a,i),Pi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Fo.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Hc[i.type],a=yr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ht(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Hc[i.type],c=yr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(f&&f!==u){const g=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let x=t.cache.get(_);x||(v=new c(a,g*f,i.count*f/h),x=new Kp(v,f/h),t.cache.add(_,x)),m=new Ko(x,l,d%f/h,p)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),m=new Ht(v,l,p);if(i.sparse!==void 0){const g=Hc.SCALAR,_=yr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new _(o[1],x,i.sparse.count*g),S=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new Ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,L=E.length;T<L;T++){const b=E[T];if(m.setX(b,S[T*l]),l>=2&&m.setY(b,S[T*l+1]),l>=3&&m.setZ(b,S[T*l+2]),l>=4&&m.setW(b,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Vf[d.magFilter]||Ln,h.minFilter=Vf[d.minFilter]||Di,h.wrapS=Hf[d.wrapS]||In,h.wrapT=Hf[d.wrapT]||In,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==vn&&h.minFilter!==Ln,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(v){const m=new Xt(v);m.needsUpdate=!0,d(m)}),t.load(Fo.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Pi(u,o),u.userData.mimeType=o.mimeType||V1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Qp,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Jp,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ct}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){const u=i[rt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],yn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Nt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wn);const h=r.alphaMode||Gc.OPAQUE;if(h===Gc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Gc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Bt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){const u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],yn)}return r.emissiveTexture!==void 0&&o!==Bt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Nt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ps(i,u,r),u})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Gf(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=z1(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Gf(new Tt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?O1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const v=h[f],m=o[f];let g;const _=c[f];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new jp(v,_):new We(v,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Fn.TRIANGLE_STRIP?g.geometry=Bf(g.geometry,Lp):m.mode===Fn.TRIANGLE_FAN&&(g.geometry=Bf(g.geometry,Yh));else if(m.mode===Fn.LINES)g=new Bb(v,_);else if(m.mode===Fn.LINE_STRIP)g=new Wl(v,_);else if(m.mode===Fn.LINE_LOOP)g=new zb(v,_);else if(m.mode===Fn.POINTS)g=new Vb(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&B1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Pi(g,r),m.extensions&&ps(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ps(i,u[0],r),u[0];const d=new gn;r.extensions&&ps(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(ti.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Du(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Xe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Gl(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],v=f.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let _=0,x=d.length;_<x;_++){const y=d[_],E=f[_],S=p[_],T=v[_],L=m[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const b=n._createAnimationTracks(y,E,S,T,L);if(b)for(let M=0;M<b.length;M++)g.push(b[M])}return new wM(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,H1)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Uu:c.length>1?h=new gn:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Pi(h,r),r.extensions&&ps(n,h,r),r.matrix!==void 0){const u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new gn;n.name&&(r.name=i.createUniqueName(n.name)),Pi(r,n),n.extensions&&ps(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Kn||d instanceof Xt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];qi[r.path]===qi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(qi[r.path]){case qi.weights:c=Dr;break;case qi.rotation:c=Nr;break;case qi.position:case qi.scale:c=Ur;break;default:switch(n.itemSize){case 1:c=Dr;break;case 2:case 3:default:c=Ur;break}break}const h=i.interpolation!==void 0?k1[i.interpolation]:Xo,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+qi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=su(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Nr?U1:vm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function W1(s,e,t){const n=e.attributes,i=new li;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const h=su(yr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new C,l=new C;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const v=su(yr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new vi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Gf(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=iu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ot.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Pi(s,e),W1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?F1(s,e.targets,t):s})}function $1(s){const e=new Map,t=new Map,n=s.clone();return ym(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ym(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)ym(s.children[n],e.children[n],t)}const X1="/models/cricketer.glb",q1={[D.hips]:"Hips",[D.spine]:"Spine",[D.chest]:"Spine2",[D.neck]:"Neck",[D.head]:"Head",[D.shoulderL]:"LeftArm",[D.elbowL]:"LeftForeArm",[D.wristL]:"LeftHand",[D.shoulderR]:"RightArm",[D.elbowR]:"RightForeArm",[D.wristR]:"RightHand",[D.hipL]:"LeftUpLeg",[D.kneeL]:"LeftLeg",[D.ankleL]:"LeftFoot",[D.hipR]:"RightUpLeg",[D.kneeR]:"RightLeg",[D.ankleR]:"RightFoot"},K1=[[D.neck,D.head,"Neck","Head"],[D.shoulderL,D.elbowL,"LeftArm","LeftForeArm"],[D.elbowL,D.wristL,"LeftForeArm","LeftHand"],[D.shoulderR,D.elbowR,"RightArm","RightForeArm"],[D.elbowR,D.wristR,"RightForeArm","RightHand"],[D.hipL,D.kneeL,"LeftUpLeg","LeftLeg"],[D.kneeL,D.ankleL,"LeftLeg","LeftFoot"],[D.hipR,D.kneeR,"RightUpLeg","RightLeg"],[D.kneeR,D.ankleR,"RightLeg","RightFoot"]],Y1=[D.hips,D.spine,D.chest,D.neck,D.head,D.shoulderL,D.elbowL,D.wristL,D.shoulderR,D.elbowR,D.wristR,D.hipL,D.kneeL,D.ankleL,D.hipR,D.kneeR,D.ankleR],j1=8,Z1=.87;let $c=null;const J1=.91;function Q1(){return $c||($c=new h1().loadAsync(X1).then(s=>eS(s.scene)).catch(s=>(console.warn("Player model failed to load; using procedural bodies.",s),null))),$c}function eS(s){let e=null;if(s.traverse(U=>{U.isSkinnedMesh&&(e=U)}),!e)throw new Error("no skinned mesh");const t=e;t.skeleton.pose();let n=t.geometry;n.index&&(n=n.toNonIndexed());const i=n.attributes.uv,r=n.attributes.position.count/3,o=U=>U>.82?0:U>.65?1:U>.47?2:U>.28?3:4;s.updateMatrixWorld(!0);const a=new li().setFromObject(s,!0),l=a.min.y+(a.max.y-a.min.y)*.058,c=a.min.y+(a.max.y-a.min.y)*.012,h=Math.abs(t.skeleton.getBoneByName("LeftHand").getWorldPosition(new C).z)-.004*(a.max.y-a.min.y),u=n.attributes.position,d=new C,f=new C,p=Array.from({length:j1},()=>[]);for(let U=0;U<r;U++){d.set(0,0,0);for(let O=0;O<3;O++)d.add(f.fromBufferAttribute(u,U*3+O).applyMatrix4(t.matrixWorld));d.multiplyScalar(1/3);let k=o(i.getY(U*3));d.y<c?k=6:d.y<l&&k!==1?k=5:Math.abs(d.z)>h&&d.y>a.min.y+(a.max.y-a.min.y)*.5&&(k=7),p[k].push(U)}const v=p.flat(),m=n,g=new Tt;for(const U of Object.keys(m.attributes)){if(U==="uv"||U==="normal")continue;const k=m.attributes[U],O=k.itemSize,X=k.array.constructor,H=new X(v.length*3*O);v.forEach((Z,G)=>{for(let re=0;re<3;re++)for(let q=0;q<O;q++)H[(G*3+re)*O+q]=k.array[(Z*3+re)*O+q]}),g.setAttribute(U,new Ht(H,O,k.normalized))}let _=0;p.forEach((U,k)=>{g.addGroup(_*3,U.length*3,k),_+=U.length}),xm(g),t.geometry=g,t.frustumCulled=!1,t.castShadow=!0,s.updateMatrixWorld(!0);const y=t.skeleton.getBoneByName("LeftUpLeg").getWorldPosition(new C).y,E=new li().setFromObject(s,!0),S=J1/Math.max(.01,y-E.min.y),T=U=>t.skeleton.getBoneByName(U).getWorldPosition(new C),L=(U,k)=>T(U).distanceTo(T(k))*S,b=T("LeftArm"),M=T("LeftUpLeg"),R={thigh:L("LeftUpLeg","LeftLeg"),shin:L("LeftLeg","LeftFoot"),upperArm:L("LeftArm","LeftForeArm"),forearm:L("LeftForeArm","LeftHand"),hipX:Math.abs(M.z)*S,shoulderX:Math.abs(b.z)*S,shoulderY:(b.y-E.min.y)*S-1.24,ankleY:(T("LeftFoot").y-E.min.y)*S};return{scene:s,scale:S,dims:R}}function xm(s){const e=s.attributes.position,t=e.count,n=new Float32Array(t*3),i=new Map,r=h=>`${e.getX(h).toFixed(4)},${e.getY(h).toFixed(4)},${e.getZ(h).toFixed(4)}`,o=new C,a=new C,l=new C,c=new C;for(let h=0;h<t;h+=3){o.fromBufferAttribute(e,h),a.fromBufferAttribute(e,h+1),l.fromBufferAttribute(e,h+2),c.subVectors(l,a).cross(o.clone().sub(a));for(let u=0;u<3;u++){const d=r(h+u);let f=i.get(d);f||(f=new C,i.set(d,f)),f.add(c)}}for(let h=0;h<t;h++){const u=i.get(r(h)),d=u.length()||1;n[h*3]=u.x/d,n[h*3+1]=u.y/d,n[h*3+2]=u.z/d}s.setAttribute("normal",new Ht(n,3))}const Qa=new rn,el=new rn,sr=new C,mo=new Xe;class tS{constructor(e,t,n,i){N(this,"root",new gn);N(this,"mesh");N(this,"bones",[]);N(this,"offsets",[]);N(this,"hipsLocal",new C);N(this,"headBone");const r=$1(e.scene);let o=null;r.traverse(l=>{l.isSkinnedMesh&&(o=l)}),this.mesh=o,this.mesh.material=i,this.mesh.frustumCulled=!1,this.root.rotation.y=-Math.PI/2,this.root.scale.setScalar(e.scale),this.root.add(r),n.add(this.root);const a=this.mesh.skeleton;for(let l=0;l<Us;l++){const c=q1[l];this.bones.push(c?a.getBoneByName(c)??null:null),this.offsets.push(new rn)}this.headBone=this.bones[D.head],this.headBone.scale.setScalar(Z1),this.calibrate(t,n)}calibrate(e,t){const n=e.map(m=>m.quaternion.clone()),i=e[D.hips].position.clone(),r=t.position.clone(),o=t.quaternion.clone();t.position.set(0,0,0),t.quaternion.identity();for(const m of e)m.quaternion.identity();e[D.hips].position.set(0,.96,0),e[D.shoulderL].rotation.set(0,0,Math.PI/2),e[D.shoulderR].rotation.set(0,0,-Math.PI/2),this.mesh.skeleton.pose(),t.updateMatrixWorld(!0);const a=this.mesh.skeleton,l=new C,c=new C,h=new C,u=new C,d=new rn,f=new rn,p=new rn;for(const[m,g,_,x]of K1){const y=a.getBoneByName(_),E=a.getBoneByName(x);!y||!E||(y.getWorldPosition(l),E.getWorldPosition(c),u.subVectors(c,l).normalize(),e[m].getWorldPosition(l),e[g].getWorldPosition(c),h.subVectors(c,l).normalize(),d.setFromUnitVectors(h,u),e[m].getWorldQuaternion(f),e[m].parent.getWorldQuaternion(p),e[m].quaternion.copy(p.invert().multiply(d.multiply(f))),e[m].updateMatrixWorld(!0))}for(let m=0;m<Us;m++){const g=this.bones[m];g&&(e[m].getWorldQuaternion(el),g.getWorldQuaternion(Qa),this.offsets[m].copy(el.invert()).multiply(Qa))}this.bones[D.hips].getWorldPosition(sr),this.hipsLocal.copy(e[D.hips].worldToLocal(sr.clone())),e.forEach((m,g)=>m.quaternion.copy(n[g])),e[D.hips].position.copy(i),t.position.copy(r),t.quaternion.copy(o),t.updateMatrixWorld(!0)}retarget(e){const t=this.bones[D.hips];sr.copy(this.hipsLocal).applyMatrix4(e[D.hips].matrixWorld),t.parent.updateWorldMatrix(!0,!1),mo.copy(t.parent.matrixWorld).invert(),t.position.copy(sr.applyMatrix4(mo));for(const n of Y1){const i=this.bones[n];i&&(n!==D.hips&&n!==D.spine&&(sr.setFromMatrixPosition(e[n].matrixWorld),mo.copy(i.parent.matrixWorld).invert(),i.position.copy(sr.applyMatrix4(mo))),Qa.setFromRotationMatrix(mo.extractRotation(e[n].matrixWorld)).multiply(this.offsets[n]),i.parent.getWorldQuaternion(el),i.quaternion.copy(el.invert().multiply(Qa)),i.updateMatrixWorld(!0))}}}const go=new C;function Un(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;go.copy(e),go[n]=0,go.normalize();const c=.5*o/(o+a),h=1-go.angleTo(s)/l;return Math.sign(go[t])===1?h*c:a/(o+a)+c+c*(1-h)}class ru extends Hn{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new C,l=new C,c=new C(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new C,v=.5/i;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:p.set(1,0,0),d[g+0]=Un(p,l,"z","y",r,n),d[g+1]=1-Un(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),d[g+0]=1-Un(p,l,"z","y",r,n),d[g+1]=1-Un(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),d[g+0]=1-Un(p,l,"x","z",r,e),d[g+1]=Un(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),d[g+0]=1-Un(p,l,"x","z",r,e),d[g+1]=1-Un(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),d[g+0]=1-Un(p,l,"x","y",r,e),d[g+1]=1-Un(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),d[g+0]=Un(p,l,"x","y",r,e),d[g+1]=1-Un(p,l,"y","x",r,t);break}}}const nS=new C(.13,.136,.152),Ao=new C(0,.114,0),Wf=-.38,vo=.58*Math.PI;function yo(s,e,t=new C){t.set(Math.sin(s)*Math.sin(e),Math.cos(s),Math.sin(s)*Math.cos(e)),t.multiply(nS);const n=Math.cos(Wf),i=Math.sin(Wf),r=t.y*n-t.z*i,o=t.y*i+t.z*n;return t.set(t.x,r,o).add(Ao),t}function ks(s){for(const t of Object.keys(s.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&s.deleteAttribute(t);s.attributes.normal||s.computeVertexNormals();const e=s.attributes.position.count;if(s.attributes.uv||s.setAttribute("uv",new et(new Float32Array(e*2),2)),!s.index){const t=[];for(let n=0;n<e;n++)t.push(n);s.setIndex(t)}return s}function xr(s){return Wn(s.map(ks))}function xo(s,e,t=!1,n=6){const i=new Ir(s,t,"centripetal");return new qr(i,Math.max(8,s.length*3),e,n,t)}function iS(){const s=new jt(1,36,18,0,Math.PI*2,0,vo),e=s.attributes.position,t=new C;for(let m=0;m<e.count;m++){t.fromBufferAttribute(e,m);const g=Math.acos(ti.clamp(t.y,-1,1)),_=Math.atan2(t.x,t.z);yo(g,_,t),e.setXYZ(m,t.x,t.y,t.z)}s.computeVertexNormals();const n=26,i=[],r=[],o=new C;for(let m=0;m<=n;m++){const g=-1.05+2.1*m/n;yo(vo-.03,g,o);const _=new C(o.x-Ao.x,0,o.z-Ao.z).normalize(),x=.062*Math.pow(Math.cos(g/1.05*(Math.PI/2)),.6),y=o.clone().addScaledVector(_,x);if(y.y-=x*.28,i.push(o.x,o.y,o.z,y.x,y.y,y.z),m<n){const E=m*2;r.push(E,E+2,E+1,E+1,E+2,E+3)}}const a=new Tt;a.setAttribute("position",new et(i,3)),a.setIndex(r),a.computeVertexNormals();const l=xr([s,a]),c=[];for(let m=0;m<40;m++)c.push(yo(vo,m/40*Math.PI*2-Math.PI));const h=[];for(let m=0;m<=14;m++){const g=-1+2*m/14,_=yo(vo-.03,g),x=new C(_.x-Ao.x,0,_.z-Ao.z).normalize(),y=.062*Math.pow(Math.cos(g/1.05*(Math.PI/2)),.6);h.push(_.clone().addScaledVector(x,y).add(new C(0,-y*.28,0)))}const u=xr([xo(c,.0055,!0,6),xo(h,.0035,!1,5)]),d=[[.112,.176,.9],[.074,.18,.86],[.036,.175,.8],[-.006,.158,.74]],f=(m,g,_,x)=>{const y=[];for(let E=0;E<=10;E++){const S=_+(x-_)*E/10;y.push(new C(Math.sin(S)*g,m,Math.cos(S)*g-.012))}return y},p=[];for(const[m,g,_]of d)p.push(xo(f(m,g,-_,_),.0042));for(const m of[0,.42,-.42,1,-1]){const g=d.map(([_,x,y])=>{const E=m*y;return new C(Math.sin(E)*x,_,Math.cos(E)*x-.012)});p.push(xo(g,Math.abs(m)===1?.0048:.0038))}for(const m of[-1,1]){const g=.9*m,_=new C(Math.sin(g)*.176,.112,Math.cos(g)*.176-.012),x=yo(vo-.08,(Math.PI/2-.55)*m);p.push(xo([_,_.clone().lerp(x,.5),x],.0055));const y=new nn(.013,.013,.008,12);y.rotateZ(Math.PI/2),y.translate(x.x+m*.002,x.y,x.z),p.push(y)}const v=xr(p);return{shell:l,trim:u,grille:v}}function _m(s,e,t){const n=new nn(e*.94,e,t,18,1,!1);n.scale(.9,1,1.05),n.translate(0,-s+t*.42,0);const i=new fa(e*.97,.0065,6,22);return i.rotateX(Math.PI/2),i.scale(.9,1,1.05),i.translate(0,-s+t*.88,0),{cuff:n,band:i}}function sS(s){const e=[],t=new ru(.078,.125,.128,3,.026);t.translate(0,-.05,.006),e.push(t);for(let a=0;a<4;a++){const l=new en(.0168,.07,4,10);l.rotateX(-.08),l.translate(.003,-.146,-.047+a*.031),e.push(l)}const n=new en(.019,.055,4,10);n.rotateX(.55),n.translate(.004,-.07,.076),e.push(n);const i=xr(e),{cuff:r,band:o}=_m(s,.05,.09);return{hand:i,cuff:ks(r),band:ks(o)}}function rS(s){const e=[],t=new ru(.082,.13,.15,3,.03);t.translate(0,-.055,.008),e.push(t);const n=new ru(.066,.11,.165,3,.03);n.translate(.006,-.165,-.004),e.push(n);const i=new en(.024,.07,4,10);i.rotateX(.5),i.translate(.006,-.08,.092),e.push(i);const r=new jt(.05,12,8);r.scale(.4,1.1,.75),r.translate(.012,-.135,.07),e.push(r);const o=xr(e),{cuff:a,band:l}=_m(s,.056,.1);return{hand:o,cuff:ks(a),band:ks(l)}}const $f=-.08,oS=.24,Xf=-.07,Xc=.02;function qc(s){const e=.043+.016*Math.exp(-(((s-.68)/.26)**2)),t=s<.5?1-(1-2*s)**8:1-(2*s-1)**3.2;return e*Math.sqrt(Math.max(0,t))}function Kc(s){const e=(n,i,r)=>{const o=ti.clamp((r-n)/(i-n),0,1);return o*o*(3-2*o)};let t=.104-.05*e(.36,.8,s)-.022*e(.8,1,s);return s>.9&&(t*=Math.sqrt(Math.max(0,1-((s-.9)/.1)**2))*.6+.4),s<.08&&(t*=.9+.1*(s/.08)),t}function aS(){const s=p=>$f+(oS-$f)*p,e=Xf+Xc-.002,t=28,n=16,i=[],r=[];for(let p=0;p<=t;p++){const v=p/t,m=Math.max(.0015,qc(v)*.97),g=Kc(v),_=s(v);for(let x=0;x<=n;x++){const y=x/n*Math.PI,E=Math.sin(y),S=-Math.sign(Math.cos(y))*Math.pow(Math.abs(Math.cos(y)),.75)*m,T=e+Math.pow(E,.6)*g;i.push(S,T,_)}}const o=n+1;for(let p=0;p<t;p++)for(let v=0;v<n;v++){const m=p*o+v,g=(p+1)*o+v;r.push(m,g,m+1,g,g+1,m+1)}const a=new Tt;a.setAttribute("position",new et(i,3)),a.setIndex(r),a.computeVertexNormals();const l=new rm,c=30;for(let p=0;p<=c;p++){const v=p/c,m=qc(v)*1.05+.002;p===0?l.moveTo(m,s(v)):l.lineTo(m,s(v))}for(let p=c;p>=0;p--){const v=p/c;l.lineTo(-(qc(v)*1.05+.002),s(v))}const h=new Fu(l,{depth:Xc-.006,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:4});h.rotateX(Math.PI/2),h.translate(0,Xf+Xc-.003,0),h.computeVertexNormals();const u=[];for(const p of[.44,.51,.58,.65]){const v=Kc(p),m=new en(.0028,.03,2,6);m.rotateZ(Math.PI/2),m.translate(0,e+v+.0012,s(p)),u.push(m)}const d=new Hn(.022,.03,.006);d.translate(0,e+Kc(0)-.012,s(0)-.001),u.push(d);const f=xr(u);return{upper:ks(a),sole:ks(h),laces:f}}const mt={thigh:.42,shin:.41,upperArm:.29,forearm:.25,hipX:.092,hipY:-.05,shoulderX:.175,shoulderY:.235,ankleY:.08};function qf(s){return s*s*(3-2*s)}function _o(s,e,t,n,i=.35,r=12,o=9){const a=[];for(let l=0;l<=3;l++){const c=l/3*(Math.PI/2);a.push(new he(Math.max(1e-4,e*Math.sin(c)),e*.75*Math.cos(c)))}for(let l=1;l<o;l++){const c=l/o,h=c<i?e+(t-e)*qf(c/i):t+(n-t)*qf((c-i)/(1-i));a.push(new he(h,-s*c))}for(let l=0;l<=3;l++){const c=Math.PI/2+l/3*(Math.PI/2);a.push(new he(Math.max(1e-4,n*Math.sin(c)),-s+n*.75*Math.cos(c)))}return a.reverse(),new da(a,r)}function Yc(s,e=16){return new da(s.map(([t,n])=>new he(Math.max(1e-4,t),n)),e)}function jc(s,e,t,n,i){const r=[];for(let o=0;o<=8;o++){const a=t+(n-t)*o/8;r.push(new C(Math.sin(a)*s,e,Math.cos(a)*s))}return new qr(new Ir(r),12,i,4,!1)}function Zc(s,e,t,n,i){const r=[new C(Math.sin(e)*s,t,Math.cos(e)*s),new C(Math.sin(e)*(s+.004),(t+n)/2,Math.cos(e)*(s+.004)),new C(Math.sin(e)*s,n,Math.cos(e)*s)];return new qr(new Ir(r),4,i,4,!1)}const Kf={};function lS(s){const e=s==="high",t=e?14:8,n=e?9:5,i=Yc([[0,-.135],[.085,-.125],[.13,-.085],[.148,-.02],[.145,.05],[.132,.1],[0,.11]],t+2);i.scale(1.1,1,.78);const r=Yc([[0,-.02],[.133,-.01],[.136,.08],[.146,.17],[.152,.24],[0,.25]],t+2);r.scale(1.08,1,.74);const o=Yc([[0,-.05],[.15,-.04],[.163,.06],[.172,.16],[.168,.22],[.14,.27],[.085,.3],[0,.31]],t+2);o.scale(1.13,1,.72);const a=new fa(.056,.013,6,t+2);a.rotateX(Math.PI/2),a.scale(1.05,1,.92);const l=new nn(.046,.054,.12,t,1,!0);l.translate(0,.04,0);const c=new jt(.1,e?24:12,e?18:9);c.scale(.9,1.1,1),c.translate(0,.09,0);const h=new jt(.02,8,6);h.scale(.8,1.35,1),h.translate(0,.075,.094);const u=new jt(.024,8,6);u.scale(.45,1.15,.8);const d=new jt(.106,e?20:10,e?12:7,0,Math.PI*2,0,Math.PI*.5);d.rotateX(-.5),d.scale(.95,1.12,1.05),d.translate(0,.093,-.01);const f=new jt(.06,t,Math.max(6,t-4));f.scale(1,1,.9),f.translate(0,-.015,0);const p=_o(mt.upperArm,.05,.048,.037,.3,t,n),v=_o(.15,.062,.058,.054,.5,t,3),m=_o(mt.forearm,.038,.041,.027,.3,t,n),g=new jt(.03,10,8);g.scale(1.15,1.9,.72),g.translate(0,-.055,.005);const _=new en(.011,.035,2,6);_.rotateZ(.5),_.translate(.022,-.04,.018);const x=new en(.011,.035,2,6);x.rotateZ(-.5),x.translate(-.022,-.04,.018);const y=[],E=new nn(.044,.04,.07,12);E.translate(0,-.005,0),y.push(E);const S=new en(.036,.05,4,10);S.scale(.85,1,1.25),S.translate(0,-.075,0),y.push(S);for(let De=0;De<4;De++){const je=new en(.0125,.06,3,8);je.rotateX(-.25),je.translate(0,-.15,-.036+De*.024),y.push(je)}const T=new en(.013,.045,3,8);T.rotateX(.6),T.translate(.012,-.095,.05),y.push(T);const L=Wn(y),b=[],M=new nn(.05,.046,.07,12);b.push(M);const R=new en(.05,.08,4,12);R.scale(.7,1,1.45),R.translate(0,-.11,0),b.push(R);for(let De=0;De<4;De++){const je=new en(.016,.05,3,8);je.translate(0,-.18,-.048+De*.032),b.push(je)}const U=new jt(.045,10,8);U.scale(.45,1,.9),U.translate(0,-.08,.07),b.push(U);const k=new en(.02,.05,3,8);k.rotateX(.7),k.translate(0,-.08,.09),b.push(k);const O=Wn(b),X=_o(mt.thigh,.088,.078,.056,.3,t,n),H=_o(mt.shin,.056,.058,.04,.28,t,n),Z=new en(.043,.15,4,t);Z.rotateX(Math.PI/2),Z.scale(1.05,.72,1),Z.translate(0,-.04,.045);const G=new en(.083,.4,4,t+2);G.scale(1.08,1,.82),G.translate(0,-.2,.03);const re=new jt(.088,t,8);re.scale(1.08,.78,.88),re.translate(0,.03,.035);const q=new jt(.121,e?22:12,e?12:7,0,Math.PI*2,0,Math.PI*.56);q.rotateX(-.22),q.scale(.95,1.04,1.06),q.translate(0,.098,-.012);const se=new nn(.135,.135,.008,18,1,!1,-.95,1.9);se.scale(.92,1,1.12),se.rotateX(.2),se.translate(0,.138,.012);const be=.122,$e=Wn([jc(be,.098,-.95,.95,.0042),jc(be+.004,.06,-.85,.85,.0042),jc(be-.002,.022,-.7,.7,.0042),Zc(be,0,.018,.1,.0038),Zc(be,.45,.02,.1,.0038),Zc(be,-.45,.02,.1,.0038)]);$e.translate(0,0,.004);const Y=new jt(.108,e?18:10,8,0,Math.PI*2,0,Math.PI*.5);Y.scale(.95,.8,1.04),Y.translate(0,.128,-.006);const ee=new nn(.12,.12,.006,16,1,!1,-.85,1.7);ee.scale(.85,1,1.25),ee.rotateX(-.08),ee.translate(0,.136,.02);const xe=new Hn(.108,.56,.036,1,4,1);xe.translate(0,-.25-.28,0);const ae=new nn(.03,.022,.5,8,1,!1,Math.PI/2,Math.PI);ae.scale(1.4,1,.9),ae.translate(0,-.25-.3,-.016);const Pe=Wn([xe,ae]),Ie=new nn(.017,.016,.31,10);return Ie.translate(0,-.09,0),{pelvis:i,abdomen:r,chest:o,collar:a,neck:l,skull:c,nose:h,ear:u,hair:d,deltoid:f,upperArm:p,sleeve:v,forearm:m,hand:g,thumb:_,thumbR:x,batGlove:L,keeperGlove:O,thigh:X,shin:H,shoe:Z,pad:G,kneeRoll:re,helmetShell:q,helmetPeak:se,grille:$e,capCrown:Y,capBrim:ee,batBlade:Pe,batHandle:Ie}}function cS(s){let e=Kf[s];return e||(e=lS(s),Kf[s]=e),e}const zo=["#f7dcc6","#f3d0b4","#eec6a6","#e9bc99","#e3b28d"],Yf=["#1b1512","#2b1d14","#4a3020","#0f0d0c","#6b4a2b"];function rr(s,e){const t=new Ue(s);return t.multiplyScalar(e),`#${t.getHexString()}`}function hS(s,e,t){const r=document.createElement("canvas");r.width=256,r.height=128;const o=r.getContext("2d");o.fillStyle=s,o.fillRect(0,0,256,128);const a=256*.25,l=o.createRadialGradient(a,66,6,a,66,60);l.addColorStop(0,rr(s,1.06)),l.addColorStop(.6,s),l.addColorStop(1,rr(s,.86)),o.fillStyle=l,o.fillRect(0,0,256,128),o.fillStyle="rgba(0,0,0,0.08)",o.fillRect(a+64,0,128,128),o.fillStyle="rgba(200, 80, 70, 0.09)",o.beginPath(),o.ellipse(a-17,76,8,6,0,0,Math.PI*2),o.ellipse(a+17,76,8,6,0,0,Math.PI*2),o.fill(),o.fillStyle=rr(s,.82),o.beginPath(),o.ellipse(a-11,61,8,4.6,0,0,Math.PI*2),o.ellipse(a+11,61,8,4.6,0,0,Math.PI*2),o.fill();for(const h of[a-11,a+11])o.fillStyle="#f4f1ea",o.beginPath(),o.ellipse(h,62,5.2,2.7,0,0,Math.PI*2),o.fill(),o.fillStyle="#3b2a1e",o.beginPath(),o.arc(h,62,2.3,0,Math.PI*2),o.fill(),o.fillStyle="#0b0908",o.beginPath(),o.arc(h,62,1.1,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(30,20,15,0.8)",o.lineWidth=1.2,o.beginPath(),o.ellipse(h,62,5.4,2.9,0,Math.PI*1.05,Math.PI*1.95),o.stroke();o.strokeStyle=e,o.lineCap="round",o.lineWidth=2.4,o.beginPath(),o.moveTo(a-17,55.5),o.quadraticCurveTo(a-11,52.5,a-5,54.5),o.moveTo(a+5,54.5),o.quadraticCurveTo(a+11,52.5,a+17,55.5),o.stroke(),o.strokeStyle=rr(s,.78),o.lineWidth=1.4,o.beginPath(),o.moveTo(a-2,64),o.quadraticCurveTo(a-4,72,a-3,75),o.stroke(),o.fillStyle=rr(s,.7),o.beginPath(),o.ellipse(a-3,76,1.6,1,0,0,Math.PI*2),o.ellipse(a+3,76,1.6,1,0,0,Math.PI*2),o.fill(),o.fillStyle=rr(s,.68),o.beginPath(),o.ellipse(a,84,6.5,1.6,0,0,Math.PI*2),o.fill(),o.fillStyle="rgba(150, 70, 60, 0.55)",o.beginPath(),o.ellipse(a,85.5,5,1.6,0,0,Math.PI),o.fill(),o.fillStyle="rgba(0,0,0,0.07)",o.beginPath(),o.ellipse(a,98,20,8,0,0,Math.PI*2),o.fill(),t&&(o.fillStyle=e,o.globalAlpha=.72,o.beginPath(),o.moveTo(a-22,74),o.quadraticCurveTo(a-20,102,a,104),o.quadraticCurveTo(a+20,102,a+22,74),o.quadraticCurveTo(a+12,90,a,90),o.quadraticCurveTo(a-12,90,a-22,74),o.fill(),o.fillRect(a-7,79,14,2.4),o.globalAlpha=1),o.fillStyle=e,o.fillRect(0,0,256,30),o.fillRect(0,0,Math.max(0,a-44),84),o.fillRect(a+44,0,256-a-44,84),o.beginPath(),o.moveTo(a-34,30),o.quadraticCurveTo(a,40,a+34,30),o.fill(),o.fillRect(a-40,28,6,30),o.fillRect(a+34,28,6,30);const c=new Xr(r);return c.colorSpace=Nt,c.anisotropy=2,c}function bm(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d");e.fillStyle="#f7f7f2",e.fillRect(0,0,128,128);for(let n=0;n<16;n++){const i=n*8,r=e.createLinearGradient(i,0,i+8,0);r.addColorStop(0,"rgba(0,0,0,0.12)"),r.addColorStop(.5,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(0,0,0,0.12)"),e.fillStyle=r,e.fillRect(i,0,8,128)}e.fillStyle="rgba(40,40,40,0.25)",e.fillRect(0,34,128,5),e.fillRect(0,84,128,5);const t=new Xr(s);return t.colorSpace=Nt,t}class uS{constructor(){N(this,"faces",[]);N(this,"skins",[]);N(this,"hairs",[]);N(this,"shoeWhite",new ct({color:15856108,roughness:.6}));N(this,"shoeDark",new ct({color:2369324,roughness:.6}));N(this,"pad");N(this,"gloveBat",new ct({color:15987694,roughness:.75}));N(this,"gloveKeeper",new ct({color:15328470,roughness:.8}));N(this,"grille",new ct({color:10134445,roughness:.35,metalness:.8}));N(this,"batWood",new ct({color:15125656,roughness:.55}));N(this,"batGrip",new ct({color:1844272,roughness:.9}));N(this,"eyes",new ct({color:2365972,roughness:.4}));N(this,"sole",new ct({color:13225169,roughness:.8}));N(this,"hidden",new Bt({visible:!1}));N(this,"mouth",new ct({color:4857370,roughness:.8}));for(let e=0;e<zo.length;e++){const t=zo[e],n=Yf[e%Yf.length];this.faces.push(new ct({map:hS(t,n,e%2===1),roughness:.62})),this.skins.push(new ct({color:t,roughness:.62})),this.hairs.push(new ct({color:n,roughness:.85}))}this.pad=new ct({map:bm(),roughness:.7})}}let Jc=null;function Qc(s,e,t,n){return Jc||(Jc=bm()),{shirt:new ct({color:s,roughness:.82}),trousers:new ct({color:e,roughness:.85}),trim:new ct({color:t,roughness:.7}),helmet:new ct({color:n,roughness:.42,metalness:.08,side:wn}),pad:new ct({map:Jc,color:16777215,roughness:.7}),glove:new ct({color:15987694,roughness:.75})}}const jf={y:.03,z:.109},Mm=new jt(.022,10,6);Mm.scale(1.2,1,.35);const eh=new C,th=new C,Zf=new C,ei=new C,Ki=new C,tl=new C,bo=new C,Tl=new C,ji=new C,ni=new C,El=new Xe,Ms=new rn,hr=new rn,or=new C,ms=new C,gs=new rn,dS=new C(0,1,0);let nh=null;function fS(){return nh||(nh={helmet:iS(),batGlove:sS(mt.forearm),keepGlove:rS(mt.forearm),shoe:aS()}),nh}const ih={headScale:1.16,headLift:-.005,headFwd:.026};class Ro{constructor(e,t,n={}){N(this,"root",new gn);N(this,"joints",[]);N(this,"bat",null);N(this,"batMode");N(this,"mirrored",!1);N(this,"headLock","level");N(this,"scratch",new Float32Array(fi));N(this,"lib");N(this,"body");N(this,"bodyMaterials");N(this,"skinSlots",[]);N(this,"faceSlots",[]);N(this,"hairSlots",[]);N(this,"rigidMeshes",[]);N(this,"parts",[]);N(this,"hasLegIK",!1);N(this,"model",null);N(this,"modelMaterials",null);N(this,"mouth",null);N(this,"opacity",1);N(this,"shadowsOn",!0);N(this,"handIsSkin",!0);N(this,"fadeClones",new Map);this.lib=e;const i=n.detail??"high",r=cS(i),o=n.shadows??!0;this.shadowsOn=o;const a=n.skinIndex??1,l=e.skins[a],c=e.faces[a],h=e.hairs[a];this.batMode=n.bat??null;for(let E=0;E<Us;E++)this.joints.push(new Uu);const u=this.joints,d=this.root,f=!!n.model,p=(E,S,T,L,b=!1)=>{const M=new Mt;return u[E].add(M),(!f||b)&&this.parts.push({proxy:M,joint:E,geo:S,mat:T,kind:L,gear:b}),M},v=(E,S=!1)=>(f&&(E.scale.setScalar(ih.headScale*(S?1.08:1)),E.position.set(0,ih.headLift+(S?-.012:0),ih.headFwd+(S?-.012:0))),E);u[D.hips].position.set(0,.96,0),u[D.hips].add(u[D.spine]),u[D.spine].position.set(0,.08,0),u[D.spine].add(u[D.chest]),u[D.chest].position.set(0,.2,0),u[D.chest].add(u[D.neck]),u[D.neck].position.set(0,.275,.005),u[D.neck].add(u[D.head]),u[D.head].position.set(0,.085,.01),u[D.chest].add(u[D.shoulderL]),u[D.shoulderL].position.set(mt.shoulderX,mt.shoulderY,-.012),u[D.shoulderL].add(u[D.elbowL]),u[D.elbowL].position.set(0,-mt.upperArm,0),u[D.elbowL].add(u[D.wristL]),u[D.wristL].position.set(0,-mt.forearm,0),u[D.chest].add(u[D.shoulderR]),u[D.shoulderR].position.set(-mt.shoulderX,mt.shoulderY,-.012),u[D.shoulderR].add(u[D.elbowR]),u[D.elbowR].position.set(0,-mt.upperArm,0),u[D.elbowR].add(u[D.wristR]),u[D.wristR].position.set(0,-mt.forearm,0),u[D.hips].add(u[D.hipL]),u[D.hipL].position.set(mt.hipX,mt.hipY,0),u[D.hipL].add(u[D.kneeL]),u[D.kneeL].position.set(0,-mt.thigh,0),u[D.kneeL].add(u[D.ankleL]),u[D.ankleL].position.set(0,-mt.shin,0),u[D.hips].add(u[D.hipR]),u[D.hipR].position.set(-mt.hipX,mt.hipY,0),u[D.hipR].add(u[D.kneeR]),u[D.kneeR].position.set(0,-mt.thigh,0),u[D.kneeR].add(u[D.ankleR]),u[D.ankleR].position.set(0,-mt.shin,0),p(D.hips,r.pelvis,t.trousers),p(D.spine,r.abdomen,t.shirt),p(D.chest,r.chest,t.shirt),p(D.chest,r.collar,t.trim).position.set(0,.285,.004),p(D.neck,r.neck,l,"skin"),p(D.head,r.skull,c,"face"),p(D.head,r.nose,l,"skin"),p(D.head,r.ear,l,"skin").position.set(.089,.085,-.004),p(D.head,r.ear,l,"skin").position.set(-.089,.085,-.004);const m=f?fS():null;n.helmet&&m?(p(D.head,m.helmet.shell,t.helmet,void 0,!0),p(D.head,m.helmet.trim,e.batGrip,void 0,!0),p(D.head,m.helmet.grille,e.grille,void 0,!0)):n.helmet?(v(p(D.head,r.helmetShell,t.helmet,void 0,!0)),v(p(D.head,r.helmetPeak,t.helmet,void 0,!0)),v(p(D.head,r.grille,e.grille,void 0,!0))):n.cap?(v(p(D.head,r.capCrown,t.helmet,void 0,!0),!0),v(p(D.head,r.capBrim,t.helmet,void 0,!0),!0)):p(D.head,r.hair,h,"hair");for(const E of["L","R"]){const S=E==="L";p(S?D.shoulderL:D.shoulderR,r.deltoid,t.shirt),p(S?D.shoulderL:D.shoulderR,r.upperArm,l,"skin"),p(S?D.shoulderL:D.shoulderR,r.sleeve,t.shirt),p(S?D.elbowL:D.elbowR,r.forearm,l,"skin");const T=S?D.wristL:D.wristR,L=S?D.elbowL:D.elbowR;if(m&&n.gloves){const b=n.gloves==="batting"?m.batGlove:m.keepGlove;p(T,b.hand,t.glove,void 0,!0),p(L,b.cuff,t.glove,void 0,!0),p(L,b.band,t.trim,void 0,!0)}else n.gloves==="batting"?p(T,r.batGlove,t.glove,void 0,!0).scale.setScalar(f?1.12:1):n.gloves==="keeping"?p(T,r.keeperGlove,t.glove,void 0,!0).scale.setScalar(f?1.08:1):(p(T,r.hand,l,"skin"),p(T,S?r.thumb:r.thumbR,l,"skin"));if(p(S?D.hipL:D.hipR,r.thigh,t.trousers),p(S?D.kneeL:D.kneeR,r.shin,t.trousers),n.pads&&(p(S?D.kneeL:D.kneeR,r.pad,t.pad,void 0,!0).scale.set(f?1.12:1,1,f?1.12:1),p(S?D.kneeL:D.kneeR,r.kneeRoll,t.pad,void 0,!0).scale.setScalar(f?1.1:1)),m){const b=S?D.ankleL:D.ankleR;p(b,m.shoe.upper,n.darkShoes?e.shoeDark:e.shoeWhite,void 0,!0),p(b,m.shoe.sole,e.sole,void 0,!0),p(b,m.shoe.laces,e.sole,void 0,!0)}else p(S?D.ankleL:D.ankleR,r.shoe,n.darkShoes?e.shoeDark:e.shoeWhite,void 0,!0)}d.updateMatrixWorld(!0),u[D.hips].updateMatrixWorld(!0);const g=new Map;for(const E of this.parts){const S=E.geo.clone();S.applyMatrix4(E.proxy.matrixWorld);const T=S.attributes.position.count,L=new Uint16Array(T*4),b=new Float32Array(T*4);for(let R=0;R<T;R++)L[R*4]=E.joint,b[R*4]=1;S.setAttribute("skinIndex",new xl(L,4)),S.setAttribute("skinWeight",new et(b,4));let M=g.get(E.mat);M||(M={geos:[],kind:E.kind},g.set(E.mat,M)),M.geos.push(S)}const _=[];this.bodyMaterials=[];for(const[E,S]of g){const T=Wn(S.geos,!1);S.geos.forEach(b=>b.dispose());const L=_.length;_.push(T),this.bodyMaterials.push(E),S.kind==="skin"&&this.skinSlots.push(L),S.kind==="face"&&this.faceSlots.push(L),S.kind==="hair"&&this.hairSlots.push(L)}if(_.length===0){const E=new Tt;E.setAttribute("position",new et([0,0,0,0,0,0,0,0,0],3)),E.setAttribute("normal",new et([0,1,0,0,1,0,0,1,0],3)),E.setAttribute("skinIndex",new xl([0,0,0,0,0,0,0,0,0,0,0,0],4)),E.setAttribute("skinWeight",new et([1,0,0,0,1,0,0,0,1,0,0,0],4)),E.addGroup(0,3,0),_.push(E),this.bodyMaterials.push(t.shirt)}const x=Wn(_,!0);_.forEach(E=>E.dispose());const y=new jp(x,this.bodyMaterials);if(y.castShadow=o,y.frustumCulled=!1,y.add(u[D.hips]),d.add(y),d.updateMatrixWorld(!0),y.bind(new Gl(u)),this.body=y,n.model){const E=n.gloves?e.hidden:l,S=[l,e.eyes,n.helmet||n.cap?e.hidden:h,t.shirt,t.trousers,e.hidden,e.hidden,E];this.handIsSkin=!n.gloves,this.modelMaterials=S;const T=new tS(n.model,u,d,S);T.mesh.castShadow=o,this.model=T;const L=new We(Mm,e.mouth);L.position.set(0,jf.y,jf.z),L.scale.set(1,.25,1),u[D.head].add(L),this.mouth=L}if(n.bat){const E=new gn;for(const[S,T]of[[r.batBlade,e.batWood],[r.batHandle,e.batGrip]]){const L=new We(S,T);L.castShadow=o,E.add(L),this.rigidMeshes.push(L)}n.bat==="grip"?d.add(E):(u[D.wristR].add(E),E.position.set(0,-.06,.01),E.rotation.set(.15,0,0)),this.bat=E}}setSkin(e){const t=(e%zo.length+zo.length)%zo.length;for(const n of this.skinSlots)this.bodyMaterials[n]=this.lib.skins[t];for(const n of this.faceSlots)this.bodyMaterials[n]=this.lib.faces[t];for(const n of this.hairSlots)this.bodyMaterials[n]=this.lib.hairs[t];this.modelMaterials&&(this.modelMaterials[0]=this.lib.skins[t],this.modelMaterials[2]!==this.lib.hidden&&(this.modelMaterials[2]=this.lib.hairs[t]),this.handIsSkin&&(this.modelMaterials[7]=this.lib.skins[t])),this.opacity<1&&this.setOpacity(this.opacity,!0)}setShadows(e){this.shadowsOn=e,this.body.castShadow=e,this.model&&(this.model.mesh.castShadow=e);for(const t of this.rigidMeshes)t.castShadow=e}setMouth(e){this.mouth&&this.mouth.scale.set(1+e*.15,.25+e*1.1,1)}setOpacity(e,t=!1){const n=Math.max(0,Math.min(1,e));if(!t&&Math.abs(n-this.opacity)<.005)return;this.opacity=n;const i=[this.body,...this.rigidMeshes];this.model&&i.push(this.model.mesh),this.mouth&&i.push(this.mouth);const r=(o,a)=>o===this.body?this.bodyMaterials[a]:this.model&&o===this.model.mesh?this.modelMaterials[a]:o.userData.opaque[a];for(const o of i){o.userData.opaque||(o.userData.opaque=[].concat(o.material));const a=Array.isArray(o.material)?o.material.length:1,l=[];for(let c=0;c<a;c++){const h=r(o,c);if(n>=.999){l.push(h);continue}let u=this.fadeClones.get(h);u||(u=h.clone(),u.transparent=!0,this.fadeClones.set(h,u));const d=h,f=u;d.color&&f.color&&f.color.copy(d.color),f.map=d.map??null,u.opacity=n,l.push(u)}o===this.body?o.material=n>=.999?this.bodyMaterials:l:this.model&&o===this.model.mesh?o.material=n>=.999?this.modelMaterials:l:o.material=Array.isArray(o.material)?l:l[0],o.castShadow=n>.6&&this.shadowsOn&&o!==this.mouth}}applyPose(e){const t=this.mirrored?dm(e,this.scratch):e,n=this.joints;for(let l=0;l<Us;l++){const c=l*3;n[l].rotation.set(t[c],t[c+1],t[c+2])}const i=this.headLock,r=this.mirrored?-1:1;n[D.neck].rotation.y=i==="level"?0:i[0]*r,n[D.neck].rotation.z=i==="level"?0:i[1]*r,n[D.head].rotation.y=i==="level"?0:i[2]*r,n[D.head].rotation.z=i==="level"?0:i[3]*r,n[D.hips].position.set(t[ne.hipsPos],t[ne.hipsPos+1],t[ne.hipsPos+2]);const o=t[ne.legIK]>.5,a=t[ne.armIK]>.5&&this.batMode==="grip"&&this.bat;if(this.hasLegIK=o,this.batMode==="grip"&&this.bat){const l=this.bat;l.position.set(t[ne.batGrip],t[ne.batGrip+1],t[ne.batGrip+2]),ji.set(-t[ne.batTip],-t[ne.batTip+1],-t[ne.batTip+2]).normalize(),ni.set(t[ne.batFace],t[ne.batFace+1],t[ne.batFace+2]),ni.addScaledVector(ji,-ni.dot(ji)),ni.lengthSq()<1e-6&&ni.set(0,0,1),ni.normalize(),Tl.crossVectors(ji,ni),El.makeBasis(Tl,ji,ni),l.quaternion.setFromRotationMatrix(El)}this.root.updateMatrixWorld(!0),o&&(this.solveLeg(!0,t),this.solveLeg(!1,t)),a&&this.solveArmsOnBat(t),(o||a)&&(this.root.updateMatrixWorld(!0),o&&(this.orientFoot(!0,t[ne.footL+3]),this.orientFoot(!1,t[ne.footR+3])),a&&(this.orientHandToBat(D.wristL,D.elbowL),this.orientHandToBat(D.wristR,D.elbowR)),this.root.updateMatrixWorld(!0)),this.model&&this.model.retarget(this.joints)}solveLeg(e,t){const n=e?ne.footL:ne.footR,i=this.joints[e?D.hipL:D.hipR],r=this.joints[e?D.kneeL:D.kneeR];or.set(t[n],t[n+1]+mt.ankleY,t[n+2]).applyMatrix4(this.root.matrixWorld);const o=t[n+3],a=e?.25:-.25;ms.set(Math.sin(o)+a,.1,Math.cos(o)),gs.setFromRotationMatrix(this.root.matrixWorld),ms.applyQuaternion(gs),sh(i,r,mt.thigh,mt.shin,or,ms,-1)}solveArmsOnBat(e){const t=this.bat;eh.set(0,0,0).applyMatrix4(t.matrixWorld),th.set(0,-1,0).transformDirection(t.matrixWorld);const n=!this.mirrored,i=n?D.shoulderL:D.shoulderR,r=n?D.elbowL:D.elbowR,o=n?D.shoulderR:D.shoulderL,a=n?D.elbowR:D.elbowL;gs.setFromRotationMatrix(this.root.matrixWorld),or.copy(eh).addScaledVector(th,-.03);const l=n?ne.poleL:ne.poleR;ms.set(e[l],e[l+1],e[l+2]).applyQuaternion(gs),sh(this.joints[i],this.joints[r],mt.upperArm,mt.forearm,or,ms,1),or.copy(eh).addScaledVector(th,.085);const c=n?ne.poleR:ne.poleL;ms.set(e[c],e[c+1],e[c+2]).applyQuaternion(gs),sh(this.joints[o],this.joints[a],mt.upperArm,mt.forearm,or,ms,1)}orientFoot(e,t){const n=this.joints[e?D.kneeL:D.kneeR],i=this.joints[e?D.ankleL:D.ankleR];Ms.setFromRotationMatrix(this.root.matrixWorld),gs.setFromAxisAngle(dS,t),Ms.multiply(gs),hr.setFromRotationMatrix(n.matrixWorld).invert(),i.quaternion.copy(hr.multiply(Ms))}orientHandToBat(e,t){const n=this.bat;Ms.setFromRotationMatrix(n.matrixWorld),hr.setFromRotationMatrix(this.joints[t].matrixWorld).invert(),this.joints[e].quaternion.copy(hr.multiply(Ms))}jointWorld(e,t,n,i,r){return r.set(t,n,i).applyMatrix4(this.joints[e].matrixWorld)}bowlingWrist(){return this.mirrored?D.wristL:D.wristR}frontKnee(){return this.mirrored?D.kneeR:D.kneeL}frontAnkle(){return this.mirrored?D.ankleR:D.ankleL}get usesLegIK(){return this.hasLegIK}}function sh(s,e,t,n,i,r,o){const a=s.parent;Zf.copy(s.position).applyMatrix4(a.matrixWorld),ei.subVectors(i,Zf);let l=ei.length();l<1e-5?ei.set(0,-1,0):ei.multiplyScalar(1/l),l=Math.min(Math.max(l,.03),(t+n)*.9995);const c=Math.min(1,Math.max(-1,(t*t+l*l-n*n)/(2*t*l))),h=Math.acos(c),u=Math.min(1,Math.max(-1,(t*t+n*n-l*l)/(2*t*n))),d=Math.PI-Math.acos(u);Ki.copy(r).addScaledVector(ei,-r.dot(ei)),Ki.lengthSq()<1e-8&&(Ki.set(0,0,1).addScaledVector(ei,-ei.z),Ki.lengthSq()<1e-8&&Ki.set(1,0,0)),Ki.normalize(),tl.copy(ei).multiplyScalar(Math.cos(h)).addScaledVector(Ki,Math.sin(h)),bo.copy(ei).addScaledVector(tl,-ei.dot(tl)),bo.lengthSq()<1e-8&&bo.copy(Ki).negate(),bo.normalize(),ji.copy(tl).negate(),ni.copy(bo).multiplyScalar(o),Tl.crossVectors(ji,ni),El.makeBasis(Tl,ji,ni),Ms.setFromRotationMatrix(El),hr.setFromRotationMatrix(a.matrixWorld).invert(),s.quaternion.copy(hr.multiply(Ms)),e.rotation.set(-o*d,0,0),s.updateMatrixWorld(!0)}function vs(s,e,t,n){const i=new Ro(s,e,{...n,detail:"low",shadows:!1});i.applyPose(t),i.root.updateMatrixWorld(!0);const r=new Map;for(const c of i.parts){const h=c.geo.clone();h.applyMatrix4(c.proxy.matrixWorld);let u=r.get(c.mat);u||(u=[],r.set(c.mat,u)),u.push(h)}if(i.model){const c=i.model.mesh;c.updateMatrixWorld(!0);const h=c.geometry,u=new C,d=c.material;for(const f of h.groups){const p=new Float32Array(f.count*3);for(let x=0;x<f.count;x++)c.getVertexPosition(f.start+x,u),u.applyMatrix4(c.matrixWorld),p[x*3]=u.x,p[x*3+1]=u.y,p[x*3+2]=u.z;const v=new Tt;v.setAttribute("position",new Ht(p,3)),xm(v),v.setAttribute("uv",new Ht(new Float32Array(f.count*2),2));const m=[];for(let x=0;x<f.count;x++)m.push(x);v.setIndex(m);const g=d[f.materialIndex??0];if(g===s.hidden)continue;let _=r.get(g);_||(_=[],r.set(g,_)),_.push(v)}}const o=[],a=[];for(const[c,h]of r){const u=Wn(h,!1);h.forEach(d=>d.dispose()),u&&(o.push(u),a.push(c))}const l=Wn(o,!0);return o.forEach(c=>c.dispose()),i.body.geometry.dispose(),i.body.skeleton.dispose(),{geometry:l,materials:a}}const pS=new C(0,1,0);function mS(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}class gS{constructor(e){N(this,"scene");N(this,"lib",new uS);N(this,"batKit");N(this,"fieldKit");N(this,"umpireKit");N(this,"bowler");N(this,"batsman");N(this,"nonStriker");N(this,"keeper");N(this,"fielders",[]);N(this,"figures",{});N(this,"squareLegUmpire",null);N(this,"params",null);N(this,"action",Df);N(this,"shotClip",Pf("forward_defence"));N(this,"runupStart",-2.6);N(this,"runDistance",9);N(this,"veer",1);N(this,"bowlerDy",0);N(this,"strideOffset",new C);N(this,"batEdgeShift",0);N(this,"impactTime",.5);N(this,"keeperStandsUp",!1);N(this,"nsStartZ",0);N(this,"appealTr",1/0);N(this,"appealIntensity",.5);N(this,"bowlerSide",-1);N(this,"pA",new Float32Array(fi));N(this,"pB",new Float32Array(fi));N(this,"pC",new Float32Array(fi));N(this,"tmp",new C);N(this,"tmp2",new C);N(this,"tmp3",new C);N(this,"model",null);N(this,"shadowsOn",!0);N(this,"lastReset",null);N(this,"keeperVisible",!0);N(this,"everyoneHidden",!1);this.scene=e,this.batKit=Qc(16052970,15855590,1981023,1781586),this.fieldKit=Qc(16052970,15855590,8003371,8003371),this.umpireKit=Qc(13227750,2303791,2303791,15722968),[this.bowler,this.batsman,this.nonStriker,this.keeper]=this.createRigs(null),this.bakeFigures(),this.buildFielders(),this.poseIdle(),Q1().then(t=>{t&&this.useModel(t)})}createRigs(e){const t=new Ro(this.lib,this.fieldKit,{skinIndex:2,model:e}),n=new Ro(this.lib,this.batKit,{helmet:!0,pads:!0,gloves:"batting",bat:"grip",skinIndex:1,model:e}),i=new Ro(this.lib,this.batKit,{helmet:!0,pads:!0,gloves:"batting",bat:"handR",skinIndex:3,model:e}),r=new Ro(this.lib,this.fieldKit,{pads:!0,gloves:"keeping",cap:!0,skinIndex:0,model:e});n.headLock=[Sn[D.neck*3+1],Sn[D.neck*3+2],Sn[D.head*3+1],Sn[D.head*3+2]];for(const o of[t,n,i,r]){for(const a of[D.hips,D.spine,D.chest,D.neck,D.head])o.joints[a].rotation.order="YXZ";o.setShadows(this.shadowsOn),this.scene.add(o.root)}return[t,n,i,r]}useModel(e){this.model=e,Object.assign(mt,e.dims);for(const t of[this.bowler,this.batsman,this.nonStriker,this.keeper])this.scene.remove(t.root),t.body.geometry.dispose(),t.body.skeleton.dispose();[this.bowler,this.batsman,this.nonStriker,this.keeper]=this.createRigs(e),this.keeper.root.visible=this.keeperVisible,this.bakeFigures();for(const t of this.fielders)t.mesh.geometry=this.figures.stand.geometry,t.mesh.material=this.figures.stand.materials;if(this.squareLegUmpire){this.squareLegUmpire.geometry.dispose();const t=vs(this.lib,this.umpireKit,kf,{cap:!0,skinIndex:3,darkShoes:!0,model:e});this.squareLegUmpire.geometry=t.geometry,this.squareLegUmpire.material=t.materials}this.lastReset?this.resetForDelivery(...this.lastReset):this.poseIdle()}bakeFigures(){for(const t of Object.values(this.figures))t?.geometry.dispose();const e={cap:!0,skinIndex:2,model:this.model};this.figures={stand:vs(this.lib,this.fieldKit,ql,e),walkA:vs(this.lib,this.fieldKit,mm,e),walkB:vs(this.lib,this.fieldKit,o1,e),crouch:vs(this.lib,this.fieldKit,a1,e),appeal:vs(this.lib,this.fieldKit,l1,e)}}buildFielders(){for(let t=0;t<9;t++){const n=this.figures.stand,i=new We(n.geometry,n.materials);i.castShadow=!1,this.scene.add(i),this.fielders.push({mesh:i,base:new C,dir:new C,slip:!1})}const e=vs(this.lib,this.umpireKit,kf,{cap:!0,skinIndex:3,darkShoes:!0,model:this.model});this.squareLegUmpire=new We(e.geometry,e.materials),this.scene.add(this.squareLegUmpire)}setFigure(e,t){const n=this.figures[t];e.mesh.geometry!==n.geometry&&(e.mesh.geometry=n.geometry,e.mesh.material=n.materials)}setShadowQuality(e){this.shadowsOn=e;for(const t of[this.bowler,this.batsman,this.nonStriker,this.keeper])t.setShadows(e)}applyFormat(e){const t=(n,i,r,o,a,l,c)=>{n.shirt.color.setHex(i),n.trousers.color.setHex(r),n.trim.color.setHex(o),n.helmet.color.setHex(a),n.pad.color.setHex(l),n.glove.color.setHex(c)};e==="test"?(t(this.batKit,16052970,15855590,1981023,1781586,16777215,15987694),t(this.fieldKit,16052970,15855590,8003371,8003371,16777215,15328470)):(t(this.batKit,5944554,2051705,1456732,1456732,5210032,14150135),t(this.fieldKit,10165562,4853538,15909198,4853538,9056592,15784352))}poseIdle(){this.bowler.root.visible=!1,this.placeDefaultField(!0),this.batsman.mirrored=!1,this.batsman.root.position.set(.14,0,1),this.batsman.root.rotation.y=-Math.PI/2,this.batsman.applyPose(Sn),this.keeper.root.position.set(-.6,0,-16.5),this.keeper.applyPose(Uf),this.nonStriker.root.position.set(1.25,0,Vt-.9),this.nonStriker.root.rotation.y=Math.PI,this.nonStriker.applyPose(Of)}placeDefaultField(e,t=1){const r=e?[[-1.9,-16.2,!0],[-3.1,-15.6,!0],[-4.3,-14.8,!0],[-8.5,-10.5,!0],[-24,2,!1],[-26,18,!1],[-12,34,!1],[12,33,!1],[26,2,!1]]:[[-1.2,-1.9,!0],[3,2.3,!0],[-15,1,!1],[-21,15,!1],[-10,30,!1],[10,30,!1],[21,15,!1],[38,-6,!1],[-30,-30,!1]];for(let o=0;o<this.fielders.length;o++){const a=this.fielders[o],[l,c,h]=r[o];a.base.set(l*t,0,c),a.slip=h,a.dir.set(0-a.base.x,0,1.2-a.base.z).normalize(),a.mesh.position.copy(a.base),a.mesh.rotation.y=Math.atan2(a.dir.x,a.dir.z),this.setFigure(a,h?"crouch":"stand")}this.squareLegUmpire&&(this.squareLegUmpire.position.set(22*t,0,1.3),this.squareLegUmpire.rotation.y=t>0?-Math.PI/2:Math.PI/2)}resetForDelivery(e,t,n){this.lastReset=[e,t,n],this.params=e,this.impactTime=t.impactTime,this.appealTr=1/0,this.runupStart=-n;const i=e.bowler.isSpinner;this.action=i?s1:Df;const r=e.batsmanHand==="right"?1:-1,o=mS(e.bowler.name);this.bowler.setSkin(o%5),this.batsman.setSkin((e.seed>>>3)%5),this.nonStriker.setSkin((e.seed>>>7)%5);const a=this.bowler;a.root.visible=!0,a.mirrored=e.bowler.arm==="left",a.root.rotation.set(0,Math.PI,0),a.root.position.set(0,0,0),a.applyPose(this.action.releasePose);const l=a.bowlingWrist();a.jointWorld(l,0,-.08,.02,this.tmp),a.root.position.set(e.releasePos.x-this.tmp.x,0,e.releasePos.z-this.tmp.z),this.bowlerDy=ti.clamp(e.releasePos.y-this.tmp.y,-.09,.09),this.veer=e.bowlingSide==="over"?1:-1,this.bowlerSide=a.root.position.x<0?-1:1,this.bowler.setOpacity(1),this.batsman.setOpacity(1),this.batsman.setMouth(0),this.action.run;const c=this.action.gatherT-this.runupStart;this.runDistance=this.action.runEndSpeed*c/1.5;const h=this.batsman;h.mirrored=e.batsmanHand==="left",h.root.rotation.set(0,r>0?-Math.PI/2:Math.PI/2,0),h.root.position.set(.14*r,0,1),this.shotClip=Pf(e.shot),h.applyPose(QM(e.shot));const u=h.jointWorld(h.frontKnee(),0,0,0,this.tmp),d=h.jointWorld(h.frontAnkle(),0,0,0,this.tmp2),f=h.jointWorld(h.mirrored?D.hipR:D.hipL,0,0,0,this.tmp3);let p,v;if(t.impactPos.y<=u.y+.03){const y=Math.max(t.impactPos.y,d.y+.04),E=ti.clamp((u.y-y)/Math.max(.05,u.y-d.y),-.1,.95);p=u.x+(d.x-u.x)*E,v=u.z+(d.z-u.z)*E}else{const y=ti.clamp((t.impactPos.y-u.y)/Math.max(.05,f.y-u.y),0,.92);p=u.x+(f.x-u.x)*y,v=u.z+(f.z-u.z)*y}const m=t.impactPos.x-p,g=t.impactPos.z-(at+.07)-v;e.missesBody?this.strideOffset.set(0,0,0):(this.strideOffset.set(m,0,g).applyAxisAngle(pS,-h.root.rotation.y),h.mirrored&&(this.strideOffset.x=-this.strideOffset.x),this.strideOffset.x=ti.clamp(this.strideOffset.x,-.6,.6),this.strideOffset.z=ti.clamp(this.strideOffset.z,-.55,.55)),this.batEdgeShift=e.batFirst?-.15:e.batAfterPad?-.1:0,this.keeperStandsUp=i;const _=-r;i?this.keeper.root.position.set(_*.5,0,-.8):this.keeper.root.position.set(_*.65,0,-16.8),this.keeper.root.rotation.set(0,0,0);const x=e.releasePos.x>0?-1:1;this.nonStriker.root.position.set(x*1.25,0,Vt-.9),this.nonStriker.root.rotation.set(0,Math.PI,0),this.nsStartZ=0,this.placeDefaultField(!i,r),this.update(this.runupStart)}triggerAppeal(e,t){this.appealTr=e,this.appealIntensity=t}clearAppeal(){this.appealTr=1/0}update(e){this.params&&(this.updateBowler(e),this.updateBatsman(e),this.updateKeeper(e),this.updateNonStriker(e),this.updateFielders(e),this.everyoneHidden&&this.applyEveryoneHidden())}bowlerPose(e,t){const n=this.action,i=n.gatherT,r=i-n.blend,o=i-this.runupStart,a=c=>{const h=(c-this.runupStart)/o;if(h<=0)return n.gatherZ-this.runDistance;if(h<=1){const u=.5*h+.5*h*h;return n.gatherZ-this.runDistance+this.runDistance*u}return n.gatherZ+(c-i)*n.runEndSpeed};if(e<r){const c=ti.clamp((e-this.runupStart)/o,0,1),h=Qt(c*5);Vc(a(e),n.run,h,If,t)}else if(e<i){Vc(a(e),n.run,1,If,this.pB),n.clip.sample(i,this.pC);const c=Qt((e-r)/n.blend);Li(this.pB,this.pC,c,t),t[ne.hipsPos+2]=a(e)}else n.clip.sample(Math.min(e,n.endT),t);const l=Qt((e-i)/.2)*(1-Qt((e-.15)/.3));if(t[ne.hipsPos+1]+=this.bowlerDy*l,e<-.22){const c=1.55*(1-Qt((e+.65)/.43)),h=-this.bowlerSide*c*(this.bowler.mirrored?-1:1);t[ne.hipsPos]+=h,t[ne.footL]+=h,t[ne.footR]+=h}if(e>0){const c=this.veer*1.25*Qt(e/(n.endT*.9));t[ne.hipsPos]+=c,t[ne.footL]+=c,t[ne.footR]+=c}if(e>this.appealTr){const c=Qt((e-this.appealTr)/.38);c1(t);const h=this.appealIntensity,u=this.pC;u.set(t);for(const f of[D.spine,D.chest])u[f*3]=-.04,u[f*3+1]=0,u[f*3+2]=0;u[D.hips*3]=.02,u[D.neck*3]=.02,u[D.head*3]=.02,u[D.shoulderR*3]=-.15-.25*(1-h),u[D.shoulderR*3+1]=0,u[D.shoulderR*3+2]=-2.98+.4*(1-h),u[D.elbowR*3]=-.1-.4*(1-h),u[D.elbowR*3+1]=0,u[D.elbowR*3+2]=0,u[D.shoulderL*3]=.05,u[D.shoulderL*3+1]=0,u[D.shoulderL*3+2]=.12,u[D.elbowL*3]=-.3,u[D.elbowL*3+1]=0,u[D.elbowL*3+2]=0,u[ne.hipsPos+1]=Math.max(u[ne.hipsPos+1],.95);const d=e-this.appealTr;u[ne.hipsPos+1]+=h>.6?Math.max(0,Math.sin(Math.min(1,d/.45)*Math.PI))*.08*h:0,Li(t,u,c,t)}return t}updateBowler(e){if(e<this.runupStart-.01){this.bowler.root.visible=!1;return}this.bowler.root.visible=!0,this.bowler.applyPose(this.bowlerPose(e,this.pA));const t=e-this.appealTr;this.bowler.setMouth(t>0?Math.min(1,t/.15)*(t<1.6?1:Math.max(0,1-(t-1.6)/.3)):0),this.keeper.setMouth(t>.05?Math.min(1,(t-.05)/.15)*(t<1.4?.9:0):0)}updateBatsman(e){const t=this.pA,n=e-this.impactTime;if(e<-.5){t.set(Sn);const i=Math.sin(e*2.2)*.006;t[ne.hipsPos+1]+=i}else e<0?Li(Sn,Eo,Qt((e+.5)/.5),t):this.shotClip.sample(n,t);if(e>=0){const i=Qt((n+.3)/.22),r=this.strideOffset.x*i,o=this.strideOffset.z*i,l=this.params.shot==="back_defence"?1:.4;t[ne.hipsPos]+=r,t[ne.hipsPos+2]+=o,t[ne.footL]+=r,t[ne.footL+2]+=o,t[ne.footR]+=r*l,t[ne.footR+2]+=o*l,t[ne.batGrip]+=r,t[ne.batGrip+2]+=o+this.batEdgeShift*Qt((n+.25)/.2)}this.batsman.applyPose(t)}updateKeeper(e){const t=this.pA;if(this.keeperStandsUp){const n=Qt((e+.25)/.35);Li(ea,Nf,n,t)}else{const n=Qt((e+.7)/.55);Li(Uf,ea,n,t);const i=Qt((e-this.impactTime+.25)/.3);i>0&&Li(t,Nf,i*.8,t)}if(e>this.appealTr+.05){const n=Qt((e-this.appealTr-.05)/.35)*(.6+.4*this.appealIntensity);Li(t,r1,n,t)}this.keeper.applyPose(t)}updateNonStriker(e){const t=Qt((e+1.1)/1.45),n=this.nsStartZ+1.6*t,i=Math.sin(Math.PI*ti.clamp((e+1.1)/1.45,0,1));Vc(n,n1,Math.min(1,i*1.6),Of,this.pA),this.pA[D.shoulderR*3]=-.3,this.pA[D.elbowR*3]=-.35,this.nonStriker.applyPose(this.pA)}updateFielders(e){const t=ti.clamp((e+1.4)/1.3,0,1),n=Qt(t)*1.6,i=t>0&&t<1,r=e>this.appealTr+.1;for(let o=0;o<this.fielders.length;o++){const a=this.fielders[o];if(a.slip){a.mesh.position.copy(a.base),this.setFigure(a,r?"appeal":"crouch");continue}a.mesh.position.copy(a.base).addScaledVector(a.dir,n),r&&o%2===0?this.setFigure(a,"appeal"):i?this.setFigure(a,Math.floor((e+10)*3.4+o)%2===0?"walkA":"walkB"):this.setFigure(a,"stand")}}getBallInHand(e){return this.bowler.jointWorld(this.bowler.bowlingWrist(),0,-.08,.02,e)}getKeeperEye(e,t){this.keeper.jointWorld(D.head,0,.11,.09,e),this.keeperStandsUp?t.set(e.x*.5,Math.max(.55,e.y*.6),Vt*.62):t.set(e.x*.3,1,5.5)}setBatsmanOpacity(e){this.batsman.setOpacity(e)}setEveryoneVisible(e){this.everyoneHidden=!e,this.applyEveryoneHidden()}applyEveryoneHidden(){const e=!this.everyoneHidden;this.bowler.root.visible=e,this.batsman.root.visible=e,this.nonStriker.root.visible=e,this.keeper.root.visible=e&&this.keeperVisible;for(const t of this.fielders)t.mesh.visible=e;this.squareLegUmpire&&(this.squareLegUmpire.visible=e)}setNonStrikerVisible(e){this.nonStriker.root.visible=e}setBowlerOpacity(e){this.bowler.setOpacity(e)}getBowlerChest(e){return this.bowler.jointWorld(D.chest,0,.1,0,e)}getStrikerCentre(e){return this.batsman.jointWorld(D.hips,0,.2,0,e)}get deliverySide(){return this.bowlerSide}get bowlerVisible(){return this.bowler.root.visible}setKeeperVisible(e){this.keeperVisible=e,this.keeper.root.visible=e}getLegSign(){return this.params?.batsmanHand==="left"?-1:1}get keeperUp(){return this.keeperStandsUp}}function vS(s,e){const t=document.createElement("canvas");t.width=64,t.height=64;const n=t.getContext("2d");n.fillStyle="rgba(15,23,42,0.85)",n.beginPath(),n.arc(32,32,28,0,Math.PI*2),n.fill(),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.fillStyle="#fff",n.font="bold 34px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,32,34);const i=new Xr(t);i.colorSpace=Nt;const r=new jo(new Yo({map:i,depthTest:!1,transparent:!0}));return r.scale.set(.16,.16,1),r.renderOrder=5,r}const rh=at*.95,Sm=2278750,wm=15680580,Tm=16096779;function yS(s){return s==="in_line"||s==="hitting"||s==="full_toss"?Sm:s==="umpires_call"?Tm:wm}class xS{constructor(e){N(this,"group",new gn);N(this,"scene");N(this,"actual",null);N(this,"predicted",null);N(this,"stumpsBall",null);N(this,"lbwCardCanvas",null);N(this,"lbwCardTex",null);N(this,"lbwCardVerdict",null);N(this,"lbwCardStage",-1);N(this,"bounceT",0);N(this,"impactT",0);N(this,"endT",0);this.scene=e,this.group.visible=!1,this.scene.add(this.group)}show(e,t,n){if(this.clear(),this.group.visible=!0,t.missesBody){const v=n==="right"?1:-1,m=e.stumpsPos.x*v<=0,g=t.wideLineX??(m?-v*Es:v*ch),_=new We(new Gn(.06,2.6),new Bt({color:t.truth==="UMPIRES_CALL"?Tm:t.isWide?wm:Sm,transparent:!0,opacity:.92,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(g,.016,.05),this.group.add(_)}else this.buildBands(n);const i=[];for(const v of e.samples)v.t<=e.impactTime+1e-4&&i.push(new C(v.pos.x,v.pos.y,v.pos.z));i.push(new C(e.impactPos.x,e.impactPos.y,e.impactPos.z));const r=e.naturalSamples,o=v=>{if(r.length===0)return 0;for(let m=1;m<r.length;m++){const g=r[m-1].pos,_=r[m].pos;if((g.z-v)*(_.z-v)<=0){const x=(v-g.z)/(_.z-g.z||1);return g.x+(_.x-g.x)*x}}return r[r.length-1].pos.x},a=new Ue(16777215),l=new Ue(3718648),c=new Ue(1920728),h=new Ue;this.actual=this.buildTube(i,rh,v=>{const m=Math.abs(v.x-o(v.z));return m<.1?h.copy(a).lerp(l,Math.max(0,(m-.02)/.08)):h.copy(l).lerp(c,Math.min(1,(m-.1)/.15))},1);const u=r.map(v=>new C(v.pos.x,v.pos.y,v.pos.z));if(u.length>=2){const v=[];for(const m of u)(!v.length||v[v.length-1].distanceToSquared(m)>1e-6)&&v.push(m);if(v.length>=2){const m=new Ir(v,!1,"centripetal"),g=m.getLength(),_=.24,x=.42,y=Math.max(1,Math.floor(g/x)),E=new nn(at*.24,at*.24,_,8);E.rotateX(Math.PI/2);const S=new Bt({color:15857145,transparent:!0,opacity:.85}),T=new _l(E,S,y),L=new Mt,b=new C,M=new C;for(let R=0;R<y;R++){const U=Math.min(1,(R+.5)*x/Math.max(.01,g));m.getPointAt(U,b),m.getTangentAt(U,M),L.position.copy(b),L.lookAt(b.clone().add(M)),L.updateMatrix(),T.setMatrixAt(R,L.matrix)}T.instanceMatrix.needsUpdate=!0,T.renderOrder=3,this.group.add(T)}}const d=e.predictedSamples.map(v=>new C(v.pos.x,v.pos.y,v.pos.z)),f=new Ue(3900150);this.predicted=d.length>=2?this.buildTube(d,rh,()=>f,.8):null,this.bounceT=e.bouncePos?e.bounceTime??0:0,this.impactT=e.impactTime;const p=new We(new jt(at*1.15,18,14),new Bt({color:yS(t.wickets),transparent:!0,opacity:.75}));if(p.position.set(e.stumpsPos.x,e.stumpsPos.y,0),this.group.add(p),this.stumpsBall=p,this.endT=e.predictedSamples.length?e.predictedSamples[e.predictedSamples.length-1].t:e.impactTime,!t.missesBody){const v=n==="right"?-1:1,m=document.createElement("canvas");m.width=512,m.height=280;const g=new Xr(m);g.colorSpace=Nt;const _=new jo(new Yo({map:g,transparent:!0,depthTest:!1}));_.scale.set(.95,.52,1),_.position.set(v*.72,.58,2.8),_.renderOrder=6,this.group.add(_),this.lbwCardCanvas=m,this.lbwCardTex=g,this.lbwCardVerdict=t,this.lbwCardStage=-1}this.setProgress(0,99)}buildTube(e,t,n,i){const r=[];for(const v of e)(!r.length||r[r.length-1].distanceToSquared(v)>1e-6)&&r.push(v);r.length<2&&r.push(r[0].clone().add(new C(0,0,-.01)));const o=new Ir(r,!1,"centripetal"),a=Math.min(400,Math.max(8,Math.round(o.getLength()*14))),l=14,c=new qr(o,a,t,l,!1),h=c.attributes.position,u=new Float32Array(h.count*3),d=new Float32Array(a+1),f=new C;for(let v=0;v<=a;v++){o.getPointAt(v/a,f),d[v]=f.z;const m=n(f);for(let g=0;g<=l;g++){const _=v*(l+1)+g;u[_*3]=m.r,u[_*3+1]=m.g,u[_*3+2]=m.b}}c.setAttribute("color",new Ht(u,3));const p=new We(c,new ct({vertexColors:!0,roughness:.45,metalness:.05,emissive:2236962,transparent:i<1,opacity:i,depthWrite:i>=.85}));return p.renderOrder=2,this.group.add(p),{mesh:p,ringZ:d,segs:a,radial:l}}setProgress(e,t){const n=(i,r)=>{if(!i)return;let o=0;for(;o<i.segs&&i.ringZ[o+1]>=r;)o++;i.mesh.geometry.setDrawRange(0,o*i.radial*6)};n(this.actual,e<=this.impactT?t:-1e9),n(this.predicted,e<=this.impactT?1e9:t),this.stumpsBall&&(this.stumpsBall.visible=e>=this.endT-.001),this.updateLbwCard(e)}updateLbwCard(e){if(!this.lbwCardCanvas||!this.lbwCardTex||!this.lbwCardVerdict)return;const t=this.lbwCardVerdict,i=!(t.pitching==="full_toss")&&e>=this.bounceT,r=e>=this.impactT,o=e>=this.endT-.001,a=(i?1:0)|(r?2:0)|(o?4:0);if(a===this.lbwCardStage)return;this.lbwCardStage=a;const l=t.pitching==="in_line"?"IN LINE":t.pitching==="full_toss"?"FULL TOSS":t.pitching==="outside_off"?"OUTSIDE OFF":"OUTSIDE LEG",c=t.pitching==="outside_leg"?"#22c55e":"#ef4444",h=t.impact==="in_line"?"IN LINE":t.impact==="umpires_call"?"UMPIRE'S CALL":t.impact==="outside_off"?t.shotOffered?"OUTSIDE OFF":"NO SHOT · OFF":"OUTSIDE LEG",u=t.impact==="in_line"||t.impact==="outside_off"&&!t.shotOffered?"#ef4444":t.impact==="umpires_call"?"#f59e0b":"#22c55e",d=t.wickets==="hitting"?"HITTING":t.wickets==="umpires_call"?"UMPIRE'S CALL":"MISSING",f=t.wickets==="hitting"?"#ef4444":t.wickets==="umpires_call"?"#f59e0b":"#22c55e",p=[{title:"PITCHED",active:i,value:l,color:c},{title:"IMPACT",active:r,value:h,color:u},{title:"WICKETS",active:o,value:d,color:f}],v=this.lbwCardCanvas.getContext("2d"),m=this.lbwCardCanvas.width,g=this.lbwCardCanvas.height;v.clearRect(0,0,m,g),v.save(),v.shadowColor="rgba(0, 0, 0, 0.45)",v.shadowBlur=12,v.shadowOffsetY=4,v.fillStyle="rgba(15, 23, 42, 0.90)",v.beginPath(),v.roundRect(12,10,m-24,g-22,18),v.fill(),v.restore(),v.lineWidth=2,v.strokeStyle="rgba(148, 163, 184, 0.35)",v.beginPath(),v.roundRect(12,10,m-24,g-22,18),v.stroke(),v.fillStyle="#38bdf8",v.beginPath(),v.roundRect(28,22,48,4,2),v.fill(),v.font="bold 16px Arial, sans-serif",v.textBaseline="middle",v.textAlign="left",v.fillStyle="#94a3b8",v.fillText("BALL TRACKING",86,25);const _=44,x=(g-_-18)/3,y=248,E=m-26-y;p.forEach((S,T)=>{const b=_+T*x+5,M=x-10;v.fillStyle="rgba(30, 41, 59, 0.92)",v.beginPath(),v.roundRect(24,b,m-48,M,10),v.fill(),v.font="bold 23px Arial, sans-serif",v.textBaseline="middle",v.textAlign="left",v.fillStyle=S.active?"#f8fafc":"#94a3b8",v.fillText(S.title,40,b+M/2),v.fillStyle=S.active?S.color:"rgba(51, 65, 85, 0.65)",v.beginPath(),v.roundRect(E,b+4,y,M-8,8),v.fill(),v.textAlign="center",v.font="bold 21px Arial, sans-serif",v.fillStyle=S.active?"#ffffff":"#94a3b8",v.fillText(S.active?S.value:"—",E+y/2,b+M/2)}),this.lbwCardTex.needsUpdate=!0}buildBands(e){const t=new Bt({color:3718648,transparent:!0,opacity:.24,depthWrite:!1}),n=new We(new Gn(it*2,Vt),t);n.rotation.x=-Math.PI/2,n.position.set(0,.015,Vt/2),this.group.add(n);const i=e==="right"?-1:1,r=new We(new Gn(1.1,Vt),new Bt({color:6333946,transparent:!0,opacity:.08,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(i*(it+.55),.014,Vt/2),this.group.add(r);const o=new We(new Gn(1.1,Vt),new Bt({color:16281969,transparent:!0,opacity:.08,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(-i*(it+.55),.014,Vt/2),this.group.add(o)}showOver(e,t){this.clear(),this.group.visible=!0,this.buildBands(t),this.actual=null,this.predicted=null;for(const n of e){const i=n.samples.map(l=>new C(l.pos.x,l.pos.y,l.pos.z));if(i.length<2)continue;const r=new Ue(n.color);this.buildTube(i,rh*.8,()=>r,.92);const o=i[i.length-1],a=vS(n.label,n.color);a.position.set(o.x,o.y+.22,o.z+.05),this.group.add(a);for(let l=1;l<n.samples.length;l++)if(n.samples[l].vel.y>0&&n.samples[l-1].vel.y<=0){const c=new We(new nn(at*1.4,at*1.4,.006,18),new Bt({color:r}));c.position.set(n.samples[l].pos.x,.012,n.samples[l].pos.z),this.group.add(c);break}}}get endTime(){return this.endT}hide(){this.group.visible=!1,this.clear()}clear(){for(this.lbwCardCanvas=null,this.lbwCardTex=null,this.lbwCardVerdict=null,this.lbwCardStage=-1;this.group.children.length>0;){const e=this.group.children[0];this.group.remove(e),e instanceof jo?(e.material.map?.dispose(),e.material.dispose()):(e instanceof We||e instanceof Wl)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}}}const Ft=Vt/2,nl=1.12,Zi=3.05,Al=-2.3,ou=Vt+2.3;function ta(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function oi(s,e=!0){const t=new Xr(s);return e&&(t.colorSpace=Nt),t.anisotropy=4,t}function _S(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),i=ta(7),r=h=>{const u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=i();return(d,f)=>{const p=d/256*h,v=f/256*h,m=Math.floor(p),g=Math.floor(v),_=p-m,x=v-g,y=_*_*(3-2*_),E=x*x*(3-2*x),S=(b,M)=>u[(M%h+h)%h*h+(b%h+h)%h],T=S(m,g)+(S(m+1,g)-S(m,g))*y,L=S(m,g+1)+(S(m+1,g+1)-S(m,g+1))*y;return T+(L-T)*E}},o=r(8),a=r(32),l=r(128);for(let h=0;h<256;h++)for(let u=0;u<256;u++){const d=o(u,h),f=a(u,h),p=l(u,h),v=(h*256+u)*4;n.data[v]=Math.round((p*.55+f*.3+i()*.15)*255),n.data[v+1]=Math.round((d*.7+f*.3)*255),n.data[v+2]=Math.round(f*255),n.data[v+3]=255}t.putImageData(n,0,0);const c=oi(e,!1);return c.wrapS=In,c.wrapT=In,c}function bS(s){const n=document.createElement("canvas");n.width=512,n.height=2048;const i=n.getContext("2d"),r=ta(s.length*977+13),o=ou-Al,a=y=>(y-Al)/o*2048,l=y=>(y+Zi/2)/Zi*512,c=512/Zi,h={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#bfa373"};i.fillStyle=h[s],i.fillRect(0,0,512,2048);for(let y=0;y<60;y++){const E=r()*512,S=r()*2048,T=40+r()*140,L=i.createRadialGradient(E,S,0,E,S,T),b=r()<.5;L.addColorStop(0,b?"rgba(90,70,40,0.10)":"rgba(255,245,215,0.10)"),L.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=L,i.fillRect(E-T,S-T,T*2,T*2)}const u=s==="dusty"?26e3:18e3;for(let y=0;y<u;y++){const E=r()*512,S=r()*2048,T=r();i.fillStyle=T<.5?`rgba(80,60,35,${.08+r()*.12})`:`rgba(255,248,225,${.06+r()*.1})`,i.fillRect(E,S,1+r()*1.5,1+r()*2.5)}const d=s==="green"?26e3:s==="bouncy"?8500:s==="flat"?1500:900;for(let y=0;y<d;y++){const E=r()*512,S=r()*2048,T=90+Math.floor(r()*70);i.strokeStyle=`rgba(${50+Math.floor(r()*40)},${T},${30+Math.floor(r()*25)},${s==="green"?.55:.35})`,i.lineWidth=1,i.beginPath(),i.moveTo(E,S),i.lineTo(E+(r()-.5)*2,S+3+r()*6),i.stroke()}const f=s==="dusty"?140:s==="flat"?12:s==="bouncy"?10:6;i.lineCap="round";for(let y=0;y<f;y++){let E=r()*512,S=r()*2048;i.strokeStyle=`rgba(70,50,30,${s==="dusty"?.5:.3})`,i.lineWidth=s==="dusty"?1.6:1.1,i.beginPath(),i.moveTo(E,S);const T=4+Math.floor(r()*8);for(let L=0;L<T;L++)E+=(r()-.5)*26,S+=(r()-.5)*40,i.lineTo(E,S);i.stroke()}if(s==="bouncy"){const y=i.createLinearGradient(0,0,512,0);y.addColorStop(0,"rgba(255,255,255,0)"),y.addColorStop(.5,"rgba(255,252,240,0.16)"),y.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=y,i.fillRect(0,0,512,2048)}const p=(y,E,S,T,L)=>{const b=i.createRadialGradient(l(y),a(E),0,l(y),a(E),Math.max(S,T)*c);b.addColorStop(0,`rgba(110,82,48,${L})`),b.addColorStop(1,"rgba(110,82,48,0)"),i.save(),i.translate(l(y),a(E)),i.scale(S/Math.max(S,T),T/Math.max(S,T)*(2048/o/c)),i.translate(-l(y),-a(E)),i.fillStyle=b,i.beginPath(),i.arc(l(y),a(E),Math.max(S,T)*c,0,Math.PI*2),i.fill(),i.restore()},v=s==="dusty"?.55:.28;for(const y of[0,Vt]){const E=y===0?1:-1;p(.05,y+E*1.2,.35,.35,.3),p(-.55,y+E*1,.35,.6,v),p(.55,y+E*1,.35,.6,v),p(-.85,y+E*2.6,.32,1.2,v*.8),p(.85,y+E*2.6,.32,1.2,v*.8)}p(0,4.5,.6,2.2,.12),p(0,Vt-4.5,.6,2.2,.12);for(let y=0;y<26;y++){const E=2.5+r()*5,S=(r()-.5)*.9;i.fillStyle="rgba(80,58,34,0.35)",i.beginPath(),i.ellipse(l(S),a(E),3,5,0,0,Math.PI*2),i.fill()}const m=i.createLinearGradient(0,0,14,0);m.addColorStop(0,"rgba(90,120,60,0.55)"),m.addColorStop(1,"rgba(90,120,60,0)"),i.fillStyle=m,i.fillRect(0,0,14,2048),i.save(),i.translate(512,0),i.scale(-1,1),i.fillRect(0,0,14,2048),i.restore(),i.fillStyle="rgba(250,250,246,0.95)";const g=.05,_=(y,E,S)=>{const T=a(S),L=Math.max(3,g*(2048/o));i.fillRect(l(y),T-L/2,l(E)-l(y),L)},x=(y,E,S)=>{const T=Math.max(3,g*c),L=a(Math.min(E,S)),b=a(Math.max(E,S));i.fillRect(l(y)-T/2,L,T,b-L)};for(const y of[0,Vt]){const E=y===0?1:-1;_(-va,va,y),_(-Zi/2,Zi/2,y+E*ar),x(-va,y+E*ar,y-E*1.22),x(va,y+E*ar,y-E*1.22)}return x(-Es,ar,-1.22),x(Es,ar,-1.22),oi(n)}function MS(s){const n=document.createElement("canvas");n.width=1024,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,1024,256);const r=ta(s==="overcast"?99:42);if(s==="night"){for(let l=0;l<500;l++){const c=r()*.8+.1;i.fillStyle=`rgba(255,255,255,${c*.7})`,i.fillRect(r()*1024,r()*256*.75,1,1)}return oi(n)}const o=s==="overcast"?900:260;for(let l=0;l<o;l++){const c=r()*1024,h=Math.pow(r(),.8),u=20+h*(256*.82),d=(s==="overcast"?26:14)+r()*(s==="overcast"?60:34)*(.4+h),f=i.createRadialGradient(c,u,0,c,u,d),p=s==="overcast"?150+Math.floor(r()*60):235+Math.floor(r()*20),v=s==="overcast"?.22:.18+r()*.12;if(f.addColorStop(0,`rgba(${p},${p},${p+4},${v})`),f.addColorStop(1,`rgba(${p},${p},${p},0)`),i.fillStyle=f,!(s==="day"&&r()<.7&&l%6!==0)&&(i.fillRect(c-d,u-d,d*2,d*2),s==="day"))for(let m=0;m<7;m++){const g=c+(r()-.5)*d*2.4,_=u+(r()-.6)*d*.6,x=d*(.5+r()*.6),y=i.createRadialGradient(g,_,0,g,_,x);y.addColorStop(0,`rgba(255,255,255,${.35+r()*.2})`),y.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=y,i.fillRect(g-x,_-x,x*2,x*2)}}const a=oi(n);return a.wrapS=In,a}const Jf=[{name:"HOWZAT ARENA",bg:"#1d1d2b",fg:"#fbbf24",accent:"#f472b6"},{name:"ORBITAL",bg:"#101820",fg:"#5eead4",accent:"#5eead4"},{name:"SCANT",bg:"#0f3d7a",fg:"#ffffff",accent:"#ffcc33"},{name:"HOWZAT ARENA",bg:"#7c2d12",fg:"#fde68a",accent:"#fde68a"},{name:"ORBITAL",bg:"#0b6e4f",fg:"#ffffff",accent:"#a7f3d0"},{name:"SCANT",bg:"#c8102e",fg:"#fff6e0",accent:"#ffd166"},{name:"HOWZAT ARENA",bg:"#1b4f9c",fg:"#e0f2fe",accent:"#7dd3fc"},{name:"ORBITAL",bg:"#1d1d2b",fg:"#5eead4",accent:"#fbbf24"}];function Qf(){const s=document.createElement("canvas");s.width=2048,s.height=64;const e=s.getContext("2d"),t=s.width/Jf.length;return Jf.forEach((n,i)=>{const r=i*t,o=e.createLinearGradient(0,0,0,64);o.addColorStop(0,n.bg),o.addColorStop(1,SS(n.bg,.75)),e.fillStyle=o,e.fillRect(r,0,t,64),e.fillStyle=n.accent,e.fillRect(r+8,10,8,44),e.fillStyle=n.fg,e.font='bold 34px "Arial Black", Arial, sans-serif',e.textBaseline="middle",e.textAlign="center",e.fillText(n.name,r+t/2+6,34,t-36)}),oi(s)}function SS(s,e){return`#${new Ue(s).multiplyScalar(e).getHexString()}`}function wS(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");e.fillStyle="#3a4250",e.fillRect(0,0,64,64);for(let n=0;n<4;n++){const i=n*16;e.fillStyle="#2a303b",e.fillRect(0,i,64,5),e.fillStyle=n%2===0?"#5b6b85":"#56657d";for(let r=0;r<8;r++)e.fillRect(r*8+1,i+6,6,8)}const t=oi(s);return t.wrapS=In,t.wrapT=In,t}function TS(){const t=document.createElement("canvas");t.width=512,t.height=256;const n=t.getContext("2d"),i=["#e11d48","#2563eb","#f8fafc","#facc15","#16a34a","#f97316","#7c3aed","#0ea5e9"],r=["#f0c6a0","#c98e63","#8d5a38","#e0ac80","#5f3b24","#b97c52","#f3d2b0","#7a4a2e"],o=["#1b1512","#3b2a1e","#0f0d0c","#6b4a2b","#1b1512","#d6b370","#2b1d14","#111"];for(let l=0;l<2;l++)for(let c=0;c<8;c++){const h=c*64,u=l*128,d=h+64/2,f=l===1,p=u+(f?22:36);n.fillStyle=i[c],n.beginPath(),n.moveTo(d-17,p+30),n.quadraticCurveTo(d-19,p+70,d-15,p+92),n.lineTo(d+15,p+92),n.quadraticCurveTo(d+19,p+70,d+17,p+30),n.quadraticCurveTo(d,p+22,d-17,p+30),n.fill(),n.strokeStyle=i[c],n.lineWidth=9,n.lineCap="round",n.beginPath(),f?(n.moveTo(d-14,p+34),n.lineTo(d-24,p+6),n.lineTo(d-22,p-14),n.moveTo(d+14,p+34),n.lineTo(d+24,p+6),n.lineTo(d+22,p-14)):(n.moveTo(d-15,p+34),n.lineTo(d-19,p+62),n.lineTo(d-10,p+74),n.moveTo(d+15,p+34),n.lineTo(d+19,p+62),n.lineTo(d+10,p+74)),n.stroke(),n.fillStyle=r[c],n.beginPath(),f?(n.arc(d-22,p-17,5,0,Math.PI*2),n.arc(d+22,p-17,5,0,Math.PI*2)):(n.arc(d-9,p+75,4.5,0,Math.PI*2),n.arc(d+9,p+75,4.5,0,Math.PI*2)),n.fill(),n.fillRect(d-4,p+18,8,10),n.beginPath(),n.ellipse(d,p+8,11,13,0,0,Math.PI*2),n.fill(),n.fillStyle=o[c],n.beginPath(),n.ellipse(d,p+1,11.5,7.5,0,Math.PI,Math.PI*2),n.fill(),(c===2||c===6)&&(n.fillStyle=c===2?"#1d4ed8":"#dc2626",n.fillRect(d-12,p-6,24,6),n.fillRect(d-2,p-2,16,4)),f&&(c===1||c===5)&&(n.fillStyle="#e5e7eb",n.fillRect(d+21,u+2,2,22),n.fillStyle=c===1?"#f59e0b":"#10b981",n.fillRect(d+23,u+2,18,12)),f&&(n.fillStyle="#334155",n.fillRect(d-13,p+90,11,16),n.fillRect(d+2,p+90,11,16))}const a=oi(t);return a.generateMipmaps=!0,a}const ES=`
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
`,AS=`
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
`;class RS{constructor(e){N(this,"scene");N(this,"pitchMesh");N(this,"outfieldMat");N(this,"scoreGroup");N(this,"sightscreenMat",new ct({color:16053492,roughness:.9}));N(this,"hemiLight");N(this,"sunLight");N(this,"fillLight");N(this,"skyMat");N(this,"cloudMat");N(this,"floodHeadMat",new ct({color:14410990,roughness:.4,emissive:0}));N(this,"floodGlows",[]);N(this,"noiseTex",_S());N(this,"skyTextures",{});N(this,"appliedPitch",null);N(this,"appliedConditions",null);N(this,"crowdMesh",null);N(this,"crowdMat");N(this,"seatSlots",[]);N(this,"crowdSurgeUntil",0);N(this,"crowdSurgeStart",0);N(this,"waveStart",-1e9);N(this,"nextWaveAt",25e3);N(this,"scoreCanvas",document.createElement("canvas"));N(this,"scoreTex");N(this,"lastScoreText","");N(this,"strikerStumps",[]);N(this,"strikerBails",[]);N(this,"stumpTilt",[0,0,0]);N(this,"stumpTiltTarget",[0,0,0]);N(this,"stumpLean",[0,0,0]);N(this,"dustGroup",new gn);N(this,"dustSprites",[]);N(this,"dustMat");N(this,"dustTime",-1);N(this,"pitchMark");this.scene=e,this.crowdMat=new pi({uniforms:Bp.merge([ye.fog,{uMap:{value:TS()},uTime:{value:0},uSurge:{value:0},uWaveAngle:{value:0},uWaveOn:{value:0},uLight:{value:1},uDesat:{value:.35}}]),vertexShader:ES,fragmentShader:AS,fog:!0}),this.scoreCanvas.width=512,this.scoreCanvas.height=256,this.scoreTex=oi(this.scoreCanvas);const t=(()=>{const i=document.createElement("canvas");i.width=64,i.height=64;const r=i.getContext("2d"),o=r.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"rgba(255,255,255,0.9)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,64,64),oi(i)})();this.dustMat=new Yo({map:t,color:14271642,transparent:!0,depthWrite:!1});const n=new Bt({color:5914918,transparent:!0,opacity:.45,depthWrite:!1});this.pitchMark=new We(new ko(.05,14),n),this.pitchMark.rotation.x=-Math.PI/2,this.pitchMark.scale.set(1,1.6,1),this.pitchMark.visible=!1,this.scene.add(this.pitchMark),this.buildSky(),this.buildLights(),this.buildGround(),this.buildStumps(),this.buildStands(),this.buildBoundary(),this.buildFloodlights(),this.buildScreens(),this.buildDustPuff(),this.updateScoreboard("1.0",0,null)}buildSky(){this.skyMat=new pi({uniforms:{uTop:{value:new Ue(4163281)},uHorizon:{value:new Ue(13625077)},uSunDir:{value:new C(.4,.6,.5).normalize()},uSunColor:{value:new Ue(16773584)},uSunAmt:{value:1}},vertexShader:`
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
        }`,side:un,depthWrite:!1});const e=new We(new jt(500,32,16),this.skyMat);e.position.set(0,0,Ft),e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e),this.cloudMat=new Bt({transparent:!0,depthWrite:!1,fog:!1,side:un});const t=new We(new nn(420,420,230,48,1,!0),this.cloudMat);t.position.set(0,120,Ft),t.renderOrder=-9,t.frustumCulled=!1,this.scene.add(t)}buildLights(){this.hemiLight=new IM(14478591,4877114,1.1),this.scene.add(this.hemiLight),this.sunLight=new nu(16773852,2.6),this.sunLight.position.set(26,42,Ft+24),this.sunLight.target.position.set(0,0,6),this.scene.add(this.sunLight.target),this.sunLight.shadow.mapSize.set(2048,2048);const e=this.sunLight.shadow.camera;e.near=10,e.far=120,e.left=-21,e.right=21,e.top=26,e.bottom=-26,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.025,this.sunLight.shadow.radius=3,this.scene.add(this.sunLight),this.fillLight=new nu(15266047,0),this.fillLight.position.set(-30,40,Ft-30),this.fillLight.target.position.set(0,0,6),this.scene.add(this.fillLight.target),this.fillLight.shadow.mapSize.set(1024,1024);const t=this.fillLight.shadow.camera;t.near=10,t.far=120,t.left=-18,t.right=18,t.top=22,t.bottom=-22,this.fillLight.shadow.bias=-5e-4,this.fillLight.shadow.normalBias=.03,this.scene.add(this.fillLight)}setShadowMapSize(e){this.sunLight.shadow.mapSize.x!==e&&(this.sunLight.shadow.mapSize.set(e,e),this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null)}buildGround(){this.outfieldMat=new ct({color:4033082,roughness:.92,metalness:0});const e=this.noiseTex;this.outfieldMat.onBeforeCompile=f=>{f.uniforms.uNoise={value:e},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGPos;
uniform sampler2D uNoise;`).replace("#include <map_fragment>",`
          vec2 gp = vGPos.xz;
          float stripe = smoothstep(0.42, 0.5, fract(gp.x / 8.0)) - smoothstep(0.92, 1.0, fract(gp.x / 8.0));
          float cross = smoothstep(0.45, 0.5, fract((gp.y - ${Ft.toFixed(2)}) / 16.0)) * 0.25;
          vec3 n1 = texture2D(uNoise, gp * 0.31).rgb;
          vec3 n2 = texture2D(uNoise, gp * 0.021).rgb;
          float shade = mix(0.86, 1.08, clamp(stripe + cross * 0.2, 0.0, 1.0));
          shade *= 0.86 + 0.28 * n1.r;
          shade *= 0.9 + 0.2 * n2.g;
          diffuseColor.rgb *= shade;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 1.0, 0.82), (n2.b - 0.45) * 0.35);
          // the square: slightly drier, closer-mown grass around the pitch
          float sq = (1.0 - smoothstep(9.0, 12.0, abs(gp.x))) * (1.0 - smoothstep(12.0, 15.0, abs(gp.y - ${Ft.toFixed(2)})));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.04, 0.86), sq * 0.45);
          `)};const t=new We(new ko(80,72),this.outfieldMat);t.rotation.x=-Math.PI/2,t.scale.set(1,nl,1),t.position.set(0,0,Ft),t.receiveShadow=!0,this.scene.add(t);const n=new ct({roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.pitchMesh=new We(new Gn(Zi,ou-Al),n),this.pitchMesh.rotation.x=-Math.PI/2,this.pitchMesh.position.set(0,.008,(Al+ou)/2),this.pitchMesh.receiveShadow=!0,this.scene.add(this.pitchMesh);const i=[],r=3.66/2-Zi/2;for(const f of[0,Vt]){const p=f===0?1:-1;for(const v of[-1,1]){const m=new Gn(r,.05);m.rotateX(-Math.PI/2),m.translate(v*(Zi/2+r/2),.012,f+p*ar),i.push(m)}}const o=new We(Wn(i),new Bt({color:16119280,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));this.scene.add(o);const a=new ko(.18,10);a.rotateX(-Math.PI/2);const l=72,c=new _l(a,new Bt({color:15921902}),l),h=new Xe;let u=0;const d=27.4;for(let f=0;f<l;f++){const p=f/l*Math.PI*2,v=Math.cos(p)*d;let m=Math.sin(p)*d;m+=m>0?Vt:0,h.makeTranslation(v,.012,m),c.setMatrixAt(u++,h)}c.instanceMatrix.needsUpdate=!0,this.scene.add(c)}buildStumps(){const e=new nn(Fs,Fs,bn,12),t=new ct({color:15852221,roughness:.45}),n=new en(.0105,it-.03,2,8);n.rotateZ(Math.PI/2);const i=new ct({color:14201447,roughness:.45});for(const r of[0,Vt]){for(const o of[-it+Fs,0,it-Fs]){const a=new gn;a.position.set(o,0,r);const l=new We(e,t);l.position.y=bn/2,l.castShadow=!0,a.add(l),this.scene.add(a),r===0&&this.strikerStumps.push(a)}for(const o of[-it/2,it/2]){const a=new We(n,i);a.position.set(o,bn+.012,r),a.castShadow=!0,this.scene.add(a),r===0&&this.strikerBails.push({mesh:a,home:a.position.clone(),vel:new C,spin:new C,flying:!1})}}}oval(e,t,n,i=0){return n.set(Math.sin(e)*t,i,Ft+Math.cos(e)*t*nl)}buildStands(){const e=wS(),t=96,n=[{r0:77,r1:97,y0:1.2,y1:14,rows:24},{r0:99,r1:116,y0:17,y1:31,rows:20}],i=new fs({map:e}),r=new fs({color:2765117}),o=new fs({color:14015459,side:wn}),a=new C;for(const p of n){const v=[],m=[],g=[];for(let S=0;S<=t;S++){const T=S/t*Math.PI*2;this.oval(T,p.r0,a,p.y0),v.push(a.x,a.y,a.z),m.push(S/t*220,0),this.oval(T,p.r1,a,p.y1),v.push(a.x,a.y,a.z),m.push(S/t*220,p.rows/4)}for(let S=0;S<t;S++){const T=S*2;g.push(T,T+1,T+2,T+1,T+3,T+2)}const _=new Tt;_.setAttribute("position",new et(v,3)),_.setAttribute("uv",new et(m,2)),_.setIndex(g),_.computeVertexNormals();const x=new We(_,i);this.scene.add(x);const y=new We(this.ovalBand(p.r0-.05,p.y0-(p===n[0]?1.2:2.6),p.y0,t),r);this.scene.add(y);const E=ta(p.r0|0);for(let S=0;S<p.rows;S++){const T=(S+.5)/p.rows,L=p.r0+(p.r1-p.r0)*T,b=p.y0+(p.y1-p.y0)*T+.15,M=2*Math.PI*L*1.06,R=Math.floor(M/.62);for(let U=0;U<R;U++){const k=U/R*Math.PI*2+S%2*.004;Math.min(Math.abs(Math.atan2(Math.sin(k),Math.cos(k))),Math.abs(Math.atan2(Math.sin(k-Math.PI),Math.cos(k-Math.PI))))<.09||E()<.08||(this.oval(k,L,a,b),this.seatSlots.push({x:a.x,y:a.y,z:a.z,ang:k}))}}}const l=Qf();l.wrapS=In,l.repeat.set(6,1);const c=new We(this.ovalBand(98.2,14.4,16.6,t,!0),new Bt({map:l,side:wn,color:12895428}));this.scene.add(c),this.scene.add(new We(this.ovalBand(117,30,36,t),r));const h=[],u=[];for(let p=0;p<=t;p++){const v=p/t*Math.PI*2;this.oval(v,121,a,37.5),h.push(a.x,a.y,a.z),this.oval(v,92,a,41),h.push(a.x,a.y,a.z)}for(let p=0;p<t;p++){const v=p*2;u.push(v,v+1,v+2,v+1,v+3,v+2)}const d=new Tt;d.setAttribute("position",new et(h,3)),d.setIndex(u),d.computeVertexNormals(),this.scene.add(new We(d,o));const f=[];for(let p=0;p<32;p++){const v=p/32*Math.PI*2+.05;this.oval(v,118.5,a,0);const m=new nn(.45,.6,40,6);m.translate(a.x,20,a.z),f.push(m)}this.scene.add(new We(Wn(f),r))}ovalBand(e,t,n,i,r=!1){const o=[],a=[],l=[],c=new C;for(let u=0;u<=i;u++){const d=u/i*Math.PI*2;this.oval(d,e,c,t),o.push(c.x,c.y,c.z),this.oval(d,e,c,n),o.push(c.x,c.y,c.z),r?a.push(1-u/i,0,1-u/i,1):a.push(0,0,0,1)}for(let u=0;u<i;u++){const d=u*2;l.push(d,d+1,d+2,d+1,d+3,d+2)}const h=new Tt;return h.setAttribute("position",new et(o,3)),h.setAttribute("uv",new et(a,2)),h.setIndex(l),h.computeVertexNormals(),h}buildBoundary(){const e=new We(new fa(63,.09,6,160),new ct({color:16316658,roughness:.7}));e.rotation.x=Math.PI/2,e.scale.set(1,nl,1),e.position.set(0,.09,Ft),this.scene.add(e);const t=Qf();t.wrapS=In,t.repeat.set(9,1);const n=new We(this.ovalBand(66.5,0,.95,160,!0),new Bt({map:t,side:wn,color:12895428}));this.scene.add(n);const i=new We(this.ovalBand(66.9,0,1.05,80),new fs({color:1777447}));this.scene.add(i);for(const r of[-1,1]){const o=new gn,a=new We(new Hn(18,7.5,.35),this.sightscreenMat);a.position.y=4.4,o.add(a);const l=new fs({color:3817288});for(const c of[-7,0,7]){const h=new We(new Hn(.25,.8,.25),l);h.position.set(c,.4,0),o.add(h)}o.position.set(0,0,Ft+r*73*nl),this.scene.add(o)}}buildFloodlights(){const e=new fs({color:8095124}),t=(()=>{const a=document.createElement("canvas");a.width=128,a.height=128;const l=a.getContext("2d"),c=l.createRadialGradient(64,64,0,64,64,64);return c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.2,"rgba(255,250,235,0.55)"),c.addColorStop(1,"rgba(255,240,210,0)"),l.fillStyle=c,l.fillRect(0,0,128,128),oi(a)})(),n=(()=>{const a=document.createElement("canvas");a.width=128,a.height=64;const l=a.getContext("2d");l.fillStyle="#3b4250",l.fillRect(0,0,128,64);for(let c=0;c<4;c++)for(let h=0;h<8;h++)l.fillStyle="#f8fafc",l.beginPath(),l.arc(8+h*16,8+c*16,6,0,Math.PI*2),l.fill();return oi(a)})();this.floodHeadMat.map=n,this.floodHeadMat.emissiveMap=n;const i=[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75],r=new C,o=[];for(const a of i){this.oval(a,128,r);const l=new nn(.7,1.5,62,8);l.translate(r.x,31,r.z),o.push(l);const c=new We(new Hn(12,6,.8),this.floodHeadMat);c.position.set(r.x,63,r.z),c.lookAt(0,0,Ft),c.rotateX(-.12),this.scene.add(c);const h=new jo(new Yo({map:t,color:16774885,transparent:!0,depthWrite:!1,blending:uh,fog:!1}));h.position.set(r.x*.985,63,Ft+(r.z-Ft)*.985),h.scale.set(34,34,1),h.visible=!1,this.scene.add(h),this.floodGlows.push(h)}this.scene.add(new We(Wn(o),e))}buildScreens(){const e=new We(new Hn(30,15.5,1.2),new fs({color:1382431})),t=new We(new Gn(28,14),new Bt({map:this.scoreTex,fog:!1}));t.position.z=.62;const n=new gn;n.add(e,t),n.position.set(-34,33,Ft-112),n.lookAt(0,8,Ft),this.scoreGroup=n,this.scene.add(n)}setPortrait(e){this.scoreGroup&&(this.scoreGroup.position.set(e?0:-34,33,Ft-112),this.scoreGroup.lookAt(0,8,Ft))}updateScoreboard(e,t,n,i=null){const r=n===null?"--":`${n.toFixed(1)}s`,o=i===null?"--":`${i.toFixed(1)} km/h`,a=`${e}|${t}|${r}|${o}`;if(a===this.lastScoreText)return;this.lastScoreText=a;const l=this.scoreCanvas.getContext("2d"),c=512,h=256,u=l.createLinearGradient(0,0,0,h);u.addColorStop(0,"#0b1730"),u.addColorStop(1,"#050a16"),l.fillStyle=u,l.fillRect(0,0,c,h),l.fillStyle="#fbbf24",l.font="bold 34px Arial, sans-serif",l.textAlign="center",l.fillText("HOWZAT! THE UMPIRE'S CALL",c/2,46),l.fillStyle="rgba(255,255,255,0.12)",l.fillRect(24,62,c-48,2),l.textAlign="left",l.font="bold 30px Arial, sans-serif",l.fillStyle="#cbd5e1",l.font="bold 26px Arial, sans-serif",l.fillText("OVER",40,102),l.fillText("LAST BALL",40,144),l.fillText("UMPIRE PTS",40,186),l.fillText("DECISION",40,228),l.textAlign="right",l.font="bold 34px Arial, sans-serif",l.fillStyle="#ffffff",l.fillText(e,c-40,104),l.fillStyle="#fde68a",l.fillText(o,c-40,146),l.fillStyle="#4ade80",l.fillText(String(t),c-40,188),l.fillStyle=n!==null&&n<=2?"#f87171":"#38bdf8",l.fillText(r,c-40,230),this.scoreTex.needsUpdate=!0}buildCrowd(e){this.crowdMesh&&(this.scene.remove(this.crowdMesh),this.crowdMesh.geometry.dispose(),this.crowdMesh.dispose());const t=this.seatSlots,n=Math.min(e,t.length),i=new Gn(.62,1.24);i.translate(0,.5,0);const r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=new _l(i,this.crowdMat,n),c=new Mt,h=ta(1234),u=t.length/n,d=new Ue;for(let f=0;f<n;f++){const p=t[Math.floor(f*u+h()*(u-.001))];c.position.set(p.x,p.y,p.z),c.lookAt(0,p.y,Ft);const v=.92+h()*.16;c.scale.set(v,v,v),c.updateMatrix(),l.setMatrixAt(f,c.matrix),r[f]=Math.floor(h()*8),o[f]=h(),a[f]=p.ang;const m=.85+h()*.25;l.setColorAt(f,d.setRGB(m,m,m))}i.setAttribute("aVariant",new vr(r,1)),i.setAttribute("aPhase",new vr(o,1)),i.setAttribute("aAngle",new vr(a,1)),l.instanceMatrix.needsUpdate=!0,l.frustumCulled=!1,this.crowdMesh=l,this.scene.add(l)}triggerCrowdSurge(e){this.crowdSurgeStart=e,this.crowdSurgeUntil=e+2200}updateCrowd(e){const t=this.crowdMat.uniforms;t.uTime.value=e/1e3;let n=0;if(e<this.crowdSurgeUntil){const r=(e-this.crowdSurgeStart)/(this.crowdSurgeUntil-this.crowdSurgeStart);n=Math.min(1,r*6)*(1-Math.max(0,(r-.6)/.4))}t.uSurge.value=n,e>this.nextWaveAt&&(this.waveStart=e,this.nextWaveAt=e+25e3+e*7.3%2e4);const i=(e-this.waveStart)/9e3;i>=0&&i<=1?(t.uWaveOn.value=Math.min(1,i*8,(1-i)*8),t.uWaveAngle.value=i*Math.PI*2):t.uWaveOn.value=0}buildDustPuff(){for(let e=0;e<14;e++){const t=new jo(this.dustMat);t.scale.setScalar(.1),this.dustSprites.push(t),this.dustGroup.add(t)}this.dustGroup.visible=!1,this.scene.add(this.dustGroup)}triggerDustPuff(e){this.dustGroup.position.set(e.x,.02,e.z),this.dustGroup.visible=!0,this.dustTime=0}dislodgeStumps(e,t,n){const i=[-it+Fs,0,it-Fs];let r=0;for(let a=1;a<3;a++)Math.abs(i[a]-e)<Math.abs(i[r]-e)&&(r=a);const o=t<bn*.5?1:.75;for(let a=0;a<3;a++){const l=Math.abs(a-r);this.stumpTiltTarget[a]=n?l===0?.07:0:l===0?.62*o:l===1?.16:.04,this.stumpLean[a]=n?0:(i[a]-e)*1.2}this.strikerBails.forEach((a,l)=>{const c=Math.abs(a.home.x-e)<=Math.abs(this.strikerBails[1-l].home.x-e);n&&!c||(a.flying=!0,a.vel.set((a.home.x-e)*6+(l?.5:-.5),n?1.5:2.3+Math.random()*.5,-(n?1.2:2.6)),a.spin.set(8+Math.random()*6,Math.random()*4,10+Math.random()*8))})}updateStumps(e){for(let t=0;t<3;t++){const n=1-Math.exp(-e*14);this.stumpTilt[t]+=(this.stumpTiltTarget[t]-this.stumpTilt[t])*n,this.strikerStumps[t]?.rotation.set(-this.stumpTilt[t],0,this.stumpLean[t]*this.stumpTilt[t])}for(const t of this.strikerBails)t.flying&&(t.vel.y-=9.81*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.y+=t.spin.y*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.position.y<=.012&&(t.mesh.position.y=.012,t.vel.multiplyScalar(.35),t.vel.y=Math.abs(t.vel.y)*.25,t.spin.multiplyScalar(.4),t.vel.lengthSq()<.02&&(t.flying=!1,t.mesh.rotation.set(0,t.mesh.rotation.y,Math.PI/2*0))))}resetStumps(){for(let e=0;e<3;e++)this.stumpTilt[e]=this.stumpTiltTarget[e]=0,this.stumpLean[e]=0,this.strikerStumps[e]?.rotation.set(0,0,0);for(const e of this.strikerBails)e.flying=!1,e.mesh.position.copy(e.home),e.mesh.rotation.set(0,0,0)}showPitchMark(e){this.pitchMark.position.set(e.x,.007,e.z),this.pitchMark.visible=!0}hidePitchMark(){this.pitchMark.visible=!1}updateDust(e){if(this.dustTime<0)return;this.dustTime+=e;const t=.9;if(this.dustTime>t){this.dustGroup.visible=!1,this.dustTime=-1;return}const n=this.dustTime/t;this.dustMat.opacity=.55*(1-n)*Math.min(1,n*8);for(let i=0;i<this.dustSprites.length;i++){const r=i/this.dustSprites.length*Math.PI*2+i*.37,o=(.15+i%3*.08)*Math.sqrt(n)*1.4,a=this.dustSprites[i];a.position.set(Math.cos(r)*o,.05+n*(.18+i%4*.05),Math.sin(r)*o*1.3-n*.25),a.scale.setScalar(.12+n*.38)}}applyEnvironment(e,t,n,i,r=!1){if(this.appliedPitch!==t){const l=this.pitchMesh.material;l.map?.dispose();const c=bS(t);l.map=c,l.roughness=t==="bouncy"?.55:t==="green"?.85:.92,l.needsUpdate=!0,this.appliedPitch=t}if(this.sightscreenMat.color.setHex(n==="test"?16053488:1119256),this.appliedConditions!==e){let l=this.skyTextures[e];l||(l=MS(e),this.skyTextures[e]=l),this.cloudMat.map=l,this.cloudMat.needsUpdate=!0,this.appliedConditions=e}const o=this.skyMat.uniforms,a=this.crowdMat.uniforms;e==="day"?(o.uTop.value.setHex(5932984),o.uHorizon.value.setHex(14016744),o.uSunAmt.value=1,this.cloudMat.opacity=1,this.cloudMat.color.setHex(16777215),this.scene.fog=new Do(14016744,140,420),this.hemiLight.color.setHex(14871282),this.hemiLight.groundColor.setHex(5925714),this.hemiLight.intensity=1.05,this.sunLight.color.setHex(16774374),this.sunLight.intensity=2.5,this.sunLight.position.set(26,42,Ft+24),this.sunLight.castShadow=i,this.sunLight.shadow.radius=2.5,this.fillLight.intensity=0,this.fillLight.castShadow=!1,this.floodHeadMat.emissive.setHex(0),this.floodGlows.forEach(l=>l.visible=!1),this.outfieldMat.roughness=.92,this.outfieldMat.color.setHex(5603404),a.uLight.value=.95,a.uDesat.value=.45):e==="night"?(o.uTop.value.setHex(132107),o.uHorizon.value.setHex(1779008),o.uSunAmt.value=0,this.cloudMat.opacity=1,this.cloudMat.color.setHex(16777215),this.scene.fog=new Do(1317936,150,430),this.hemiLight.color.setHex(14412542),this.hemiLight.groundColor.setHex(4679746),this.hemiLight.intensity=1.25,this.sunLight.color.setHex(15857151),this.sunLight.intensity=1.35,this.sunLight.position.set(34,50,Ft+34),this.sunLight.castShadow=i,this.sunLight.shadow.radius=5,this.fillLight.color.setHex(15857151),this.fillLight.intensity=1.05,this.fillLight.position.set(-34,50,Ft-34),this.fillLight.castShadow=i&&r,this.fillLight.shadow.radius=5,this.floodHeadMat.emissive.setHex(16777215),this.floodHeadMat.emissiveIntensity=2.2,this.floodGlows.forEach(l=>l.visible=!0),this.outfieldMat.roughness=.58,this.outfieldMat.color.setHex(4161596),a.uLight.value=.72,a.uDesat.value=.3):(o.uTop.value.setHex(8226708),o.uHorizon.value.setHex(12107977),o.uSunAmt.value=0,this.cloudMat.opacity=1,this.cloudMat.color.setHex(15067115),this.scene.fog=new Do(11844806,110,380),this.hemiLight.color.setHex(15133682),this.hemiLight.groundColor.setHex(5599306),this.hemiLight.intensity=1.7,this.sunLight.color.setHex(15659767),this.sunLight.intensity=.9,this.sunLight.position.set(10,50,Ft+8),this.sunLight.castShadow=i,this.sunLight.shadow.radius=8,this.fillLight.intensity=0,this.fillLight.castShadow=!1,this.floodHeadMat.emissive.setHex(2236962),this.floodGlows.forEach(l=>l.visible=!1),this.outfieldMat.roughness=.95,this.outfieldMat.color.setHex(5076551),a.uLight.value=.82,a.uDesat.value=.45)}}class Rl{constructor(e,t,n,i){N(this,"canvas");N(this,"renderer");N(this,"scene");N(this,"camera");N(this,"qualityManager");N(this,"callbacks");N(this,"audio");N(this,"stadium");N(this,"players");N(this,"cameraCtrl");N(this,"replayVis");N(this,"ballMesh");N(this,"rafId",0);N(this,"isPaused",!1);N(this,"isContextLost",!1);N(this,"lastTimeMs",0);N(this,"phase","idle");N(this,"phaseElapsed",0);N(this,"runupDuration",1.6);N(this,"currentSim",null);N(this,"currentParams",null);N(this,"bounceTriggered",!1);N(this,"impactTriggered",!1);N(this,"appealTriggered",!1);N(this,"deadTriggered",!1);N(this,"lastFootstepAt",0);N(this,"replayDuration",2.6);N(this,"onReplayComplete");N(this,"currentConditions","day");N(this,"currentPitch","flat");N(this,"currentFormat","test");N(this,"tmpVec",new C);N(this,"ballTexRed",Rl.makeBallTexture("#9e1424","#f3e6c8"));N(this,"ballTexWhite",Rl.makeBallTexture("#f4f4ef","#1f2937"));N(this,"overView",!1);N(this,"holdReplayView",!1);N(this,"allowResultOrbit",!1);N(this,"draggingOrbit",!1);N(this,"orbitStarted",!1);N(this,"orbitPointerId",null);N(this,"orbitLastX",0);N(this,"orbitLastY",0);N(this,"orbitDownX",0);N(this,"orbitDownY",0);N(this,"orbitAzimuth",0);N(this,"orbitElevation",.12);N(this,"orbitDist",1);N(this,"orbitTarget",new C(0,1.3,.3));N(this,"handleOrbitPointerDown",e=>{this.phase!=="result"||!this.holdReplayView||!this.allowResultOrbit||this.overView||e.target?.closest("button, input, select, a, .hud-pill, .hud-top-actions, .bottom-actions")||(this.draggingOrbit=!0,this.orbitPointerId=e.pointerId,this.orbitDownX=e.clientX,this.orbitDownY=e.clientY,this.orbitLastX=e.clientX,this.orbitLastY=e.clientY)});N(this,"handleOrbitPointerMove",e=>{if(!this.draggingOrbit||e.pointerId!==this.orbitPointerId)return;if(this.phase!=="result"||!this.holdReplayView||!this.allowResultOrbit){this.draggingOrbit=!1,this.orbitPointerId=null;return}const t=e.clientX-this.orbitLastX,n=e.clientY-this.orbitLastY;this.orbitLastX=e.clientX,this.orbitLastY=e.clientY,this.orbitAzimuth-=t*.008,this.orbitElevation=Math.max(.04,Math.min(.72,this.orbitElevation+n*.005)),!this.orbitStarted&&Math.hypot(e.clientX-this.orbitDownX,e.clientY-this.orbitDownY)>4&&(this.orbitStarted=!0,this.callbacks.onResultOrbitStart?.())});N(this,"handleOrbitPointerUp",e=>{e.pointerId===this.orbitPointerId&&(this.draggingOrbit=!1,this.orbitPointerId=null)});N(this,"stumpsHit",!1);N(this,"replayVerdict",null);N(this,"bowlerFade",1);N(this,"tmpA",new C);N(this,"tmpB",new C);N(this,"loop",e=>{if(this.rafId=requestAnimationFrame(this.loop),this.isPaused||this.isContextLost||this.debugHold)return;const t=Math.min(.05,Math.max(1e-4,(e-this.lastTimeMs)/1e3));this.lastTimeMs=e,this.qualityManager.recordFrame(e),this.callbacks.onFpsUpdate(this.qualityManager.getFps(),this.qualityManager.getConfig().tier),this.update(t,e),this.renderer.render(this.scene,this.camera)});N(this,"handleResize",()=>{const e=window.innerWidth,t=window.innerHeight;if(e===0||t===0)return;const n=e/t;this.cameraCtrl?.setPortrait(n<1),this.stadium?.setPortrait(n<1),this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)});N(this,"handleVisibility",()=>{this.isPaused=document.hidden,this.isPaused||(this.lastTimeMs=performance.now())});N(this,"handleContextLost",e=>{e.preventDefault(),this.isContextLost=!0,this.callbacks.onContextLost(!0)});N(this,"handleContextRestored",()=>{this.isContextLost=!1,this.lastTimeMs=performance.now(),this.callbacks.onContextLost(!1)});N(this,"debugHold",!1);N(this,"debugCam",null);this.canvas=e,this.qualityManager=t,this.callbacks=n,this.audio=i,this.scene=new Ub,this.camera=new pn(46,1,.08,1100),this.camera.position.set(0,ol,Lo),this.initRenderer(),this.stadium=new RS(this.scene),this.players=new gS(this.scene),this.cameraCtrl=new KM(this.camera,this.players),this.replayVis=new xS(this.scene),this.buildBall(),this.applyQuality(this.qualityManager.getConfig()),this.applyMatchEnvironment("day","flat","test"),this.handleResize(),window.addEventListener("resize",this.handleResize),window.addEventListener("orientationchange",this.handleResize),window.addEventListener("pointerdown",this.handleOrbitPointerDown),window.addEventListener("pointermove",this.handleOrbitPointerMove),window.addEventListener("pointerup",this.handleOrbitPointerUp),window.addEventListener("pointercancel",this.handleOrbitPointerUp),document.addEventListener("visibilitychange",this.handleVisibility),this.canvas.addEventListener("webglcontextlost",this.handleContextLost,!1),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored,!1),this.lastTimeMs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}initRenderer(){const e=this.qualityManager.getConfig();try{this.renderer=new of({canvas:this.canvas,antialias:e.antialias,powerPreference:"high-performance"})}catch{this.renderer=new of({canvas:this.canvas,antialias:!1})}this.renderer.outputColorSpace=Nt,this.renderer.toneMapping=yp,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=e.shadowsEnabled,this.renderer.shadowMap.type=hh}applyQuality(e){const t=Math.min(window.devicePixelRatio||1,e.dprCap),n=this.renderer.shadowMap.enabled!==e.shadowsEnabled;this.renderer.setPixelRatio(t),this.renderer.shadowMap.enabled=e.shadowsEnabled,this.renderer.shadowMap.type=e.tier==="high"?hh:bu,this.stadium?.setShadowMapSize(e.shadowMapSize),this.stadium?.buildCrowd(Math.round(18e3*e.crowdMultiplier)),this.stadium?.applyEnvironment(this.currentConditions,this.currentPitch,this.currentFormat,e.shadowsEnabled,e.tier==="high"),this.players?.setShadowQuality(e.shadowsEnabled),n&&this.scene.traverse(i=>{const r=i.material;Array.isArray(r)?r.forEach(o=>o.needsUpdate=!0):r&&(r.needsUpdate=!0)}),this.handleResize()}applyMatchEnvironment(e,t,n){this.currentConditions=e,this.currentPitch=t,this.currentFormat=n;const i=this.qualityManager.getConfig();if(this.stadium.applyEnvironment(e,t,n,i.shadowsEnabled,i.tier==="high"),this.players.applyFormat(n),this.ballMesh){const r=this.ballMesh.material;r.map=n==="test"?this.ballTexRed:this.ballTexWhite,r.needsUpdate=!0}}setCameraView(e){this.holdReplayView=!1,this.resetOrbitDrag(),this.cameraCtrl.setView(e),this.players.setKeeperVisible(e!=="keeper")}setResultOrbitEnabled(e){this.allowResultOrbit=e,e||this.resetOrbitDrag()}updateScoreboard(e,t,n,i=null){this.stadium.updateScoreboard(e,t,n,i)}getCameraView(){return this.cameraCtrl.getView()}static makeBallTexture(e,t){const n=document.createElement("canvas");n.width=128,n.height=64;const i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,128,64),i.fillStyle="rgba(0,0,0,0.18)",i.fillRect(0,29,128,6),i.fillStyle=t;for(let o=0;o<128;o+=4)i.fillRect(o,28,2,2),i.fillRect(o+1,34,2,2);i.strokeStyle="rgba(0,0,0,0.15)",i.beginPath(),i.moveTo(32,0),i.lineTo(32,64),i.moveTo(96,0),i.lineTo(96,64),i.stroke();const r=new Xr(n);return r.colorSpace=Nt,r}buildBall(){const e=new jt(at,20,14),t=new ct({map:this.ballTexRed,roughness:.32,metalness:.05});this.ballMesh=new We(e,t),this.ballMesh.castShadow=!0,this.ballMesh.visible=!1,this.scene.add(this.ballMesh)}startDelivery(e,t){this.replayVis.hide(),this.currentParams=e,this.currentSim=t,this.phase="runup",this.phaseElapsed=0,this.runupDuration=e.bowler.isSpinner?1.6:2.6,this.bounceTriggered=!1,this.impactTriggered=!1,this.appealTriggered=!1,this.deadTriggered=!1,this.lastFootstepAt=0,this.ballMesh.visible=!0,this.stadium.hidePitchMark(),this.stadium.resetStumps(),this.holdReplayView=!1,this.overView=!1,this.resetOrbitDrag(),this.applyMatchEnvironment(e.conditions,e.pitch,e.format),this.players.resetForDelivery(e,t,this.runupDuration),this.players.setKeeperVisible(this.cameraCtrl.getView()!=="keeper")}showOverSummary(e){this.overView=!0,this.replayVis.showOver(e,this.currentParams?.batsmanHand??"right"),this.ballMesh.visible=!1,this.players.setEveryoneVisible(!1),this.stadium.resetStumps();const t=this.camera.aspect<1;this.camera.fov=t?46:22,this.camera.updateProjectionMatrix(),this.camera.position.set(0,t?4:3.4,Lo+(t?3.5:4)),this.camera.lookAt(0,t?.6:1.05,7.5)}abortToIdle(){this.clearOverSummary(),this.phase="idle",this.onReplayComplete=void 0,this.replayVis.hide(),this.ballMesh.visible=!1,this.holdReplayView=!1,this.players.setBatsmanOpacity(1)}clearOverSummary(){this.overView&&(this.overView=!1,this.replayVis.hide(),this.players.setEveryoneVisible(!0),this.holdReplayView=!1)}setPhase(e){this.phase=e}setPaused(e){this.isPaused=e,e||(this.lastTimeMs=performance.now())}startReplay(e,t){if(!this.currentSim||!this.currentParams){t();return}this.phase="replay",this.phaseElapsed=0,this.onReplayComplete=t,this.ballMesh.visible=!0,this.players.setKeeperVisible(!0),this.players.clearAppeal();const n=e.missesBody?"wide":"lbw";this.cameraCtrl.setReplayMode(n),this.replayVis.show(this.currentSim,e,this.currentParams.batsmanHand),this.replayVerdict=e,this.stumpsHit=!1,this.stadium.resetStumps(),this.replayDuration=Math.max(2,this.replayVis.endTime/.4+1.1),this.players.setBatsmanOpacity(n==="lbw"?.35:1)}sampleTrajectory(e,t,n){if(e.length===0)return;if(t<=e[0].t){n.set(e[0].pos.x,e[0].pos.y,e[0].pos.z);return}const i=e[e.length-1];if(t>=i.t){n.set(i.pos.x,i.pos.y,i.pos.z);return}let r=0,o=e.length-1;for(;o-r>1;){const h=r+o>>1;e[h].t<=t?r=h:o=h}const a=e[r],l=e[o],c=(t-a.t)/Math.max(1e-6,l.t-a.t);n.set(a.pos.x+c*(l.pos.x-a.pos.x),a.pos.y+c*(l.pos.y-a.pos.y),a.pos.z+c*(l.pos.z-a.pos.z))}update(e,t){if(this.phaseElapsed+=e,this.stadium.updateCrowd(t),this.stadium.updateDust(e),this.stadium.updateStumps(e),this.phase==="replay"&&this.currentSim){const i=Math.min(this.replayVis.endTime,this.phaseElapsed*.4);if(i<=this.currentSim.impactTime?this.sampleTrajectory(this.currentSim.samples,i,this.tmpVec):this.sampleTrajectory(this.currentSim.predictedSamples,i,this.tmpVec),this.ballMesh.position.copy(this.tmpVec),this.replayVis.setProgress(i,this.tmpVec.z),!this.stumpsHit&&this.replayVerdict&&!this.replayVerdict.missesBody&&i>=this.replayVis.endTime-.001&&this.replayVerdict.wickets!=="missing"&&(this.stumpsHit=!0,this.stadium.dislodgeStumps(this.currentSim.stumpsPos.x,this.currentSim.stumpsPos.y,this.replayVerdict.wickets==="umpires_call"),this.audio.playStumpsHit()),this.players.update(i),this.cameraCtrl.update(t,!0,Math.min(1,this.phaseElapsed*.4/Math.max(.1,this.replayVis.endTime)),e),this.updateBowlerClearance(e),this.phaseElapsed>=this.replayDuration){this.phase="result",this.holdReplayView=!0,this.stadium.resetStumps(),this.initResultOrbit();const r=this.onReplayComplete;this.onReplayComplete=void 0,r?.()}return}if(this.phase==="runup"&&this.currentParams){const i=Math.min(1,this.phaseElapsed/this.runupDuration);this.players.update(this.phaseElapsed-this.runupDuration),this.players.getBallInHand(this.tmpVec),this.ballMesh.position.copy(this.tmpVec);const r=this.currentParams.bowler.isSpinner?.28:.24-i*.08;if(this.phaseElapsed-this.lastFootstepAt>=r&&(this.lastFootstepAt=this.phaseElapsed,this.audio.playFootstep(!0)),i>=1){this.phase="delivery",this.phaseElapsed=0,this.ballMesh.visible=!0;const o=this.currentParams.releaseVel;this.audio.playRelease(this.currentParams.bowler.isSpinner,Math.hypot(o.x,o.y,o.z)*3.6)}}else if((this.phase==="delivery"||this.phase==="appeal"||this.phase==="decision")&&this.currentSim&&this.currentParams){const i=this.phaseElapsed;if(this.sampleTrajectory(this.currentSim.samples,i,this.tmpVec),this.ballMesh.position.copy(this.tmpVec),this.ballMesh.rotation.x-=e*(this.currentParams.spinRpm/60)*2,this.players.update(i),!this.bounceTriggered&&this.currentSim.bounceTime!==null&&this.currentSim.bouncePos!==null&&i>=this.currentSim.bounceTime){this.bounceTriggered=!0;const r=this.currentParams.releaseVel;this.audio.playPitchBounce(this.currentParams.pitch,Math.hypot(r.x,r.y,r.z)*3.6),this.stadium.showPitchMark(this.currentSim.bouncePos),this.currentParams.pitch==="dusty"&&this.stadium.triggerDustPuff(this.currentSim.bouncePos)}!this.impactTriggered&&i>=this.currentSim.impactTime&&(this.impactTriggered=!0,this.currentParams.missesBody||this.audio.playPadImpact(this.currentParams.hasEdge,this.currentParams.difficulty==="easy")),!this.appealTriggered&&i>=this.currentSim.impactTime+.15&&(this.appealTriggered=!0,this.phase="appeal",this.players.triggerAppeal(i,this.currentParams.appealIntensity),this.stadium.triggerCrowdSurge(t),this.audio.playHowzat(),this.callbacks.onAppeal(this.currentParams.appealIntensity)),!this.deadTriggered&&i>=this.currentSim.ballDeadTime&&(this.deadTriggered=!0,this.phase="decision",this.callbacks.onBallDead())}if(!this.overView){if(this.phase==="result"&&this.holdReplayView){if(this.allowResultOrbit&&this.orbitStarted){const i=Math.cos(this.orbitElevation)*this.orbitDist;this.camera.position.set(this.orbitTarget.x+Math.sin(this.orbitAzimuth)*i,this.orbitTarget.y+Math.sin(this.orbitElevation)*this.orbitDist,this.orbitTarget.z+Math.cos(this.orbitAzimuth)*i),this.camera.lookAt(this.orbitTarget)}return}this.cameraCtrl.update(t,!1,0,e),this.updateBowlerClearance(e)}}initResultOrbit(){const e=this.replayVerdict?.missesBody??!1;this.orbitTarget.set(0,e?.65:1.3,e?.2:.3);const t=this.camera.position.x-this.orbitTarget.x,n=this.camera.position.y-this.orbitTarget.y,i=this.camera.position.z-this.orbitTarget.z,r=Math.max(.5,Math.hypot(t,i));this.orbitDist=Math.max(1,Math.hypot(r,n)),this.orbitAzimuth=Math.atan2(t,i),this.orbitElevation=Math.max(.04,Math.min(.72,Math.atan2(n,r))),this.orbitStarted=!1,this.draggingOrbit=!1,this.orbitPointerId=null}resetOrbitDrag(){this.draggingOrbit=!1,this.orbitStarted=!1,this.orbitPointerId=null}updateBowlerClearance(e){let t=1;if((this.phase==="replay"||this.cameraCtrl.getView()==="fpv")&&this.players.bowlerVisible&&this.currentParams){const r=this.camera.position,o=this.players.getStrikerCentre(this.tmpA).sub(r),a=this.players.getBowlerChest(this.tmpB).sub(r),l=o.length(),c=a.length();if(c<1.2)t=.25;else if(c<l-1){const h=o.angleTo(a);h<.2&&(t=.3+.7*Math.max(0,(h-.1)/.1))}}const i=1-Math.exp(-e*10);this.bowlerFade+=(t-this.bowlerFade)*i,this.players.setBowlerOpacity(this.bowlerFade>.98?1:this.bowlerFade)}debugPause(e){this.debugHold=e,this.lastTimeMs=performance.now()}debugStep(e){const t=Math.max(1,Math.round(e*60));let n=performance.now();for(let i=0;i<t;i++)n+=1e3/60,this.update(1/60,n);if(this.debugCam){const i=this.debugCam;this.camera.position.set(i[0],i[1],i[2]),this.camera.lookAt(i[3],i[4],i[5]),this.camera.fov=i[6]??40,this.camera.updateProjectionMatrix(),this.players.setKeeperVisible(!0)}this.renderer.render(this.scene,this.camera)}debugCamera(e){this.debugCam=e}debugInfo(){const e=this.renderer.info;return{calls:e.render.calls,triangles:e.render.triangles,textures:e.memory.textures,geometries:e.memory.geometries,phase:this.phase}}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),window.removeEventListener("orientationchange",this.handleResize),document.removeEventListener("visibilitychange",this.handleVisibility),this.canvas.removeEventListener("webglcontextlost",this.handleContextLost),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.renderer.dispose()}}const CS={low:{tier:"low",dprCap:1.15,shadowsEnabled:!1,shadowMapSize:512,antialias:!0,crowdMultiplier:.25,postProcessing:!1},medium:{tier:"medium",dprCap:1.65,shadowsEnabled:!0,shadowMapSize:1024,antialias:!0,crowdMultiplier:.7,postProcessing:!1},high:{tier:"high",dprCap:2,shadowsEnabled:!0,shadowMapSize:2048,antialias:!0,crowdMultiplier:1,postProcessing:!0}};class LS{constructor(e="auto",t){N(this,"setting","auto");N(this,"activeTier");N(this,"onTierChange");N(this,"frameCount",0);N(this,"lastSampleTime",0);N(this,"currentFps",60);N(this,"lowFpsSeconds",0);this.setting=e,this.onTierChange=t,this.activeTier=e==="auto"?this.detectInitialTier():e}detectInitialTier(){if(typeof navigator>"u")return"high";const e=navigator.userAgent,t=/Android/i.test(e),n=/iPhone|iPad|iPod/i.test(e),i=navigator.hardwareConcurrency||4,r=typeof window<"u"&&window.devicePixelRatio||1;return t||n?i>=8&&r>=2.5||n&&i>=6&&r>=3?"high":t||i>=4?"medium":"low":i>=4?"high":"medium"}setSetting(e){this.setting=e;const t=e==="auto"?this.detectInitialTier():e;t!==this.activeTier&&(this.activeTier=t,this.lowFpsSeconds=0,this.onTierChange?.(this.getConfig()))}getSetting(){return this.setting}getConfig(){return CS[this.activeTier]}getFps(){return this.currentFps}recordFrame(e){if(this.lastSampleTime===0){this.lastSampleTime=e;return}this.frameCount++;const t=e-this.lastSampleTime;t>=1e3&&(this.currentFps=Math.round(this.frameCount*1e3/t),this.frameCount=0,this.lastSampleTime=e,this.setting==="auto"&&(this.currentFps<35?(this.lowFpsSeconds++,this.lowFpsSeconds>=3&&(this.stepDown(),this.lowFpsSeconds=0)):this.lowFpsSeconds=0))}stepDown(){this.activeTier==="high"?(this.activeTier="medium",this.onTierChange?.(this.getConfig())):this.activeTier==="medium"&&(this.activeTier="low",this.onTierChange?.(this.getConfig()))}}const PS="modulepreload",IS=function(s){return"/"+s},ep={},Hu=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=o(t.map(c=>{if(c=IS(c),c in ep)return;ep[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":PS,h||(d.as="script"),d.crossOrigin="",d.href=c,l&&d.setAttribute("nonce",l),document.head.appendChild(d),h)return new Promise((f,p)=>{d.addEventListener("load",f),d.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const DS=s=>{const e=new Map;e.set("web",{name:"web"});const t=s.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},n=(r,o)=>{t.platforms.set(r,o)},i=r=>{t.platforms.has(r)&&(t.currentPlatform=t.platforms.get(r))};return t.addPlatform=n,t.setPlatform=i,t},NS=s=>s.CapacitorPlatforms=DS(s),Em=NS(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Em.addPlatform;Em.setPlatform;var kr;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(kr||(kr={}));class oh extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}}const US=s=>{var e,t;return s?.androidBridge?"android":!((t=(e=s?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},kS=s=>{var e,t,n,i,r;const o=s.CapacitorCustomPlatform||null,a=s.Capacitor||{},l=a.Plugins=a.Plugins||{},c=s.CapacitorPlatforms,h=()=>o!==null?o.name:US(s),u=((e=c?.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||h,d=()=>u()!=="web",f=((t=c?.currentPlatform)===null||t===void 0?void 0:t.isNativePlatform)||d,p=T=>{const L=y.get(T);return!!(L?.platforms.has(u())||g(T))},v=((n=c?.currentPlatform)===null||n===void 0?void 0:n.isPluginAvailable)||p,m=T=>{var L;return(L=a.PluginHeaders)===null||L===void 0?void 0:L.find(b=>b.name===T)},g=((i=c?.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||m,_=T=>s.console.error(T),x=(T,L,b)=>Promise.reject(`${b} does not have an implementation of "${L}".`),y=new Map,E=(T,L={})=>{const b=y.get(T);if(b)return console.warn(`Capacitor plugin "${T}" already registered. Cannot register plugins twice.`),b.proxy;const M=u(),R=g(T);let U;const k=async()=>(!U&&M in L?U=typeof L[M]=="function"?U=await L[M]():U=L[M]:o!==null&&!U&&"web"in L&&(U=typeof L.web=="function"?U=await L.web():U=L.web),U),O=(q,se)=>{var be,$e;if(R){const Y=R?.methods.find(ee=>se===ee.name);if(Y)return Y.rtype==="promise"?ee=>a.nativePromise(T,se.toString(),ee):(ee,xe)=>a.nativeCallback(T,se.toString(),ee,xe);if(q)return(be=q[se])===null||be===void 0?void 0:be.bind(q)}else{if(q)return($e=q[se])===null||$e===void 0?void 0:$e.bind(q);throw new oh(`"${T}" plugin is not implemented on ${M}`,kr.Unimplemented)}},X=q=>{let se;const be=(...$e)=>{const Y=k().then(ee=>{const xe=O(ee,q);if(xe){const ae=xe(...$e);return se=ae?.remove,ae}else throw new oh(`"${T}.${q}()" is not implemented on ${M}`,kr.Unimplemented)});return q==="addListener"&&(Y.remove=async()=>se()),Y};return be.toString=()=>`${q.toString()}() { [capacitor code] }`,Object.defineProperty(be,"name",{value:q,writable:!1,configurable:!1}),be},H=X("addListener"),Z=X("removeListener"),G=(q,se)=>{const be=H({eventName:q},se),$e=async()=>{const ee=await be;Z({eventName:q,callbackId:ee},se)},Y=new Promise(ee=>be.then(()=>ee({remove:$e})));return Y.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await $e()},Y},re=new Proxy({},{get(q,se){switch(se){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return R?G:H;case"removeListener":return Z;default:return X(se)}}});return l[T]=re,y.set(T,{name:T,proxy:re,platforms:new Set([...Object.keys(L),...R?[M]:[]])}),re},S=((r=c?.currentPlatform)===null||r===void 0?void 0:r.registerPlugin)||E;return a.convertFileSrc||(a.convertFileSrc=T=>T),a.getPlatform=u,a.handleError=_,a.isNativePlatform=f,a.isPluginAvailable=v,a.pluginMethodNoop=x,a.registerPlugin=S,a.Exception=oh,a.DEBUG=!!a.DEBUG,a.isLoggingEnabled=!!a.isLoggingEnabled,a.platform=a.getPlatform(),a.isNative=a.isNativePlatform(),a},OS=s=>s.Capacitor=kS(s),hi=OS(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Zr=hi.registerPlugin;hi.Plugins;class Am{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e);const o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){const i=this.listeners[e];if(!i){if(n){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}i.forEach(r=>r(t))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:n=>{this.notifyListeners(t,n)}}}unimplemented(e="not implemented"){return new hi.Exception(e,kr.Unimplemented)}unavailable(e="not available"){return new hi.Exception(e,kr.Unavailable)}async removeListener(e,t){const n=this.listeners[e];if(!n)return;const i=n.indexOf(t);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(n=>{this.notifyListeners(e,n)}))}}const tp=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),np=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class FS extends Am{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(n=>{if(n.length<=0)return;let[i,r]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=np(i).trim(),r=np(r).trim(),t[i]=r}),t}async setCookie(e){try{const t=tp(e.key),n=tp(e.value),i=`; expires=${(e.expires||"").replace("expires=","")}`,r=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${n||""}${i}; path=${r}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Zr("CapacitorCookies",{web:()=>new FS});const BS=async s=>new Promise((e,t)=>{const n=new FileReader;n.onload=()=>{const i=n.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>t(i),n.readAsDataURL(s)}),zS=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,r,o)=>(i[r]=s[e[o]],i),{})},VS=(s,e=!0)=>s?Object.entries(s).reduce((n,i)=>{const[r,o]=i;let a,l;return Array.isArray(o)?(l="",o.forEach(c=>{a=e?encodeURIComponent(c):c,l+=`${r}=${a}&`}),l.slice(0,-1)):(a=e?encodeURIComponent(o):o,l=`${r}=${a}`),`${n}&${l}`},"").substr(1):null,HS=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),i=zS(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[o,a]of Object.entries(s.data||{}))r.set(o,a);t.body=r.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const r=new FormData;if(s.data instanceof FormData)s.data.forEach((a,l)=>{r.append(l,a)});else for(const a of Object.keys(s.data))r.append(a,s.data[a]);t.body=r;const o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class GS extends Am{async request(e){const t=HS(e,e.webFetchExtra),n=VS(e.params,e.shouldEncodeUrlParams),i=n?`${e.url}?${n}`:e.url,r=await fetch(i,t),o=r.headers.get("content-type")||"";let{responseType:a="text"}=r.ok?e:{};o.includes("application/json")&&(a="json");let l,c;switch(a){case"arraybuffer":case"blob":c=await r.blob(),l=await BS(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const h={};return r.headers.forEach((u,d)=>{h[d]=u}),{data:l,headers:h,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Zr("CapacitorHttp",{web:()=>new GS});const ah=Zr("App",{web:()=>Hu(()=>import("./web-B-JBTQs1.js"),[]).then(s=>new s.AppWeb)});var ip;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(ip||(ip={}));var sp;(function(s){s.None="NONE",s.Slide="SLIDE",s.Fade="FADE"})(sp||(sp={}));const rp=Zr("StatusBar"),op=Zr("KeepAwake",{web:()=>Hu(()=>import("./web-D0BQUBP0.js"),[]).then(s=>new s.KeepAwakeWeb)});class Cl{static isNative(){return hi.isNativePlatform()}static async init(e){if(this.isNative()){try{await rp.hide()}catch{}await ah.addListener("backButton",()=>{e.onBackButton()}),await ah.addListener("appStateChange",({isActive:t})=>{t?(rp.hide().catch(()=>{}),e.onResume()):e.onPause()})}}static async setKeepAwake(e){if(this.isNative())try{e?await op.keepAwake():await op.allowSleep()}catch{}}static async exitApp(){this.isNative()&&await ah.exitApp()}}const Gu=Zr("Preferences",{web:()=>Hu(()=>import("./web-WS6dyyP5.js"),[]).then(s=>new s.PreferencesWeb)}),WS={},Wu="howzat_jwt",Rm=(WS?.VITE_API_BASE_URL||"").replace(/\/+$/,"");let Vo=null;function $S(){return Rm}async function Cm(){if(!hi.isNativePlatform())return null;if(Vo)return Vo;const{value:s}=await Gu.get({key:Wu});return Vo=s,s}async function ap(s){!hi.isNativePlatform()||!s||(Vo=s,await Gu.set({key:Wu,value:s}))}async function XS(){Vo=null,hi.isNativePlatform()&&await Gu.remove({key:Wu})}async function kn(s,e){const t={"Content-Type":"application/json",...e?.headers||{}};if(hi.isNativePlatform()){const r=await Cm();r&&(t.Authorization=`Bearer ${r}`)}let n;try{n=await fetch(`${Rm}${s}`,{credentials:hi.isNativePlatform()?"omit":"include",...e,headers:t})}catch{throw new Error("Can't reach the HOWZAT server. Check your connection, or play as Guest.")}const i=await n.json().catch(()=>null);if(i===null&&!n.ok)throw new Error("Can't reach the HOWZAT server. Make sure it is running (npm run dev:server), or play as Guest.");if(!n.ok)throw new Error(i.error||`Request failed (${n.status})`);return i??{}}function $u(s){const e=Date.parse(s);return Number.isFinite(e)?Math.max(0,Math.floor((Date.now()-e)/864e5)):0}function Lm(s,e,t){if(!s)return"";const n=s.rank!==null?`#${s.rank}`:"Outside Top 10",i=e==="all"?` · ${$u(s.entry.createdAt)}d ago`:"";return`<div class="my-best-banner">Your Best (${t}): <strong>${n}</strong> · Streak <strong>${s.entry.streak}</strong> · <strong>${s.entry.points}</strong> pts${i}</div>`}const cn={me:()=>kn("/api/auth/me"),login:async(s,e)=>{const t=await kn("/api/auth/login",{method:"POST",body:JSON.stringify({email:s,password:e})});return await ap(t.token),t},signup:async(s,e,t)=>{const n=await kn("/api/auth/signup",{method:"POST",body:JSON.stringify({name:s,email:e,password:t})});return await ap(n.token),n},logout:async()=>(await XS(),kn("/api/auth/logout",{method:"POST"})),getCareer:()=>kn("/api/career"),saveCareer:s=>kn("/api/career",{method:"PUT",body:JSON.stringify(s)}),getStats:()=>kn("/api/stats"),recordBallStat:s=>kn("/api/stats/ball",{method:"POST",body:JSON.stringify(s)}),submitStreak:s=>kn("/api/stats/streak",{method:"POST",body:JSON.stringify({...s,clientId:Ll()})}),getStreakLeaderboard:(s="daily",e="green")=>kn(`/api/stats/leaderboard?period=${s}&pitch=${encodeURIComponent(e)}&clientId=${encodeURIComponent(Ll())}`),getDailyLeaderboard:(s,e)=>kn(`/api/stats/daily?dateKey=${encodeURIComponent(s)}&clientId=${encodeURIComponent(e)}`),submitDailyCompletion:s=>kn("/api/stats/daily",{method:"POST",body:JSON.stringify(s)})};function Ll(){const s="howzat_client_id";let e=localStorage.getItem(s);return e||(e=typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`c-${Date.now()}-${Math.random().toString(36).slice(2,10)}`,localStorage.setItem(s,e)),e}class qS{constructor(e){N(this,"ws",null);N(this,"onMessage");this.onMessage=e}async connect(){let e;if(hi.isNativePlatform()){const n=$S().replace(/^https:\/\//i,"wss://").replace(/^http:\/\//i,"ws://"),i=await Cm();e=`${n}/ws${i?`?token=${encodeURIComponent(i)}`:""}`}else e=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws`;return new Promise((t,n)=>{this.ws=new WebSocket(e),this.ws.onopen=()=>t(),this.ws.onerror=()=>n(new Error("WebSocket connection failed")),this.ws.onmessage=i=>{try{this.onMessage(JSON.parse(i.data))}catch{}},this.ws.onclose=()=>{this.onMessage({type:"disconnected"})}})}isConnected(){return this.ws!==null&&this.ws.readyState===WebSocket.OPEN}send(e){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}joinRandom(e){this.send({type:"join_random",playerName:e})}cancelRandom(){this.send({type:"cancel_random"})}createRoom(e,t,n){this.send({type:"create_room",settings:e,playerName:t,code:n})}joinRoom(e,t){this.send({type:"join_room",code:e,playerName:t})}startRoom(){this.send({type:"start_room"})}rematch(){this.send({type:"rematch"})}sendDecision(e,t,n){this.send({type:"decision",ballIndex:e,decision:t,decisionTime:n})}sendReadyNext(e){this.send({type:"ready_next",ballIndex:e})}close(){this.ws?.close(),this.ws=null}}function KS(s=new Date){const e=s.getTime()+198e5;return new Date(e).toISOString().slice(0,10)}function lp(s){const[e,t,n]=s.split("-").map(Number);return new Date(Date.UTC(e,t-1,n-1)).toISOString().slice(0,10)}function YS(s){const e=new Date(s);if(Number.isNaN(e.getTime()))return"";const t=new Date(e.getTime()+5.5*36e5);let n=t.getUTCHours();const i=String(t.getUTCMinutes()).padStart(2,"0"),r=n>=12?"PM":"AM";return n=n%12||12,`${n}:${i} ${r}`}function jS(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function St(s,e){return e[Math.floor(s()*e.length)]}function ZS(s=KS()){const e=jS(s),t=Ps(Xn(e,99)),n=[()=>{const c=St(t,[12,15]),h=c===12?St(t,[50,55,60]):St(t,[65,70,75]),u=St(t,[4,5]);return{title:"Spin Trap",description:`Score ${h}+ pts in ${c} balls on a Day ${u} Dusty pitch (Old ball · Spinners only · Max 2 wrong)`,conditions:"night",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"spin",streakMode:!1,maxBalls:c,maxWrong:2,testDay:u,ballAge:"old",goalType:"points",goalValue:h}},()=>{const c=St(t,[10,12,14]);return{title:"Seam Sudden Death",description:`Reach a Streak of ${c} on a Day 1 Green pitch (New ball · Overcast · Seamers only · No lives)`,conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!0,maxBalls:30,drsLivesEnabled:!1,testDay:1,ballAge:"new",goalType:"streak",goalValue:c}},()=>{const c=St(t,[40,45,50]);return{title:"2-Second Blitz",description:`Score ${c}+ pts in 12 balls with a 2.0s timer from Ball 1 (Bouncy · Day)`,conditions:"day",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,decisionLimitSec:2,goalType:"points",goalValue:c}},()=>{const c=St(t,[13,15,17]);return{title:"DRS Lifeline",description:`Reach a Streak of ${c} on a Flat pitch with DRS Lives unlocked from Ball 1`,conditions:"day",pitch:"flat",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!0,maxBalls:30,drsLivesEnabled:!0,goalType:"streak",goalValue:c}},()=>({title:"Perfect Over",description:"Judge all 6 balls correctly in 1 Over (Overcast · Green · 0 mistakes)",conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"all",streakMode:!1,maxBalls:6,maxWrong:0,goalType:"correct",goalValue:6}),()=>{const c=St(t,[15,18]),h=c===15?St(t,[65,70]):St(t,[75,80,85]);return{title:"Night Eagle Eye",description:`Score ${h}+ pts in ${c} balls under floodlights (Bouncy · Night · LBW & Wides)`,conditions:"night",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:c,goalType:"points",goalValue:h}},()=>{const c=St(t,[50,55,60]);return{title:"Keeper's Eye",description:`Score ${c}+ pts in 12 balls locked to Keeper View (Dusty · Spinners only · Max 2 wrong)`,conditions:"day",pitch:"dusty",format:"limited",callMode:"lbw_wides",bowlerFilter:"spin",streakMode:!1,maxBalls:12,cameraLock:"keeper",maxWrong:2,goalType:"points",goalValue:c}},()=>{const c=St(t,[1,2]);return{title:"Broadcast Booth",description:`Get ${12-c}+ correct in 12 balls locked to Broadcast View (Bouncy · Max ${c} wrong)`,conditions:"day",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,cameraLock:"broadcast",maxWrong:c,goalType:"correct",goalValue:12-c}},()=>{const c=St(t,[10,12]);return{title:"Umpire's Stand",description:`Reach a Streak of ${c} locked to Umpire FPV (Day 1 Green · New ball · No lives)`,conditions:"day",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!0,maxBalls:30,cameraLock:"fpv",drsLivesEnabled:!1,testDay:1,ballAge:"new",goalType:"streak",goalValue:c}},()=>{const c=St(t,[45,50,55]);return{title:"TV Umpire Blitz",description:`Score ${c}+ pts in 12 balls with a 2.5s timer in Broadcast View (Flat · Night)`,conditions:"night",pitch:"flat",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,decisionLimitSec:2.5,cameraLock:"broadcast",goalType:"points",goalValue:c}},()=>{const c=St(t,[11,13,15]),h=St(t,[4,5]);return{title:"Keeper's Stump Mic",description:`Reach a Streak of ${c} in Keeper View on Day ${h} Dusty pitch (Old ball · Spinners · DRS Lives from Ball 1)`,conditions:"overcast",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"spin",streakMode:!0,maxBalls:30,cameraLock:"keeper",drsLivesEnabled:!0,testDay:h,ballAge:"old",goalType:"streak",goalValue:c}},()=>({title:"Deadeye 2.0",description:"Get 8+ correct in 9 balls with a 2.0s timer in Umpire FPV (Flat · Seamers · Max 1 wrong)",conditions:"day",pitch:"flat",format:"limited",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!1,maxBalls:9,decisionLimitSec:2,cameraLock:"fpv",maxWrong:1,goalType:"correct",goalValue:8}),()=>{const c=St(t,[1,2]);return{title:"Floodlight Survival",description:`Get ${12-c}+ correct in 12 balls under lights (Green · Night · Max ${c} wrong)`,conditions:"night",pitch:"green",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,maxWrong:c,goalType:"correct",goalValue:12-c}},()=>{const c=St(t,[12,15]),h=c===12?St(t,[55,60]):St(t,[70,75]);return{title:"Bouncer Barrage",description:`Score ${h}+ pts in ${c} balls vs Seamers on a Bouncy pitch (Overcast · Max 2 wrong)`,conditions:"overcast",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"seam",streakMode:!1,maxBalls:c,maxWrong:2,goalType:"points",goalValue:h}},()=>{const c=St(t,[12,14,16]),h=St(t,[3,4]);return{title:"Floodlight Lifeline",description:`Reach a Streak of ${c} on Day ${h} Dusty pitch at Night (2.5s timer · DRS Lives from Ball 1)`,conditions:"night",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!0,maxBalls:30,decisionLimitSec:2.5,drsLivesEnabled:!0,testDay:h,ballAge:"semi",goalType:"streak",goalValue:c}},()=>{const c=St(t,[50,55,60]);return{title:"Day 5 Flat Grind",description:`Score ${c}+ pts in 12 balls on a Day 5 Flat pitch (Old ball · Very little swing · Max 2 wrong)`,conditions:"day",pitch:"flat",format:"test",callMode:"lbw_only",bowlerFilter:"all",streakMode:!1,maxBalls:12,maxWrong:2,testDay:5,ballAge:"old",goalType:"points",goalValue:c}},()=>{const c=St(t,[7,8]);return{title:"Reflex Gauntlet",description:`Make ${c}+ Fast Calls (<= 2.0s) in 12 balls (Bouncy · Day · LBW & Wides)`,conditions:"day",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,goalType:"fastCalls",goalValue:c}},()=>{const c=St(t,[22,24,26]);return{title:"Super Over Shootout",description:`Score ${c}+ pts in 1 Over (6 balls) with a 2.0s timer & 0 mistakes (Day 1 Green · New ball)`,conditions:"overcast",pitch:"green",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:6,decisionLimitSec:2,maxWrong:0,testDay:1,ballAge:"new",goalType:"points",goalValue:c}},()=>({title:"No-Mercy DRS",description:"Get 10+ correct in 12 balls on a Day 3 Dusty pitch — any overturned DRS fails immediately",conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"all",streakMode:!1,maxBalls:12,testDay:3,ballAge:"semi",failOnOverturnedDrs:!0,goalType:"correct",goalValue:10}),()=>{const c=St(t,[50,55,60]);return{title:"Left-Arm Rough",description:`Score ${c}+ pts in 12 balls vs Left-Arm bowlers on Day 5 Dusty pitch (Old ball · Max 2 wrong)`,conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"all",bowlerArmFilter:"left",streakMode:!1,maxBalls:12,maxWrong:2,testDay:5,ballAge:"old",goalType:"points",goalValue:c}},()=>{const c=St(t,[6,7]);return{title:"Keeper Reflex Blitz",description:`Make ${c}+ Fast Calls (<= 2.0s) in 10 balls locked to Keeper View (Max 2 wrong)`,conditions:"night",pitch:"dusty",format:"limited",callMode:"lbw_wides",bowlerFilter:"spin",streakMode:!1,maxBalls:10,cameraLock:"keeper",maxWrong:2,goalType:"fastCalls",goalValue:c}},()=>({title:"Broadcast Zero-Error",description:"Judge all 9 balls correctly in Broadcast View (Day 2 Flat · 0 wrong · No overturned DRS)",conditions:"day",pitch:"flat",format:"test",callMode:"lbw_only",bowlerFilter:"all",streakMode:!1,maxBalls:9,cameraLock:"broadcast",maxWrong:0,testDay:2,ballAge:"semi",failOnOverturnedDrs:!0,goalType:"correct",goalValue:9})],i=[n[17],n[19],n[16],n[18],n[20],n[21],()=>({title:"Ashes Morning Session",description:"Reach a Streak of 14 on Day 1 Green pitch (New ball · Overcast · Umpire FPV · No lives)",conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_only",bowlerFilter:"seam",streakMode:!0,maxBalls:30,cameraLock:"fpv",drsLivesEnabled:!1,testDay:1,ballAge:"new",goalType:"streak",goalValue:14}),()=>({title:"Day 5 Rank Turner",description:"Get 11+ correct in 12 balls on Day 5 Dusty pitch (Old ball · Spinners · Keeper View · Max 1 wrong)",conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"spin",streakMode:!1,maxBalls:12,cameraLock:"keeper",maxWrong:1,testDay:5,ballAge:"old",goalType:"correct",goalValue:11}),()=>({title:"Lightning TV Umpire",description:"Make 8+ Fast Calls (<= 2.0s) in 12 balls in Broadcast View (Night · LBW & Wides · Max 2 wrong)",conditions:"night",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,cameraLock:"broadcast",maxWrong:2,goalType:"fastCalls",goalValue:8}),()=>({title:"Right-Arm Swing Clinic",description:"Score 60+ pts in 12 balls vs Right-Arm Seamers (Day 1 Green · New ball · Overcast · Max 2 wrong)",conditions:"overcast",pitch:"green",format:"test",callMode:"lbw_wides",bowlerFilter:"seam",bowlerArmFilter:"right",streakMode:!1,maxBalls:12,maxWrong:2,testDay:1,ballAge:"new",goalType:"points",goalValue:60}),()=>({title:"Midnight Sudden Death",description:"Reach a Streak of 15 at Night with 2.0s timer & no DRS Lives (Bouncy · All bowlers)",conditions:"night",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!0,maxBalls:30,decisionLimitSec:2,drsLivesEnabled:!1,goalType:"streak",goalValue:15}),()=>({title:"DRS Lifeline Marathon",description:"Reach a Streak of 18 on Day 4 Dusty pitch with DRS Lives from Ball 1 (Old ball · No overturned DRS)",conditions:"day",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!0,maxBalls:30,drsLivesEnabled:!0,failOnOverturnedDrs:!0,testDay:4,ballAge:"old",goalType:"streak",goalValue:18}),()=>({title:"Left-Arm Spin Trap",description:"Get 10+ correct in 12 balls vs Left-Arm Spinners on Day 5 Dusty (Old ball · Keeper View)",conditions:"overcast",pitch:"dusty",format:"test",callMode:"lbw_only",bowlerFilter:"spin",bowlerArmFilter:"left",streakMode:!1,maxBalls:12,cameraLock:"keeper",maxWrong:2,testDay:5,ballAge:"old",goalType:"correct",goalValue:10}),()=>({title:"Zero-Tolerance Over",description:"Score 28+ pts in 6 balls with 2.0s timer, 0 mistakes & no overturned DRS (Umpire FPV)",conditions:"night",pitch:"bouncy",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:6,decisionLimitSec:2,cameraLock:"fpv",maxWrong:0,failOnOverturnedDrs:!0,goalType:"points",goalValue:28}),()=>({title:"Bouncy Fortress",description:"Score 75+ pts in 15 balls on a Day 2 Bouncy pitch (Semi ball · Seamers · Max 2 wrong)",conditions:"day",pitch:"bouncy",format:"test",callMode:"lbw_wides",bowlerFilter:"seam",streakMode:!1,maxBalls:15,maxWrong:2,testDay:2,ballAge:"semi",goalType:"points",goalValue:75}),()=>({title:"Pure Instincts",description:"Make 9+ Fast Calls (<= 2.0s) in 12 balls in Umpire FPV (Day 3 Flat · Semi ball)",conditions:"day",pitch:"flat",format:"limited",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:12,cameraLock:"fpv",testDay:3,ballAge:"semi",goalType:"fastCalls",goalValue:9}),()=>({title:"Keeper Night Watch",description:"Score 65+ pts in 15 balls locked to Keeper View at Night (Spinners · Day 4 Dusty · Old ball)",conditions:"night",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"spin",streakMode:!1,maxBalls:15,cameraLock:"keeper",maxWrong:2,testDay:4,ballAge:"old",goalType:"points",goalValue:65}),()=>({title:"Grand Finale Gauntlet",description:"Get 14+ correct in 15 balls in Broadcast View (Day 5 Dusty · Old ball · Max 1 wrong · No overturned DRS)",conditions:"overcast",pitch:"dusty",format:"test",callMode:"lbw_wides",bowlerFilter:"all",streakMode:!1,maxBalls:15,cameraLock:"broadcast",maxWrong:1,failOnOverturnedDrs:!0,testDay:5,ballAge:"old",goalType:"correct",goalValue:14})],r=Number(s.slice(8,10)),o=r%5===0&&r>=5&&r<=30,a=Ps(Xn(e,555)),l=o?i[Math.floor(a()*i.length)]:n[Math.floor(t()*n.length)];return{dateKey:s,seed:Xn(e,12345),...l()}}function il(s){return s.toUpperCase().replace(/\s/g,"")}const pl=`<svg class="cal-19-svg" viewBox="0 0 24 24" aria-hidden="true">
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
</svg>`,Or="howzat_active_streak",Xu=5;function Pm(s){const e=`${s.seed}|${s.currentStreak}|${s.points}|${s.ballsJudged}|${s.streakLives}|${s.streakLifeBurned?1:0}|howzat_s1`;let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function JS(){try{const s=localStorage.getItem(Or);if(!s)return null;const e=JSON.parse(s);return!e||typeof e.currentStreak!="number"||e.currentStreak<Xu||typeof e.sig!="number"||e.sig!==Pm(e)?null:e}catch{return null}}class QS{constructor(e,t){N(this,"el");N(this,"callbacks");N(this,"user",null);N(this,"isGuest",!1);N(this,"screen","auth");N(this,"errorMsg","");N(this,"careerSave",null);N(this,"stats",null);N(this,"appSettings");N(this,"mpClient",null);N(this,"mpMyId","");N(this,"mpQueueStatus","");N(this,"mpRoomCode","");N(this,"mpHostId","");N(this,"mpPlayers",[]);N(this,"mpError","");N(this,"mpPlayerName","");N(this,"mpStep","choice");N(this,"mpRandomStartAt",null);N(this,"mpRandomTimer",0);this.callbacks=e,this.appSettings=t,this.el=document.createElement("div"),this.el.id="menu-overlay",document.getElementById("app").appendChild(this.el),this.checkSession()}async checkSession(){try{const e=await cn.me();this.user=e.user,this.isGuest=!1,this.careerSave=await cn.getCareer(),this.screen="home"}catch{this.isGuest=!0,this.screen="home"}this.render()}show(e){e&&(this.screen=e),this.el.classList.remove("hidden"),this.render()}hide(){this.clearRandomCountdown(),this.el.classList.add("hidden")}clearRandomCountdown(){window.clearInterval(this.mpRandomTimer),this.mpRandomTimer=0,this.mpRandomStartAt=null}isVisible(){return!this.el.classList.contains("hidden")}handleBack(){return this.screen==="signup"?(this.screen="auth",this.render(),!0):this.screen==="auth"?(this.screen="home",this.render(),!0):["quickplay","career","stats","settings","multiplayer","leaderboard"].includes(this.screen)?(this.screen="home",this.render(),!0):!1}getUser(){return this.user}getMpMyId(){return this.mpMyId}getCareerSave(){return this.careerSave}setCareerSave(e){this.careerSave=e}render(){this.screen==="auth"?this.renderAuth():this.screen==="signup"?this.renderSignup():this.screen==="home"?this.renderHome():this.screen==="quickplay"?this.renderQuickPlay():this.screen==="daily"?this.renderDaily():this.screen==="career"?this.renderCareer():this.screen==="stats"?this.renderStats():this.screen==="settings"?this.renderSettings():this.screen==="multiplayer"?this.renderMultiplayer():this.screen==="leaderboard"&&this.renderLeaderboard()}renderAuth(){this.el.innerHTML=`
      <div class="menu-card">
        <h1 class="menu-title">HOWZAT! The Umpire's Call</h1>
        <p class="menu-sub">You are the on-field umpire. ${As} seconds to judge every LBW.</p>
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
    `,document.getElementById("login-form")?.addEventListener("submit",async e=>{e.preventDefault(),this.errorMsg="";const t=document.getElementById("login-email").value,n=document.getElementById("login-pw").value;try{const i=await cn.login(t,n);this.user=i.user,this.isGuest=!1,this.careerSave=await cn.getCareer(),this.screen="home",this.render()}catch(i){this.errorMsg=i.message,this.render()}}),document.getElementById("btn-auth-back")?.addEventListener("click",()=>{this.errorMsg="",this.screen="home",this.render()})}renderSignup(){this.el.innerHTML=`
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
    `,document.getElementById("signup-form")?.addEventListener("submit",async e=>{e.preventDefault(),this.errorMsg="";const t=document.getElementById("su-name").value.trim(),n=document.getElementById("su-email").value,i=document.getElementById("su-pw").value;try{const r=await cn.signup(t,n,i);this.user=r.user,this.isGuest=!1,this.careerSave=await cn.getCareer(),this.screen="home",this.render()}catch(r){this.errorMsg=r.message,this.render()}}),document.getElementById("btn-back-auth")?.addEventListener("click",()=>{this.errorMsg="",this.screen="home",this.render()})}renderHome(){const e=JS(),t=e?`<div style="max-width:350px;margin:0 auto 8px;"><button class="menu-btn success" id="btn-resume-streak" style="margin-top:0;padding:9px 12px;font-size:13.5px;">🔥 Resume Streak (Streak: ${e.currentStreak} · ${e.points} pts)</button></div>`:"";if(!this.user){this.el.innerHTML=`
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
            <button class="menu-btn" id="btn-daily" style="margin-top:0;padding:9px 12px;font-size:13.5px;background:linear-gradient(135deg,#b45309,#d97706);">${pl} Daily Challenge</button>
          </div>
          <div style="text-align:center;margin-top:12px;font-size:12px;color:#cbd5e1;">
            Save career &amp; stats:
            <a href="#" id="btn-home-login" style="color:#38bdf8;font-weight:700;text-decoration:underline;margin-left:4px;">Login</a>
            <span style="opacity:0.5;margin:0 4px;">·</span>
            <a href="#" id="btn-home-signup" style="color:#4ade80;font-weight:700;text-decoration:underline;">Sign Up</a>
          </div>
        </div>
      `,document.getElementById("btn-resume-streak")?.addEventListener("click",()=>{e&&(this.hide(),this.callbacks.onResumeStreak?.(e))}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.screen="settings",this.render()}),document.getElementById("btn-qp")?.addEventListener("click",()=>{this.screen="quickplay",this.render()}),document.getElementById("btn-daily")?.addEventListener("click",()=>{this.screen="daily",this.render()}),document.getElementById("btn-mp")?.addEventListener("click",()=>{this.screen="multiplayer",this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.mpStep="choice",this.render(),this.ensureMpClient()}),document.getElementById("btn-home-login")?.addEventListener("click",a=>{a.preventDefault(),this.errorMsg="",this.screen="auth",this.render()}),document.getElementById("btn-home-signup")?.addEventListener("click",a=>{a.preventDefault(),this.errorMsg="",this.screen="signup",this.render()});return}const n=this.careerSave?.activeMatch,i=n?rl.find(a=>a.id===n.assignmentId):null,r=this.user?.name||this.user?.email.split("@")[0]||"Umpire",o=this.careerSave?.umpireRating??1e3;this.el.innerHTML=`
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
          <button class="menu-btn" id="btn-daily" style="margin-top:0;padding:9px 12px;font-size:13.5px;background:linear-gradient(135deg,#b45309,#d97706);">${pl} Daily Challenge</button>
        </div>
        <div class="welcome-actions" style="margin-top:8px;">
          <button class="menu-btn" id="btn-career">Career Mode</button>
          <button class="menu-btn secondary" id="btn-stats">Stats</button>
        </div>
      </div>
    `,document.getElementById("btn-resume-streak")?.addEventListener("click",()=>{e&&(this.hide(),this.callbacks.onResumeStreak?.(e))}),document.getElementById("btn-resume")?.addEventListener("click",()=>{i&&(this.hide(),this.callbacks.onStartCareerMatch(i,!0))}),document.getElementById("btn-qp")?.addEventListener("click",()=>{this.screen="quickplay",this.render()}),document.getElementById("btn-daily")?.addEventListener("click",()=>{this.screen="daily",this.render()}),document.getElementById("btn-career")?.addEventListener("click",()=>{this.screen="career",this.render()}),document.getElementById("btn-mp")?.addEventListener("click",()=>{this.screen="multiplayer",this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.mpStep="choice",this.render(),this.ensureMpClient()}),document.getElementById("btn-stats")?.addEventListener("click",async()=>{this.stats=await cn.getStats(),this.screen="stats",this.render()}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.screen="settings",this.render()}),document.getElementById("btn-logout")?.addEventListener("click",async a=>{a.preventDefault(),await cn.logout(),this.user=null,this.isGuest=!0,this.careerSave=null,this.screen="home",this.render()})}async renderDaily(){const e=ZS(),t=Ll(),n=localStorage.getItem(`howzat_daily_done_${e.dateKey}`)==="1";let i=null;try{const l=localStorage.getItem(`howzat_daily_done_info_${e.dateKey}`);l&&(i=JSON.parse(l))}catch{i=null}const r=this.user?.name||this.user?.email.split("@")[0]||this.mpPlayerName||localStorage.getItem("howzat_player_name")||"";let o=!1;const a=(l,c,h,u="")=>{const d=e.bowlerFilter==="spin"?"Spinners only":e.bowlerFilter==="seam"?"Seamers only":"All bowlers",f=e.bowlerArmFilter?`${e.bowlerArmFilter==="left"?"Left-arm":"Right-arm"} · ${d}`:d,p=e.testDay?` · Test Day ${e.testDay}`:"",v=e.ballAge?` · ${e.ballAge.toUpperCase()} ball`:"";if(o){const L=h===null?`<div style="opacity:0.75;font-size:12px;padding:14px 0;">Loading today's completions...</div>`:h.length===0?`<div style="opacity:0.75;font-size:12px;padding:14px 0;">No one has completed today's challenge yet. Be the first!</div>`:`<div style="max-height:260px;overflow-y:auto;margin-top:8px;">
                  <div style="display:grid;grid-template-columns:28px 1fr 56px;gap:4px;font-size:11px;opacity:0.7;padding:3px 0;border-bottom:1px solid rgba(148,163,184,0.2);">
                    <span>#</span><span>Player</span><span style="text-align:right;">Pts</span>
                  </div>
                  ${h.map((b,M)=>`<div style="display:grid;grid-template-columns:28px 1fr 56px;gap:4px;font-size:12px;padding:5px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                          <span>#${M+1}</span>
                          <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.name}${b.isGuest?" (G)":""}</strong>
                          <span style="text-align:right;">${b.points}</span>
                        </div>`).join("")}
                </div>`;this.el.innerHTML=`
          <div class="menu-card">
            <h2 class="menu-title">🏆 Today's Leaderboard</h2>
            <p class="menu-sub">${e.dateKey} · ${e.title} · Earliest First</p>
            ${L}
            <button class="menu-btn secondary" id="btn-daily-lb-back" style="margin-top:12px;">Back</button>
          </div>
        `,document.getElementById("btn-daily-lb-back")?.addEventListener("click",()=>{o=!1,a(l,c,h)});return}const m=c??i,g=c&&h?h.findIndex(L=>L.id===c.id)+1:0,_=m?.name||r||"Umpire",x=m?.completedAt?YS(m.completedAt):"Today",y=l?`
          <div class="stat-box" style="margin:10px 0;background:rgba(21,128,61,0.18);border:1px solid rgba(74,222,128,0.45);text-align:left;padding:10px 12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="color:#f8fafc;font-size:14px;">${_}</strong>
              <span style="color:#86efac;font-weight:800;font-size:13px;">✅ Completed</span>
            </div>
            <div style="font-size:12px;color:#cbd5e1;line-height:1.55;">
              <div>Completed at: <strong>${x}</strong>${g>0?` &nbsp;·&nbsp; Rank: <strong>#${g}</strong>`:""}</div>
              ${m?`<div>Points: <strong>${m.points}</strong> &nbsp;·&nbsp; Streak: <strong>${m.streak}</strong> &nbsp;·&nbsp; Balls: <strong>${m.ballsJudged}</strong></div>`:""}
            </div>
          </div>
        `:`
          ${this.user?"":`<div class="form-group" style="margin-top:8px;">
                  <label>Your Name</label>
                  <input class="form-input" id="daily-name" maxlength="24" placeholder="Enter your name" value="${r.replace(/"/g,"&quot;")}" />
                 </div>`}
          ${u?`<div class="err-text">${u}</div>`:""}
          <button class="menu-btn success" id="btn-start-daily">Start Challenge</button>
        `;let E=0,S=l?e.dateKey:lp(e.dateKey);for(;E<365&&localStorage.getItem(`howzat_daily_done_${S}`)==="1";)E++,S=lp(S);const T=E>0?` &nbsp;·&nbsp; <span style="color:#fbbf24;font-weight:800;">🔥 ${E}-Day Streak</span>`:"";this.el.innerHTML=`
        <div class="menu-card">
          <h2 class="menu-title">${pl} Daily Challenge</h2>
          <p class="menu-sub">${e.dateKey} · <strong>${e.title}</strong>${T}</p>
          <div style="padding:10px 12px;border-radius:10px;background:rgba(15,23,42,0.55);border:1px solid rgba(251,191,36,0.35);text-align:left;font-size:13px;line-height:1.45;margin-bottom:8px;">
            <div style="font-weight:800;color:#fbbf24;margin-bottom:6px;">${e.description}</div>
            <ul style="margin:0 0 0 16px;padding:0;font-size:12px;opacity:0.9;line-height:1.5;">
              <li><strong>Format:</strong> ${e.format==="test"?"Test":"Limited Overs"} · ${e.callMode==="lbw_wides"?"LBW & Wides":"LBW Only"}</li>
              <li><strong>Conditions:</strong> ${e.pitch.toUpperCase()} pitch · ${e.conditions.toUpperCase()} · ${f}${p}${v}</li>
              <li><strong>${e.goalType==="streak"?"Timer":"Limit"}:</strong> ${e.goalType==="streak"?"":`${e.maxBalls} balls · `}${(e.decisionLimitSec??As).toFixed(1)}s per decision</li>
              ${e.cameraLock?`<li><strong>Camera View:</strong> Locked to ${e.cameraLock.toUpperCase()}</li>`:""}
              ${e.maxWrong!==void 0?`<li><strong>Mistake Limit:</strong> Max ${e.maxWrong} wrong call${e.maxWrong===1?"":"s"}</li>`:""}
              ${e.failOnOverturnedDrs?"<li><strong>DRS Rule:</strong> Any overturned DRS fails immediately</li>":""}
              ${e.streakMode?`<li><strong>Lives:</strong> ${e.drsLivesEnabled?"DRS Lives unlocked from Ball 1 (max 1)":"Sudden Death — No DRS Lives"}</li>`:""}
            </ul>
          </div>
          ${y}
          <button class="menu-btn" id="btn-daily-lb" style="margin-top:8px;">🏆 Today's Leaderboard</button>
          <button class="menu-btn secondary" id="btn-daily-back" style="margin-top:8px;">Back</button>
        </div>
      `,document.getElementById("btn-daily-lb")?.addEventListener("click",()=>{o=!0,a(l,c,h)}),document.getElementById("btn-daily-back")?.addEventListener("click",()=>{this.screen="home",this.render()}),document.getElementById("btn-start-daily")?.addEventListener("click",()=>{const L=document.getElementById("daily-name"),b=(L?L.value:r).trim().slice(0,24);if(!this.user&&!b){a(l,c,h,"Please enter your name first.");return}b&&(this.mpPlayerName=b,localStorage.setItem("howzat_player_name",b)),this.hide(),this.callbacks.onStartDailyChallenge(e,b||"Umpire")})};a(n,null,null);try{const l=await cn.getDailyLeaderboard(e.dateKey,t);if(this.screen==="daily"){const c=n||l.completedByClient;l.completedByClient&&localStorage.setItem(`howzat_daily_done_${e.dateKey}`,"1"),l.myEntry&&localStorage.setItem(`howzat_daily_done_info_${e.dateKey}`,JSON.stringify(l.myEntry)),a(c,l.myEntry,l.entries)}}catch{this.screen==="daily"&&a(n,null,[])}}renderQuickPlay(){this.el.innerHTML=`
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
        `,t.disabled=!1,t.style.opacity="1",t.style.cursor="pointer",n&&(n.disabled=!1,n.style.opacity="1",n.style.cursor="pointer"),i&&(i.disabled=!1,i.style.opacity="1",i.style.cursor="pointer"))};e?.addEventListener("change",r),r();const o=document.getElementById("qp-pitch"),a=document.getElementById("qp-pitch-err");o?.addEventListener("change",()=>{o.value&&(a&&(a.style.display="none"),o.style.borderColor="")}),document.getElementById("btn-start-qp")?.addEventListener("click",()=>{const l=document.getElementById("qp-pitch").value;if(!l){a&&(a.style.display="block"),o&&(o.style.borderColor="#ef4444");return}const c=document.getElementById("qp-mode").value==="streak",h=Number(document.getElementById("qp-overs").value),u={conditions:document.getElementById("qp-cond").value,pitch:l,format:document.getElementById("qp-format").value,overs:h===1||h===3||h===5?h:1,difficulty:c?"realistic":document.getElementById("qp-diff").value,camera:document.getElementById("qp-cam").value,callMode:c?"lbw_wides":document.getElementById("qp-calls").value,streakMode:c};this.hide(),this.callbacks.onStartQuickPlay(u)}),document.getElementById("btn-qp-leaderboard")?.addEventListener("click",()=>{this.screen="leaderboard",this.render()}),document.getElementById("btn-qp-mp")?.addEventListener("click",()=>{this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.screen="multiplayer",this.render(),this.ensureMpClient()}),document.getElementById("btn-qp-back")?.addEventListener("click",()=>{this.screen="home",this.render()})}renderCareer(){const e=this.careerSave,n=["Club","Domestic","International","Elite Panel"][e?.tierIndex??0]??"Club",i=rl.filter(r=>r.tier===n).map(r=>{const o=e?.completedAssignments.includes(r.id);return`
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
        <p class="menu-sub">Pass threshold: ${qm[n]}% · Rating: ${e?.umpireRating??1e3}</p>
        ${i}
        <button class="menu-btn secondary" id="btn-car-back">Back</button>
      </div>
    `,document.querySelectorAll("[data-assign]").forEach(r=>{r.addEventListener("click",()=>{const o=r.getAttribute("data-assign"),a=rl.find(l=>l.id===o);a&&(this.hide(),this.callbacks.onStartCareerMatch(a,!1))})}),document.getElementById("btn-car-back")?.addEventListener("click",()=>{this.screen="home",this.render()})}renderStats(){const e=this.stats;if(!e)return;const t=e.ballsJudged?Math.round(e.correctCount/e.ballsJudged*100):0,n=e.outTotal?Math.round(e.outCorrect/e.outTotal*100):0,i=e.notOutTotal?Math.round(e.notOutCorrect/e.notOutTotal*100):0,r=e.ballsJudged?(e.totalDecisionTime/e.ballsJudged).toFixed(2):"0.00",o=a=>Object.entries(a).map(([l,c])=>`${l}: ${c.total?Math.round(c.correct/c.total*100):0}% (${c.total})`).join(" · ")||"No data yet";this.el.innerHTML=`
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
    `,document.getElementById("btn-set-save")?.addEventListener("click",()=>{this.appSettings={masterVol:Number(document.getElementById("set-master").value),crowdVol:Number(document.getElementById("set-crowd").value),sfxVol:Number(document.getElementById("set-sfx").value),muted:document.getElementById("set-mute").checked,quality:document.getElementById("set-qual").value,showFps:document.getElementById("set-fps").checked},this.callbacks.onSettingsChange(this.appSettings),this.screen="home",this.render()})}async ensureMpClient(){if(!this.mpClient?.isConnected()){this.mpClient?.close(),this.mpClient=new qS(e=>{const t=String(e.type??"");if(t==="connected")this.mpMyId=String(e.userId??"");else if(t==="disconnected")this.clearRandomCountdown(),this.mpClient=null;else if(t==="error")this.mpError=String(e.message??"Error"),this.screen==="multiplayer"&&this.render();else if(t==="matchmaking_status")this.mpQueueStatus=`Searching... (${e.playersFound}/${e.maxPlayers??10} players found, max 20s)`,this.screen==="multiplayer"&&this.render();else if(t==="random_match_found"){const n=typeof e.serverNow=="number"?e.serverNow-Date.now():0,i=!!e.withBots;this.mpRandomStartAt=typeof e.startAt=="number"?e.startAt-n:Date.now()+5e3;const r=()=>{if(!this.mpRandomStartAt)return;const o=Math.max(0,Math.ceil((this.mpRandomStartAt-Date.now())/1e3));this.mpQueueStatus=i?`No players found — starting with bots in ${o}s...`:`Match found! Match will start in ${o}s...`;const a=document.getElementById("mp-queue-status");a?a.textContent=this.mpQueueStatus:this.screen==="multiplayer"&&this.render()};window.clearInterval(this.mpRandomTimer),r(),this.mpRandomTimer=window.setInterval(r,250)}else if(t==="room_state")if(this.mpRoomCode=String(e.code??""),this.mpHostId=String(e.hostId??""),this.mpPlayers=e.players??[],e.isPrivate&&e.state==="lobby"){const n=typeof e.serverNow=="number"?e.serverNow-Date.now():0;this.hide(),this.callbacks.onEnterMultiplayerLobby(this.mpClient,{code:this.mpRoomCode,hostId:this.mpHostId,myId:this.mpMyId,settings:e.settings,players:this.mpPlayers,soloCloseAt:typeof e.soloCloseAt=="number"?e.soloCloseAt-n:null,autoStartAt:typeof e.autoStartAt=="number"?e.autoStartAt-n:null})}else this.screen==="multiplayer"&&this.render();else if(t==="room_closed")this.mpRoomCode="",this.mpError=String(e.reason??"Room closed."),this.show("multiplayer");else if(t==="match_start"){this.clearRandomCountdown(),this.mpQueueStatus="";const n=e.settings,i=e.players??[],r=!!this.mpRoomCode,o=r?this.mpHostId===this.mpMyId:!1;this.hide(),this.callbacks.onStartMultiplayerMatch(this.mpClient,n,i,r,o)}});try{await this.mpClient.connect()}catch(e){this.mpError=e.message,this.render()}}}renderMultiplayer(){if(this.mpRoomCode){const t=this.mpHostId===this.mpMyId,n=this.mpPlayers.map(i=>`<div class="stat-box" style="margin-bottom:6px;">${i.name} ${i.id===this.mpHostId?"👑":""}</div>`).join("");this.el.innerHTML=`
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
              <li><strong>Decision (${As.toFixed(1)}s):</strong> &le; ${Rs.toFixed(1)}s = <strong>+5 pts</strong> · &gt; ${Rs.toFixed(1)}s = <strong>+3 pts</strong> · Wrong/Timeout = 0 pts</li>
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
      `;const t=document.getElementById("mp-join-code");t?.addEventListener("input",()=>{t.value=il(t.value)}),document.getElementById("btn-mp-join")?.addEventListener("click",async()=>{this.mpError="";const n=il(t?.value??"");if(n.length<4||n.length>10){this.mpError="Enter a 4-10 character room ID.",this.render();return}await this.ensureMpClient(),this.mpClient?.joinRoom(n,this.mpPlayerName)}),document.getElementById("btn-mp-step-back")?.addEventListener("click",()=>{this.mpError="",this.mpStep="choice",this.render()});return}this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Create Room</h2>
        <p class="menu-sub">Playing as <strong>${this.mpPlayerName}</strong> · Max 8 players</p>
        ${this.mpError?`<div class="err-text">${this.mpError}</div>`:""}
        <div class="form-group">
          <label>Room ID (optional, 4-10 chars)</label>
          <input class="form-input" id="mp-create-code" maxlength="10" placeholder="Leave blank to auto-generate" style="text-transform:uppercase;" />
        </div>
        <div class="menu-grid">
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
          <select class="form-select" id="mp-overs">
            <option value="1">1 Over</option><option value="3" selected>3 Overs</option><option value="5">5 Overs</option>
          </select>
          <select class="form-select" id="mp-cam">
            <option value="fpv">Umpire FPV</option><option value="broadcast">Broadcast</option><option value="keeper">Keeper</option>
          </select>
        </div>
        <button class="menu-btn" id="btn-mp-create">Create Room</button>
        <button class="menu-btn secondary" id="btn-mp-step-back">Back</button>
      </div>
    `;const e=document.getElementById("mp-create-code");e?.addEventListener("input",()=>{e.value=il(e.value)}),document.getElementById("btn-mp-create")?.addEventListener("click",async()=>{this.mpError="";const t=il(e?.value??"");if(t&&!/^[A-Z0-9]{4,10}$/.test(t)){this.mpError="Room ID must be 4-10 letters or numbers.",this.render();return}await this.ensureMpClient();const n={conditions:document.getElementById("mp-cond").value,pitch:document.getElementById("mp-pitch").value,format:document.getElementById("mp-format").value,overs:Number(document.getElementById("mp-overs").value),camera:document.getElementById("mp-cam").value,callMode:document.getElementById("mp-calls").value};this.mpClient?.createRoom(n,this.mpPlayerName,t||void 0)}),document.getElementById("btn-mp-step-back")?.addEventListener("click",()=>{this.mpError="",this.mpClient?.cancelRandom(),this.mpStep="choice",this.render()})}async renderLeaderboard(e="daily",t="green"){const n=["green","dusty","bouncy","flat"],i={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#bfa373"};this.el.innerHTML=`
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
    `,this.el.querySelectorAll("[data-lb]").forEach(o=>{o.addEventListener("click",()=>{this.renderLeaderboard(o.getAttribute("data-lb"),t)})}),this.el.querySelectorAll("[data-lbp]").forEach(o=>{o.addEventListener("click",()=>{this.renderLeaderboard(e,o.getAttribute("data-lbp"))})}),document.getElementById("btn-lb-back")?.addEventListener("click",()=>{this.screen="home",this.render()});const r=document.getElementById("lb-rows");if(r)try{const o=await cn.getStreakLeaderboard(e,t);if(o.entries.length===0){const a=e==="all"?"all time":e;r.innerHTML=`<div style="opacity:0.75;padding:12px 0;">No ${t}-pitch streaks for ${a} yet.</div>`}else{const a=e==="all",l=a?"24px 1fr 44px 48px 38px 38px":"34px 1fr 64px 64px",c=a?"4px":"6px";r.innerHTML=`
          <div style="display:grid;grid-template-columns:${l};gap:${c};font-size:11px;font-weight:800;opacity:0.7;padding:4px 8px;">
            <span>#</span><span>Name</span><span style="text-align:right;">${a?"Strk":"Streak"}</span><span style="text-align:right;">${a?"Pts":"Points"}</span>${a?'<span style="text-align:right;">Lives</span><span style="text-align:right;">Days</span>':""}
          </div>
          ${o.entries.map((h,u)=>`<div class="stat-box" style="display:grid;grid-template-columns:${l};gap:${c};align-items:center;margin-bottom:4px;padding:6px 8px;">
                  <span>#${u+1}</span>
                  <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${h.name}${h.isGuest?" (G)":""}</strong>
                  <span style="text-align:right;">${h.streak}</span>
                  <span style="text-align:right;">${h.points}</span>
                  ${a?`<span style="text-align:right;opacity:0.85;">${h.lives_burnt??"-"}</span><span style="text-align:right;opacity:0.85;">${$u(h.createdAt)}</span>`:""}
                </div>`).join("")}
          ${Lm(o.myBest??null,e,t)}
        `}}catch{r.innerHTML='<div style="opacity:0.75;padding:12px 0;">Could not reach server leaderboard.</div>'}}}function lh(s,e,t,n,i,r){s.beginPath(),s.moveTo(e+r,t),s.arcTo(e+n,t,e+n,t+i,r),s.arcTo(e+n,t+i,e,t+i,r),s.arcTo(e,t+i,e,t,r),s.arcTo(e,t,e+n,t,r),s.closePath()}async function ew(s){const e=s.ballOutcomes.length>18?s.ballOutcomes.slice(-12):s.ballOutcomes,t=Math.max(1,Math.ceil(e.length/6)),n=720,i=384+t*54+(s.ballOutcomes.length>18?26:0),r=document.createElement("canvas");r.width=n,r.height=i;const o=r.getContext("2d");if(!o)return null;const a=o.createLinearGradient(0,0,n,i);a.addColorStop(0,"#0f172a"),a.addColorStop(.55,"#064e3b"),a.addColorStop(1,"#0f172a"),o.fillStyle=a,o.fillRect(0,0,n,i),o.strokeStyle="rgba(250, 204, 21, 0.55)",o.lineWidth=4,lh(o,14,14,n-28,i-28,22),o.stroke(),o.fillStyle="#facc15",o.font="800 22px system-ui, -apple-system, sans-serif",o.textAlign="left",o.fillText("🏏 HOWZAT UMPIRE",42,62);const l=s.pitch.charAt(0).toUpperCase()+s.pitch.slice(1),c=s.mode==="daily"?`DAILY · ${s.dateKey??""}`:`STREAK · ${l.toUpperCase()} PITCH`;o.font="700 16px system-ui, -apple-system, sans-serif";const h=o.measureText(c).width+28;o.fillStyle="rgba(255, 255, 255, 0.14)",lh(o,n-42-h,38,h,34,17),o.fill(),o.fillStyle="#e2e8f0",o.textAlign="center",o.fillText(c,n-42-h/2,60),o.textAlign="left",o.fillStyle="#cbd5e1",o.font="700 18px system-ui, -apple-system, sans-serif",o.fillText(`👤 ${s.playerName}   •   📅 ${s.dateLabel}`,42,98);const u=s.ballsJudged>0?Math.round(s.correctCount/s.ballsJudged*100):0;o.textAlign="left",s.mode==="daily"?(o.fillStyle=s.dailyCompleted?"#4ade80":"#f87171",o.font="900 38px system-ui, -apple-system, sans-serif",o.fillText(s.dailyCompleted?"CHALLENGE COMPLETED!":"CHALLENGE FAILED",42,154),o.fillStyle="#ffffff",o.font="700 24px system-ui, -apple-system, sans-serif",o.fillText(`Accuracy: ${s.correctCount}/${s.ballsJudged} (${u}%)   •   Points: ${s.points}`,42,200)):(o.fillStyle="#ffffff",o.font="900 44px system-ui, -apple-system, sans-serif",o.fillText(`🔥 STREAK: ${s.streak}`,42,158),o.fillStyle="#cbd5e1",o.font="700 24px system-ui, -apple-system, sans-serif",o.fillText(`Points: ${s.points}   •   Lives Burnt: ${s.livesBurnt}`,42,202)),o.strokeStyle="rgba(255, 255, 255, 0.16)",o.lineWidth=2,o.beginPath(),o.moveTo(42,230),o.lineTo(n-42,230),o.stroke();let d=258;s.ballOutcomes.length>18&&(o.fillStyle="#94a3b8",o.font="600 16px system-ui, -apple-system, sans-serif",o.textAlign="center",o.fillText(`Last 12 of ${s.ballOutcomes.length} balls`,n/2,d),d+=26);const f=42,p=12;for(let m=0;m<t;m++){const g=e.slice(m*6,m*6+6),_=g.length*f+(g.length-1)*p,x=(n-_)/2,y=d+m*(f+p);g.forEach((E,S)=>{const T=x+S*(f+p);o.fillStyle=E?"#10b981":"#ef4444",lh(o,T,y,f,f,10),o.fill(),o.fillStyle="#ffffff",o.font="900 22px system-ui, -apple-system, sans-serif",o.textAlign="center",o.fillText(E?"✓":"✗",T+f/2,y+29)})}const v=s.mode==="streak"?"Can you beat my streak?  •  Howzat Umpire":"Can you beat my call?  •  Howzat Umpire";return o.fillStyle="#94a3b8",o.font="600 15px system-ui, -apple-system, sans-serif",o.textAlign="left",o.fillText(v,42,i-34),o.fillStyle="#94a3b8",o.font="600 12px system-ui, -apple-system, sans-serif",o.textAlign="right",o.fillText("Official Call by",n-42,i-56),o.fillStyle="#fde68a",o.font='italic 700 26px "Brush Script MT", "Segoe Script", "Snell Roundhand", cursive',o.fillText("Siddu",n-42,i-30),new Promise(m=>r.toBlob(g=>m(g),"image/png"))}const tw=document.getElementById("game-canvas"),nw=document.getElementById("hud");let Pl={masterVol:.8,crowdVol:.75,sfxVol:.7,muted:!1,quality:"auto",showFps:!0},ze={conditions:"day",pitch:"flat",format:"test",overs:1,difficulty:"realistic",camera:"fpv"},tn=null,de=null,au="Umpire",ii=!1,Il=!1,It=0,lu=0,Ho=null,is=null,Wt=0,ai=0,ss=!1,sn=0,_r=0,Ut=0,Rn=0,Cs=!1,Fr=0,ur=0,Br=!1,zr=!1,Dl=0,rs=!1,Kl=!1,Ls=!1,cu=!1,_n="daily",Ii="green",na=[],Nl=null,ml=null,Ji=[],hu=!1,Ui=!1,Yl=!1,mi=Math.floor(Date.now()%1e6),Dt=1,kt=0,Bn=ha(Xn(mi,Dt)),mn=Fl(),br=null,Pn=null,_t=null,ia="",bt=!1,gi=null;const iw=3;let uu=0,Ul=0,sa=!1;function Ss(){window.clearInterval(Ul),Ul=0,sa=!1}function Im(){const s=ra>=ze.overs*6;if(sa)return"Waiting for the other umpires…";const e=Math.max(0,Math.ceil((uu-performance.now())/1e3));return`${s?"Final standings":"Bowl next"} (${e}s)`}function sw(){Ss(),uu=performance.now()+iw*1e3,Ul=window.setInterval(()=>{if(performance.now()>=uu){Dm();return}const s=document.getElementById("btn-mp-next");s&&(s.textContent=Im())},200)}function Dm(){sa||!gi||(window.clearInterval(Ul),sa=!0,gi.sendReadyNext(ra),st())}let ws=[],Mr=[],ra=0,du=!1,fu=!1,kl=[],zt=null,Co=0,oa="",aa="",Mo=!1,sl=!1,Cn=0,dr=0,fr=0,Nm=0,Um=0,On=0,Sr=[],cp="result",fe="ready",Vr=0,pu=0,la=0;function ca(){cancelAnimationFrame(pu),window.clearTimeout(la),la=0}let km="",mu="60 fps (auto)",Om=!1,gu=3;const ht=new _0,Fm=new LS(Pl.quality,s=>{wt.applyQuality(s)}),wt=new Rl(tw,Fm,{onAppeal:s=>{fe==="bowling"&&(fe="appeal",st(s>.5?"HOWZAT!!":"HOWZAT!"))},onBallDead:()=>{Gr&&(wr=Gr.speedKmh),(fe==="bowling"||fe==="appeal")&&(fe="deciding",Vr=performance.now(),gu=3,ow())},onContextLost:s=>{Om=s,st()},onFpsUpdate:(s,e)=>{mu=`${s} fps (${e})`;const t=document.getElementById("fps-meter");t&&(t.textContent=mu)},onResultOrbitStart:()=>{Yl=!0,st()}},ht),hn=new QS({onStartQuickPlay:s=>{ht.unlock(),bt=!1,tn=null,de=null,localStorage.removeItem(Or),is=null,Ts(s)},onResumeStreak:s=>{ht.unlock(),bt=!1,tn=null,de=null,localStorage.removeItem(Or),is=null,Ts(s.settings,s.seed),Kl=!0,Dt=s.over,kt=s.ballInOver,It=s.points,sn=s.correct,Wt=s.ballsJudged,ai=s.legalBallsJudged,Ut=s.currentStreak,ur=s.multiplierStreak,Rn=s.streakLives,Cs=s.streakLifeBurned,Fr=s.livesBurntCount??(s.streakLifeBurned?1:0),rs=s.streak10Shown,mn={...s.drsState},Ui=!1,fe="ready",st()},onStartDailyChallenge:(s,e)=>{ht.unlock(),bt=!1,tn=null,de=s,au=e,ii=!1,Il=!1;const t=Math.max(1,Math.ceil(s.maxBalls/6));Ts({conditions:s.conditions,pitch:s.pitch,format:s.format,overs:t,difficulty:"realistic",camera:s.cameraLock??"fpv",callMode:s.callMode,streakMode:s.streakMode,testDay:s.testDay,ballAge:s.ballAge}),s.streakMode&&s.drsLivesEnabled&&(rs=!0)},onStartCareerMatch:(s,e)=>{ht.unlock(),bt=!1,tn=s;const t=hn.getCareerSave();if(e&&t?.activeMatch){const n=t.activeMatch;mi=n.seed,Dt=n.over,kt=n.ballInOver,It=n.points,sn=n.correct,Wt=n.ballsJudged,mn={battingReviews:n.battingReviews,fieldingReviews:n.fieldingReviews},Bn=ha(Xn(mi,Dt)),ze={conditions:s.conditions,pitch:s.pitch,format:s.format,overs:s.overs,difficulty:s.difficulty,camera:"fpv"},fe="ready",wt.applyMatchEnvironment(ze.conditions,ze.pitch,ze.format),wt.setCameraView("fpv"),st()}else Ts({conditions:s.conditions,pitch:s.pitch,format:s.format,overs:s.overs,difficulty:s.difficulty,camera:"fpv"})},onEnterMultiplayerLobby:(s,e)=>{ht.unlock(),bt=!0,gi=s,zt=e,oa=e.code,aa=e.myId,ws=e.players,Mr=e.players,du=!0,fu=e.hostId===e.myId,ze={conditions:e.settings.conditions,pitch:e.settings.pitch,format:e.settings.format,overs:e.settings.overs,difficulty:"realistic",camera:e.settings.camera,callMode:e.settings.callMode??"lbw_wides"},wt.applyMatchEnvironment(ze.conditions,ze.pitch,ze.format),wt.setCameraView(ze.camera),fe="mp_lobby",window.clearInterval(Co),Co=window.setInterval(()=>{fe==="mp_lobby"?st():window.clearInterval(Co)},1e3),st()},onStartMultiplayerMatch:(s,e,t,n,i)=>{window.clearInterval(Co),window.clearInterval(On),On=0,fr=0,Ss(),ra=0,Cn=0,zt?.code&&(oa=zt.code),aa=hn.getMpMyId(),zt=null,ht.unlock(),bt=!0,gi=s,ws=t,Mr=t,du=n,fu=i,kl=[],tn=null,Ts({conditions:e.conditions,pitch:e.pitch,format:e.format,overs:e.overs,difficulty:"realistic",camera:e.camera,callMode:e.callMode??"lbw_wides"}),s.onMessage=r=>{const o=String(r.type??"");if(o==="ball_start"){Ss(),window.clearInterval(On),On=0,fr=0,ca(),Cn=Number(r.overDeadlineAt??Cn),!dr&&Cn>0&&(dr=window.setInterval(()=>{if(bt&&fe!=="match_over"&&fe!=="mp_lobby"){const l=document.getElementById("mp-over-rem"),c=Math.max(0,Math.ceil((Cn-Date.now())/1e3));l&&(l.textContent=`${c}s`),fe==="mp_waiting_over"&&st()}},1e3)),ra=Number(r.ballIndex),Dt=Number(r.over),kt=Number(r.ballInOver),kt===1&&Dt>1&&(mn=Fl()),br=null,ia=r.switchNotice?`Bowler switches to ${r.bowlingSide} the wicket!`:"";const a=gp({seed:Number(r.ballSeed),bowler:r.bowler,bowlingSide:r.bowlingSide,batsmanHand:r.batsmanHand,conditions:ze.conditions,pitch:ze.pitch,format:ze.format,difficulty:"realistic",forcedTarget:r.target??void 0,callMode:r.callMode??ze.callMode??"lbw_wides"});Pn=a.params,Gr=fp(a.params,a.simulation),kt===1&&(Sr=[],ia=`Over ${Dt}: ${a.params.bowler.name} — ${xu(a.params.bowler)}, ${a.params.bowlingSide} the wicket`),Bm(a.params,a.simulation),_t=a.verdict,fe="bowling",st(),wt.startDelivery(Pn,a.simulation)}else if(o==="waiting_over")Ss(),Cn=Number(r.overDeadlineAt??Cn),fe="mp_waiting_over",st();else if(o==="over_ended"){Ss(),ca(),(fe==="bowling"||fe==="appeal"||fe==="deciding"||fe==="replay")&&wt.abortToIdle();const a=typeof r.serverNow=="number"?r.serverNow-Date.now():0;Nm=Number(r.completedOver??Dt),Um=Number(r.nextOver??Dt+1),fr=(typeof r.nextOverAt=="number"?r.nextOverAt:Date.now()+4e3)-a,fe="mp_over_break",window.clearInterval(On),On=window.setInterval(()=>{fe==="mp_over_break"?st():(window.clearInterval(On),On=0)},250),st()}else o==="over_deadline"||o==="your_ball_outcome"?typeof r.overDeadlineAt=="number"&&r.overDeadlineAt>Cn&&(Cn=r.overDeadlineAt):o==="leaderboard"?(ws=r.players??ws,fe!=="drs_intro"&&fe!=="replay"&&(Mr=ws,st())):o==="match_end"&&(Ss(),window.clearInterval(dr),window.clearInterval(On),dr=0,On=0,fr=0,kl=r.standings??[],fe="match_over",st())}},onSettingsChange:s=>{Pl=s,ht.setVolumes(s.masterVol,s.crowdVol,s.sfxVol,s.muted),Fm.setSetting(s.quality),st()}},Pl);function Ts(s,e){Cl.setKeepAwake(!0),ze=s,mi=e??Math.floor(Date.now()%1e6),Dt=1,kt=0,It=0,is=null,Wt=0,ai=0,ss=!1,sn=0,_r=0,Ut=0,Rn=0,Cs=!1,Fr=0,ur=0,Br=!1,zr=!1,rs=!1,Kl=!1,Ls=!1,window.clearTimeout(Dl),cu=!1,_n="daily",Ii=s.pitch,na=[],Nl=null,ml=null,Ji=[],mn=Fl(),wr=null,Bn=ha(Xn(mi,Dt)),Ui=!bt,Yl=!1,wt.setResultOrbitEnabled(!bt),fe="ready",wt.applyMatchEnvironment(s.conditions,s.pitch,s.format),wt.setCameraView(s.camera),st()}function Ol(){de=null,ii=!1,localStorage.removeItem(Or),is=null,Ui=!1,Br=!1,zr=!1,rs=!1,Kl=!1,Ls=!1,window.clearTimeout(Dl),window.clearInterval(Co),window.clearInterval(dr),window.clearInterval(On),dr=0,On=0,fr=0,Cn=0,oa="",aa="",zt=null,ca(),Ss(),bt&&(gi?.close(),gi=null,bt=!1),wt.abortToIdle(),fe="ready",Cl.setKeepAwake(!1),hn.show("home")}function rw(){ht.unlock(),ht.playUiClick();let s="";if(fe!=="match_over"&&(s=bt?"Leave this multiplayer match and go to the home screen?":tn?"Go to the home screen? Career progress is saved up to the last completed ball.":"Go to the home screen? This Quick Play match will end."),s){const e=performance.now();wt.setPaused(!0);const t=confirm(s);if(wt.setPaused(!1),Vr+=performance.now()-e,!t){if(fe==="deciding"){const n=Math.max(0,Hr()*1e3-(performance.now()-Vr));window.clearTimeout(la),la=window.setTimeout(()=>{fe==="deciding"&&$n(null,Hr())},n)}return}}Ol()}function Hr(){return de?.decisionLimitSec?de.decisionLimitSec:ze.streakMode&&Cs?2:As}function ow(){Ui=!1,ca();const s=Hr(),e=s<=2?1:2;la=window.setTimeout(()=>{fe==="deciding"&&$n(null,s)},s*1e3);const t=()=>{if(fe!=="deciding")return;const n=(performance.now()-Vr)/1e3,i=Math.max(0,s-n);if(i<=0){$n(null,s);return}const r=document.getElementById("timer-val"),o=document.getElementById("timer-ring");r&&(r.textContent=i.toFixed(1)),wt.updateScoreboard(zm(),It,i,wr),o&&o.classList.toggle("urgent",i<=e),i<=e&&Math.ceil(i)<gu&&(gu=Math.ceil(i),ht.playTimerTick()),pu=requestAnimationFrame(t)};st(),pu=requestAnimationFrame(t)}function aw(){Ui=!1,Yl=!1,ht.unlock(),ht.playUiClick();const s=ze.overs*6;if(!ze.streakMode&&ai>=s){fe="match_over",st();return}if(kt>=6&&!ss&&fe==="result"){fe="ready",wt.clearOverSummary(),st();return}const e=ss;ss=!1,e||kt++,kt>6&&(Dt++,kt=1,Bn=ha(Xn(mi,Dt)),mn=Fl()),kt===1&&!e&&(Sr=[]),br=null;const n=Bn.switchAtBall!==null&&kt>=Bn.switchAtBall?Bn.initialSide==="over"?"around":"over":Bn.initialSide;ia=e?"Wide — extra ball to be bowled!":Bn.switchAtBall===kt?`Bowler switches to ${n} the wicket!`:"";let i=Bn.bowler;if(de&&(de.bowlerFilter!=="all"||de.bowlerArmFilter)){const a=mp.filter(l=>!(de.bowlerFilter==="spin"&&!l.isSpinner||de.bowlerFilter==="seam"&&l.isSpinner||de.bowlerArmFilter&&l.arm!==de.bowlerArmFilter));a.length>0&&(i=a[(Dt+kt)%a.length])}const r=Xn(mi,Dt,kt,Wt),o=gp({seed:r,bowler:i,bowlingSide:n,batsmanHand:Bn.batsmanHand,conditions:ze.conditions,pitch:ze.pitch,format:ze.format,difficulty:ze.difficulty,forcedTarget:d0(Bn,kt,ze.difficulty),callMode:ze.callMode??"lbw_only",tighterCalls:!!(ze.streakMode&&Ut>=10),testDay:ze.testDay,ballAge:ze.ballAge});Pn=o.params,Gr=fp(o.params,o.simulation),Bm(o.params,o.simulation),_t=o.verdict,fe="bowling",st(),wt.startDelivery(Pn,o.simulation)}async function lw(s,e,t,n,i){if(!(!hn.getUser()||!_t))try{if(await cn.recordBallStat({correct:s,points:e,decisionTime:t,truth:_t.truth,overturned:n,pitch:ze.pitch,conditions:ze.conditions,matchCompleted:i,matchPoints:It}),tn){const r=hn.getCareerSave()??Km();if(i){if((Wt>0?Math.round(sn/Wt*100):0)>=tn.requiredAccuracy&&!r.completedAssignments.includes(tn.id)){r.completedAssignments.push(tn.id),r.umpireRating+=50;const l=["Club","Domestic","International","Elite Panel"];rl.filter(h=>h.tier===tn.tier&&r.completedAssignments.includes(h.id)).length>=4&&r.tierIndex<l.length-1&&r.tierIndex++,r.unlockedVenues.includes(tn.venue)||r.unlockedVenues.push(tn.venue)}r.activeMatch=null}else r.activeMatch={assignmentId:tn.id,seed:mi,over:Dt,ballInOver:kt,points:It,correct:sn,ballsJudged:Wt,battingReviews:mn.battingReviews,fieldingReviews:mn.fieldingReviews};hn.setCareerSave(r),await cn.saveCareer(r)}}catch(r){console.warn("Persist error:",r)}}function $n(s,e){if(fe!=="deciding"||!_t||!Pn)return;ca();const t=Hr(),n=e!==void 0?e:(performance.now()-Vr)/1e3;if(e===void 0&&n>t){$n(null,t);return}const i=Math.min(t,Math.max(0,n));is={drsLeft:Math.min(mn.battingReviews,mn.fieldingReviews),lives:Rn,lifeBurned:Cs,fastCorrect:_r,legalBalls:ai};const o=ze.streakMode&&!de?.drsLivesEnabled&&Dt===2&&kt<=3&&Ut<10?{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:mn}:s0({seed:Pn.seed,decision:s,verdict:_t,drsState:mn,maxMargin:ze.streakMode&&Rn>0?.05:void 0});mn=o.nextDrsState,br=o;const a=y0(s,i,_t.truth,o);Wt++,_t.truth==="WIDE"?ss=!0:(ss=!1,ai++);let l=a.points,c=!1,h=!1,u=!1;if(Ji.push(a.correct),a.correct)sn++,i<=Rs&&_r++,ze.streakMode&&(Ut++,ur++,l=x0(a.points,ur),(de?de.drsLivesEnabled:Ut>=10)&&Rn<1&&o.reviewed&&o.banner==="Decision stands"&&(Rn++,c=!0),!de&&!rs&&Ut>=10&&(rs=!0,u=!0));else if(ze.streakMode)if(Rn>0&&!o.overturned)Rn--,Cs=!0,Fr++,ur=0,h=!0,l=-10;else{const L=`howzat_guest_best_streak_${ze.pitch}`,b=Number(localStorage.getItem(L)||"0");Ut>b&&localStorage.setItem(L,String(Ut))}const d=It;It=Math.max(0,It+l),lu=It-d,Ho=a.correct;const f=de?de.maxBalls:ze.overs*6;let p=ze.streakMode?!a.correct&&!h:ai>=f;if(de){const L=Wt-sn,b=de.maxWrong!==void 0&&L>de.maxWrong,M=!!(de.failOnOverturnedDrs&&o.overturned),R=!b&&!M&&(de.goalType==="points"?It>=de.goalValue:de.goalType==="streak"?Ut>=de.goalValue:de.goalType==="fastCalls"?_r>=de.goalValue:sn>=de.goalValue);b||M?(ii=!1,p=!0):R&&(ii=!0,p=!0,Il||(Il=!0,localStorage.setItem(`howzat_daily_done_${de.dateKey}`,"1"),localStorage.setItem(`howzat_daily_done_info_${de.dateKey}`,JSON.stringify({name:au,points:It,streak:Ut,ballsJudged:Wt,completedAt:new Date().toISOString()})),cn.submitDailyCompletion({dateKey:de.dateKey,clientId:Ll(),name:au,points:It,streak:Ut,ballsJudged:Wt,isGuest:!hn.getUser()})))}if(!de&&!bt&&ze.streakMode){if(p)localStorage.removeItem(Or),is=null;else if(!Kl&&Ut>=Xu)try{const L={settings:ze,seed:mi,over:Dt,ballInOver:kt,points:It,correct:sn,ballsJudged:Wt,legalBallsJudged:ai,currentStreak:Ut,multiplierStreak:ur,streakLives:Rn,streakLifeBurned:Cs,livesBurntCount:Fr,streak10Shown:rs,drsState:mn};localStorage.setItem(Or,JSON.stringify({...L,sig:Pm(L)}))}catch{}}bt&&gi?gi.sendDecision(ra,s,i):lw(a.correct,l,i,o.overturned,p),ze.streakMode&&p&&Ut===0&&gl(_n,Ii);const v=a.timedOut?`TIME OUT (${l} pts)`:o.overturned?`OVERTURNED BY DRS (${l} pts)`:a.correct?`CORRECT (+${l} pts${a.reviewAdjust>0?`, incl. +${a.reviewAdjust} review stood`:""})`:`WRONG (${l} pts)`,m=_t.pitching==="outside_leg"?"drs-green":"drs-red",g=_t.impact==="in_line"||_t.impact==="outside_off"&&!_t.shotOffered?"drs-red":_t.impact==="umpires_call"?"drs-amber":"drs-green",_=_t.wickets==="hitting"?"drs-red":_t.wickets==="umpires_call"?"drs-amber":"drs-green",x=L=>L.replace("_"," ").toUpperCase(),y=_t.impact==="outside_off"&&!_t.shotOffered?"NO SHOT · OFF":x(_t.impact),E=o.reviewed?`
      <div class="drs-panels">
        <div class="drs-panel ${m}">
          <div class="drs-panel-label">Pitching</div>
          <div class="drs-panel-val">${x(_t.pitching)}</div>
        </div>
        <div class="drs-panel ${g}">
          <div class="drs-panel-label">Impact</div>
          <div class="drs-panel-val">${y}</div>
        </div>
        <div class="drs-panel ${_}">
          <div class="drs-panel-label">Wickets</div>
          <div class="drs-panel-val">${x(_t.wickets)}</div>
        </div>
      </div>
      <div style="margin-top:4px;font-weight:800;font-size:16px;color:#b45309;">${o.banner}</div>
    `:"",S=c?`<div style="font-size:13px;font-weight:800;color:#15803d;margin-top:4px;">❤️ +1 Life Earned via DRS! (${Rn} ${Rn===1?"life":"lives"})</div>`:h?`<div style="font-size:13px;font-weight:800;color:#b45309;margin-top:4px;">💔 Life Burned! (${l} pts · ${Rn} left · 2.0s timer active · Points multiplier reset to 1x)</div>`:"";km=`
    <div class="result-card">
      <div style="font-size:20px;font-weight:800;margin-bottom:6px;color:${a.correct?"#15803d":"#b91c1c"}">${v}</div>
      <div style="font-size:14px;opacity:0.9;margin-bottom:6px;">${_t.reason}</div>
      <div style="font-size:12px;opacity:0.75;">Decision time: ${i.toFixed(2)}s</div>
      ${S}
      ${vu()}
      ${E}
    </div>
  `;const T=()=>{fe!=="drs_intro"&&fe!=="deciding"||(fe="replay",st(),wt.startReplay(_t,()=>{lu=0,Ho=null,is=null,ht.playResultStinger(a.correct),bt?(fe="result",Mr=ws,sw(),st()):(fe=p?"match_over":"result",(c||h)&&fe==="result"?(Br=c,zr=h,window.clearTimeout(Dl),Dl=window.setTimeout(()=>{Br=!1,zr=!1,u&&fe==="result"&&(Ls=!0),fe==="result"&&st()},1300)):u&&fe==="result"&&(Ls=!0),st())}))};o.reviewed?(fe="drs_intro",st(),setTimeout(T,1200)):T()}let Gr=null,wr=null;function vu(){if(!Gr)return"";const s=Gr,e=s.fullToss?`${s.airLabel} ${tc(s.airDeg)} (full toss)`:`${s.airLabel} ${tc(s.airDeg)}`,t=s.fullToss?"":` · ${s.pitchLabel} ${tc(s.pitchDeg)} · Bounce ${s.bounceDeg.toFixed(1)}°`;return`<div class="delivery-stats">${Pn?.variation?`${Pn.variation} · ${Pn.lengthLabel??""} · `:""}${s.speedKmh.toFixed(1)} km/h · ${e}${t}</div>`}function Bm(s,e){Sr.push({samples:e.samples.filter(t=>t.t<=e.impactTime+1e-4),label:`${s.variation??"Ball"} · ${s.lengthLabel??""}`})}const hp=["#f8fafc","#facc15","#38bdf8","#f472b6","#4ade80","#fb923c"];function yu(){return!ze.streakMode&&ai>=ze.overs*6?null:kt===0?{over:Dt,plan:Bn}:kt>=6&&!ss?{over:Dt+1,plan:ha(Xn(mi,Dt+1))}:null}async function gl(s=_n,e=Ii){_n=s,Ii=e,hu=!0,st();try{const t=await cn.getStreakLeaderboard(s,e);na=t.entries,Nl=t.myBest??null}catch{na=[],Nl=null}hu=!1,st()}function cw(){const s=Ji.length>18?Ji.slice(-12):Ji,e=[];for(let o=0;o<s.length;o+=6)e.push(s.slice(o,o+6).map(a=>a?"🟩":"🟥").join(""));const t=Ji.length>18?` (last 12 of ${Ji.length})`:"",n=e.length>0?`
${e.join(`
`)}${t}`:"",i=Wt>0?Math.round(sn/Wt*100):0;if(de){const o=ii?"🎉 Completed":"❌ Failed";return`🏏 Howzat Daily (${de.dateKey})
${o} · ${sn}/${Wt} (${i}%) · ${It} pts${n}`}return`🏏 Howzat Streak (${ze.pitch.charAt(0).toUpperCase()+ze.pitch.slice(1)} Pitch)
🔥 Streak: ${Ut} · ${It} pts${n}`}function hw(){const s=yu();if(!s)return"";const e=s.plan.bowler,t=s.plan.batsmanHand==="right"?"right-handed":"left-handed";return`<div class="over-intro">
    <div class="over-intro-k">Over ${s.over}</div>
    <div class="over-intro-name">${e.name}</div>
    <div class="over-intro-type">${xu(e)}</div>
    <div class="over-intro-sub">${s.plan.initialSide} the wicket · to a ${t} batsman</div>
  </div>`}function zm(){const e=(fe==="drs_intro"||fe==="replay")&&!ss?Math.max(0,ai-1):ai,t=Math.floor(e/6),n=e%6;return`${t}.${n}`}function uw(){if(de){const n=de.bowlerFilter==="spin"?"Spinners only":de.bowlerFilter==="seam"?"Seamers only":"All bowlers",i=de.bowlerArmFilter?`${de.bowlerArmFilter==="left"?"Left-arm":"Right-arm"} · ${n}`:n,r=de.decisionLimitSec??As,o=de.testDay?` · Day ${de.testDay}`:"",a=de.ballAge?` · ${de.ballAge.toUpperCase()} ball`:"",l=de.cameraLock?`<li><strong>Camera View:</strong> Locked to <strong>${de.cameraLock.toUpperCase()}</strong> view.</li>`:"",c=de.maxWrong!==void 0?`<li><strong>Mistake Limit:</strong> Max <strong>${de.maxWrong}</strong> wrong call${de.maxWrong===1?"":"s"} allowed.</li>`:"",h=de.failOnOverturnedDrs?"<li><strong>DRS Rule:</strong> Any overturned DRS ends the challenge immediately.</li>":"",u=de.streakMode?de.drsLivesEnabled?"<li><strong>DRS Lives:</strong> Unlocked from Ball 1 — successful DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max 1). Overturned DRS ends the challenge.</li>":"<li><strong>Sudden Death:</strong> No DRS lives — one wrong call or overturned DRS ends the challenge.</li>":"";return`
      <div class="result-card" style="max-width:340px;text-align:left;pointer-events:auto;">
        <div style="font-size:18px;font-weight:900;margin-bottom:6px;text-align:center;">${pl} Daily: ${de.title}</div>
        <ul style="margin:0 0 10px 18px;padding:0;font-size:13px;line-height:1.45;">
          <li><strong>Today's Goal:</strong> ${de.description}</li>
          <li><strong>Conditions:</strong> ${de.pitch.toUpperCase()} pitch · ${de.conditions.toUpperCase()} · ${i}${o}${a}</li>
          <li><strong>${de.goalType==="streak"?"Timer":"Limit"}:</strong> ${de.goalType==="streak"?"":`${de.maxBalls} balls · `}<strong>${r.toFixed(1)}s</strong> per decision</li>
          ${l}
          ${c}
          ${h}
          ${u}
          <li><strong>Scoring:</strong> Fast (&le; ${Rs.toFixed(1)}s) +5 pts · Standard +3 pts · DRS stands +2 / overturned -2</li>
        </ul>
        <button id="btn-close-scoring" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">Got it</button>
      </div>
    `}const s=bt?"Multiplayer":ze.streakMode?"Streak Challenge":"Quick Play",e=ze.streakMode?`<li><strong>Streak Multiplier:</strong> Up to <strong>3x</strong> (+0.5x every 3 correct).</li>
       <li><strong>DRS Lives:</strong> After streak <strong>10</strong>, each successful DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max <strong>1</strong> life at a time). Burning a life deducts <strong>10 pts</strong>, saves your streak, resets points multiplier to <strong>1x</strong>, and locks timer to <strong>2.0s</strong> (5 pts/call) for the rest of the run.</li>
       <li><strong>Overturned DRS:</strong> Ends your streak immediately.</li>
       <li><strong>Crash Recovery:</strong> Streaks of <strong>${Xu}+</strong> can be resumed <strong>once</strong> per run from the Home screen if your browser reloads.</li>`:"",t=bt?"<li><strong>Multiplayer Over Limit:</strong> <strong>60s per over</strong> (+10s per wide) — unfinished balls are forfeited (0 pts). Wait only after each over!</li>":"";return`
    <div class="result-card" style="max-width:340px;text-align:left;pointer-events:auto;">
      <div style="font-size:18px;font-weight:900;margin-bottom:6px;text-align:center;">📋 ${s} Scoring</div>
      <ul style="margin:0 0 10px 18px;padding:0;font-size:13px;line-height:1.45;">
        <li><strong>Fast Call (&le; ${Rs.toFixed(1)}s):</strong> +5 pts</li>
        <li><strong>Standard Call (${Rs.toFixed(1)}s – ${As.toFixed(1)}s):</strong> +3 pts</li>
        <li><strong>Wrong / Time Out:</strong> 0 pts</li>
        <li><strong>DRS Review:</strong> +2 pts if stands · -2 pts if overturned</li>
        ${e}
        ${t}
        ${bt?"":"<li><strong>360° Trajectory View:</strong> After replay, drag the screen to rotate around the ball path.</li>"}
      </ul>
      <button id="btn-close-scoring" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">Got it</button>
    </div>
  `}function st(s=""){const e=fe==="drs_intro"||fe==="replay",t=e?is:null,n=e?It-lu:It,i=e&&Ho!==null?Math.max(0,Wt-1):Wt,r=e&&Ho===!0?Math.max(0,sn-1):sn,o=e&&Ho===!0?Math.max(0,Ut-1):Ut,a=t?t.drsLeft:Math.min(mn.battingReviews,mn.fieldingReviews),l=t?t.lives:Rn,c=t?t.lifeBurned:Cs,h=t?t.fastCorrect:_r;wt.updateScoreboard(zm(),n,fe==="deciding"?Hr():null,wr);const u=i>0?Math.round(r/i*100):0,d=de?de.maxBalls:ze.overs*6,f=Math.max(0,d-(t?t.legalBalls:ai)),p=Pn?`${Pn.bowler.name}, ${xu(Pn.bowler)}, ${Pn.bowlingSide} the wicket`:"Ready at the crease",v=wr!==null?` &nbsp;|&nbsp; <strong>Last ball:</strong> ${wr.toFixed(1)} km/h`:"";let m="";if(Om)m='<div class="caption-banner">Restoring WebGL Context...</div>';else if(fe==="mp_lobby"&&zt){const R=zt.players.filter(Z=>!Z.disconnected),U=Date.now(),k=R.length<2?zt.soloCloseAt?`Waiting for at least 2 players... (auto-closing in ${Math.max(0,Math.ceil((zt.soloCloseAt-U)/1e3))}s)`:"Waiting for at least 2 players...":zt.autoStartAt?`Auto-starting in ${Math.max(0,Math.ceil((zt.autoStartAt-U)/1e3))}s...`:"Ready to start!",X=(sl?zt.players:zt.players.slice(0,3)).map((Z,G)=>`<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid rgba(15,23,42,0.08);font-size:13px;">
            <span>${G+1}. <strong>${Z.name}</strong> ${Z.id===zt.hostId?"👑":""}</span>
            <span>${Z.disconnected?"Disconnected":"Ready"}</span>
          </div>`).join(""),H=zt.players.length>3?`<button id="btn-toggle-mp-lobby" style="margin-bottom:8px;padding:3px 10px;border-radius:6px;border:1px solid rgba(15,23,42,0.2);background:#e2e8f0;color:#0f172a;font-size:11px;font-weight:700;cursor:pointer;">${sl?"Minimize":`Expand (${zt.players.length})`}</button>`:"";m=`
      <div class="result-card" style="min-width:290px;pointer-events:auto;">
        <div style="font-size:20px;font-weight:900;margin-bottom:4px;">Room: ${zt.code}</div>
        <div style="font-size:12px;opacity:0.8;margin-bottom:8px;">Share code · ${R.length}/8 players</div>
        <div style="text-align:left;margin-bottom:6px;">${X}</div>
        ${H}
        <div style="font-size:13px;font-weight:700;color:${R.length<2?"#b45309":"#15803d"};">${k}</div>
      </div>
    `}else if(fe==="mp_waiting_over"){const R=Math.max(0,Math.ceil((Cn-Date.now())/1e3));m=`
      <div class="result-card">
        <div style="font-size:19px;font-weight:900;margin-bottom:4px;">Over ${Dt} Complete!</div>
        <div style="font-size:13px;opacity:0.85;">Waiting for other umpires... (${R}s)</div>
      </div>
    `}else if(fe==="mp_over_break"){const R=Math.max(0,Math.ceil((fr-Date.now())/1e3));m=`
      <div class="result-card">
        <div style="font-size:19px;font-weight:900;margin-bottom:4px;">Over ${Nm} Ended!</div>
        <div style="font-size:13px;opacity:0.85;">Starting new over (${Um}/${ze.overs}) in ${R}s...</div>
      </div>
    `}else if(Ui&&fe!=="deciding"&&fe!=="match_over")m=uw();else if(fe==="ready"&&!bt&&yu())m=hw();else if(fe==="over_view")m=`<div class="over-legend"><div class="over-legend-t">Over ${Dt} — all deliveries (actual path)</div>${Sr.map((R,U)=>`<div><span class="dot" style="background:${hp[U%6]}"></span>${U+1}. ${R.label}</div>`).join("")}</div>`;else if(fe==="bowling"&&ia)m=`<div class="caption-banner" style="font-size:15px;">${ia}</div>`;else if(fe==="appeal"&&s)m=`<div class="caption-banner">${s}</div>`;else if(fe==="deciding")m=`
      <div id="timer-ring" class="timer-ring">
        <span id="timer-val">${Hr().toFixed(1)}</span>
      </div>
    `;else if(fe==="drs_intro"&&br)m="";else if(fe==="replay")m='<div class="hud-pill" style="font-weight:700;">Ball Tracking Replay (0.4x)</div>';else if(fe==="result")m=Ls?`
        <div class="result-card streak-milestone-card" style="max-width:340px;text-align:left;pointer-events:auto;">
          <div style="font-size:19px;font-weight:900;margin-bottom:6px;text-align:center;color:#b45309;">🔥 Streak 10 Reached!</div>
          <p style="font-size:13px;margin:0 0 8px 0;opacity:0.9;">From the next ball, <strong>DRS Lives</strong> are active:</p>
          <ul style="margin:0 0 12px 18px;padding:0;font-size:13px;line-height:1.45;">
            <li>Each successful DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max <strong>1</strong> life at a time).</li>
            <li>Burning a life deducts <strong>10 pts</strong>, saves your streak, resets points multiplier to <strong>1x</strong>, and locks timer to <strong>2.0s</strong> (5 pts/call) for the rest of the run.</li>
            <li><strong>Overturned DRS</strong> ends your streak immediately without using lives.</li>
          </ul>
          <button id="btn-close-streak10" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">OK</button>
        </div>
      `:Yl?"":km;else if(fe==="match_over")if(bt&&kl.length>0)m=`
        <div class="result-card">
          <div style="font-size:20px;font-weight:900;margin-bottom:8px;">Final Standings</div>
          ${kl.map((U,k)=>`<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;">
              <span>#${k+1} ${U.name}${U.disconnected?" (DC)":""}</span>
              <strong>${U.points} pts (${U.ballsJudged?Math.round(U.correct/U.ballsJudged*100):0}%)</strong>
            </div>`).join("")}
        </div>
      `;else{const R=tn?.requiredAccuracy,U=R?u>=R?`<div style="color:#15803d;font-weight:800;margin-top:6px;">Assignment Passed! (Required ${R}%)</div>`:`<div style="color:#b91c1c;font-weight:800;margin-top:6px;">Assignment Failed (Required ${R}%)</div>`:"";if(de){const k=de.goalType==="points"?It:de.goalType==="streak"?Ut:de.goalType==="fastCalls"?_r:sn,O=!ii&&_t&&de.streakMode?`<div style="font-size:13px;font-weight:700;color:#b91c1c;margin-top:5px;">Last ball: ${_t.reason}</div>${vu()}`:"";m=`
          <div class="result-card" style="min-width:280px;">
            <div style="font-size:22px;font-weight:900;margin-bottom:6px;color:${ii?"#15803d":"#b91c1c"};">${ii?"🎉 Challenge Completed!":"❌ Challenge Failed"}</div>
            <div style="font-size:13px;opacity:0.85;margin-bottom:6px;">${de.description}</div>
            <div>Progress: <strong>${k}/${de.goalValue}</strong> &nbsp;|&nbsp; Points: <strong>${It}</strong></div>
            <div>Accuracy: <strong>${u}%</strong> (${sn}/${Wt})</div>
            ${O}
            <div><button id="btn-share-result" class="btn-share-result">📤 Share Result</button></div>
          </div>
        `}else if(ze.streakMode){const k=hn.getUser()?.name||hn.getUser()?.email.split("@")[0]||localStorage.getItem("howzat_player_name")||"Umpire",O=Ut>0&&!cu,X=O?`<div style="margin-top:8px;padding:6px 8px;border-radius:8px;background:#cbd5e1;display:inline-flex;gap:6px;justify-content:center;align-items:center;">
              <input id="streak-name-input" value="${k}" maxlength="24" placeholder="Your name" style="height:30px;box-sizing:border-box;padding:4px 8px;border-radius:6px;border:1px solid #94a3b8;font-size:13px;width:135px;" />
              <button id="btn-submit-streak" class="btn" style="height:30px;min-height:0;min-width:0;padding:0 12px;border-radius:6px;border:none;background:#2563eb;color:#fff;font-size:13px;font-weight:700;cursor:pointer;">Save</button>
            </div>`:"",H={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#bfa373"},Z=O?"":`<div class="lb-seg" style="margin-top:8px;">
              <button class="lb-seg-btn ${_n==="daily"?"active":""}" data-sp="daily">Daily</button>
              <button class="lb-seg-btn ${_n==="weekly"?"active":""}" data-sp="weekly">Weekly</button>
              <button class="lb-seg-btn ${_n==="monthly"?"active":""}" data-sp="monthly">Monthly</button>
              <button class="lb-seg-btn ${_n==="all"?"active":""}" data-sp="all">All Time</button>
            </div>
            <div class="pitch-chips">
              ${["green","dusty","bouncy","flat"].map(q=>`<button class="pitch-chip ${Ii===q?"active":""}" data-sp-pitch="${q}" style="${Ii===q?"background:#1e293b;color:#fbbf24;":"background:#f1f5f9;color:#0f172a;"}">
                      <span class="pitch-dot" style="background:${H[q]}"></span>${q}
                    </button>`).join("")}
            </div>`,G=O?"":hu?'<div style="font-size:12px;opacity:0.7;margin-top:8px;">Loading Top 10...</div>':na.length>0?(()=>{const q=_n==="all",se=q?"24px 1fr 40px 44px 36px 34px":"28px 1fr 54px 54px";return`${Z}<div style="margin-top:6px;text-align:left;max-height:170px;overflow:auto;font-size:12px;">
                  <div style="display:grid;grid-template-columns:${se};gap:4px;font-size:11px;font-weight:800;opacity:0.65;padding:2px 0;">
                    <span>#</span><span>Name</span><span style="text-align:right;">${q?"Strk":"Streak"}</span><span style="text-align:right;">${q?"Pts":"Points"}</span>${q?'<span style="text-align:right;">Lives</span><span style="text-align:right;">Days</span>':""}
                  </div>
                  ${na.map((be,$e)=>{const ee=!!(ml&&be.id===ml)?"background:rgba(250,204,21,0.34);border:1px solid #eab308;border-radius:6px;padding:3px 6px;margin:2px 0;":"padding:3px 0;border-bottom:1px solid rgba(15,23,42,0.08);";return`<div style="display:grid;grid-template-columns:${se};gap:4px;align-items:center;${ee}">
                          <span>#${$e+1}</span>
                          <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${be.name}${be.isGuest?" (G)":""}</strong>
                          <span style="text-align:right;">${be.streak}</span>
                          <span style="text-align:right;">${be.points}</span>
                          ${q?`<span style="text-align:right;opacity:0.85;">${be.lives_burnt??"-"}</span><span style="text-align:right;opacity:0.85;">${$u(be.createdAt)}</span>`:""}
                        </div>`}).join("")}
                  ${Lm(Nl,_n,Ii)}
                </div>`})():`${Z}<div style="font-size:12px;opacity:0.7;margin-top:6px;">No ${Ii}-pitch streaks for ${_n==="all"?"all time":_n} yet.</div>`,re=_t?`<div style="font-size:13px;font-weight:700;color:#b91c1c;margin-top:5px;">Last ball: ${_t.reason}</div>${vu()}`:"";m=`
          <div class="result-card" style="min-width:290px;">
            <div style="font-size:21px;font-weight:900;margin-bottom:4px;">Streak Ended!</div>
            <div>Best Streak: <strong>${Ut}</strong> &nbsp;|&nbsp; Points: <strong>${It}</strong></div>
            <div><button id="btn-share-result" class="btn-share-result">📤 Share Result</button></div>
            ${re}
            ${X}
            ${G}
          </div>
        `}else m=`
          <div class="result-card">
            <div style="font-size:22px;font-weight:900;margin-bottom:6px;">Match Complete!</div>
            <div>Total Points: <strong>${It}</strong></div>
            <div>Accuracy: <strong>${u}%</strong> (${sn}/${Wt})</div>
            ${U}
          </div>
        `}let g="";const _=kt>=6&&Sr.length>0,x=!bt&&_&&(fe==="result"||fe==="match_over"||fe==="ready"&&kt>=6)?'<button id="btn-view-over" class="btn btn-secondary-pill">🎯 View over</button>':"";if(fe==="mp_lobby"&&zt){const R=zt.players.filter(k=>!k.disconnected).length;g=`
      <div class="bottom-actions">
        ${zt.hostId===zt.myId?`<button id="btn-mp-lobby-start" class="btn btn-primary" ${R<2?'disabled style="opacity:0.55;"':""}>${R<2?"Waiting for 2+ Players":"Start Match"}</button>`:""}
        <button id="btn-mp-lobby-leave" class="btn btn-secondary-pill">Leave Room</button>
      </div>
    `}else if(fe==="over_view")g='<button id="btn-close-over" class="btn btn-primary">Close</button>';else if(bt&&fe==="result")g=`<div class="bottom-actions"><button id="btn-mp-next" class="btn btn-primary" ${sa?"disabled":""}>${Im()}</button></div>`;else if(!bt&&(fe==="ready"||fe==="result")){if(!Br&&!zr&&!Ls){const R=fe==="ready"?yu()?"Start over":"Bowl":"Next";g=`<div class="bottom-actions">${x}<button id="btn-bowl" class="btn btn-primary">${R}</button></div>`}}else if(fe==="match_over"){const R=!bt&&!tn&&(!de||!ii),k=R?`<button id="btn-play-again" class="btn btn-primary">${de?"Try Again":"Play Again"}</button>`:"",O=`<button id="btn-back-menu" class="btn btn-primary" ${R?'style="background:#475569;"':""}>Main Menu</button>`;g=bt&&du&&fu?'<div style="display:flex;gap:10px;margin:0 auto;"><button id="btn-rematch" class="btn btn-primary">Rematch</button><button id="btn-back-menu" class="btn btn-primary" style="background:#475569;">Menu</button></div>':x&&R?`<div class="bottom-actions bottom-actions--stacked">${x}<div class="bottom-actions-pair">${k}${O}</div></div>`:`<div class="bottom-actions">${x}${k}${O}</div>`}else fe==="deciding"&&(g=!!_t?.missesBody?`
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
    `);const y=!bt&&!de?.cameraLock&&(fe==="ready"||fe==="result"),E=Mr.length>0?Mr:ws,S=E.map((R,U)=>({p:R,rank:U+1}));let T=S;if(!Mo&&S.length>3){const R=S.findIndex(U=>U.p.id===aa);R>=3?T=[S[0],S[1],S[R]]:T=S.slice(0,3)}const L=bt?`<div class="hud-pill hud-mp-board" style="font-size:11px;min-width:140px;pointer-events:auto;">
        ${oa?`<div style="font-weight:800;color:#fbbf24;margin-bottom:3px;">Room: ${oa}</div>`:""}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;gap:6px;">
          <span style="font-weight:800;">Leaderboard</span>
          ${E.length>3?`<button id="btn-toggle-mp-board" aria-label="${Mo?"Collapse leaderboard":"Expand leaderboard"}" style="width:20px;height:20px;padding:0;line-height:18px;text-align:center;border-radius:5px;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.14);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">${Mo?"−":"+"}</button>`:""}
        </div>
        ${T.map(({p:R,rank:U})=>{const k=R.id===aa;return`<div style="${k?"color:#4ade80;font-weight:800;":""}">${U}. ${R.name}${k?" (You)":""}${R.disconnected?" (DC)":""}: <strong>${R.points}</strong></div>`}).join("")}
      </div>`:"",b={fpv:"Umpire",broadcast:"Broadcast",keeper:"Keeper"},M=y?`<div class="hud-cam-row">
        ${["fpv","broadcast","keeper"].map(R=>`<button data-cam="${R}" class="hud-cam-btn ${wt.getCameraView()===R?"active":""}">${b[R]}</button>`).join("")}
      </div>`:"";nw.innerHTML=`
    <div class="hud-top">
      <div class="hud-pill hud-stats">
        <div><span style="white-space:nowrap;"><strong>Pts:</strong>&nbsp;${n}</span> | ${de?de.goalType==="streak"?`<span style="white-space:nowrap;"><strong>Streak:</strong>&nbsp;${o}/${de.goalValue}</span>${de.drsLivesEnabled?` | <span style="white-space:nowrap;"><strong>❤️:</strong>&nbsp;${l}</span>`:""}${c?" | <strong>⚡2.0s</strong>":""}`:`<span style="white-space:nowrap;"><strong>${de.goalType==="fastCalls"?"Fast":"Goal"}:</strong>&nbsp;${de.goalType==="points"?n:de.goalType==="fastCalls"?h:r}/${de.goalValue}</span> | <span style="white-space:nowrap;"><strong>Left:</strong>&nbsp;${f}</span>${de.maxWrong!==void 0?` | <span style="white-space:nowrap;"><strong>Wrong:</strong>&nbsp;${Math.max(0,i-r)}/${de.maxWrong}</span>`:""}`:ze.streakMode?`<span style="white-space:nowrap;"><strong>Streak:</strong>&nbsp;${o}</span> | <span style="white-space:nowrap;"><strong>❤️:</strong>&nbsp;${l}</span>${c?" | <strong>⚡2.0s</strong>":""}`:`<span style="white-space:nowrap;"><strong>Over:</strong>&nbsp;${Dt}/${ze.overs}</span> | <span style="white-space:nowrap;"><strong>Acc:</strong>&nbsp;${u}%</span> | <span style="white-space:nowrap;"><strong>Left:</strong>&nbsp;${f}</span>`}${bt&&Cn>0&&fe!=="mp_lobby"&&fe!=="mp_over_break"&&fe!=="match_over"?` | <span style="white-space:nowrap;"><strong>Time:</strong>&nbsp;<span id="mp-over-rem">${Math.max(0,Math.ceil((Cn-Date.now())/1e3))}s</span></span>`:""}${v}</div>
        <div style="font-size:12px;opacity:0.8;">${p} | <span style="white-space:nowrap;">DRS:&nbsp;${a}/1</span></div>
        ${M}
      </div>
      <div class="hud-top-right">
        ${L}
        <div class="hud-top-actions">
          ${fe==="ready"||fe==="result"?'<button id="btn-scoring-help" class="hud-home" aria-label="Scoring Rules" title="Scoring Rules">?</button>':""}
          <button id="btn-home" class="hud-home" aria-label="Home" title="Home">🏠</button>
          ${Pl.showFps?`<div class="hud-pill" id="fps-meter">${mu}</div>`:""}
        </div>
      </div>
    </div>
    <div class="hud-center">
      ${m}
    </div>
    ${fe==="drs_intro"&&br?`<div class="drs-review-pop">${br.reviewingTeam==="batting"?"📺 BATTER REVIEWS!":"📺 BOWLER REVIEWS!"}</div>`:""}
    ${Br?'<div class="life-earned-pop">❤️ +1 LIFE EARNED!</div>':""}
    ${zr?'<div class="life-burned-pop">💔 LIFE BURNT!</div>':""}
    <div class="hud-bottom">${g}</div>
  `,document.getElementById("btn-bowl")?.addEventListener("click",aw),document.getElementById("btn-close-streak10")?.addEventListener("click",()=>{ht.playUiClick(),Ls=!1,st()}),document.getElementById("btn-mp-lobby-start")?.addEventListener("click",()=>{ht.unlock(),ht.playUiClick(),gi?.startRoom()}),document.getElementById("btn-mp-lobby-leave")?.addEventListener("click",Ol),document.getElementById("btn-toggle-mp-lobby")?.addEventListener("click",()=>{sl=!sl,st()}),document.getElementById("btn-toggle-mp-board")?.addEventListener("click",()=>{Mo=!Mo,st()}),document.getElementById("btn-mp-next")?.addEventListener("click",()=>{ht.unlock(),ht.playUiClick(),Dm()}),document.getElementById("btn-view-over")?.addEventListener("click",()=>{cp=fe,fe="over_view",wt.showOverSummary(Sr.map((R,U)=>({samples:R.samples,color:hp[U%6],label:String(U+1)}))),st()}),document.getElementById("btn-close-over")?.addEventListener("click",()=>{fe=cp,wt.clearOverSummary(),st()}),document.getElementById("btn-rematch")?.addEventListener("click",()=>gi?.rematch()),document.getElementById("btn-play-again")?.addEventListener("click",()=>{if(ht.unlock(),ht.playUiClick(),de){ii=!1,Il=!1,Ts(ze),de.streakMode&&de.drsLivesEnabled&&(rs=!0);return}Ts(ze)}),document.getElementById("btn-back-menu")?.addEventListener("click",Ol),document.getElementById("btn-home")?.addEventListener("click",rw),document.getElementById("btn-close-scoring")?.addEventListener("click",()=>{ht.unlock(),ht.playUiClick(),Ui=!1,st()}),document.getElementById("btn-scoring-help")?.addEventListener("click",()=>{ht.unlock(),ht.playUiClick(),Ui=!Ui,st()}),document.getElementById("btn-out")?.addEventListener("click",()=>$n("OUT")),document.getElementById("btn-not-out")?.addEventListener("click",()=>$n("NOT_OUT")),document.getElementById("btn-wide")?.addEventListener("click",()=>$n("WIDE")),document.getElementById("btn-fair")?.addEventListener("click",()=>$n("FAIR")),document.getElementById("btn-submit-streak")?.addEventListener("click",async()=>{const U=(document.getElementById("streak-name-input")?.value??"").trim()||"Umpire";localStorage.setItem("howzat_player_name",U),cu=!0;try{ml=(await cn.submitStreak({name:U,streak:Ut,points:It,callMode:ze.callMode??"lbw_only",pitch:ze.pitch,isGuest:!hn.getUser(),lives_burnt:Fr})).entry?.id??null}catch{}gl(_n,ze.pitch)}),document.getElementById("btn-share-result")?.addEventListener("click",async()=>{ht.playUiClick();const R=document.getElementById("btn-share-result"),U=cw(),O=document.getElementById("streak-name-input")?.value?.trim()||hn.getUser()?.name||hn.getUser()?.email.split("@")[0]||localStorage.getItem("howzat_player_name")||"Umpire",X=de?.dateKey??new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),H=await ew({mode:de?"daily":"streak",playerName:O,dateLabel:X,dateKey:de?.dateKey,dailyCompleted:ii,pitch:de?.pitch??ze.pitch,streak:Ut,points:It,correctCount:sn,ballsJudged:Wt,livesBurnt:Fr,ballOutcomes:Ji});if(H){const Z=new File([H],"howzat-result.png",{type:"image/png"}),G=navigator;if(typeof G.share=="function"&&(!G.canShare||G.canShare({files:[Z]})))try{await G.share({files:[Z],title:"Howzat Umpire Result",text:U}),R&&(R.textContent="✅ Shared!",window.setTimeout(()=>{R.isConnected&&(R.textContent="📤 Share Result")},2e3));return}catch(se){if(se instanceof DOMException&&se.name==="AbortError")return}const re=URL.createObjectURL(H),q=document.createElement("a");q.href=re,q.download="howzat-result.png",document.body.appendChild(q),q.click(),document.body.removeChild(q),window.setTimeout(()=>URL.revokeObjectURL(re),1e3)}try{navigator.clipboard?.writeText&&await navigator.clipboard.writeText(U)}catch{}R&&(R.textContent=H?"✅ Image Saved!":"✅ Copied!",window.setTimeout(()=>{R.isConnected&&(R.textContent="📤 Share Result")},2e3))}),document.querySelectorAll("[data-sp]").forEach(R=>{R.addEventListener("click",()=>{gl(R.getAttribute("data-sp"),Ii)})}),document.querySelectorAll("[data-sp-pitch]").forEach(R=>{R.addEventListener("click",()=>{gl(_n,R.getAttribute("data-sp-pitch"))})}),document.querySelectorAll("[data-cam]").forEach(R=>{R.addEventListener("click",()=>{const U=R.getAttribute("data-cam");wt.setCameraView(U),st()})})}let up=window.innerHeight>window.innerWidth;window.addEventListener("resize",()=>{const s=window.innerHeight>window.innerWidth;s!==up&&fe!=="appeal"&&(up=s,st())});window.addEventListener("keydown",s=>{if(fe!=="deciding")return;const e=s.key.toLowerCase();_t?.missesBody?e==="w"?$n("WIDE"):(e==="f"||e==="n")&&$n("FAIR"):e==="y"?$n("OUT"):e==="n"&&$n("NOT_OUT")});st();Cl.init({onBackButton:()=>{if(hn.isVisible()){hn.handleBack()||confirm("Exit HOWZAT!?")&&Cl.exitApp();return}wt.setPaused(!0),ht.suspend();const s=performance.now();confirm("Pause / Quit match?")?(wt.setPaused(!1),ht.resume(),Ol()):(Vr+=performance.now()-s,wt.setPaused(!1),ht.resume())},onPause:()=>{if(wt.setPaused(!0),ht.suspend(),tn&&hn.getUser()){const s=hn.getCareerSave();s&&cn.saveCareer(s)}},onResume:()=>{wt.setPaused(!1),ht.resume()}});function Vm(s){if(document.getElementById("runtime-err-banner"))return;const e=document.createElement("div");e.id="runtime-err-banner",e.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.82);display:flex;align-items:center;justify-content:center;padding:18px;",e.innerHTML=`
    <div class="result-card" style="max-width:340px;text-align:center;">
      <div style="font-size:18px;font-weight:900;color:#b91c1c;margin-bottom:6px;">Something went wrong</div>
      <div style="font-size:13px;opacity:0.85;margin-bottom:12px;">${s||"An unexpected error occurred."}</div>
      <div style="display:flex;gap:8px;justify-content:center;">
        <button id="btn-err-continue" class="btn btn-primary" style="background:#475569;padding:8px 14px;font-size:13px;">Continue</button>
        <button id="btn-err-reload" class="btn btn-primary" style="padding:8px 14px;font-size:13px;">Reload</button>
      </div>
    </div>
  `,document.body.appendChild(e),document.getElementById("btn-err-continue")?.addEventListener("click",()=>e.remove()),document.getElementById("btn-err-reload")?.addEventListener("click",()=>location.reload())}window.addEventListener("error",s=>{Vm(s.message)});window.addEventListener("unhandledrejection",s=>{const e=s.reason instanceof Error?s.reason.message:String(s.reason??"Unexpected promise error");Vm(e)});export{Am as W};
