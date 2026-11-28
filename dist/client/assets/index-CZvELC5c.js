var Dp=Object.defineProperty;var Up=(s,e,t)=>e in s?Dp(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var U=(s,e,t)=>Up(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Np={Club:60,Domestic:70,International:80,"Elite Panel":88},da=[{id:"club-1",tier:"Club",title:"Village Green Cup",venue:"Oakfield Oval",conditions:"day",pitch:"flat",format:"limited",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-2",tier:"Club",title:"County Shield",venue:"Meadowbrook Park",conditions:"overcast",pitch:"green",format:"test",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-3",tier:"Club",title:"Harbour Twilight",venue:"Portside Ground",conditions:"night",pitch:"bouncy",format:"limited",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-4",tier:"Club",title:"Dustbowl Derby",venue:"Redstone Club",conditions:"day",pitch:"dusty",format:"test",overs:1,difficulty:"realistic",requiredAccuracy:60},{id:"dom-1",tier:"Domestic",title:"Metro T20 Trophy",venue:"Apex Arena",conditions:"night",pitch:"flat",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-2",tier:"Domestic",title:"Highland Four-Day",venue:"Lochside Oval",conditions:"overcast",pitch:"green",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-3",tier:"Domestic",title:"Southern Blast",venue:"Velox Stadium",conditions:"day",pitch:"bouncy",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-4",tier:"Domestic",title:"Plateau Championship",venue:"Deccan Bowl",conditions:"day",pitch:"dusty",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"int-1",tier:"International",title:"Emerald Isle Test",venue:"Gale Park",conditions:"overcast",pitch:"green",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-2",tier:"International",title:"Monsoon Cup ODI",venue:"Lotus Dome",conditions:"night",pitch:"dusty",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-3",tier:"International",title:"Outback Series",venue:"Sunburst Oval",conditions:"day",pitch:"bouncy",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-4",tier:"International",title:"Capital Clash",venue:"Crown Pavilion",conditions:"night",pitch:"flat",format:"limited",overs:5,difficulty:"realistic",requiredAccuracy:80},{id:"elite-1",tier:"Elite Panel",title:"World Test Final",venue:"Sovereign Ground",conditions:"overcast",pitch:"green",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-2",tier:"Elite Panel",title:"Champions Night Final",venue:"Aurora Stadium",conditions:"night",pitch:"flat",format:"limited",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-3",tier:"Elite Panel",title:"Desert Decider",venue:"Mirage Arena",conditions:"day",pitch:"dusty",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-4",tier:"Elite Panel",title:"Grand Slam Trophy",venue:"Solaris Oval",conditions:"day",pitch:"bouncy",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88}];function Op(){return{tierIndex:0,assignmentIndex:0,umpireRating:1e3,completedAssignments:[],unlockedVenues:["Oakfield Oval"],activeMatch:null}}const Ct=20.12,fa=1.22,To=1.32,Yn=.711,Fp=.2286,Ze=Fp/2,ds=.019,Zr=.072,rt=Zr/2,Bp=.16,kp=1.225,zp=.47,Hp=Math.PI*rt*rt,Vp=240,Mt=1/Vp,Jr=5,Gp=3,Wp=1.6,Xp=.6,Qa=1,uc=1.65,ba=Ct+1.1;function Ha(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function nt(s,e,t){return e+s()*(t-e)}function el(s,e,t){return Math.floor(s()*(t-e+1))+e}function sn(s,e=.5){return s()<e}function lf(s,e){return e[Math.floor(s()*e.length)]}function zi(s,...e){let t=s>>>0;for(const n of e)t^=n>>>0,t=Math.imul(t,2246822507)>>>0,t^=t>>>13,t=Math.imul(t,3266489909)>>>0,t^=t>>>16;return t>>>0}function Va(){return{battingReviews:1,fieldingReviews:1}}function qp(s){return s.truth==="UMPIRES_CALL"?!1:s.batFirst||s.batAfterPad?s.batFirst&&s.minMargin>=Zr:s.minMargin>=Zr}function $p(s){const{seed:e,decision:t,verdict:n,drsState:i}=s,r={...i};if(t===null)return{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r};if(qp(n))return{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r};const o=Ha(zi(e,t==="OUT"?101:202));return t==="OUT"?i.battingReviews<=0||o()>=.35?{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r}:n.truth==="UMPIRES_CALL"?(r.battingReviews=Math.max(0,r.battingReviews-1),{reviewed:!0,reviewingTeam:"batting",banner:"Umpire's call",overturned:!1,nextDrsState:r}):n.truth==="NOT_OUT"?{reviewed:!0,reviewingTeam:"batting",banner:"Decision overturned",overturned:!0,nextDrsState:r}:(r.battingReviews=Math.max(0,r.battingReviews-1),{reviewed:!0,reviewingTeam:"batting",banner:"Decision stands",overturned:!1,nextDrsState:r}):i.fieldingReviews<=0||o()>=.4?{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r}:n.truth==="UMPIRES_CALL"?(r.fieldingReviews=Math.max(0,r.fieldingReviews-1),{reviewed:!0,reviewingTeam:"fielding",banner:"Umpire's call",overturned:!1,nextDrsState:r}):n.truth==="OUT"?{reviewed:!0,reviewingTeam:"fielding",banner:"Decision overturned",overturned:!0,nextDrsState:r}:(r.fieldingReviews=Math.max(0,r.fieldingReviews-1),{reviewed:!0,reviewingTeam:"fielding",banner:"Decision stands",overturned:!1,nextDrsState:r})}function ph(s){const e=s.arm==="right"?"Right-arm":"Left-arm";switch(s.style){case"fast":return`${e} fast`;case"fast_medium":return`${e} fast-medium`;case"medium_fast":return`${e} seam`;case"off_spin":return s.arm==="right"?"Right-arm off-spin":"Left-arm orthodox spin";case"leg_spin":return s.arm==="right"?"Right-arm leg-spin":"Left-arm wrist spin (chinaman)"}}const bt=s=>({special:!0,speedMult:1,turnMult:1,driftMult:1,swingMult:1,seamMult:1,bounceDelta:0,paceRetentionDelta:0,...s}),fr={offBreak:bt({key:"off_break",name:"Off-break",special:!1}),leftArmBreak:bt({key:"stock_turn",name:"Stock (turns away)",special:!1}),legBreak:bt({key:"leg_break",name:"Leg-break",special:!1}),chinaman:bt({key:"chinaman",name:"Chinaman",special:!1}),seam:bt({key:"stock",name:"Stock ball",special:!1})},tl={off_spin_right:[bt({key:"doosra",name:"Doosra",turnMult:-.85,driftMult:-.6}),bt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.3,bounceDelta:.07,speedMult:.97}),bt({key:"arm_ball",name:"Arm ball",turnMult:.05,driftMult:-1.4,speedMult:1.08,bounceDelta:-.04,paceRetentionDelta:.04}),bt({key:"carrom_ball",name:"Carrom ball",turnMult:-.7,driftMult:.2,speedMult:1.04})],off_spin_left:[bt({key:"arm_ball",name:"Arm ball",turnMult:.05,driftMult:-1.4,speedMult:1.08,bounceDelta:-.04,paceRetentionDelta:.04}),bt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.3,bounceDelta:.07,speedMult:.97}),bt({key:"quicker_one",name:"Quicker one",turnMult:.4,speedMult:1.12,bounceDelta:-.03,paceRetentionDelta:.04})],leg_spin_right:[bt({key:"googly",name:"Googly",turnMult:-.9,driftMult:-.5}),bt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.2,bounceDelta:.08,speedMult:.97}),bt({key:"flipper",name:"Flipper",turnMult:.1,driftMult:0,speedMult:1.1,bounceDelta:-.1,paceRetentionDelta:.06}),bt({key:"slider",name:"Slider",turnMult:.15,driftMult:.4,speedMult:1.06,bounceDelta:-.05,paceRetentionDelta:.04})],leg_spin_left:[bt({key:"wrong_un",name:"Wrong'un",turnMult:-.9,driftMult:-.5}),bt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.2,bounceDelta:.08,speedMult:.97}),bt({key:"flipper",name:"Flipper",turnMult:.1,driftMult:0,speedMult:1.1,bounceDelta:-.1,paceRetentionDelta:.06})],pace:[bt({key:"inswinging_yorker",name:"Inswinging yorker",swingMult:1.2,swingDir:1,length:"yorker",speedMult:1.02}),bt({key:"off_cutter",name:"Off-cutter",speedMult:.88,swingMult:.3,seamMult:1.8,seamDir:1}),bt({key:"leg_cutter",name:"Leg-cutter",speedMult:.88,swingMult:.3,seamMult:1.8,seamDir:-1}),bt({key:"slower_ball",name:"Slower ball",speedMult:.8,swingMult:.5,seamMult:.6,bounceDelta:-.03}),bt({key:"reverse_swing",name:"Reverse swing",swingMult:1.3,lateSwing:.8,swingDir:1})]};function Kp(s,e,t){const n=t==="easy"?.12:.2,i=e()<n;let r,o;return s.style==="off_spin"?(r=s.arm==="right"?fr.offBreak:fr.leftArmBreak,o=tl[s.arm==="right"?"off_spin_right":"off_spin_left"]):s.style==="leg_spin"?(r=s.arm==="right"?fr.legBreak:fr.chinaman,o=tl[s.arm==="right"?"leg_spin_right":"leg_spin_left"]):(r=fr.seam,o=tl.pace),i?o[Math.floor(e()*o.length)%o.length]:r}function Yp(s){return s==="right"?1:-1}const jh={yorker:"Yorker",full:"Full",good:"Good length",back_of_length:"Back of a length",short:"Short"};function Zh(s,e){if(e)switch(s){case"yorker":return[1.55,1.9];case"full":return[1.9,3];case"good":return[3,4.6];case"back_of_length":case"short":return[4.6,6.2]}switch(s){case"yorker":return[1.55,1.95];case"full":return[1.95,3.4];case"good":return[3.4,6];case"back_of_length":return[6,7.6];case"short":return[7.6,9.2]}}function jp(s,e,t){const n=e();return t==="easy"?n<.35?"full":n<.85?"good":"back_of_length":s?n<.06?"yorker":n<.36?"full":n<.82?"good":"back_of_length":n<.08?"yorker":n<.3?"full":n<.68?"good":n<.9?"back_of_length":"short"}function Eo(s){return Math.atan2(s.x,-s.z)*180/Math.PI}function Jh(s,e){let t=s[0];for(const n of s)if(n.t<=e)t=n;else break;return t}function cf(s,e){const t=s.releaseVel,n=Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)*3.6,i=s.batsmanHand==="right"?1:-1,r=Eo(e.samples[1]?.vel??t),o=s.bowler.isSpinner;let a,l=0;const c=e.bounceTime==null||e.bouncePos==null;if(c)a=Eo(Jh(e.samples,e.impactTime-.005).vel)-r;else{const u=e.bounceTime,d=Jh(e.samples,u-1e-4).vel,f=Eo(d);a=f-r;const p=s.paceRetention;l=Eo({x:d.x*p+s.seamDeviation+s.spinDeviation,z:d.z*p})-f}const h=u=>Math.round(u*10)/10||0;return{speedKmh:h(n),airLabel:o?"Drift":"Swing",airDeg:h(a*i),pitchLabel:o?"Spin":"Seam",pitchDeg:h(l*i),fullToss:c}}function nl(s){const e=Math.abs(s);return e<.1?"0.0°":`${e.toFixed(1)}° ${s>0?"in":"away"}`}function hf(s,e){return e==="right"?s:-s}function Zp(s,e){if(s===null)return{zone:"full_toss",margin:1};const t=hf(s,e);return t>Ze?{zone:"outside_leg",margin:t-Ze}:t<-Ze?{zone:"outside_off",margin:-Ze-t}:{zone:"in_line",margin:Math.min(Ze-Math.abs(t))}}function Jp(s,e,t){const n=hf(s,e);if(n>=Ze+rt)return{zone:"outside_leg",margin:n-(Ze+rt)};if(n>Ze)return{zone:"umpires_call",margin:Math.min(n-Ze,Ze+rt-n)};if(n<-Ze){const r=-n-Ze;return r>=rt?{zone:"outside_off",margin:r-rt}:t?{zone:"umpires_call",margin:Math.min(r,rt-r)}:{zone:"outside_off",margin:r}}return{zone:"in_line",margin:Ze-Math.abs(n)}}function Qp(s,e){const t=Math.abs(s),n=t<=Ze,i=e>=0&&e<=Yn;if(n&&i){const l=Ze-t,c=Math.min(e,Yn-e);return{zone:"hitting",margin:Math.min(l,c)}}const r=Math.max(0,t-Ze),o=e<0?-e:Math.max(0,e-Yn),a=Math.hypot(r,o);return a<rt?{zone:"umpires_call",margin:Math.min(a,rt-a)}:{zone:"missing",margin:a-rt}}function em(s,e){const t=e.shot!=="no_shot",n=Zp(s.bouncePos?s.bouncePos.x:null,e.batsmanHand),i=Jp(s.impactPos.x,e.batsmanHand,t),r=Qp(s.stumpsPos.x,s.stumpsPos.y),o=Math.min(n.margin,i.margin,r.margin);if(s.batFirst)return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!0,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — bat before pad (inside edge)",minMargin:o};if(n.zone==="outside_leg")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — pitched outside leg",minMargin:o};if(i.zone==="outside_leg")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — impact outside leg",minMargin:o};if(i.zone==="outside_off"&&t)return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — impact outside off (shot offered)",minMargin:o};if(r.zone==="missing")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — missing the stumps",minMargin:o};if(i.zone==="umpires_call"||r.zone==="umpires_call"){const h=i.zone==="umpires_call"&&r.zone==="umpires_call"?"impact & wickets":i.zone==="umpires_call"?"impact":"wickets";return{truth:"UMPIRES_CALL",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:`UMPIRE'S CALL — marginal on ${h}`,minMargin:o}}const a=n.zone==="full_toss"?"full toss":n.zone==="outside_off"?"pitched outside off":"pitched in line",l=i.zone==="outside_off"&&!t?"impact outside off (no shot offered)":"impact in line",c=`OUT — ${a}, ${l}, hitting stumps`;return{truth:"OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:c,minMargin:o}}function ut(s){return{x:s.x,y:s.y,z:s.z}}function il(s,e){const t=Math.hypot(s.x,s.y,s.z);if(t<1e-6)return{ax:0,ay:-9.81,az:0};const n=.5*kp*zp*Hp*t/Bp;return{ax:-n*s.x,ay:-9.81-n*s.y,az:-n*s.z}}function Ao(s){const e=[],t=ut(s.releasePos),n=ut(s.releaseVel);let i=0,r=!1,o=null,a=null,l=!1,c=ut(s.padTarget),h=0,u=ut(n),d=!1,f=0,p=!1;const m=Math.ceil(5/Mt);e.push({t:i,pos:ut(t),vel:ut(n)});for(let N=0;N<m;N++){const z=ut(t),K=i;!d&&s.hasEdge&&s.batFirst&&t.z<=s.padTarget.z+.35&&(n.x+=s.edgeDeflection.x,n.y+=s.edgeDeflection.y,n.z+=s.edgeDeflection.z,d=!0);const V=il(n);let J=V.ax;const G=V.ay,re=V.az;if(!l&&!r){const j=Math.min(1,Math.max(0,(s.releasePos.z-t.z)/Math.max(1,s.releasePos.z-s.padTarget.z))),ie=.4+1.2*j*j*(1+s.lateSwingFactor),Se=.5+1*j*j;J+=s.swingAccel*ie+s.driftAccel*Se}if(n.x+=J*Mt,n.y+=G*Mt,n.z+=re*Mt,t.x+=n.x*Mt,t.y+=n.y*Mt,t.z+=n.z*Mt,i+=Mt,t.y<=rt&&(t.y=rt,n.y<0&&(!r&&!l&&t.z>.2&&t.z<Ct?(r=!0,o=ut(t),a=i,n.y=Math.abs(n.y)*s.restitution,n.z*=s.paceRetention,n.x=n.x*s.paceRetention+s.seamDeviation+s.spinDeviation):(n.y=Math.abs(n.y)*.45,n.x*=.85,n.z*=.85)),l&&(n.x*=1-2.8*Mt,n.z*=1-2.8*Mt)),!l&&t.z<=s.padTarget.z){const j=z.z-t.z,ie=j>1e-6?(z.z-s.padTarget.z)/j:1;h=K+ie*Mt,c={x:z.x+ie*(t.x-z.x),y:Math.max(rt,z.y+ie*(t.y-z.y)),z:s.padTarget.z},u=ut(n),l=!0;const Se=c.x>=0?1:-1;n.x=Se*(1.8+Math.abs(n.x)*.4),n.y=Math.max(.8,Math.abs(n.y)*.25),n.z=Math.abs(n.z)*.14+.8,!d&&s.hasEdge&&s.batAfterPad&&(n.x+=s.edgeDeflection.x,n.y+=s.edgeDeflection.y,d=!0)}if((N%2===0||l)&&e.push({t:i,pos:ut(t),vel:ut(n)}),l&&!p){const j=i-h,ie=Math.hypot(n.x,n.y,n.z);if((j>=Xp&&ie<=Wp||j>=Qa)&&(f=i,p=!0,j>=Qa))break}if(p&&i>=f+.25)break}p||(f=h+Qa);const g=[],y=ut(c),x=ut(u);let _=h,A=r,w={x:y.x,y:y.y,z:0},T=!1;g.push({t:_,pos:ut(y),vel:ut(x)});for(let N=0;N<480;N++){const z=ut(y),K=il(x),V=K.ax+(A?0:s.swingAccel*(1.6+1.2*s.lateSwingFactor)+s.driftAccel*1.5);if(x.x+=V*Mt,x.y+=K.ay*Mt,x.z+=K.az*Mt,y.x+=x.x*Mt,y.y+=x.y*Mt,y.z+=x.z*Mt,_+=Mt,y.y<=rt&&(y.y=rt,x.y<0&&(x.y=Math.abs(x.y)*s.restitution,x.z*=s.paceRetention,x.x=x.x*s.paceRetention+(A?0:s.seamDeviation+s.spinDeviation),A=!0)),y.z<=0){const J=z.z-y.z,G=J>1e-6?z.z/J:1;w={x:z.x+G*(y.x-z.x),y:Math.max(rt,z.y+G*(y.y-z.y)),z:0},g.push({t:_,pos:ut(w),vel:ut(x)}),T=!0;break}N%2===0&&g.push({t:_,pos:ut(y),vel:ut(x)})}T||(w=ut(y));const P=[],S=ut(s.releasePos),M=ut(s.releaseVel);let D=0,F=!1;P.push({t:D,pos:ut(S),vel:ut(M)});for(let N=0;N<m;N++){const z=il(M);if(M.x+=z.ax*Mt,M.y+=z.ay*Mt,M.z+=z.az*Mt,S.x+=M.x*Mt,S.y+=M.y*Mt,S.z+=M.z*Mt,D+=Mt,S.y<=rt&&(S.y=rt,M.y<0&&!F&&(F=!0,M.y=Math.abs(M.y)*s.restitution,M.z*=s.paceRetention,M.x*=s.paceRetention)),N%2===0&&P.push({t:D,pos:ut(S),vel:ut(M)}),S.z<=s.padTarget.z||D>=h){P.push({t:D,pos:ut(S),vel:ut(M)});break}}return{samples:e,naturalSamples:P,predictedSamples:g,bouncePos:o,bounceTime:a,impactPos:c,impactTime:h,ballDeadTime:f,stumpsPos:w,batFirst:s.batFirst,batAfterPad:s.batAfterPad}}const tm=[{name:"R. Kalyan",arm:"right",style:"fast",isSpinner:!1},{name:"M. Vance",arm:"left",style:"fast",isSpinner:!1},{name:"T. Sterling",arm:"right",style:"fast_medium",isSpinner:!1},{name:"M. Siddu",arm:"right",style:"medium_fast",isSpinner:!1},{name:"D. Morales",arm:"left",style:"medium_fast",isSpinner:!1},{name:"A. Perera",arm:"right",style:"off_spin",isSpinner:!0},{name:"K. Thorne",arm:"left",style:"off_spin",isSpinner:!0},{name:"S. Naidoo",arm:"right",style:"leg_spin",isSpinner:!0},{name:"J. Vance-Kerr",arm:"left",style:"leg_spin",isSpinner:!0}];function mo(s){const e=Ha(s),t=lf(e,tm),n=sn(e,.5)?"over":"around",i=sn(e,.25)?el(e,2,6):null,r=sn(e,.72)?"right":"left",o=["A","A","A","B","B","B"];for(let c=o.length-1;c>0;c--){const h=el(e,0,c);[o[c],o[h]]=[o[h],o[c]]}const a=sn(e,.5),l=el(e,1,6);return{bowler:t,initialSide:n,switchAtBall:i,batsmanHand:r,balance:o,aIsOut:a,ucBall:l}}function nm(s,e,t){const n=Math.min(6,Math.max(1,e))-1;return t==="realistic"&&e===s.ucBall?"UMPIRES_CALL":s.balance[n]==="A"===s.aIsOut?"OUT":"NOT_OUT"}function im(s,e,t){switch(s){case"green":return{restitution:nt(t,.5,.57),paceRetention:nt(t,.88,.93),seamMax:e?.15:1.15,spinMult:.55};case"dusty":return{restitution:nt(t,.42,.5)-(sn(t,.12)?.08:0),paceRetention:nt(t,.78,.86),seamMax:e?.25:.6,spinMult:1.45};case"bouncy":return{restitution:nt(t,.58,.66),paceRetention:nt(t,.9,.95),seamMax:e?.12:.7,spinMult:.75};case"flat":default:return{restitution:nt(t,.5,.55),paceRetention:nt(t,.86,.91),seamMax:e?.1:.35,spinMult:.7}}}function sm(s,e,t,n,i,r="easy"){if(n)return{swingAccel:0,lateSwingFactor:0};let o=1;s==="overcast"?o=1.9:s==="night"&&(o=1.35),r==="realistic"&&(o*=s==="overcast"?1.75:s==="night"?1.6:1.45);const a=e==="test"?1.15:.85,l=e==="test"?(t==="dusty"||t==="flat")&&sn(i,.25)?.5:.25:.12;return{swingAccel:(sn(i,.5)?1:-1)*nt(i,.2,o*a),lateSwingFactor:l}}function rm(s,e,t,n){if(!s.isSpinner)return{spinDeviation:0,driftAccel:0,spinRpm:nt(n,900,1400)};let i=1;s.arm==="right"?i=s.style==="off_spin"?1:-1:i=s.style==="off_spin"?-1:1,e==="left"&&(i*=-1);const o=sn(n,.14)?nt(n,.15,.4):nt(n,.75,1.85)*t,a=i*o,l=-i*nt(n,.2,.65),c=nt(n,1800,2600);return{spinDeviation:a,driftAccel:l,spinRpm:c}}function om(s,e,t){const n=e==="over"?nt(t,.55,.72):nt(t,.68,.88);return(s==="right"?e==="over"?-1:1:e==="over"?1:-1)*n}function uf(s){const{seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,forcedTarget:c}=s,h=Ha(e),u=i==="right"?1:-1;let d;return c?d=c:l==="realistic"&&sn(h,.17)?d="UMPIRES_CALL":d=sn(h,.5)?"OUT":"NOT_OUT",df({seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,targetTruth:d,legSign:u,attempt:0})}function df(s){const{seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,targetTruth:c,legSign:h,attempt:u}=s,d=Ha(zi(e,u+1));let f="missing_off";if(c==="NOT_OUT"){const b=d();b<.22?f="missing_off":b<.4?f="missing_leg":b<.6?f="missing_high":b<.76?f="outside_leg_pitch":b<.9?f="outside_off_impact":f="bat_first"}const p=Kp(t,d,l);let v=p.length??jp(t.isSpinner,d,l);f==="missing_high"?v=t.isSpinner||d()<.5?"back_of_length":"short":v==="short"&&c!=="NOT_OUT"&&(v="back_of_length");const m=t.isSpinner?["forward_defence","sweep_miss","flick_miss","drive_miss","no_shot"]:["forward_defence","drive_miss","flick_miss","no_shot"],g=t.isSpinner?["forward_defence","back_defence","sweep_miss","flick_miss","no_shot"]:["forward_defence","back_defence","flick_miss","no_shot"],y=["back_defence","flick_miss","no_shot"];let x=lf(d,v==="yorker"?y:v==="full"?m:v==="good"?g:y);(f==="outside_off_impact"||f==="bat_first")&&x==="no_shot"&&(x="forward_defence");const _=t.style==="fast"?nt(d,138,150):t.style==="fast_medium"?nt(d,130,140):t.style==="medium_fast"?nt(d,120,132):nt(d,78,95),w=(t.isSpinner?Math.min(94,Math.max(78.5,_*p.speedMult)):_*p.speedMult)/3.6,T=Yp(i),P=u>=6?.35:u>=2?.65:1,S=im(o,t.isSpinner,d);S.restitution+=p.bounceDelta,S.paceRetention=Math.min(.97,S.paceRetention+p.paceRetentionDelta);const M=sm(r,a,o,t.isSpinner,d,l);let D=M.swingAccel*p.swingMult*P;p.swingDir&&(D=Math.abs(D)*p.swingDir*T);const F=p.lateSwing??M.lateSwingFactor,N=l==="realistic";let{spinDeviation:z,driftAccel:K,spinRpm:V}=rm(t,i,S.spinMult,d);N&&(z*=1.3,K*=1.25),z*=p.turnMult,K*=p.driftMult,z*=P,K*=P;let J=t.isSpinner?0:(sn(d,.5)?1:-1)*nt(d,.05,S.seamMax*(N?1.5:1))*P;J*=p.seamMult,p.seamDir&&!t.isSpinner&&(J=Math.abs(J)*p.seamDir*T);const G={x:om(t.arm,n,d),y:nt(d,1.94,2.12),z:Ct-1.05};let re=x==="forward_defence"||x==="drive_miss"||x==="sweep_miss"?nt(d,1.65,2.05):nt(d,1.15,1.5);const j=l==="easy"?Zr+.025:.025;let ie=0;const[Se,Ge]=Zh(v,t.isSpinner);let q=nt(d,Se,Ge);if(q<re+.22&&(re=Math.max(1.05,q-.22)),N&&u<4&&v!=="yorker"&&sn(d,.05)&&(q=.3),c==="OUT"){const b=l==="easy"?Ze*.55:Ze*.92;ie=nt(d,-b,b)}else if(c==="UMPIRES_CALL")ie=(sn(d,.5)?1:-1)*(Ze+nt(d,.008,rt*.7));else switch(f){case"missing_off":ie=-h*nt(d,Ze+j,Ze+j+(N?.09:.14));break;case"missing_leg":ie=h*nt(d,Ze+j,Ze+j+(N?.09:.14));break;case"missing_high":ie=nt(d,-.08,.08);break;case"outside_leg_pitch":ie=h*nt(d,.08,.22);break;case"outside_off_impact":ie=-h*nt(d,Ze+j+.03,Ze+j+.15);break;case"bat_first":ie=nt(d,-.06,.06);break}const ee=c==="NOT_OUT"&&f==="bat_first",ve=!ee&&sn(d,.08),ce=ee||ve,De=ce?{x:(sn(d,.5)?1:-1)*(l==="easy"?.9:.35),y:l==="easy"?.35:.12,z:.4}:{x:0,y:0,z:0},Ne=G.z/w;let Te=(ie-G.x)/Ne;const He=-w;let oe=(b=>{const H=Math.max(.15,(G.z-b)/w);return-(G.y-rt)/H-.5*9.81*H})(q),L={seed:e,bowler:t,bowlingSide:n,batsmanHand:i,shot:x,conditions:r,pitch:o,format:a,difficulty:l,releasePos:G,releaseVel:{x:Te,y:oe,z:He},swingAccel:D,lateSwingFactor:F,seamDeviation:J,spinDeviation:z,driftAccel:K,spinRpm:V,restitution:S.restitution,paceRetention:S.paceRetention,padTarget:{x:ie,y:.35,z:re},batFirst:ee,batAfterPad:ve,hasEdge:ce,edgeDeflection:De,appealIntensity:d(),variation:p.name},fe=Ao(L);if(q>1)for(let b=0;b<8;b++){if(!fe.bouncePos)oe-=.4;else{const H=q-fe.bouncePos.z;if(Math.abs(H)<.05)break;oe-=H*.22}Te+=(ie-fe.stumpsPos.x)/Ne*.6,L={...L,releaseVel:{x:Te,y:oe,z:He}},fe=Ao(L)}const ae=fe.stumpsPos.y,be=Yn+rt+(l==="easy"?Zr+.04:.06),de=l==="easy"?[.14,Yn*.72]:[.1,Yn*.86],Oe=f==="missing_high"&&c==="NOT_OUT"?Math.max(ae,be):Math.min(Math.max(ae,de[0]),de[1]);for(let b=0;b<12;b++){const H=ie-fe.stumpsPos.x,Y=Oe-fe.stumpsPos.y;if(Math.abs(H)<.008&&Math.abs(Y)<.025)break;Te+=H/Ne*.75,fe.bouncePos!==null?oe-=Y*1.4:oe+=Y*1.4,L={...L,releaseVel:{x:Te,y:oe,z:He},padTarget:{x:fe.impactPos.x,y:fe.impactPos.y,z:re}},fe=Ao(L)}if(c==="NOT_OUT"&&f==="outside_leg_pitch"){const b=h*(Ze+j+.05);fe.bouncePos&&fe.bouncePos.x*h<=Ze+.01&&(Te+=(b-fe.bouncePos.x)/Math.max(.2,fe.bounceTime||.35),L={...L,releaseVel:{x:Te,y:oe,z:He}},fe=Ao(L))}const ye=em(fe,L);if(ye.truth!==c&&u<12)return df({...s,attempt:u+1});let C="Full toss";if(fe.bouncePos){const b=fe.bouncePos.z,H=["yorker","full","good","back_of_length","short"];C=jh.short;for(const Y of H)if(b<=Zh(Y,t.isSpinner)[1]){C=jh[Y];break}}return L={...L,lengthLabel:C},{params:L,simulation:fe,verdict:ye}}const am=2;function lm(s,e,t,n=null){if(s===null||e>Jr||e<0)return{points:0,correct:!1,timedOut:s===null,reviewAdjust:0};if(n?.reviewed&&n.overturned)return{points:-2,correct:!1,timedOut:!1,reviewAdjust:-2};if(!(t==="UMPIRES_CALL"?!0:s===t))return{points:0,correct:!1,timedOut:!1,reviewAdjust:0};const r=e<=Gp?5:3,o=n?.reviewed?am:0;return{points:r+o,correct:!0,timedOut:!1,reviewAdjust:o}}class cm{constructor(){U(this,"ctx",null);U(this,"masterGain",null);U(this,"crowdGain",null);U(this,"sfxGain",null);U(this,"masterVol",.8);U(this,"crowdVol",.75);U(this,"sfxVol",.7);U(this,"muted",!1);U(this,"noiseBuf",null);document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.crowdGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.crowdGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume(),this.noiseBuf||(this.noiseBuf=this.createNoiseBuffer(4))}setVolumes(e,t,n,i){this.masterVol=e,this.crowdVol=t,this.sfxVol=n,this.muted=i,this.applyVolumes()}applyVolumes(){if(!this.ctx||!this.masterGain||!this.crowdGain||!this.sfxGain)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,e,.02),this.crowdGain.gain.setTargetAtTime(this.crowdVol,e,.02),this.sfxGain.gain.setTargetAtTime(this.sfxVol,e,.02)}createNoiseBuffer(e){if(!this.ctx)return null;const t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);let r=0,o=0,a=0;for(let l=0;l<t;l++){const c=Math.random()*2-1;r=.99765*r+c*.099046,o=.963*o+c*.2965164,a=.57*a+c*1.0526913,i[l]=(r+o+a+c*.1848)*.2}return n}connectPanned(e,t){const n=this.ctx;if(n.createStereoPanner){const i=n.createStereoPanner();i.pan.value=t,e.connect(i),i.connect(this.crowdGain)}else e.connect(this.crowdGain)}noiseBurst(e,t,n,i,r,o,a=0,l){const c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuf;const u=c.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(i,e),l&&u.frequency.exponentialRampToValueAtTime(l,e+t),u.Q.value=r;const d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(o,e+Math.min(.04,t*.3)),d.gain.exponentialRampToValueAtTime(1e-4,e+t),h.connect(u),u.connect(d),this.connectPanned(d,a),h.start(e,Math.random()*3),h.stop(e+t+.05)}clap(e,t,n){const i=1100+Math.random()*1300;this.noiseBurst(e,.035+Math.random()*.03,"bandpass",i,1.6,n,t),this.noiseBurst(e,.02,"highpass",3e3,.7,n*.4,t)}applause(){const t=this.ctx.currentTime+.03,n=2.6;for(let i=0;i<30;i++){const r=Math.random()*1.8-.9,o=.17+Math.random()*.1,a=Math.random()*.35,l=n*(.65+Math.random()*.35),c=.4+Math.random()*.3;for(let h=a;h<l;h+=o*(.92+Math.random()*.16)){const u=Math.min(1,h/.3)*Math.min(1,(l-h)/.8);u>.02&&this.clap(t+h,r,c*u)}}}groan(){const e=this.ctx,t=e.currentTime+.03,n=1.5,i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.5,t+.18),i.gain.setValueAtTime(.5,t+.55),i.gain.exponentialRampToValueAtTime(1e-4,t+n);for(const[o,a,l]of[[720,5,1],[1100,6,.55],[2500,8,.12]]){const c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(o,t),c.frequency.exponentialRampToValueAtTime(o*.82,t+n),c.Q.value=a;const h=e.createGain();h.gain.value=l,i.connect(c),c.connect(h),this.connectPanned(h,0)}const r=e.createGain();r.gain.value=.4,r.connect(i);for(let o=0;o<14;o++){const a=e.createOscillator();a.type="sawtooth";const l=(o%3===0?230:150)*(.9+Math.random()*.2),c=t+Math.random()*.12;a.frequency.setValueAtTime(l*1.06,c),a.frequency.exponentialRampToValueAtTime(l,c+.25),a.frequency.exponentialRampToValueAtTime(l*.72,t+n),a.connect(r),a.start(c),a.stop(t+n+.05)}this.noiseBurst(t,n,"bandpass",900,1.2,.25,0,500)}playFootstep(e=!0){if(!this.ctx||!this.sfxGain)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?95:130,t),n.frequency.exponentialRampToValueAtTime(40,t+.05),i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(.001,t+.06),n.connect(i),i.connect(this.sfxGain),n.start(t),n.stop(t+.07)}sfxBurst(e,t,n,i,r,o,a=.002,l){const c=this.ctx;if(!this.noiseBuf||!this.sfxGain)return;const h=c.createBufferSource();h.buffer=this.noiseBuf;const u=c.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(i,e),l&&u.frequency.exponentialRampToValueAtTime(l,e+t),u.Q.value=r;const d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(o,e+a),d.gain.exponentialRampToValueAtTime(1e-4,e+t),h.connect(u),u.connect(d),d.connect(this.sfxGain),h.start(e,Math.random()*3),h.stop(e+t+.03)}sfxBody(e,t,n,i,r){const o=this.ctx,a=o.createOscillator(),l=o.createGain();a.type="sine",a.frequency.setValueAtTime(t,e),a.frequency.exponentialRampToValueAtTime(n,e+i),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(r,e+.003),l.gain.exponentialRampToValueAtTime(1e-4,e+i),a.connect(l),l.connect(this.sfxGain),a.start(e),a.stop(e+i+.02)}playRelease(e,t){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=Math.max(0,Math.min(1,(t-75)/75));this.sfxBody(n,95,42,.11,.3+.15*i),this.sfxBurst(n,.08,"bandpass",900,.8,.12,.004),this.sfxBurst(n+.01,e?.24:.2,"bandpass",e?600:500,1.1,.1+.12*i,e?.07:.05,e?1800:2600),e&&(this.sfxBurst(n+.06,.03,"highpass",2800,.7,.16,.001),this.sfxBody(n+.06,1400,900,.03,.03))}playPitchBounce(e,t=120){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=.6+.4*Math.max(0,Math.min(1,(t-75)/75)),r=e==="bouncy"?240:e==="dusty"?150:e==="green"?185:200,o=e==="bouncy"?2600:e==="dusty"?1300:e==="green"?1600:2100;this.sfxBody(n,r,70,.07,.28*i),this.sfxBurst(n,.05,"lowpass",o,.7,.55*i,.0015),e==="dusty"?this.sfxBurst(n+.004,.12,"bandpass",3800,.8,.08,.004,2200):e==="green"&&this.sfxBurst(n+.003,.06,"bandpass",700,1.2,.1,.003)}playPadImpact(e,t=!1){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=e?n+.012:n;e&&(this.sfxBurst(n,.045,"bandpass",2700,14,t?.5:.22,.001),this.sfxBody(n,1900,1650,.06,t?.08:.035)),this.sfxBody(i,140,55,.1,.38),this.sfxBurst(i,.08,"bandpass",650,.9,.7,.0015,380),this.sfxBurst(i+.002,.035,"bandpass",1700,2.2,.22,.001)}playHowzat(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(220,e),t.frequency.linearRampToValueAtTime(340,e+.18),t.frequency.linearRampToValueAtTime(260,e+.45),n.type="bandpass",n.frequency.setValueAtTime(900,e),n.Q.value=3,i.gain.setValueAtTime(.01,e),i.gain.linearRampToValueAtTime(.28,e+.06),i.gain.exponentialRampToValueAtTime(.001,e+.5),t.connect(n),n.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.52)}playStumpsHit(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime;for(let t=0;t<3;t++){const n=e+t*.045,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(520-t*90,n),i.frequency.exponentialRampToValueAtTime(180,n+.08),r.gain.setValueAtTime(.16,n),r.gain.exponentialRampToValueAtTime(.001,n+.1),i.connect(r),r.connect(this.sfxGain),i.start(n),i.stop(n+.12)}}playTimerTick(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(880,e),n.gain.setValueAtTime(.12,e),n.gain.exponentialRampToValueAtTime(.001,e+.06),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.07)}playResultStinger(e){!this.ctx||!this.crowdGain||!this.noiseBuf||(e?this.applause():this.groan())}playUiClick(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(620,e),n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.03),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.04)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mh="170",hm=0,Qh=1,um=2,gh=1,dc=2,di=3,xi=0,Jt=1,dn=2,Bi=0,Bs=1,fc=2,eu=3,tu=4,dm=5,ns=100,fm=101,pm=102,mm=103,gm=104,vm=200,_m=201,xm=202,ym=203,pc=204,mc=205,Mm=206,bm=207,Sm=208,wm=209,Tm=210,Em=211,Am=212,Rm=213,Cm=214,gc=0,vc=1,_c=2,qs=3,xc=4,yc=5,Mc=6,bc=7,vh=0,Pm=1,Lm=2,ki=0,Im=1,Dm=2,Um=3,ff=4,Nm=5,Om=6,Fm=7,nu="attached",Bm="detached",pf=300,$s=301,Ks=302,Sc=303,wc=304,Ga=306,xn=1e3,Oi=1001,Sa=1002,on=1003,mf=1004,Dr=1005,gn=1006,pa=1007,mi=1008,yi=1009,gf=1010,vf=1011,Qr=1012,_h=1013,rs=1014,Hn=1015,go=1016,xh=1017,yh=1018,Ys=1020,_f=35902,xf=1021,yf=1022,En=1023,Mf=1024,bf=1025,ks=1026,js=1027,Mh=1028,bh=1029,Sf=1030,Sh=1031,wh=1033,ma=33776,ga=33777,va=33778,_a=33779,Tc=35840,Ec=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Lc=37496,Ic=37808,Dc=37809,Uc=37810,Nc=37811,Oc=37812,Fc=37813,Bc=37814,kc=37815,zc=37816,Hc=37817,Vc=37818,Gc=37819,Wc=37820,Xc=37821,xa=36492,qc=36494,$c=36495,wf=36283,Kc=36284,Yc=36285,jc=36286,eo=2300,to=2301,sl=2302,iu=2400,su=2401,ru=2402,km=2500,zm=0,Tf=1,Zc=2,Hm=3200,Vm=3201,Th=0,Gm=1,Di="",St="srgb",an="srgb-linear",Wa="linear",pt="srgb",fs=7680,ou=519,Wm=512,Xm=513,qm=514,Ef=515,$m=516,Km=517,Ym=518,jm=519,Jc=35044,au="300 es",gi=2e3,wa=2001;class sr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lu=1234567;const kr=Math.PI/180,Zs=180/Math.PI;function Cn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[s&255]+Yt[s>>8&255]+Yt[s>>16&255]+Yt[s>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Ot(s,e,t){return Math.max(e,Math.min(t,s))}function Eh(s,e){return(s%e+e)%e}function Zm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Jm(s,e,t){return s!==e?(t-s)/(e-s):0}function zr(s,e,t){return(1-t)*s+t*e}function Qm(s,e,t,n){return zr(s,e,1-Math.exp(-t*n))}function e0(s,e=1){return e-Math.abs(Eh(s,e*2)-e)}function t0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function n0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function i0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function s0(s,e){return s+Math.random()*(e-s)}function r0(s){return s*(.5-Math.random())}function o0(s){s!==void 0&&(lu=s);let e=lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a0(s){return s*kr}function l0(s){return s*Zs}function c0(s){return(s&s-1)===0&&s!==0}function h0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function u0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function d0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function dt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Fn={DEG2RAD:kr,RAD2DEG:Zs,generateUUID:Cn,clamp:Ot,euclideanModulo:Eh,mapLinear:Zm,inverseLerp:Jm,lerp:zr,damp:Qm,pingpong:e0,smoothstep:t0,smootherstep:n0,randInt:i0,randFloat:s0,randFloatSpread:r0,seededRandom:o0,degToRad:a0,radToDeg:l0,isPowerOfTwo:c0,ceilPowerOfTwo:h0,floorPowerOfTwo:u0,setQuaternionFromProperEuler:d0,normalize:dt,denormalize:zn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,i,r,o,a,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],y=i[1],x=i[4],_=i[7],A=i[2],w=i[5],T=i[8];return r[0]=o*v+a*y+l*A,r[3]=o*m+a*x+l*w,r[6]=o*g+a*_+l*T,r[1]=c*v+h*y+u*A,r[4]=c*m+h*x+u*w,r[7]=c*g+h*_+u*T,r[2]=d*v+f*y+p*A,r[5]=d*m+f*x+p*w,r[8]=d*g+f*_+p*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rl.makeScale(e,t)),this}rotate(e){return this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rl=new $e;function Af(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function no(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function f0(){const s=no("canvas");return s.style.display="block",s}const cu={};function Ur(s){s in cu||(cu[s]=!0,console.warn(s))}function p0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function m0(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function g0(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:an,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Wa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const hu=[.64,.33,.3,.6,.15,.06],uu=[.2126,.7152,.0722],du=[.3127,.329],fu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[an]:{primaries:hu,whitePoint:du,transfer:Wa,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:uu,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:hu,whitePoint:du,transfer:pt,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:uu,outputColorSpaceConfig:{drawingBufferColorSpace:St}}});let ps;class v0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=no("canvas")),ps.width=e.width,ps.height=e.height;const n=ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=no("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _0=0;class Rf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ol(i[o].image)):r.push(ol(i[o]))}else r=ol(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?v0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let x0=0;class Ft extends sr{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=Oi,i=Oi,r=gn,o=mi,a=En,l=yi,c=Ft.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Cn(),this.name="",this.source=new Rf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=pf;Ft.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,i=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,_=(f+1)/2,A=(g+1)/2,w=(h+d)/4,T=(u+v)/4,P=(p+m)/4;return x>_&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=T/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=P/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=P/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class y0 extends sr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ft(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Rf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class os extends y0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cf extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class M0 extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $t{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==p){let m=1-a;const g=l*d+c*f+h*p+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const A=Math.sqrt(x),w=Math.atan2(A,g*y);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}const _=a*y;if(l=l*m+d*_,c=c*m+f*_,h=h*m+p*_,u=u*m+v*_,m===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const al=new R,mu=new $t;class Wn{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),Co.subVectors(this.max,pr),ms.subVectors(e.a,pr),gs.subVectors(e.b,pr),vs.subVectors(e.c,pr),wi.subVectors(gs,ms),Ti.subVectors(vs,gs),Gi.subVectors(ms,vs);let t=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Gi.z,Gi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Gi.z,0,-Gi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Gi.y,Gi.x,0];return!ll(t,ms,gs,vs,Co)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,ms,gs,vs,Co))?!1:(Po.crossVectors(wi,Ti),t=[Po.x,Po.y,Po.z],ll(t,ms,gs,vs,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const oi=[new R,new R,new R,new R,new R,new R,new R,new R],Dn=new R,Ro=new Wn,ms=new R,gs=new R,vs=new R,wi=new R,Ti=new R,Gi=new R,pr=new R,Co=new R,Po=new R,Wi=new R;function ll(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Wi.fromArray(s,r);const a=i.x*Math.abs(Wi.x)+i.y*Math.abs(Wi.y)+i.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const b0=new Wn,mr=new R,cl=new R;class ei{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):b0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);const t=mr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(cl)),this.expandByPoint(mr.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new R,hl=new R,Lo=new R,Ei=new R,ul=new R,Io=new R,dl=new R;class Xa{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hl.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(hl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=Ei.dot(this.direction),l=-Ei.dot(Lo),c=Ei.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hl).addScaledVector(Lo,d),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,i,r){ul.subVectors(t,e),Io.subVectors(n,e),dl.crossVectors(ul,Io);let o=this.direction.dot(dl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);const l=a*this.direction.dot(Io.crossVectors(Ei,Io));if(l<0)return null;const c=a*this.direction.dot(ul.cross(Ei));if(c<0||l+c>o)return null;const h=-a*Ei.dot(dl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,p,v,m){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,v,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,w0)}lookAt(e,t,n){const i=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ai.crossVectors(n,pn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ai.crossVectors(n,pn)),Ai.normalize(),Do.crossVectors(pn,Ai),i[0]=Ai.x,i[4]=Do.x,i[8]=pn.x,i[1]=Ai.y,i[5]=Do.y,i[9]=pn.y,i[2]=Ai.z,i[6]=Do.z,i[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],x=n[7],_=n[11],A=n[15],w=i[0],T=i[4],P=i[8],S=i[12],M=i[1],D=i[5],F=i[9],N=i[13],z=i[2],K=i[6],V=i[10],J=i[14],G=i[3],re=i[7],j=i[11],ie=i[15];return r[0]=o*w+a*M+l*z+c*G,r[4]=o*T+a*D+l*K+c*re,r[8]=o*P+a*F+l*V+c*j,r[12]=o*S+a*N+l*J+c*ie,r[1]=h*w+u*M+d*z+f*G,r[5]=h*T+u*D+d*K+f*re,r[9]=h*P+u*F+d*V+f*j,r[13]=h*S+u*N+d*J+f*ie,r[2]=p*w+v*M+m*z+g*G,r[6]=p*T+v*D+m*K+g*re,r[10]=p*P+v*F+m*V+g*j,r[14]=p*S+v*N+m*J+g*ie,r[3]=y*w+x*M+_*z+A*G,r[7]=y*T+x*D+_*K+A*re,r[11]=y*P+x*F+_*V+A*j,r[15]=y*S+x*N+_*J+A*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+g*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=u*m*c-v*d*c+v*l*f-a*m*f-u*l*g+a*d*g,x=p*d*c-h*m*c-p*l*f+o*m*f+h*l*g-o*d*g,_=h*v*c-p*u*c+p*a*f-o*v*f-h*a*g+o*u*g,A=p*u*l-h*v*l-p*a*d+o*v*d+h*a*m-o*u*m,w=t*y+n*x+i*_+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=y*T,e[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*g-n*d*g)*T,e[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*g+n*l*g)*T,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=x*T,e[5]=(h*m*r-p*d*r+p*i*f-t*m*f-h*i*g+t*d*g)*T,e[6]=(p*l*r-o*m*r-p*i*c+t*m*c+o*i*g-t*l*g)*T,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*T,e[8]=_*T,e[9]=(p*u*r-h*v*r-p*n*f+t*v*f+h*n*g-t*u*g)*T,e[10]=(o*v*r-p*a*r+p*n*c-t*v*c-o*n*g+t*a*g)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*T,e[12]=A*T,e[13]=(h*v*i-p*u*i+p*n*d-t*v*d-h*n*m+t*u*m)*T,e[14]=(p*a*i-o*v*i-p*n*l+t*v*l+o*n*m-t*a*m)*T,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,m=o*u,g=a*u,y=l*c,x=l*h,_=l*u,A=n.x,w=n.y,T=n.z;return i[0]=(1-(v+g))*A,i[1]=(f+_)*A,i[2]=(p-x)*A,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+g))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(p+x)*T,i[9]=(m-y)*T,i[10]=(1-(d+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=_s.set(i[0],i[1],i[2]).length();const o=_s.set(i[4],i[5],i[6]).length(),a=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Un.copy(this);const c=1/r,h=1/o,u=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=gi){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,p;if(a===gi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===wa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=gi){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h;let p,v;if(a===gi)p=(o+r)*u,v=-2*u;else if(a===wa)p=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const _s=new R,Un=new ze,S0=new R(0,0,0),w0=new R(1,1,1),Ai=new R,Do=new R,pn=new R,gu=new ze,vu=new $t;class Xn{constructor(e=0,t=0,n=0,i=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Pf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let T0=0;const _u=new R,xs=new $t,li=new ze,Uo=new R,gr=new R,E0=new R,A0=new $t,xu=new R(1,0,0),yu=new R(0,1,0),Mu=new R(0,0,1),bu={type:"added"},R0={type:"removed"},ys={type:"childadded",child:null},fl={type:"childremoved",child:null};class gt extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new R,t=new Xn,n=new $t,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new $e}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(gr,Uo,this.up):li.lookAt(Uo,gr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(li),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,E0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}gt.DEFAULT_UP=new R(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new R,ci=new R,pl=new R,hi=new R,Ms=new R,bs=new R,Su=new R,ml=new R,gl=new R,vl=new R,_l=new ot,xl=new ot,yl=new ot;class Tn{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Nn.subVectors(e,t),i.cross(Nn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Nn.subVectors(i,t),ci.subVectors(n,t),pl.subVectors(e,t);const o=Nn.dot(Nn),a=Nn.dot(ci),l=Nn.dot(pl),c=ci.dot(ci),h=ci.dot(pl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return _l.setScalar(0),xl.setScalar(0),yl.setScalar(0),_l.fromBufferAttribute(e,t),xl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_l,r.x),o.addScaledVector(xl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(e,t,n,i){return Nn.subVectors(n,t),ci.subVectors(e,t),Nn.cross(ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Nn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ms.subVectors(i,n),bs.subVectors(r,n),ml.subVectors(e,n);const l=Ms.dot(ml),c=bs.dot(ml);if(l<=0&&c<=0)return t.copy(n);gl.subVectors(e,i);const h=Ms.dot(gl),u=bs.dot(gl);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ms,o);vl.subVectors(e,r);const f=Ms.dot(vl),p=bs.dot(vl);if(p>=0&&f<=p)return t.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(bs,a);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Su.subVectors(r,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Su,a);const g=1/(m+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Ms,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},No={h:0,s:0,l:0};function Ml(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Eh(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ml(o,r,e+1/3),this.g=Ml(o,r,e),this.b=Ml(o,r,e-1/3)}return et.toWorkingColorSpace(this,i),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const n=Lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return et.fromWorkingColorSpace(jt.copy(this),e),Math.round(Ot(jt.r*255,0,255))*65536+Math.round(Ot(jt.g*255,0,255))*256+Math.round(Ot(jt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(jt.copy(this),t);const n=jt.r,i=jt.g,r=jt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=St){et.fromWorkingColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,i=jt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(No);const n=zr(Ri.h,No.h,t),i=zr(Ri.s,No.s,t),r=zr(Ri.l,No.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new Re;Re.NAMES=Lf;let C0=0;class Pn extends sr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Cn(),this.name="",this.blending=Bs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pc&&(n.blendSrc=this.blendSrc),this.blendDst!==mc&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rt extends Pn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new R,Oo=new le;class Pt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jc&&(e.usage=this.usage),e}}class Ta extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class If extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ke extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let P0=0;const Mn=new ze,bl=new gt,Ss=new R,mn=new Wn,vr=new Wn,zt=new R;class mt extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?If:Ta)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(mn.min,vr.min),mn.expandByPoint(zt),zt.addVectors(mn.max,vr.max),mn.expandByPoint(zt)):(mn.expandByPoint(vr.min),mn.expandByPoint(vr.max))}mn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zt.fromBufferAttribute(a,c),l&&(Ss.fromBufferAttribute(e,c),zt.add(Ss)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new R,l[P]=new R;const c=new R,h=new R,u=new R,d=new le,f=new le,p=new le,v=new R,m=new R;function g(P,S,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const D=1/(f.x*p.y-p.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(D),a[P].add(v),a[S].add(v),a[M].add(v),l[P].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,S=y.length;P<S;++P){const M=y[P],D=M.start,F=M.count;for(let N=D,z=D+F;N<z;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const x=new R,_=new R,A=new R,w=new R;function T(P){A.fromBufferAttribute(i,P),w.copy(A);const S=a[P];x.copy(S),x.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(w,S);const D=_.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,S=y.length;P<S;++P){const M=y[P],D=M.start,F=M.count;for(let N=D,z=D+F;N<z;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wu=new ze,Xi=new Xa,Fo=new ei,Tu=new R,Bo=new R,ko=new R,zo=new R,Sl=new R,Ho=new R,Eu=new R,Vo=new R;class Be extends gt{constructor(e=new mt,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Sl.fromBufferAttribute(u,e),o?Ho.addScaledVector(Sl,h):Ho.addScaledVector(Sl.sub(t),h))}t.add(Ho)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Fo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Fo,Tu)===null||Xi.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(wu.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(wu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,A=x;_<A;_+=3){const w=a.getX(_),T=a.getX(_+1),P=a.getX(_+2);i=Go(this,g,e,n,c,h,u,w,T,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);i=Go(this,o,e,n,c,h,u,y,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,A=x;_<A;_+=3){const w=_,T=_+1,P=_+2;i=Go(this,g,e,n,c,h,u,w,T,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const y=m,x=m+1,_=m+2;i=Go(this,o,e,n,c,h,u,y,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function L0(s,e,t,n,i,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===xi,a),l===null)return null;Vo.copy(a),Vo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:s}}function Go(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Bo),s.getVertexPosition(l,ko),s.getVertexPosition(c,zo);const h=L0(s,e,t,n,Bo,ko,zo,Eu);if(h){const u=new R;Tn.getBarycoord(Eu,Bo,ko,zo,u),i&&(h.uv=Tn.getInterpolatedAttribute(i,a,l,c,u,new le)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,a,l,c,u,new le)),o&&(h.normal=Tn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};Tn.getNormal(Bo,ko,zo,d.normal),h.face=d,h.barycoord=u}return h}class An extends mt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function p(v,m,g,y,x,_,A,w,T,P,S){const M=_/T,D=A/P,F=_/2,N=A/2,z=w/2,K=T+1,V=P+1;let J=0,G=0;const re=new R;for(let j=0;j<V;j++){const ie=j*D-N;for(let Se=0;Se<K;Se++){const Ge=Se*M-F;re[v]=Ge*y,re[m]=ie*x,re[g]=z,c.push(re.x,re.y,re.z),re[v]=0,re[m]=0,re[g]=w>0?1:-1,h.push(re.x,re.y,re.z),u.push(Se/T),u.push(1-j/P),J+=1}}for(let j=0;j<P;j++)for(let ie=0;ie<T;ie++){const Se=d+ie+K*j,Ge=d+ie+K*(j+1),q=d+(ie+1)+K*(j+1),ee=d+(ie+1)+K*j;l.push(Se,Ge,ee),l.push(Ge,q,ee),G+=6}a.addGroup(f,G,S),f+=G,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Js(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(s){const e={};for(let t=0;t<s.length;t++){const n=Js(s[t]);for(const i in n)e[i]=n[i]}return e}function I0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Df(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Uf={clone:Js,merge:en};var D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends Pn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=I0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Nf extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new R,Au=new le,Ru=new le;class nn extends Nf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(kr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ws=-90,Ts=1;class N0 extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new nn(ws,Ts,e,t);i.layers=this.layers,this.add(i);const r=new nn(ws,Ts,e,t);r.layers=this.layers,this.add(r);const o=new nn(ws,Ts,e,t);o.layers=this.layers,this.add(o);const a=new nn(ws,Ts,e,t);a.layers=this.layers,this.add(a);const l=new nn(ws,Ts,e,t);l.layers=this.layers,this.add(l);const c=new nn(ws,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Of extends Ft{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:$s,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class O0 extends os{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Of(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new An(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Bi});r.uniforms.tEquirect.value=t;const o=new Be(i,r),a=t.minFilter;return t.minFilter===mi&&(t.minFilter=gn),new N0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const wl=new R,F0=new R,B0=new $e;class es{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=wl.subVectors(n,t).cross(F0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(wl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||B0.getNormalMatrix(e),i=this.coplanarPoint(wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new ei,Wo=new R;class Ah{constructor(e=new es,t=new es,n=new es,i=new es,r=new es,o=new es){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],v=i[10],m=i[11],g=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,m-f,_-g).normalize(),n[1].setComponents(l+r,d+c,m+f,_+g).normalize(),n[2].setComponents(l+o,d+h,m+p,_+y).normalize(),n[3].setComponents(l-o,d-h,m-p,_-y).normalize(),n[4].setComponents(l-a,d-u,m-v,_-x).normalize(),t===gi)n[5].setComponents(l+a,d+u,m+v,_+x).normalize();else if(t===wa)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Wo.x=i.normal.x>0?e.max.x:e.min.x,Wo.y=i.normal.y>0?e.max.y:e.min.y,Wo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ff(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function k0(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class Vn extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const y=g*d-o;for(let x=0;x<c;x++){const _=x*u-r;p.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){const x=y+c*g,_=y+c*(g+1),A=y+1+c*(g+1),w=y+1+c*g;f.push(x,_,w),f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.width,e.height,e.widthSegments,e.heightSegments)}}var z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,$0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q0=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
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
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Bg=`struct PhysicalMaterial {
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
}`,kg=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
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
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wv=`float getShadowMask() {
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
}`,Tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zv=`uniform sampler2D t2D;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,$v=`#define DISTANCE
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
}`,Kv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define MATCAP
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
}`,s_=`#define MATCAP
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
}`,r_=`#define NORMAL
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
}`,o_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,l_=`#define PHONG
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
}`,c_=`#define STANDARD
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
}`,h_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,d_=`#define TOON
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
}`,f_=`uniform float size;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,__=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:z0,alphahash_pars_fragment:H0,alphamap_fragment:V0,alphamap_pars_fragment:G0,alphatest_fragment:W0,alphatest_pars_fragment:X0,aomap_fragment:q0,aomap_pars_fragment:$0,batching_pars_vertex:K0,batching_vertex:Y0,begin_vertex:j0,beginnormal_vertex:Z0,bsdfs:J0,iridescence_fragment:Q0,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:og,color_pars_vertex:ag,color_vertex:lg,common:cg,cube_uv_reflection_fragment:hg,defaultnormal_vertex:ug,displacementmap_pars_vertex:dg,displacementmap_vertex:fg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:vg,envmap_fragment:_g,envmap_common_pars_fragment:xg,envmap_pars_fragment:yg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Ig,envmap_vertex:bg,fog_vertex:Sg,fog_pars_vertex:wg,fog_fragment:Tg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Rg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Lg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ug,lights_phong_fragment:Ng,lights_phong_pars_fragment:Og,lights_physical_fragment:Fg,lights_physical_pars_fragment:Bg,lights_fragment_begin:kg,lights_fragment_maps:zg,lights_fragment_end:Hg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:$g,map_particle_fragment:Kg,map_particle_pars_fragment:Yg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Jg,morphcolor_vertex:Qg,morphnormal_vertex:ev,morphtarget_pars_vertex:tv,morphtarget_vertex:nv,normal_fragment_begin:iv,normal_fragment_maps:sv,normal_pars_fragment:rv,normal_pars_vertex:ov,normal_vertex:av,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:hv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:dv,opaque_fragment:fv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:vv,dithering_pars_fragment:_v,roughnessmap_fragment:xv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:bv,shadowmap_vertex:Sv,shadowmask_pars_fragment:wv,skinbase_vertex:Tv,skinning_pars_vertex:Ev,skinning_vertex:Av,skinnormal_vertex:Rv,specularmap_fragment:Cv,specularmap_pars_fragment:Pv,tonemapping_fragment:Lv,tonemapping_pars_fragment:Iv,transmission_fragment:Dv,transmission_pars_fragment:Uv,uv_pars_fragment:Nv,uv_pars_vertex:Ov,uv_vertex:Fv,worldpos_vertex:Bv,background_vert:kv,background_frag:zv,backgroundCube_vert:Hv,backgroundCube_frag:Vv,cube_vert:Gv,cube_frag:Wv,depth_vert:Xv,depth_frag:qv,distanceRGBA_vert:$v,distanceRGBA_frag:Kv,equirect_vert:Yv,equirect_frag:jv,linedashed_vert:Zv,linedashed_frag:Jv,meshbasic_vert:Qv,meshbasic_frag:e_,meshlambert_vert:t_,meshlambert_frag:n_,meshmatcap_vert:i_,meshmatcap_frag:s_,meshnormal_vert:r_,meshnormal_frag:o_,meshphong_vert:a_,meshphong_frag:l_,meshphysical_vert:c_,meshphysical_frag:h_,meshtoon_vert:u_,meshtoon_frag:d_,points_vert:f_,points_frag:p_,shadow_vert:m_,shadow_frag:g_,sprite_vert:v_,sprite_frag:__},pe={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Kn={basic:{uniforms:en([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:en([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:en([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:en([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:en([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:en([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:en([pe.points,pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:en([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:en([pe.common,pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:en([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:en([pe.sprite,pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:en([pe.common,pe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:en([pe.lights,pe.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Kn.physical={uniforms:en([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Xo={r:0,b:0,g:0},$i=new Xn,x_=new ze;function y_(s,e,t,n,i,r,o){const a=new Re(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const _=p(y);_===null?g(a,l):_&&_.isColor&&(g(_,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){const _=p(x);_&&(_.isCubeTexture||_.mapping===Ga)?(h===void 0&&(h=new Be(new An(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Js(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),$i.copy(x.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler($i)),h.material.toneMapped=et.getTransfer(_.colorSpace)!==pt,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Be(new Vn(2,2),new Jn({name:"BackgroundMaterial",uniforms:Js(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=et.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,x){y.getRGB(Xo,Df(s)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:v,addToRenderList:m}}function M_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(M,D,F,N,z){let K=!1;const V=u(N,F,D);r!==V&&(r=V,c(r.object)),K=f(M,N,F,z),K&&p(M,N,F,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(M,D,F,N),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,D,F){const N=F.wireframe===!0;let z=n[M.id];z===void 0&&(z={},n[M.id]=z);let K=z[D.id];K===void 0&&(K={},z[D.id]=K);let V=K[N];return V===void 0&&(V=d(l()),K[N]=V),V}function d(M){const D=[],F=[],N=[];for(let z=0;z<t;z++)D[z]=0,F[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,D,F,N){const z=r.attributes,K=D.attributes;let V=0;const J=F.getAttributes();for(const G in J)if(J[G].location>=0){const j=z[G];let ie=K[G];if(ie===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),j===void 0||j.attribute!==ie||ie&&j.data!==ie.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function p(M,D,F,N){const z={},K=D.attributes;let V=0;const J=F.getAttributes();for(const G in J)if(J[G].location>=0){let j=K[G];j===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));const ie={};ie.attribute=j,j&&j.data&&(ie.data=j.data),z[G]=ie,V++}r.attributes=z,r.attributesNum=V,r.index=N}function v(){const M=r.newAttributes;for(let D=0,F=M.length;D<F;D++)M[D]=0}function m(M){g(M,0)}function g(M,D){const F=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;F[M]=1,N[M]===0&&(s.enableVertexAttribArray(M),N[M]=1),z[M]!==D&&(s.vertexAttribDivisor(M,D),z[M]=D)}function y(){const M=r.newAttributes,D=r.enabledAttributes;for(let F=0,N=D.length;F<N;F++)D[F]!==M[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function x(M,D,F,N,z,K,V){V===!0?s.vertexAttribIPointer(M,D,F,z,K):s.vertexAttribPointer(M,D,F,N,z,K)}function _(M,D,F,N){v();const z=N.attributes,K=F.getAttributes(),V=D.defaultAttributeValues;for(const J in K){const G=K[J];if(G.location>=0){let re=z[J];if(re===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){const j=re.normalized,ie=re.itemSize,Se=e.get(re);if(Se===void 0)continue;const Ge=Se.buffer,q=Se.type,ee=Se.bytesPerElement,ve=q===s.INT||q===s.UNSIGNED_INT||re.gpuType===_h;if(re.isInterleavedBufferAttribute){const ce=re.data,De=ce.stride,Ne=re.offset;if(ce.isInstancedInterleavedBuffer){for(let Te=0;Te<G.locationSize;Te++)g(G.location+Te,ce.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Te=0;Te<G.locationSize;Te++)m(G.location+Te);s.bindBuffer(s.ARRAY_BUFFER,Ge);for(let Te=0;Te<G.locationSize;Te++)x(G.location+Te,ie/G.locationSize,q,j,De*ee,(Ne+ie/G.locationSize*Te)*ee,ve)}else{if(re.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce,re.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);s.bindBuffer(s.ARRAY_BUFFER,Ge);for(let ce=0;ce<G.locationSize;ce++)x(G.location+ce,ie/G.locationSize,q,j,ie*ee,ie/G.locationSize*ce*ee,ve)}}else if(V!==void 0){const j=V[J];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(G.location,j);break;case 3:s.vertexAttrib3fv(G.location,j);break;case 4:s.vertexAttrib4fv(G.location,j);break;default:s.vertexAttrib1fv(G.location,j)}}}}y()}function A(){P();for(const M in n){const D=n[M];for(const F in D){const N=D[F];for(const z in N)h(N[z].object),delete N[z];delete D[F]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const F in D){const N=D[F];for(const z in N)h(N[z].object),delete N[z];delete D[F]}delete n[M.id]}function T(M){for(const D in n){const F=n[D];if(F[M.id]===void 0)continue;const N=F[M.id];for(const z in N)h(N[z].object),delete N[z];delete F[M.id]}}function P(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function b_(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function S_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==En&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==yi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Hn&&!P)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:w}}function w_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new es,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,x=y*4;let _=g.clippingState||null;l.value=_,_=h(p,d,x,f);for(let A=0;A!==x;++A)_[A]=t[A];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function T_(s){let e=new WeakMap;function t(o,a){return a===Sc?o.mapping=$s:a===wc&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sc||a===wc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new O0(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Rh extends Nf{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ns=4,Cu=[.125,.215,.35,.446,.526,.582],is=20,Tl=new Rh,Pu=new Re;let El=null,Al=0,Rl=0,Cl=!1;const ts=(1+Math.sqrt(5))/2,Es=1/ts,Lu=[new R(-ts,Es,0),new R(ts,Es,0),new R(-Es,0,ts),new R(Es,0,ts),new R(0,ts,-Es),new R(0,ts,Es),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Iu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Al,Rl),this._renderer.xr.enabled=Cl,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:go,format:En,colorSpace:an,depthBuffer:!1},i=Du(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E_(r)),this._blurMaterial=A_(r,e,t)}return i}_compileMaterial(e){const t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Tl)}_sceneToCubeUV(e,t,n,i){const a=new nn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Pu),h.toneMapping=ki,h.autoClear=!1;const f=new Rt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),p=new Be(new An,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Pu),v=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):y===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const x=this._cubeSize;qo(i,y*x,g>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===$s||e.mapping===Ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;qo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Tl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lu[(i-r-1)%Lu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Be(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),v=r/p,m=isFinite(r)?1+Math.floor(h*v):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);const g=[];let y=0;for(let T=0;T<is;++T){const P=T/v,S=Math.exp(-P*P/2);g.push(S),T===0?y+=S:T<m&&(y+=2*S)}for(let T=0;T<g.length;T++)g[T]=g[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;const _=this._sizeLods[i],A=3*_*(i>x-Ns?i-x+Ns:0),w=4*(this._cubeSize-_);qo(t,A,w,3*_,2*_),l.setRenderTarget(t),l.render(u,Tl)}}function E_(s){const e=[],t=[],n=[];let i=s;const r=s-Ns+1+Cu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Ns?l=Cu[o-s+Ns-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,m=2,g=1,y=new Float32Array(v*p*f),x=new Float32Array(m*p*f),_=new Float32Array(g*p*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,P=w>2?0:-1,S=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(S,v*p*w),x.set(d,m*p*w);const M=[w,w,w,w,w,w];_.set(M,g*p*w)}const A=new mt;A.setAttribute("position",new Pt(y,v)),A.setAttribute("uv",new Pt(x,m)),A.setAttribute("faceIndex",new Pt(_,g)),e.push(A),i>Ns&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Du(s,e,t){const n=new os(s,e,t);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function A_(s,e,t){const n=new Float32Array(is),i=new R(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Uu(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Nu(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ch(){return`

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
	`}function R_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sc||l===wc,h=l===$s||l===Ks;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Iu(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Iu(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function C_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function P_(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);for(const p in d.morphAttributes){const v=d.morphAttributes[p];for(let m=0,g=v.length;m<g;m++)e.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const p in f){const v=f[p];for(let m=0,g=v.length;m<g;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const A=y[x+0],w=y[x+1],T=y[x+2];d.push(A,w,w,T,T,A)}}else if(p!==void 0){const y=p.array;v=p.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const A=x+0,w=x+1,T=x+2;d.push(A,w,w,T,T,A)}}else return;const m=new(Af(d)?If:Ta)(d,1);m.version=v;const g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function L_(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];t.update(m,n,1)}function u(d,f,p,v){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let g=0;for(let y=0;y<p;y++)g+=f[y]*v[y];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function I_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function D_(s,e,t){const n=new WeakMap,i=new ot;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const w=new Float32Array(_*A*4*u),T=new Cf(w,_,A,u);T.type=Hn,T.needsUpdate=!0;const P=x*4;for(let M=0;M<u;M++){const D=m[M],F=g[M],N=y[M],z=_*A*4*M;for(let K=0;K<D.count;K++){const V=K*P;f===!0&&(i.fromBufferAttribute(D,K),w[z+V+0]=i.x,w[z+V+1]=i.y,w[z+V+2]=i.z,w[z+V+3]=0),p===!0&&(i.fromBufferAttribute(F,K),w[z+V+4]=i.x,w[z+V+5]=i.y,w[z+V+6]=i.z,w[z+V+7]=0),v===!0&&(i.fromBufferAttribute(N,K),w[z+V+8]=i.x,w[z+V+9]=i.y,w[z+V+10]=i.z,w[z+V+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new le(_,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function U_(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Bf extends Ft{constructor(e,t,n,i,r,o,a,l,c,h=ks){if(h!==ks&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ks&&(n=rs),n===void 0&&h===js&&(n=Ys),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const kf=new Ft,Ou=new Bf(1,1),zf=new Cf,Hf=new M0,Vf=new Of,Fu=[],Bu=[],ku=new Float32Array(16),zu=new Float32Array(9),Hu=new Float32Array(4);function rr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Fu[i];if(r===void 0&&(r=new Float32Array(i),Fu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function qa(s,e){let t=Bu[e];t===void 0&&(t=new Int32Array(e),Bu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function N_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function O_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),kt(t,e)}}function F_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),kt(t,e)}}function B_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),kt(t,e)}}function k_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Hu.set(n),s.uniformMatrix2fv(this.addr,!1,Hu),kt(t,n)}}function z_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;zu.set(n),s.uniformMatrix3fv(this.addr,!1,zu),kt(t,n)}}function H_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;ku.set(n),s.uniformMatrix4fv(this.addr,!1,ku),kt(t,n)}}function V_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function G_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),kt(t,e)}}function W_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),kt(t,e)}}function X_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),kt(t,e)}}function q_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function $_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),kt(t,e)}}function K_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),kt(t,e)}}function Y_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),kt(t,e)}}function j_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ou.compareFunction=Ef,r=Ou):r=kf,t.setTexture2D(e||r,i)}function Z_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hf,i)}function J_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Vf,i)}function Q_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zf,i)}function ex(s){switch(s){case 5126:return N_;case 35664:return O_;case 35665:return F_;case 35666:return B_;case 35674:return k_;case 35675:return z_;case 35676:return H_;case 5124:case 35670:return V_;case 35667:case 35671:return G_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return $_;case 36295:return K_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return Q_}}function tx(s,e){s.uniform1fv(this.addr,e)}function nx(s,e){const t=rr(e,this.size,2);s.uniform2fv(this.addr,t)}function ix(s,e){const t=rr(e,this.size,3);s.uniform3fv(this.addr,t)}function sx(s,e){const t=rr(e,this.size,4);s.uniform4fv(this.addr,t)}function rx(s,e){const t=rr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ox(s,e){const t=rr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ax(s,e){const t=rr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function lx(s,e){s.uniform1iv(this.addr,e)}function cx(s,e){s.uniform2iv(this.addr,e)}function hx(s,e){s.uniform3iv(this.addr,e)}function ux(s,e){s.uniform4iv(this.addr,e)}function dx(s,e){s.uniform1uiv(this.addr,e)}function fx(s,e){s.uniform2uiv(this.addr,e)}function px(s,e){s.uniform3uiv(this.addr,e)}function mx(s,e){s.uniform4uiv(this.addr,e)}function gx(s,e,t){const n=this.cache,i=e.length,r=qa(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||kf,r[o])}function vx(s,e,t){const n=this.cache,i=e.length,r=qa(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Hf,r[o])}function _x(s,e,t){const n=this.cache,i=e.length,r=qa(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Vf,r[o])}function xx(s,e,t){const n=this.cache,i=e.length,r=qa(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||zf,r[o])}function yx(s){switch(s){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ox;case 35676:return ax;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return dx;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return xx}}class Mx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ex(t.type)}}class bx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yx(t.type)}}class Sx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Pl=/(\w+)(\])?(\[|\.)?/g;function Vu(s,e){s.seq.push(e),s.map[e.id]=e}function wx(s,e,t){const n=s.name,i=n.length;for(Pl.lastIndex=0;;){const r=Pl.exec(n),o=Pl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Vu(t,c===void 0?new Mx(a,s,e):new bx(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Sx(a),Vu(t,u)),t=u}}}class ya{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);wx(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Gu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Tx=37297;let Ex=0;function Ax(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Wu=new $e;function Rx(s){et._getMatrix(Wu,et.workingColorSpace,s);const e=`mat3( ${Wu.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case Wa:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Xu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Ax(s.getShaderSource(e),o)}else return i}function Cx(s,e){const t=Rx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Px(s,e){let t;switch(e){case Im:t="Linear";break;case Dm:t="Reinhard";break;case Um:t="Cineon";break;case ff:t="ACESFilmic";break;case Om:t="AgX";break;case Fm:t="Neutral";break;case Nm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $o=new R;function Lx(){et.getLuminanceCoefficients($o);const s=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Dx(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ux(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Nr(s){return s!==""}function qu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(s){return s.replace(Nx,Fx)}const Ox=new Map;function Fx(s,e){let t=je[e];if(t===void 0){const n=Ox.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qc(t)}const Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(s){return s.replace(Bx,kx)}function kx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Yu(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function zx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function Hx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $s:case Ks:e="ENVMAP_TYPE_CUBE";break;case Ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function Gx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case vh:e="ENVMAP_BLENDING_MULTIPLY";break;case Pm:e="ENVMAP_BLENDING_MIX";break;case Lm:e="ENVMAP_BLENDING_ADD";break}return e}function Wx(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Xx(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=zx(t),c=Hx(t),h=Vx(t),u=Gx(t),d=Wx(t),f=Ix(t),p=Dx(r),v=i.createProgram();let m,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),g.length>0&&(g+=`
`)):(m=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),g=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?je.tonemapping_pars_fragment:"",t.toneMapping!==ki?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Cx("linearToOutputTexel",t.outputColorSpace),Lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Qc(o),o=qu(o,t),o=$u(o,t),a=Qc(a),a=qu(a,t),a=$u(a,t),o=Ku(o),a=Ku(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=y+m+o,_=y+g+a,A=Gu(i,i.VERTEX_SHADER,x),w=Gu(i,i.FRAGMENT_SHADER,_);i.attachShader(v,A),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(D){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(A).trim(),z=i.getShaderInfoLog(w).trim();let K=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,w);else{const J=Xu(i,A,"vertex"),G=Xu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+J+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||z==="")&&(V=!1);V&&(D.diagnostics={runnable:K,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:g}})}i.deleteShader(A),i.deleteShader(w),P=new ya(i,v),S=Ux(i,v)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,Tx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ex++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let qx=0;class $x{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Kx(e),t.set(e,n)),n}}class Kx{constructor(e){this.id=qx++,this.code=e,this.usedTimes=0}}function Yx(s,e,t,n,i,r,o){const a=new Pf,l=new $x,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,D,F,N){const z=F.fog,K=N.geometry,V=S.isMeshStandardMaterial?F.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),G=J&&J.mapping===Ga?J.image.height:null,re=p[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const j=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ie=j!==void 0?j.length:0;let Se=0;K.morphAttributes.position!==void 0&&(Se=1),K.morphAttributes.normal!==void 0&&(Se=2),K.morphAttributes.color!==void 0&&(Se=3);let Ge,q,ee,ve;if(re){const ht=Kn[re];Ge=ht.vertexShader,q=ht.fragmentShader}else Ge=S.vertexShader,q=S.fragmentShader,l.update(S),ee=l.getVertexShaderID(S),ve=l.getFragmentShaderID(S);const ce=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,He=!!S.map,ne=!!S.matcap,oe=!!J,L=!!S.aoMap,fe=!!S.lightMap,ae=!!S.bumpMap,be=!!S.normalMap,de=!!S.displacementMap,Oe=!!S.emissiveMap,ye=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,H=S.clearcoat>0,Y=S.dispersion>0,se=S.iridescence>0,Z=S.sheen>0,Ce=S.transmission>0,me=b&&!!S.anisotropyMap,we=H&&!!S.clearcoatMap,Qe=H&&!!S.clearcoatNormalMap,he=H&&!!S.clearcoatRoughnessMap,Ee=se&&!!S.iridescenceMap,ke=se&&!!S.iridescenceThicknessMap,Ve=Z&&!!S.sheenColorMap,Ae=Z&&!!S.sheenRoughnessMap,tt=!!S.specularMap,Ye=!!S.specularColorMap,vt=!!S.specularIntensityMap,O=Ce&&!!S.transmissionMap,ge=Ce&&!!S.thicknessMap,$=!!S.gradientMap,te=!!S.alphaMap,Me=S.alphaTest>0,_e=!!S.alphaHash,Xe=!!S.extensions;let At=ki;S.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(At=s.toneMapping);const Kt={shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:Ge,fragmentShader:q,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:ve,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:an,alphaToCoverage:!!S.alphaToCoverage,map:He,matcap:ne,envMap:oe,envMapMode:oe&&J.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:fe,bumpMap:ae,normalMap:be,displacementMap:d&&de,emissiveMap:Oe,normalMapObjectSpace:be&&S.normalMapType===Gm,normalMapTangentSpace:be&&S.normalMapType===Th,metalnessMap:ye,roughnessMap:C,anisotropy:b,anisotropyMap:me,clearcoat:H,clearcoatMap:we,clearcoatNormalMap:Qe,clearcoatRoughnessMap:he,dispersion:Y,iridescence:se,iridescenceMap:Ee,iridescenceThicknessMap:ke,sheen:Z,sheenColorMap:Ve,sheenRoughnessMap:Ae,specularMap:tt,specularColorMap:Ye,specularIntensityMap:vt,transmission:Ce,transmissionMap:O,thicknessMap:ge,gradientMap:$,opaque:S.transparent===!1&&S.blending===Bs&&S.alphaToCoverage===!1,alphaMap:te,alphaTest:Me,alphaHash:_e,combine:S.combine,mapUv:He&&v(S.map.channel),aoMapUv:L&&v(S.aoMap.channel),lightMapUv:fe&&v(S.lightMap.channel),bumpMapUv:ae&&v(S.bumpMap.channel),normalMapUv:be&&v(S.normalMap.channel),displacementMapUv:de&&v(S.displacementMap.channel),emissiveMapUv:Oe&&v(S.emissiveMap.channel),metalnessMapUv:ye&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:me&&v(S.anisotropyMap.channel),clearcoatMapUv:we&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(S.sheenRoughnessMap.channel),specularMapUv:tt&&v(S.specularMap.channel),specularColorMapUv:Ye&&v(S.specularColorMap.channel),specularIntensityMapUv:vt&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:ge&&v(S.thicknessMap.channel),alphaMapUv:te&&v(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(be||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!K.attributes.uv&&(He||te),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:N.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:He&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:Oe&&S.emissiveMap.isVideoTexture===!0&&et.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===Jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function g(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(M,S),x(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const M=p[S.type];let D;if(M){const F=Kn[M];D=Uf.clone(F.uniforms)}else D=S.uniforms;return D}function A(S,M){let D;for(let F=0,N=h.length;F<N;F++){const z=h[F];if(z.cacheKey===M){D=z,++D.usedTimes;break}}return D===void 0&&(D=new Xx(s,M,S,r),h.push(D)),D}function w(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:P}}function jx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Zx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ju(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zu(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,p,v,m){let g=s[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:m},s[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=v,g.group=m),e++,g}function a(u,d,f,p,v,m){const g=o(u,d,f,p,v,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function l(u,d,f,p,v,m){const g=o(u,d,f,p,v,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function c(u,d){t.length>1&&t.sort(u||Zx),n.length>1&&n.sort(d||ju),i.length>1&&i.sort(d||ju)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Jx(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Zu,s.set(n,[o])):i>=r.length?(o=new Zu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Qx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Re};break;case"SpotLight":t={position:new R,direction:new R,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function ey(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let ty=0;function ny(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function iy(s){const e=new Qx,t=ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new ze,o=new ze;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,y=0,x=0,_=0,A=0,w=0,T=0;c.sort(ny);for(let S=0,M=c.length;S<M;S++){const D=c[S],F=D.color,N=D.intensity,z=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],N);T++}else if(D.isDirectionalLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,G=t.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=V,f++}else if(D.isSpotLight){const V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(F).multiplyScalar(N),V.distance=z,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[v]=V;const J=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,J.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[v]=J.matrix,D.castShadow){const G=t.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=K,_++}v++}else if(D.isRectAreaLight){const V=e.get(D);V.color.copy(F).multiplyScalar(N),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=V,m++}else if(D.isPointLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const J=D.shadow,G=t.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=D.shadow.matrix,x++}n.point[p]=V,p++}else if(D.isHemisphereLight){const V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(N),V.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[g]=V,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==g||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==A||P.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,P.directionalLength=f,P.pointLength=p,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=g,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=A,P.numLightProbes=T,n.version=ty++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0;const m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const x=c[g];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Ju(s){const e=new iy(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sy(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Ju(s),e.set(i,[a])):r>=o.length?(a=new Ju(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class ry extends Pn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class oy extends Pn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`;function cy(s,e,t){let n=new Ah;const i=new le,r=new le,o=new ot,a=new ry({depthPacking:Vm}),l=new oy,c={},h=t.maxTextureSize,u={[xi]:Jt,[Jt]:xi,[dn]:dn},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new mt;p.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Be(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let g=this.type;this.render=function(w,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Bi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=g!==di&&this.type===di,z=g===di&&this.type!==di;for(let K=0,V=w.length;K<V;K++){const J=w[K],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const re=G.getFrameExtents();if(i.multiply(re),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/re.x),i.x=r.x*re.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/re.y),i.y=r.y*re.y,G.mapSize.y=r.y)),G.map===null||N===!0||z===!0){const ie=this.type!==di?{minFilter:on,magFilter:on}:{};G.map!==null&&G.map.dispose(),G.map=new os(i.x,i.y,ie),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const j=G.getViewportCount();for(let ie=0;ie<j;ie++){const Se=G.getViewport(ie);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),F.viewport(o),G.updateMatrices(J,ie),n=G.getFrustum(),_(T,P,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===di&&y(G,P),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,D)};function y(w,T){const P=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new os(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,P,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,P,f,v,null)}function x(w,T,P,S){let M=null;const D=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)M=D;else if(M=P.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=M.uuid,N=T.uuid;let z=c[F];z===void 0&&(z={},c[F]=z);let K=z[N];K===void 0&&(K=M.clone(),z[N]=K,T.addEventListener("dispose",A)),M=K}if(M.visible=T.visible,M.wireframe=T.wireframe,S===di?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=s.properties.get(M);F.light=P}return M}function _(w,T,P,S,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const N=e.update(w),z=w.material;if(Array.isArray(z)){const K=N.groups;for(let V=0,J=K.length;V<J;V++){const G=K[V],re=z[G.materialIndex];if(re&&re.visible){const j=x(w,re,S,M);w.onBeforeShadow(s,w,T,P,N,j,G),s.renderBufferDirect(P,null,N,j,w,G),w.onAfterShadow(s,w,T,P,N,j,G)}}}else if(z.visible){const K=x(w,z,S,M);w.onBeforeShadow(s,w,T,P,N,K,null),s.renderBufferDirect(P,null,N,K,w,null),w.onAfterShadow(s,w,T,P,N,K,null)}}const F=w.children;for(let N=0,z=F.length;N<z;N++)_(F[N],T,P,S,M)}function A(w){w.target.removeEventListener("dispose",A);for(const P in c){const S=c[P],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const hy={[gc]:vc,[_c]:Mc,[xc]:bc,[qs]:yc,[vc]:gc,[Mc]:_c,[bc]:xc,[yc]:qs};function uy(s,e){function t(){let O=!1;const ge=new ot;let $=null;const te=new ot(0,0,0,0);return{setMask:function(Me){$!==Me&&!O&&(s.colorMask(Me,Me,Me,Me),$=Me)},setLocked:function(Me){O=Me},setClear:function(Me,_e,Xe,At,Kt){Kt===!0&&(Me*=At,_e*=At,Xe*=At),ge.set(Me,_e,Xe,At),te.equals(ge)===!1&&(s.clearColor(Me,_e,Xe,At),te.copy(ge))},reset:function(){O=!1,$=null,te.set(-1,0,0,0)}}}function n(){let O=!1,ge=!1,$=null,te=null,Me=null;return{setReversed:function(_e){if(ge!==_e){const Xe=e.get("EXT_clip_control");ge?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const At=Me;Me=null,this.setClear(At)}ge=_e},getReversed:function(){return ge},setTest:function(_e){_e?ce(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(_e){$!==_e&&!O&&(s.depthMask(_e),$=_e)},setFunc:function(_e){if(ge&&(_e=hy[_e]),te!==_e){switch(_e){case gc:s.depthFunc(s.NEVER);break;case vc:s.depthFunc(s.ALWAYS);break;case _c:s.depthFunc(s.LESS);break;case qs:s.depthFunc(s.LEQUAL);break;case xc:s.depthFunc(s.EQUAL);break;case yc:s.depthFunc(s.GEQUAL);break;case Mc:s.depthFunc(s.GREATER);break;case bc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}te=_e}},setLocked:function(_e){O=_e},setClear:function(_e){Me!==_e&&(ge&&(_e=1-_e),s.clearDepth(_e),Me=_e)},reset:function(){O=!1,$=null,te=null,Me=null,ge=!1}}}function i(){let O=!1,ge=null,$=null,te=null,Me=null,_e=null,Xe=null,At=null,Kt=null;return{setTest:function(ht){O||(ht?ce(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(ht){ge!==ht&&!O&&(s.stencilMask(ht),ge=ht)},setFunc:function(ht,Ln,si){($!==ht||te!==Ln||Me!==si)&&(s.stencilFunc(ht,Ln,si),$=ht,te=Ln,Me=si)},setOp:function(ht,Ln,si){(_e!==ht||Xe!==Ln||At!==si)&&(s.stencilOp(ht,Ln,si),_e=ht,Xe=Ln,At=si)},setLocked:function(ht){O=ht},setClear:function(ht){Kt!==ht&&(s.clearStencil(ht),Kt=ht)},reset:function(){O=!1,ge=null,$=null,te=null,Me=null,_e=null,Xe=null,At=null,Kt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,v=!1,m=null,g=null,y=null,x=null,_=null,A=null,w=null,T=new Re(0,0,0),P=0,S=!1,M=null,D=null,F=null,N=null,z=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,J=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=J>=2);let re=null,j={};const ie=s.getParameter(s.SCISSOR_BOX),Se=s.getParameter(s.VIEWPORT),Ge=new ot().fromArray(ie),q=new ot().fromArray(Se);function ee(O,ge,$,te){const Me=new Uint8Array(4),_e=s.createTexture();s.bindTexture(O,_e),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<$;Xe++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(ge+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return _e}const ve={};ve[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(s.DEPTH_TEST),o.setFunc(qs),ae(!1),be(Qh),ce(s.CULL_FACE),L(Bi);function ce(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function De(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ne(O,ge){return u[O]!==ge?(s.bindFramebuffer(O,ge),u[O]=ge,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function Te(O,ge){let $=f,te=!1;if(O){$=d.get(ge),$===void 0&&($=[],d.set(ge,$));const Me=O.textures;if($.length!==Me.length||$[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,Xe=Me.length;_e<Xe;_e++)$[_e]=s.COLOR_ATTACHMENT0+_e;$.length=Me.length,te=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,te=!0);te&&s.drawBuffers($)}function He(O){return p!==O?(s.useProgram(O),p=O,!0):!1}const ne={[ns]:s.FUNC_ADD,[fm]:s.FUNC_SUBTRACT,[pm]:s.FUNC_REVERSE_SUBTRACT};ne[mm]=s.MIN,ne[gm]=s.MAX;const oe={[vm]:s.ZERO,[_m]:s.ONE,[xm]:s.SRC_COLOR,[pc]:s.SRC_ALPHA,[Tm]:s.SRC_ALPHA_SATURATE,[Sm]:s.DST_COLOR,[Mm]:s.DST_ALPHA,[ym]:s.ONE_MINUS_SRC_COLOR,[mc]:s.ONE_MINUS_SRC_ALPHA,[wm]:s.ONE_MINUS_DST_COLOR,[bm]:s.ONE_MINUS_DST_ALPHA,[Em]:s.CONSTANT_COLOR,[Am]:s.ONE_MINUS_CONSTANT_COLOR,[Rm]:s.CONSTANT_ALPHA,[Cm]:s.ONE_MINUS_CONSTANT_ALPHA};function L(O,ge,$,te,Me,_e,Xe,At,Kt,ht){if(O===Bi){v===!0&&(De(s.BLEND),v=!1);return}if(v===!1&&(ce(s.BLEND),v=!0),O!==dm){if(O!==m||ht!==S){if((g!==ns||_!==ns)&&(s.blendEquation(s.FUNC_ADD),g=ns,_=ns),ht)switch(O){case Bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fc:s.blendFunc(s.ONE,s.ONE);break;case eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,x=null,A=null,w=null,T.set(0,0,0),P=0,m=O,S=ht}return}Me=Me||ge,_e=_e||$,Xe=Xe||te,(ge!==g||Me!==_)&&(s.blendEquationSeparate(ne[ge],ne[Me]),g=ge,_=Me),($!==y||te!==x||_e!==A||Xe!==w)&&(s.blendFuncSeparate(oe[$],oe[te],oe[_e],oe[Xe]),y=$,x=te,A=_e,w=Xe),(At.equals(T)===!1||Kt!==P)&&(s.blendColor(At.r,At.g,At.b,Kt),T.copy(At),P=Kt),m=O,S=!1}function fe(O,ge){O.side===dn?De(s.CULL_FACE):ce(s.CULL_FACE);let $=O.side===Jt;ge&&($=!$),ae($),O.blending===Bs&&O.transparent===!1?L(Bi):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const te=O.stencilWrite;a.setTest(te),te&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Oe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(O){M!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),M=O)}function be(O){O!==hm?(ce(s.CULL_FACE),O!==D&&(O===Qh?s.cullFace(s.BACK):O===um?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),D=O}function de(O){O!==F&&(V&&s.lineWidth(O),F=O)}function Oe(O,ge,$){O?(ce(s.POLYGON_OFFSET_FILL),(N!==ge||z!==$)&&(s.polygonOffset(ge,$),N=ge,z=$)):De(s.POLYGON_OFFSET_FILL)}function ye(O){O?ce(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function C(O){O===void 0&&(O=s.TEXTURE0+K-1),re!==O&&(s.activeTexture(O),re=O)}function b(O,ge,$){$===void 0&&(re===null?$=s.TEXTURE0+K-1:$=re);let te=j[$];te===void 0&&(te={type:void 0,texture:void 0},j[$]=te),(te.type!==O||te.texture!==ge)&&(re!==$&&(s.activeTexture($),re=$),s.bindTexture(O,ge||ve[O]),te.type=O,te.texture=ge)}function H(){const O=j[re];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qe(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(O){Ge.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Ge.copy(O))}function Ae(O){q.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),q.copy(O))}function tt(O,ge){let $=c.get(ge);$===void 0&&($=new WeakMap,c.set(ge,$));let te=$.get(O);te===void 0&&(te=s.getUniformBlockIndex(ge,O.name),$.set(O,te))}function Ye(O,ge){const te=c.get(ge).get(O);l.get(ge)!==te&&(s.uniformBlockBinding(ge,te,O.__bindingPointIndex),l.set(ge,te))}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},re=null,j={},u={},d=new WeakMap,f=[],p=null,v=!1,m=null,g=null,y=null,x=null,_=null,A=null,w=null,T=new Re(0,0,0),P=0,S=!1,M=null,D=null,F=null,N=null,z=null,Ge.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:De,bindFramebuffer:Ne,drawBuffers:Te,useProgram:He,setBlending:L,setMaterial:fe,setFlipSided:ae,setCullFace:be,setLineWidth:de,setPolygonOffset:Oe,setScissorTest:ye,activeTexture:C,bindTexture:b,unbindTexture:H,compressedTexImage2D:Y,compressedTexImage3D:se,texImage2D:Ee,texImage3D:ke,updateUBOMapping:tt,uniformBlockBinding:Ye,texStorage2D:Qe,texStorage3D:he,texSubImage2D:Z,texSubImage3D:Ce,compressedTexSubImage2D:me,compressedTexSubImage3D:we,scissor:Ve,viewport:Ae,reset:vt}}function Qu(s,e,t,n){const i=dy(n);switch(t){case xf:return s*e;case Mf:return s*e;case bf:return s*e*2;case Mh:return s*e/i.components*i.byteLength;case bh:return s*e/i.components*i.byteLength;case Sf:return s*e*2/i.components*i.byteLength;case Sh:return s*e*2/i.components*i.byteLength;case yf:return s*e*3/i.components*i.byteLength;case En:return s*e*4/i.components*i.byteLength;case wh:return s*e*4/i.components*i.byteLength;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case va:case _a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Rc:return Math.max(s,16)*Math.max(e,8)/4;case Tc:case Ac:return Math.max(s,8)*Math.max(e,8)/2;case Cc:case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case zc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xa:case qc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*16;case wf:case Kc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Yc:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dy(s){switch(s){case yi:case gf:return{byteLength:1,components:1};case Qr:case vf:case go:return{byteLength:2,components:1};case xh:case yh:return{byteLength:2,components:4};case rs:case _h:case Hn:return{byteLength:4,components:1};case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function fy(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return f?new OffscreenCanvas(C,b):no("canvas")}function v(C,b,H){let Y=1;const se=ye(C);if((se.width>H||se.height>H)&&(Y=H/Math.max(se.width,se.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(Y*se.width),Ce=Math.floor(Y*se.height);u===void 0&&(u=p(Z,Ce));const me=b?p(Z,Ce):u;return me.width=Z,me.height=Ce,me.getContext("2d").drawImage(C,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+Ce+")."),me}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function m(C){return C.generateMipmaps}function g(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,b,H,Y,se=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8)),b===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),b===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8)),b===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),b===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),b===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),b===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),b===s.RGBA){const Ce=se?Wa:et.getTransfer(Y);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=Ce===pt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,b){let H;return C?b===null||b===rs||b===Ys?H=s.DEPTH24_STENCIL8:b===Hn?H=s.DEPTH32F_STENCIL8:b===Qr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===rs||b===Ys?H=s.DEPTH_COMPONENT24:b===Hn?H=s.DEPTH_COMPONENT32F:b===Qr&&(H=s.DEPTH_COMPONENT16),H}function A(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function w(C){const b=C.target;b.removeEventListener("dispose",w),P(b),b.isVideoTexture&&h.delete(b)}function T(C){const b=C.target;b.removeEventListener("dispose",T),M(b)}function P(C){const b=n.get(C);if(b.__webglInit===void 0)return;const H=C.source,Y=d.get(H);if(Y){const se=Y[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(C),Object.keys(Y).length===0&&d.delete(H)}n.remove(C)}function S(C){const b=n.get(C);s.deleteTexture(b.__webglTexture);const H=C.source,Y=d.get(H);delete Y[b.__cacheKey],o.memory.textures--}function M(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let se=0;se<b.__webglFramebuffer[Y].length;se++)s.deleteFramebuffer(b.__webglFramebuffer[Y][se]);else s.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)s.deleteFramebuffer(b.__webglFramebuffer[Y]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=C.textures;for(let Y=0,se=H.length;Y<se;Y++){const Z=n.get(H[Y]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(C)}let D=0;function F(){D=0}function N(){const C=D;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),D+=1,C}function z(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function K(C,b){const H=n.get(C);if(C.isVideoTexture&&de(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,C,b);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+b)}function V(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){q(H,C,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+b)}function J(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){q(H,C,b);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+b)}function G(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ee(H,C,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+b)}const re={[xn]:s.REPEAT,[Oi]:s.CLAMP_TO_EDGE,[Sa]:s.MIRRORED_REPEAT},j={[on]:s.NEAREST,[mf]:s.NEAREST_MIPMAP_NEAREST,[Dr]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[pa]:s.LINEAR_MIPMAP_NEAREST,[mi]:s.LINEAR_MIPMAP_LINEAR},ie={[Wm]:s.NEVER,[jm]:s.ALWAYS,[Xm]:s.LESS,[Ef]:s.LEQUAL,[qm]:s.EQUAL,[Ym]:s.GEQUAL,[$m]:s.GREATER,[Km]:s.NOTEQUAL};function Se(C,b){if(b.type===Hn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===pa||b.magFilter===Dr||b.magFilter===mi||b.minFilter===gn||b.minFilter===pa||b.minFilter===Dr||b.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,re[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,re[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,re[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,j[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==Dr&&b.minFilter!==mi||b.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ge(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",w));const Y=b.source;let se=d.get(Y);se===void 0&&(se={},d.set(Y,se));const Z=z(b);if(Z!==C.__cacheKey){se[Z]===void 0&&(se[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),se[Z].usedTimes++;const Ce=se[C.__cacheKey];Ce!==void 0&&(se[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(b)),C.__cacheKey=Z,C.__webglTexture=se[Z].texture}return H}function q(C,b,H){let Y=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=s.TEXTURE_3D);const se=Ge(C,b),Z=b.source;t.bindTexture(Y,C.__webglTexture,s.TEXTURE0+H);const Ce=n.get(Z);if(Z.version!==Ce.__version||se===!0){t.activeTexture(s.TEXTURE0+H);const me=et.getPrimaries(et.workingColorSpace),we=b.colorSpace===Di?null:et.getPrimaries(b.colorSpace),Qe=b.colorSpace===Di||me===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let he=v(b.image,!1,i.maxTextureSize);he=Oe(b,he);const Ee=r.convert(b.format,b.colorSpace),ke=r.convert(b.type);let Ve=x(b.internalFormat,Ee,ke,b.colorSpace,b.isVideoTexture);Se(Y,b);let Ae;const tt=b.mipmaps,Ye=b.isVideoTexture!==!0,vt=Ce.__version===void 0||se===!0,O=Z.dataReady,ge=A(b,he);if(b.isDepthTexture)Ve=_(b.format===js,b.type),vt&&(Ye?t.texStorage2D(s.TEXTURE_2D,1,Ve,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Ve,he.width,he.height,0,Ee,ke,null));else if(b.isDataTexture)if(tt.length>0){Ye&&vt&&t.texStorage2D(s.TEXTURE_2D,ge,Ve,tt[0].width,tt[0].height);for(let $=0,te=tt.length;$<te;$++)Ae=tt[$],Ye?O&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Ee,ke,Ae.data):t.texImage2D(s.TEXTURE_2D,$,Ve,Ae.width,Ae.height,0,Ee,ke,Ae.data);b.generateMipmaps=!1}else Ye?(vt&&t.texStorage2D(s.TEXTURE_2D,ge,Ve,he.width,he.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,Ee,ke,he.data)):t.texImage2D(s.TEXTURE_2D,0,Ve,he.width,he.height,0,Ee,ke,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ye&&vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ve,tt[0].width,tt[0].height,he.depth);for(let $=0,te=tt.length;$<te;$++)if(Ae=tt[$],b.format!==En)if(Ee!==null)if(Ye){if(O)if(b.layerUpdates.size>0){const Me=Qu(Ae.width,Ae.height,b.format,b.type);for(const _e of b.layerUpdates){const Xe=Ae.data.subarray(_e*Me/Ae.data.BYTES_PER_ELEMENT,(_e+1)*Me/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,_e,Ae.width,Ae.height,1,Ee,Xe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,he.depth,Ee,Ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ve,Ae.width,Ae.height,he.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,he.depth,Ee,ke,Ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,$,Ve,Ae.width,Ae.height,he.depth,0,Ee,ke,Ae.data)}else{Ye&&vt&&t.texStorage2D(s.TEXTURE_2D,ge,Ve,tt[0].width,tt[0].height);for(let $=0,te=tt.length;$<te;$++)Ae=tt[$],b.format!==En?Ee!==null?Ye?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Ee,Ae.data):t.compressedTexImage2D(s.TEXTURE_2D,$,Ve,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?O&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Ee,ke,Ae.data):t.texImage2D(s.TEXTURE_2D,$,Ve,Ae.width,Ae.height,0,Ee,ke,Ae.data)}else if(b.isDataArrayTexture)if(Ye){if(vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ve,he.width,he.height,he.depth),O)if(b.layerUpdates.size>0){const $=Qu(he.width,he.height,b.format,b.type);for(const te of b.layerUpdates){const Me=he.data.subarray(te*$/he.data.BYTES_PER_ELEMENT,(te+1)*$/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,he.width,he.height,1,Ee,ke,Me)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ee,ke,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,he.width,he.height,he.depth,0,Ee,ke,he.data);else if(b.isData3DTexture)Ye?(vt&&t.texStorage3D(s.TEXTURE_3D,ge,Ve,he.width,he.height,he.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ee,ke,he.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,he.width,he.height,he.depth,0,Ee,ke,he.data);else if(b.isFramebufferTexture){if(vt)if(Ye)t.texStorage2D(s.TEXTURE_2D,ge,Ve,he.width,he.height);else{let $=he.width,te=he.height;for(let Me=0;Me<ge;Me++)t.texImage2D(s.TEXTURE_2D,Me,Ve,$,te,0,Ee,ke,null),$>>=1,te>>=1}}else if(tt.length>0){if(Ye&&vt){const $=ye(tt[0]);t.texStorage2D(s.TEXTURE_2D,ge,Ve,$.width,$.height)}for(let $=0,te=tt.length;$<te;$++)Ae=tt[$],Ye?O&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,Ee,ke,Ae):t.texImage2D(s.TEXTURE_2D,$,Ve,Ee,ke,Ae);b.generateMipmaps=!1}else if(Ye){if(vt){const $=ye(he);t.texStorage2D(s.TEXTURE_2D,ge,Ve,$.width,$.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee,ke,he)}else t.texImage2D(s.TEXTURE_2D,0,Ve,Ee,ke,he);m(b)&&g(Y),Ce.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ee(C,b,H){if(b.image.length!==6)return;const Y=Ge(C,b),se=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);const Z=n.get(se);if(se.version!==Z.__version||Y===!0){t.activeTexture(s.TEXTURE0+H);const Ce=et.getPrimaries(et.workingColorSpace),me=b.colorSpace===Di?null:et.getPrimaries(b.colorSpace),we=b.colorSpace===Di||Ce===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Qe=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,Ee=[];for(let te=0;te<6;te++)!Qe&&!he?Ee[te]=v(b.image[te],!0,i.maxCubemapSize):Ee[te]=he?b.image[te].image:b.image[te],Ee[te]=Oe(b,Ee[te]);const ke=Ee[0],Ve=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),tt=x(b.internalFormat,Ve,Ae,b.colorSpace),Ye=b.isVideoTexture!==!0,vt=Z.__version===void 0||Y===!0,O=se.dataReady;let ge=A(b,ke);Se(s.TEXTURE_CUBE_MAP,b);let $;if(Qe){Ye&&vt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,tt,ke.width,ke.height);for(let te=0;te<6;te++){$=Ee[te].mipmaps;for(let Me=0;Me<$.length;Me++){const _e=$[Me];b.format!==En?Ve!==null?Ye?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,_e.width,_e.height,Ve,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,tt,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,_e.width,_e.height,Ve,Ae,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,tt,_e.width,_e.height,0,Ve,Ae,_e.data)}}}else{if($=b.mipmaps,Ye&&vt){$.length>0&&ge++;const te=ye(Ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,tt,te.width,te.height)}for(let te=0;te<6;te++)if(he){Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ee[te].width,Ee[te].height,Ve,Ae,Ee[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,tt,Ee[te].width,Ee[te].height,0,Ve,Ae,Ee[te].data);for(let Me=0;Me<$.length;Me++){const Xe=$[Me].image[te].image;Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,Xe.width,Xe.height,Ve,Ae,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,tt,Xe.width,Xe.height,0,Ve,Ae,Xe.data)}}else{Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ve,Ae,Ee[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,tt,Ve,Ae,Ee[te]);for(let Me=0;Me<$.length;Me++){const _e=$[Me];Ye?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,Ve,Ae,_e.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,tt,Ve,Ae,_e.image[te])}}}m(b)&&g(s.TEXTURE_CUBE_MAP),Z.__version=se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ve(C,b,H,Y,se,Z){const Ce=r.convert(H.format,H.colorSpace),me=r.convert(H.type),we=x(H.internalFormat,Ce,me,H.colorSpace),Qe=n.get(b),he=n.get(H);if(he.__renderTarget=b,!Qe.__hasExternalTextures){const Ee=Math.max(1,b.width>>Z),ke=Math.max(1,b.height>>Z);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,we,Ee,ke,b.depth,0,Ce,me,null):t.texImage2D(se,Z,we,Ee,ke,0,Ce,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),be(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,se,he.__webglTexture,0,ae(b)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,se,he.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(C,b,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){const Y=b.depthTexture,se=Y&&Y.isDepthTexture?Y.type:null,Z=_(b.stencilBuffer,se),Ce=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=ae(b);be(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,Z,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,Z,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Z,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,C)}else{const Y=b.textures;for(let se=0;se<Y.length;se++){const Z=Y[se],Ce=r.convert(Z.format,Z.colorSpace),me=r.convert(Z.type),we=x(Z.internalFormat,Ce,me,Z.colorSpace),Qe=ae(b);H&&be(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,we,b.width,b.height):be(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qe,we,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,we,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);const se=Y.__webglTexture,Z=ae(b);if(b.depthTexture.format===ks)be(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(b.depthTexture.format===js)be(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ne(C){const b=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",se)};Y.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=Y}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");De(b.__webglFramebuffer,C)}else if(H){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=s.createRenderbuffer(),ce(b.__webglDepthbuffer[Y],C,!1);else{const se=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ce(b.__webglDepthbuffer,C,!1);else{const Y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(C,b,H){const Y=n.get(C);b!==void 0&&ve(Y.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ne(C)}function He(C){const b=C.texture,H=n.get(C),Y=n.get(b);C.addEventListener("dispose",T);const se=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Ce=se.length>1;if(Ce||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=b.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[me]=[];for(let we=0;we<b.mipmaps.length;we++)H.__webglFramebuffer[me][we]=s.createFramebuffer()}else H.__webglFramebuffer[me]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let me=0;me<b.mipmaps.length;me++)H.__webglFramebuffer[me]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let me=0,we=se.length;me<we;me++){const Qe=n.get(se[me]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){const we=se[me];H.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[me]);const Qe=r.convert(we.format,we.colorSpace),he=r.convert(we.type),Ee=x(we.internalFormat,Qe,he,we.colorSpace,C.isXRRenderTarget===!0),ke=ae(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,Ee,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,H.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Se(s.TEXTURE_CUBE_MAP,b);for(let me=0;me<6;me++)if(b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)ve(H.__webglFramebuffer[me][we],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,we);else ve(H.__webglFramebuffer[me],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(b)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let me=0,we=se.length;me<we;me++){const Qe=se[me],he=n.get(Qe);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),Se(s.TEXTURE_2D,Qe),ve(H.__webglFramebuffer,C,Qe,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,0),m(Qe)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,Y.__webglTexture),Se(me,b),b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)ve(H.__webglFramebuffer[we],C,b,s.COLOR_ATTACHMENT0,me,we);else ve(H.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,me,0);m(b)&&g(me),t.unbindTexture()}C.depthBuffer&&Ne(C)}function ne(C){const b=C.textures;for(let H=0,Y=b.length;H<Y;H++){const se=b[H];if(m(se)){const Z=y(C),Ce=n.get(se).__webglTexture;t.bindTexture(Z,Ce),g(Z),t.unbindTexture()}}}const oe=[],L=[];function fe(C){if(C.samples>0){if(be(C)===!1){const b=C.textures,H=C.width,Y=C.height;let se=s.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(C),me=b.length>1;if(me)for(let we=0;we<b.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<b.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);const Qe=n.get(b[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qe,0)}s.blitFramebuffer(0,0,H,Y,0,0,H,Y,se,s.NEAREST),l===!0&&(oe.length=0,L.length=0,oe.push(s.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(oe.push(Z),L.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let we=0;we<b.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);const Qe=n.get(b[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,Qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ae(C){return Math.min(i.maxSamples,C.samples)}function be(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function de(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Oe(C,b){const H=C.colorSpace,Y=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==an&&H!==Di&&(et.getTransfer(H)===pt?(Y!==En||se!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Te,this.setupRenderTarget=He,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=be}function py(s,e){function t(n,i=Di){let r;const o=et.getTransfer(i);if(n===yi)return s.UNSIGNED_BYTE;if(n===xh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_f)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return s.BYTE;if(n===vf)return s.SHORT;if(n===Qr)return s.UNSIGNED_SHORT;if(n===_h)return s.INT;if(n===rs)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===go)return s.HALF_FLOAT;if(n===xf)return s.ALPHA;if(n===yf)return s.RGB;if(n===En)return s.RGBA;if(n===Mf)return s.LUMINANCE;if(n===bf)return s.LUMINANCE_ALPHA;if(n===ks)return s.DEPTH_COMPONENT;if(n===js)return s.DEPTH_STENCIL;if(n===Mh)return s.RED;if(n===bh)return s.RED_INTEGER;if(n===Sf)return s.RG;if(n===Sh)return s.RG_INTEGER;if(n===wh)return s.RGBA_INTEGER;if(n===ma||n===ga||n===va||n===_a)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ec||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Dc||n===Uc||n===Nc||n===Oc||n===Fc||n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===qc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wf||n===Kc||n===Yc||n===jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class my extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class rn extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gy={type:"move"};class Ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`;class xy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ft,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Jn({vertexShader:vy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yy extends sr{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const v=new xy,m=t.getContextAttributes();let g=null,y=null;const x=[],_=[],A=new le;let w=null;const T=new nn;T.viewport=new ot;const P=new nn;P.viewport=new ot;const S=[T,P],M=new my;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=x[q];return ee===void 0&&(ee=new Ll,x[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=x[q];return ee===void 0&&(ee=new Ll,x[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=x[q];return ee===void 0&&(ee=new Ll,x[q]=ee),ee.getHandSpace()};function N(q){const ee=_.indexOf(q.inputSource);if(ee===-1)return;const ve=x[ee];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||o),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",K);for(let q=0;q<x.length;q++){const ee=_[q];ee!==null&&(_[q]=null,x[q].disconnect(ee))}D=null,F=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,i=null,y=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",z),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){const ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new os(f.framebufferWidth,f.framebufferHeight,{format:En,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ve=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?js:ks,ve=m.stencil?Ys:rs);const De={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(De),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new os(d.textureWidth,d.textureHeight,{format:En,type:yi,depthTexture:new Bf(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(q){for(let ee=0;ee<q.removed.length;ee++){const ve=q.removed[ee],ce=_.indexOf(ve);ce>=0&&(_[ce]=null,x[ce].disconnect(ve))}for(let ee=0;ee<q.added.length;ee++){const ve=q.added[ee];let ce=_.indexOf(ve);if(ce===-1){for(let Ne=0;Ne<x.length;Ne++)if(Ne>=_.length){_.push(ve),ce=Ne;break}else if(_[Ne]===null){_[Ne]=ve,ce=Ne;break}if(ce===-1)break}const De=x[ce];De&&De.connect(ve)}}const V=new R,J=new R;function G(q,ee,ve){V.setFromMatrixPosition(ee.matrixWorld),J.setFromMatrixPosition(ve.matrixWorld);const ce=V.distanceTo(J),De=ee.projectionMatrix.elements,Ne=ve.projectionMatrix.elements,Te=De[14]/(De[10]-1),He=De[14]/(De[10]+1),ne=(De[9]+1)/De[5],oe=(De[9]-1)/De[5],L=(De[8]-1)/De[0],fe=(Ne[8]+1)/Ne[0],ae=Te*L,be=Te*fe,de=ce/(-L+fe),Oe=de*-L;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Oe),q.translateZ(de),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),De[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const ye=Te+de,C=He+de,b=ae-Oe,H=be+(ce-Oe),Y=ne*He/C*ye,se=oe*He/C*ye;q.projectionMatrix.makePerspective(b,H,Y,se,ye,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function re(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ee=q.near,ve=q.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),M.near=P.near=T.near=ee,M.far=P.far=T.far=ve,(D!==M.near||F!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,F=M.far),T.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,M.layers.mask=T.layers.mask|P.layers.mask;const ce=q.parent,De=M.cameras;re(M,ce);for(let Ne=0;Ne<De.length;Ne++)re(De[Ne],ce);De.length===2?G(M,T,P):M.projectionMatrix.copy(T.projectionMatrix),j(q,M,ce)};function j(q,ee,ve){ve===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ie=null;function Se(q,ee){if(h=ee.getViewerPose(c||o),p=ee,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ce=!1;ve.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let Ne=0;Ne<ve.length;Ne++){const Te=ve[Ne];let He=null;if(f!==null)He=f.getViewport(Te);else{const oe=u.getViewSubImage(d,Te);He=oe.viewport,Ne===0&&(e.setRenderTargetTextures(y,oe.colorTexture,d.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(y))}let ne=S[Ne];ne===void 0&&(ne=new nn,ne.layers.enable(Ne),ne.viewport=new ot,S[Ne]=ne),ne.matrix.fromArray(Te.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Te.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(He.x,He.y,He.width,He.height),Ne===0&&(M.matrix.copy(ne.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(ne)}const De=i.enabledFeatures;if(De&&De.includes("depth-sensing")){const Ne=u.getDepthInformation(ve[0]);Ne&&Ne.isValid&&Ne.texture&&v.init(e,Ne,i.renderState)}}for(let ve=0;ve<x.length;ve++){const ce=_[ve],De=x[ve];ce!==null&&De!==void 0&&De.update(ce,ee,c||o)}ie&&ie(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}const Ge=new Ff;Ge.setAnimationLoop(Se),this.setAnimationLoop=function(q){ie=q},this.dispose=function(){}}}const Ki=new Xn,My=new ze;function by(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Df(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,x,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,Ki.copy(_),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(Ki)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=x*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sy(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function c(y,x){let _=i[y.id];_===void 0&&(p(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(y,A);const w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){const x=u();y.__bindingPointIndex=x;const _=s.createBuffer(),A=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=i[y.id],_=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,T=_.length;w<T;w++){const P=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=P.length;S<M;S++){const D=P[S];if(f(D,w,S,A)===!0){const F=D.__offset,N=Array.isArray(D.value)?D.value:[D.value];let z=0;for(let K=0;K<N.length;K++){const V=N[K],J=v(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,F+z,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,_,A){const w=y.value,T=x+"_"+_;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{const P=A[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function p(y){const x=y.uniforms;let _=0;const A=16;for(let T=0,P=x.length;T<P;T++){const S=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,D=S.length;M<D;M++){const F=S[M],N=Array.isArray(F.value)?F.value:[F.value];for(let z=0,K=N.length;z<K;z++){const V=N[z],J=v(V),G=_%A,re=G%J.boundary,j=G+re;_+=re,j!==0&&A-j<J.storage&&(_+=A-j),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=J.storage}}}const w=_%A;return w>0&&(_+=A-w),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function g(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}class ed{constructor(e={}){const{canvas:t=f0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=ki,this.toneMappingExposure=1;const _=this;let A=!1,w=0,T=0,P=null,S=-1,M=null;const D=new ot,F=new ot;let N=null;const z=new Re(0);let K=0,V=t.width,J=t.height,G=1,re=null,j=null;const ie=new ot(0,0,V,J),Se=new ot(0,0,V,J);let Ge=!1;const q=new Ah;let ee=!1,ve=!1;const ce=new ze,De=new ze,Ne=new R,Te=new ot,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function oe(){return P===null?G:1}let L=n;function fe(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mh}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),L===null){const B="webgl2";if(L=fe(B,E),L===null)throw fe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ae,be,de,Oe,ye,C,b,H,Y,se,Z,Ce,me,we,Qe,he,Ee,ke,Ve,Ae,tt,Ye,vt,O;function ge(){ae=new C_(L),ae.init(),Ye=new py(L,ae),be=new S_(L,ae,e,Ye),de=new uy(L,ae),be.reverseDepthBuffer&&d&&de.buffers.depth.setReversed(!0),Oe=new I_(L),ye=new jx,C=new fy(L,ae,de,ye,be,Ye,Oe),b=new T_(_),H=new R_(_),Y=new k0(L),vt=new M_(L,Y),se=new P_(L,Y,Oe,vt),Z=new U_(L,se,Y,Oe),Ve=new D_(L,be,C),he=new w_(ye),Ce=new Yx(_,b,H,ae,be,vt,he),me=new by(_,ye),we=new Jx,Qe=new sy(ae),ke=new y_(_,b,H,de,Z,f,l),Ee=new cy(_,Z,be),O=new Sy(L,Oe,be,de),Ae=new b_(L,ae,Oe),tt=new L_(L,ae,Oe),Oe.programs=Ce.programs,_.capabilities=be,_.extensions=ae,_.properties=ye,_.renderLists=we,_.shadowMap=Ee,_.state=de,_.info=Oe}ge();const $=new yy(_,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=ae.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ae.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,J,!1))},this.getSize=function(E){return E.set(V,J)},this.setSize=function(E,B,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,J=B,t.width=Math.floor(E*G),t.height=Math.floor(B*G),W===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(V*G,J*G).floor()},this.setDrawingBufferSize=function(E,B,W){V=E,J=B,G=W,t.width=Math.floor(E*W),t.height=Math.floor(B*W),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(ie)},this.setViewport=function(E,B,W,X){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,B,W,X),de.viewport(D.copy(ie).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Se)},this.setScissor=function(E,B,W,X){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,B,W,X),de.scissor(F.copy(Se).multiplyScalar(G).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(E){de.setScissorTest(Ge=E)},this.setOpaqueSort=function(E){re=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(E=!0,B=!0,W=!0){let X=0;if(E){let k=!1;if(P!==null){const ue=P.texture.format;k=ue===wh||ue===Sh||ue===bh}if(k){const ue=P.texture.type,xe=ue===yi||ue===rs||ue===Qr||ue===Ys||ue===xh||ue===yh,Pe=ke.getClearColor(),Le=ke.getClearAlpha(),We=Pe.r,qe=Pe.g,Ie=Pe.b;xe?(p[0]=We,p[1]=qe,p[2]=Ie,p[3]=Le,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=We,v[1]=qe,v[2]=Ie,v[3]=Le,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}B&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),we.dispose(),Qe.dispose(),ye.dispose(),b.dispose(),H.dispose(),Z.dispose(),vt.dispose(),O.dispose(),Ce.dispose(),$.dispose(),$.removeEventListener("sessionstart",Vh),$.removeEventListener("sessionend",Gh),Vi.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Oe.autoReset,B=Ee.enabled,W=Ee.autoUpdate,X=Ee.needsUpdate,k=Ee.type;ge(),Oe.autoReset=E,Ee.enabled=B,Ee.autoUpdate=W,Ee.needsUpdate=X,Ee.type=k}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xe(E){const B=E.target;B.removeEventListener("dispose",Xe),At(B)}function At(E){Kt(E),ye.remove(E)}function Kt(E){const B=ye.get(E).programs;B!==void 0&&(B.forEach(function(W){Ce.releaseProgram(W)}),E.isShaderMaterial&&Ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,W,X,k,ue){B===null&&(B=He);const xe=k.isMesh&&k.matrixWorld.determinant()<0,Pe=Pp(E,B,W,X,k);de.setMaterial(X,xe);let Le=W.index,We=1;if(X.wireframe===!0){if(Le=se.getWireframeAttribute(W),Le===void 0)return;We=2}const qe=W.drawRange,Ie=W.attributes.position;let it=qe.start*We,_t=(qe.start+qe.count)*We;ue!==null&&(it=Math.max(it,ue.start*We),_t=Math.min(_t,(ue.start+ue.count)*We)),Le!==null?(it=Math.max(it,0),_t=Math.min(_t,Le.count)):Ie!=null&&(it=Math.max(it,0),_t=Math.min(_t,Ie.count));const xt=_t-it;if(xt<0||xt===1/0)return;vt.setup(k,X,Pe,W,Le);let ln,at=Ae;if(Le!==null&&(ln=Y.get(Le),at=tt,at.setIndex(ln)),k.isMesh)X.wireframe===!0?(de.setLineWidth(X.wireframeLinewidth*oe()),at.setMode(L.LINES)):at.setMode(L.TRIANGLES);else if(k.isLine){let Ue=X.linewidth;Ue===void 0&&(Ue=1),de.setLineWidth(Ue*oe()),k.isLineSegments?at.setMode(L.LINES):k.isLineLoop?at.setMode(L.LINE_LOOP):at.setMode(L.LINE_STRIP)}else k.isPoints?at.setMode(L.POINTS):k.isSprite&&at.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)at.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))at.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ue=k._multiDrawStarts,ri=k._multiDrawCounts,lt=k._multiDrawCount,In=Le?Y.get(Le).bytesPerElement:1,us=ye.get(X).currentProgram.getUniforms();for(let fn=0;fn<lt;fn++)us.setValue(L,"_gl_DrawID",fn),at.render(Ue[fn]/In,ri[fn])}else if(k.isInstancedMesh)at.renderInstances(it,xt,k.count);else if(W.isInstancedBufferGeometry){const Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ri=Math.min(W.instanceCount,Ue);at.renderInstances(it,xt,ri)}else at.render(it,xt)};function ht(E,B,W){E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=Jt,E.needsUpdate=!0,wo(E,B,W),E.side=xi,E.needsUpdate=!0,wo(E,B,W),E.side=dn):wo(E,B,W)}this.compile=function(E,B,W=null){W===null&&(W=E),g=Qe.get(W),g.init(B),x.push(g),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),E!==W&&E.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights();const X=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ue=k.material;if(ue)if(Array.isArray(ue))for(let xe=0;xe<ue.length;xe++){const Pe=ue[xe];ht(Pe,W,k),X.add(Pe)}else ht(ue,W,k),X.add(ue)}),x.pop(),g=null,X},this.compileAsync=function(E,B,W=null){const X=this.compile(E,B,W);return new Promise(k=>{function ue(){if(X.forEach(function(xe){ye.get(xe).currentProgram.isReady()&&X.delete(xe)}),X.size===0){k(E);return}setTimeout(ue,10)}ae.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ln=null;function si(E){Ln&&Ln(E)}function Vh(){Vi.stop()}function Gh(){Vi.start()}const Vi=new Ff;Vi.setAnimationLoop(si),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(E){Ln=E,$.setAnimationLoop(E),E===null?Vi.stop():Vi.start()},$.addEventListener("sessionstart",Vh),$.addEventListener("sessionend",Gh),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,P),g=Qe.get(E,x.length),g.init(B),x.push(g),De.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(De),ve=this.localClippingEnabled,ee=he.init(this.clippingPlanes,ve),m=we.get(E,y.length),m.init(),y.push(m),$.enabled===!0&&$.isPresenting===!0){const ue=_.xr.getDepthSensingMesh();ue!==null&&Ja(ue,B,-1/0,_.sortObjects)}Ja(E,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(re,j),ne=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ne&&ke.addToRenderList(m,E),this.info.render.frame++,ee===!0&&he.beginShadows();const W=g.state.shadowsArray;Ee.render(W,E,B),ee===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,k=m.transmissive;if(g.setupLights(),B.isArrayCamera){const ue=B.cameras;if(k.length>0)for(let xe=0,Pe=ue.length;xe<Pe;xe++){const Le=ue[xe];Xh(X,k,E,Le)}ne&&ke.render(E);for(let xe=0,Pe=ue.length;xe<Pe;xe++){const Le=ue[xe];Wh(m,E,Le,Le.viewport)}}else k.length>0&&Xh(X,k,E,B),ne&&ke.render(E),Wh(m,E,B);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,B),vt.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(g=x[x.length-1],ee===!0&&he.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ja(E,B,W,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){X&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(De);const xe=Z.update(E),Pe=E.material;Pe.visible&&m.push(E,xe,Pe,W,Te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const xe=Z.update(E),Pe=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Te.copy(xe.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(De)),Array.isArray(Pe)){const Le=xe.groups;for(let We=0,qe=Le.length;We<qe;We++){const Ie=Le[We],it=Pe[Ie.materialIndex];it&&it.visible&&m.push(E,xe,it,W,Te.z,Ie)}}else Pe.visible&&m.push(E,xe,Pe,W,Te.z,null)}}const ue=E.children;for(let xe=0,Pe=ue.length;xe<Pe;xe++)Ja(ue[xe],B,W,X)}function Wh(E,B,W,X){const k=E.opaque,ue=E.transmissive,xe=E.transparent;g.setupLightsView(W),ee===!0&&he.setGlobalState(_.clippingPlanes,W),X&&de.viewport(D.copy(X)),k.length>0&&So(k,B,W),ue.length>0&&So(ue,B,W),xe.length>0&&So(xe,B,W),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Xh(E,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new os(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?go:yi,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const ue=g.state.transmissionRenderTarget[X.id],xe=X.viewport||D;ue.setSize(xe.z,xe.w);const Pe=_.getRenderTarget();_.setRenderTarget(ue),_.getClearColor(z),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),ne&&ke.render(W);const Le=_.toneMapping;_.toneMapping=ki;const We=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),ee===!0&&he.setGlobalState(_.clippingPlanes,X),So(E,W,X),C.updateMultisampleRenderTarget(ue),C.updateRenderTargetMipmap(ue),ae.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ie=0,it=B.length;Ie<it;Ie++){const _t=B[Ie],xt=_t.object,ln=_t.geometry,at=_t.material,Ue=_t.group;if(at.side===dn&&xt.layers.test(X.layers)){const ri=at.side;at.side=Jt,at.needsUpdate=!0,qh(xt,W,X,ln,at,Ue),at.side=ri,at.needsUpdate=!0,qe=!0}}qe===!0&&(C.updateMultisampleRenderTarget(ue),C.updateRenderTargetMipmap(ue))}_.setRenderTarget(Pe),_.setClearColor(z,K),We!==void 0&&(X.viewport=We),_.toneMapping=Le}function So(E,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ue=E.length;k<ue;k++){const xe=E[k],Pe=xe.object,Le=xe.geometry,We=X===null?xe.material:X,qe=xe.group;Pe.layers.test(W.layers)&&qh(Pe,B,W,Le,We,qe)}}function qh(E,B,W,X,k,ue){E.onBeforeRender(_,B,W,X,k,ue),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(_,B,W,X,E,ue),k.transparent===!0&&k.side===dn&&k.forceSinglePass===!1?(k.side=Jt,k.needsUpdate=!0,_.renderBufferDirect(W,B,X,k,E,ue),k.side=xi,k.needsUpdate=!0,_.renderBufferDirect(W,B,X,k,E,ue),k.side=dn):_.renderBufferDirect(W,B,X,k,E,ue),E.onAfterRender(_,B,W,X,k,ue)}function wo(E,B,W){B.isScene!==!0&&(B=He);const X=ye.get(E),k=g.state.lights,ue=g.state.shadowsArray,xe=k.state.version,Pe=Ce.getParameters(E,k.state,ue,B,W),Le=Ce.getProgramCacheKey(Pe);let We=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?H:b).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",Xe),We=new Map,X.programs=We);let qe=We.get(Le);if(qe!==void 0){if(X.currentProgram===qe&&X.lightsStateVersion===xe)return Kh(E,Pe),qe}else Pe.uniforms=Ce.getUniforms(E),E.onBeforeCompile(Pe,_),qe=Ce.acquireProgram(Pe,Le),We.set(Le,qe),X.uniforms=Pe.uniforms;const Ie=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=he.uniform),Kh(E,Pe),X.needsLights=Ip(E),X.lightsStateVersion=xe,X.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.lightProbe.value=k.state.probe,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.directionalShadowMap.value=k.state.directionalShadowMap,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotShadowMap.value=k.state.spotShadowMap,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMap.value=k.state.pointShadowMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=qe,X.uniformsList=null,qe}function $h(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ya.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Kh(E,B){const W=ye.get(E);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Pp(E,B,W,X,k){B.isScene!==!0&&(B=He),C.resetTextureUnits();const ue=B.fog,xe=X.isMeshStandardMaterial?B.environment:null,Pe=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:an,Le=(X.isMeshStandardMaterial?H:b).get(X.envMap||xe),We=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!W.morphAttributes.position,it=!!W.morphAttributes.normal,_t=!!W.morphAttributes.color;let xt=ki;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xt=_.toneMapping);const ln=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,at=ln!==void 0?ln.length:0,Ue=ye.get(X),ri=g.state.lights;if(ee===!0&&(ve===!0||E!==M)){const yn=E===M&&X.id===S;he.setState(X,E,yn)}let lt=!1;X.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==ri.state.version||Ue.outputColorSpace!==Pe||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==Le||X.fog===!0&&Ue.fog!==ue||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==he.numPlanes||Ue.numIntersection!==he.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==qe||Ue.morphTargets!==Ie||Ue.morphNormals!==it||Ue.morphColors!==_t||Ue.toneMapping!==xt||Ue.morphTargetsCount!==at)&&(lt=!0):(lt=!0,Ue.__version=X.version);let In=Ue.currentProgram;lt===!0&&(In=wo(X,B,k));let us=!1,fn=!1,ur=!1;const yt=In.getUniforms(),$n=Ue.uniforms;if(de.useProgram(In.program)&&(us=!0,fn=!0,ur=!0),X.id!==S&&(S=X.id,fn=!0),us||M!==E){de.buffers.depth.getReversed()?(ce.copy(E.projectionMatrix),m0(ce),g0(ce),yt.setValue(L,"projectionMatrix",ce)):yt.setValue(L,"projectionMatrix",E.projectionMatrix),yt.setValue(L,"viewMatrix",E.matrixWorldInverse);const bi=yt.map.cameraPosition;bi!==void 0&&bi.setValue(L,Ne.setFromMatrixPosition(E.matrixWorld)),be.logarithmicDepthBuffer&&yt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&yt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,fn=!0,ur=!0)}if(k.isSkinnedMesh){yt.setOptional(L,k,"bindMatrix"),yt.setOptional(L,k,"bindMatrixInverse");const yn=k.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),yt.setValue(L,"boneTexture",yn.boneTexture,C))}k.isBatchedMesh&&(yt.setOptional(L,k,"batchingTexture"),yt.setValue(L,"batchingTexture",k._matricesTexture,C),yt.setOptional(L,k,"batchingIdTexture"),yt.setValue(L,"batchingIdTexture",k._indirectTexture,C),yt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&yt.setValue(L,"batchingColorTexture",k._colorsTexture,C));const dr=W.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0)&&Ve.update(k,W,In),(fn||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,yt.setValue(L,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&($n.envMap.value=Le,$n.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&($n.envMapIntensity.value=B.environmentIntensity),fn&&(yt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ue.needsLights&&Lp($n,ur),ue&&X.fog===!0&&me.refreshFogUniforms($n,ue),me.refreshMaterialUniforms($n,X,G,J,g.state.transmissionRenderTarget[E.id]),ya.upload(L,$h(Ue),$n,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ya.upload(L,$h(Ue),$n,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&yt.setValue(L,"center",k.center),yt.setValue(L,"modelViewMatrix",k.modelViewMatrix),yt.setValue(L,"normalMatrix",k.normalMatrix),yt.setValue(L,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const yn=X.uniformsGroups;for(let bi=0,Si=yn.length;bi<Si;bi++){const Yh=yn[bi];O.update(Yh,In),O.bind(Yh,In)}}return In}function Lp(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Ip(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,B,W){ye.get(E.texture).__webglTexture=B,ye.get(E.depthTexture).__webglTexture=W;const X=ye.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const W=ye.get(E);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,W=0){P=E,w=B,T=W;let X=!0,k=null,ue=!1,xe=!1;if(E){const Le=ye.get(E);if(Le.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Le.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Le.__hasExternalTextures)C.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ie=E.depthTexture;if(Le.__boundDepthTexture!==Ie){if(Ie!==null&&ye.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const We=E.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(xe=!0);const qe=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?k=qe[B][W]:k=qe[B],ue=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?k=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(qe)?k=qe[W]:k=qe,D.copy(E.viewport),F.copy(E.scissor),N=E.scissorTest}else D.copy(ie).multiplyScalar(G).floor(),F.copy(Se).multiplyScalar(G).floor(),N=Ge;if(de.bindFramebuffer(L.FRAMEBUFFER,k)&&X&&de.drawBuffers(E,k),de.viewport(D),de.scissor(F),de.setScissorTest(N),ue){const Le=ye.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Le.__webglTexture,W)}else if(xe){const Le=ye.get(E.texture),We=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.__webglTexture,W||0,We)}S=-1},this.readRenderTargetPixels=function(E,B,W,X,k,ue,xe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){de.bindFramebuffer(L.FRAMEBUFFER,Pe);try{const Le=E.texture,We=Le.format,qe=Le.type;if(!be.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&W>=0&&W<=E.height-k&&L.readPixels(B,W,X,k,Ye.convert(We),Ye.convert(qe),ue)}finally{const Le=P!==null?ye.get(P).__webglFramebuffer:null;de.bindFramebuffer(L.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(E,B,W,X,k,ue,xe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){const Le=E.texture,We=Le.format,qe=Le.type;if(!be.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-X&&W>=0&&W<=E.height-k){de.bindFramebuffer(L.FRAMEBUFFER,Pe);const Ie=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ie),L.bufferData(L.PIXEL_PACK_BUFFER,ue.byteLength,L.STREAM_READ),L.readPixels(B,W,X,k,Ye.convert(We),Ye.convert(qe),0);const it=P!==null?ye.get(P).__webglFramebuffer:null;de.bindFramebuffer(L.FRAMEBUFFER,it);const _t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await p0(L,_t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ie),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ue),L.deleteBuffer(Ie),L.deleteSync(_t),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,W=0){E.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),k=Math.floor(E.image.width*X),ue=Math.floor(E.image.height*X),xe=B!==null?B.x:0,Pe=B!==null?B.y:0;C.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,xe,Pe,k,ue),de.unbindTexture()},this.copyTextureToTexture=function(E,B,W=null,X=null,k=0){E.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],B=arguments[2],k=arguments[3]||0,W=null);let ue,xe,Pe,Le,We,qe,Ie,it,_t;const xt=E.isCompressedTexture?E.mipmaps[k]:E.image;W!==null?(ue=W.max.x-W.min.x,xe=W.max.y-W.min.y,Pe=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,We=W.min.y,qe=W.isBox3?W.min.z:0):(ue=xt.width,xe=xt.height,Pe=xt.depth||1,Le=0,We=0,qe=0),X!==null?(Ie=X.x,it=X.y,_t=X.z):(Ie=0,it=0,_t=0);const ln=Ye.convert(B.format),at=Ye.convert(B.type);let Ue;B.isData3DTexture?(C.setTexture3D(B,0),Ue=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Ue=L.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Ue=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const ri=L.getParameter(L.UNPACK_ROW_LENGTH),lt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),In=L.getParameter(L.UNPACK_SKIP_PIXELS),us=L.getParameter(L.UNPACK_SKIP_ROWS),fn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,We),L.pixelStorei(L.UNPACK_SKIP_IMAGES,qe);const ur=E.isDataArrayTexture||E.isData3DTexture,yt=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const $n=ye.get(E),dr=ye.get(B),yn=ye.get($n.__renderTarget),bi=ye.get(dr.__renderTarget);de.bindFramebuffer(L.READ_FRAMEBUFFER,yn.__webglFramebuffer),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let Si=0;Si<Pe;Si++)ur&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,k,qe+Si),E.isDepthTexture?(yt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.get(B).__webglTexture,k,_t+Si),L.blitFramebuffer(Le,We,ue,xe,Ie,it,ue,xe,L.DEPTH_BUFFER_BIT,L.NEAREST)):yt?L.copyTexSubImage3D(Ue,k,Ie,it,_t+Si,Le,We,ue,xe):L.copyTexSubImage2D(Ue,k,Ie,it,_t+Si,Le,We,ue,xe);de.bindFramebuffer(L.READ_FRAMEBUFFER,null),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else yt?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ue,k,Ie,it,_t,ue,xe,Pe,ln,at,xt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Ue,k,Ie,it,_t,ue,xe,Pe,ln,xt.data):L.texSubImage3D(Ue,k,Ie,it,_t,ue,xe,Pe,ln,at,xt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,k,Ie,it,ue,xe,ln,at,xt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,k,Ie,it,xt.width,xt.height,ln,xt.data):L.texSubImage2D(L.TEXTURE_2D,k,Ie,it,ue,xe,ln,at,xt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ri),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,lt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,In),L.pixelStorei(L.UNPACK_SKIP_ROWS,us),L.pixelStorei(L.UNPACK_SKIP_IMAGES,fn),k===0&&B.generateMipmaps&&L.generateMipmap(Ue),de.unbindTexture()},this.copyTextureToTexture3D=function(E,B,W=null,X=null,k=0){return E.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],B=arguments[3],k=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,W,X,k)},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){w=0,T=0,P=null,de.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class Hr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new Hr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wy extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Gf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qt=new R;class io{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new io(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ea extends Pn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let As;const _r=new R,Rs=new R,Cs=new R,Ps=new le,xr=new le,Wf=new ze,Ko=new R,yr=new R,Yo=new R,td=new le,Il=new le,nd=new le;class Aa extends gt{constructor(e=new Ea){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new mt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gf(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new io(n,3,0,!1)),As.setAttribute("uv",new io(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Wf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;jo(Ko.set(-.5,-.5,0),Cs,o,Rs,i,r),jo(yr.set(.5,-.5,0),Cs,o,Rs,i,r),jo(Yo.set(.5,.5,0),Cs,o,Rs,i,r),td.set(0,0),Il.set(1,0),nd.set(1,1);let a=e.ray.intersectTriangle(Ko,yr,Yo,!1,_r);if(a===null&&(jo(yr.set(-.5,.5,0),Cs,o,Rs,i,r),Il.set(0,1),a=e.ray.intersectTriangle(Ko,Yo,yr,!1,_r),a===null))return;const l=e.ray.origin.distanceTo(_r);l<e.near||l>e.far||t.push({distance:l,point:_r.clone(),uv:Tn.getInterpolation(_r,Ko,yr,Yo,td,Il,nd,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function jo(s,e,t,n,i,r){Ps.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(xr.x=r*Ps.x-i*Ps.y,xr.y=i*Ps.x+r*Ps.y):xr.copy(Ps),s.copy(e),s.x+=xr.x,s.y+=xr.y,s.applyMatrix4(Wf)}const id=new R,sd=new ot,rd=new ot,Ty=new R,od=new ze,Zo=new R,Dl=new ei,ad=new ze,Ul=new Xa;class Xf extends Be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(i),e.ray.intersectsSphere(Dl)!==!1&&(ad.copy(i).invert(),Ul.copy(e.ray).applyMatrix4(ad),!(this.boundingBox!==null&&Ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ul)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;sd.fromBufferAttribute(i.attributes.skinIndex,e),rd.fromBufferAttribute(i.attributes.skinWeight,e),id.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=rd.getComponent(r);if(o!==0){const a=sd.getComponent(r);od.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ty.copy(id).applyMatrix4(od),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ph extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class qf extends Ft{constructor(e=null,t=1,n=1,i,r,o,a,l,c=on,h=on,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ld=new ze,Ey=new ze;class $a{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Ey;ld.multiplyMatrices(a,t[r]),ld.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new $a(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new qf(t,e,e,En,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ph),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Hs extends Pt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ls=new ze,cd=new ze,Jo=[],hd=new Wn,Ay=new ze,Mr=new Be,br=new ei;class eh extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ay)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),hd.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(hd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),br.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),e.ray.intersectsSphere(br)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),cd.multiplyMatrices(n,Ls),Mr.matrixWorld=cd,Mr.raycast(e,Jo);for(let o=0,a=Jo.length;o<a;o++){const l=Jo[o];l.instanceId=r,l.object=this,t.push(l)}Jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qf(new Float32Array(i*this.count),i,this.count,Mh,Hn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Lh extends Pn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ra=new R,Ca=new R,ud=new ze,Sr=new Xa,Qo=new ei,Nl=new R,dd=new R;class so extends gt{constructor(e=new mt,t=new Lh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ra.fromBufferAttribute(t,i-1),Ca.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ra.distanceTo(Ca);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(i),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;ud.copy(i).invert(),Sr.copy(e.ray).applyMatrix4(ud);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){const g=h.getX(v),y=h.getX(v+1),x=ea(this,e,Sr,l,g,y);x&&t.push(x)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=ea(this,e,Sr,l,v,m);g&&t.push(g)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){const g=ea(this,e,Sr,l,v,v+1);g&&t.push(g)}if(this.isLineLoop){const v=ea(this,e,Sr,l,p-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ea(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Ra.fromBufferAttribute(o,i),Ca.fromBufferAttribute(o,r),t.distanceSqToSegment(Ra,Ca,Nl,dd)>n)return;Nl.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Nl);if(!(l<e.near||l>e.far))return{distance:l,point:dd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const fd=new R,pd=new R;class Ry extends so{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)fd.fromBufferAttribute(t,i),pd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+fd.distanceTo(pd);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cy extends so{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class $f extends Pn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const md=new ze,th=new Xa,ta=new ei,na=new R;class Py extends gt{constructor(e=new mt,t=new $f){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(i),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;md.copy(i).invert(),th.copy(e.ray).applyMatrix4(md);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const m=c.getX(p);na.fromBufferAttribute(u,m),gd(na,m,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)na.fromBufferAttribute(u,p),gd(na,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function gd(s,e,t,n,i,r,o){const a=th.distanceSqToPoint(s);if(a<t){const l=new R;th.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class vo extends Ft{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new le:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,i=[],r=[],o=[],a=new R,l=new ze;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ot(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ot(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ih extends ti{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ly extends Ih{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Dh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const ia=new R,Ol=new Dh,Fl=new Dh,Bl=new Dh;class _o extends ti{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ia.subVectors(i[0],i[1]).add(i[0]),c=ia);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ia.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Ol.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),Fl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),Bl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Bl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ol.calc(l),Fl.calc(l),Bl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function vd(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Iy(s,e){const t=1-s;return t*t*e}function Dy(s,e){return 2*(1-s)*s*e}function Uy(s,e){return s*s*e}function Vr(s,e,t,n){return Iy(s,e)+Dy(s,t)+Uy(s,n)}function Ny(s,e){const t=1-s;return t*t*t*e}function Oy(s,e){const t=1-s;return 3*t*t*s*e}function Fy(s,e){return 3*(1-s)*s*s*e}function By(s,e){return s*s*s*e}function Gr(s,e,t,n,i){return Ny(s,e)+Oy(s,t)+Fy(s,n)+By(s,i)}class Kf extends ti{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(e,i.x,r.x,o.x,a.x),Gr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ky extends ti{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(e,i.x,r.x,o.x,a.x),Gr(e,i.y,r.y,o.y,a.y),Gr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yf extends ti{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zy extends ti{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jf extends ti{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Vr(e,i.x,r.x,o.x),Vr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zf extends ti{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Vr(e,i.x,r.x,o.x),Vr(e,i.y,r.y,o.y),Vr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jf extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(vd(a,l.x,c.x,h.x,u.x),vd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new le().fromArray(i))}return this}}var Pa=Object.freeze({__proto__:null,ArcCurve:Ly,CatmullRomCurve3:_o,CubicBezierCurve:Kf,CubicBezierCurve3:ky,EllipseCurve:Ih,LineCurve:Yf,LineCurve3:zy,QuadraticBezierCurve:jf,QuadraticBezierCurve3:Zf,SplineCurve:Jf});class Hy extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Pa[i.type]().fromJSON(i))}return this}}class nh extends Hy{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yf(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new jf(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Kf(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Jf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Ih(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xo extends mt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ot(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,d=new le,f=new R,p=new R,v=new R;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=t;y++){const x=n+y*h*i,_=Math.sin(x),A=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*A,o.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);const T=l[3*w+0]*_,P=l[3*w+1],S=l[3*w+0]*A;c.push(T,P,S)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const _=x+y*e.length,A=_,w=_+e.length,T=_+e.length+1,P=_+1;r.push(A,w,P),r.push(T,P,w)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.points,e.segments,e.phiStart,e.phiLength)}}class Wt extends xo{constructor(e=1,t=1,n=4,i=8){const r=new nh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Wt(e.radius,e.length,e.capSegments,e.radialSegments)}}class Wr extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new R,h=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xt extends mt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const v=[],m=n/2;let g=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function y(){const _=new R,A=new R;let w=0;const T=(t-e)/n;for(let P=0;P<=r;P++){const S=[],M=P/r,D=M*(t-e)+e;for(let F=0;F<=i;F++){const N=F/i,z=N*l+a,K=Math.sin(z),V=Math.cos(z);A.x=D*K,A.y=-M*n+m,A.z=D*V,u.push(A.x,A.y,A.z),_.set(K,T,V).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-M),S.push(p++)}v.push(S)}for(let P=0;P<i;P++)for(let S=0;S<r;S++){const M=v[S][P],D=v[S+1][P],F=v[S+1][P+1],N=v[S][P+1];(e>0||S!==0)&&(h.push(M,D,N),w+=3),(t>0||S!==r-1)&&(h.push(D,F,N),w+=3)}c.addGroup(g,w,0),g+=w}function x(_){const A=p,w=new le,T=new R;let P=0;const S=_===!0?e:t,M=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),p++;const D=p;for(let F=0;F<=i;F++){const z=F/i*l+a,K=Math.cos(z),V=Math.sin(z);T.x=S*V,T.y=m*M,T.z=S*K,u.push(T.x,T.y,T.z),d.push(0,M,0),w.x=K*.5+.5,w.y=V*.5*M+.5,f.push(w.x,w.y),p++}for(let F=0;F<i;F++){const N=A+F,z=D+F;_===!0?h.push(z,z+1,N):h.push(z+1,z,N),P+=3}c.addGroup(g,P,_===!0?1:2),g+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qf extends nh{constructor(e){super(e),this.uuid=Cn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new nh().fromJSON(i))}return this}}const Vy={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=ep(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=$y(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let p=t;p<i;p+=t)u=s[p],d=s[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return ro(r,o,t,a,l,f,0),o}};function ep(s,e,t,n,i){let r,o;if(i===sM(s,e,t,n)>0)for(r=e;r<t;r+=n)o=_d(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=_d(r,s[r],s[r+1],o);return o&&Ka(o,o.next)&&(ao(o),o=o.next),o}function as(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ka(t,t.next)||wt(t.prev,t,t.next)===0)){if(ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ro(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Jy(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Wy(s,n,i,r):Gy(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),ao(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Xy(as(s),e,t),ro(s,e,t,n,i,r,2)):o===2&&qy(s,e,t,n,i,r):ro(as(s),e,t,n,i,r,1);break}}}function Gy(s){const e=s.prev,t=s,n=s.next;if(wt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Os(i,a,r,l,o,c,p.x,p.y)&&wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wy(s,e,t,n){const i=s.prev,r=s,o=s.next;if(wt(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=ih(f,p,e,t,n),y=ih(v,m,e,t,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=g&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&Os(a,h,l,u,c,d,x.x,x.y)&&wt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Os(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&Os(a,h,l,u,c,d,x.x,x.y)&&wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&Os(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xy(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Ka(i,r)&&tp(i,n,n.next,r)&&oo(i,r)&&oo(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ao(n),ao(n.next),n=s=r),n=n.next}while(n!==s);return as(n)}function qy(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tM(o,a)){let l=np(o,a);o=as(o,o.next),l=as(l,l.next),ro(o,e,t,n,i,r,0),ro(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function $y(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=ep(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(eM(c));for(i.sort(Ky),r=0;r<i.length;r++)t=Yy(i[r],t);return t}function Ky(s,e){return s.x-e.x}function Yy(s,e){const t=jy(s,e);if(!t)return e;const n=np(t,s);return as(n,n.next),as(t,t.next)}function jy(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Os(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),oo(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Zy(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function Zy(s,e){return wt(s.prev,s,e.prev)<0&&wt(e.next,s,s.next)<0}function Jy(s,e,t,n){let i=s;do i.z===0&&(i.z=ih(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Qy(i)}function Qy(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function ih(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function eM(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Os(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function tM(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!nM(s,e)&&(oo(s,e)&&oo(e,s)&&iM(s,e)&&(wt(s.prev,s,e.prev)||wt(s,e.prev,e))||Ka(s,e)&&wt(s.prev,s,s.next)>0&&wt(e.prev,e,e.next)>0)}function wt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ka(s,e){return s.x===e.x&&s.y===e.y}function tp(s,e,t,n){const i=ra(wt(s,e,t)),r=ra(wt(s,e,n)),o=ra(wt(t,n,s)),a=ra(wt(t,n,e));return!!(i!==r&&o!==a||i===0&&sa(s,t,e)||r===0&&sa(s,n,e)||o===0&&sa(t,s,n)||a===0&&sa(t,e,n))}function sa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ra(s){return s>0?1:s<0?-1:0}function nM(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&tp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function oo(s,e){return wt(s.prev,s,s.next)<0?wt(s,e,s.next)>=0&&wt(s,s.prev,e)>=0:wt(s,e,s.prev)<0||wt(s,s.next,e)<0}function iM(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function np(s,e){const t=new sh(s.i,s.x,s.y),n=new sh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _d(s,e,t,n){const i=new sh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ao(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sM(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Xr{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Xr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];xd(e),yd(n,e);let o=e.length;t.forEach(xd);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,yd(n,t[l]);const a=Vy.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function xd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function yd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Uh extends mt{constructor(e=new Qf([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Ke(i,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:rM;let x,_=!1,A,w,T,P;g&&(x=g.getSpacedPoints(h),_=!0,d=!1,A=g.computeFrenetFrames(h,!1),w=new R,T=new R,P=new R),d||(m=0,f=0,p=0,v=0);const S=a.extractPoints(c);let M=S.shape;const D=S.holes;if(!Xr.isClockWise(M)){M=M.reverse();for(let ne=0,oe=D.length;ne<oe;ne++){const L=D[ne];Xr.isClockWise(L)&&(D[ne]=L.reverse())}}const N=Xr.triangulateShape(M,D),z=M;for(let ne=0,oe=D.length;ne<oe;ne++){const L=D[ne];M=M.concat(L)}function K(ne,oe,L){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(oe,L)}const V=M.length,J=N.length;function G(ne,oe,L){let fe,ae,be;const de=ne.x-oe.x,Oe=ne.y-oe.y,ye=L.x-ne.x,C=L.y-ne.y,b=de*de+Oe*Oe,H=de*C-Oe*ye;if(Math.abs(H)>Number.EPSILON){const Y=Math.sqrt(b),se=Math.sqrt(ye*ye+C*C),Z=oe.x-Oe/Y,Ce=oe.y+de/Y,me=L.x-C/se,we=L.y+ye/se,Qe=((me-Z)*C-(we-Ce)*ye)/(de*C-Oe*ye);fe=Z+de*Qe-ne.x,ae=Ce+Oe*Qe-ne.y;const he=fe*fe+ae*ae;if(he<=2)return new le(fe,ae);be=Math.sqrt(he/2)}else{let Y=!1;de>Number.EPSILON?ye>Number.EPSILON&&(Y=!0):de<-Number.EPSILON?ye<-Number.EPSILON&&(Y=!0):Math.sign(Oe)===Math.sign(C)&&(Y=!0),Y?(fe=-Oe,ae=de,be=Math.sqrt(b)):(fe=de,ae=Oe,be=Math.sqrt(b/2))}return new le(fe/be,ae/be)}const re=[];for(let ne=0,oe=z.length,L=oe-1,fe=ne+1;ne<oe;ne++,L++,fe++)L===oe&&(L=0),fe===oe&&(fe=0),re[ne]=G(z[ne],z[L],z[fe]);const j=[];let ie,Se=re.concat();for(let ne=0,oe=D.length;ne<oe;ne++){const L=D[ne];ie=[];for(let fe=0,ae=L.length,be=ae-1,de=fe+1;fe<ae;fe++,be++,de++)be===ae&&(be=0),de===ae&&(de=0),ie[fe]=G(L[fe],L[be],L[de]);j.push(ie),Se=Se.concat(ie)}for(let ne=0;ne<m;ne++){const oe=ne/m,L=f*Math.cos(oe*Math.PI/2),fe=p*Math.sin(oe*Math.PI/2)+v;for(let ae=0,be=z.length;ae<be;ae++){const de=K(z[ae],re[ae],fe);ce(de.x,de.y,-L)}for(let ae=0,be=D.length;ae<be;ae++){const de=D[ae];ie=j[ae];for(let Oe=0,ye=de.length;Oe<ye;Oe++){const C=K(de[Oe],ie[Oe],fe);ce(C.x,C.y,-L)}}}const Ge=p+v;for(let ne=0;ne<V;ne++){const oe=d?K(M[ne],Se[ne],Ge):M[ne];_?(T.copy(A.normals[0]).multiplyScalar(oe.x),w.copy(A.binormals[0]).multiplyScalar(oe.y),P.copy(x[0]).add(T).add(w),ce(P.x,P.y,P.z)):ce(oe.x,oe.y,0)}for(let ne=1;ne<=h;ne++)for(let oe=0;oe<V;oe++){const L=d?K(M[oe],Se[oe],Ge):M[oe];_?(T.copy(A.normals[ne]).multiplyScalar(L.x),w.copy(A.binormals[ne]).multiplyScalar(L.y),P.copy(x[ne]).add(T).add(w),ce(P.x,P.y,P.z)):ce(L.x,L.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){const oe=ne/m,L=f*Math.cos(oe*Math.PI/2),fe=p*Math.sin(oe*Math.PI/2)+v;for(let ae=0,be=z.length;ae<be;ae++){const de=K(z[ae],re[ae],fe);ce(de.x,de.y,u+L)}for(let ae=0,be=D.length;ae<be;ae++){const de=D[ae];ie=j[ae];for(let Oe=0,ye=de.length;Oe<ye;Oe++){const C=K(de[Oe],ie[Oe],fe);_?ce(C.x,C.y+x[h-1].y,x[h-1].x+L):ce(C.x,C.y,u+L)}}}q(),ee();function q(){const ne=i.length/3;if(d){let oe=0,L=V*oe;for(let fe=0;fe<J;fe++){const ae=N[fe];De(ae[2]+L,ae[1]+L,ae[0]+L)}oe=h+m*2,L=V*oe;for(let fe=0;fe<J;fe++){const ae=N[fe];De(ae[0]+L,ae[1]+L,ae[2]+L)}}else{for(let oe=0;oe<J;oe++){const L=N[oe];De(L[2],L[1],L[0])}for(let oe=0;oe<J;oe++){const L=N[oe];De(L[0]+V*h,L[1]+V*h,L[2]+V*h)}}n.addGroup(ne,i.length/3-ne,0)}function ee(){const ne=i.length/3;let oe=0;ve(z,oe),oe+=z.length;for(let L=0,fe=D.length;L<fe;L++){const ae=D[L];ve(ae,oe),oe+=ae.length}n.addGroup(ne,i.length/3-ne,1)}function ve(ne,oe){let L=ne.length;for(;--L>=0;){const fe=L;let ae=L-1;ae<0&&(ae=ne.length-1);for(let be=0,de=h+m*2;be<de;be++){const Oe=V*be,ye=V*(be+1),C=oe+fe+Oe,b=oe+ae+Oe,H=oe+ae+ye,Y=oe+fe+ye;Ne(C,b,H,Y)}}}function ce(ne,oe,L){l.push(ne),l.push(oe),l.push(L)}function De(ne,oe,L){Te(ne),Te(oe),Te(L);const fe=i.length/3,ae=y.generateTopUV(n,i,fe-3,fe-2,fe-1);He(ae[0]),He(ae[1]),He(ae[2])}function Ne(ne,oe,L,fe){Te(ne),Te(oe),Te(fe),Te(oe),Te(L),Te(fe);const ae=i.length/3,be=y.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);He(be[0]),He(be[1]),He(be[3]),He(be[1]),He(be[2]),He(be[3])}function Te(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function He(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return oM(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Pa[i.type]().fromJSON(i)),new Uh(n,e.options)}}const rM={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new le(r,o),new le(a,l),new le(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-u),new le(d,1-p),new le(v,1-g)]:[new le(a,1-l),new le(h,1-u),new le(f,1-p),new le(m,1-g)]}};function oM(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Nt extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const y=[],x=g/n;let _=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const w=A/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+_,1-x),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const x=h[g][y+1],_=h[g][y],A=h[g+1][y],w=h[g+1][y+1];(g!==0||o>0)&&f.push(x,_,w),(g!==n-1||l<Math.PI)&&f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yo extends mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,y=(i+1)*f+p;o.push(v,m,y),o.push(m,g,y)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class or extends mt{constructor(e=new Zf(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new le;let h=new R;const u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function v(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),y(),g()}function m(x){h=e.getPointAt(x/t,h);const _=o.normals[x],A=o.binormals[x];for(let w=0;w<=i;w++){const T=w/i*Math.PI*2,P=Math.sin(T),S=-Math.cos(T);l.x=S*_.x+P*A.x,l.y=S*_.y+P*A.y,l.z=S*_.z+P*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=t;x++)for(let _=1;_<=i;_++){const A=(i+1)*(x-1)+(_-1),w=(i+1)*x+(_-1),T=(i+1)*x+_,P=(i+1)*(x-1)+_;p.push(A,w,P),p.push(w,T,P)}}function y(){for(let x=0;x<=t;x++)for(let _=0;_<=i;_++)c.x=x/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new or(new Pa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class st extends Pn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ni extends st{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Yi extends Pn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class aM extends Lh{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function oa(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function lM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function cM(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Md(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function ip(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Mo{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class hM extends Mo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case su:r=e,a=2*t-n;break;case ru:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case su:o=e,l=2*n-t;break;case ru:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,x=(-1-f)*m+(1.5+f)*v+.5*p,_=f*m-f*v;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+y*o[c+A]+x*o[l+A]+_*o[u+A];return r}}class uM extends Mo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class dM extends Mo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ii{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hM(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&lM(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=to;class ar extends ii{constructor(e,t,n){super(e,t,n)}}ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=eo;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;class sp extends ii{}sp.prototype.ValueTypeName="color";class Qs extends ii{}Qs.prototype.ValueTypeName="number";class fM extends Mo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)$t.slerpFlat(r,0,o,c-a,o,c,l);return r}}class er extends ii{InterpolantFactoryMethodLinear(e){return new fM(this.times,this.values,this.getValueSize(),e)}}er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;class lr extends ii{constructor(e,t,n){super(e,t,n)}}lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=eo;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;class tr extends ii{}tr.prototype.ValueTypeName="vector";class pM{constructor(e="",t=-1,n=[],i=km){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Cn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(gM(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ii.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=cM(l);l=Md(l,1,h),c=Md(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Qs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,v){if(f.length!==0){const m=[],g=[];ip(f,m,g,p),m.length!==0&&v.push(new u(d,m,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const m=[],g=[];for(let y=0;y!==d[p].morphTargets.length;++y){const x=d[p];m.push(x.time),g.push(x.morphTarget===v?1:0)}i.push(new Qs(".morphTargetInfluence["+v+"]",m,g))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(tr,f+".position",d,"pos",i),n(er,f+".quaternion",d,"rot",i),n(tr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function mM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qs;case"vector":case"vector2":case"vector3":case"vector4":return tr;case"color":return sp;case"quaternion":return er;case"bool":case"boolean":return ar;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function gM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=mM(s.type);if(s.times===void 0){const t=[],n=[];ip(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class vM{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const _M=new vM;class cr{constructor(e){this.manager=e!==void 0?e:_M,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}cr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ui={};class xM extends Error{constructor(e,t){super(e),this.response=t}}class rp extends cr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Fi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ui[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){u.read().then(({done:x,value:_})=>{if(x)g.close();else{v+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let w=0,T=h.length;w<T;w++){const P=h[w];P.onProgress&&P.onProgress(A)}g.enqueue(_),y()}},x=>{g.error(x)})}}});return new Response(m)}else throw new xM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Fi.add(e,c);const h=ui[e];delete ui[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ui[e];if(h===void 0)throw this.manager.itemError(e),c;delete ui[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class yM extends cr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Fi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=no("img");function l(){h(),Fi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class MM extends cr{constructor(e){super(e)}load(e,t,n,i){const r=new Ft,o=new yM(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Ya extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class bM extends Ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const kl=new ze,bd=new R,Sd=new R;class Nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ah,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(bd),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class SM extends Nh{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class wM extends Ya{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new SM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const wd=new ze,wr=new R,zl=new R;class TM extends Nh{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(wr),zl.copy(n.position),zl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zl),n.updateMatrixWorld(),i.makeTranslation(-wr.x,-wr.y,-wr.z),wd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wd)}}class EM extends Ya{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new TM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class AM extends Nh{constructor(){super(new Rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rh extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new AM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class qr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class RM extends cr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Fi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Fi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(e,l),r.manager.itemStart(e)}}const Oh="\\[\\]\\.:\\/",CM=new RegExp("["+Oh+"]","g"),Fh="[^"+Oh+"]",PM="[^"+Oh.replace("\\.","")+"]",LM=/((?:WC+[\/:])*)/.source.replace("WC",Fh),IM=/(WCOD+)?/.source.replace("WCOD",PM),DM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),UM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),NM=new RegExp("^"+LM+IM+DM+UM+"$"),OM=["material","materials","bones","map"];class FM{constructor(e,t,n){const i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ft{constructor(e,t,n){this.path=t,this.parsedPath=n||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,n):new ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(CM,"")}static parseTrackName(e){const t=NM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);OM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=FM;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mh);class BM{constructor(e,t){U(this,"camera");U(this,"view","fpv");U(this,"src");U(this,"eye",new R);U(this,"target",new R);U(this,"smoothEye",new R);U(this,"smoothTarget",new R);U(this,"hasSmooth",!1);U(this,"portrait",!1);this.camera=e,this.src=t}setView(e){this.view=e,this.hasSmooth=!1}getView(){return this.view}setPortrait(e){this.portrait=e}setFov(e){const t=this.portrait?Math.min(80,e*1.42):e;Math.abs(this.camera.fov-t)>.01&&(this.camera.fov=t,this.camera.updateProjectionMatrix())}update(e,t,n,i){if(t){const r=n*n*(3-2*n);this.setFov(44-r*14),this.camera.position.set(0,uc+r*.75,ba-r*11.5),this.camera.lookAt(0,.55+r*.75,.3*r);return}switch(this.view){case"fpv":{const r=Math.sin(e*.0016)*.005,o=Math.cos(e*9e-4)*.004;this.setFov(46),this.camera.position.set(o,uc+r,ba),this.camera.lookAt(0,.8,0);break}case"broadcast":this.setFov(15),this.camera.position.set(.9,9.5,Ct+36),this.camera.lookAt(0,.9,3);break;case"keeper":{if(this.src.getKeeperEye(this.eye,this.target),!this.hasSmooth)this.smoothEye.copy(this.eye),this.smoothTarget.copy(this.target),this.hasSmooth=!0;else{const r=1-Math.exp(-i*12);this.smoothEye.lerp(this.eye,r),this.smoothTarget.lerp(this.target,r)}this.setFov(this.src.keeperUp?56:25),this.camera.position.copy(this.smoothEye),this.camera.lookAt(this.smoothTarget);break}case"square_leg":{const r=this.src.getLegSign();this.setFov(30),this.camera.position.set(r*17,1.65,1.4),this.camera.lookAt(0,.85,1.4);break}}}}const I={hips:0,spine:1,chest:2,neck:3,head:4,shoulderL:5,elbowL:6,wristL:7,shoulderR:8,elbowR:9,wristR:10,hipL:11,kneeL:12,ankleL:13,hipR:14,kneeR:15,ankleR:16},ls=17,Q={hipsPos:51,footL:54,footR:58,batGrip:62,batTip:65,batFace:68,legIK:71,armIK:72,poleL:73,poleR:76},Zn=79,kM=.96,zM={shoulderL:[0,0,.08],shoulderR:[0,0,-.08],elbowL:[-.12,0,0],elbowR:[-.12,0,0],hipsPos:[0,kM,0],footL:[.11,0,.03,.1],footR:[-.11,0,.03,-.1],batGrip:[0,.9,.3],batTip:[0,-1,0],batFace:[0,0,1],poleL:[.6,-.4,-1],poleR:[-.6,-.4,-1]};function hn(s,e){const t=e?new Float32Array(e):new Float32Array(Zn),n=e?s:{...zM,...s};for(const r of Object.keys(I)){const o=n[r];if(o){const a=I[r]*3;t[a]=o[0],t[a+1]=o[1],t[a+2]=o[2]}}const i=(r,o)=>{if(o)for(let a=0;a<o.length;a++)t[r+a]=o[a]};return i(Q.hipsPos,n.hipsPos),i(Q.footL,n.footL),i(Q.footR,n.footR),i(Q.batGrip,n.batGrip),i(Q.batTip,n.batTip),i(Q.batFace,n.batFace),i(Q.poleL,n.poleL),i(Q.poleR,n.poleR),n.legIK!==void 0&&(t[Q.legIK]=n.legIK),n.armIK!==void 0&&(t[Q.armIK]=n.armIK),t}function Ht(s,e){return hn(e,s)}const HM=[[I.shoulderL,I.shoulderR],[I.elbowL,I.elbowR],[I.wristL,I.wristR],[I.hipL,I.hipR],[I.kneeL,I.kneeR],[I.ankleL,I.ankleR]],La=new Int8Array(ls);for(let s=0;s<ls;s++)La[s]=s;for(const[s,e]of HM)La[s]=e,La[e]=s;function op(s,e){for(let n=0;n<ls;n++){const i=La[n]*3,r=n*3;e[r]=s[i],e[r+1]=-s[i+1],e[r+2]=-s[i+2]}const t=(n,i)=>{e[n]=-s[i],e[n+1]=s[i+1],e[n+2]=s[i+2]};return t(Q.hipsPos,Q.hipsPos),t(Q.footL,Q.footR),e[Q.footL+3]=-s[Q.footR+3],t(Q.footR,Q.footL),e[Q.footR+3]=-s[Q.footL+3],t(Q.batGrip,Q.batGrip),t(Q.batTip,Q.batTip),t(Q.batFace,Q.batFace),t(Q.poleL,Q.poleR),t(Q.poleR,Q.poleL),e[Q.legIK]=s[Q.legIK],e[Q.armIK]=s[Q.armIK],e}function fi(s,e,t,n){for(let i=0;i<Zn;i++)n[i]=s[i]+(e[i]-s[i])*t;return n}function Hl(s,e){return e.set(s),e}class ap{constructor(e,t=!1){U(this,"keys");U(this,"loop");U(this,"duration");this.keys=e,this.loop=t,this.duration=e[e.length-1].t}sample(e,t){const n=this.keys,i=n.length;if(i===1)return Hl(n[0].pose,t);let r=e;if(this.loop)r=(r%this.duration+this.duration)%this.duration;else{if(r<=n[0].t)return Hl(n[0].pose,t);if(r>=n[i-1].t)return Hl(n[i-1].pose,t)}let o=0;for(;o<i-2&&n[o+1].t<=r;)o++;const a=n[o],l=n[o+1],c=o>0?n[o-1]:this.loop?n[i-2]:a,h=o+2<i?n[o+2]:this.loop?n[1]:l,u=Math.max(1e-6,l.t-a.t),d=(r-a.t)/u,f=d*d,p=f*d,v=c.pose,m=a.pose,g=l.pose,y=h.pose;for(let x=0;x<Zn;x++){const _=v[x],A=m[x],w=g[x],T=y[x];t[x]=.5*(2*A+(-_+w)*d+(2*_-5*A+4*w-T)*f+(-_+3*A-3*w+T)*p)}return t}}function Gt(s){const e=s<0?0:s>1?1:s;return e*e*(3-2*e)}const un=hn({legIK:1,armIK:1,hipsPos:[-.01,.885,-.02],hips:[.14,.18,0],spine:[.16,.06,.02],chest:[.1,.06,0],neck:[.06,.55,0],head:[.14,.72,-.05],footL:[.24,0,.04,.35],footR:[-.23,0,0,.08],batGrip:[0,.84,.29],batTip:[-.1,-.95,-.04],batFace:[1,0,.15],poleL:[.9,-.5,-.1],poleR:[-.5,-.9,.3]}),Or=Ht(un,{hipsPos:[-.04,.875,0],hips:[.15,.22,0],spine:[.15,.06,.02],chest:[.08,.07,0],neck:[.04,.55,0],head:[.14,.68,-.05],footR:[-.3,0,.07,.05],footL:[.21,0,.07,.35],batGrip:[-.1,1.06,.25],batTip:[-.4,.86,.2],batFace:[.15,-.35,1],poleL:[.8,-.2,-.4],poleR:[-.6,-.8,.2]}),aa={footR:[-.3,0,.06,.05]},$r={forward_defence:Ht(un,{...aa,hipsPos:[.3,.8,.05],hips:[.15,.6,0],spine:[.32,.12,0],chest:[.16,.12,0],neck:[.15,.3,0],head:[.36,.33,-.04],footL:[.8,0,.14,.6],batGrip:[.84,.84,.3],batTip:[-.12,-1,-.02],batFace:[1,-.25,-.1],poleL:[.8,.5,-.4],poleR:[-.1,-1,.5]}),back_defence:Ht(un,{hipsPos:[-.14,.92,.13],hips:[.08,.38,0],spine:[.1,.1,0],chest:[.06,.08,0],neck:[.1,.45,0],head:[.34,.55,-.03],footR:[-.4,0,.2,.15],footL:[.16,0,.16,.45],batGrip:[.22,1.02,.36],batTip:[.06,-1,-.06],batFace:[1,-.1,-.15],poleL:[.6,.8,-.2],poleR:[-.3,-1,.5]}),flick_miss:Ht(un,{...aa,hipsPos:[.24,.83,.02],hips:[.12,.85,0],spine:[.25,.3,0],chest:[.12,.25,0],neck:[.1,0,0],head:[.34,.05,0],footL:[.68,0,.04,.5],batGrip:[.62,.98,.5],batTip:[.55,-.75,-.1],batFace:[.55,0,-.8],poleL:[.6,.4,-.6],poleR:[-.2,-1,.4]}),drive_miss:Ht(un,{...aa,hipsPos:[.36,.78,.07],hips:[.18,.55,0],spine:[.35,.1,0],chest:[.15,.1,0],neck:[.15,.35,0],head:[.38,.35,-.03],footL:[.9,0,.18,.65],batGrip:[.86,.86,.42],batTip:[.35,-.92,.15],batFace:[.9,0,.4],poleL:[.8,.5,-.3],poleR:[-.1,-1,.5]}),sweep_miss:Ht(un,{hipsPos:[.18,.58,.06],hips:[.35,.65,0],spine:[.4,.15,0],chest:[.15,.1,0],neck:[.1,.25,0],head:[.28,.35,0],footL:[.78,0,.14,.6],footR:[-.4,0,0,.1],batGrip:[.74,.56,.38],batTip:[.3,-.25,.92],batFace:[.5,-.85,0],poleL:[.8,.6,-.3],poleR:[0,-1,.4]}),no_shot:Ht(un,{...aa,hipsPos:[.28,.82,.04],hips:[.12,.55,0],spine:[.22,.12,0],chest:[.1,.1,0],neck:[.12,.35,0],head:[.3,.4,-.03],footL:[.78,0,.12,.55],batGrip:[.05,1.42,.24],batTip:[-.55,.75,.12],batFace:[0,.2,1],poleL:[.5,-.6,.5],poleR:[-.6,-.6,.4]})},VM={flick_miss:Ht($r.flick_miss,{hips:[.12,1.1,0],spine:[.22,.35,0],batGrip:[.55,1.18,-.12],batTip:[.7,-.25,-.65],batFace:[0,-.3,-1]}),drive_miss:Ht($r.drive_miss,{hips:[.12,.75,0],spine:[.2,.25,0],chest:[.05,.1,0],batGrip:[.6,1.5,.22],batTip:[-.3,.85,-.35],batFace:[-.5,0,1],poleL:[.3,1,0],poleR:[0,-.5,1]}),sweep_miss:Ht($r.sweep_miss,{hips:[.35,.9,0],batGrip:[.8,.62,-.12],batTip:[.35,-.1,-.93],batFace:[.4,-.9,0]})};function GM(s){return $r[s]}function Td(s){const e=$r[s],t=s==="back_defence",n=fi(Or,e,.45,new Float32Array(Zn));t?n[Q.footR+1]=.1:(n[Q.footL]=(Or[Q.footL]+e[Q.footL])*.5,n[Q.footL+1]=.14,n[Q.hipsPos+1]=Math.min(Or[Q.hipsPos+1],e[Q.hipsPos+1])+.04);const i=(h,u,d,f)=>{for(let p=0;p<3;p++)h[Q.batGrip+p]=u[p],h[Q.batTip+p]=d[p],h[Q.batFace+p]=f[p]},r=[e[Q.batGrip],e[Q.batGrip+1],e[Q.batGrip+2]];s!=="no_shot"&&i(n,[-.06+r[0]*.15,1.16,.27],[-.32,.9,.18],[.2,-.3,1]);const o=fi(n,e,.78,new Float32Array(Zn));s!=="no_shot"&&s!=="sweep_miss"&&i(o,[r[0]*.75,Math.max(r[1],.95)+.08,r[2]],[-.75,-.6,0],[.6,-.2,.6]);const a=t?Q.footR:Q.footL;for(let h=0;h<4;h++)o[a+h]=e[a+h];const l=VM[s]??Ht(e,{}),c=Ht(l,{});return c[Q.hipsPos+1]=Math.min(.9,l[Q.hipsPos+1]+.07),c[I.spine*3]*=.6,c[I.hips*3]*=.7,c[Q.batGrip+1]=.92,c[Q.batTip]=.05,c[Q.batTip+1]=-1,c[Q.batTip+2]=.08,c[Q.batFace]=1,c[Q.batFace+1]=0,c[Q.batFace+2]=.2,new ap([{t:-.42,pose:Or},{t:-.24,pose:n},{t:-.1,pose:o},{t:0,pose:e},{t:.3,pose:l},{t:1,pose:c},{t:1.8,pose:c}])}const WM={stepLen:1.45,stance:.36,lift:.22,width:.08,bob:.045,hipY:.93,armSwing:.75,elbow:-1.45,lean:.16},XM={stepLen:.95,stance:.42,lift:.13,width:.09,bob:.03,hipY:.94,armSwing:.45,elbow:-1.2,lean:.1},qM={stepLen:.55,stance:.6,lift:.07,width:.1,bob:.018,hipY:.95,armSwing:.3,elbow:-.3,lean:.04},$M=hn({legIK:1,armIK:0});function Vl(s,e,t,n,i){i.set(n);const r=e.stepLen,o=e.stance,a=s/(2*r);let l=0;for(let h=0;h<2;h++){const u=h===0?0:.5,d=a-u,f=Math.floor(d),p=d-f;h===0&&(l=p);const v=(f+o/2+u)*2*r;let m=v,g=0;if(p>=o){const _=(p-o)/(1-o);m=v+2*r*Gt(_),g=e.lift*t*Math.sin(Math.PI*_)}const y=s+(h===0?.04:-.04);m=y+(m-y)*t;const x=h===0?Q.footL:Q.footR;i[x]=h===0?e.width:-e.width,i[x+1]=g,i[x+2]=m,i[x+3]=h===0?.06:-.06}const c=2*Math.PI*l;return i[Q.hipsPos]=0,i[Q.hipsPos+1]=e.hipY-e.bob*t*Math.cos(2*c-2*Math.PI*o),i[Q.hipsPos+2]=s,i[I.hips*3]=e.lean*t,i[I.hips*3+1]=.12*t*Math.cos(c),i[I.chest*3+1]=-.14*t*Math.cos(c),i[I.spine*3]=.05*t,i[I.shoulderL*3]=e.armSwing*t*Math.cos(c),i[I.shoulderR*3]=-e.armSwing*t*Math.cos(c),i[I.elbowL*3]=e.elbow*(.4+.6*t),i[I.elbowR*3]=e.elbow*(.4+.6*t),i[Q.legIK]=1,i}const Ed=$M;function lp(s){const e=s?.6:1,t=s?1.25:1,n=s?.65:1,i=s?.45:1,r=hn({legIK:1,hipsPos:[.02,.96+.14*i,-2.2*e],hips:[.05,-.45*n,0],spine:[.05,-.15*n,0],chest:[0,-.2*n,0],neck:[0,.35*n,0],head:[.05,.35*n,0],footL:[.08,.3*i+.05,-1.95*e,-.3],footR:[-.05,.2*i+.05,-2.5*e,-.6],shoulderL:[-1.4,0,.3],elbowL:[-1,0,0],shoulderR:[-1.2,0,-.2],elbowR:[-1.4,0,0]}),o=hn({legIK:1,hipsPos:[0,.98,-1.05*e],hips:[.05,-1.25*n,.05],spine:[.05,-.2*n,0],chest:[-.05,-.15*n,0],neck:[0,.6*n,0],head:[0,.85*n,0],footR:[0,0,-.95*e,-1.35*n],footL:[.1,.32*(s?.6:1),-.45*e,-.4],shoulderL:[-.2,0,2.5],elbowL:[-.25,0,0],shoulderR:[.25,0,-.5],elbowR:[-.3,0,0]}),a=hn({legIK:1,hipsPos:[.04,.96,-.5*e],hips:[.1,-.9*n,0],spine:[.08,-.25*n,0],chest:[.05,-.2*n,0],neck:[0,.5*n,0],head:[.05,.7*n,0],footL:[.12,0,.02,-.35*n],footR:[0,0,-.95*e,-1.35*n],shoulderL:[.2,0,1.6],elbowL:[-.8,0,0],shoulderR:[0,0,-1.75],elbowR:[-.05,0,0]}),l=hn({legIK:1,hipsPos:[.06,.94,-.32*e],hips:[.18*(s?.6:1),-.35*n,0],spine:[.15*(s?.5:1),-.1*n,0],chest:[.1,0,-.05],neck:[0,.15*n,0],head:[.05,.25*n,0],footL:[.12,0,.02,-.35*n],footR:[0,.12,-.75*e,-1.1*n],shoulderL:[.7,0,.45],elbowL:[-1.6,0,0],shoulderR:[0,0,s?-3.05:-2.95],elbowR:[0,0,0],wristR:[s?-.7:-.3,0,0]}),c=hn({legIK:1,hipsPos:[.08,s?.9:.84,.25*e],hips:[.45*(s?.5:1),.2,0],spine:[.35*(s?.5:1),.15,0],chest:[.2*(s?.6:1),.1,0],neck:[-.25,0,0],head:[-.25,-.1,0],footL:[.12,.02,.02,-.35*n],footR:[.1,.28*(s?.6:1),.55*e,-.2],shoulderL:[1,0,.35],elbowL:[-1.2,0,0],shoulderR:[-.6,0,-4.9],elbowR:[-.3,0,0]}),h=hn({legIK:1,hipsPos:[.12,.9,1*e],hips:[.3*(s?.5:1),.25,0],spine:[.2,.05,0],chest:[.1,0,0],neck:[-.1,0,0],head:[-.1,-.2,0],footL:[.2,.18,.75*e,-.1],footR:[.1,0,1.15*e,.1],shoulderL:[.5,0,.25],elbowL:[-1.3,0,0],shoulderR:[-.4,0,-6],elbowR:[-.9,0,0]}),u=hn({legIK:1,hipsPos:[.18,.95,1.9*e],hips:[.12,.3,0],spine:[.1,0,0],chest:[.05,0,0],neck:[-.05,0,0],head:[-.05,-.15,0],footL:[.3,0,2*e,.2],footR:[.1,.05,1.7*e,.3],shoulderL:[.2,0,.15],elbowL:[-.8,0,0],shoulderR:[-.2,0,-6.2],elbowR:[-.6,0,0]});return{clip:new ap([{t:-.55*t,pose:r},{t:-.3*t,pose:o},{t:-.1*t,pose:a},{t:0,pose:l},{t:.22*t,pose:c},{t:.5*t,pose:h},{t:.9*t,pose:u}]),gatherT:-.55*t,gatherZ:-2.2*e,blend:.16*t,run:s?XM:WM,runEndSpeed:s?3.6:6.6,releasePose:l,endT:.9*t}}const Ad=lp(!1),KM=lp(!0),lo=hn({legIK:1,hipsPos:[0,.5,-.1],hips:[.55,0,0],spine:[.22,0,0],chest:[.1,0,0],neck:[-.35,0,0],head:[-.3,0,0],footL:[.25,0,0,.4],footR:[-.25,0,0,-.4],shoulderL:[-1,0,.12],elbowL:[-.55,0,0],shoulderR:[-1,0,-.12],elbowR:[-.55,0,0]}),Rd=Ht(lo,{hipsPos:[0,.76,-.06],hips:[.5,0,0],spine:[.25,0,0],chest:[.05,0,0],neck:[-.35,0,0],head:[-.3,0,0],footL:[.3,0,0,.35],footR:[-.3,0,0,-.35],shoulderL:[-.75,0,.2],elbowL:[-1.05,0,0],wristL:[-.25,-1.1,0],shoulderR:[-.75,0,-.2],elbowR:[-1.05,0,0],wristR:[-.25,1.1,0]}),Cd=Ht(lo,{hipsPos:[0,.86,-.06],hips:[.5,0,0],spine:[.25,0,0],neck:[-.42,0,0],head:[-.3,0,0],footL:[.22,0,0,.25],footR:[-.22,0,0,-.25],shoulderL:[-.5,0,.18],elbowL:[-.3,0,0],shoulderR:[-.5,0,-.18],elbowR:[-.3,0,0]}),YM=Ht(lo,{hipsPos:[0,.98,0],hips:[-.05,0,0],spine:[-.1,0,0],chest:[-.05,0,0],neck:[.08,0,0],head:[.1,0,0],footL:[.18,0,.02,.2],footR:[-.18,0,0,-.2],shoulderL:[-2.75,0,.4],elbowL:[-.3,0,0],shoulderR:[-2.75,0,-.4],elbowR:[-.3,0,0]}),ja=hn({legIK:1,hipsPos:[0,.95,0],hips:[.04,0,0],footL:[.13,0,.02,.2],footR:[-.13,0,0,-.2],shoulderL:[.05,0,.12],elbowL:[-.25,0,0],shoulderR:[.05,0,-.12],elbowR:[-.25,0,0]}),cp=Ht(ja,{hipsPos:[0,.94,0],footL:[.1,0,.3,.05],footR:[-.1,.03,-.3,-.05],shoulderL:[.35,0,.1],shoulderR:[-.35,0,-.1]}),jM=op(cp,new Float32Array(Zn)),ZM=hn({legIK:1,hipsPos:[0,.72,-.08],hips:[.55,0,0],spine:[.25,0,0],neck:[-.45,0,0],head:[-.35,0,0],footL:[.27,0,0,.3],footR:[-.27,0,0,-.3],shoulderL:[-.95,0,.12],elbowL:[-.5,0,0],shoulderR:[-.95,0,-.12],elbowR:[-.5,0,0]}),JM=Ht(ja,{hipsPos:[0,.97,0],spine:[-.1,0,0],head:[.08,0,0],shoulderL:[-2.7,0,.35],elbowL:[-.3,0,0],shoulderR:[-2.7,0,-.35],elbowR:[-.3,0,0]}),Pd=Ht(ja,{shoulderL:[-.35,0,.2],elbowL:[-1.3,0,0],shoulderR:[-.35,0,-.2],elbowR:[-1.3,0,0]}),Ld=hn({legIK:1,hipsPos:[0,.95,0],hips:[.05,0,0],spine:[.04,0,0],footL:[.12,0,.03,.15],footR:[-.12,0,0,-.15],shoulderL:[.05,0,.14],elbowL:[-.35,0,0],shoulderR:[-.35,0,-.12],elbowR:[-.35,0,0],wristR:[.1,0,0]});function QM(s){for(let e=0;e<51;e++){let t=s[e];for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;s[e]=t}return s}function Rn(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new mt;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Id(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const p=Id(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Id(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Pt(o,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Dd(s,e){if(e===zm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Zc||e===Tf){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Zc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class eb extends cr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rb(t)}),this.register(function(t){return new ob(t)}),this.register(function(t){return new mb(t)}),this.register(function(t){return new gb(t)}),this.register(function(t){return new vb(t)}),this.register(function(t){return new lb(t)}),this.register(function(t){return new cb(t)}),this.register(function(t){return new hb(t)}),this.register(function(t){return new ub(t)}),this.register(function(t){return new sb(t)}),this.register(function(t){return new db(t)}),this.register(function(t){return new ab(t)}),this.register(function(t){return new pb(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new nb(t)}),this.register(function(t){return new _b(t)}),this.register(function(t){return new xb(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=qr.extractUrlBase(e);o=qr.resolveURL(c,this.path)}else o=qr.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new rp(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===hp){try{o[Je.KHR_BINARY_GLTF]=new yb(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Db(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:o[u]=new ib;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[u]=new Mb(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[u]=new bb;break;case Je.KHR_MESH_QUANTIZATION:o[u]=new Sb;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function tb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class nb{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],an);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new rh(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new EM(h),c.distance=u;break;case"spot":c=new wM(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class ib{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Rt}extendParams(e,t,n){const i=[];e.color=new Re(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],an),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(i)}}class sb{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class rb{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(a,a)}return Promise.all(r)}}class ob{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class ab{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class lb{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],an)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,St)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class cb{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class hb{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],an),Promise.all(r)}}class ub{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class db{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],an),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,St)),Promise.all(r)}}class fb{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class pb{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class mb{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class gb{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class vb{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class _b{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class xb{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Sn.TRIANGLES&&c.mode!==Sn.TRIANGLE_STRIP&&c.mode!==Sn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const v=new ze,m=new R,g=new $t,y=new R(1,1,1),x=new eh(p.geometry,p.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),x.setMatrixAt(_,v.compose(m,g,y));for(const _ in l)if(_==="_COLOR_0"){const A=l[_];x.instanceColor=new Hs(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);gt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const hp="glTF",Tr=12,Ud={JSON:1313821514,BIN:5130562};class yb{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Tr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Tr,r=new DataView(e,Tr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Ud.JSON){const c=new Uint8Array(e,Tr+o,a);this.content=n.decode(c)}else if(l===Ud.BIN){const c=Tr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Mb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=oh[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=oh[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Vs[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const v=f.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}u(f)},a,c,an,d)})})}}class bb{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Sb{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}}class up extends Mo{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,v=p-c,m=-2*f+3*d,g=f-d,y=1-m,x=g-d+u;for(let _=0;_!==a;_++){const A=o[v+_+a],w=o[v+_+l]*h,T=o[p+_+a],P=o[p+_]*h;r[_]=y*A+x*w+m*T+g*P}return r}}const wb=new $t;class Tb extends up{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return wb.fromArray(r).normalize().toArray(r),r}}const Sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nd={9728:on,9729:gn,9984:mf,9985:pa,9986:Dr,9987:mi},Od={33071:Oi,33648:Sa,10497:xn},Gl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Eb={CUBICSPLINE:void 0,LINEAR:to,STEP:eo},Wl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ab(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new st({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),s.DefaultMaterial}function ji(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rb(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Cb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pb(s){let e;const t=s.extensions&&s.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xl(t.attributes):e=s.indices+":"+Xl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xl(s.targets[n]);return e}function Xl(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ah(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ib=new ze;class Db{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new MM(this.options.manager):this.textureLoader=new RM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ji(r,a,i),pi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(qr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Gl[i.type],a=Vs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Pt(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Gl[i.type],c=Vs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(f&&f!==u){const g=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let x=t.cache.get(y);x||(v=new c(a,g*f,i.count*f/h),x=new Gf(v,f/h),t.cache.add(y,x)),m=new io(x,l,d%f/h,p)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),m=new Pt(v,l,p);if(i.sparse!==void 0){const g=Gl.SCALAR,y=Vs[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,A=new y(o[1],x,i.sparse.count*g),w=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,P=A.length;T<P;T++){const S=A[T];if(m.setX(S,w[T*l]),l>=2&&m.setY(S,w[T*l+1]),l>=3&&m.setZ(S,w[T*l+2]),l>=4&&m.setW(S,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Nd[d.magFilter]||gn,h.minFilter=Nd[d.minFilter]||mi,h.wrapS=Od[d.wrapS]||xn,h.wrapT=Od[d.wrapT]||xn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==on&&h.minFilter!==gn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(v){const m=new Ft(v);m.needsUpdate=!0,d(m)}),t.load(qr.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),pi(u,o),u.userData.mimeType=o.mimeType||Lb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new $f,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Lh,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return st}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){const u=i[Je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],an),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,St)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=dn);const h=r.alphaMode||Wl.OPAQUE;if(h===Wl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Rt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rt){const u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],an)}return r.emissiveTexture!==void 0&&o!==Rt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,St)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ji(i,u,r),u})}createUniqueName(e){const t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Fd(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=Pb(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Fd(new mt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Ab(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const v=h[f],m=o[f];let g;const y=c[f];if(m.mode===Sn.TRIANGLES||m.mode===Sn.TRIANGLE_STRIP||m.mode===Sn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Xf(v,y):new Be(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Sn.TRIANGLE_STRIP?g.geometry=Dd(g.geometry,Tf):m.mode===Sn.TRIANGLE_FAN&&(g.geometry=Dd(g.geometry,Zc));else if(m.mode===Sn.LINES)g=new Ry(v,y);else if(m.mode===Sn.LINE_STRIP)g=new so(v,y);else if(m.mode===Sn.LINE_LOOP)g=new Cy(v,y);else if(m.mode===Sn.POINTS)g=new Py(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Cb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),pi(g,r),m.extensions&&ji(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ji(i,u[0],r),u[0];const d=new rn;r.extensions&&ji(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(Fn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Rh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new ze;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $a(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],v=f.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let y=0,x=d.length;y<x;y++){const _=d[y],A=f[y],w=p[y],T=v[y],P=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,A,w,T,P);if(S)for(let M=0;M<S.length;M++)g.push(S[M])}return new pM(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ib)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ph:c.length>1?h=new rn:c.length===1?h=c[0]:h=new gt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),pi(h,r),r.extensions&&ji(n,h,r),r.matrix!==void 0){const u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new rn;n.name&&(r.name=i.createUniqueName(n.name)),pi(r,n),n.extensions&&ji(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Pn||d instanceof Ft)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];Pi[r.path]===Pi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Pi[r.path]){case Pi.weights:c=Qs;break;case Pi.rotation:c=er;break;case Pi.position:case Pi.scale:c=tr;break;default:switch(n.itemSize){case 1:c=Qs;break;case 2:case 3:default:c=tr;break}break}const h=i.interpolation!==void 0?Eb[i.interpolation]:to,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+Pi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ah(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof er?Tb:up;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ub(s,e,t){const n=e.attributes,i=new Wn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const h=ah(Vs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new R,l=new R;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const v=ah(Vs[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ei;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Fd(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=oh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return et.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),pi(s,e),Ub(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Rb(s,e.targets,t):s})}function Nb(s){const e=new Map,t=new Map,n=s.clone();return dp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function dp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)dp(s.children[n],e.children[n],t)}const Ob="/models/cricketer.glb",Fb={[I.hips]:"Hips",[I.spine]:"Spine",[I.chest]:"Spine2",[I.neck]:"Neck",[I.head]:"Head",[I.shoulderL]:"LeftArm",[I.elbowL]:"LeftForeArm",[I.wristL]:"LeftHand",[I.shoulderR]:"RightArm",[I.elbowR]:"RightForeArm",[I.wristR]:"RightHand",[I.hipL]:"LeftUpLeg",[I.kneeL]:"LeftLeg",[I.ankleL]:"LeftFoot",[I.hipR]:"RightUpLeg",[I.kneeR]:"RightLeg",[I.ankleR]:"RightFoot"},Bb=[[I.neck,I.head,"Neck","Head"],[I.shoulderL,I.elbowL,"LeftArm","LeftForeArm"],[I.elbowL,I.wristL,"LeftForeArm","LeftHand"],[I.shoulderR,I.elbowR,"RightArm","RightForeArm"],[I.elbowR,I.wristR,"RightForeArm","RightHand"],[I.hipL,I.kneeL,"LeftUpLeg","LeftLeg"],[I.kneeL,I.ankleL,"LeftLeg","LeftFoot"],[I.hipR,I.kneeR,"RightUpLeg","RightLeg"],[I.kneeR,I.ankleR,"RightLeg","RightFoot"]],kb=[I.hips,I.spine,I.chest,I.neck,I.head,I.shoulderL,I.elbowL,I.wristL,I.shoulderR,I.elbowR,I.wristR,I.hipL,I.kneeL,I.ankleL,I.hipR,I.kneeR,I.ankleR],zb=8,Hb=.87;let ql=null;const Vb=.91;function Gb(){return ql||(ql=new eb().loadAsync(Ob).then(s=>Wb(s.scene)).catch(s=>(console.warn("Player model failed to load; using procedural bodies.",s),null))),ql}function Wb(s){let e=null;if(s.traverse(F=>{F.isSkinnedMesh&&(e=F)}),!e)throw new Error("no skinned mesh");const t=e;t.skeleton.pose();let n=t.geometry;n.index&&(n=n.toNonIndexed());const i=n.attributes.uv,r=n.attributes.position.count/3,o=F=>F>.82?0:F>.65?1:F>.47?2:F>.28?3:4;s.updateMatrixWorld(!0);const a=new Wn().setFromObject(s,!0),l=a.min.y+(a.max.y-a.min.y)*.058,c=a.min.y+(a.max.y-a.min.y)*.012,h=Math.abs(t.skeleton.getBoneByName("LeftHand").getWorldPosition(new R).z)-.004*(a.max.y-a.min.y),u=n.attributes.position,d=new R,f=new R,p=Array.from({length:zb},()=>[]);for(let F=0;F<r;F++){d.set(0,0,0);for(let z=0;z<3;z++)d.add(f.fromBufferAttribute(u,F*3+z).applyMatrix4(t.matrixWorld));d.multiplyScalar(1/3);let N=o(i.getY(F*3));d.y<c?N=6:d.y<l&&N!==1?N=5:Math.abs(d.z)>h&&d.y>a.min.y+(a.max.y-a.min.y)*.5&&(N=7),p[N].push(F)}const v=p.flat(),m=n,g=new mt;for(const F of Object.keys(m.attributes)){if(F==="uv"||F==="normal")continue;const N=m.attributes[F],z=N.itemSize,K=N.array.constructor,V=new K(v.length*3*z);v.forEach((J,G)=>{for(let re=0;re<3;re++)for(let j=0;j<z;j++)V[(G*3+re)*z+j]=N.array[(J*3+re)*z+j]}),g.setAttribute(F,new Pt(V,z,N.normalized))}let y=0;p.forEach((F,N)=>{g.addGroup(y*3,F.length*3,N),y+=F.length}),fp(g),t.geometry=g,t.frustumCulled=!1,t.castShadow=!0,s.updateMatrixWorld(!0);const _=t.skeleton.getBoneByName("LeftUpLeg").getWorldPosition(new R).y,A=new Wn().setFromObject(s,!0),w=Vb/Math.max(.01,_-A.min.y),T=F=>t.skeleton.getBoneByName(F).getWorldPosition(new R),P=(F,N)=>T(F).distanceTo(T(N))*w,S=T("LeftArm"),M=T("LeftUpLeg"),D={thigh:P("LeftUpLeg","LeftLeg"),shin:P("LeftLeg","LeftFoot"),upperArm:P("LeftArm","LeftForeArm"),forearm:P("LeftForeArm","LeftHand"),hipX:Math.abs(M.z)*w,shoulderX:Math.abs(S.z)*w,shoulderY:(S.y-A.min.y)*w-1.24,ankleY:(T("LeftFoot").y-A.min.y)*w};return{scene:s,scale:w,dims:D}}function fp(s){const e=s.attributes.position,t=e.count,n=new Float32Array(t*3),i=new Map,r=h=>`${e.getX(h).toFixed(4)},${e.getY(h).toFixed(4)},${e.getZ(h).toFixed(4)}`,o=new R,a=new R,l=new R,c=new R;for(let h=0;h<t;h+=3){o.fromBufferAttribute(e,h),a.fromBufferAttribute(e,h+1),l.fromBufferAttribute(e,h+2),c.subVectors(l,a).cross(o.clone().sub(a));for(let u=0;u<3;u++){const d=r(h+u);let f=i.get(d);f||(f=new R,i.set(d,f)),f.add(c)}}for(let h=0;h<t;h++){const u=i.get(r(h)),d=u.length()||1;n[h*3]=u.x/d,n[h*3+1]=u.y/d,n[h*3+2]=u.z/d}s.setAttribute("normal",new Pt(n,3))}const la=new $t,ca=new $t,Is=new R,Er=new ze;class Xb{constructor(e,t,n,i){U(this,"root",new rn);U(this,"mesh");U(this,"bones",[]);U(this,"offsets",[]);U(this,"hipsLocal",new R);U(this,"headBone");const r=Nb(e.scene);let o=null;r.traverse(l=>{l.isSkinnedMesh&&(o=l)}),this.mesh=o,this.mesh.material=i,this.mesh.frustumCulled=!1,this.root.rotation.y=-Math.PI/2,this.root.scale.setScalar(e.scale),this.root.add(r),n.add(this.root);const a=this.mesh.skeleton;for(let l=0;l<ls;l++){const c=Fb[l];this.bones.push(c?a.getBoneByName(c)??null:null),this.offsets.push(new $t)}this.headBone=this.bones[I.head],this.headBone.scale.setScalar(Hb),this.calibrate(t,n)}calibrate(e,t){const n=e.map(m=>m.quaternion.clone()),i=e[I.hips].position.clone(),r=t.position.clone(),o=t.quaternion.clone();t.position.set(0,0,0),t.quaternion.identity();for(const m of e)m.quaternion.identity();e[I.hips].position.set(0,.96,0),e[I.shoulderL].rotation.set(0,0,Math.PI/2),e[I.shoulderR].rotation.set(0,0,-Math.PI/2),this.mesh.skeleton.pose(),t.updateMatrixWorld(!0);const a=this.mesh.skeleton,l=new R,c=new R,h=new R,u=new R,d=new $t,f=new $t,p=new $t;for(const[m,g,y,x]of Bb){const _=a.getBoneByName(y),A=a.getBoneByName(x);!_||!A||(_.getWorldPosition(l),A.getWorldPosition(c),u.subVectors(c,l).normalize(),e[m].getWorldPosition(l),e[g].getWorldPosition(c),h.subVectors(c,l).normalize(),d.setFromUnitVectors(h,u),e[m].getWorldQuaternion(f),e[m].parent.getWorldQuaternion(p),e[m].quaternion.copy(p.invert().multiply(d.multiply(f))),e[m].updateMatrixWorld(!0))}for(let m=0;m<ls;m++){const g=this.bones[m];g&&(e[m].getWorldQuaternion(ca),g.getWorldQuaternion(la),this.offsets[m].copy(ca.invert()).multiply(la))}this.bones[I.hips].getWorldPosition(Is),this.hipsLocal.copy(e[I.hips].worldToLocal(Is.clone())),e.forEach((m,g)=>m.quaternion.copy(n[g])),e[I.hips].position.copy(i),t.position.copy(r),t.quaternion.copy(o),t.updateMatrixWorld(!0)}retarget(e){const t=this.bones[I.hips];Is.copy(this.hipsLocal).applyMatrix4(e[I.hips].matrixWorld),t.parent.updateWorldMatrix(!0,!1),Er.copy(t.parent.matrixWorld).invert(),t.position.copy(Is.applyMatrix4(Er));for(const n of kb){const i=this.bones[n];i&&(n!==I.hips&&n!==I.spine&&(Is.setFromMatrixPosition(e[n].matrixWorld),Er.copy(i.parent.matrixWorld).invert(),i.position.copy(Is.applyMatrix4(Er))),la.setFromRotationMatrix(Er.extractRotation(e[n].matrixWorld)).multiply(this.offsets[n]),i.parent.getWorldQuaternion(ca),i.quaternion.copy(ca.invert().multiply(la)),i.updateMatrixWorld(!0))}}}const Ar=new R;function bn(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ar.copy(e),Ar[n]=0,Ar.normalize();const c=.5*o/(o+a),h=1-Ar.angleTo(s)/l;return Math.sign(Ar[t])===1?h*c:a/(o+a)+c+c*(1-h)}class lh extends An{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new R,l=new R,c=new R(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,p=new R,v=.5/i;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:p.set(1,0,0),d[g+0]=bn(p,l,"z","y",r,n),d[g+1]=1-bn(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),d[g+0]=1-bn(p,l,"z","y",r,n),d[g+1]=1-bn(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),d[g+0]=1-bn(p,l,"x","z",r,e),d[g+1]=bn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),d[g+0]=1-bn(p,l,"x","z",r,e),d[g+1]=1-bn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),d[g+0]=1-bn(p,l,"x","y",r,e),d[g+1]=1-bn(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),d[g+0]=bn(p,l,"x","y",r,e),d[g+1]=1-bn(p,l,"y","x",r,t);break}}}const qb=new R(.13,.136,.152),Fr=new R(0,.114,0),Bd=-.38,Rr=.58*Math.PI;function Cr(s,e,t=new R){t.set(Math.sin(s)*Math.sin(e),Math.cos(s),Math.sin(s)*Math.cos(e)),t.multiply(qb);const n=Math.cos(Bd),i=Math.sin(Bd),r=t.y*n-t.z*i,o=t.y*i+t.z*n;return t.set(t.x,r,o).add(Fr),t}function cs(s){for(const t of Object.keys(s.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&s.deleteAttribute(t);s.attributes.normal||s.computeVertexNormals();const e=s.attributes.position.count;if(s.attributes.uv||s.setAttribute("uv",new Ke(new Float32Array(e*2),2)),!s.index){const t=[];for(let n=0;n<e;n++)t.push(n);s.setIndex(t)}return s}function Gs(s){return Rn(s.map(cs))}function Pr(s,e,t=!1,n=6){const i=new _o(s,t,"centripetal");return new or(i,Math.max(8,s.length*3),e,n,t)}function $b(){const s=new Nt(1,36,18,0,Math.PI*2,0,Rr),e=s.attributes.position,t=new R;for(let m=0;m<e.count;m++){t.fromBufferAttribute(e,m);const g=Math.acos(Fn.clamp(t.y,-1,1)),y=Math.atan2(t.x,t.z);Cr(g,y,t),e.setXYZ(m,t.x,t.y,t.z)}s.computeVertexNormals();const n=26,i=[],r=[],o=new R;for(let m=0;m<=n;m++){const g=-1.05+2.1*m/n;Cr(Rr-.03,g,o);const y=new R(o.x-Fr.x,0,o.z-Fr.z).normalize(),x=.062*Math.pow(Math.cos(g/1.05*(Math.PI/2)),.6),_=o.clone().addScaledVector(y,x);if(_.y-=x*.28,i.push(o.x,o.y,o.z,_.x,_.y,_.z),m<n){const A=m*2;r.push(A,A+2,A+1,A+1,A+2,A+3)}}const a=new mt;a.setAttribute("position",new Ke(i,3)),a.setIndex(r),a.computeVertexNormals();const l=Gs([s,a]),c=[];for(let m=0;m<40;m++)c.push(Cr(Rr,m/40*Math.PI*2-Math.PI));const h=[];for(let m=0;m<=14;m++){const g=-1+2*m/14,y=Cr(Rr-.03,g),x=new R(y.x-Fr.x,0,y.z-Fr.z).normalize(),_=.062*Math.pow(Math.cos(g/1.05*(Math.PI/2)),.6);h.push(y.clone().addScaledVector(x,_).add(new R(0,-_*.28,0)))}const u=Gs([Pr(c,.0055,!0,6),Pr(h,.0035,!1,5)]),d=[[.112,.176,.9],[.074,.18,.86],[.036,.175,.8],[-.006,.158,.74]],f=(m,g,y,x)=>{const _=[];for(let A=0;A<=10;A++){const w=y+(x-y)*A/10;_.push(new R(Math.sin(w)*g,m,Math.cos(w)*g-.012))}return _},p=[];for(const[m,g,y]of d)p.push(Pr(f(m,g,-y,y),.0042));for(const m of[0,.42,-.42,1,-1]){const g=d.map(([y,x,_])=>{const A=m*_;return new R(Math.sin(A)*x,y,Math.cos(A)*x-.012)});p.push(Pr(g,Math.abs(m)===1?.0048:.0038))}for(const m of[-1,1]){const g=.9*m,y=new R(Math.sin(g)*.176,.112,Math.cos(g)*.176-.012),x=Cr(Rr-.08,(Math.PI/2-.55)*m);p.push(Pr([y,y.clone().lerp(x,.5),x],.0055));const _=new Xt(.013,.013,.008,12);_.rotateZ(Math.PI/2),_.translate(x.x+m*.002,x.y,x.z),p.push(_)}const v=Gs(p);return{shell:l,trim:u,grille:v}}function pp(s,e,t){const n=new Xt(e*.94,e,t,18,1,!1);n.scale(.9,1,1.05),n.translate(0,-s+t*.42,0);const i=new yo(e*.97,.0065,6,22);return i.rotateX(Math.PI/2),i.scale(.9,1,1.05),i.translate(0,-s+t*.88,0),{cuff:n,band:i}}function Kb(s){const e=[],t=new lh(.078,.125,.128,3,.026);t.translate(0,-.05,.006),e.push(t);for(let a=0;a<4;a++){const l=new Wt(.0168,.07,4,10);l.rotateX(-.08),l.translate(.003,-.146,-.047+a*.031),e.push(l)}const n=new Wt(.019,.055,4,10);n.rotateX(.55),n.translate(.004,-.07,.076),e.push(n);const i=Gs(e),{cuff:r,band:o}=pp(s,.05,.09);return{hand:i,cuff:cs(r),band:cs(o)}}function Yb(s){const e=[],t=new lh(.082,.13,.15,3,.03);t.translate(0,-.055,.008),e.push(t);const n=new lh(.066,.11,.165,3,.03);n.translate(.006,-.165,-.004),e.push(n);const i=new Wt(.024,.07,4,10);i.rotateX(.5),i.translate(.006,-.08,.092),e.push(i);const r=new Nt(.05,12,8);r.scale(.4,1.1,.75),r.translate(.012,-.135,.07),e.push(r);const o=Gs(e),{cuff:a,band:l}=pp(s,.056,.1);return{hand:o,cuff:cs(a),band:cs(l)}}const kd=-.08,jb=.24,zd=-.07,$l=.02;function Kl(s){const e=.043+.016*Math.exp(-(((s-.68)/.26)**2)),t=s<.5?1-(1-2*s)**8:1-(2*s-1)**3.2;return e*Math.sqrt(Math.max(0,t))}function Yl(s){const e=(n,i,r)=>{const o=Fn.clamp((r-n)/(i-n),0,1);return o*o*(3-2*o)};let t=.104-.05*e(.36,.8,s)-.022*e(.8,1,s);return s>.9&&(t*=Math.sqrt(Math.max(0,1-((s-.9)/.1)**2))*.6+.4),s<.08&&(t*=.9+.1*(s/.08)),t}function Zb(){const s=p=>kd+(jb-kd)*p,e=zd+$l-.002,t=28,n=16,i=[],r=[];for(let p=0;p<=t;p++){const v=p/t,m=Math.max(.0015,Kl(v)*.97),g=Yl(v),y=s(v);for(let x=0;x<=n;x++){const _=x/n*Math.PI,A=Math.sin(_),w=-Math.sign(Math.cos(_))*Math.pow(Math.abs(Math.cos(_)),.75)*m,T=e+Math.pow(A,.6)*g;i.push(w,T,y)}}const o=n+1;for(let p=0;p<t;p++)for(let v=0;v<n;v++){const m=p*o+v,g=(p+1)*o+v;r.push(m,g,m+1,g,g+1,m+1)}const a=new mt;a.setAttribute("position",new Ke(i,3)),a.setIndex(r),a.computeVertexNormals();const l=new Qf,c=30;for(let p=0;p<=c;p++){const v=p/c,m=Kl(v)*1.05+.002;p===0?l.moveTo(m,s(v)):l.lineTo(m,s(v))}for(let p=c;p>=0;p--){const v=p/c;l.lineTo(-(Kl(v)*1.05+.002),s(v))}const h=new Uh(l,{depth:$l-.006,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:4});h.rotateX(Math.PI/2),h.translate(0,zd+$l-.003,0),h.computeVertexNormals();const u=[];for(const p of[.44,.51,.58,.65]){const v=Yl(p),m=new Wt(.0028,.03,2,6);m.rotateZ(Math.PI/2),m.translate(0,e+v+.0012,s(p)),u.push(m)}const d=new An(.022,.03,.006);d.translate(0,e+Yl(0)-.012,s(0)-.001),u.push(d);const f=Gs(u);return{upper:cs(a),sole:cs(h),laces:f}}const ct={thigh:.42,shin:.41,upperArm:.29,forearm:.25,hipX:.092,hipY:-.05,shoulderX:.175,shoulderY:.235,ankleY:.08};function Hd(s){return s*s*(3-2*s)}function Lr(s,e,t,n,i=.35,r=12,o=9){const a=[];for(let l=0;l<=3;l++){const c=l/3*(Math.PI/2);a.push(new le(Math.max(1e-4,e*Math.sin(c)),e*.75*Math.cos(c)))}for(let l=1;l<o;l++){const c=l/o,h=c<i?e+(t-e)*Hd(c/i):t+(n-t)*Hd((c-i)/(1-i));a.push(new le(h,-s*c))}for(let l=0;l<=3;l++){const c=Math.PI/2+l/3*(Math.PI/2);a.push(new le(Math.max(1e-4,n*Math.sin(c)),-s+n*.75*Math.cos(c)))}return a.reverse(),new xo(a,r)}function jl(s,e=16){return new xo(s.map(([t,n])=>new le(Math.max(1e-4,t),n)),e)}function Zl(s,e,t,n,i){const r=[];for(let o=0;o<=8;o++){const a=t+(n-t)*o/8;r.push(new R(Math.sin(a)*s,e,Math.cos(a)*s))}return new or(new _o(r),12,i,4,!1)}function Jl(s,e,t,n,i){const r=[new R(Math.sin(e)*s,t,Math.cos(e)*s),new R(Math.sin(e)*(s+.004),(t+n)/2,Math.cos(e)*(s+.004)),new R(Math.sin(e)*s,n,Math.cos(e)*s)];return new or(new _o(r),4,i,4,!1)}const Vd={};function Jb(s){const e=s==="high",t=e?14:8,n=e?9:5,i=jl([[0,-.135],[.085,-.125],[.13,-.085],[.148,-.02],[.145,.05],[.132,.1],[0,.11]],t+2);i.scale(1.1,1,.78);const r=jl([[0,-.02],[.133,-.01],[.136,.08],[.146,.17],[.152,.24],[0,.25]],t+2);r.scale(1.08,1,.74);const o=jl([[0,-.05],[.15,-.04],[.163,.06],[.172,.16],[.168,.22],[.14,.27],[.085,.3],[0,.31]],t+2);o.scale(1.13,1,.72);const a=new yo(.056,.013,6,t+2);a.rotateX(Math.PI/2),a.scale(1.05,1,.92);const l=new Xt(.046,.054,.12,t,1,!0);l.translate(0,.04,0);const c=new Nt(.1,e?24:12,e?18:9);c.scale(.9,1.1,1),c.translate(0,.09,0);const h=new Nt(.02,8,6);h.scale(.8,1.35,1),h.translate(0,.075,.094);const u=new Nt(.024,8,6);u.scale(.45,1.15,.8);const d=new Nt(.106,e?20:10,e?12:7,0,Math.PI*2,0,Math.PI*.5);d.rotateX(-.5),d.scale(.95,1.12,1.05),d.translate(0,.093,-.01);const f=new Nt(.06,t,Math.max(6,t-4));f.scale(1,1,.9),f.translate(0,-.015,0);const p=Lr(ct.upperArm,.05,.048,.037,.3,t,n),v=Lr(.15,.062,.058,.054,.5,t,3),m=Lr(ct.forearm,.038,.041,.027,.3,t,n),g=new Nt(.03,10,8);g.scale(1.15,1.9,.72),g.translate(0,-.055,.005);const y=new Wt(.011,.035,2,6);y.rotateZ(.5),y.translate(.022,-.04,.018);const x=new Wt(.011,.035,2,6);x.rotateZ(-.5),x.translate(-.022,-.04,.018);const _=[],A=new Xt(.044,.04,.07,12);A.translate(0,-.005,0),_.push(A);const w=new Wt(.036,.05,4,10);w.scale(.85,1,1.25),w.translate(0,-.075,0),_.push(w);for(let Te=0;Te<4;Te++){const He=new Wt(.0125,.06,3,8);He.rotateX(-.25),He.translate(0,-.15,-.036+Te*.024),_.push(He)}const T=new Wt(.013,.045,3,8);T.rotateX(.6),T.translate(.012,-.095,.05),_.push(T);const P=Rn(_),S=[],M=new Xt(.05,.046,.07,12);S.push(M);const D=new Wt(.05,.08,4,12);D.scale(.7,1,1.45),D.translate(0,-.11,0),S.push(D);for(let Te=0;Te<4;Te++){const He=new Wt(.016,.05,3,8);He.translate(0,-.18,-.048+Te*.032),S.push(He)}const F=new Nt(.045,10,8);F.scale(.45,1,.9),F.translate(0,-.08,.07),S.push(F);const N=new Wt(.02,.05,3,8);N.rotateX(.7),N.translate(0,-.08,.09),S.push(N);const z=Rn(S),K=Lr(ct.thigh,.088,.078,.056,.3,t,n),V=Lr(ct.shin,.056,.058,.04,.28,t,n),J=new Wt(.043,.15,4,t);J.rotateX(Math.PI/2),J.scale(1.05,.72,1),J.translate(0,-.04,.045);const G=new Wt(.083,.4,4,t+2);G.scale(1.08,1,.82),G.translate(0,-.2,.03);const re=new Nt(.088,t,8);re.scale(1.08,.78,.88),re.translate(0,.03,.035);const j=new Nt(.121,e?22:12,e?12:7,0,Math.PI*2,0,Math.PI*.56);j.rotateX(-.22),j.scale(.95,1.04,1.06),j.translate(0,.098,-.012);const ie=new Xt(.135,.135,.008,18,1,!1,-.95,1.9);ie.scale(.92,1,1.12),ie.rotateX(.2),ie.translate(0,.138,.012);const Se=.122,Ge=Rn([Zl(Se,.098,-.95,.95,.0042),Zl(Se+.004,.06,-.85,.85,.0042),Zl(Se-.002,.022,-.7,.7,.0042),Jl(Se,0,.018,.1,.0038),Jl(Se,.45,.02,.1,.0038),Jl(Se,-.45,.02,.1,.0038)]);Ge.translate(0,0,.004);const q=new Nt(.108,e?18:10,8,0,Math.PI*2,0,Math.PI*.5);q.scale(.95,.8,1.04),q.translate(0,.128,-.006);const ee=new Xt(.12,.12,.006,16,1,!1,-.85,1.7);ee.scale(.85,1,1.25),ee.rotateX(-.08),ee.translate(0,.136,.02);const ve=new An(.108,.56,.036,1,4,1);ve.translate(0,-.25-.28,0);const ce=new Xt(.03,.022,.5,8,1,!1,Math.PI/2,Math.PI);ce.scale(1.4,1,.9),ce.translate(0,-.25-.3,-.016);const De=Rn([ve,ce]),Ne=new Xt(.017,.016,.31,10);return Ne.translate(0,-.09,0),{pelvis:i,abdomen:r,chest:o,collar:a,neck:l,skull:c,nose:h,ear:u,hair:d,deltoid:f,upperArm:p,sleeve:v,forearm:m,hand:g,thumb:y,thumbR:x,batGlove:P,keeperGlove:z,thigh:K,shin:V,shoe:J,pad:G,kneeRoll:re,helmetShell:j,helmetPeak:ie,grille:Ge,capCrown:q,capBrim:ee,batBlade:De,batHandle:Ne}}function Qb(s){let e=Vd[s];return e||(e=Jb(s),Vd[s]=e),e}const Kr=["#f7dcc6","#f3d0b4","#eec6a6","#e9bc99","#e3b28d"],Gd=["#1b1512","#2b1d14","#4a3020","#0f0d0c","#6b4a2b"];function Ds(s,e){const t=new Re(s);return t.multiplyScalar(e),`#${t.getHexString()}`}function eS(s,e,t){const r=document.createElement("canvas");r.width=256,r.height=128;const o=r.getContext("2d");o.fillStyle=s,o.fillRect(0,0,256,128);const a=256*.25,l=o.createRadialGradient(a,66,6,a,66,60);l.addColorStop(0,Ds(s,1.06)),l.addColorStop(.6,s),l.addColorStop(1,Ds(s,.86)),o.fillStyle=l,o.fillRect(0,0,256,128),o.fillStyle="rgba(0,0,0,0.08)",o.fillRect(a+64,0,128,128),o.fillStyle="rgba(200, 80, 70, 0.09)",o.beginPath(),o.ellipse(a-17,76,8,6,0,0,Math.PI*2),o.ellipse(a+17,76,8,6,0,0,Math.PI*2),o.fill(),o.fillStyle=Ds(s,.82),o.beginPath(),o.ellipse(a-11,61,8,4.6,0,0,Math.PI*2),o.ellipse(a+11,61,8,4.6,0,0,Math.PI*2),o.fill();for(const h of[a-11,a+11])o.fillStyle="#f4f1ea",o.beginPath(),o.ellipse(h,62,5.2,2.7,0,0,Math.PI*2),o.fill(),o.fillStyle="#3b2a1e",o.beginPath(),o.arc(h,62,2.3,0,Math.PI*2),o.fill(),o.fillStyle="#0b0908",o.beginPath(),o.arc(h,62,1.1,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(30,20,15,0.8)",o.lineWidth=1.2,o.beginPath(),o.ellipse(h,62,5.4,2.9,0,Math.PI*1.05,Math.PI*1.95),o.stroke();o.strokeStyle=e,o.lineCap="round",o.lineWidth=2.4,o.beginPath(),o.moveTo(a-17,55.5),o.quadraticCurveTo(a-11,52.5,a-5,54.5),o.moveTo(a+5,54.5),o.quadraticCurveTo(a+11,52.5,a+17,55.5),o.stroke(),o.strokeStyle=Ds(s,.78),o.lineWidth=1.4,o.beginPath(),o.moveTo(a-2,64),o.quadraticCurveTo(a-4,72,a-3,75),o.stroke(),o.fillStyle=Ds(s,.7),o.beginPath(),o.ellipse(a-3,76,1.6,1,0,0,Math.PI*2),o.ellipse(a+3,76,1.6,1,0,0,Math.PI*2),o.fill(),o.fillStyle=Ds(s,.68),o.beginPath(),o.ellipse(a,84,6.5,1.6,0,0,Math.PI*2),o.fill(),o.fillStyle="rgba(150, 70, 60, 0.55)",o.beginPath(),o.ellipse(a,85.5,5,1.6,0,0,Math.PI),o.fill(),o.fillStyle="rgba(0,0,0,0.07)",o.beginPath(),o.ellipse(a,98,20,8,0,0,Math.PI*2),o.fill(),t&&(o.fillStyle=e,o.globalAlpha=.72,o.beginPath(),o.moveTo(a-22,74),o.quadraticCurveTo(a-20,102,a,104),o.quadraticCurveTo(a+20,102,a+22,74),o.quadraticCurveTo(a+12,90,a,90),o.quadraticCurveTo(a-12,90,a-22,74),o.fill(),o.fillRect(a-7,79,14,2.4),o.globalAlpha=1),o.fillStyle=e,o.fillRect(0,0,256,30),o.fillRect(0,0,Math.max(0,a-44),84),o.fillRect(a+44,0,256-a-44,84),o.beginPath(),o.moveTo(a-34,30),o.quadraticCurveTo(a,40,a+34,30),o.fill(),o.fillRect(a-40,28,6,30),o.fillRect(a+34,28,6,30);const c=new vo(r);return c.colorSpace=St,c.anisotropy=2,c}function mp(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d");e.fillStyle="#f7f7f2",e.fillRect(0,0,128,128);for(let n=0;n<16;n++){const i=n*8,r=e.createLinearGradient(i,0,i+8,0);r.addColorStop(0,"rgba(0,0,0,0.12)"),r.addColorStop(.5,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(0,0,0,0.12)"),e.fillStyle=r,e.fillRect(i,0,8,128)}e.fillStyle="rgba(40,40,40,0.25)",e.fillRect(0,34,128,5),e.fillRect(0,84,128,5);const t=new vo(s);return t.colorSpace=St,t}class tS{constructor(){U(this,"faces",[]);U(this,"skins",[]);U(this,"hairs",[]);U(this,"shoeWhite",new st({color:15856108,roughness:.6}));U(this,"shoeDark",new st({color:2369324,roughness:.6}));U(this,"pad");U(this,"gloveBat",new st({color:15987694,roughness:.75}));U(this,"gloveKeeper",new st({color:15328470,roughness:.8}));U(this,"grille",new st({color:10134445,roughness:.35,metalness:.8}));U(this,"batWood",new st({color:15125656,roughness:.55}));U(this,"batGrip",new st({color:1844272,roughness:.9}));U(this,"eyes",new st({color:2365972,roughness:.4}));U(this,"sole",new st({color:13225169,roughness:.8}));U(this,"hidden",new Rt({visible:!1}));U(this,"mouth",new st({color:4857370,roughness:.8}));for(let e=0;e<Kr.length;e++){const t=Kr[e],n=Gd[e%Gd.length];this.faces.push(new st({map:eS(t,n,e%2===1),roughness:.62})),this.skins.push(new st({color:t,roughness:.62})),this.hairs.push(new st({color:n,roughness:.85}))}this.pad=new st({map:mp(),roughness:.7})}}let Ql=null;function ec(s,e,t,n){return Ql||(Ql=mp()),{shirt:new st({color:s,roughness:.82}),trousers:new st({color:e,roughness:.85}),trim:new st({color:t,roughness:.7}),helmet:new st({color:n,roughness:.42,metalness:.08,side:dn}),pad:new st({map:Ql,color:16777215,roughness:.7}),glove:new st({color:15987694,roughness:.75})}}const Wd={y:.03,z:.109},gp=new Nt(.022,10,6);gp.scale(1.2,1,.35);const tc=new R,nc=new R,Xd=new R,On=new R,Li=new R,ha=new R,Ir=new R,Ia=new R,Ui=new R,Bn=new R,Da=new ze,ss=new $t,Fs=new $t,Us=new R,Zi=new R,Ji=new $t,nS=new R(0,1,0);let ic=null;function iS(){return ic||(ic={helmet:$b(),batGlove:Kb(ct.forearm),keepGlove:Yb(ct.forearm),shoe:Zb()}),ic}const sc={headScale:1.16,headLift:-.005,headFwd:.026};class Br{constructor(e,t,n={}){U(this,"root",new rn);U(this,"joints",[]);U(this,"bat",null);U(this,"batMode");U(this,"mirrored",!1);U(this,"headLock","level");U(this,"scratch",new Float32Array(Zn));U(this,"lib");U(this,"body");U(this,"bodyMaterials");U(this,"skinSlots",[]);U(this,"faceSlots",[]);U(this,"hairSlots",[]);U(this,"rigidMeshes",[]);U(this,"parts",[]);U(this,"hasLegIK",!1);U(this,"model",null);U(this,"modelMaterials",null);U(this,"mouth",null);U(this,"opacity",1);U(this,"shadowsOn",!0);U(this,"handIsSkin",!0);U(this,"fadeClones",new Map);this.lib=e;const i=n.detail??"high",r=Qb(i),o=n.shadows??!0;this.shadowsOn=o;const a=n.skinIndex??1,l=e.skins[a],c=e.faces[a],h=e.hairs[a];this.batMode=n.bat??null;for(let A=0;A<ls;A++)this.joints.push(new Ph);const u=this.joints,d=this.root,f=!!n.model,p=(A,w,T,P,S=!1)=>{const M=new gt;return u[A].add(M),(!f||S)&&this.parts.push({proxy:M,joint:A,geo:w,mat:T,kind:P,gear:S}),M},v=(A,w=!1)=>(f&&(A.scale.setScalar(sc.headScale*(w?1.08:1)),A.position.set(0,sc.headLift+(w?-.012:0),sc.headFwd+(w?-.012:0))),A);u[I.hips].position.set(0,.96,0),u[I.hips].add(u[I.spine]),u[I.spine].position.set(0,.08,0),u[I.spine].add(u[I.chest]),u[I.chest].position.set(0,.2,0),u[I.chest].add(u[I.neck]),u[I.neck].position.set(0,.275,.005),u[I.neck].add(u[I.head]),u[I.head].position.set(0,.085,.01),u[I.chest].add(u[I.shoulderL]),u[I.shoulderL].position.set(ct.shoulderX,ct.shoulderY,-.012),u[I.shoulderL].add(u[I.elbowL]),u[I.elbowL].position.set(0,-ct.upperArm,0),u[I.elbowL].add(u[I.wristL]),u[I.wristL].position.set(0,-ct.forearm,0),u[I.chest].add(u[I.shoulderR]),u[I.shoulderR].position.set(-ct.shoulderX,ct.shoulderY,-.012),u[I.shoulderR].add(u[I.elbowR]),u[I.elbowR].position.set(0,-ct.upperArm,0),u[I.elbowR].add(u[I.wristR]),u[I.wristR].position.set(0,-ct.forearm,0),u[I.hips].add(u[I.hipL]),u[I.hipL].position.set(ct.hipX,ct.hipY,0),u[I.hipL].add(u[I.kneeL]),u[I.kneeL].position.set(0,-ct.thigh,0),u[I.kneeL].add(u[I.ankleL]),u[I.ankleL].position.set(0,-ct.shin,0),u[I.hips].add(u[I.hipR]),u[I.hipR].position.set(-ct.hipX,ct.hipY,0),u[I.hipR].add(u[I.kneeR]),u[I.kneeR].position.set(0,-ct.thigh,0),u[I.kneeR].add(u[I.ankleR]),u[I.ankleR].position.set(0,-ct.shin,0),p(I.hips,r.pelvis,t.trousers),p(I.spine,r.abdomen,t.shirt),p(I.chest,r.chest,t.shirt),p(I.chest,r.collar,t.trim).position.set(0,.285,.004),p(I.neck,r.neck,l,"skin"),p(I.head,r.skull,c,"face"),p(I.head,r.nose,l,"skin"),p(I.head,r.ear,l,"skin").position.set(.089,.085,-.004),p(I.head,r.ear,l,"skin").position.set(-.089,.085,-.004);const m=f?iS():null;n.helmet&&m?(p(I.head,m.helmet.shell,t.helmet,void 0,!0),p(I.head,m.helmet.trim,e.batGrip,void 0,!0),p(I.head,m.helmet.grille,e.grille,void 0,!0)):n.helmet?(v(p(I.head,r.helmetShell,t.helmet,void 0,!0)),v(p(I.head,r.helmetPeak,t.helmet,void 0,!0)),v(p(I.head,r.grille,e.grille,void 0,!0))):n.cap?(v(p(I.head,r.capCrown,t.helmet,void 0,!0),!0),v(p(I.head,r.capBrim,t.helmet,void 0,!0),!0)):p(I.head,r.hair,h,"hair");for(const A of["L","R"]){const w=A==="L";p(w?I.shoulderL:I.shoulderR,r.deltoid,t.shirt),p(w?I.shoulderL:I.shoulderR,r.upperArm,l,"skin"),p(w?I.shoulderL:I.shoulderR,r.sleeve,t.shirt),p(w?I.elbowL:I.elbowR,r.forearm,l,"skin");const T=w?I.wristL:I.wristR,P=w?I.elbowL:I.elbowR;if(m&&n.gloves){const S=n.gloves==="batting"?m.batGlove:m.keepGlove;p(T,S.hand,t.glove,void 0,!0),p(P,S.cuff,t.glove,void 0,!0),p(P,S.band,t.trim,void 0,!0)}else n.gloves==="batting"?p(T,r.batGlove,t.glove,void 0,!0).scale.setScalar(f?1.12:1):n.gloves==="keeping"?p(T,r.keeperGlove,t.glove,void 0,!0).scale.setScalar(f?1.08:1):(p(T,r.hand,l,"skin"),p(T,w?r.thumb:r.thumbR,l,"skin"));if(p(w?I.hipL:I.hipR,r.thigh,t.trousers),p(w?I.kneeL:I.kneeR,r.shin,t.trousers),n.pads&&(p(w?I.kneeL:I.kneeR,r.pad,t.pad,void 0,!0).scale.set(f?1.12:1,1,f?1.12:1),p(w?I.kneeL:I.kneeR,r.kneeRoll,t.pad,void 0,!0).scale.setScalar(f?1.1:1)),m){const S=w?I.ankleL:I.ankleR;p(S,m.shoe.upper,n.darkShoes?e.shoeDark:e.shoeWhite,void 0,!0),p(S,m.shoe.sole,e.sole,void 0,!0),p(S,m.shoe.laces,e.sole,void 0,!0)}else p(w?I.ankleL:I.ankleR,r.shoe,n.darkShoes?e.shoeDark:e.shoeWhite,void 0,!0)}d.updateMatrixWorld(!0),u[I.hips].updateMatrixWorld(!0);const g=new Map;for(const A of this.parts){const w=A.geo.clone();w.applyMatrix4(A.proxy.matrixWorld);const T=w.attributes.position.count,P=new Uint16Array(T*4),S=new Float32Array(T*4);for(let D=0;D<T;D++)P[D*4]=A.joint,S[D*4]=1;w.setAttribute("skinIndex",new Ta(P,4)),w.setAttribute("skinWeight",new Ke(S,4));let M=g.get(A.mat);M||(M={geos:[],kind:A.kind},g.set(A.mat,M)),M.geos.push(w)}const y=[];this.bodyMaterials=[];for(const[A,w]of g){const T=Rn(w.geos,!1);w.geos.forEach(S=>S.dispose());const P=y.length;y.push(T),this.bodyMaterials.push(A),w.kind==="skin"&&this.skinSlots.push(P),w.kind==="face"&&this.faceSlots.push(P),w.kind==="hair"&&this.hairSlots.push(P)}if(y.length===0){const A=new mt;A.setAttribute("position",new Ke([0,0,0,0,0,0,0,0,0],3)),A.setAttribute("normal",new Ke([0,1,0,0,1,0,0,1,0],3)),A.setAttribute("skinIndex",new Ta([0,0,0,0,0,0,0,0,0,0,0,0],4)),A.setAttribute("skinWeight",new Ke([1,0,0,0,1,0,0,0,1,0,0,0],4)),A.addGroup(0,3,0),y.push(A),this.bodyMaterials.push(t.shirt)}const x=Rn(y,!0);y.forEach(A=>A.dispose());const _=new Xf(x,this.bodyMaterials);if(_.castShadow=o,_.frustumCulled=!1,_.add(u[I.hips]),d.add(_),d.updateMatrixWorld(!0),_.bind(new $a(u)),this.body=_,n.model){const A=n.gloves?e.hidden:l,w=[l,e.eyes,n.helmet||n.cap?e.hidden:h,t.shirt,t.trousers,e.hidden,e.hidden,A];this.handIsSkin=!n.gloves,this.modelMaterials=w;const T=new Xb(n.model,u,d,w);T.mesh.castShadow=o,this.model=T;const P=new Be(gp,e.mouth);P.position.set(0,Wd.y,Wd.z),P.scale.set(1,.25,1),u[I.head].add(P),this.mouth=P}if(n.bat){const A=new rn;for(const[w,T]of[[r.batBlade,e.batWood],[r.batHandle,e.batGrip]]){const P=new Be(w,T);P.castShadow=o,A.add(P),this.rigidMeshes.push(P)}n.bat==="grip"?d.add(A):(u[I.wristR].add(A),A.position.set(0,-.06,.01),A.rotation.set(.15,0,0)),this.bat=A}}setSkin(e){const t=(e%Kr.length+Kr.length)%Kr.length;for(const n of this.skinSlots)this.bodyMaterials[n]=this.lib.skins[t];for(const n of this.faceSlots)this.bodyMaterials[n]=this.lib.faces[t];for(const n of this.hairSlots)this.bodyMaterials[n]=this.lib.hairs[t];this.modelMaterials&&(this.modelMaterials[0]=this.lib.skins[t],this.modelMaterials[2]!==this.lib.hidden&&(this.modelMaterials[2]=this.lib.hairs[t]),this.handIsSkin&&(this.modelMaterials[7]=this.lib.skins[t])),this.opacity<1&&this.setOpacity(this.opacity,!0)}setShadows(e){this.shadowsOn=e,this.body.castShadow=e,this.model&&(this.model.mesh.castShadow=e);for(const t of this.rigidMeshes)t.castShadow=e}setMouth(e){this.mouth&&this.mouth.scale.set(1+e*.15,.25+e*1.1,1)}setOpacity(e,t=!1){const n=Math.max(0,Math.min(1,e));if(!t&&Math.abs(n-this.opacity)<.005)return;this.opacity=n;const i=[this.body,...this.rigidMeshes];this.model&&i.push(this.model.mesh),this.mouth&&i.push(this.mouth);const r=(o,a)=>o===this.body?this.bodyMaterials[a]:this.model&&o===this.model.mesh?this.modelMaterials[a]:o.userData.opaque[a];for(const o of i){o.userData.opaque||(o.userData.opaque=[].concat(o.material));const a=Array.isArray(o.material)?o.material.length:1,l=[];for(let c=0;c<a;c++){const h=r(o,c);if(n>=.999){l.push(h);continue}let u=this.fadeClones.get(h);u||(u=h.clone(),u.transparent=!0,this.fadeClones.set(h,u));const d=h,f=u;d.color&&f.color&&f.color.copy(d.color),f.map=d.map??null,u.opacity=n,l.push(u)}o===this.body?o.material=n>=.999?this.bodyMaterials:l:this.model&&o===this.model.mesh?o.material=n>=.999?this.modelMaterials:l:o.material=Array.isArray(o.material)?l:l[0],o.castShadow=n>.6&&this.shadowsOn&&o!==this.mouth}}applyPose(e){const t=this.mirrored?op(e,this.scratch):e,n=this.joints;for(let l=0;l<ls;l++){const c=l*3;n[l].rotation.set(t[c],t[c+1],t[c+2])}const i=this.headLock,r=this.mirrored?-1:1;n[I.neck].rotation.y=i==="level"?0:i[0]*r,n[I.neck].rotation.z=i==="level"?0:i[1]*r,n[I.head].rotation.y=i==="level"?0:i[2]*r,n[I.head].rotation.z=i==="level"?0:i[3]*r,n[I.hips].position.set(t[Q.hipsPos],t[Q.hipsPos+1],t[Q.hipsPos+2]);const o=t[Q.legIK]>.5,a=t[Q.armIK]>.5&&this.batMode==="grip"&&this.bat;if(this.hasLegIK=o,this.batMode==="grip"&&this.bat){const l=this.bat;l.position.set(t[Q.batGrip],t[Q.batGrip+1],t[Q.batGrip+2]),Ui.set(-t[Q.batTip],-t[Q.batTip+1],-t[Q.batTip+2]).normalize(),Bn.set(t[Q.batFace],t[Q.batFace+1],t[Q.batFace+2]),Bn.addScaledVector(Ui,-Bn.dot(Ui)),Bn.lengthSq()<1e-6&&Bn.set(0,0,1),Bn.normalize(),Ia.crossVectors(Ui,Bn),Da.makeBasis(Ia,Ui,Bn),l.quaternion.setFromRotationMatrix(Da)}this.root.updateMatrixWorld(!0),o&&(this.solveLeg(!0,t),this.solveLeg(!1,t)),a&&this.solveArmsOnBat(t),(o||a)&&(this.root.updateMatrixWorld(!0),o&&(this.orientFoot(!0,t[Q.footL+3]),this.orientFoot(!1,t[Q.footR+3])),a&&(this.orientHandToBat(I.wristL,I.elbowL),this.orientHandToBat(I.wristR,I.elbowR)),this.root.updateMatrixWorld(!0)),this.model&&this.model.retarget(this.joints)}solveLeg(e,t){const n=e?Q.footL:Q.footR,i=this.joints[e?I.hipL:I.hipR],r=this.joints[e?I.kneeL:I.kneeR];Us.set(t[n],t[n+1]+ct.ankleY,t[n+2]).applyMatrix4(this.root.matrixWorld);const o=t[n+3],a=e?.25:-.25;Zi.set(Math.sin(o)+a,.1,Math.cos(o)),Ji.setFromRotationMatrix(this.root.matrixWorld),Zi.applyQuaternion(Ji),rc(i,r,ct.thigh,ct.shin,Us,Zi,-1)}solveArmsOnBat(e){const t=this.bat;tc.set(0,0,0).applyMatrix4(t.matrixWorld),nc.set(0,-1,0).transformDirection(t.matrixWorld);const n=!this.mirrored,i=n?I.shoulderL:I.shoulderR,r=n?I.elbowL:I.elbowR,o=n?I.shoulderR:I.shoulderL,a=n?I.elbowR:I.elbowL;Ji.setFromRotationMatrix(this.root.matrixWorld),Us.copy(tc).addScaledVector(nc,-.03);const l=n?Q.poleL:Q.poleR;Zi.set(e[l],e[l+1],e[l+2]).applyQuaternion(Ji),rc(this.joints[i],this.joints[r],ct.upperArm,ct.forearm,Us,Zi,1),Us.copy(tc).addScaledVector(nc,.085);const c=n?Q.poleR:Q.poleL;Zi.set(e[c],e[c+1],e[c+2]).applyQuaternion(Ji),rc(this.joints[o],this.joints[a],ct.upperArm,ct.forearm,Us,Zi,1)}orientFoot(e,t){const n=this.joints[e?I.kneeL:I.kneeR],i=this.joints[e?I.ankleL:I.ankleR];ss.setFromRotationMatrix(this.root.matrixWorld),Ji.setFromAxisAngle(nS,t),ss.multiply(Ji),Fs.setFromRotationMatrix(n.matrixWorld).invert(),i.quaternion.copy(Fs.multiply(ss))}orientHandToBat(e,t){const n=this.bat;ss.setFromRotationMatrix(n.matrixWorld),Fs.setFromRotationMatrix(this.joints[t].matrixWorld).invert(),this.joints[e].quaternion.copy(Fs.multiply(ss))}jointWorld(e,t,n,i,r){return r.set(t,n,i).applyMatrix4(this.joints[e].matrixWorld)}bowlingWrist(){return this.mirrored?I.wristL:I.wristR}frontKnee(){return this.mirrored?I.kneeR:I.kneeL}frontAnkle(){return this.mirrored?I.ankleR:I.ankleL}get usesLegIK(){return this.hasLegIK}}function rc(s,e,t,n,i,r,o){const a=s.parent;Xd.copy(s.position).applyMatrix4(a.matrixWorld),On.subVectors(i,Xd);let l=On.length();l<1e-5?On.set(0,-1,0):On.multiplyScalar(1/l),l=Math.min(Math.max(l,.03),(t+n)*.9995);const c=Math.min(1,Math.max(-1,(t*t+l*l-n*n)/(2*t*l))),h=Math.acos(c),u=Math.min(1,Math.max(-1,(t*t+n*n-l*l)/(2*t*n))),d=Math.PI-Math.acos(u);Li.copy(r).addScaledVector(On,-r.dot(On)),Li.lengthSq()<1e-8&&(Li.set(0,0,1).addScaledVector(On,-On.z),Li.lengthSq()<1e-8&&Li.set(1,0,0)),Li.normalize(),ha.copy(On).multiplyScalar(Math.cos(h)).addScaledVector(Li,Math.sin(h)),Ir.copy(On).addScaledVector(ha,-On.dot(ha)),Ir.lengthSq()<1e-8&&Ir.copy(Li).negate(),Ir.normalize(),Ui.copy(ha).negate(),Bn.copy(Ir).multiplyScalar(o),Ia.crossVectors(Ui,Bn),Da.makeBasis(Ia,Ui,Bn),ss.setFromRotationMatrix(Da),Fs.setFromRotationMatrix(a.matrixWorld).invert(),s.quaternion.copy(Fs.multiply(ss)),e.rotation.set(-o*d,0,0),s.updateMatrixWorld(!0)}function Qi(s,e,t,n){const i=new Br(s,e,{...n,detail:"low",shadows:!1});i.applyPose(t),i.root.updateMatrixWorld(!0);const r=new Map;for(const c of i.parts){const h=c.geo.clone();h.applyMatrix4(c.proxy.matrixWorld);let u=r.get(c.mat);u||(u=[],r.set(c.mat,u)),u.push(h)}if(i.model){const c=i.model.mesh;c.updateMatrixWorld(!0);const h=c.geometry,u=new R,d=c.material;for(const f of h.groups){const p=new Float32Array(f.count*3);for(let x=0;x<f.count;x++)c.getVertexPosition(f.start+x,u),u.applyMatrix4(c.matrixWorld),p[x*3]=u.x,p[x*3+1]=u.y,p[x*3+2]=u.z;const v=new mt;v.setAttribute("position",new Pt(p,3)),fp(v),v.setAttribute("uv",new Pt(new Float32Array(f.count*2),2));const m=[];for(let x=0;x<f.count;x++)m.push(x);v.setIndex(m);const g=d[f.materialIndex??0];if(g===s.hidden)continue;let y=r.get(g);y||(y=[],r.set(g,y)),y.push(v)}}const o=[],a=[];for(const[c,h]of r){const u=Rn(h,!1);h.forEach(d=>d.dispose()),u&&(o.push(u),a.push(c))}const l=Rn(o,!0);return o.forEach(c=>c.dispose()),i.body.geometry.dispose(),i.body.skeleton.dispose(),{geometry:l,materials:a}}const sS=new R(0,1,0);function rS(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}class oS{constructor(e){U(this,"scene");U(this,"lib",new tS);U(this,"batKit");U(this,"fieldKit");U(this,"umpireKit");U(this,"bowler");U(this,"batsman");U(this,"nonStriker");U(this,"keeper");U(this,"fielders",[]);U(this,"figures",{});U(this,"squareLegUmpire",null);U(this,"params",null);U(this,"action",Ad);U(this,"shotClip",Td("forward_defence"));U(this,"runupStart",-2.6);U(this,"runDistance",9);U(this,"veer",1);U(this,"bowlerDy",0);U(this,"strideOffset",new R);U(this,"batEdgeShift",0);U(this,"impactTime",.5);U(this,"keeperStandsUp",!1);U(this,"nsStartZ",0);U(this,"appealTr",1/0);U(this,"appealIntensity",.5);U(this,"bowlerSide",-1);U(this,"pA",new Float32Array(Zn));U(this,"pB",new Float32Array(Zn));U(this,"pC",new Float32Array(Zn));U(this,"tmp",new R);U(this,"tmp2",new R);U(this,"tmp3",new R);U(this,"model",null);U(this,"shadowsOn",!0);U(this,"lastReset",null);U(this,"keeperVisible",!0);U(this,"everyoneHidden",!1);this.scene=e,this.batKit=ec(16052970,15855590,1981023,1781586),this.fieldKit=ec(16052970,15855590,8003371,8003371),this.umpireKit=ec(13227750,2303791,2303791,15722968),[this.bowler,this.batsman,this.nonStriker,this.keeper]=this.createRigs(null),this.bakeFigures(),this.buildFielders(),this.poseIdle(),Gb().then(t=>{t&&this.useModel(t)})}createRigs(e){const t=new Br(this.lib,this.fieldKit,{skinIndex:2,model:e}),n=new Br(this.lib,this.batKit,{helmet:!0,pads:!0,gloves:"batting",bat:"grip",skinIndex:1,model:e}),i=new Br(this.lib,this.batKit,{helmet:!0,pads:!0,gloves:"batting",bat:"handR",skinIndex:3,model:e}),r=new Br(this.lib,this.fieldKit,{pads:!0,gloves:"keeping",cap:!0,skinIndex:0,model:e});n.headLock=[un[I.neck*3+1],un[I.neck*3+2],un[I.head*3+1],un[I.head*3+2]];for(const o of[t,n,i,r]){for(const a of[I.hips,I.spine,I.chest,I.neck,I.head])o.joints[a].rotation.order="YXZ";o.setShadows(this.shadowsOn),this.scene.add(o.root)}return[t,n,i,r]}useModel(e){this.model=e,Object.assign(ct,e.dims);for(const t of[this.bowler,this.batsman,this.nonStriker,this.keeper])this.scene.remove(t.root),t.body.geometry.dispose(),t.body.skeleton.dispose();[this.bowler,this.batsman,this.nonStriker,this.keeper]=this.createRigs(e),this.keeper.root.visible=this.keeperVisible,this.bakeFigures();for(const t of this.fielders)t.mesh.geometry=this.figures.stand.geometry,t.mesh.material=this.figures.stand.materials;if(this.squareLegUmpire){this.squareLegUmpire.geometry.dispose();const t=Qi(this.lib,this.umpireKit,Pd,{cap:!0,skinIndex:3,darkShoes:!0,model:e});this.squareLegUmpire.geometry=t.geometry,this.squareLegUmpire.material=t.materials}this.lastReset?this.resetForDelivery(...this.lastReset):this.poseIdle()}bakeFigures(){for(const t of Object.values(this.figures))t?.geometry.dispose();const e={cap:!0,skinIndex:2,model:this.model};this.figures={stand:Qi(this.lib,this.fieldKit,ja,e),walkA:Qi(this.lib,this.fieldKit,cp,e),walkB:Qi(this.lib,this.fieldKit,jM,e),crouch:Qi(this.lib,this.fieldKit,ZM,e),appeal:Qi(this.lib,this.fieldKit,JM,e)}}buildFielders(){for(let t=0;t<9;t++){const n=this.figures.stand,i=new Be(n.geometry,n.materials);i.castShadow=!1,this.scene.add(i),this.fielders.push({mesh:i,base:new R,dir:new R,slip:!1})}const e=Qi(this.lib,this.umpireKit,Pd,{cap:!0,skinIndex:3,darkShoes:!0,model:this.model});this.squareLegUmpire=new Be(e.geometry,e.materials),this.scene.add(this.squareLegUmpire)}setFigure(e,t){const n=this.figures[t];e.mesh.geometry!==n.geometry&&(e.mesh.geometry=n.geometry,e.mesh.material=n.materials)}setShadowQuality(e){this.shadowsOn=e;for(const t of[this.bowler,this.batsman,this.nonStriker,this.keeper])t.setShadows(e)}applyFormat(e){const t=(n,i,r,o,a,l,c)=>{n.shirt.color.setHex(i),n.trousers.color.setHex(r),n.trim.color.setHex(o),n.helmet.color.setHex(a),n.pad.color.setHex(l),n.glove.color.setHex(c)};e==="test"?(t(this.batKit,16052970,15855590,1981023,1781586,16777215,15987694),t(this.fieldKit,16052970,15855590,8003371,8003371,16777215,15328470)):(t(this.batKit,5944554,2051705,1456732,1456732,5210032,14150135),t(this.fieldKit,10165562,4853538,15909198,4853538,9056592,15784352))}poseIdle(){this.bowler.root.visible=!1,this.placeDefaultField(!0),this.batsman.mirrored=!1,this.batsman.root.position.set(.14,0,1),this.batsman.root.rotation.y=-Math.PI/2,this.batsman.applyPose(un),this.keeper.root.position.set(-.6,0,-16.5),this.keeper.applyPose(Cd),this.nonStriker.root.position.set(1.25,0,Ct-.9),this.nonStriker.root.rotation.y=Math.PI,this.nonStriker.applyPose(Ld)}placeDefaultField(e,t=1){const r=e?[[-1.9,-16.2,!0],[-3.1,-15.6,!0],[-4.3,-14.8,!0],[-8.5,-10.5,!0],[-24,2,!1],[-26,18,!1],[-12,34,!1],[12,33,!1],[26,2,!1]]:[[-1.2,-1.9,!0],[3,2.3,!0],[-15,1,!1],[-21,15,!1],[-10,30,!1],[10,30,!1],[21,15,!1],[38,-6,!1],[-30,-30,!1]];for(let o=0;o<this.fielders.length;o++){const a=this.fielders[o],[l,c,h]=r[o];a.base.set(l*t,0,c),a.slip=h,a.dir.set(0-a.base.x,0,1.2-a.base.z).normalize(),a.mesh.position.copy(a.base),a.mesh.rotation.y=Math.atan2(a.dir.x,a.dir.z),this.setFigure(a,h?"crouch":"stand")}this.squareLegUmpire&&(this.squareLegUmpire.position.set(22*t,0,1.3),this.squareLegUmpire.rotation.y=t>0?-Math.PI/2:Math.PI/2)}resetForDelivery(e,t,n){this.lastReset=[e,t,n],this.params=e,this.impactTime=t.impactTime,this.appealTr=1/0,this.runupStart=-n;const i=e.bowler.isSpinner;this.action=i?KM:Ad;const r=e.batsmanHand==="right"?1:-1,o=rS(e.bowler.name);this.bowler.setSkin(o%5),this.batsman.setSkin((e.seed>>>3)%5),this.nonStriker.setSkin((e.seed>>>7)%5);const a=this.bowler;a.root.visible=!0,a.mirrored=e.bowler.arm==="left",a.root.rotation.set(0,Math.PI,0),a.root.position.set(0,0,0),a.applyPose(this.action.releasePose);const l=a.bowlingWrist();a.jointWorld(l,0,-.08,.02,this.tmp),a.root.position.set(e.releasePos.x-this.tmp.x,0,e.releasePos.z-this.tmp.z),this.bowlerDy=Fn.clamp(e.releasePos.y-this.tmp.y,-.09,.09),this.veer=e.bowlingSide==="over"?1:-1,this.bowlerSide=a.root.position.x<0?-1:1,this.bowler.setOpacity(1),this.batsman.setOpacity(1),this.batsman.setMouth(0),this.action.run;const c=this.action.gatherT-this.runupStart;this.runDistance=this.action.runEndSpeed*c/1.5;const h=this.batsman;h.mirrored=e.batsmanHand==="left",h.root.rotation.set(0,r>0?-Math.PI/2:Math.PI/2,0),h.root.position.set(.14*r,0,1),this.shotClip=Td(e.shot),h.applyPose(GM(e.shot));const u=h.jointWorld(h.frontKnee(),0,0,0,this.tmp),d=h.jointWorld(h.frontAnkle(),0,0,0,this.tmp2),f=h.jointWorld(h.mirrored?I.hipR:I.hipL,0,0,0,this.tmp3);let p,v;if(t.impactPos.y<=u.y+.03){const _=Math.max(t.impactPos.y,d.y+.04),A=Fn.clamp((u.y-_)/Math.max(.05,u.y-d.y),-.1,.95);p=u.x+(d.x-u.x)*A,v=u.z+(d.z-u.z)*A}else{const _=Fn.clamp((t.impactPos.y-u.y)/Math.max(.05,f.y-u.y),0,.92);p=u.x+(f.x-u.x)*_,v=u.z+(f.z-u.z)*_}const m=t.impactPos.x-p,g=t.impactPos.z-(rt+.07)-v;this.strideOffset.set(m,0,g).applyAxisAngle(sS,-h.root.rotation.y),h.mirrored&&(this.strideOffset.x=-this.strideOffset.x),this.strideOffset.x=Fn.clamp(this.strideOffset.x,-.6,.6),this.strideOffset.z=Fn.clamp(this.strideOffset.z,-.55,.55),this.batEdgeShift=e.batFirst?-.15:e.batAfterPad?-.1:0,this.keeperStandsUp=i;const y=-r;i?this.keeper.root.position.set(y*.5,0,-.8):this.keeper.root.position.set(y*.65,0,-16.8),this.keeper.root.rotation.set(0,0,0);const x=e.releasePos.x>0?-1:1;this.nonStriker.root.position.set(x*1.25,0,Ct-.9),this.nonStriker.root.rotation.set(0,Math.PI,0),this.nsStartZ=0,this.placeDefaultField(!i,r),this.update(this.runupStart)}triggerAppeal(e,t){this.appealTr=e,this.appealIntensity=t}clearAppeal(){this.appealTr=1/0}update(e){this.params&&(this.updateBowler(e),this.updateBatsman(e),this.updateKeeper(e),this.updateNonStriker(e),this.updateFielders(e),this.everyoneHidden&&this.applyEveryoneHidden())}bowlerPose(e,t){const n=this.action,i=n.gatherT,r=i-n.blend,o=i-this.runupStart,a=c=>{const h=(c-this.runupStart)/o;if(h<=0)return n.gatherZ-this.runDistance;if(h<=1){const u=.5*h+.5*h*h;return n.gatherZ-this.runDistance+this.runDistance*u}return n.gatherZ+(c-i)*n.runEndSpeed};if(e<r){const c=Fn.clamp((e-this.runupStart)/o,0,1),h=Gt(c*5);Vl(a(e),n.run,h,Ed,t)}else if(e<i){Vl(a(e),n.run,1,Ed,this.pB),n.clip.sample(i,this.pC);const c=Gt((e-r)/n.blend);fi(this.pB,this.pC,c,t),t[Q.hipsPos+2]=a(e)}else n.clip.sample(Math.min(e,n.endT),t);const l=Gt((e-i)/.2)*(1-Gt((e-.15)/.3));if(t[Q.hipsPos+1]+=this.bowlerDy*l,e<-.35){const c=1.1*(1-Gt((e+.78)/.43)),h=-this.bowlerSide*c*(this.bowler.mirrored?-1:1);t[Q.hipsPos]+=h,t[Q.footL]+=h,t[Q.footR]+=h}if(e>0){const c=this.veer*.85*Gt(e/(n.endT*1.1));t[Q.hipsPos]+=c,t[Q.footL]+=c,t[Q.footR]+=c}if(e>this.appealTr){const c=Gt((e-this.appealTr)/.38);QM(t);const h=this.appealIntensity,u=this.pC;u.set(t);for(const f of[I.spine,I.chest])u[f*3]=-.04,u[f*3+1]=0,u[f*3+2]=0;u[I.hips*3]=.02,u[I.neck*3]=.02,u[I.head*3]=.02,u[I.shoulderR*3]=-.15-.25*(1-h),u[I.shoulderR*3+1]=0,u[I.shoulderR*3+2]=-2.98+.4*(1-h),u[I.elbowR*3]=-.1-.4*(1-h),u[I.elbowR*3+1]=0,u[I.elbowR*3+2]=0,u[I.shoulderL*3]=.05,u[I.shoulderL*3+1]=0,u[I.shoulderL*3+2]=.12,u[I.elbowL*3]=-.3,u[I.elbowL*3+1]=0,u[I.elbowL*3+2]=0,u[Q.hipsPos+1]=Math.max(u[Q.hipsPos+1],.95);const d=e-this.appealTr;u[Q.hipsPos+1]+=h>.6?Math.max(0,Math.sin(Math.min(1,d/.45)*Math.PI))*.08*h:0,fi(t,u,c,t)}return t}updateBowler(e){if(e<this.runupStart-.01){this.bowler.root.visible=!1;return}this.bowler.root.visible=!0,this.bowler.applyPose(this.bowlerPose(e,this.pA));const t=e-this.appealTr;this.bowler.setMouth(t>0?Math.min(1,t/.15)*(t<1.6?1:Math.max(0,1-(t-1.6)/.3)):0),this.keeper.setMouth(t>.05?Math.min(1,(t-.05)/.15)*(t<1.4?.9:0):0)}updateBatsman(e){const t=this.pA,n=e-this.impactTime;if(e<-.5){t.set(un);const i=Math.sin(e*2.2)*.006;t[Q.hipsPos+1]+=i}else e<0?fi(un,Or,Gt((e+.5)/.5),t):this.shotClip.sample(n,t);if(e>=0){const i=Gt((n+.3)/.22),r=this.strideOffset.x*i,o=this.strideOffset.z*i,l=this.params.shot==="back_defence"?1:.4;t[Q.hipsPos]+=r,t[Q.hipsPos+2]+=o,t[Q.footL]+=r,t[Q.footL+2]+=o,t[Q.footR]+=r*l,t[Q.footR+2]+=o*l,t[Q.batGrip]+=r,t[Q.batGrip+2]+=o+this.batEdgeShift*Gt((n+.25)/.2)}this.batsman.applyPose(t)}updateKeeper(e){const t=this.pA;if(this.keeperStandsUp){const n=Gt((e+.25)/.35);fi(lo,Rd,n,t)}else{const n=Gt((e+.7)/.55);fi(Cd,lo,n,t);const i=Gt((e-this.impactTime+.25)/.3);i>0&&fi(t,Rd,i*.8,t)}if(e>this.appealTr+.05){const n=Gt((e-this.appealTr-.05)/.35)*(.6+.4*this.appealIntensity);fi(t,YM,n,t)}this.keeper.applyPose(t)}updateNonStriker(e){const t=Gt((e+1.1)/1.45),n=this.nsStartZ+1.6*t,i=Math.sin(Math.PI*Fn.clamp((e+1.1)/1.45,0,1));Vl(n,qM,Math.min(1,i*1.6),Ld,this.pA),this.pA[I.shoulderR*3]=-.3,this.pA[I.elbowR*3]=-.35,this.nonStriker.applyPose(this.pA)}updateFielders(e){const t=Fn.clamp((e+1.4)/1.3,0,1),n=Gt(t)*1.6,i=t>0&&t<1,r=e>this.appealTr+.1;for(let o=0;o<this.fielders.length;o++){const a=this.fielders[o];if(a.slip){a.mesh.position.copy(a.base),this.setFigure(a,r?"appeal":"crouch");continue}a.mesh.position.copy(a.base).addScaledVector(a.dir,n),r&&o%2===0?this.setFigure(a,"appeal"):i?this.setFigure(a,Math.floor((e+10)*3.4+o)%2===0?"walkA":"walkB"):this.setFigure(a,"stand")}}getBallInHand(e){return this.bowler.jointWorld(this.bowler.bowlingWrist(),0,-.08,.02,e)}getKeeperEye(e,t){this.keeper.jointWorld(I.head,0,.11,.09,e),this.keeperStandsUp?t.set(e.x*.5,Math.max(.55,e.y*.6),Ct*.62):t.set(e.x*.3,1,5.5)}setBatsmanOpacity(e){this.batsman.setOpacity(e)}setEveryoneVisible(e){this.everyoneHidden=!e,this.applyEveryoneHidden()}applyEveryoneHidden(){const e=!this.everyoneHidden;this.bowler.root.visible=e,this.batsman.root.visible=e,this.nonStriker.root.visible=e,this.keeper.root.visible=e&&this.keeperVisible;for(const t of this.fielders)t.mesh.visible=e;this.squareLegUmpire&&(this.squareLegUmpire.visible=e)}setNonStrikerVisible(e){this.nonStriker.root.visible=e}setBowlerOpacity(e){this.bowler.setOpacity(e)}getBowlerChest(e){return this.bowler.jointWorld(I.chest,0,.1,0,e)}getStrikerCentre(e){return this.batsman.jointWorld(I.hips,0,.2,0,e)}get deliverySide(){return this.bowlerSide}get bowlerVisible(){return this.bowler.root.visible}setKeeperVisible(e){this.keeperVisible=e,this.keeper.root.visible=e}getLegSign(){return this.params?.batsmanHand==="left"?-1:1}get keeperUp(){return this.keeperStandsUp}}function aS(s,e){const t=document.createElement("canvas");t.width=64,t.height=64;const n=t.getContext("2d");n.fillStyle="rgba(15,23,42,0.85)",n.beginPath(),n.arc(32,32,28,0,Math.PI*2),n.fill(),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.fillStyle="#fff",n.font="bold 34px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,32,34);const i=new vo(t);i.colorSpace=St;const r=new Aa(new Ea({map:i,depthTest:!1,transparent:!0}));return r.scale.set(.16,.16,1),r.renderOrder=5,r}const oc=rt*.95,lS=2278750,cS=15680580,hS=16096779;function ac(s){return s==="in_line"||s==="hitting"||s==="full_toss"?lS:s==="umpires_call"?hS:cS}class uS{constructor(e){U(this,"group",new rn);U(this,"scene");U(this,"actual",null);U(this,"predicted",null);U(this,"pitchMarker",null);U(this,"impactMarker",null);U(this,"stumpsBall",null);U(this,"bounceT",0);U(this,"impactT",0);U(this,"endT",0);this.scene=e,this.group.visible=!1,this.scene.add(this.group)}show(e,t,n){this.clear(),this.group.visible=!0,this.buildBands(n);const i=[];for(const m of e.samples)m.t<=e.impactTime+1e-4&&i.push(new R(m.pos.x,m.pos.y,m.pos.z));i.push(new R(e.impactPos.x,e.impactPos.y,e.impactPos.z));const r=e.naturalSamples,o=m=>{if(r.length===0)return 0;for(let g=1;g<r.length;g++){const y=r[g-1].pos,x=r[g].pos;if((y.z-m)*(x.z-m)<=0){const _=(m-y.z)/(x.z-y.z||1);return y.x+(x.x-y.x)*_}}return r[r.length-1].pos.x},a=new Re(16777215),l=new Re(3718648),c=new Re(1920728),h=new Re;this.actual=this.buildTube(i,oc,m=>{const g=Math.abs(m.x-o(m.z));return g<.1?h.copy(a).lerp(l,Math.max(0,(g-.02)/.08)):h.copy(l).lerp(c,Math.min(1,(g-.1)/.15))},1);const u=r.map(m=>new R(m.pos.x,m.pos.y,m.pos.z));if(u.length>=2){const m=new mt().setFromPoints(u),g=new aM({color:14870768,dashSize:.22,gapSize:.16,transparent:!0,opacity:.8}),y=new so(m,g);y.computeLineDistances(),this.group.add(y)}const d=e.predictedSamples.map(m=>new R(m.pos.x,m.pos.y,m.pos.z)),f=new Re(3900150);if(this.predicted=d.length>=2?this.buildTube(d,oc,()=>f,.8):null,this.pitchMarker=null,e.bouncePos){const m=new Be(new Xt(rt*1.6,rt*1.6,.006,20),new Rt({color:ac(t.pitching)}));m.position.set(e.bouncePos.x,.012,e.bouncePos.z),this.group.add(m),this.pitchMarker=m,this.bounceT=e.bounceTime??0}const p=new Be(new Nt(rt*1.25,14,10),new Rt({color:ac(t.impact)}));p.position.set(e.impactPos.x,e.impactPos.y,e.impactPos.z),this.group.add(p),this.impactMarker=p,this.impactT=e.impactTime;const v=new Be(new Nt(rt*1.15,18,14),new Rt({color:ac(t.wickets),transparent:!0,opacity:.75}));v.position.set(e.stumpsPos.x,e.stumpsPos.y,0),this.group.add(v),this.stumpsBall=v,this.endT=e.predictedSamples.length?e.predictedSamples[e.predictedSamples.length-1].t:e.impactTime,this.setProgress(0,99)}buildTube(e,t,n,i){const r=[];for(const v of e)(!r.length||r[r.length-1].distanceToSquared(v)>1e-6)&&r.push(v);r.length<2&&r.push(r[0].clone().add(new R(0,0,-.01)));const o=new _o(r,!1,"centripetal"),a=Math.min(400,Math.max(8,Math.round(o.getLength()*14))),l=14,c=new or(o,a,t,l,!1),h=c.attributes.position,u=new Float32Array(h.count*3),d=new Float32Array(a+1),f=new R;for(let v=0;v<=a;v++){o.getPointAt(v/a,f),d[v]=f.z;const m=n(f);for(let g=0;g<=l;g++){const y=v*(l+1)+g;u[y*3]=m.r,u[y*3+1]=m.g,u[y*3+2]=m.b}}c.setAttribute("color",new Pt(u,3));const p=new Be(c,new st({vertexColors:!0,roughness:.45,metalness:.05,emissive:2236962,transparent:i<1,opacity:i,depthWrite:i>=.85}));return p.renderOrder=2,this.group.add(p),{mesh:p,ringZ:d,segs:a,radial:l}}setProgress(e,t){const n=(i,r)=>{if(!i)return;let o=0;for(;o<i.segs&&i.ringZ[o+1]>=r;)o++;i.mesh.geometry.setDrawRange(0,o*i.radial*6)};n(this.actual,e<=this.impactT?t:-1e9),n(this.predicted,e<=this.impactT?1e9:t),this.pitchMarker&&(this.pitchMarker.visible=e>=this.bounceT),this.impactMarker&&(this.impactMarker.visible=e>=this.impactT),this.stumpsBall&&(this.stumpsBall.visible=e>=this.endT-.001)}buildBands(e){const t=new Rt({color:3718648,transparent:!0,opacity:.24,depthWrite:!1}),n=new Be(new Vn(Ze*2,Ct),t);n.rotation.x=-Math.PI/2,n.position.set(0,.015,Ct/2),this.group.add(n);const i=e==="right"?-1:1,r=new Be(new Vn(1.1,Ct),new Rt({color:6333946,transparent:!0,opacity:.08,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(i*(Ze+.55),.014,Ct/2),this.group.add(r);const o=new Be(new Vn(1.1,Ct),new Rt({color:16281969,transparent:!0,opacity:.08,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(-i*(Ze+.55),.014,Ct/2),this.group.add(o)}showOver(e,t){this.clear(),this.group.visible=!0,this.buildBands(t),this.actual=null,this.predicted=null;for(const n of e){const i=n.samples.map(l=>new R(l.pos.x,l.pos.y,l.pos.z));if(i.length<2)continue;const r=new Re(n.color);this.buildTube(i,oc*.8,()=>r,.92);const o=i[i.length-1],a=aS(n.label,n.color);a.position.set(o.x,o.y+.22,o.z+.05),this.group.add(a);for(let l=1;l<n.samples.length;l++)if(n.samples[l].vel.y>0&&n.samples[l-1].vel.y<=0){const c=new Be(new Xt(rt*1.4,rt*1.4,.006,18),new Rt({color:r}));c.position.set(n.samples[l].pos.x,.012,n.samples[l].pos.z),this.group.add(c);break}}}get endTime(){return this.endT}hide(){this.group.visible=!1,this.clear()}clear(){for(;this.group.children.length>0;){const e=this.group.children[0];this.group.remove(e),e instanceof Aa?(e.material.map?.dispose(),e.material.dispose()):(e instanceof Be||e instanceof so)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}}}const It=Ct/2,ua=1.12,Ni=3.05,Ua=-2.3,ch=Ct+2.3;function co(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Gn(s,e=!0){const t=new vo(s);return e&&(t.colorSpace=St),t.anisotropy=4,t}function dS(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),i=co(7),r=h=>{const u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=i();return(d,f)=>{const p=d/256*h,v=f/256*h,m=Math.floor(p),g=Math.floor(v),y=p-m,x=v-g,_=y*y*(3-2*y),A=x*x*(3-2*x),w=(S,M)=>u[(M%h+h)%h*h+(S%h+h)%h],T=w(m,g)+(w(m+1,g)-w(m,g))*_,P=w(m,g+1)+(w(m+1,g+1)-w(m,g+1))*_;return T+(P-T)*A}},o=r(8),a=r(32),l=r(128);for(let h=0;h<256;h++)for(let u=0;u<256;u++){const d=o(u,h),f=a(u,h),p=l(u,h),v=(h*256+u)*4;n.data[v]=Math.round((p*.55+f*.3+i()*.15)*255),n.data[v+1]=Math.round((d*.7+f*.3)*255),n.data[v+2]=Math.round(f*255),n.data[v+3]=255}t.putImageData(n,0,0);const c=Gn(e,!1);return c.wrapS=xn,c.wrapT=xn,c}function fS(s){const n=document.createElement("canvas");n.width=512,n.height=2048;const i=n.getContext("2d"),r=co(s.length*977+13),o=ch-Ua,a=_=>(_-Ua)/o*2048,l=_=>(_+Ni/2)/Ni*512,c=512/Ni,h={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#d2bc8a"};i.fillStyle=h[s],i.fillRect(0,0,512,2048);for(let _=0;_<60;_++){const A=r()*512,w=r()*2048,T=40+r()*140,P=i.createRadialGradient(A,w,0,A,w,T),S=r()<.5;P.addColorStop(0,S?"rgba(90,70,40,0.10)":"rgba(255,245,215,0.10)"),P.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=P,i.fillRect(A-T,w-T,T*2,T*2)}const u=s==="dusty"?26e3:18e3;for(let _=0;_<u;_++){const A=r()*512,w=r()*2048,T=r();i.fillStyle=T<.5?`rgba(80,60,35,${.08+r()*.12})`:`rgba(255,248,225,${.06+r()*.1})`,i.fillRect(A,w,1+r()*1.5,1+r()*2.5)}const d=s==="green"?26e3:s==="bouncy"?9e3:s==="flat"?3500:900;for(let _=0;_<d;_++){const A=r()*512,w=r()*2048,T=90+Math.floor(r()*70);i.strokeStyle=`rgba(${50+Math.floor(r()*40)},${T},${30+Math.floor(r()*25)},${s==="green"?.55:.35})`,i.lineWidth=1,i.beginPath(),i.moveTo(A,w),i.lineTo(A+(r()-.5)*2,w+3+r()*6),i.stroke()}const f=s==="dusty"?140:s==="flat"?30:s==="bouncy"?18:6;i.lineCap="round";for(let _=0;_<f;_++){let A=r()*512,w=r()*2048;i.strokeStyle=`rgba(70,50,30,${s==="dusty"?.5:.3})`,i.lineWidth=s==="dusty"?1.6:1.1,i.beginPath(),i.moveTo(A,w);const T=4+Math.floor(r()*8);for(let P=0;P<T;P++)A+=(r()-.5)*26,w+=(r()-.5)*40,i.lineTo(A,w);i.stroke()}if(s==="bouncy"){const _=i.createLinearGradient(0,0,512,0);_.addColorStop(0,"rgba(255,255,255,0)"),_.addColorStop(.5,"rgba(255,252,240,0.18)"),_.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=_,i.fillRect(0,0,512,2048)}const p=(_,A,w,T,P)=>{const S=i.createRadialGradient(l(_),a(A),0,l(_),a(A),Math.max(w,T)*c);S.addColorStop(0,`rgba(110,82,48,${P})`),S.addColorStop(1,"rgba(110,82,48,0)"),i.save(),i.translate(l(_),a(A)),i.scale(w/Math.max(w,T),T/Math.max(w,T)*(2048/o/c)),i.translate(-l(_),-a(A)),i.fillStyle=S,i.beginPath(),i.arc(l(_),a(A),Math.max(w,T)*c,0,Math.PI*2),i.fill(),i.restore()},v=s==="dusty"?.55:.28;for(const _ of[0,Ct]){const A=_===0?1:-1;p(.05,_+A*1.2,.35,.35,.3),p(-.55,_+A*1,.35,.6,v),p(.55,_+A*1,.35,.6,v),p(-.85,_+A*2.6,.32,1.2,v*.8),p(.85,_+A*2.6,.32,1.2,v*.8)}p(0,4.5,.6,2.2,.12),p(0,Ct-4.5,.6,2.2,.12);for(let _=0;_<26;_++){const A=2.5+r()*5,w=(r()-.5)*.9;i.fillStyle="rgba(80,58,34,0.35)",i.beginPath(),i.ellipse(l(w),a(A),3,5,0,0,Math.PI*2),i.fill()}const m=i.createLinearGradient(0,0,14,0);m.addColorStop(0,"rgba(90,120,60,0.55)"),m.addColorStop(1,"rgba(90,120,60,0)"),i.fillStyle=m,i.fillRect(0,0,14,2048),i.save(),i.translate(512,0),i.scale(-1,1),i.fillRect(0,0,14,2048),i.restore(),i.fillStyle="rgba(250,250,246,0.95)";const g=.05,y=(_,A,w)=>{const T=a(w),P=Math.max(3,g*(2048/o));i.fillRect(l(_),T-P/2,l(A)-l(_),P)},x=(_,A,w)=>{const T=Math.max(3,g*c),P=a(Math.min(A,w)),S=a(Math.max(A,w));i.fillRect(l(_)-T/2,P,T,S-P)};for(const _ of[0,Ct]){const A=_===0?1:-1;y(-To,To,_),y(-Ni/2,Ni/2,_+A*fa),x(-To,_+A*fa,_-A*1.22),x(To,_+A*fa,_-A*1.22)}return Gn(n)}function pS(s){const n=document.createElement("canvas");n.width=1024,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,1024,256);const r=co(s==="overcast"?99:42);if(s==="night"){for(let l=0;l<500;l++){const c=r()*.8+.1;i.fillStyle=`rgba(255,255,255,${c*.7})`,i.fillRect(r()*1024,r()*256*.75,1,1)}return Gn(n)}const o=s==="overcast"?900:260;for(let l=0;l<o;l++){const c=r()*1024,h=Math.pow(r(),.8),u=20+h*(256*.82),d=(s==="overcast"?26:14)+r()*(s==="overcast"?60:34)*(.4+h),f=i.createRadialGradient(c,u,0,c,u,d),p=s==="overcast"?150+Math.floor(r()*60):235+Math.floor(r()*20),v=s==="overcast"?.22:.18+r()*.12;if(f.addColorStop(0,`rgba(${p},${p},${p+4},${v})`),f.addColorStop(1,`rgba(${p},${p},${p},0)`),i.fillStyle=f,!(s==="day"&&r()<.7&&l%6!==0)&&(i.fillRect(c-d,u-d,d*2,d*2),s==="day"))for(let m=0;m<7;m++){const g=c+(r()-.5)*d*2.4,y=u+(r()-.6)*d*.6,x=d*(.5+r()*.6),_=i.createRadialGradient(g,y,0,g,y,x);_.addColorStop(0,`rgba(255,255,255,${.35+r()*.2})`),_.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=_,i.fillRect(g-x,y-x,x*2,x*2)}}const a=Gn(n);return a.wrapS=xn,a}const qd=[{name:"KESTREL BATS",bg:"#0f3d7a",fg:"#ffffff",accent:"#ffcc33"},{name:"SUNPEAK COLA",bg:"#c8102e",fg:"#fff6e0",accent:"#ffd166"},{name:"ORBITEL",bg:"#101820",fg:"#5eead4",accent:"#5eead4"},{name:"MAPLEFIELD BANK",bg:"#0b6e4f",fg:"#ffffff",accent:"#a7f3d0"},{name:"NOVA TYRES",bg:"#f2a900",fg:"#1a1a1a",accent:"#1a1a1a"},{name:"BLUEFIN AIR",bg:"#1b4f9c",fg:"#e0f2fe",accent:"#7dd3fc"},{name:"HOWZAT ARENA",bg:"#1d1d2b",fg:"#fbbf24",accent:"#f472b6"},{name:"TERRA CHAI",bg:"#7c2d12",fg:"#fde68a",accent:"#fde68a"}];function $d(){const s=document.createElement("canvas");s.width=2048,s.height=64;const e=s.getContext("2d"),t=s.width/qd.length;return qd.forEach((n,i)=>{const r=i*t,o=e.createLinearGradient(0,0,0,64);o.addColorStop(0,n.bg),o.addColorStop(1,mS(n.bg,.75)),e.fillStyle=o,e.fillRect(r,0,t,64),e.fillStyle=n.accent,e.fillRect(r+8,10,8,44),e.fillStyle=n.fg,e.font='bold 34px "Arial Black", Arial, sans-serif',e.textBaseline="middle",e.textAlign="center",e.fillText(n.name,r+t/2+6,34,t-36)}),Gn(s)}function mS(s,e){return`#${new Re(s).multiplyScalar(e).getHexString()}`}function gS(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");e.fillStyle="#3a4250",e.fillRect(0,0,64,64);for(let n=0;n<4;n++){const i=n*16;e.fillStyle="#2a303b",e.fillRect(0,i,64,5),e.fillStyle=n%2===0?"#5b6b85":"#56657d";for(let r=0;r<8;r++)e.fillRect(r*8+1,i+6,6,8)}const t=Gn(s);return t.wrapS=xn,t.wrapT=xn,t}function vS(){const t=document.createElement("canvas");t.width=512,t.height=256;const n=t.getContext("2d"),i=["#e11d48","#2563eb","#f8fafc","#facc15","#16a34a","#f97316","#7c3aed","#0ea5e9"],r=["#f0c6a0","#c98e63","#8d5a38","#e0ac80","#5f3b24","#b97c52","#f3d2b0","#7a4a2e"],o=["#1b1512","#3b2a1e","#0f0d0c","#6b4a2b","#1b1512","#d6b370","#2b1d14","#111"];for(let l=0;l<2;l++)for(let c=0;c<8;c++){const h=c*64,u=l*128,d=h+64/2,f=l===1,p=u+(f?22:36);n.fillStyle=i[c],n.beginPath(),n.moveTo(d-17,p+30),n.quadraticCurveTo(d-19,p+70,d-15,p+92),n.lineTo(d+15,p+92),n.quadraticCurveTo(d+19,p+70,d+17,p+30),n.quadraticCurveTo(d,p+22,d-17,p+30),n.fill(),n.strokeStyle=i[c],n.lineWidth=9,n.lineCap="round",n.beginPath(),f?(n.moveTo(d-14,p+34),n.lineTo(d-24,p+6),n.lineTo(d-22,p-14),n.moveTo(d+14,p+34),n.lineTo(d+24,p+6),n.lineTo(d+22,p-14)):(n.moveTo(d-15,p+34),n.lineTo(d-19,p+62),n.lineTo(d-10,p+74),n.moveTo(d+15,p+34),n.lineTo(d+19,p+62),n.lineTo(d+10,p+74)),n.stroke(),n.fillStyle=r[c],n.beginPath(),f?(n.arc(d-22,p-17,5,0,Math.PI*2),n.arc(d+22,p-17,5,0,Math.PI*2)):(n.arc(d-9,p+75,4.5,0,Math.PI*2),n.arc(d+9,p+75,4.5,0,Math.PI*2)),n.fill(),n.fillRect(d-4,p+18,8,10),n.beginPath(),n.ellipse(d,p+8,11,13,0,0,Math.PI*2),n.fill(),n.fillStyle=o[c],n.beginPath(),n.ellipse(d,p+1,11.5,7.5,0,Math.PI,Math.PI*2),n.fill(),(c===2||c===6)&&(n.fillStyle=c===2?"#1d4ed8":"#dc2626",n.fillRect(d-12,p-6,24,6),n.fillRect(d-2,p-2,16,4)),f&&(c===1||c===5)&&(n.fillStyle="#e5e7eb",n.fillRect(d+21,u+2,2,22),n.fillStyle=c===1?"#f59e0b":"#10b981",n.fillRect(d+23,u+2,18,12)),f&&(n.fillStyle="#334155",n.fillRect(d-13,p+90,11,16),n.fillRect(d+2,p+90,11,16))}const a=Gn(t);return a.generateMipmaps=!0,a}const _S=`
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
`,xS=`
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
`;class yS{constructor(e){U(this,"scene");U(this,"pitchMesh");U(this,"outfieldMat");U(this,"sightscreenMat",new st({color:16053492,roughness:.9}));U(this,"hemiLight");U(this,"sunLight");U(this,"fillLight");U(this,"skyMat");U(this,"cloudMat");U(this,"floodHeadMat",new st({color:14410990,roughness:.4,emissive:0}));U(this,"floodGlows",[]);U(this,"noiseTex",dS());U(this,"skyTextures",{});U(this,"appliedPitch",null);U(this,"appliedConditions",null);U(this,"crowdMesh",null);U(this,"crowdMat");U(this,"seatSlots",[]);U(this,"crowdSurgeUntil",0);U(this,"crowdSurgeStart",0);U(this,"waveStart",-1e9);U(this,"nextWaveAt",25e3);U(this,"scoreCanvas",document.createElement("canvas"));U(this,"scoreTex");U(this,"lastScoreText","");U(this,"strikerStumps",[]);U(this,"strikerBails",[]);U(this,"stumpTilt",[0,0,0]);U(this,"stumpTiltTarget",[0,0,0]);U(this,"stumpLean",[0,0,0]);U(this,"dustGroup",new rn);U(this,"dustSprites",[]);U(this,"dustMat");U(this,"dustTime",-1);U(this,"pitchMark");this.scene=e,this.crowdMat=new Jn({uniforms:Uf.merge([pe.fog,{uMap:{value:vS()},uTime:{value:0},uSurge:{value:0},uWaveAngle:{value:0},uWaveOn:{value:0},uLight:{value:1},uDesat:{value:.35}}]),vertexShader:_S,fragmentShader:xS,fog:!0}),this.scoreCanvas.width=512,this.scoreCanvas.height=256,this.scoreTex=Gn(this.scoreCanvas);const t=(()=>{const i=document.createElement("canvas");i.width=64,i.height=64;const r=i.getContext("2d"),o=r.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"rgba(255,255,255,0.9)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,64,64),Gn(i)})();this.dustMat=new Ea({map:t,color:14271642,transparent:!0,depthWrite:!1});const n=new Rt({color:5914918,transparent:!0,opacity:.45,depthWrite:!1});this.pitchMark=new Be(new Wr(.05,14),n),this.pitchMark.rotation.x=-Math.PI/2,this.pitchMark.scale.set(1,1.6,1),this.pitchMark.visible=!1,this.scene.add(this.pitchMark),this.buildSky(),this.buildLights(),this.buildGround(),this.buildStumps(),this.buildStands(),this.buildBoundary(),this.buildFloodlights(),this.buildScreens(),this.buildDustPuff(),this.updateScoreboard("1.0",0,null)}buildSky(){this.skyMat=new Jn({uniforms:{uTop:{value:new Re(4163281)},uHorizon:{value:new Re(13625077)},uSunDir:{value:new R(.4,.6,.5).normalize()},uSunColor:{value:new Re(16773584)},uSunAmt:{value:1}},vertexShader:`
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
        }`,side:Jt,depthWrite:!1});const e=new Be(new Nt(500,32,16),this.skyMat);e.position.set(0,0,It),e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e),this.cloudMat=new Rt({transparent:!0,depthWrite:!1,fog:!1,side:Jt});const t=new Be(new Xt(420,420,230,48,1,!0),this.cloudMat);t.position.set(0,120,It),t.renderOrder=-9,t.frustumCulled=!1,this.scene.add(t)}buildLights(){this.hemiLight=new bM(14478591,4877114,1.1),this.scene.add(this.hemiLight),this.sunLight=new rh(16773852,2.6),this.sunLight.position.set(26,42,It+24),this.sunLight.target.position.set(0,0,6),this.scene.add(this.sunLight.target),this.sunLight.shadow.mapSize.set(2048,2048);const e=this.sunLight.shadow.camera;e.near=10,e.far=120,e.left=-21,e.right=21,e.top=26,e.bottom=-26,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.025,this.sunLight.shadow.radius=3,this.scene.add(this.sunLight),this.fillLight=new rh(15266047,0),this.fillLight.position.set(-30,40,It-30),this.fillLight.target.position.set(0,0,6),this.scene.add(this.fillLight.target),this.fillLight.shadow.mapSize.set(1024,1024);const t=this.fillLight.shadow.camera;t.near=10,t.far=120,t.left=-18,t.right=18,t.top=22,t.bottom=-22,this.fillLight.shadow.bias=-5e-4,this.fillLight.shadow.normalBias=.03,this.scene.add(this.fillLight)}setShadowMapSize(e){this.sunLight.shadow.mapSize.x!==e&&(this.sunLight.shadow.mapSize.set(e,e),this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null)}buildGround(){this.outfieldMat=new st({color:4033082,roughness:.92,metalness:0});const e=this.noiseTex;this.outfieldMat.onBeforeCompile=f=>{f.uniforms.uNoise={value:e},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGPos;
uniform sampler2D uNoise;`).replace("#include <map_fragment>",`
          vec2 gp = vGPos.xz;
          float stripe = smoothstep(0.42, 0.5, fract(gp.x / 8.0)) - smoothstep(0.92, 1.0, fract(gp.x / 8.0));
          float cross = smoothstep(0.45, 0.5, fract((gp.y - ${It.toFixed(2)}) / 16.0)) * 0.25;
          vec3 n1 = texture2D(uNoise, gp * 0.31).rgb;
          vec3 n2 = texture2D(uNoise, gp * 0.021).rgb;
          float shade = mix(0.86, 1.08, clamp(stripe + cross * 0.2, 0.0, 1.0));
          shade *= 0.86 + 0.28 * n1.r;
          shade *= 0.9 + 0.2 * n2.g;
          diffuseColor.rgb *= shade;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 1.0, 0.82), (n2.b - 0.45) * 0.35);
          // the square: slightly drier, closer-mown grass around the pitch
          float sq = (1.0 - smoothstep(9.0, 12.0, abs(gp.x))) * (1.0 - smoothstep(12.0, 15.0, abs(gp.y - ${It.toFixed(2)})));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.04, 0.86), sq * 0.45);
          `)};const t=new Be(new Wr(80,72),this.outfieldMat);t.rotation.x=-Math.PI/2,t.scale.set(1,ua,1),t.position.set(0,0,It),t.receiveShadow=!0,this.scene.add(t);const n=new st({roughness:.92,metalness:0});this.pitchMesh=new Be(new Vn(Ni,ch-Ua),n),this.pitchMesh.rotation.x=-Math.PI/2,this.pitchMesh.position.set(0,.004,(Ua+ch)/2),this.pitchMesh.receiveShadow=!0,this.scene.add(this.pitchMesh);const i=[],r=3.66/2-Ni/2;for(const f of[0,Ct]){const p=f===0?1:-1;for(const v of[-1,1]){const m=new Vn(r,.05);m.rotateX(-Math.PI/2),m.translate(v*(Ni/2+r/2),.006,f+p*fa),i.push(m)}}const o=new Be(Rn(i),new Rt({color:16119280}));this.scene.add(o);const a=new Wr(.18,10);a.rotateX(-Math.PI/2);const l=72,c=new eh(a,new Rt({color:15921902}),l),h=new ze;let u=0;const d=27.4;for(let f=0;f<l;f++){const p=f/l*Math.PI*2,v=Math.cos(p)*d;let m=Math.sin(p)*d;m+=m>0?Ct:0,h.makeTranslation(v,.012,m),c.setMatrixAt(u++,h)}c.instanceMatrix.needsUpdate=!0,this.scene.add(c)}buildStumps(){const e=new Xt(ds,ds,Yn,12),t=new st({color:15852221,roughness:.45}),n=new Wt(.0105,Ze-.03,2,8);n.rotateZ(Math.PI/2);const i=new st({color:14201447,roughness:.45});for(const r of[0,Ct]){for(const o of[-Ze+ds,0,Ze-ds]){const a=new rn;a.position.set(o,0,r);const l=new Be(e,t);l.position.y=Yn/2,l.castShadow=!0,a.add(l),this.scene.add(a),r===0&&this.strikerStumps.push(a)}for(const o of[-Ze/2,Ze/2]){const a=new Be(n,i);a.position.set(o,Yn+.012,r),a.castShadow=!0,this.scene.add(a),r===0&&this.strikerBails.push({mesh:a,home:a.position.clone(),vel:new R,spin:new R,flying:!1})}}}oval(e,t,n,i=0){return n.set(Math.sin(e)*t,i,It+Math.cos(e)*t*ua)}buildStands(){const e=gS(),t=96,n=[{r0:77,r1:97,y0:1.2,y1:14,rows:24},{r0:99,r1:116,y0:17,y1:31,rows:20}],i=new Yi({map:e}),r=new Yi({color:2765117}),o=new Yi({color:14015459,side:dn}),a=new R;for(const p of n){const v=[],m=[],g=[];for(let w=0;w<=t;w++){const T=w/t*Math.PI*2;this.oval(T,p.r0,a,p.y0),v.push(a.x,a.y,a.z),m.push(w/t*220,0),this.oval(T,p.r1,a,p.y1),v.push(a.x,a.y,a.z),m.push(w/t*220,p.rows/4)}for(let w=0;w<t;w++){const T=w*2;g.push(T,T+1,T+2,T+1,T+3,T+2)}const y=new mt;y.setAttribute("position",new Ke(v,3)),y.setAttribute("uv",new Ke(m,2)),y.setIndex(g),y.computeVertexNormals();const x=new Be(y,i);this.scene.add(x);const _=new Be(this.ovalBand(p.r0-.05,p.y0-(p===n[0]?1.2:2.6),p.y0,t),r);this.scene.add(_);const A=co(p.r0|0);for(let w=0;w<p.rows;w++){const T=(w+.5)/p.rows,P=p.r0+(p.r1-p.r0)*T,S=p.y0+(p.y1-p.y0)*T+.15,M=2*Math.PI*P*1.06,D=Math.floor(M/.62);for(let F=0;F<D;F++){const N=F/D*Math.PI*2+w%2*.004;Math.min(Math.abs(Math.atan2(Math.sin(N),Math.cos(N))),Math.abs(Math.atan2(Math.sin(N-Math.PI),Math.cos(N-Math.PI))))<.09||A()<.08||(this.oval(N,P,a,S),this.seatSlots.push({x:a.x,y:a.y,z:a.z,ang:N}))}}}const l=$d();l.wrapS=xn,l.repeat.set(6,1);const c=new Be(this.ovalBand(98.2,14.4,16.6,t,!0),new Rt({map:l,side:dn,color:12895428}));this.scene.add(c),this.scene.add(new Be(this.ovalBand(117,30,36,t),r));const h=[],u=[];for(let p=0;p<=t;p++){const v=p/t*Math.PI*2;this.oval(v,121,a,37.5),h.push(a.x,a.y,a.z),this.oval(v,92,a,41),h.push(a.x,a.y,a.z)}for(let p=0;p<t;p++){const v=p*2;u.push(v,v+1,v+2,v+1,v+3,v+2)}const d=new mt;d.setAttribute("position",new Ke(h,3)),d.setIndex(u),d.computeVertexNormals(),this.scene.add(new Be(d,o));const f=[];for(let p=0;p<32;p++){const v=p/32*Math.PI*2+.05;this.oval(v,118.5,a,0);const m=new Xt(.45,.6,40,6);m.translate(a.x,20,a.z),f.push(m)}this.scene.add(new Be(Rn(f),r))}ovalBand(e,t,n,i,r=!1){const o=[],a=[],l=[],c=new R;for(let u=0;u<=i;u++){const d=u/i*Math.PI*2;this.oval(d,e,c,t),o.push(c.x,c.y,c.z),this.oval(d,e,c,n),o.push(c.x,c.y,c.z),r?a.push(1-u/i,0,1-u/i,1):a.push(0,0,0,1)}for(let u=0;u<i;u++){const d=u*2;l.push(d,d+1,d+2,d+1,d+3,d+2)}const h=new mt;return h.setAttribute("position",new Ke(o,3)),h.setAttribute("uv",new Ke(a,2)),h.setIndex(l),h.computeVertexNormals(),h}buildBoundary(){const e=new Be(new yo(63,.09,6,160),new st({color:16316658,roughness:.7}));e.rotation.x=Math.PI/2,e.scale.set(1,ua,1),e.position.set(0,.09,It),this.scene.add(e);const t=$d();t.wrapS=xn,t.repeat.set(9,1);const n=new Be(this.ovalBand(66.5,0,.95,160,!0),new Rt({map:t,side:dn,color:12895428}));this.scene.add(n);const i=new Be(this.ovalBand(66.9,0,1.05,80),new Yi({color:1777447}));this.scene.add(i);for(const r of[-1,1]){const o=new rn,a=new Be(new An(18,7.5,.35),this.sightscreenMat);a.position.y=4.4,o.add(a);const l=new Yi({color:3817288});for(const c of[-7,0,7]){const h=new Be(new An(.25,.8,.25),l);h.position.set(c,.4,0),o.add(h)}o.position.set(0,0,It+r*73*ua),this.scene.add(o)}}buildFloodlights(){const e=new Yi({color:8095124}),t=(()=>{const a=document.createElement("canvas");a.width=128,a.height=128;const l=a.getContext("2d"),c=l.createRadialGradient(64,64,0,64,64,64);return c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.2,"rgba(255,250,235,0.55)"),c.addColorStop(1,"rgba(255,240,210,0)"),l.fillStyle=c,l.fillRect(0,0,128,128),Gn(a)})(),n=(()=>{const a=document.createElement("canvas");a.width=128,a.height=64;const l=a.getContext("2d");l.fillStyle="#3b4250",l.fillRect(0,0,128,64);for(let c=0;c<4;c++)for(let h=0;h<8;h++)l.fillStyle="#f8fafc",l.beginPath(),l.arc(8+h*16,8+c*16,6,0,Math.PI*2),l.fill();return Gn(a)})();this.floodHeadMat.map=n,this.floodHeadMat.emissiveMap=n;const i=[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75],r=new R,o=[];for(const a of i){this.oval(a,128,r);const l=new Xt(.7,1.5,62,8);l.translate(r.x,31,r.z),o.push(l);const c=new Be(new An(12,6,.8),this.floodHeadMat);c.position.set(r.x,63,r.z),c.lookAt(0,0,It),c.rotateX(-.12),this.scene.add(c);const h=new Aa(new Ea({map:t,color:16774885,transparent:!0,depthWrite:!1,blending:fc,fog:!1}));h.position.set(r.x*.985,63,It+(r.z-It)*.985),h.scale.set(34,34,1),h.visible=!1,this.scene.add(h),this.floodGlows.push(h)}this.scene.add(new Be(Rn(o),e))}buildScreens(){const e=new Be(new An(30,15.5,1.2),new Yi({color:1382431})),t=new Be(new Vn(28,14),new Rt({map:this.scoreTex,fog:!1}));t.position.z=.62;const n=new rn;n.add(e,t),n.position.set(-34,33,It-112),n.lookAt(0,8,It),this.scene.add(n)}updateScoreboard(e,t,n,i=null){const r=n===null?"--":`${n.toFixed(1)}s`,o=i===null?"--":`${i.toFixed(1)} km/h`,a=`${e}|${t}|${r}|${o}`;if(a===this.lastScoreText)return;this.lastScoreText=a;const l=this.scoreCanvas.getContext("2d"),c=512,h=256,u=l.createLinearGradient(0,0,0,h);u.addColorStop(0,"#0b1730"),u.addColorStop(1,"#050a16"),l.fillStyle=u,l.fillRect(0,0,c,h),l.fillStyle="#fbbf24",l.font="bold 34px Arial, sans-serif",l.textAlign="center",l.fillText("HOWZAT! THE UMPIRE'S CALL",c/2,46),l.fillStyle="rgba(255,255,255,0.12)",l.fillRect(24,62,c-48,2),l.textAlign="left",l.font="bold 30px Arial, sans-serif",l.fillStyle="#cbd5e1",l.font="bold 26px Arial, sans-serif",l.fillText("OVER",40,102),l.fillText("LAST BALL",40,144),l.fillText("UMPIRE PTS",40,186),l.fillText("DECISION",40,228),l.textAlign="right",l.font="bold 34px Arial, sans-serif",l.fillStyle="#ffffff",l.fillText(e,c-40,104),l.fillStyle="#fde68a",l.fillText(o,c-40,146),l.fillStyle="#4ade80",l.fillText(String(t),c-40,188),l.fillStyle=n!==null&&n<=2?"#f87171":"#38bdf8",l.fillText(r,c-40,230),this.scoreTex.needsUpdate=!0}buildCrowd(e){this.crowdMesh&&(this.scene.remove(this.crowdMesh),this.crowdMesh.geometry.dispose(),this.crowdMesh.dispose());const t=this.seatSlots,n=Math.min(e,t.length),i=new Vn(.62,1.24);i.translate(0,.5,0);const r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=new eh(i,this.crowdMat,n),c=new gt,h=co(1234),u=t.length/n,d=new Re;for(let f=0;f<n;f++){const p=t[Math.floor(f*u+h()*(u-.001))];c.position.set(p.x,p.y,p.z),c.lookAt(0,p.y,It);const v=.92+h()*.16;c.scale.set(v,v,v),c.updateMatrix(),l.setMatrixAt(f,c.matrix),r[f]=Math.floor(h()*8),o[f]=h(),a[f]=p.ang;const m=.85+h()*.25;l.setColorAt(f,d.setRGB(m,m,m))}i.setAttribute("aVariant",new Hs(r,1)),i.setAttribute("aPhase",new Hs(o,1)),i.setAttribute("aAngle",new Hs(a,1)),l.instanceMatrix.needsUpdate=!0,l.frustumCulled=!1,this.crowdMesh=l,this.scene.add(l)}triggerCrowdSurge(e){this.crowdSurgeStart=e,this.crowdSurgeUntil=e+2200}updateCrowd(e){const t=this.crowdMat.uniforms;t.uTime.value=e/1e3;let n=0;if(e<this.crowdSurgeUntil){const r=(e-this.crowdSurgeStart)/(this.crowdSurgeUntil-this.crowdSurgeStart);n=Math.min(1,r*6)*(1-Math.max(0,(r-.6)/.4))}t.uSurge.value=n,e>this.nextWaveAt&&(this.waveStart=e,this.nextWaveAt=e+25e3+e*7.3%2e4);const i=(e-this.waveStart)/9e3;i>=0&&i<=1?(t.uWaveOn.value=Math.min(1,i*8,(1-i)*8),t.uWaveAngle.value=i*Math.PI*2):t.uWaveOn.value=0}buildDustPuff(){for(let e=0;e<14;e++){const t=new Aa(this.dustMat);t.scale.setScalar(.1),this.dustSprites.push(t),this.dustGroup.add(t)}this.dustGroup.visible=!1,this.scene.add(this.dustGroup)}triggerDustPuff(e){this.dustGroup.position.set(e.x,.02,e.z),this.dustGroup.visible=!0,this.dustTime=0}dislodgeStumps(e,t,n){const i=[-Ze+ds,0,Ze-ds];let r=0;for(let a=1;a<3;a++)Math.abs(i[a]-e)<Math.abs(i[r]-e)&&(r=a);const o=t<Yn*.5?1:.75;for(let a=0;a<3;a++){const l=Math.abs(a-r);this.stumpTiltTarget[a]=n?l===0?.07:0:l===0?.62*o:l===1?.16:.04,this.stumpLean[a]=n?0:(i[a]-e)*1.2}this.strikerBails.forEach((a,l)=>{const c=Math.abs(a.home.x-e)<=Math.abs(this.strikerBails[1-l].home.x-e);n&&!c||(a.flying=!0,a.vel.set((a.home.x-e)*6+(l?.5:-.5),n?1.5:2.3+Math.random()*.5,-(n?1.2:2.6)),a.spin.set(8+Math.random()*6,Math.random()*4,10+Math.random()*8))})}updateStumps(e){for(let t=0;t<3;t++){const n=1-Math.exp(-e*14);this.stumpTilt[t]+=(this.stumpTiltTarget[t]-this.stumpTilt[t])*n,this.strikerStumps[t]?.rotation.set(-this.stumpTilt[t],0,this.stumpLean[t]*this.stumpTilt[t])}for(const t of this.strikerBails)t.flying&&(t.vel.y-=9.81*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.y+=t.spin.y*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.position.y<=.012&&(t.mesh.position.y=.012,t.vel.multiplyScalar(.35),t.vel.y=Math.abs(t.vel.y)*.25,t.spin.multiplyScalar(.4),t.vel.lengthSq()<.02&&(t.flying=!1,t.mesh.rotation.set(0,t.mesh.rotation.y,Math.PI/2*0))))}resetStumps(){for(let e=0;e<3;e++)this.stumpTilt[e]=this.stumpTiltTarget[e]=0,this.stumpLean[e]=0,this.strikerStumps[e]?.rotation.set(0,0,0);for(const e of this.strikerBails)e.flying=!1,e.mesh.position.copy(e.home),e.mesh.rotation.set(0,0,0)}showPitchMark(e){this.pitchMark.position.set(e.x,.007,e.z),this.pitchMark.visible=!0}hidePitchMark(){this.pitchMark.visible=!1}updateDust(e){if(this.dustTime<0)return;this.dustTime+=e;const t=.9;if(this.dustTime>t){this.dustGroup.visible=!1,this.dustTime=-1;return}const n=this.dustTime/t;this.dustMat.opacity=.55*(1-n)*Math.min(1,n*8);for(let i=0;i<this.dustSprites.length;i++){const r=i/this.dustSprites.length*Math.PI*2+i*.37,o=(.15+i%3*.08)*Math.sqrt(n)*1.4,a=this.dustSprites[i];a.position.set(Math.cos(r)*o,.05+n*(.18+i%4*.05),Math.sin(r)*o*1.3-n*.25),a.scale.setScalar(.12+n*.38)}}applyEnvironment(e,t,n,i,r=!1){if(this.appliedPitch!==t){const l=this.pitchMesh.material;l.map?.dispose();const c=fS(t);l.map=c,l.roughness=t==="bouncy"?.55:t==="green"?.85:.92,l.needsUpdate=!0,this.appliedPitch=t}if(this.sightscreenMat.color.setHex(n==="test"?16053488:1119256),this.appliedConditions!==e){let l=this.skyTextures[e];l||(l=pS(e),this.skyTextures[e]=l),this.cloudMat.map=l,this.cloudMat.needsUpdate=!0,this.appliedConditions=e}const o=this.skyMat.uniforms,a=this.crowdMat.uniforms;e==="day"?(o.uTop.value.setHex(5932984),o.uHorizon.value.setHex(14016744),o.uSunAmt.value=1,this.cloudMat.opacity=1,this.cloudMat.color.setHex(16777215),this.scene.fog=new Hr(14016744,140,420),this.hemiLight.color.setHex(14871282),this.hemiLight.groundColor.setHex(5925714),this.hemiLight.intensity=1.05,this.sunLight.color.setHex(16774374),this.sunLight.intensity=2.5,this.sunLight.position.set(26,42,It+24),this.sunLight.castShadow=i,this.sunLight.shadow.radius=2.5,this.fillLight.intensity=0,this.fillLight.castShadow=!1,this.floodHeadMat.emissive.setHex(0),this.floodGlows.forEach(l=>l.visible=!1),this.outfieldMat.roughness=.92,this.outfieldMat.color.setHex(5603404),a.uLight.value=.95,a.uDesat.value=.45):e==="night"?(o.uTop.value.setHex(132107),o.uHorizon.value.setHex(1779008),o.uSunAmt.value=0,this.cloudMat.opacity=1,this.cloudMat.color.setHex(16777215),this.scene.fog=new Hr(1317936,150,430),this.hemiLight.color.setHex(12374256),this.hemiLight.groundColor.setHex(2310175),this.hemiLight.intensity=.75,this.sunLight.color.setHex(15857151),this.sunLight.intensity=2.1,this.sunLight.position.set(34,50,It+34),this.sunLight.castShadow=i,this.sunLight.shadow.radius=5,this.fillLight.color.setHex(15857151),this.fillLight.intensity=1.5,this.fillLight.position.set(-34,50,It-34),this.fillLight.castShadow=i&&r,this.fillLight.shadow.radius=5,this.floodHeadMat.emissive.setHex(16777215),this.floodHeadMat.emissiveIntensity=2.2,this.floodGlows.forEach(l=>l.visible=!0),this.outfieldMat.roughness=.58,this.outfieldMat.color.setHex(4161596),a.uLight.value=.72,a.uDesat.value=.3):(o.uTop.value.setHex(8226708),o.uHorizon.value.setHex(12107977),o.uSunAmt.value=0,this.cloudMat.opacity=1,this.cloudMat.color.setHex(15067115),this.scene.fog=new Hr(11844806,110,380),this.hemiLight.color.setHex(15133682),this.hemiLight.groundColor.setHex(5599306),this.hemiLight.intensity=1.7,this.sunLight.color.setHex(15659767),this.sunLight.intensity=.9,this.sunLight.position.set(10,50,It+8),this.sunLight.castShadow=i,this.sunLight.shadow.radius=8,this.fillLight.intensity=0,this.fillLight.castShadow=!1,this.floodHeadMat.emissive.setHex(2236962),this.floodGlows.forEach(l=>l.visible=!1),this.outfieldMat.roughness=.95,this.outfieldMat.color.setHex(5076551),a.uLight.value=.82,a.uDesat.value=.45)}}class Na{constructor(e,t,n,i){U(this,"canvas");U(this,"renderer");U(this,"scene");U(this,"camera");U(this,"qualityManager");U(this,"callbacks");U(this,"audio");U(this,"stadium");U(this,"players");U(this,"cameraCtrl");U(this,"replayVis");U(this,"ballMesh");U(this,"rafId",0);U(this,"isPaused",!1);U(this,"isContextLost",!1);U(this,"lastTimeMs",0);U(this,"phase","idle");U(this,"phaseElapsed",0);U(this,"runupDuration",1.6);U(this,"currentSim",null);U(this,"currentParams",null);U(this,"bounceTriggered",!1);U(this,"impactTriggered",!1);U(this,"appealTriggered",!1);U(this,"deadTriggered",!1);U(this,"lastFootstepAt",0);U(this,"replayDuration",2.6);U(this,"onReplayComplete");U(this,"currentConditions","day");U(this,"currentPitch","flat");U(this,"currentFormat","test");U(this,"tmpVec",new R);U(this,"ballTexRed",Na.makeBallTexture("#9e1424","#f3e6c8"));U(this,"ballTexWhite",Na.makeBallTexture("#f4f4ef","#1f2937"));U(this,"overView",!1);U(this,"holdReplayView",!1);U(this,"stumpsHit",!1);U(this,"replayVerdict",null);U(this,"bowlerFade",1);U(this,"tmpA",new R);U(this,"tmpB",new R);U(this,"loop",e=>{if(this.rafId=requestAnimationFrame(this.loop),this.isPaused||this.isContextLost||this.debugHold)return;const t=Math.min(.05,Math.max(1e-4,(e-this.lastTimeMs)/1e3));this.lastTimeMs=e,this.qualityManager.recordFrame(e),this.callbacks.onFpsUpdate(this.qualityManager.getFps(),this.qualityManager.getConfig().tier),this.update(t,e),this.renderer.render(this.scene,this.camera)});U(this,"handleResize",()=>{const e=window.innerWidth,t=window.innerHeight;if(e===0||t===0)return;const n=e/t;this.cameraCtrl?.setPortrait(n<1),this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)});U(this,"handleVisibility",()=>{this.isPaused=document.hidden,this.isPaused||(this.lastTimeMs=performance.now())});U(this,"handleContextLost",e=>{e.preventDefault(),this.isContextLost=!0,this.callbacks.onContextLost(!0)});U(this,"handleContextRestored",()=>{this.isContextLost=!1,this.lastTimeMs=performance.now(),this.callbacks.onContextLost(!1)});U(this,"debugHold",!1);U(this,"debugCam",null);this.canvas=e,this.qualityManager=t,this.callbacks=n,this.audio=i,this.scene=new wy,this.camera=new nn(46,1,.08,1100),this.camera.position.set(0,uc,ba),this.initRenderer(),this.stadium=new yS(this.scene),this.players=new oS(this.scene),this.cameraCtrl=new BM(this.camera,this.players),this.replayVis=new uS(this.scene),this.buildBall(),this.applyQuality(this.qualityManager.getConfig()),this.applyMatchEnvironment("day","flat","test"),this.handleResize(),window.addEventListener("resize",this.handleResize),window.addEventListener("orientationchange",this.handleResize),document.addEventListener("visibilitychange",this.handleVisibility),this.canvas.addEventListener("webglcontextlost",this.handleContextLost,!1),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored,!1),this.lastTimeMs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}initRenderer(){const e=this.qualityManager.getConfig();try{this.renderer=new ed({canvas:this.canvas,antialias:e.antialias,powerPreference:"high-performance"})}catch{this.renderer=new ed({canvas:this.canvas,antialias:!1})}this.renderer.outputColorSpace=St,this.renderer.toneMapping=ff,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=e.shadowsEnabled,this.renderer.shadowMap.type=dc}applyQuality(e){const t=Math.min(window.devicePixelRatio||1,e.dprCap);this.renderer.setPixelRatio(t),this.renderer.shadowMap.enabled=e.shadowsEnabled,this.renderer.shadowMap.type=e.tier==="high"?dc:gh,this.stadium?.setShadowMapSize(e.shadowMapSize),this.stadium?.buildCrowd(Math.round(18e3*e.crowdMultiplier)),this.stadium?.applyEnvironment(this.currentConditions,this.currentPitch,this.currentFormat,e.shadowsEnabled,e.tier==="high"),this.players?.setShadowQuality(e.shadowsEnabled),this.scene.traverse(n=>{const i=n.material;Array.isArray(i)?i.forEach(r=>r.needsUpdate=!0):i&&(i.needsUpdate=!0)}),this.handleResize()}applyMatchEnvironment(e,t,n){this.currentConditions=e,this.currentPitch=t,this.currentFormat=n;const i=this.qualityManager.getConfig();if(this.stadium.applyEnvironment(e,t,n,i.shadowsEnabled,i.tier==="high"),this.players.applyFormat(n),this.ballMesh){const r=this.ballMesh.material;r.map=n==="test"?this.ballTexRed:this.ballTexWhite,r.needsUpdate=!0}}setCameraView(e){this.holdReplayView=!1,this.cameraCtrl.setView(e),this.players.setKeeperVisible(e!=="keeper")}updateScoreboard(e,t,n,i=null){this.stadium.updateScoreboard(e,t,n,i)}getCameraView(){return this.cameraCtrl.getView()}static makeBallTexture(e,t){const n=document.createElement("canvas");n.width=128,n.height=64;const i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,128,64),i.fillStyle="rgba(0,0,0,0.18)",i.fillRect(0,29,128,6),i.fillStyle=t;for(let o=0;o<128;o+=4)i.fillRect(o,28,2,2),i.fillRect(o+1,34,2,2);i.strokeStyle="rgba(0,0,0,0.15)",i.beginPath(),i.moveTo(32,0),i.lineTo(32,64),i.moveTo(96,0),i.lineTo(96,64),i.stroke();const r=new vo(n);return r.colorSpace=St,r}buildBall(){const e=new Nt(rt,20,14),t=new st({map:this.ballTexRed,roughness:.32,metalness:.05});this.ballMesh=new Be(e,t),this.ballMesh.castShadow=!0,this.ballMesh.visible=!1,this.scene.add(this.ballMesh)}startDelivery(e,t){this.replayVis.hide(),this.currentParams=e,this.currentSim=t,this.phase="runup",this.phaseElapsed=0,this.runupDuration=e.bowler.isSpinner?1.6:2.6,this.bounceTriggered=!1,this.impactTriggered=!1,this.appealTriggered=!1,this.deadTriggered=!1,this.lastFootstepAt=0,this.ballMesh.visible=!0,this.stadium.hidePitchMark(),this.stadium.resetStumps(),this.holdReplayView=!1,this.overView=!1,this.applyMatchEnvironment(e.conditions,e.pitch,e.format),this.players.resetForDelivery(e,t,this.runupDuration),this.players.setKeeperVisible(this.cameraCtrl.getView()!=="keeper")}showOverSummary(e){this.overView=!0,this.replayVis.showOver(e,this.currentParams?.batsmanHand??"right"),this.ballMesh.visible=!1,this.players.setEveryoneVisible(!1),this.stadium.resetStumps();const t=this.camera.aspect<1;this.camera.fov=t?46:22,this.camera.updateProjectionMatrix(),this.camera.position.set(0,t?4:3.4,ba+(t?3.5:4)),this.camera.lookAt(0,t?.6:1.05,7.5)}abortToIdle(){this.clearOverSummary(),this.phase="idle",this.onReplayComplete=void 0,this.replayVis.hide(),this.ballMesh.visible=!1,this.holdReplayView=!1,this.players.setBatsmanOpacity(1)}clearOverSummary(){this.overView&&(this.overView=!1,this.replayVis.hide(),this.players.setEveryoneVisible(!0),this.holdReplayView=!1)}setPhase(e){this.phase=e}setPaused(e){this.isPaused=e,e||(this.lastTimeMs=performance.now())}startReplay(e,t){if(!this.currentSim||!this.currentParams){t();return}this.phase="replay",this.phaseElapsed=0,this.onReplayComplete=t,this.ballMesh.visible=!0,this.players.setKeeperVisible(!0),this.players.clearAppeal(),this.replayVis.show(this.currentSim,e,this.currentParams.batsmanHand),this.replayVerdict=e,this.stumpsHit=!1,this.stadium.resetStumps(),this.replayDuration=Math.max(2,this.replayVis.endTime/.4+1.1),this.players.setBatsmanOpacity(.35)}sampleTrajectory(e,t,n){if(e.length===0)return;if(t<=e[0].t){n.set(e[0].pos.x,e[0].pos.y,e[0].pos.z);return}const i=e[e.length-1];if(t>=i.t){n.set(i.pos.x,i.pos.y,i.pos.z);return}let r=0,o=e.length-1;for(;o-r>1;){const h=r+o>>1;e[h].t<=t?r=h:o=h}const a=e[r],l=e[o],c=(t-a.t)/Math.max(1e-6,l.t-a.t);n.set(a.pos.x+c*(l.pos.x-a.pos.x),a.pos.y+c*(l.pos.y-a.pos.y),a.pos.z+c*(l.pos.z-a.pos.z))}update(e,t){if(this.phaseElapsed+=e,this.stadium.updateCrowd(t),this.stadium.updateDust(e),this.stadium.updateStumps(e),this.phase==="replay"&&this.currentSim){const i=Math.min(this.replayVis.endTime,this.phaseElapsed*.4);if(i<=this.currentSim.impactTime?this.sampleTrajectory(this.currentSim.samples,i,this.tmpVec):this.sampleTrajectory(this.currentSim.predictedSamples,i,this.tmpVec),this.ballMesh.position.copy(this.tmpVec),this.replayVis.setProgress(i,this.tmpVec.z),!this.stumpsHit&&this.replayVerdict&&i>=this.replayVis.endTime-.001&&this.replayVerdict.wickets!=="missing"&&(this.stumpsHit=!0,this.stadium.dislodgeStumps(this.currentSim.stumpsPos.x,this.currentSim.stumpsPos.y,this.replayVerdict.wickets==="umpires_call"),this.replayVerdict.wickets==="hitting"&&this.audio.playStumpsHit()),this.players.update(i),this.cameraCtrl.update(t,!0,Math.min(1,this.phaseElapsed*.4/Math.max(.1,this.replayVis.endTime)),e),this.updateBowlerClearance(e),this.phaseElapsed>=this.replayDuration){this.phase="result",this.holdReplayView=!0;const r=this.onReplayComplete;this.onReplayComplete=void 0,r?.()}return}if(this.phase==="runup"&&this.currentParams){const i=Math.min(1,this.phaseElapsed/this.runupDuration);this.players.update(this.phaseElapsed-this.runupDuration),this.players.getBallInHand(this.tmpVec),this.ballMesh.position.copy(this.tmpVec);const r=this.currentParams.bowler.isSpinner?.28:.24-i*.08;if(this.phaseElapsed-this.lastFootstepAt>=r&&(this.lastFootstepAt=this.phaseElapsed,this.audio.playFootstep(!0)),i>=1){this.phase="delivery",this.phaseElapsed=0,this.ballMesh.visible=!0;const o=this.currentParams.releaseVel;this.audio.playRelease(this.currentParams.bowler.isSpinner,Math.hypot(o.x,o.y,o.z)*3.6)}}else if((this.phase==="delivery"||this.phase==="appeal"||this.phase==="decision")&&this.currentSim&&this.currentParams){const i=this.phaseElapsed;if(this.sampleTrajectory(this.currentSim.samples,i,this.tmpVec),this.ballMesh.position.copy(this.tmpVec),this.ballMesh.rotation.x-=e*(this.currentParams.spinRpm/60)*2,this.players.update(i),!this.bounceTriggered&&this.currentSim.bounceTime!==null&&this.currentSim.bouncePos!==null&&i>=this.currentSim.bounceTime){this.bounceTriggered=!0;const r=this.currentParams.releaseVel;this.audio.playPitchBounce(this.currentParams.pitch,Math.hypot(r.x,r.y,r.z)*3.6),this.stadium.showPitchMark(this.currentSim.bouncePos),this.currentParams.pitch==="dusty"&&this.stadium.triggerDustPuff(this.currentSim.bouncePos)}!this.impactTriggered&&i>=this.currentSim.impactTime&&(this.impactTriggered=!0,this.audio.playPadImpact(this.currentParams.hasEdge,this.currentParams.difficulty==="easy")),!this.appealTriggered&&i>=this.currentSim.impactTime+.15&&(this.appealTriggered=!0,this.phase="appeal",this.players.triggerAppeal(i,this.currentParams.appealIntensity),this.stadium.triggerCrowdSurge(t),this.audio.playHowzat(),this.callbacks.onAppeal(this.currentParams.appealIntensity)),!this.deadTriggered&&i>=this.currentSim.ballDeadTime&&(this.deadTriggered=!0,this.phase="decision",this.callbacks.onBallDead())}this.overView||this.phase==="result"&&this.holdReplayView||(this.cameraCtrl.update(t,!1,0,e),this.updateBowlerClearance(e))}updateBowlerClearance(e){let t=1;if((this.phase==="replay"||this.cameraCtrl.getView()==="fpv")&&this.players.bowlerVisible&&this.currentParams){const r=this.camera.position,o=this.players.getStrikerCentre(this.tmpA).sub(r),a=this.players.getBowlerChest(this.tmpB).sub(r),l=o.length(),c=a.length();if(c<1.2)t=.25;else if(c<l-1){const h=o.angleTo(a);h<.2&&(t=.3+.7*Math.max(0,(h-.1)/.1))}}const i=1-Math.exp(-e*10);this.bowlerFade+=(t-this.bowlerFade)*i,this.players.setBowlerOpacity(this.bowlerFade>.98?1:this.bowlerFade)}debugPause(e){this.debugHold=e,this.lastTimeMs=performance.now()}debugStep(e){const t=Math.max(1,Math.round(e*60));let n=performance.now();for(let i=0;i<t;i++)n+=1e3/60,this.update(1/60,n);if(this.debugCam){const i=this.debugCam;this.camera.position.set(i[0],i[1],i[2]),this.camera.lookAt(i[3],i[4],i[5]),this.camera.fov=i[6]??40,this.camera.updateProjectionMatrix(),this.players.setKeeperVisible(!0)}this.renderer.render(this.scene,this.camera)}debugCamera(e){this.debugCam=e}debugInfo(){const e=this.renderer.info;return{calls:e.render.calls,triangles:e.render.triangles,textures:e.memory.textures,geometries:e.memory.geometries,phase:this.phase}}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),window.removeEventListener("orientationchange",this.handleResize),document.removeEventListener("visibilitychange",this.handleVisibility),this.canvas.removeEventListener("webglcontextlost",this.handleContextLost),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.renderer.dispose()}}const MS={low:{tier:"low",dprCap:1,shadowsEnabled:!1,shadowMapSize:512,antialias:!1,crowdMultiplier:.4,postProcessing:!1},medium:{tier:"medium",dprCap:1.5,shadowsEnabled:!0,shadowMapSize:1024,antialias:!0,crowdMultiplier:.75,postProcessing:!1},high:{tier:"high",dprCap:2,shadowsEnabled:!0,shadowMapSize:2048,antialias:!0,crowdMultiplier:1,postProcessing:!0}};class bS{constructor(e="auto",t){U(this,"setting","auto");U(this,"activeTier");U(this,"onTierChange");U(this,"frameCount",0);U(this,"lastSampleTime",0);U(this,"currentFps",60);U(this,"lowFpsSeconds",0);this.setting=e,this.onTierChange=t,this.activeTier=e==="auto"?this.detectInitialTier():e}detectInitialTier(){if(typeof navigator>"u")return"high";if(/Android/i.test(navigator.userAgent))return"medium";const t=/iPhone|iPad|iPod/i.test(navigator.userAgent),n=navigator.hardwareConcurrency||4;return t?n>=6?"medium":"low":n>=4?"high":"medium"}setSetting(e){this.setting=e;const t=e==="auto"?this.detectInitialTier():e;t!==this.activeTier&&(this.activeTier=t,this.lowFpsSeconds=0,this.onTierChange?.(this.getConfig()))}getSetting(){return this.setting}getConfig(){return MS[this.activeTier]}getFps(){return this.currentFps}recordFrame(e){if(this.lastSampleTime===0){this.lastSampleTime=e;return}this.frameCount++;const t=e-this.lastSampleTime;t>=1e3&&(this.currentFps=Math.round(this.frameCount*1e3/t),this.frameCount=0,this.lastSampleTime=e,this.setting==="auto"&&(this.currentFps<50?(this.lowFpsSeconds++,this.lowFpsSeconds>=3&&(this.stepDown(),this.lowFpsSeconds=0)):this.lowFpsSeconds=0))}stepDown(){this.activeTier==="high"?(this.activeTier="medium",this.onTierChange?.(this.getConfig())):this.activeTier==="medium"&&(this.activeTier="low",this.onTierChange?.(this.getConfig()))}}const SS="modulepreload",wS=function(s){return"/"+s},Kd={},Bh=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=o(t.map(c=>{if(c=wS(c),c in Kd)return;Kd[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":SS,h||(d.as="script"),d.crossOrigin="",d.href=c,l&&d.setAttribute("nonce",l),document.head.appendChild(d),h)return new Promise((f,p)=>{d.addEventListener("load",f),d.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const TS=s=>{const e=new Map;e.set("web",{name:"web"});const t=s.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},n=(r,o)=>{t.platforms.set(r,o)},i=r=>{t.platforms.has(r)&&(t.currentPlatform=t.platforms.get(r))};return t.addPlatform=n,t.setPlatform=i,t},ES=s=>s.CapacitorPlatforms=TS(s),vp=ES(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});vp.addPlatform;vp.setPlatform;var nr;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(nr||(nr={}));class lc extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}}const AS=s=>{var e,t;return s?.androidBridge?"android":!((t=(e=s?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},RS=s=>{var e,t,n,i,r;const o=s.CapacitorCustomPlatform||null,a=s.Capacitor||{},l=a.Plugins=a.Plugins||{},c=s.CapacitorPlatforms,h=()=>o!==null?o.name:AS(s),u=((e=c?.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||h,d=()=>u()!=="web",f=((t=c?.currentPlatform)===null||t===void 0?void 0:t.isNativePlatform)||d,p=T=>{const P=_.get(T);return!!(P?.platforms.has(u())||g(T))},v=((n=c?.currentPlatform)===null||n===void 0?void 0:n.isPluginAvailable)||p,m=T=>{var P;return(P=a.PluginHeaders)===null||P===void 0?void 0:P.find(S=>S.name===T)},g=((i=c?.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||m,y=T=>s.console.error(T),x=(T,P,S)=>Promise.reject(`${S} does not have an implementation of "${P}".`),_=new Map,A=(T,P={})=>{const S=_.get(T);if(S)return console.warn(`Capacitor plugin "${T}" already registered. Cannot register plugins twice.`),S.proxy;const M=u(),D=g(T);let F;const N=async()=>(!F&&M in P?F=typeof P[M]=="function"?F=await P[M]():F=P[M]:o!==null&&!F&&"web"in P&&(F=typeof P.web=="function"?F=await P.web():F=P.web),F),z=(j,ie)=>{var Se,Ge;if(D){const q=D?.methods.find(ee=>ie===ee.name);if(q)return q.rtype==="promise"?ee=>a.nativePromise(T,ie.toString(),ee):(ee,ve)=>a.nativeCallback(T,ie.toString(),ee,ve);if(j)return(Se=j[ie])===null||Se===void 0?void 0:Se.bind(j)}else{if(j)return(Ge=j[ie])===null||Ge===void 0?void 0:Ge.bind(j);throw new lc(`"${T}" plugin is not implemented on ${M}`,nr.Unimplemented)}},K=j=>{let ie;const Se=(...Ge)=>{const q=N().then(ee=>{const ve=z(ee,j);if(ve){const ce=ve(...Ge);return ie=ce?.remove,ce}else throw new lc(`"${T}.${j}()" is not implemented on ${M}`,nr.Unimplemented)});return j==="addListener"&&(q.remove=async()=>ie()),q};return Se.toString=()=>`${j.toString()}() { [capacitor code] }`,Object.defineProperty(Se,"name",{value:j,writable:!1,configurable:!1}),Se},V=K("addListener"),J=K("removeListener"),G=(j,ie)=>{const Se=V({eventName:j},ie),Ge=async()=>{const ee=await Se;J({eventName:j,callbackId:ee},ie)},q=new Promise(ee=>Se.then(()=>ee({remove:Ge})));return q.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Ge()},q},re=new Proxy({},{get(j,ie){switch(ie){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return D?G:V;case"removeListener":return J;default:return K(ie)}}});return l[T]=re,_.set(T,{name:T,proxy:re,platforms:new Set([...Object.keys(P),...D?[M]:[]])}),re},w=((r=c?.currentPlatform)===null||r===void 0?void 0:r.registerPlugin)||A;return a.convertFileSrc||(a.convertFileSrc=T=>T),a.getPlatform=u,a.handleError=y,a.isNativePlatform=f,a.isPluginAvailable=v,a.pluginMethodNoop=x,a.registerPlugin=w,a.Exception=lc,a.DEBUG=!!a.DEBUG,a.isLoggingEnabled=!!a.isLoggingEnabled,a.platform=a.getPlatform(),a.isNative=a.isNativePlatform(),a},CS=s=>s.Capacitor=RS(s),qn=CS(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),hr=qn.registerPlugin;qn.Plugins;class _p{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e);const o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){const i=this.listeners[e];if(!i){if(n){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}i.forEach(r=>r(t))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:n=>{this.notifyListeners(t,n)}}}unimplemented(e="not implemented"){return new qn.Exception(e,nr.Unimplemented)}unavailable(e="not available"){return new qn.Exception(e,nr.Unavailable)}async removeListener(e,t){const n=this.listeners[e];if(!n)return;const i=n.indexOf(t);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(n=>{this.notifyListeners(e,n)}))}}const Yd=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),jd=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class PS extends _p{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(n=>{if(n.length<=0)return;let[i,r]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=jd(i).trim(),r=jd(r).trim(),t[i]=r}),t}async setCookie(e){try{const t=Yd(e.key),n=Yd(e.value),i=`; expires=${(e.expires||"").replace("expires=","")}`,r=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${n||""}${i}; path=${r}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}hr("CapacitorCookies",{web:()=>new PS});const LS=async s=>new Promise((e,t)=>{const n=new FileReader;n.onload=()=>{const i=n.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>t(i),n.readAsDataURL(s)}),IS=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,r,o)=>(i[r]=s[e[o]],i),{})},DS=(s,e=!0)=>s?Object.entries(s).reduce((n,i)=>{const[r,o]=i;let a,l;return Array.isArray(o)?(l="",o.forEach(c=>{a=e?encodeURIComponent(c):c,l+=`${r}=${a}&`}),l.slice(0,-1)):(a=e?encodeURIComponent(o):o,l=`${r}=${a}`),`${n}&${l}`},"").substr(1):null,US=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),i=IS(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[o,a]of Object.entries(s.data||{}))r.set(o,a);t.body=r.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const r=new FormData;if(s.data instanceof FormData)s.data.forEach((a,l)=>{r.append(l,a)});else for(const a of Object.keys(s.data))r.append(a,s.data[a]);t.body=r;const o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class NS extends _p{async request(e){const t=US(e,e.webFetchExtra),n=DS(e.params,e.shouldEncodeUrlParams),i=n?`${e.url}?${n}`:e.url,r=await fetch(i,t),o=r.headers.get("content-type")||"";let{responseType:a="text"}=r.ok?e:{};o.includes("application/json")&&(a="json");let l,c;switch(a){case"arraybuffer":case"blob":c=await r.blob(),l=await LS(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const h={};return r.headers.forEach((u,d)=>{h[d]=u}),{data:l,headers:h,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}hr("CapacitorHttp",{web:()=>new NS});const cc=hr("App",{web:()=>Bh(()=>import("./web-DX2lv-ek.js"),[]).then(s=>new s.AppWeb)});var Zd;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(Zd||(Zd={}));var Jd;(function(s){s.None="NONE",s.Slide="SLIDE",s.Fade="FADE"})(Jd||(Jd={}));const Qd=hr("StatusBar"),ef=hr("KeepAwake",{web:()=>Bh(()=>import("./web-CxgLcj7y.js"),[]).then(s=>new s.KeepAwakeWeb)});class Oa{static isNative(){return qn.isNativePlatform()}static async init(e){if(this.isNative()){try{await Qd.hide()}catch{}await cc.addListener("backButton",()=>{e.onBackButton()}),await cc.addListener("appStateChange",({isActive:t})=>{t?(Qd.hide().catch(()=>{}),e.onResume()):e.onPause()})}}static async setKeepAwake(e){if(this.isNative())try{e?await ef.keepAwake():await ef.allowSleep()}catch{}}static async exitApp(){this.isNative()&&await cc.exitApp()}}const kh=hr("Preferences",{web:()=>Bh(()=>import("./web-BmEd53NM.js"),[]).then(s=>new s.PreferencesWeb)}),OS={},zh="howzat_jwt",xp=(OS?.VITE_API_BASE_URL||"").replace(/\/+$/,"");let Yr=null;function FS(){return xp}async function yp(){if(!qn.isNativePlatform())return null;if(Yr)return Yr;const{value:s}=await kh.get({key:zh});return Yr=s,s}async function tf(s){!qn.isNativePlatform()||!s||(Yr=s,await kh.set({key:zh,value:s}))}async function BS(){Yr=null,qn.isNativePlatform()&&await kh.remove({key:zh})}async function Ii(s,e){const t={"Content-Type":"application/json",...e?.headers||{}};if(qn.isNativePlatform()){const r=await yp();r&&(t.Authorization=`Bearer ${r}`)}let n;try{n=await fetch(`${xp}${s}`,{credentials:qn.isNativePlatform()?"omit":"include",...e,headers:t})}catch{throw new Error("Can't reach the HOWZAT server. Check your connection, or play as Guest.")}const i=await n.json().catch(()=>null);if(i===null&&!n.ok)throw new Error("Can't reach the HOWZAT server. Make sure it is running (npm run dev:server), or play as Guest.");if(!n.ok)throw new Error(i.error||`Request failed (${n.status})`);return i??{}}const kn={me:()=>Ii("/api/auth/me"),login:async(s,e)=>{const t=await Ii("/api/auth/login",{method:"POST",body:JSON.stringify({email:s,password:e})});return await tf(t.token),t},signup:async(s,e)=>{const t=await Ii("/api/auth/signup",{method:"POST",body:JSON.stringify({email:s,password:e})});return await tf(t.token),t},logout:async()=>(await BS(),Ii("/api/auth/logout",{method:"POST"})),getCareer:()=>Ii("/api/career"),saveCareer:s=>Ii("/api/career",{method:"PUT",body:JSON.stringify(s)}),getStats:()=>Ii("/api/stats"),recordBallStat:s=>Ii("/api/stats/ball",{method:"POST",body:JSON.stringify(s)})};class kS{constructor(e){U(this,"ws",null);U(this,"onMessage");this.onMessage=e}async connect(){let e;if(qn.isNativePlatform()){const n=FS().replace(/^https:\/\//i,"wss://").replace(/^http:\/\//i,"ws://"),i=await yp();e=`${n}/ws${i?`?token=${encodeURIComponent(i)}`:""}`}else e=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws`;return new Promise((t,n)=>{this.ws=new WebSocket(e),this.ws.onopen=()=>t(),this.ws.onerror=()=>n(new Error("WebSocket connection failed")),this.ws.onmessage=i=>{try{this.onMessage(JSON.parse(i.data))}catch{}},this.ws.onclose=()=>{this.onMessage({type:"disconnected"})}})}send(e){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}joinRandom(){this.send({type:"join_random"})}cancelRandom(){this.send({type:"cancel_random"})}createRoom(e){this.send({type:"create_room",settings:e})}joinRoom(e){this.send({type:"join_room",code:e})}startRoom(){this.send({type:"start_room"})}rematch(){this.send({type:"rematch"})}sendDecision(e,t,n){this.send({type:"decision",ballIndex:e,decision:t,decisionTime:n})}sendReadyNext(e){this.send({type:"ready_next",ballIndex:e})}close(){this.ws?.close(),this.ws=null}}function nf(s){return s.toUpperCase().replace(/\s/g,"")}class zS{constructor(e,t){U(this,"el");U(this,"callbacks");U(this,"user",null);U(this,"isGuest",!1);U(this,"screen","auth");U(this,"errorMsg","");U(this,"careerSave",null);U(this,"stats",null);U(this,"appSettings");U(this,"mpClient",null);U(this,"mpMyId","");U(this,"mpQueueStatus","");U(this,"mpRoomCode","");U(this,"mpHostId","");U(this,"mpPlayers",[]);U(this,"mpError","");this.callbacks=e,this.appSettings=t,this.el=document.createElement("div"),this.el.id="menu-overlay",document.getElementById("app").appendChild(this.el),this.checkSession()}async checkSession(){try{const e=await kn.me();this.user=e.user,this.isGuest=!1,this.careerSave=await kn.getCareer(),this.screen="home"}catch{this.screen="auth"}this.render()}show(e){e&&(this.screen=e),this.el.classList.remove("hidden"),this.render()}hide(){this.el.classList.add("hidden")}isVisible(){return!this.el.classList.contains("hidden")}handleBack(){return this.screen==="signup"?(this.screen="auth",this.render(),!0):this.screen==="quickplay"&&this.isGuest?(this.screen="auth",this.render(),!0):["quickplay","career","stats","settings","multiplayer"].includes(this.screen)?(this.screen="home",this.render(),!0):!1}getUser(){return this.user}getCareerSave(){return this.careerSave}setCareerSave(e){this.careerSave=e}render(){this.screen==="auth"?this.renderAuth():this.screen==="signup"?this.renderSignup():this.screen==="home"?this.renderHome():this.screen==="quickplay"?this.renderQuickPlay():this.screen==="career"?this.renderCareer():this.screen==="stats"?this.renderStats():this.screen==="settings"?this.renderSettings():this.screen==="multiplayer"&&this.renderMultiplayer()}renderAuth(){this.el.innerHTML=`
      <div class="menu-card">
        <h1 class="menu-title">HOWZAT! The Umpire's Call</h1>
        <p class="menu-sub">You are the on-field umpire. 5 seconds to judge every LBW.</p>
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
        <button class="menu-btn secondary" id="btn-go-signup">Sign up</button>
        <button class="menu-btn success" id="btn-guest">Continue as Guest</button>
      </div>
    `,document.getElementById("login-form")?.addEventListener("submit",async e=>{e.preventDefault(),this.errorMsg="";const t=document.getElementById("login-email").value,n=document.getElementById("login-pw").value;try{const i=await kn.login(t,n);this.user=i.user,this.isGuest=!1,this.careerSave=await kn.getCareer(),this.screen="home",this.render()}catch(i){this.errorMsg=i.message,this.render()}}),document.getElementById("btn-go-signup")?.addEventListener("click",()=>{this.errorMsg="",this.screen="signup",this.render()}),document.getElementById("btn-guest")?.addEventListener("click",()=>{this.user=null,this.isGuest=!0,this.screen="quickplay",this.render()})}renderSignup(){this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Create Account</h2>
        <p class="menu-sub">Password must be 8+ characters with at least one number.</p>
        <form id="signup-form">
          <div class="form-group">
            <label>Email</label>
            <input class="form-input" type="email" id="su-email" required />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input class="form-input" type="password" id="su-pw" required minlength="8" />
          </div>
          ${this.errorMsg?`<div class="err-text">${this.errorMsg}</div>`:""}
          <button class="menu-btn" type="submit">Sign up</button>
        </form>
        <button class="menu-btn secondary" id="btn-back-auth">Back to Login</button>
      </div>
    `,document.getElementById("signup-form")?.addEventListener("submit",async e=>{e.preventDefault(),this.errorMsg="";const t=document.getElementById("su-email").value,n=document.getElementById("su-pw").value;try{const i=await kn.signup(t,n);this.user=i.user,this.isGuest=!1,this.careerSave=await kn.getCareer(),this.screen="home",this.render()}catch(i){this.errorMsg=i.message,this.render()}}),document.getElementById("btn-back-auth")?.addEventListener("click",()=>{this.errorMsg="",this.screen="auth",this.render()})}renderHome(){const e=this.careerSave?.activeMatch,t=e?da.find(n=>n.id===e.assignmentId):null;this.el.innerHTML=`
      <div class="menu-card">
        <h1 class="menu-title">HOWZAT!</h1>
        <p class="menu-sub">Signed in as <strong>${this.user?.email}</strong> · Rating: ${this.careerSave?.umpireRating??1e3}</p>
        ${t?`<button class="menu-btn success" id="btn-resume">Resume Career: ${t.title} (Over ${e.over}.${e.ballInOver})</button>`:""}
        <button class="menu-btn" id="btn-qp">Quick Play</button>
        <button class="menu-btn" id="btn-career">Career Mode</button>
        <button class="menu-btn" id="btn-mp">Multiplayer</button>
        <div class="menu-grid">
          <button class="menu-btn secondary" id="btn-stats">Stats</button>
          <button class="menu-btn secondary" id="btn-settings">Settings</button>
        </div>
        <button class="menu-btn danger" id="btn-logout">Logout</button>
      </div>
    `,document.getElementById("btn-resume")?.addEventListener("click",()=>{t&&(this.hide(),this.callbacks.onStartCareerMatch(t,!0))}),document.getElementById("btn-qp")?.addEventListener("click",()=>{this.screen="quickplay",this.render()}),document.getElementById("btn-career")?.addEventListener("click",()=>{this.screen="career",this.render()}),document.getElementById("btn-mp")?.addEventListener("click",()=>{this.screen="multiplayer",this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.render(),this.ensureMpClient()}),document.getElementById("btn-stats")?.addEventListener("click",async()=>{this.stats=await kn.getStats(),this.screen="stats",this.render()}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.screen="settings",this.render()}),document.getElementById("btn-logout")?.addEventListener("click",async()=>{await kn.logout(),this.user=null,this.careerSave=null,this.screen="auth",this.render()})}renderQuickPlay(){this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Quick Play</h2>
        <p class="menu-sub">${this.isGuest?"Guest session (stats not saved)":"Custom match setup"}</p>
        <div class="menu-grid">
          <div class="form-group">
            <label>Conditions</label>
            <select class="form-select" id="qp-cond">
              <option value="day">Day</option>
              <option value="night">Night (Floodlights)</option>
              <option value="overcast">Overcast</option>
            </select>
          </div>
          <div class="form-group">
            <label>Pitch</label>
            <select class="form-select" id="qp-pitch">
              <option value="green">Green (Seam)</option>
              <option value="dusty">Dusty (Spin)</option>
              <option value="bouncy">Bouncy</option>
              <option value="flat">Flat</option>
            </select>
          </div>
          <div class="form-group">
            <label>Format / Kit</label>
            <select class="form-select" id="qp-format">
              <option value="test">Test (White / Red Ball)</option>
              <option value="limited">Limited Overs (Sky-Blue / White)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Overs</label>
            <select class="form-select" id="qp-overs">
              <option value="1">1 Over (6 balls)</option>
              <option value="3">3 Overs (18 balls)</option>
              <option value="5">5 Overs (30 balls)</option>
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
              <option value="square_leg">Square-leg</option>
            </select>
          </div>
        </div>
        <button class="menu-btn success" id="btn-start-qp">Start Match</button>
        <button class="menu-btn secondary" id="btn-qp-back">${this.isGuest?"Back to Login":"Back"}</button>
      </div>
    `,document.getElementById("btn-start-qp")?.addEventListener("click",()=>{const e={conditions:document.getElementById("qp-cond").value,pitch:document.getElementById("qp-pitch").value,format:document.getElementById("qp-format").value,overs:Number(document.getElementById("qp-overs").value),difficulty:document.getElementById("qp-diff").value,camera:document.getElementById("qp-cam").value};this.hide(),this.callbacks.onStartQuickPlay(e)}),document.getElementById("btn-qp-back")?.addEventListener("click",()=>{this.screen=this.isGuest?"auth":"home",this.render()})}renderCareer(){const e=this.careerSave,n=["Club","Domestic","International","Elite Panel"][e?.tierIndex??0]??"Club",i=da.filter(r=>r.tier===n).map(r=>{const o=e?.completedAssignments.includes(r.id);return`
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
        <p class="menu-sub">Pass threshold: ${Np[n]}% · Rating: ${e?.umpireRating??1e3}</p>
        ${i}
        <button class="menu-btn secondary" id="btn-car-back">Back</button>
      </div>
    `,document.querySelectorAll("[data-assign]").forEach(r=>{r.addEventListener("click",()=>{const o=r.getAttribute("data-assign"),a=da.find(l=>l.id===o);a&&(this.hide(),this.callbacks.onStartCareerMatch(a,!1))})}),document.getElementById("btn-car-back")?.addEventListener("click",()=>{this.screen="home",this.render()})}renderStats(){const e=this.stats;if(!e)return;const t=e.ballsJudged?Math.round(e.correctCount/e.ballsJudged*100):0,n=e.outTotal?Math.round(e.outCorrect/e.outTotal*100):0,i=e.notOutTotal?Math.round(e.notOutCorrect/e.notOutTotal*100):0,r=e.ballsJudged?(e.totalDecisionTime/e.ballsJudged).toFixed(2):"0.00",o=a=>Object.entries(a).map(([l,c])=>`${l}: ${c.total?Math.round(c.correct/c.total*100):0}% (${c.total})`).join(" · ")||"No data yet";this.el.innerHTML=`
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
    `,document.getElementById("btn-set-save")?.addEventListener("click",()=>{this.appSettings={masterVol:Number(document.getElementById("set-master").value),crowdVol:Number(document.getElementById("set-crowd").value),sfxVol:Number(document.getElementById("set-sfx").value),muted:document.getElementById("set-mute").checked,quality:document.getElementById("set-qual").value,showFps:document.getElementById("set-fps").checked},this.callbacks.onSettingsChange(this.appSettings),this.screen="home",this.render()})}async ensureMpClient(){if(!this.mpClient){this.mpClient=new kS(e=>{const t=String(e.type??"");if(t==="connected")this.mpMyId=String(e.userId??"");else if(t==="error")this.mpError=String(e.message??"Error"),this.screen==="multiplayer"&&this.render();else if(t==="matchmaking_status")this.mpQueueStatus=`Searching... (${e.playersFound}/6 players found, max 20s)`,this.screen==="multiplayer"&&this.render();else if(t==="room_state")this.mpRoomCode=String(e.code??""),this.mpHostId=String(e.hostId??""),this.mpPlayers=e.players??[],this.screen==="multiplayer"&&this.render();else if(t==="match_start"){const n=e.settings,i=e.players??[],r=!!this.mpRoomCode,o=r?this.mpHostId===this.mpMyId:!1;this.hide(),this.callbacks.onStartMultiplayerMatch(this.mpClient,n,i,r,o)}});try{await this.mpClient.connect()}catch(e){this.mpError=e.message,this.render()}}}renderMultiplayer(){if(this.mpRoomCode){const t=this.mpHostId===this.mpMyId,n=this.mpPlayers.map(i=>`<div class="stat-box" style="margin-bottom:6px;">${i.name} ${i.id===this.mpHostId?"👑":""}</div>`).join("");this.el.innerHTML=`
        <div class="menu-card">
          <h2 class="menu-title">Private Room: ${this.mpRoomCode}</h2>
          <p class="menu-sub">Share this 6-character code (${this.mpPlayers.length}/6 players)</p>
          ${n}
          ${t?'<button class="menu-btn success" id="btn-mp-start">Start Match</button>':'<p class="menu-sub">Waiting for host to start...</p>'}
          <button class="menu-btn secondary" id="btn-mp-leave">Leave Room</button>
        </div>
      `,document.getElementById("btn-mp-start")?.addEventListener("click",()=>this.mpClient?.startRoom()),document.getElementById("btn-mp-leave")?.addEventListener("click",()=>{this.mpClient?.close(),this.mpClient=null,this.mpRoomCode="",this.screen="home",this.render()});return}this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">Multiplayer</h2>
        <p class="menu-sub">All players judge the exact same deliveries.</p>
        ${this.mpError?`<div class="err-text">${this.mpError}</div>`:""}
        <button class="menu-btn success" id="btn-mp-random">Online Random (3 Overs)</button>
        ${this.mpQueueStatus?`<div style="font-size:13px;color:#38bdf8;margin-top:6px;">${this.mpQueueStatus}</div>`:""}

        <hr style="border-color:rgba(255,255,255,0.1);margin:14px 0;" />
        <div class="form-group">
          <label>Join Private Room (6-char code)</label>
          <div style="display:flex;gap:8px;">
            <input class="form-input" id="mp-join-code" maxlength="8" placeholder="ABC123" style="text-transform:uppercase;" />
            <button class="menu-btn" id="btn-mp-join" style="width:auto;margin:0;">Join</button>
          </div>
        </div>

        <hr style="border-color:rgba(255,255,255,0.1);margin:14px 0;" />
        <div style="font-weight:700;font-size:13px;margin-bottom:6px;">Create Private Room</div>
        <div class="menu-grid">
          <select class="form-select" id="mp-cond">
            <option value="day">Day</option><option value="night">Night</option><option value="overcast">Overcast</option>
          </select>
          <select class="form-select" id="mp-pitch">
            <option value="flat">Flat</option><option value="green">Green</option><option value="dusty">Dusty</option><option value="bouncy">Bouncy</option>
          </select>
          <select class="form-select" id="mp-format">
            <option value="test">Test</option><option value="limited">Limited</option>
          </select>
          <select class="form-select" id="mp-overs">
            <option value="1">1 Over</option><option value="3" selected>3 Overs</option><option value="5">5 Overs</option>
          </select>
          <select class="form-select" id="mp-cam">
            <option value="fpv">Umpire FPV</option><option value="broadcast">Broadcast</option><option value="keeper">Keeper</option><option value="square_leg">Square-leg</option>
          </select>
        </div>
        <button class="menu-btn" id="btn-mp-create">Create Private Room</button>
        <button class="menu-btn secondary" id="btn-mp-back">Back</button>
      </div>
    `;const e=document.getElementById("mp-join-code");e?.addEventListener("input",()=>{e.value=nf(e.value)}),document.getElementById("btn-mp-random")?.addEventListener("click",()=>{this.mpError="",this.mpClient?.joinRandom()}),document.getElementById("btn-mp-join")?.addEventListener("click",()=>{this.mpError="";const t=nf(e?.value??"");if(t.length!==6){this.mpError="Enter a 6-character room code.",this.render();return}this.mpClient?.joinRoom(t)}),document.getElementById("btn-mp-create")?.addEventListener("click",()=>{this.mpError="";const t={conditions:document.getElementById("mp-cond").value,pitch:document.getElementById("mp-pitch").value,format:document.getElementById("mp-format").value,overs:Number(document.getElementById("mp-overs").value),camera:document.getElementById("mp-cam").value};this.mpClient?.createRoom(t)}),document.getElementById("btn-mp-back")?.addEventListener("click",()=>{this.mpClient?.cancelRandom(),this.screen="home",this.render()})}}const HS=document.getElementById("game-canvas"),VS=document.getElementById("hud");let Fa={masterVol:.8,crowdVol:.75,sfxVol:.7,muted:!1,quality:"auto",showFps:!0},Ut={conditions:"day",pitch:"flat",format:"test",overs:1,difficulty:"realistic",camera:"fpv"},cn=null,_i=0,vn=0,hs=0,Mi=Math.floor(Date.now()%1e6),qt=1,Dt=0,wn=mo(zi(Mi,qt)),Qn=Va(),ho=null,_n=null,tn=null,uo="",Zt=!1,Hi=null;const GS=4;let hh=0,Ba=0,fo=!1;function ka(){window.clearInterval(Ba),Ba=0,fo=!1}function Mp(){const s=Za>=Ut.overs*6;if(fo)return"Waiting for the other umpires…";const e=Math.max(0,Math.ceil((hh-performance.now())/1e3));return`${s?"Final standings":"Bowl next"} (${e}s)`}function WS(){ka(),hh=performance.now()+GS*1e3,Ba=window.setInterval(()=>{if(performance.now()>=hh){bp();return}const s=document.getElementById("btn-mp-next");s&&(s.textContent=Mp())},200)}function bp(){fo||!Hi||(window.clearInterval(Ba),fo=!0,Hi.sendReadyNext(Za),Et())}let Ma=[],Za=0,Sp=!1,wp=!1,za=[],Ws=[],sf="result",Fe="ready",bo=0,jr=0,Tp="",uh="60 fps (auto)",Ep=!1,rf=!1,dh=3;const Vt=new cm,Ap=new bS(Fa.quality,s=>{Tt.applyQuality(s)}),Tt=new Na(HS,Ap,{onAppeal:s=>{Fe==="bowling"&&(Fe="appeal",Et(s>.5?"HOWZAT!!":"HOWZAT!"))},onBallDead:()=>{ir&&(Xs=ir.speedKmh),(Fe==="bowling"||Fe==="appeal")&&(Fe="deciding",bo=performance.now(),dh=3,qS())},onContextLost:s=>{Ep=s,Et()},onFpsUpdate:(s,e)=>{uh=`${s} fps (${e})`;const t=document.getElementById("fps-meter");t&&(t.textContent=uh)}},Vt),jn=new zS({onStartQuickPlay:s=>{Vt.unlock(),Zt=!1,cn=null,hc(s)},onStartCareerMatch:(s,e)=>{Vt.unlock(),Zt=!1,cn=s;const t=jn.getCareerSave();if(e&&t?.activeMatch){const n=t.activeMatch;Mi=n.seed,qt=n.over,Dt=n.ballInOver,_i=n.points,hs=n.correct,vn=n.ballsJudged,Qn={battingReviews:n.battingReviews,fieldingReviews:n.fieldingReviews},wn=mo(zi(Mi,qt)),Ut={conditions:s.conditions,pitch:s.pitch,format:s.format,overs:s.overs,difficulty:s.difficulty,camera:"fpv"},Fe="ready",Tt.applyMatchEnvironment(Ut.conditions,Ut.pitch,Ut.format),Tt.setCameraView("fpv"),Et()}else hc({conditions:s.conditions,pitch:s.pitch,format:s.format,overs:s.overs,difficulty:s.difficulty,camera:"fpv"})},onStartMultiplayerMatch:(s,e,t,n,i)=>{Vt.unlock(),Zt=!0,Hi=s,Ma=t,Sp=n,wp=i,za=[],cn=null,hc({conditions:e.conditions,pitch:e.pitch,format:e.format,overs:e.overs,difficulty:"realistic",camera:e.camera}),s.onMessage=r=>{const o=String(r.type??"");if(o==="ball_start"){ka(),Za=Number(r.ballIndex),qt=Number(r.over),Dt=Number(r.ballInOver),Dt===1&&qt>1&&(Qn=Va()),ho=null,uo=r.switchNotice?`Bowler switches to ${r.bowlingSide} the wicket!`:"";const a=uf({seed:Number(r.ballSeed),bowler:r.bowler,bowlingSide:r.bowlingSide,batsmanHand:r.batsmanHand,conditions:Ut.conditions,pitch:Ut.pitch,format:Ut.format,difficulty:"realistic",forcedTarget:r.target??void 0});_n=a.params,ir=cf(a.params,a.simulation),Dt===1&&(Ws=[],uo=`Over ${qt}: ${a.params.bowler.name} — ${ph(a.params.bowler)}, ${a.params.bowlingSide} the wicket`),Rp(a.params,a.simulation),tn=a.verdict,Fe="bowling",Et(),Tt.startDelivery(_n,a.simulation)}else o==="leaderboard"?(Ma=r.players??Ma,Et()):o==="match_end"&&(ka(),za=r.standings??[],Fe="match_over",Et())}},onSettingsChange:s=>{Fa=s,Vt.setVolumes(s.masterVol,s.crowdVol,s.sfxVol,s.muted),Ap.setSetting(s.quality),Et()}},Fa);function hc(s){Oa.setKeepAwake(!0),Ut=s,Mi=Math.floor(Date.now()%1e6),qt=1,Dt=0,_i=0,vn=0,hs=0,Qn=Va(),Xs=null,wn=mo(zi(Mi,qt)),Fe="ready",Tt.applyMatchEnvironment(s.conditions,s.pitch,s.format),Tt.setCameraView(s.camera),Et()}function Hh(){cancelAnimationFrame(jr),ka(),Zt&&(Hi?.close(),Hi=null,Zt=!1),Tt.abortToIdle(),Fe="ready",Oa.setKeepAwake(!1),jn.show(jn.getUser()?"home":"quickplay")}function XS(){Vt.unlock(),Vt.playUiClick();let s="";if(Fe!=="match_over"&&(s=Zt?"Leave this multiplayer match and go to the home screen?":cn?"Go to the home screen? Career progress is saved up to the last completed ball.":"Go to the home screen? This Quick Play match will end."),s){const e=performance.now();Tt.setPaused(!0);const t=confirm(s);if(Tt.setPaused(!1),bo+=performance.now()-e,!t)return}Hh()}function qS(){cancelAnimationFrame(jr);const s=()=>{if(Fe!=="deciding")return;const e=(performance.now()-bo)/1e3,t=Math.max(0,Jr-e);if(t<=0){po(null,Jr);return}const n=document.getElementById("timer-val"),i=document.getElementById("timer-ring");n&&(n.textContent=t.toFixed(1)),Tt.updateScoreboard(Cp(),_i,t,Xs),i&&i.classList.toggle("urgent",t<=2),t<=2&&Math.ceil(t)<dh&&(dh=Math.ceil(t),Vt.playTimerTick()),jr=requestAnimationFrame(s)};Et(),jr=requestAnimationFrame(s)}function $S(){Vt.unlock(),Vt.playUiClick();const s=Ut.overs*6;if(vn>=s){Fe="match_over",Et();return}if(Dt>=6&&Fe==="result"){Fe="ready",Tt.clearOverSummary(),Et();return}Dt++,Dt>6&&(qt++,Dt=1,wn=mo(zi(Mi,qt)),Qn=Va()),Dt===1&&(Ws=[]),ho=null;const t=wn.switchAtBall!==null&&Dt>=wn.switchAtBall?wn.initialSide==="over"?"around":"over":wn.initialSide;uo=wn.switchAtBall===Dt?`Bowler switches to ${t} the wicket!`:"";const n=zi(Mi,qt,Dt),i=uf({seed:n,bowler:wn.bowler,bowlingSide:t,batsmanHand:wn.batsmanHand,conditions:Ut.conditions,pitch:Ut.pitch,format:Ut.format,difficulty:Ut.difficulty,forcedTarget:nm(wn,Dt,Ut.difficulty)});_n=i.params,ir=cf(i.params,i.simulation),Rp(i.params,i.simulation),tn=i.verdict,Fe="bowling",Et(),Tt.startDelivery(_n,i.simulation)}async function KS(s,e,t,n,i){if(!(!jn.getUser()||!tn))try{if(await kn.recordBallStat({correct:s,points:e,decisionTime:t,truth:tn.truth,overturned:n,pitch:Ut.pitch,conditions:Ut.conditions,matchCompleted:i,matchPoints:_i}),cn){const r=jn.getCareerSave()??Op();if(i){if((vn>0?Math.round(hs/vn*100):0)>=cn.requiredAccuracy&&!r.completedAssignments.includes(cn.id)){r.completedAssignments.push(cn.id),r.umpireRating+=50;const l=["Club","Domestic","International","Elite Panel"];da.filter(h=>h.tier===cn.tier&&r.completedAssignments.includes(h.id)).length>=4&&r.tierIndex<l.length-1&&r.tierIndex++,r.unlockedVenues.includes(cn.venue)||r.unlockedVenues.push(cn.venue)}r.activeMatch=null}else r.activeMatch={assignmentId:cn.id,seed:Mi,over:qt,ballInOver:Dt,points:_i,correct:hs,ballsJudged:vn,battingReviews:Qn.battingReviews,fieldingReviews:Qn.fieldingReviews};jn.setCareerSave(r),await kn.saveCareer(r)}}catch(r){console.warn("Persist error:",r)}}function po(s,e){if(Fe!=="deciding"||!tn||!_n)return;cancelAnimationFrame(jr);const t=e!==void 0?e:(performance.now()-bo)/1e3,n=$p({seed:_n.seed,decision:s,verdict:tn,drsState:Qn});Qn=n.nextDrsState,ho=n;const i=lm(s,t,tn.truth,n);vn++,i.correct&&hs++,_i+=i.points;const r=Ut.overs*6,o=vn>=r;Zt&&Hi?Hi.sendDecision(Za,s,t):KS(i.correct,i.points,t,n.overturned,o);const a=i.timedOut?"TIME OUT (0 pts)":n.overturned?`OVERTURNED BY DRS (${i.points} pts)`:i.correct?`CORRECT (+${i.points} pts${i.reviewAdjust>0?`, incl. +${i.reviewAdjust} review stood`:""})`:"WRONG (0 pts)",l=d=>d==="in_line"||d==="hitting"||d==="full_toss"?"drs-green":d==="umpires_call"?"drs-amber":"drs-red",c=d=>d.replace("_"," ").toUpperCase(),h=n.reviewed?`
      <div class="drs-panels">
        <div class="drs-panel ${l(tn.pitching)}">
          <div class="drs-panel-label">Pitching</div>
          <div class="drs-panel-val">${c(tn.pitching)}</div>
        </div>
        <div class="drs-panel ${l(tn.impact)}">
          <div class="drs-panel-label">Impact</div>
          <div class="drs-panel-val">${c(tn.impact)}</div>
        </div>
        <div class="drs-panel ${l(tn.wickets)}">
          <div class="drs-panel-label">Wickets</div>
          <div class="drs-panel-val">${c(tn.wickets)}</div>
        </div>
      </div>
      <div style="margin-top:4px;font-weight:800;font-size:16px;color:#b45309;">${n.banner}</div>
    `:"";Tp=`
    <div class="result-card">
      <div style="font-size:20px;font-weight:800;margin-bottom:6px;color:${i.correct?"#15803d":"#b91c1c"}">${a}</div>
      <div style="font-size:14px;opacity:0.9;margin-bottom:6px;">${tn.reason}</div>
      <div style="font-size:12px;opacity:0.75;">Decision time: ${t.toFixed(2)}s</div>
      ${YS()}
      ${h}
    </div>
  `;const u=()=>{Fe!=="drs_intro"&&Fe!=="deciding"||(Fe="replay",Et(),Tt.startReplay(tn,()=>{Vt.playResultStinger(i.correct),Zt?(Fe="result",WS(),Et()):(Fe=o?"match_over":"result",Et())}))};n.reviewed?(Fe="drs_intro",Et(),setTimeout(u,1200)):u()}let ir=null,Xs=null;function YS(){if(!ir)return"";const s=ir,e=s.fullToss?`${s.airLabel} ${nl(s.airDeg)} (full toss)`:`${s.airLabel} ${nl(s.airDeg)}`,t=s.fullToss?"":` · ${s.pitchLabel} ${nl(s.pitchDeg)}`;return`<div class="delivery-stats">${_n?.variation?`${_n.variation} · ${_n.lengthLabel??""} · `:""}${s.speedKmh.toFixed(1)} km/h · ${e}${t}</div>`}function Rp(s,e){Ws.push({samples:e.samples.filter(t=>t.t<=e.impactTime+1e-4),label:`${s.variation??"Ball"} · ${s.lengthLabel??""}`})}const of=["#f8fafc","#facc15","#38bdf8","#f472b6","#4ade80","#fb923c"];function fh(){return vn>=Ut.overs*6?null:Dt===0?{over:qt,plan:wn}:Dt>=6?{over:qt+1,plan:mo(zi(Mi,qt+1))}:null}function jS(){const s=fh();if(!s)return"";const e=s.plan.bowler,t=s.plan.batsmanHand==="right"?"right-handed":"left-handed";return`<div class="over-intro">
    <div class="over-intro-k">Over ${s.over}</div>
    <div class="over-intro-name">${e.name}</div>
    <div class="over-intro-type">${ph(e)}</div>
    <div class="over-intro-sub">${s.plan.initialSide} the wicket · to a ${t} batsman</div>
  </div>`}function Cp(){return`${Math.max(0,qt-1)}.${Math.max(0,Math.min(6,Dt))}`}function Et(s=""){Tt.updateScoreboard(Cp(),_i,Fe==="deciding"?Jr:null,Xs);const e=vn>0?Math.round(hs/vn*100):0,t=Ut.overs*6,n=Math.max(0,t-vn),i=window.innerHeight>window.innerWidth,r=_n?`${_n.bowler.name}, ${ph(_n.bowler)}, ${_n.bowlingSide} the wicket`:"Ready at the crease",o=Xs!==null?` &nbsp;|&nbsp; <strong>Last ball:</strong> ${Xs.toFixed(1)} km/h`:"";let a="";if(Ep)a='<div class="caption-banner">Restoring WebGL Context...</div>';else if(Fe==="ready"&&!Zt&&fh())a=jS();else if(Fe==="over_view")a=`<div class="over-legend"><div class="over-legend-t">Over ${qt} — all deliveries (actual path)</div>${Ws.map((v,m)=>`<div><span class="dot" style="background:${of[m%6]}"></span>${m+1}. ${v.label}</div>`).join("")}</div>`;else if(Fe==="bowling"&&uo)a=`<div class="caption-banner" style="font-size:15px;">${uo}</div>`;else if(Fe==="appeal"&&s)a=`<div class="caption-banner">${s}</div>`;else if(Fe==="deciding")a=`
      <div id="timer-ring" class="timer-ring">
        <span id="timer-val">${Jr.toFixed(1)}</span>
      </div>
    `;else if(Fe==="drs_intro"&&ho)a=`<div class="caption-banner">📺 ${ho.reviewingTeam==="batting"?"Batsman reviews":"Bowler reviews"} (T)</div>`;else if(Fe==="replay")a='<div class="hud-pill" style="font-weight:700;">Ball Tracking Replay (0.4x)</div>';else if(Fe==="result")a=Tp;else if(Fe==="match_over")if(Zt&&za.length>0)a=`
        <div class="result-card">
          <div style="font-size:20px;font-weight:900;margin-bottom:8px;">Final Standings</div>
          ${za.map((m,g)=>`<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;">
              <span>#${g+1} ${m.name}${m.disconnected?" (DC)":""}</span>
              <strong>${m.points} pts (${m.ballsJudged?Math.round(m.correct/m.ballsJudged*100):0}%)</strong>
            </div>`).join("")}
        </div>
      `;else{const v=cn?.requiredAccuracy,m=v?e>=v?`<div style="color:#15803d;font-weight:800;margin-top:6px;">Assignment Passed! (Required ${v}%)</div>`:`<div style="color:#b91c1c;font-weight:800;margin-top:6px;">Assignment Failed (Required ${v}%)</div>`:"";a=`
        <div class="result-card">
          <div style="font-size:22px;font-weight:900;margin-bottom:6px;">Match Complete!</div>
          <div>Total Points: <strong>${_i}</strong></div>
          <div>Accuracy: <strong>${e}%</strong> (${hs}/${vn})</div>
          ${m}
        </div>
      `}let l="";const c=Dt>=6&&Ws.length>0,h=!Zt&&c&&(Fe==="result"||Fe==="match_over"||Fe==="ready"&&Dt>=6)?'<button id="btn-view-over" class="btn btn-secondary-pill">🎯 View over</button>':"";if(Fe==="over_view")l='<button id="btn-close-over" class="btn btn-primary">Close</button>';else if(Zt&&Fe==="result")l=`<div class="bottom-actions"><button id="btn-mp-next" class="btn btn-primary" ${fo?"disabled":""}>${Mp()}</button></div>`;else if(!Zt&&(Fe==="ready"||Fe==="result")){const v=Fe==="ready"?fh()?"Start over":"Bowl":"Next";l=`<div class="bottom-actions">${h}<button id="btn-bowl" class="btn btn-primary">${v}</button></div>`}else Fe==="match_over"?l=Zt&&Sp&&wp?'<div style="display:flex;gap:10px;margin:0 auto;"><button id="btn-rematch" class="btn btn-primary">Rematch</button><button id="btn-back-menu" class="btn btn-primary" style="background:#475569;">Menu</button></div>':`<div class="bottom-actions">${h}<button id="btn-back-menu" class="btn btn-primary">Main Menu</button></div>`:Fe==="deciding"&&(l=`
      <div class="decision-row">
        <button id="btn-out" class="btn btn-decide btn-out" aria-label="Out (Y)">
          <span class="btn-ico">☝️</span><span class="btn-lbl">OUT</span><kbd>Y</kbd>
        </button>
        <button id="btn-not-out" class="btn btn-decide btn-not-out" aria-label="Not out (N)">
          <span class="btn-ico">✋</span><span class="btn-lbl">NOT OUT</span><kbd>N</kbd>
        </button>
      </div>
    `);const u=i&&!rf?'<div class="rotate-hint">Rotate for the best view <button id="btn-dismiss-hint" style="pointer-events:auto;background:none;border:none;color:#0369a1;font-weight:700;cursor:pointer;">✕</button></div>':"",d=!Zt&&(Fe==="ready"||Fe==="result"),f=Zt?`<div class="hud-pill" style="font-size:11px;min-width:130px;">
        <div style="font-weight:800;margin-bottom:2px;">Leaderboard</div>
        ${Ma.slice(0,6).map((v,m)=>`<div>${m+1}. ${v.name}${v.disconnected?" (DC)":""}: <strong>${v.points}</strong></div>`).join("")}
      </div>`:"",p=d?`<div style="display:flex;gap:6px;margin-top:4px;pointer-events:auto;flex-wrap:wrap;">
        ${["fpv","broadcast","keeper","square_leg"].map(v=>`<button data-cam="${v}" style="padding:4px 8px;border-radius:6px;border:1px solid rgba(255,255,255,0.25);background:${Tt.getCameraView()===v?"#2563eb":"rgba(15,23,42,0.75)"};color:#fff;font-size:11px;cursor:pointer;">${v.replace("_"," ")}</button>`).join("")}
      </div>`:"";VS.innerHTML=`
    <div class="hud-top">
      <div class="hud-pill">
        <div><strong>Pts:</strong> ${_i} &nbsp;|&nbsp; <strong>Acc:</strong> ${e}% &nbsp;|&nbsp; <strong>Left:</strong> ${n}${o}</div>
        <div style="font-size:12px;opacity:0.8;">${r} &nbsp;|&nbsp; DRS: Bat ${Qn.battingReviews}/1 · Bowl ${Qn.fieldingReviews}/1</div>
        ${p}
      </div>
      <div style="display:flex;gap:8px;align-items:flex-start;">
        ${f}
        <button id="btn-home" class="hud-home" aria-label="Home" title="Home">🏠</button>
        ${Fa.showFps?`<div class="hud-pill" id="fps-meter">${uh}</div>`:""}
      </div>
    </div>
    <div class="hud-center">
      ${u}
      ${a}
    </div>
    <div class="hud-bottom">${l}</div>
  `,document.getElementById("btn-bowl")?.addEventListener("click",$S),document.getElementById("btn-mp-next")?.addEventListener("click",()=>{Vt.unlock(),Vt.playUiClick(),bp()}),document.getElementById("btn-view-over")?.addEventListener("click",()=>{sf=Fe,Fe="over_view",Tt.showOverSummary(Ws.map((v,m)=>({samples:v.samples,color:of[m%6],label:String(m+1)}))),Et()}),document.getElementById("btn-close-over")?.addEventListener("click",()=>{Fe=sf,Tt.clearOverSummary(),Et()}),document.getElementById("btn-rematch")?.addEventListener("click",()=>Hi?.rematch()),document.getElementById("btn-back-menu")?.addEventListener("click",Hh),document.getElementById("btn-home")?.addEventListener("click",XS),document.getElementById("btn-out")?.addEventListener("click",()=>po("OUT")),document.getElementById("btn-not-out")?.addEventListener("click",()=>po("NOT_OUT")),document.querySelectorAll("[data-cam]").forEach(v=>{v.addEventListener("click",()=>{const m=v.getAttribute("data-cam");Tt.setCameraView(m),Et()})}),document.getElementById("btn-dismiss-hint")?.addEventListener("click",()=>{rf=!0,Et()})}let af=window.innerHeight>window.innerWidth;window.addEventListener("resize",()=>{const s=window.innerHeight>window.innerWidth;s!==af&&Fe!=="appeal"&&(af=s,Et())});window.addEventListener("keydown",s=>{if(Fe!=="deciding")return;const e=s.key.toLowerCase();e==="y"?po("OUT"):e==="n"&&po("NOT_OUT")});Et();Oa.init({onBackButton:()=>{if(jn.isVisible()){jn.handleBack()||confirm("Exit HOWZAT!?")&&Oa.exitApp();return}Tt.setPaused(!0),Vt.suspend();const s=performance.now();confirm("Pause / Quit match?")?(Tt.setPaused(!1),Vt.resume(),Hh()):(bo+=performance.now()-s,Tt.setPaused(!1),Vt.resume())},onPause:()=>{if(Tt.setPaused(!0),Vt.suspend(),cn&&jn.getUser()){const s=jn.getCareerSave();s&&kn.saveCareer(s)}},onResume:()=>{Tt.setPaused(!1),Vt.resume()}});export{_p as W};
