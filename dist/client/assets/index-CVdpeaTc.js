var Sm=Object.defineProperty;var wm=(s,e,t)=>e in s?Sm(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var L=(s,e,t)=>wm(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Tm={Club:60,Domestic:70,International:80,"Elite Panel":88},$a=[{id:"club-1",tier:"Club",title:"Village Green Cup",venue:"Oakfield Oval",conditions:"day",pitch:"flat",format:"limited",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-2",tier:"Club",title:"County Shield",venue:"Meadowbrook Park",conditions:"overcast",pitch:"green",format:"test",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-3",tier:"Club",title:"Harbour Twilight",venue:"Portside Ground",conditions:"night",pitch:"bouncy",format:"limited",overs:1,difficulty:"easy",requiredAccuracy:60},{id:"club-4",tier:"Club",title:"Dustbowl Derby",venue:"Redstone Club",conditions:"day",pitch:"dusty",format:"test",overs:1,difficulty:"realistic",requiredAccuracy:60},{id:"dom-1",tier:"Domestic",title:"Metro T20 Trophy",venue:"Apex Arena",conditions:"night",pitch:"flat",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-2",tier:"Domestic",title:"Highland Four-Day",venue:"Lochside Oval",conditions:"overcast",pitch:"green",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-3",tier:"Domestic",title:"Southern Blast",venue:"Velox Stadium",conditions:"day",pitch:"bouncy",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"dom-4",tier:"Domestic",title:"Plateau Championship",venue:"Deccan Bowl",conditions:"day",pitch:"dusty",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:70},{id:"int-1",tier:"International",title:"Emerald Isle Test",venue:"Gale Park",conditions:"overcast",pitch:"green",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-2",tier:"International",title:"Monsoon Cup ODI",venue:"Lotus Dome",conditions:"night",pitch:"dusty",format:"limited",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-3",tier:"International",title:"Outback Series",venue:"Sunburst Oval",conditions:"day",pitch:"bouncy",format:"test",overs:3,difficulty:"realistic",requiredAccuracy:80},{id:"int-4",tier:"International",title:"Capital Clash",venue:"Crown Pavilion",conditions:"night",pitch:"flat",format:"limited",overs:5,difficulty:"realistic",requiredAccuracy:80},{id:"elite-1",tier:"Elite Panel",title:"World Test Final",venue:"Sovereign Ground",conditions:"overcast",pitch:"green",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-2",tier:"Elite Panel",title:"Champions Night Final",venue:"Aurora Stadium",conditions:"night",pitch:"flat",format:"limited",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-3",tier:"Elite Panel",title:"Desert Decider",venue:"Mirage Arena",conditions:"day",pitch:"dusty",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88},{id:"elite-4",tier:"Elite Panel",title:"Grand Slam Trophy",venue:"Solaris Oval",conditions:"day",pitch:"bouncy",format:"test",overs:5,difficulty:"realistic",requiredAccuracy:88}];function Em(){return{tierIndex:0,assignmentIndex:0,umpireRating:1e3,completedAssignments:[],unlockedVenues:["Oakfield Oval"],activeMatch:null}}const Ot=20.12,Ks=1.22,ra=1.32,gs=.89,oo=.22,Fl=1,dn=.711,Am=.2286,tt=Am/2,Ts=.019,Ro=.072,st=Ro/2,Rm=.16,Cm=1.225,Pm=.47,Lm=Math.PI*st*st,Im=240,St=1/Im,Co=4,Po=2,Dm=1.6,Nm=.6,kl=1,Ka=1.65,mo=Ot+1.1;function Lo(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function We(s,e,t){return e+s()*(t-e)}function Bl(s,e,t){return Math.floor(s()*(t-e+1))+e}function Ht(s,e=.5){return s()<e}function $f(s,e){return e[Math.floor(s()*e.length)]}function Ri(s,...e){let t=s>>>0;for(const n of e)t^=n>>>0,t=Math.imul(t,2246822507)>>>0,t^=t>>>13,t=Math.imul(t,3266489909)>>>0,t^=t>>>16;return t>>>0}function wl(){return{battingReviews:1,fieldingReviews:1}}function Um(s,e=Ro){return s.truth==="UMPIRES_CALL"?!1:s.batFirst||s.batAfterPad?s.batFirst&&s.minMargin>=e:s.minMargin>=e}function Om(s){const{seed:e,decision:t,verdict:n,drsState:i}=s,r={...i};if(t===null||t==="WIDE"||t==="FAIR"||n.missesBody||n.truth==="WIDE"||n.truth==="FAIR")return{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r};if(Um(n,s.maxMargin??Ro))return{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r};const o=Lo(Ri(e,202)),a=t==="OUT"?"batting":"fielding";return Math.min(i.battingReviews,i.fieldingReviews)<=0||o()>=.4?{reviewed:!1,reviewingTeam:null,banner:null,overturned:!1,nextDrsState:r}:n.truth==="UMPIRES_CALL"?{reviewed:!0,reviewingTeam:a,banner:"Umpire's call",overturned:!1,nextDrsState:r}:n.truth!==t?{reviewed:!0,reviewingTeam:a,banner:"Decision overturned",overturned:!0,nextDrsState:r}:(r.battingReviews=0,r.fieldingReviews=0,{reviewed:!0,reviewingTeam:a,banner:"Decision stands",overturned:!1,nextDrsState:r})}function nu(s){const e=s.arm==="right"?"Right-arm":"Left-arm";switch(s.style){case"fast":return`${e} fast`;case"fast_medium":return`${e} fast-medium`;case"medium_fast":return`${e} medium-fast`;case"off_spin":return s.arm==="right"?"Right-arm off-spin":"Left-arm orthodox spin";case"leg_spin":return s.arm==="right"?"Right-arm leg-spin":"Left-arm wrist spin (chinaman)"}}const Rt=s=>({special:!0,speedMult:1,turnMult:1,driftMult:1,swingMult:1,seamMult:1,bounceDelta:0,paceRetentionDelta:0,...s}),kr={offBreak:Rt({key:"off_break",name:"Off-break",special:!1}),leftArmBreak:Rt({key:"stock_turn",name:"Stock (turns away)",special:!1}),legBreak:Rt({key:"leg_break",name:"Leg-break",special:!1}),chinaman:Rt({key:"chinaman",name:"Chinaman",special:!1}),seam:Rt({key:"stock",name:"Stock ball",special:!1})},zl={off_spin_right:[Rt({key:"doosra",name:"Doosra",turnMult:-.85,driftMult:-.6}),Rt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.3,bounceDelta:.07,speedMult:.97}),Rt({key:"arm_ball",name:"Arm ball",turnMult:.05,driftMult:-1.4,speedMult:1.08,bounceDelta:-.04,paceRetentionDelta:.04}),Rt({key:"carrom_ball",name:"Carrom ball",turnMult:-.7,driftMult:.2,speedMult:1.04})],off_spin_left:[Rt({key:"arm_ball",name:"Arm ball",turnMult:.05,driftMult:-1.4,speedMult:1.08,bounceDelta:-.04,paceRetentionDelta:.04}),Rt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.3,bounceDelta:.07,speedMult:.97}),Rt({key:"quicker_one",name:"Quicker one",turnMult:.4,speedMult:1.12,bounceDelta:-.03,paceRetentionDelta:.04})],leg_spin_right:[Rt({key:"googly",name:"Googly",turnMult:-.9,driftMult:-.5}),Rt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.2,bounceDelta:.08,speedMult:.97}),Rt({key:"flipper",name:"Flipper",turnMult:.1,driftMult:0,speedMult:1.1,bounceDelta:-.1,paceRetentionDelta:.06}),Rt({key:"slider",name:"Slider",turnMult:.15,driftMult:.4,speedMult:1.06,bounceDelta:-.05,paceRetentionDelta:.04})],leg_spin_left:[Rt({key:"wrong_un",name:"Wrong'un",turnMult:-.9,driftMult:-.5}),Rt({key:"top_spinner",name:"Top-spinner",turnMult:.12,driftMult:.2,bounceDelta:.08,speedMult:.97}),Rt({key:"flipper",name:"Flipper",turnMult:.1,driftMult:0,speedMult:1.1,bounceDelta:-.1,paceRetentionDelta:.06})],pace:[Rt({key:"inswinging_yorker",name:"Inswinging yorker",swingMult:1.2,swingDir:1,length:"yorker",speedMult:1.02}),Rt({key:"off_cutter",name:"Off-cutter",speedMult:.88,swingMult:.3,seamMult:1.8,seamDir:1}),Rt({key:"leg_cutter",name:"Leg-cutter",speedMult:.88,swingMult:.3,seamMult:1.8,seamDir:-1}),Rt({key:"slower_ball",name:"Slower ball",speedMult:.8,swingMult:.5,seamMult:.6,bounceDelta:-.03}),Rt({key:"reverse_swing",name:"Reverse swing",swingMult:1.3,lateSwing:.8,swingDir:1})]};function Fm(s,e,t){const n=t==="easy"?.12:.2,i=e()<n;let r,o;return s.style==="off_spin"?(r=s.arm==="right"?kr.offBreak:kr.leftArmBreak,o=zl[s.arm==="right"?"off_spin_right":"off_spin_left"]):s.style==="leg_spin"?(r=s.arm==="right"?kr.legBreak:kr.chinaman,o=zl[s.arm==="right"?"leg_spin_right":"leg_spin_left"]):(r=kr.seam,o=zl.pace),i?o[Math.floor(e()*o.length)%o.length]:r}function km(s){return s==="right"?1:-1}const Ou={yorker:"Yorker",full:"Full",good:"Good length",back_of_length:"Back of a length",short:"Short"};function Fu(s,e){if(e)switch(s){case"yorker":return[1.55,1.9];case"full":return[1.9,3];case"good":return[3,4.6];case"back_of_length":case"short":return[4.6,6.2]}switch(s){case"yorker":return[1.55,1.95];case"full":return[1.95,3.4];case"good":return[3.4,6];case"back_of_length":return[6,7.6];case"short":return[7.6,9.2]}}function Bm(s,e,t){const n=e();return t==="easy"?n<.35?"full":n<.85?"good":"back_of_length":s?n<.06?"yorker":n<.31?"full":n<.77?"good":"back_of_length":n<.08?"yorker":n<.33?"full":n<.67?"good":n<.9?"back_of_length":"short"}function oa(s){return Math.atan2(s.x,-s.z)*180/Math.PI}function ku(s,e){let t=s[0];for(const n of s)if(n.t<=e)t=n;else break;return t}function Kf(s,e){const t=s.releaseVel,n=Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)*3.6,i=s.batsmanHand==="right"?1:-1,r=oa(e.samples[1]?.vel??t),o=s.bowler.isSpinner;let a,l=0,c=0;const h=e.bounceTime==null||e.bouncePos==null;if(h)a=oa(ku(e.samples,e.impactTime-.005).vel)-r;else{const d=e.bounceTime,f=ku(e.samples,d-1e-4).vel,m=oa(f);a=m-r;const v=s.paceRetention;l=oa({x:f.x*v+s.seamDeviation+s.spinDeviation,z:f.z*v})-m,c=Math.atan2(Math.abs(f.y)*s.restitution,-f.z*v)*180/Math.PI}const u=d=>Math.round(d*10)/10||0;return{speedKmh:u(n),airLabel:o?"Drift":"Swing",airDeg:u(a*i),pitchLabel:o?"Spin":"Seam",pitchDeg:u(l*i),bounceDeg:u(c),fullToss:h}}function Hl(s){const e=Math.abs(s);return e<.1?"0.0°":`${e.toFixed(1)}° ${s>0?"in":"away"}`}function Yf(s,e){return e==="right"?s:-s}function zm(s,e){if(s===null)return{zone:"full_toss",margin:1};const t=Yf(s,e);return t>tt?{zone:"outside_leg",margin:t-tt}:t<-tt?{zone:"outside_off",margin:-tt-t}:{zone:"in_line",margin:Math.min(tt-Math.abs(t))}}function Hm(s,e,t){const n=Yf(s,e);if(n>=tt+st)return{zone:"outside_leg",margin:n-(tt+st)};if(n>tt)return{zone:"umpires_call",margin:Math.min(n-tt,tt+st-n)};if(n<-tt){const r=-n-tt;return r>=st?{zone:"outside_off",margin:r-st}:t?{zone:"umpires_call",margin:Math.min(r,st-r)}:{zone:"outside_off",margin:r}}return{zone:"in_line",margin:tt-Math.abs(n)}}function Vm(s,e){const t=Math.abs(s),n=t<=tt,i=e>=0&&e<=dn;if(n&&i){const l=tt-t,c=Math.min(e,dn-e);return{zone:"hitting",margin:Math.min(l,c)}}const r=Math.max(0,t-tt),o=e<0?-e:Math.max(0,e-dn),a=Math.hypot(r,o);return a<st?{zone:"umpires_call",margin:Math.min(a,st-a)}:{zone:"missing",margin:a-st}}function Gm(s,e){const t=e.shot!=="no_shot",n=zm(s.bouncePos?s.bouncePos.x:null,e.batsmanHand),i=Hm(s.impactPos.x,e.batsmanHand,t),r=Vm(s.stumpsPos.x,s.stumpsPos.y),o=Math.min(n.margin,i.margin,r.margin);if(s.batFirst)return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!0,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — bat before pad (inside edge)",minMargin:o};if(n.zone==="outside_leg")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — pitched outside leg",minMargin:o};if(i.zone==="outside_leg")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — impact outside leg",minMargin:o};if(i.zone==="outside_off"&&t)return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — impact outside off (shot offered)",minMargin:o};if(r.zone==="missing")return{truth:"NOT_OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:"NOT OUT — missing the stumps",minMargin:o};if(i.zone==="umpires_call"||r.zone==="umpires_call"){const h=i.zone==="umpires_call"&&r.zone==="umpires_call"?"impact & wickets":i.zone==="umpires_call"?"impact":"wickets";return{truth:"UMPIRES_CALL",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:`UMPIRE'S CALL — marginal on ${h}`,minMargin:o}}const a=n.zone==="full_toss"?"full toss":n.zone==="outside_off"?"pitched outside off":"pitched in line",l=i.zone==="outside_off"&&!t?"impact outside off (no shot offered)":"impact in line",c=`OUT — ${a}, ${l}, hitting stumps`;return{truth:"OUT",pitching:n.zone,impact:i.zone,wickets:r.zone,batFirst:!1,batAfterPad:s.batAfterPad,shotOffered:t,reason:c,minMargin:o}}function dt(s){return{x:s.x,y:s.y,z:s.z}}function Vl(s,e){const t=Math.hypot(s.x,s.y,s.z);if(t<1e-6)return{ax:0,ay:-9.81,az:0};const n=.5*Cm*Pm*Lm*t/Rm;return{ax:-n*s.x,ay:-9.81-n*s.y,az:-n*s.z}}function Br(s){const e=[],t=dt(s.releasePos),n=dt(s.releaseVel);let i=0,r=!1,o=null,a=null,l=!1,c=dt(s.padTarget),h=0,u=dt(n),d=!1,f=0,m=!1;const p=Math.ceil(5/St);e.push({t:i,pos:dt(t),vel:dt(n)});for(let U=0;U<p;U++){const k=dt(t),$=i;!d&&s.hasEdge&&s.batFirst&&t.z<=s.padTarget.z+.35&&(n.x+=s.edgeDeflection.x,n.y+=s.edgeDeflection.y,n.z+=s.edgeDeflection.z,d=!0);const V=Vl(n);let J=V.ax;const W=V.ay,oe=V.az;if(!l&&!r){const Q=Math.min(1,Math.max(0,(s.releasePos.z-t.z)/Math.max(1,s.releasePos.z-s.padTarget.z))),se=.4+1.2*Q*Q*(1+s.lateSwingFactor),be=.5+1*Q*Q;J+=s.swingAccel*se+s.driftAccel*be}if(n.x+=J*St,n.y+=W*St,n.z+=oe*St,t.x+=n.x*St,t.y+=n.y*St,t.z+=n.z*St,i+=St,t.y<=st&&(t.y=st,n.y<0&&(!r&&!l&&t.z>.2&&t.z<Ot?(r=!0,o=dt(t),a=i,n.y=Math.abs(n.y)*s.restitution,n.z*=s.paceRetention,n.x=n.x*s.paceRetention+s.seamDeviation+s.spinDeviation):(n.y=Math.abs(n.y)*.45,n.x*=.85,n.z*=.85)),l&&(n.x*=1-2.8*St,n.z*=1-2.8*St)),!l&&!s.missesBody&&t.z<=s.padTarget.z){const Q=k.z-t.z,se=Q>1e-6?(k.z-s.padTarget.z)/Q:1;h=$+se*St,c={x:k.x+se*(t.x-k.x),y:Math.max(st,k.y+se*(t.y-k.y)),z:s.padTarget.z},u=dt(n),l=!0;const be=c.x>=0?1:-1;n.x=be*(1.8+Math.abs(n.x)*.4),n.y=Math.max(.8,Math.abs(n.y)*.25),n.z=Math.abs(n.z)*.14+.8,!d&&s.hasEdge&&s.batAfterPad&&(n.x+=s.edgeDeflection.x,n.y+=s.edgeDeflection.y,d=!0)}else if(!l&&s.missesBody&&t.z<=0){const Q=k.z-t.z,se=Q>1e-6?k.z/Q:1;h=$+se*St,c={x:k.x+se*(t.x-k.x),y:Math.max(st,k.y+se*(t.y-k.y)),z:0},u=dt(n),l=!0,f=h+.35,m=!0}if((U%2===0||l)&&e.push({t:i,pos:dt(t),vel:dt(n)}),l&&!m){const Q=i-h,se=Math.hypot(n.x,n.y,n.z);if((Q>=Nm&&se<=Dm||Q>=kl)&&(f=i,m=!0,Q>=kl))break}if(m&&i>=f+.25)break}m||(f=h+kl);const g=[],y=dt(c),x=dt(u);let _=h,A=r,b={x:y.x,y:y.y,z:0},w=!1;g.push({t:_,pos:dt(y),vel:dt(x)});for(let U=0;U<480;U++){const k=dt(y),$=Vl(x),V=$.ax+(A?0:s.swingAccel*(1.6+1.2*s.lateSwingFactor)+s.driftAccel*1.5);if(x.x+=V*St,x.y+=$.ay*St,x.z+=$.az*St,y.x+=x.x*St,y.y+=x.y*St,y.z+=x.z*St,_+=St,y.y<=st&&(y.y=st,x.y<0&&(x.y=Math.abs(x.y)*s.restitution,x.z*=s.paceRetention,x.x=x.x*s.paceRetention+(A?0:s.seamDeviation+s.spinDeviation),A=!0)),y.z<=0){const J=k.z-y.z,W=J>1e-6?k.z/J:1;b={x:k.x+W*(y.x-k.x),y:Math.max(st,k.y+W*(y.y-k.y)),z:0},g.push({t:_,pos:dt(b),vel:dt(x)}),w=!0;break}U%2===0&&g.push({t:_,pos:dt(y),vel:dt(x)})}w||(b=dt(y));const C=[],S=dt(s.releasePos),M=dt(s.releaseVel);let D=0,O=!1;C.push({t:D,pos:dt(S),vel:dt(M)});for(let U=0;U<p;U++){const k=Vl(M);if(M.x+=k.ax*St,M.y+=k.ay*St,M.z+=k.az*St,S.x+=M.x*St,S.y+=M.y*St,S.z+=M.z*St,D+=St,S.y<=st&&(S.y=st,M.y<0&&!O&&(O=!0,M.y=Math.abs(M.y)*s.restitution,M.z*=s.paceRetention,M.x*=s.paceRetention)),U%2===0&&C.push({t:D,pos:dt(S),vel:dt(M)}),S.z<=s.padTarget.z||D>=h){C.push({t:D,pos:dt(S),vel:dt(M)});break}}return{samples:e,naturalSamples:C,predictedSamples:g,bouncePos:o,bounceTime:a,impactPos:c,impactTime:h,ballDeadTime:f,stumpsPos:b,batFirst:s.batFirst,batAfterPad:s.batAfterPad}}const Wm=[{name:"M. Siddu",arm:"right",style:"fast",isSpinner:!1},{name:"M. Vance",arm:"left",style:"fast",isSpinner:!1},{name:"T. Sterling",arm:"right",style:"fast_medium",isSpinner:!1},{name:"R. Kalyan",arm:"right",style:"medium_fast",isSpinner:!1},{name:"D. Morales",arm:"left",style:"medium_fast",isSpinner:!1},{name:"A. Perera",arm:"right",style:"off_spin",isSpinner:!0},{name:"K. Thorne",arm:"left",style:"off_spin",isSpinner:!0},{name:"S. Naidoo",arm:"right",style:"leg_spin",isSpinner:!0},{name:"J. Vance-Kerr",arm:"left",style:"leg_spin",isSpinner:!0}];function Jo(s){const e=Lo(s),t=$f(e,Wm),n=Ht(e,.5)?"over":"around",i=Ht(e,.25)?Bl(e,2,6):null,r=Ht(e,.72)?"right":"left",o=["A","A","A","B","B","B"];for(let c=o.length-1;c>0;c--){const h=Bl(e,0,c);[o[c],o[h]]=[o[h],o[c]]}const a=Ht(e,.5),l=Bl(e,1,6);return{bowler:t,initialSide:n,switchAtBall:i,batsmanHand:r,balance:o,aIsOut:a,ucBall:l}}function Xm(s,e,t){const n=Math.min(6,Math.max(1,e))-1;return t==="realistic"&&e===s.ucBall?"UMPIRES_CALL":s.balance[n]==="A"===s.aIsOut?"OUT":"NOT_OUT"}function qm(s,e,t){switch(s){case"green":return{restitution:We(t,.5,.57),paceRetention:We(t,.88,.93),seamMax:e?.2:1.55,spinMult:.55};case"dusty":return{restitution:We(t,.42,.5)-(Ht(t,.12)?.08:0),paceRetention:We(t,.78,.86),seamMax:e?.25:.6,spinMult:1.85};case"bouncy":return{restitution:We(t,.64,.72),paceRetention:We(t,.9,.95),seamMax:e?.12:.7,spinMult:.75};case"flat":default:return{restitution:We(t,.5,.55),paceRetention:We(t,.86,.91),seamMax:e?.1:.35,spinMult:.7}}}function $m(s,e,t,n,i,r="easy"){if(n)return{swingAccel:0,lateSwingFactor:0};let o=1;s==="overcast"?o=1.9:s==="night"&&(o=1.35),r==="realistic"&&(o*=s==="overcast"?1.75:s==="night"?1.6:1.45);const a=e==="test"?1.15:.85,l=e==="test"?(t==="dusty"||t==="flat")&&Ht(i,.25)?.5:.25:.12;return{swingAccel:(Ht(i,.5)?1:-1)*We(i,.2,o*a),lateSwingFactor:l}}function Km(s,e,t,n){if(!s.isSpinner)return{spinDeviation:0,driftAccel:0,spinRpm:We(n,900,1400)};let i=1;s.arm==="right"?i=s.style==="off_spin"?1:-1:i=s.style==="off_spin"?-1:1,e==="left"&&(i*=-1);const o=Ht(n,.14)?We(n,.15,.4):We(n,.75,1.85)*t,a=i*o,l=-i*We(n,.08,.28),c=We(n,1800,2600);return{spinDeviation:a,driftAccel:l,spinRpm:c}}function Ym(s,e,t){const n=e==="over"?We(t,.55,.72):We(t,.68,.88);return(s==="right"?e==="over"?-1:1:e==="over"?1:-1)*n}function jf(s){const{seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,forcedTarget:c,callMode:h="lbw_only",tighterCalls:u=!1}=s,d=Lo(e),f=i==="right"?1:-1;let m=!1,v=!1,p=!1;if(h==="lbw_wides"){const y=Lo(Ri(e,777)),x=y();x<.13?(m=!0,v=!0):x<.22&&(m=!0,v=!1,l==="realistic"&&y()<.25&&(p=!0))}let g;return c&&c!=="WIDE"&&c!=="FAIR"?g=c:l==="realistic"&&Ht(d,.17)?g="UMPIRES_CALL":g=Ht(d,.5)?"OUT":"NOT_OUT",Zf({seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,targetTruth:g,legSign:f,attempt:0,missesBody:m,isWide:v,wideUmpiresCall:p,tighterCalls:u})}function Zf(s){const{seed:e,bowler:t,bowlingSide:n,batsmanHand:i,conditions:r,pitch:o,format:a,difficulty:l,targetTruth:c,legSign:h,attempt:u,missesBody:d,isWide:f,wideUmpiresCall:m,tighterCalls:v=!1}=s,p=Lo(Ri(e,u+1));let g="missing_off";if(c==="NOT_OUT"){const re=p();re<.24?g="missing_off":re<.44?g="missing_leg":re<.66?g="missing_high":re<.84?g="outside_leg_pitch":g="outside_off_impact"}const y=Fm(t,p,l);let x=y.length??Bm(t.isSpinner,p,l);g==="missing_high"?x=t.isSpinner||p()<.5?"back_of_length":"short":x==="short"&&c!=="NOT_OUT"&&(x="back_of_length");const _=t.isSpinner?["forward_defence","sweep_miss","flick_miss","drive_miss","no_shot"]:["forward_defence","drive_miss","flick_miss","no_shot"],A=t.isSpinner?["forward_defence","back_defence","sweep_miss","flick_miss","no_shot"]:["forward_defence","back_defence","flick_miss","no_shot"],b=["back_defence","flick_miss","no_shot"];let w=$f(p,x==="yorker"?b:x==="full"?_:x==="good"?A:b);g==="outside_off_impact"&&w==="no_shot"&&(w="forward_defence");const C=t.style==="fast"?We(p,138,150):t.style==="fast_medium"?We(p,130,140):t.style==="medium_fast"?We(p,120,132):We(p,78,95),M=(t.isSpinner?Math.min(94,Math.max(78.5,C*y.speedMult)):C*y.speedMult)/3.6,D=km(i),O=u>=6?.35:u>=2?.65:1,U=qm(o,t.isSpinner,p);U.restitution+=y.bounceDelta,U.paceRetention=Math.min(.97,U.paceRetention+y.paceRetentionDelta);const k=$m(r,a,o,t.isSpinner,p,l);let $=k.swingAccel*y.swingMult*O;y.swingDir&&($=Math.abs($)*y.swingDir*D);const V=y.lateSwing??k.lateSwingFactor,J=l==="realistic";let{spinDeviation:W,driftAccel:oe,spinRpm:Q}=Km(t,i,U.spinMult,p);J&&(W*=1.3),W*=y.turnMult,oe*=y.driftMult,W*=O,oe*=O;let se=t.isSpinner?0:(Ht(p,.5)?1:-1)*We(p,.05,U.seamMax*(J?1.5:1))*O;se*=y.seamMult,y.seamDir&&!t.isSpinner&&(se=Math.abs(se)*y.seamDir*D);const be={x:Ym(t.arm,n,p),y:We(p,1.94,2.12),z:Ot-1.05};let He=w==="forward_defence"||w==="drive_miss"||w==="sweep_miss"?We(p,1.65,2.05):We(p,1.15,1.5);const K=l==="easy"?Ro+.025:.025;let Z=0,xe;const[he,Oe]=Fu(x,t.isSpinner);let ke=We(p,he,Oe);ke<He+.22&&(He=Math.max(1.05,ke-.22));const Ae=J&&!d&&!(c==="NOT_OUT"&&g==="outside_leg_pitch")&&u<4&&Ht(p,.1);Ae&&t.isSpinner&&g==="missing_high"&&(g=Ht(p,.5)?"missing_off":"missing_leg"),Ae&&(ke=-.8,He=Math.min(He,1.45),t.isSpinner||($=D*We(p,2.2,3.6)*O));const $e=J&&!d&&c==="UMPIRES_CALL"&&Ht(p,v?.42:.35),ne=J&&!d&&c==="OUT"&&Ht(p,v?.28:.22);if(d){const re=Ht(p,.65),_e=re?gs:oo;xe=re?-h*gs:h*oo;const Ce=Ht(p,.8);let ye;m?ye=_e+We(p,-.015,.015):re?ye=f?_e+(Ce?We(p,.03,.11):We(p,.12,.22)):_e-(Ce?We(p,.03,.11):We(p,.12,.22)):ye=f?_e+(Ce?We(p,.03,.09):We(p,.09,.14)):_e-(Ce?We(p,.03,.08):We(p,.07,.1)),Z=re?-h*ye:h*ye,w="no_shot"}else if(c==="OUT"){const re=l==="easy"?tt*.55:tt*.92;Z=We(p,-re,re)}else if(c==="UMPIRES_CALL")$e?Z=We(p,-tt*.75,tt*.75):Z=(Ht(p,.5)?1:-1)*(tt+We(p,.008,st*.7));else switch(g){case"missing_off":Z=-h*We(p,tt+K,tt+K+(J?v?.055:.09:.14));break;case"missing_leg":Z=h*We(p,tt+K,tt+K+(J?v?.055:.09:.14));break;case"missing_high":Z=We(p,-.08,.08);break;case"outside_leg_pitch":Z=h*We(p,.08,v?.15:.22);break;case"outside_off_impact":Z=-h*We(p,tt+K+(v?.01:.03),tt+K+(v?.08:.15));break}const de=!1,N=!1,Le=!1,ae=Le?{x:(Ht(p,.5)?1:-1)*(l==="easy"?.9:.35),y:l==="easy"?.35:.12,z:.4}:{x:0,y:0,z:0},Me=be.z/M;let ue=(Z-be.x)/Me;const Be=-M;let T=Ae?(re=>{const _e=Me*1.12;return(re-be.y)/_e+.5*9.81*_e})(g==="missing_high"&&c==="NOT_OUT"?.78:.36):(re=>{const _e=Math.max(.15,(be.z-re)/M);return-(be.y-st)/_e-.5*9.81*_e})(ke),H={seed:e,bowler:t,bowlingSide:n,batsmanHand:i,shot:w,conditions:r,pitch:o,format:a,difficulty:l,releasePos:be,releaseVel:{x:ue,y:T,z:Be},swingAccel:$,lateSwingFactor:V,seamDeviation:se,spinDeviation:W,driftAccel:oe,spinRpm:Q,restitution:U.restitution,paceRetention:U.paceRetention,padTarget:{x:Z,y:.35,z:He},batFirst:de,batAfterPad:N,hasEdge:Le,edgeDeflection:ae,appealIntensity:d?p()*.2:p(),variation:y.name,missesBody:d,isWide:f,wideLineX:xe},G=Br(H);if(ke>1)for(let re=0;re<8;re++){if(!G.bouncePos)T-=.4;else{const _e=ke-G.bouncePos.z;if(Math.abs(_e)<.05)break;T-=_e*.22}ue+=(Z-G.stumpsPos.x)/Me*.6,H={...H,releaseVel:{x:ue,y:T,z:Be}},G=Br(H)}else if(Ae){const re=g==="missing_high"&&c==="NOT_OUT"?.78:.42;for(let _e=0;_e<10;_e++){if(G.bouncePos!==null)T+=.8;else{const Ce=re-G.impactPos.y;if(Math.abs(Ce)<.04)break;T+=Math.max(-.6,Math.min(.6,Ce*1.1))}ue+=(Z-G.stumpsPos.x)/Me*.6,H={...H,releaseVel:{x:ue,y:T,z:Be}},G=Br(H)}}const ie=G.stumpsPos.y,j=dn+st+(l==="easy"?Ro+.04:.06),Pe=Ae?[.22,dn*.86]:l==="easy"?[.14,dn*.72]:[.1,dn*.86],ve=dn+st+.04,Ee=$e&&!Ae?dn+We(p,.006,st*.72):ne&&!Ae?dn-We(p,.012,.055):g==="missing_high"&&c==="NOT_OUT"?Ae?Math.min(ve,Math.max(ie,j)):Math.max(ie,j):Math.min(Math.max(ie,Pe[0]),Pe[1]);for(let re=0;re<12;re++){const _e=Z-G.stumpsPos.x,Ce=Ee-G.stumpsPos.y;if((!Ae||G.bouncePos===null)&&Math.abs(_e)<.008&&Math.abs(Ce)<.025)break;ue+=_e/Me*.75,G.bouncePos!==null?Ae?T+=.8:T-=Ce*1.4:T+=Math.max(-.4,Math.min(.4,Ce*.9)),H={...H,releaseVel:{x:ue,y:T,z:Be},padTarget:{x:G.impactPos.x,y:G.impactPos.y,z:He}},G=Br(H)}if(!d&&c==="NOT_OUT"&&g==="outside_leg_pitch"){const re=h*(tt+K+.05);G.bouncePos&&G.bouncePos.x*h<=tt+.01&&(ue+=(re-G.bouncePos.x)/Math.max(.2,G.bounceTime||.35),H={...H,releaseVel:{x:ue,y:T,z:Be}},G=Br(H))}let Ke=Gm(G,H);if(d){let re=G.stumpsPos.x;for(let lt=1;lt<G.samples.length;lt++){const F=G.samples[lt-1].pos,me=G.samples[lt].pos;if(F.z>=Fl&&me.z<=Fl){const Y=F.z-me.z,ee=Y>1e-6?(F.z-Fl)/Y:0;re=F.x+ee*(me.x-F.x);break}}const _e=re*h<=0;xe=_e?-h*gs:h*oo;const Ce=_e?gs:oo,ye=Math.abs(re),et=m&&Math.abs(ye-Ce)<=.025,Xe=!et&&ye>Ce;Ke={truth:et?"UMPIRES_CALL":Xe?"WIDE":"FAIR",pitching:"outside_off",impact:"outside_off",wickets:"missing",batFirst:!1,batAfterPad:!1,shotOffered:!1,reason:et?"UMPIRE'S CALL — ball clipped the wide line":Xe?"WIDE — ball passed outside the wide guideline":"FAIR DELIVERY — ball passed inside the wide guideline",minMargin:et?.01:.15,missesBody:!0,isWide:Xe,wideLineX:xe}}else{if((Ke.truth!==c||Ae&&G.bouncePos!==null)&&u<12)return Zf({...s,attempt:u+1});Ke={...Ke,missesBody:!1,isWide:!1}}let ce="Full toss";if(G.bouncePos){const re=G.bouncePos.z,_e=["yorker","full","good","back_of_length","short"];ce=Ou.short;for(const Ce of _e)if(re<=Fu(Ce,t.isSpinner)[1]){ce=Ou[Ce];break}}return H={...H,lengthLabel:ce},{params:H,simulation:G,verdict:Ke}}const jm=2;function Zm(s,e,t,n=null){if(s===null||e>Co||e<0)return{points:0,correct:!1,timedOut:s===null,reviewAdjust:0};if(n?.reviewed&&n.overturned)return{points:-2,correct:!1,timedOut:!1,reviewAdjust:-2};if(!(t==="UMPIRES_CALL"?!0:s===t))return{points:0,correct:!1,timedOut:!1,reviewAdjust:0};const r=e<=Po?5:3,o=n?.reviewed?jm:0;return{points:r+o,correct:!0,timedOut:!1,reviewAdjust:o}}function Jm(s,e){if(s<=0)return 0;const t=Math.min(3,1+Math.floor(Math.max(0,e-1)/3)*.5);return Math.round(s*t)}class Qm{constructor(){L(this,"ctx",null);L(this,"masterGain",null);L(this,"crowdGain",null);L(this,"sfxGain",null);L(this,"masterVol",.8);L(this,"crowdVol",.75);L(this,"sfxVol",.7);L(this,"muted",!1);L(this,"noiseBuf",null);document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.crowdGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.crowdGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume(),this.noiseBuf||(this.noiseBuf=this.createNoiseBuffer(4))}setVolumes(e,t,n,i){this.masterVol=e,this.crowdVol=t,this.sfxVol=n,this.muted=i,this.applyVolumes()}applyVolumes(){if(!this.ctx||!this.masterGain||!this.crowdGain||!this.sfxGain)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.masterVol,e,.02),this.crowdGain.gain.setTargetAtTime(this.crowdVol,e,.02),this.sfxGain.gain.setTargetAtTime(this.sfxVol,e,.02)}createNoiseBuffer(e){if(!this.ctx)return null;const t=Math.floor(this.ctx.sampleRate*e),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);let r=0,o=0,a=0;for(let l=0;l<t;l++){const c=Math.random()*2-1;r=.99765*r+c*.099046,o=.963*o+c*.2965164,a=.57*a+c*1.0526913,i[l]=(r+o+a+c*.1848)*.2}return n}connectPanned(e,t){const n=this.ctx;if(n.createStereoPanner){const i=n.createStereoPanner();i.pan.value=t,e.connect(i),i.connect(this.crowdGain)}else e.connect(this.crowdGain)}noiseBurst(e,t,n,i,r,o,a=0,l){const c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuf;const u=c.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(i,e),l&&u.frequency.exponentialRampToValueAtTime(l,e+t),u.Q.value=r;const d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(o,e+Math.min(.04,t*.3)),d.gain.exponentialRampToValueAtTime(1e-4,e+t),h.connect(u),u.connect(d),this.connectPanned(d,a),h.start(e,Math.random()*3),h.stop(e+t+.05)}clap(e,t,n){const i=1100+Math.random()*1300;this.noiseBurst(e,.035+Math.random()*.03,"bandpass",i,1.6,n,t),this.noiseBurst(e,.02,"highpass",3e3,.7,n*.4,t)}applause(){const t=this.ctx.currentTime+.03,n=2.6;for(let i=0;i<30;i++){const r=Math.random()*1.8-.9,o=.17+Math.random()*.1,a=Math.random()*.35,l=n*(.65+Math.random()*.35),c=.4+Math.random()*.3;for(let h=a;h<l;h+=o*(.92+Math.random()*.16)){const u=Math.min(1,h/.3)*Math.min(1,(l-h)/.8);u>.02&&this.clap(t+h,r,c*u)}}}groan(){const e=this.ctx,t=e.currentTime+.03,n=1.5,i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.5,t+.18),i.gain.setValueAtTime(.5,t+.55),i.gain.exponentialRampToValueAtTime(1e-4,t+n);for(const[o,a,l]of[[720,5,1],[1100,6,.55],[2500,8,.12]]){const c=e.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(o,t),c.frequency.exponentialRampToValueAtTime(o*.82,t+n),c.Q.value=a;const h=e.createGain();h.gain.value=l,i.connect(c),c.connect(h),this.connectPanned(h,0)}const r=e.createGain();r.gain.value=.4,r.connect(i);for(let o=0;o<14;o++){const a=e.createOscillator();a.type="sawtooth";const l=(o%3===0?230:150)*(.9+Math.random()*.2),c=t+Math.random()*.12;a.frequency.setValueAtTime(l*1.06,c),a.frequency.exponentialRampToValueAtTime(l,c+.25),a.frequency.exponentialRampToValueAtTime(l*.72,t+n),a.connect(r),a.start(c),a.stop(t+n+.05)}this.noiseBurst(t,n,"bandpass",900,1.2,.25,0,500)}playFootstep(e=!0){if(!this.ctx||!this.sfxGain)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?95:130,t),n.frequency.exponentialRampToValueAtTime(40,t+.05),i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(.001,t+.06),n.connect(i),i.connect(this.sfxGain),n.start(t),n.stop(t+.07)}sfxBurst(e,t,n,i,r,o,a=.002,l){const c=this.ctx;if(!this.noiseBuf||!this.sfxGain)return;const h=c.createBufferSource();h.buffer=this.noiseBuf;const u=c.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(i,e),l&&u.frequency.exponentialRampToValueAtTime(l,e+t),u.Q.value=r;const d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(o,e+a),d.gain.exponentialRampToValueAtTime(1e-4,e+t),h.connect(u),u.connect(d),d.connect(this.sfxGain),h.start(e,Math.random()*3),h.stop(e+t+.03)}sfxBody(e,t,n,i,r){const o=this.ctx,a=o.createOscillator(),l=o.createGain();a.type="sine",a.frequency.setValueAtTime(t,e),a.frequency.exponentialRampToValueAtTime(n,e+i),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(r,e+.003),l.gain.exponentialRampToValueAtTime(1e-4,e+i),a.connect(l),l.connect(this.sfxGain),a.start(e),a.stop(e+i+.02)}playRelease(e,t){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=Math.max(0,Math.min(1,(t-75)/75));this.sfxBody(n,95,42,.11,.3+.15*i),this.sfxBurst(n,.08,"bandpass",900,.8,.12,.004),this.sfxBurst(n+.01,e?.24:.2,"bandpass",e?600:500,1.1,.1+.12*i,e?.07:.05,e?1800:2600),e&&(this.sfxBurst(n+.06,.03,"highpass",2800,.7,.16,.001),this.sfxBody(n+.06,1400,900,.03,.03))}playPitchBounce(e,t=120){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=.6+.4*Math.max(0,Math.min(1,(t-75)/75)),r=e==="bouncy"?240:e==="dusty"?150:e==="green"?185:200,o=e==="bouncy"?2600:e==="dusty"?1300:e==="green"?1600:2100;this.sfxBody(n,r,70,.07,.28*i),this.sfxBurst(n,.05,"lowpass",o,.7,.55*i,.0015),e==="dusty"?this.sfxBurst(n+.004,.12,"bandpass",3800,.8,.08,.004,2200):e==="green"&&this.sfxBurst(n+.003,.06,"bandpass",700,1.2,.1,.003)}playPadImpact(e,t=!1){if(!this.ctx||!this.sfxGain||!this.noiseBuf)return;const n=this.ctx.currentTime,i=e?n+.012:n;e&&(this.sfxBurst(n,.045,"bandpass",2700,14,t?.5:.22,.001),this.sfxBody(n,1900,1650,.06,t?.08:.035)),this.sfxBody(i,140,55,.1,.38),this.sfxBurst(i,.08,"bandpass",650,.9,.7,.0015,380),this.sfxBurst(i+.002,.035,"bandpass",1700,2.2,.22,.001)}playHowzat(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(220,e),t.frequency.linearRampToValueAtTime(340,e+.18),t.frequency.linearRampToValueAtTime(260,e+.45),n.type="bandpass",n.frequency.setValueAtTime(900,e),n.Q.value=3,i.gain.setValueAtTime(.01,e),i.gain.linearRampToValueAtTime(.28,e+.06),i.gain.exponentialRampToValueAtTime(.001,e+.5),t.connect(n),n.connect(i),i.connect(this.sfxGain),t.start(e),t.stop(e+.52)}playStumpsHit(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=(n,i,r,o)=>{if(!this.ctx||!this.sfxGain)return;const a=[{ratio:1,weight:1,d:o},{ratio:1.58,weight:.65,d:o*.78},{ratio:2.34,weight:.35,d:o*.55}];for(const l of a){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(i*l.ratio,n),h.gain.setValueAtTime(.001,n),h.gain.linearRampToValueAtTime(r*l.weight,n+.002),h.gain.exponentialRampToValueAtTime(8e-4,n+l.d),c.connect(h),h.connect(this.sfxGain),c.start(n),c.stop(n+l.d+.01)}if(this.noiseBuf){const l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(i*2.2,n),c.Q.value=1.8;const h=this.ctx.createGain();h.gain.setValueAtTime(r*.9,n),h.gain.exponentialRampToValueAtTime(.001,n+.01),l.connect(c),c.connect(h),h.connect(this.sfxGain),l.start(n),l.stop(n+.015)}};t(e,690,.24,.055),t(e+.044,830,.2,.05),t(e+.098,1080,.13,.04)}playTimerTick(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(880,e),n.gain.setValueAtTime(.12,e),n.gain.exponentialRampToValueAtTime(.001,e+.06),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.07)}playResultStinger(e){!this.ctx||!this.crowdGain||!this.noiseBuf||(e?this.applause():this.groan())}playUiClick(){if(!this.ctx||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(620,e),n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.03),t.connect(n),n.connect(this.sfxGain),t.start(e),t.stop(e+.04)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const iu="170",e0=0,Bu=1,t0=2,su=1,Yc=2,bi=3,Ci=0,tn=1,gn=2,Yi=0,tr=1,jc=2,zu=3,Hu=4,n0=5,ds=100,i0=101,s0=102,r0=103,o0=104,a0=200,l0=201,c0=202,h0=203,Zc=204,Jc=205,u0=206,d0=207,f0=208,p0=209,m0=210,g0=211,v0=212,_0=213,x0=214,Qc=0,eh=1,th=2,hr=3,nh=4,ih=5,sh=6,rh=7,ru=0,y0=1,b0=2,ji=0,M0=1,S0=2,w0=3,Jf=4,T0=5,E0=6,A0=7,Vu="attached",R0="detached",Qf=300,ur=301,dr=302,oh=303,ah=304,Tl=306,wn=1e3,Xi=1001,rl=1002,ln=1003,ep=1004,ao=1005,Mn=1006,Ya=1007,Ti=1008,Pi=1009,tp=1010,np=1011,Io=1012,ou=1013,xs=1014,Yn=1015,Qo=1016,au=1017,lu=1018,fr=1020,ip=35902,sp=1021,rp=1022,In=1023,op=1024,ap=1025,nr=1026,pr=1027,cu=1028,hu=1029,lp=1030,uu=1031,du=1033,ja=33776,Za=33777,Ja=33778,Qa=33779,lh=35840,ch=35841,hh=35842,uh=35843,dh=36196,fh=37492,ph=37496,mh=37808,gh=37809,vh=37810,_h=37811,xh=37812,yh=37813,bh=37814,Mh=37815,Sh=37816,wh=37817,Th=37818,Eh=37819,Ah=37820,Rh=37821,el=36492,Ch=36494,Ph=36495,cp=36283,Lh=36284,Ih=36285,Dh=36286,Do=2300,No=2301,Gl=2302,Gu=2400,Wu=2401,Xu=2402,C0=2500,P0=0,hp=1,Nh=2,L0=3200,I0=3201,fu=0,D0=1,Vi="",Pt="srgb",cn="srgb-linear",El="linear",vt="srgb",Es=7680,qu=519,N0=512,U0=513,O0=514,up=515,F0=516,k0=517,B0=518,z0=519,Uh=35044,$u="300 es",Ei=2e3,ol=2001;class Rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ku=1234567;const go=Math.PI/180,mr=180/Math.PI;function kn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[s&255]+Qt[s>>8&255]+Qt[s>>16&255]+Qt[s>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Vt(s,e,t){return Math.max(e,Math.min(t,s))}function pu(s,e){return(s%e+e)%e}function H0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function V0(s,e,t){return s!==e?(t-s)/(e-s):0}function vo(s,e,t){return(1-t)*s+t*e}function G0(s,e,t,n){return vo(s,e,1-Math.exp(-t*n))}function W0(s,e=1){return e-Math.abs(pu(s,e*2)-e)}function X0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function q0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function $0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function K0(s,e){return s+Math.random()*(e-s)}function Y0(s){return s*(.5-Math.random())}function j0(s){s!==void 0&&(Ku=s);let e=Ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Z0(s){return s*go}function J0(s){return s*mr}function Q0(s){return(s&s-1)===0&&s!==0}function eg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function tg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ng(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const qn={DEG2RAD:go,RAD2DEG:mr,generateUUID:kn,clamp:Vt,euclideanModulo:pu,mapLinear:H0,inverseLerp:V0,lerp:vo,damp:G0,pingpong:W0,smoothstep:X0,smootherstep:q0,randInt:$0,randFloat:K0,randFloatSpread:Y0,seededRandom:j0,degToRad:Z0,radToDeg:J0,isPowerOfTwo:Q0,ceilPowerOfTwo:eg,floorPowerOfTwo:tg,setQuaternionFromProperEuler:ng,normalize:mt,denormalize:Kn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,n,i,r,o,a,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=i[0],p=i[3],g=i[6],y=i[1],x=i[4],_=i[7],A=i[2],b=i[5],w=i[8];return r[0]=o*v+a*y+l*A,r[3]=o*p+a*x+l*b,r[6]=o*g+a*_+l*w,r[1]=c*v+h*y+u*A,r[4]=c*p+h*x+u*b,r[7]=c*g+h*_+u*w,r[2]=d*v+f*y+m*A,r[5]=d*p+f*x+m*b,r[8]=d*g+f*_+m*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Wl=new Ze;function dp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Uo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ig(){const s=Uo("canvas");return s.style.display="block",s}const Yu={};function lo(s){s in Yu||(Yu[s]=!0,console.warn(s))}function sg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function rg(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function og(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const rt={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===vt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===vt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?El:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const ju=[.64,.33,.3,.6,.15,.06],Zu=[.2126,.7152,.0722],Ju=[.3127,.329],Qu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[cn]:{primaries:ju,whitePoint:Ju,transfer:El,toXYZ:Qu,fromXYZ:ed,luminanceCoefficients:Zu,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:ju,whitePoint:Ju,transfer:vt,toXYZ:Qu,fromXYZ:ed,luminanceCoefficients:Zu,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});let As;class ag{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=Uo("canvas")),As.width=e.width,As.height=e.height;const n=As.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Uo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lg=0;class fp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Xl(i[o].image)):r.push(Xl(i[o]))}else r=Xl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Xl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ag.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cg=0;class Gt extends Rr{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=Xi,i=Xi,r=Mn,o=Ti,a=In,l=Pi,c=Gt.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=kn(),this.name="",this.source=new fp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Qf;Gt.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,i=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,_=(f+1)/2,A=(g+1)/2,b=(h+d)/4,w=(u+v)/4,C=(m+p)/4;return x>_&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=b/n,r=w/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=C/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=w/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hg extends Rr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Gt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new fp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ys extends hg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class pp extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ug extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let p=1-a;const g=l*d+c*f+h*m+u*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const A=Math.sqrt(x),b=Math.atan2(A,g*y);p=Math.sin(p*b)/A,a=Math.sin(a*b)/A}const _=a*y;if(l=l*p+d*_,c=c*p+f*_,h=h*p+m*_,u=u*p+v*_,p===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ql=new R,td=new Zt;class Zn{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),la.subVectors(this.max,zr),Rs.subVectors(e.a,zr),Cs.subVectors(e.b,zr),Ps.subVectors(e.c,zr),Ni.subVectors(Cs,Rs),Ui.subVectors(Ps,Cs),Qi.subVectors(Rs,Ps);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-Qi.z,Qi.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,Qi.z,0,-Qi.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-Qi.y,Qi.x,0];return!$l(t,Rs,Cs,Ps,la)||(t=[1,0,0,0,1,0,0,0,1],!$l(t,Rs,Cs,Ps,la))?!1:(ca.crossVectors(Ni,Ui),t=[ca.x,ca.y,ca.z],$l(t,Rs,Cs,Ps,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const mi=[new R,new R,new R,new R,new R,new R,new R,new R],Vn=new R,aa=new Zn,Rs=new R,Cs=new R,Ps=new R,Ni=new R,Ui=new R,Qi=new R,zr=new R,la=new R,ca=new R,es=new R;function $l(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){es.fromArray(s,r);const a=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const dg=new Zn,Hr=new R,Kl=new R;class ci{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):dg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Hr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Kl)),this.expandByPoint(Hr.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gi=new R,Yl=new R,ha=new R,Oi=new R,jl=new R,ua=new R,Zl=new R;class Al{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yl.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Yl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ha),a=Oi.dot(this.direction),l=-Oi.dot(ha),c=Oi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yl).addScaledVector(ha,d),f}intersectSphere(e,t){gi.subVectors(e.center,this.origin);const n=gi.dot(this.direction),i=gi.dot(gi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,i,r){jl.subVectors(t,e),ua.subVectors(n,e),Zl.crossVectors(jl,ua);let o=this.direction.dot(Zl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);const l=a*this.direction.dot(ua.crossVectors(Oi,ua));if(l<0)return null;const c=a*this.direction.dot(jl.cross(Oi));if(c<0||l+c>o)return null;const h=-a*Oi.dot(Zl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ge{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,m,v,p){Ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,v,p)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ge().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,pg)}lookAt(e,t,n){const i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Fi.crossVectors(n,xn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Fi.crossVectors(n,xn)),Fi.normalize(),da.crossVectors(xn,Fi),i[0]=Fi.x,i[4]=da.x,i[8]=xn.x,i[1]=Fi.y,i[5]=da.y,i[9]=xn.y,i[2]=Fi.z,i[6]=da.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],y=n[3],x=n[7],_=n[11],A=n[15],b=i[0],w=i[4],C=i[8],S=i[12],M=i[1],D=i[5],O=i[9],U=i[13],k=i[2],$=i[6],V=i[10],J=i[14],W=i[3],oe=i[7],Q=i[11],se=i[15];return r[0]=o*b+a*M+l*k+c*W,r[4]=o*w+a*D+l*$+c*oe,r[8]=o*C+a*O+l*V+c*Q,r[12]=o*S+a*U+l*J+c*se,r[1]=h*b+u*M+d*k+f*W,r[5]=h*w+u*D+d*$+f*oe,r[9]=h*C+u*O+d*V+f*Q,r[13]=h*S+u*U+d*J+f*se,r[2]=m*b+v*M+p*k+g*W,r[6]=m*w+v*D+p*$+g*oe,r[10]=m*C+v*O+p*V+g*Q,r[14]=m*S+v*U+p*J+g*se,r[3]=y*b+x*M+_*k+A*W,r[7]=y*w+x*D+_*$+A*oe,r[11]=y*C+x*O+_*V+A*Q,r[15]=y*S+x*U+_*J+A*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15];return m*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+g*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=u*p*c-v*d*c+v*l*f-a*p*f-u*l*g+a*d*g,x=m*d*c-h*p*c-m*l*f+o*p*f+h*l*g-o*d*g,_=h*v*c-m*u*c+m*a*f-o*v*f-h*a*g+o*u*g,A=m*u*l-h*v*l-m*a*d+o*v*d+h*a*p-o*u*p,b=t*y+n*x+i*_+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=y*w,e[1]=(v*d*r-u*p*r-v*i*f+n*p*f+u*i*g-n*d*g)*w,e[2]=(a*p*r-v*l*r+v*i*c-n*p*c-a*i*g+n*l*g)*w,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*w,e[4]=x*w,e[5]=(h*p*r-m*d*r+m*i*f-t*p*f-h*i*g+t*d*g)*w,e[6]=(m*l*r-o*p*r-m*i*c+t*p*c+o*i*g-t*l*g)*w,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*w,e[8]=_*w,e[9]=(m*u*r-h*v*r-m*n*f+t*v*f+h*n*g-t*u*g)*w,e[10]=(o*v*r-m*a*r+m*n*c-t*v*c-o*n*g+t*a*g)*w,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*w,e[12]=A*w,e[13]=(h*v*i-m*u*i+m*n*d-t*v*d-h*n*p+t*u*p)*w,e[14]=(m*a*i-o*v*i-m*n*l+t*v*l+o*n*p-t*a*p)*w,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,v=o*h,p=o*u,g=a*u,y=l*c,x=l*h,_=l*u,A=n.x,b=n.y,w=n.z;return i[0]=(1-(v+g))*A,i[1]=(f+_)*A,i[2]=(m-x)*A,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(d+g))*b,i[6]=(p+y)*b,i[7]=0,i[8]=(m+x)*w,i[9]=(p-y)*w,i[10]=(1-(d+v))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ls.set(i[0],i[1],i[2]).length();const o=Ls.set(i[4],i[5],i[6]).length(),a=Ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Gn.copy(this);const c=1/r,h=1/o,u=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ei){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,m;if(a===Ei)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ol)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ei){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h;let m,v;if(a===Ei)m=(o+r)*u,v=-2*u;else if(a===ol)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ls=new R,Gn=new Ge,fg=new R(0,0,0),pg=new R(1,1,1),Fi=new R,da=new R,xn=new R,nd=new Ge,id=new Zt;class Jn{constructor(e=0,t=0,n=0,i=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class mp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mg=0;const sd=new R,Is=new Zt,vi=new Ge,fa=new R,Vr=new R,gg=new R,vg=new Zt,rd=new R(1,0,0),od=new R(0,1,0),ad=new R(0,0,1),ld={type:"added"},_g={type:"removed"},Ds={type:"childadded",child:null},Jl={type:"childremoved",child:null};class xt extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new R,t=new Jn,n=new Zt,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ze}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(od,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(od,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Vr,fa,this.up):vi.lookAt(fa,Vr,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),Is.setFromRotationMatrix(vi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_g),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xt.DEFAULT_UP=new R(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new R,_i=new R,Ql=new R,xi=new R,Ns=new R,Us=new R,cd=new R,ec=new R,tc=new R,nc=new R,ic=new ct,sc=new ct,rc=new ct;class Ln{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Wn.subVectors(e,t),i.cross(Wn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Wn.subVectors(i,t),_i.subVectors(n,t),Ql.subVectors(e,t);const o=Wn.dot(Wn),a=Wn.dot(_i),l=Wn.dot(Ql),c=_i.dot(_i),h=_i.dot(Ql),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(e,t,n,i){return Wn.subVectors(n,t),_i.subVectors(e,t),Wn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Wn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ln.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ns.subVectors(i,n),Us.subVectors(r,n),ec.subVectors(e,n);const l=Ns.dot(ec),c=Us.dot(ec);if(l<=0&&c<=0)return t.copy(n);tc.subVectors(e,i);const h=Ns.dot(tc),u=Us.dot(tc);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ns,o);nc.subVectors(e,r);const f=Ns.dot(nc),m=Us.dot(nc);if(m>=0&&f<=m)return t.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Us,a);const p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return cd.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(cd,a);const g=1/(p+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},pa={h:0,s:0,l:0};function oc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=pu(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=oc(o,r,e+1/3),this.g=oc(o,r,e),this.b=oc(o,r,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=gp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return rt.fromWorkingColorSpace(en.copy(this),e),Math.round(Vt(en.r*255,0,255))*65536+Math.round(Vt(en.g*255,0,255))*256+Math.round(Vt(en.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(en.copy(this),t);const n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Pt){rt.fromWorkingColorSpace(en.copy(this),e);const t=en.r,n=en.g,i=en.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(pa);const n=vo(ki.h,pa.h,t),i=vo(ki.s,pa.s,t),r=vo(ki.l,pa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ie;Ie.NAMES=gp;let xg=0;class Bn extends Rr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=kn(),this.name="",this.blending=tr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zc&&(n.blendSrc=this.blendSrc),this.blendDst!==Jc&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ct extends Bn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new R,ma=new le;class Ft{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uh&&(e.usage=this.usage),e}}class al extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vp extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Je extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}}let yg=0;const En=new Ge,ac=new xt,Os=new R,yn=new Zn,Gr=new Zn,qt=new R;class bt extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?vp:al)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(yn.min,Gr.min),yn.expandByPoint(qt),qt.addVectors(yn.max,Gr.max),yn.expandByPoint(qt)):(yn.expandByPoint(Gr.min),yn.expandByPoint(Gr.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(e,c),qt.add(Os)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new R,l[C]=new R;const c=new R,h=new R,u=new R,d=new le,f=new le,m=new le,v=new R,p=new R;function g(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[C].add(v),a[S].add(v),a[M].add(v),l[C].add(p),l[S].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){const M=y[C],D=M.start,O=M.count;for(let U=D,k=D+O;U<k;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new R,_=new R,A=new R,b=new R;function w(C){A.fromBufferAttribute(i,C),b.copy(A);const S=a[C];x.copy(S),x.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(b,S);const D=_.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,S=y.length;C<S;++C){const M=y[C],D=M.start,O=M.count;for(let U=D,k=D+O;U<k;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hd=new Ge,ts=new Al,ga=new ci,ud=new R,va=new R,_a=new R,xa=new R,lc=new R,ya=new R,dd=new R,ba=new R;class ze extends xt{constructor(e=new bt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(lc.fromBufferAttribute(u,e),o?ya.addScaledVector(lc,h):ya.addScaledVector(lc.sub(t),h))}t.add(ya)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(ga.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ga,ud)===null||ts.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(hd.copy(r).invert(),ts.copy(e.ray).applyMatrix4(hd),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,A=x;_<A;_+=3){const b=a.getX(_),w=a.getX(_+1),C=a.getX(_+2);i=Ma(this,g,e,n,c,h,u,b,w,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const y=a.getX(p),x=a.getX(p+1),_=a.getX(p+2);i=Ma(this,o,e,n,c,h,u,y,x,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,A=x;_<A;_+=3){const b=_,w=_+1,C=_+2;i=Ma(this,g,e,n,c,h,u,b,w,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const y=p,x=p+1,_=p+2;i=Ma(this,o,e,n,c,h,u,y,x,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function bg(s,e,t,n,i,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Ci,a),l===null)return null;ba.copy(a),ba.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ba);return c<t.near||c>t.far?null:{distance:c,point:ba.clone(),object:s}}function Ma(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,va),s.getVertexPosition(l,_a),s.getVertexPosition(c,xa);const h=bg(s,e,t,n,va,_a,xa,dd);if(h){const u=new R;Ln.getBarycoord(dd,va,_a,xa,u),i&&(h.uv=Ln.getInterpolatedAttribute(i,a,l,c,u,new le)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,a,l,c,u,new le)),o&&(h.normal=Ln.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};Ln.getNormal(va,_a,xa,d.normal),h.face=d,h.barycoord=u}return h}class Dn extends bt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function m(v,p,g,y,x,_,A,b,w,C,S){const M=_/w,D=A/C,O=_/2,U=A/2,k=b/2,$=w+1,V=C+1;let J=0,W=0;const oe=new R;for(let Q=0;Q<V;Q++){const se=Q*D-U;for(let be=0;be<$;be++){const He=be*M-O;oe[v]=He*y,oe[p]=se*x,oe[g]=k,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[p]=0,oe[g]=b>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(be/w),u.push(1-Q/C),J+=1}}for(let Q=0;Q<C;Q++)for(let se=0;se<w;se++){const be=d+se+$*Q,He=d+se+$*(Q+1),K=d+(se+1)+$*(Q+1),Z=d+(se+1)+$*Q;l.push(be,He,Z),l.push(He,K,Z),W+=6}a.addGroup(f,W,S),f+=W,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function sn(s){const e={};for(let t=0;t<s.length;t++){const n=gr(s[t]);for(const i in n)e[i]=n[i]}return e}function Mg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function _p(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const xp={clone:gr,merge:sn};var Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Bn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=Mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yp extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new R,fd=new le,pd=new le;class on extends yp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,fd,pd),t.subVectors(pd,fd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(go*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fs=-90,ks=1;class Tg extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new on(Fs,ks,e,t);i.layers=this.layers,this.add(i);const r=new on(Fs,ks,e,t);r.layers=this.layers,this.add(r);const o=new on(Fs,ks,e,t);o.layers=this.layers,this.add(o);const a=new on(Fs,ks,e,t);a.layers=this.layers,this.add(a);const l=new on(Fs,ks,e,t);l.layers=this.layers,this.add(l);const c=new on(Fs,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class bp extends Gt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ur,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Eg extends ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new bp(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dn(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Yi});r.uniforms.tEquirect.value=t;const o=new ze(i,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Mn),new Tg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const cc=new R,Ag=new R,Rg=new Ze;class hs{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=cc.subVectors(n,t).cross(Ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(cc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Rg.getNormalMatrix(e),i=this.coplanarPoint(cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new ci,Sa=new R;class mu{constructor(e=new hs,t=new hs,n=new hs,i=new hs,r=new hs,o=new hs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],v=i[10],p=i[11],g=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,p-f,_-g).normalize(),n[1].setComponents(l+r,d+c,p+f,_+g).normalize(),n[2].setComponents(l+o,d+h,p+m,_+y).normalize(),n[3].setComponents(l-o,d-h,p-m,_-y).normalize(),n[4].setComponents(l-a,d-u,p-v,_-x).normalize(),t===Ei)n[5].setComponents(l+a,d+u,p+v,_+x).normalize();else if(t===ol)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Sa.x=i.normal.x>0?e.max.x:e.min.x,Sa.y=i.normal.y>0?e.max.y:e.min.y,Sa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Mp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Cg(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class Nn extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){const y=g*d-o;for(let x=0;x<c;x++){const _=x*u-r;m.push(_,-y,0),v.push(0,0,1),p.push(x/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){const x=y+c*g,_=y+c*(g+1),A=y+1+c*(g+1),b=y+1+c*g;f.push(x,_,b),f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lg=`#ifdef USE_ALPHAHASH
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
#endif`,Ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Og=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kg=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qg=`#define PI 3.141592653589793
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
} // validated`,ev=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ov="gl_FragColor = linearToOutputTexel( gl_FragColor );",av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vv=`#ifdef USE_GRADIENTMAP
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
}`,_v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bv=`uniform bool receiveShadow;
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
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Av=`PhysicalMaterial material;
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
#endif`,Rv=`struct PhysicalMaterial {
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
}`,Cv=`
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
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bv=`#if defined( USE_POINTS_UV )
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
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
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
#endif`,qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jv=`#ifdef USE_NORMALMAP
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
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,v_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,O_=`#if DEPTH_PACKING == 3200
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
}`,F_=`#define DISTANCE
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
}`,k_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,Y_=`#define NORMAL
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
}`,j_=`#define NORMAL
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
}`,Z_=`#define PHONG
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
}`,J_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Pg,alphahash_pars_fragment:Lg,alphamap_fragment:Ig,alphamap_pars_fragment:Dg,alphatest_fragment:Ng,alphatest_pars_fragment:Ug,aomap_fragment:Og,aomap_pars_fragment:Fg,batching_pars_vertex:kg,batching_vertex:Bg,begin_vertex:zg,beginnormal_vertex:Hg,bsdfs:Vg,iridescence_fragment:Gg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:Xg,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Kg,color_fragment:Yg,color_pars_fragment:jg,color_pars_vertex:Zg,color_vertex:Jg,common:Qg,cube_uv_reflection_fragment:ev,defaultnormal_vertex:tv,displacementmap_pars_vertex:nv,displacementmap_vertex:iv,emissivemap_fragment:sv,emissivemap_pars_fragment:rv,colorspace_fragment:ov,colorspace_pars_fragment:av,envmap_fragment:lv,envmap_common_pars_fragment:cv,envmap_pars_fragment:hv,envmap_pars_vertex:uv,envmap_physical_pars_fragment:Mv,envmap_vertex:dv,fog_vertex:fv,fog_pars_vertex:pv,fog_fragment:mv,fog_pars_fragment:gv,gradientmap_pars_fragment:vv,lightmap_pars_fragment:_v,lights_lambert_fragment:xv,lights_lambert_pars_fragment:yv,lights_pars_begin:bv,lights_toon_fragment:Sv,lights_toon_pars_fragment:wv,lights_phong_fragment:Tv,lights_phong_pars_fragment:Ev,lights_physical_fragment:Av,lights_physical_pars_fragment:Rv,lights_fragment_begin:Cv,lights_fragment_maps:Pv,lights_fragment_end:Lv,logdepthbuf_fragment:Iv,logdepthbuf_pars_fragment:Dv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Uv,map_fragment:Ov,map_pars_fragment:Fv,map_particle_fragment:kv,map_particle_pars_fragment:Bv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:Hv,morphinstance_vertex:Vv,morphcolor_vertex:Gv,morphnormal_vertex:Wv,morphtarget_pars_vertex:Xv,morphtarget_vertex:qv,normal_fragment_begin:$v,normal_fragment_maps:Kv,normal_pars_fragment:Yv,normal_pars_vertex:jv,normal_vertex:Zv,normalmap_pars_fragment:Jv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:o_,dithering_fragment:a_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:h_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:d_,shadowmap_vertex:f_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:v_,skinnormal_vertex:__,specularmap_fragment:x_,specularmap_pars_fragment:y_,tonemapping_fragment:b_,tonemapping_pars_fragment:M_,transmission_fragment:S_,transmission_pars_fragment:w_,uv_pars_fragment:T_,uv_pars_vertex:E_,uv_vertex:A_,worldpos_vertex:R_,background_vert:C_,background_frag:P_,backgroundCube_vert:L_,backgroundCube_frag:I_,cube_vert:D_,cube_frag:N_,depth_vert:U_,depth_frag:O_,distanceRGBA_vert:F_,distanceRGBA_frag:k_,equirect_vert:B_,equirect_frag:z_,linedashed_vert:H_,linedashed_frag:V_,meshbasic_vert:G_,meshbasic_frag:W_,meshlambert_vert:X_,meshlambert_frag:q_,meshmatcap_vert:$_,meshmatcap_frag:K_,meshnormal_vert:Y_,meshnormal_frag:j_,meshphong_vert:Z_,meshphong_frag:J_,meshphysical_vert:Q_,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ox,sprite_vert:ax,sprite_frag:lx},ge={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ni={basic:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:sn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:sn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:sn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:sn([ge.points,ge.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:sn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:sn([ge.common,ge.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:sn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:sn([ge.sprite,ge.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:sn([ge.common,ge.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:sn([ge.lights,ge.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ni.physical={uniforms:sn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const wa={r:0,b:0,g:0},is=new Jn,cx=new Ge;function hx(s,e,t,n,i,r,o){const a=new Ie(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const _=m(y);_===null?g(a,l):_&&_.isColor&&(g(_,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,x){const _=m(x);_&&(_.isCubeTexture||_.mapping===Tl)?(h===void 0&&(h=new ze(new Dn(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:gr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),is.copy(x.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(is)),h.material.toneMapped=rt.getTransfer(_.colorSpace)!==vt,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ze(new Nn(2,2),new oi({name:"BackgroundMaterial",uniforms:gr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=rt.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,x){y.getRGB(wa,_p(s)),n.buffers.color.setClear(wa.r,wa.g,wa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:v,addToRenderList:p}}function ux(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(M,D,O,U,k){let $=!1;const V=u(U,O,D);r!==V&&(r=V,c(r.object)),$=f(M,U,O,k),$&&m(M,U,O,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(M,D,O,U),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,D,O){const U=O.wireframe===!0;let k=n[M.id];k===void 0&&(k={},n[M.id]=k);let $=k[D.id];$===void 0&&($={},k[D.id]=$);let V=$[U];return V===void 0&&(V=d(l()),$[U]=V),V}function d(M){const D=[],O=[],U=[];for(let k=0;k<t;k++)D[k]=0,O[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,D,O,U){const k=r.attributes,$=D.attributes;let V=0;const J=O.getAttributes();for(const W in J)if(J[W].location>=0){const Q=k[W];let se=$[W];if(se===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),Q===void 0||Q.attribute!==se||se&&Q.data!==se.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function m(M,D,O,U){const k={},$=D.attributes;let V=0;const J=O.getAttributes();for(const W in J)if(J[W].location>=0){let Q=$[W];Q===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));const se={};se.attribute=Q,Q&&Q.data&&(se.data=Q.data),k[W]=se,V++}r.attributes=k,r.attributesNum=V,r.index=U}function v(){const M=r.newAttributes;for(let D=0,O=M.length;D<O;D++)M[D]=0}function p(M){g(M,0)}function g(M,D){const O=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;O[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),k[M]!==D&&(s.vertexAttribDivisor(M,D),k[M]=D)}function y(){const M=r.newAttributes,D=r.enabledAttributes;for(let O=0,U=D.length;O<U;O++)D[O]!==M[O]&&(s.disableVertexAttribArray(O),D[O]=0)}function x(M,D,O,U,k,$,V){V===!0?s.vertexAttribIPointer(M,D,O,k,$):s.vertexAttribPointer(M,D,O,U,k,$)}function _(M,D,O,U){v();const k=U.attributes,$=O.getAttributes(),V=D.defaultAttributeValues;for(const J in $){const W=$[J];if(W.location>=0){let oe=k[J];if(oe===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){const Q=oe.normalized,se=oe.itemSize,be=e.get(oe);if(be===void 0)continue;const He=be.buffer,K=be.type,Z=be.bytesPerElement,xe=K===s.INT||K===s.UNSIGNED_INT||oe.gpuType===ou;if(oe.isInterleavedBufferAttribute){const he=oe.data,Oe=he.stride,ke=oe.offset;if(he.isInstancedInterleavedBuffer){for(let Ae=0;Ae<W.locationSize;Ae++)g(W.location+Ae,he.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ae=0;Ae<W.locationSize;Ae++)p(W.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,He);for(let Ae=0;Ae<W.locationSize;Ae++)x(W.location+Ae,se/W.locationSize,K,Q,Oe*Z,(ke+se/W.locationSize*Ae)*Z,xe)}else{if(oe.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)g(W.location+he,oe.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let he=0;he<W.locationSize;he++)p(W.location+he);s.bindBuffer(s.ARRAY_BUFFER,He);for(let he=0;he<W.locationSize;he++)x(W.location+he,se/W.locationSize,K,Q,se*Z,se/W.locationSize*he*Z,xe)}}else if(V!==void 0){const Q=V[J];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(W.location,Q);break;case 3:s.vertexAttrib3fv(W.location,Q);break;case 4:s.vertexAttrib4fv(W.location,Q);break;default:s.vertexAttrib1fv(W.location,Q)}}}}y()}function A(){C();for(const M in n){const D=n[M];for(const O in D){const U=D[O];for(const k in U)h(U[k].object),delete U[k];delete D[O]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const O in D){const U=D[O];for(const k in U)h(U[k].object),delete U[k];delete D[O]}delete n[M.id]}function w(M){for(const D in n){const O=n[D];if(O[M.id]===void 0)continue;const U=O[M.id];for(const k in U)h(U[k].object),delete U[k];delete O[M.id]}}function C(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function dx(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==In&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===Qo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Pi&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Yn&&!C)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function px(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new hs,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{const y=r?0:n,x=y*4;let _=g.clippingState||null;l.value=_,_=h(m,d,x,f);for(let A=0;A!==x;++A)_[A]=t[A];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,m!==!0||p===null){const g=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function mx(s){let e=new WeakMap;function t(o,a){return a===oh?o.mapping=ur:a===ah&&(o.mapping=dr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===oh||a===ah)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Eg(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class gu extends yp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ys=4,md=[.125,.215,.35,.446,.526,.582],fs=20,hc=new gu,gd=new Ie;let uc=null,dc=0,fc=0,pc=!1;const us=(1+Math.sqrt(5))/2,Bs=1/us,vd=[new R(-us,Bs,0),new R(us,Bs,0),new R(-Bs,0,us),new R(Bs,0,us),new R(0,us,-Bs),new R(0,us,Bs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class _d{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uc,dc,fc),this._renderer.xr.enabled=pc,e.scissorTest=!1,Ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Qo,format:In,colorSpace:cn,depthBuffer:!1},i=xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gx(r)),this._blurMaterial=vx(r,e,t)}return i}_compileMaterial(e){const t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,hc)}_sceneToCubeUV(e,t,n,i){const a=new on(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(gd),h.toneMapping=ji,h.autoClear=!1;const f=new Ct({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new ze(new Dn,f);let v=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(gd),v=!0);for(let g=0;g<6;g++){const y=g%3;y===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):y===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const x=this._cubeSize;Ta(i,y*x,g>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ur||e.mapping===dr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,hc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vd[(i-r-1)%vd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ze(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fs-1),v=r/m,p=isFinite(r)?1+Math.floor(h*v):fs;p>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${fs}`);const g=[];let y=0;for(let w=0;w<fs;++w){const C=w/v,S=Math.exp(-C*C/2);g.push(S),w===0?y+=S:w<p&&(y+=2*S)}for(let w=0;w<g.length;w++)g[w]=g[w]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const _=this._sizeLods[i],A=3*_*(i>x-Ys?i-x+Ys:0),b=4*(this._cubeSize-_);Ta(t,A,b,3*_,2*_),l.setRenderTarget(t),l.render(u,hc)}}function gx(s){const e=[],t=[],n=[];let i=s;const r=s-Ys+1+md.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Ys?l=md[o-s+Ys-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,p=2,g=1,y=new Float32Array(v*m*f),x=new Float32Array(p*m*f),_=new Float32Array(g*m*f);for(let b=0;b<f;b++){const w=b%3*2/3-1,C=b>2?0:-1,S=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];y.set(S,v*m*b),x.set(d,p*m*b);const M=[b,b,b,b,b,b];_.set(M,g*m*b)}const A=new bt;A.setAttribute("position",new Ft(y,v)),A.setAttribute("uv",new Ft(x,p)),A.setAttribute("faceIndex",new Ft(_,g)),e.push(A),i>Ys&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xd(s,e,t){const n=new ys(s,e,t);return n.texture.mapping=Tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function vx(s,e,t){const n=new Float32Array(fs),i=new R(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function yd(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function bd(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function vu(){return`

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
	`}function _x(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===oh||l===ah,h=l===ur||l===dr;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _d(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new _d(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function xx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&lo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function yx(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);for(const m in d.morphAttributes){const v=d.morphAttributes[m];for(let p=0,g=v.length;p<g;p++)e.remove(v[p])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)e.update(d[m],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const m in f){const v=f[m];for(let p=0,g=v.length;p<g;p++)e.update(v[p],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const A=y[x+0],b=y[x+1],w=y[x+2];d.push(A,b,b,w,w,A)}}else if(m!==void 0){const y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const A=x+0,b=x+1,w=x+2;d.push(A,b,b,w,w,A)}}else return;const p=new(dp(d)?vp:al)(d,1);p.version=v;const g=r.get(u);g&&e.remove(g),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function bx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];t.update(p,n,1)}function u(d,f,m,v){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],v[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let g=0;for(let y=0;y<m;y++)g+=f[y]*v[y];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mx(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Sx(s,e,t){const n=new WeakMap,i=new ct;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const b=new Float32Array(_*A*4*u),w=new pp(b,_,A,u);w.type=Yn,w.needsUpdate=!0;const C=x*4;for(let M=0;M<u;M++){const D=p[M],O=g[M],U=y[M],k=_*A*4*M;for(let $=0;$<D.count;$++){const V=$*C;f===!0&&(i.fromBufferAttribute(D,$),b[k+V+0]=i.x,b[k+V+1]=i.y,b[k+V+2]=i.z,b[k+V+3]=0),m===!0&&(i.fromBufferAttribute(O,$),b[k+V+4]=i.x,b[k+V+5]=i.y,b[k+V+6]=i.z,b[k+V+7]=0),v===!0&&(i.fromBufferAttribute(U,$),b[k+V+8]=i.x,b[k+V+9]=i.y,b[k+V+10]=i.z,b[k+V+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new le(_,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function wx(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Sp extends Gt{constructor(e,t,n,i,r,o,a,l,c,h=nr){if(h!==nr&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===nr&&(n=xs),n===void 0&&h===pr&&(n=fr),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const wp=new Gt,Md=new Sp(1,1),Tp=new pp,Ep=new ug,Ap=new bp,Sd=[],wd=[],Td=new Float32Array(16),Ed=new Float32Array(9),Ad=new Float32Array(4);function Cr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Sd[i];if(r===void 0&&(r=new Float32Array(i),Sd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Xt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Rl(s,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Tx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ex(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2fv(this.addr,e),Xt(t,e)}}function Ax(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;s.uniform3fv(this.addr,e),Xt(t,e)}}function Rx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4fv(this.addr,e),Xt(t,e)}}function Cx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Ad.set(n),s.uniformMatrix2fv(this.addr,!1,Ad),Xt(t,n)}}function Px(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Ed.set(n),s.uniformMatrix3fv(this.addr,!1,Ed),Xt(t,n)}}function Lx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Td.set(n),s.uniformMatrix4fv(this.addr,!1,Td),Xt(t,n)}}function Ix(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Dx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2iv(this.addr,e),Xt(t,e)}}function Nx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3iv(this.addr,e),Xt(t,e)}}function Ux(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4iv(this.addr,e),Xt(t,e)}}function Ox(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Fx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2uiv(this.addr,e),Xt(t,e)}}function kx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3uiv(this.addr,e),Xt(t,e)}}function Bx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4uiv(this.addr,e),Xt(t,e)}}function zx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Md.compareFunction=up,r=Md):r=wp,t.setTexture2D(e||r,i)}function Hx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ep,i)}function Vx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ap,i)}function Gx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Tp,i)}function Wx(s){switch(s){case 5126:return Tx;case 35664:return Ex;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Ix;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Ox;case 36294:return Fx;case 36295:return kx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Xx(s,e){s.uniform1fv(this.addr,e)}function qx(s,e){const t=Cr(e,this.size,2);s.uniform2fv(this.addr,t)}function $x(s,e){const t=Cr(e,this.size,3);s.uniform3fv(this.addr,t)}function Kx(s,e){const t=Cr(e,this.size,4);s.uniform4fv(this.addr,t)}function Yx(s,e){const t=Cr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jx(s,e){const t=Cr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Zx(s,e){const t=Cr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Jx(s,e){s.uniform1iv(this.addr,e)}function Qx(s,e){s.uniform2iv(this.addr,e)}function ey(s,e){s.uniform3iv(this.addr,e)}function ty(s,e){s.uniform4iv(this.addr,e)}function ny(s,e){s.uniform1uiv(this.addr,e)}function iy(s,e){s.uniform2uiv(this.addr,e)}function sy(s,e){s.uniform3uiv(this.addr,e)}function ry(s,e){s.uniform4uiv(this.addr,e)}function oy(s,e,t){const n=this.cache,i=e.length,r=Rl(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||wp,r[o])}function ay(s,e,t){const n=this.cache,i=e.length,r=Rl(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ep,r[o])}function ly(s,e,t){const n=this.cache,i=e.length,r=Rl(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Ap,r[o])}function cy(s,e,t){const n=this.cache,i=e.length,r=Rl(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Tp,r[o])}function hy(s){switch(s){case 5126:return Xx;case 35664:return qx;case 35665:return $x;case 35666:return Kx;case 35674:return Yx;case 35675:return jx;case 35676:return Zx;case 5124:case 35670:return Jx;case 35667:case 35671:return Qx;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}class uy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}}class dy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hy(t.type)}}class fy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const mc=/(\w+)(\])?(\[|\.)?/g;function Rd(s,e){s.seq.push(e),s.map[e.id]=e}function py(s,e,t){const n=s.name,i=n.length;for(mc.lastIndex=0;;){const r=mc.exec(n),o=mc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Rd(t,c===void 0?new uy(a,s,e):new dy(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new fy(a),Rd(t,u)),t=u}}}class tl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);py(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Cd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const my=37297;let gy=0;function vy(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Pd=new Ze;function _y(s){rt._getMatrix(Pd,rt.workingColorSpace,s);const e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case El:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ld(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+vy(s.getShaderSource(e),o)}else return i}function xy(s,e){const t=_y(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yy(s,e){let t;switch(e){case M0:t="Linear";break;case S0:t="Reinhard";break;case w0:t="Cineon";break;case Jf:t="ACESFilmic";break;case E0:t="AgX";break;case A0:t="Neutral";break;case T0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ea=new R;function by(){rt.getLuminanceCoefficients(Ea);const s=Ea.x.toFixed(4),e=Ea.y.toFixed(4),t=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function My(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Sy(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wy(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function co(s){return s!==""}function Id(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(s){return s.replace(Ty,Ay)}const Ey=new Map;function Ay(s,e){let t=Qe[e];if(t===void 0){const n=Ey.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oh(t)}const Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(s){return s.replace(Ry,Cy)}function Cy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ud(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Py(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===su?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ly(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ur:case dr:e="ENVMAP_TYPE_CUBE";break;case Tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Iy(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case dr:e="ENVMAP_MODE_REFRACTION";break}return e}function Dy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ru:e="ENVMAP_BLENDING_MULTIPLY";break;case y0:e="ENVMAP_BLENDING_MIX";break;case b0:e="ENVMAP_BLENDING_ADD";break}return e}function Ny(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Uy(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Py(t),c=Ly(t),h=Iy(t),u=Dy(t),d=Ny(t),f=My(t),m=Sy(r),v=i.createProgram();let p,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),g.length>0&&(g+=`
`)):(p=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),g=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Qe.tonemapping_pars_fragment:"",t.toneMapping!==ji?yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,xy("linearToOutputTexel",t.outputColorSpace),by(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),o=Oh(o),o=Id(o,t),o=Dd(o,t),a=Oh(a),a=Id(a,t),a=Dd(a,t),o=Nd(o),a=Nd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=y+p+o,_=y+g+a,A=Cd(i,i.VERTEX_SHADER,x),b=Cd(i,i.FRAGMENT_SHADER,_);i.attachShader(v,A),i.attachShader(v,b),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function w(D){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(v).trim(),U=i.getShaderInfoLog(A).trim(),k=i.getShaderInfoLog(b).trim();let $=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,b);else{const J=Ld(i,A,"vertex"),W=Ld(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+J+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||k==="")&&(V=!1);V&&(D.diagnostics={runnable:$,programLog:O,vertexShader:{log:U,prefix:p},fragmentShader:{log:k,prefix:g}})}i.deleteShader(A),i.deleteShader(b),C=new tl(i,v),S=wy(i,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,my)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=b,this}let Oy=0;class Fy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ky(e),t.set(e,n)),n}}class ky{constructor(e){this.id=Oy++,this.code=e,this.usedTimes=0}}function By(s,e,t,n,i,r,o){const a=new mp,l=new Fy,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,D,O,U){const k=O.fog,$=U.geometry,V=S.isMeshStandardMaterial?O.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),W=J&&J.mapping===Tl?J.image.height:null,oe=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const Q=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,se=Q!==void 0?Q.length:0;let be=0;$.morphAttributes.position!==void 0&&(be=1),$.morphAttributes.normal!==void 0&&(be=2),$.morphAttributes.color!==void 0&&(be=3);let He,K,Z,xe;if(oe){const pt=ni[oe];He=pt.vertexShader,K=pt.fragmentShader}else He=S.vertexShader,K=S.fragmentShader,l.update(S),Z=l.getVertexShaderID(S),xe=l.getFragmentShaderID(S);const he=s.getRenderTarget(),Oe=s.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,Ae=U.isBatchedMesh===!0,$e=!!S.map,ne=!!S.matcap,de=!!J,N=!!S.aoMap,Le=!!S.lightMap,ae=!!S.bumpMap,Me=!!S.normalMap,ue=!!S.displacementMap,Be=!!S.emissiveMap,Re=!!S.metalnessMap,P=!!S.roughnessMap,T=S.anisotropy>0,H=S.clearcoat>0,G=S.dispersion>0,ie=S.iridescence>0,j=S.sheen>0,Pe=S.transmission>0,ve=T&&!!S.anisotropyMap,Ee=H&&!!S.clearcoatMap,Ke=H&&!!S.clearcoatNormalMap,ce=H&&!!S.clearcoatRoughnessMap,re=ie&&!!S.iridescenceMap,_e=ie&&!!S.iridescenceThicknessMap,Ce=j&&!!S.sheenColorMap,ye=j&&!!S.sheenRoughnessMap,et=!!S.specularMap,Xe=!!S.specularColorMap,lt=!!S.specularIntensityMap,F=Pe&&!!S.transmissionMap,me=Pe&&!!S.thicknessMap,Y=!!S.gradientMap,ee=!!S.alphaMap,Te=S.alphaTest>0,Se=!!S.alphaHash,Ye=!!S.extensions;let It=ji;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(It=s.toneMapping);const Jt={shaderID:oe,shaderType:S.type,shaderName:S.name,vertexShader:He,fragmentShader:K,defines:S.defines,customVertexShaderID:Z,customFragmentShaderID:xe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:cn,alphaToCoverage:!!S.alphaToCoverage,map:$e,matcap:ne,envMap:de,envMapMode:de&&J.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:Le,bumpMap:ae,normalMap:Me,displacementMap:d&&ue,emissiveMap:Be,normalMapObjectSpace:Me&&S.normalMapType===D0,normalMapTangentSpace:Me&&S.normalMapType===fu,metalnessMap:Re,roughnessMap:P,anisotropy:T,anisotropyMap:ve,clearcoat:H,clearcoatMap:Ee,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ce,dispersion:G,iridescence:ie,iridescenceMap:re,iridescenceThicknessMap:_e,sheen:j,sheenColorMap:Ce,sheenRoughnessMap:ye,specularMap:et,specularColorMap:Xe,specularIntensityMap:lt,transmission:Pe,transmissionMap:F,thicknessMap:me,gradientMap:Y,opaque:S.transparent===!1&&S.blending===tr&&S.alphaToCoverage===!1,alphaMap:ee,alphaTest:Te,alphaHash:Se,combine:S.combine,mapUv:$e&&v(S.map.channel),aoMapUv:N&&v(S.aoMap.channel),lightMapUv:Le&&v(S.lightMap.channel),bumpMapUv:ae&&v(S.bumpMap.channel),normalMapUv:Me&&v(S.normalMap.channel),displacementMapUv:ue&&v(S.displacementMap.channel),emissiveMapUv:Be&&v(S.emissiveMap.channel),metalnessMapUv:Re&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:ve&&v(S.anisotropyMap.channel),clearcoatMapUv:Ee&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(S.sheenRoughnessMap.channel),specularMapUv:et&&v(S.specularMap.channel),specularColorMapUv:Xe&&v(S.specularColorMap.channel),specularIntensityMapUv:lt&&v(S.specularIntensityMap.channel),transmissionMapUv:F&&v(S.transmissionMap.channel),thicknessMapUv:me&&v(S.thicknessMap.channel),alphaMapUv:ee&&v(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Me||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!$.attributes.uv&&($e||ee),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Oe,skinning:U.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:$e&&S.map.isVideoTexture===!0&&rt.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:Be&&S.emissiveMap.isVideoTexture===!0&&rt.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gn,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ye&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&S.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function g(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(M,S),x(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const M=m[S.type];let D;if(M){const O=ni[M];D=xp.clone(O.uniforms)}else D=S.uniforms;return D}function A(S,M){let D;for(let O=0,U=h.length;O<U;O++){const k=h[O];if(k.cacheKey===M){D=k,++D.usedTimes;break}}return D===void 0&&(D=new Uy(s,M,S,r),h.push(D)),D}function b(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:C}}function zy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Hy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Od(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,v,p){let g=s[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:p},s[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=v,g.group=p),e++,g}function a(u,d,f,m,v,p){const g=o(u,d,f,m,v,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function l(u,d,f,m,v,p){const g=o(u,d,f,m,v,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function c(u,d){t.length>1&&t.sort(u||Hy),n.length>1&&n.sort(d||Od),i.length>1&&i.sort(d||Od)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Vy(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Fd,s.set(n,[o])):i>=r.length?(o=new Fd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Gy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ie};break;case"SpotLight":t={position:new R,direction:new R,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Wy(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Xy=0;function qy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $y(s){const e=new Gy,t=Wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new Ge,o=new Ge;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,y=0,x=0,_=0,A=0,b=0,w=0;c.sort(qy);for(let S=0,M=c.length;S<M;S++){const D=c[S],O=D.color,U=D.intensity,k=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*U,u+=O.g*U,d+=O.b*U;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],U);w++}else if(D.isDirectionalLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,W=t.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=V,f++}else if(D.isSpotLight){const V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(O).multiplyScalar(U),V.distance=k,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[v]=V;const J=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,J.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[v]=J.matrix,D.castShadow){const W=t.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=$,_++}v++}else if(D.isRectAreaLight){const V=e.get(D);V.color.copy(O).multiplyScalar(U),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=V,p++}else if(D.isPointLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const J=D.shadow,W=t.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=D.shadow.matrix,x++}n.point[m]=V,m++}else if(D.isHemisphereLight){const V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(U),V.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[g]=V,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==p||C.hemiLength!==g||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==A||C.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,C.directionalLength=f,C.pointLength=m,C.spotLength=v,C.rectAreaLength=p,C.hemiLength=g,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=A,C.numLightProbes=w,n.version=Xy++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0;const p=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const x=c[g];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(x.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function kd(s){const e=new $y(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ky(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new kd(s),e.set(i,[a])):r>=o.length?(a=new kd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Yy extends Bn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=L0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jy extends Bn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
}`;function Qy(s,e,t){let n=new mu;const i=new le,r=new le,o=new ct,a=new Yy({depthPacking:I0}),l=new jy,c={},h=t.maxTextureSize,u={[Ci]:tn,[tn]:Ci,[gn]:gn},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new bt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ze(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=su;let g=this.type;this.render=function(b,w,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Yi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const U=g!==bi&&this.type===bi,k=g===bi&&this.type!==bi;for(let $=0,V=b.length;$<V;$++){const J=b[$],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const oe=W.getFrameExtents();if(i.multiply(oe),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/oe.x),i.x=r.x*oe.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/oe.y),i.y=r.y*oe.y,W.mapSize.y=r.y)),W.map===null||U===!0||k===!0){const se=this.type!==bi?{minFilter:ln,magFilter:ln}:{};W.map!==null&&W.map.dispose(),W.map=new ys(i.x,i.y,se),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const Q=W.getViewportCount();for(let se=0;se<Q;se++){const be=W.getViewport(se);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),O.viewport(o),W.updateMatrices(J,se),n=W.getFrustum(),_(w,C,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===bi&&y(W,C),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(S,M,D)};function y(b,w){const C=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ys(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(w,null,C,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(w,null,C,f,v,null)}function x(b,w,C,S){let M=null;const D=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)M=D;else if(M=C.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const O=M.uuid,U=w.uuid;let k=c[O];k===void 0&&(k={},c[O]=k);let $=k[U];$===void 0&&($=M.clone(),k[U]=$,w.addEventListener("dispose",A)),M=$}if(M.visible=w.visible,M.wireframe=w.wireframe,S===bi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=s.properties.get(M);O.light=C}return M}function _(b,w,C,S,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===bi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const U=e.update(b),k=b.material;if(Array.isArray(k)){const $=U.groups;for(let V=0,J=$.length;V<J;V++){const W=$[V],oe=k[W.materialIndex];if(oe&&oe.visible){const Q=x(b,oe,S,M);b.onBeforeShadow(s,b,w,C,U,Q,W),s.renderBufferDirect(C,null,U,Q,b,W),b.onAfterShadow(s,b,w,C,U,Q,W)}}}else if(k.visible){const $=x(b,k,S,M);b.onBeforeShadow(s,b,w,C,U,$,null),s.renderBufferDirect(C,null,U,$,b,null),b.onAfterShadow(s,b,w,C,U,$,null)}}const O=b.children;for(let U=0,k=O.length;U<k;U++)_(O[U],w,C,S,M)}function A(b){b.target.removeEventListener("dispose",A);for(const C in c){const S=c[C],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const eb={[Qc]:eh,[th]:sh,[nh]:rh,[hr]:ih,[eh]:Qc,[sh]:th,[rh]:nh,[ih]:hr};function tb(s,e){function t(){let F=!1;const me=new ct;let Y=null;const ee=new ct(0,0,0,0);return{setMask:function(Te){Y!==Te&&!F&&(s.colorMask(Te,Te,Te,Te),Y=Te)},setLocked:function(Te){F=Te},setClear:function(Te,Se,Ye,It,Jt){Jt===!0&&(Te*=It,Se*=It,Ye*=It),me.set(Te,Se,Ye,It),ee.equals(me)===!1&&(s.clearColor(Te,Se,Ye,It),ee.copy(me))},reset:function(){F=!1,Y=null,ee.set(-1,0,0,0)}}}function n(){let F=!1,me=!1,Y=null,ee=null,Te=null;return{setReversed:function(Se){if(me!==Se){const Ye=e.get("EXT_clip_control");me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const It=Te;Te=null,this.setClear(It)}me=Se},getReversed:function(){return me},setTest:function(Se){Se?he(s.DEPTH_TEST):Oe(s.DEPTH_TEST)},setMask:function(Se){Y!==Se&&!F&&(s.depthMask(Se),Y=Se)},setFunc:function(Se){if(me&&(Se=eb[Se]),ee!==Se){switch(Se){case Qc:s.depthFunc(s.NEVER);break;case eh:s.depthFunc(s.ALWAYS);break;case th:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case nh:s.depthFunc(s.EQUAL);break;case ih:s.depthFunc(s.GEQUAL);break;case sh:s.depthFunc(s.GREATER);break;case rh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ee=Se}},setLocked:function(Se){F=Se},setClear:function(Se){Te!==Se&&(me&&(Se=1-Se),s.clearDepth(Se),Te=Se)},reset:function(){F=!1,Y=null,ee=null,Te=null,me=!1}}}function i(){let F=!1,me=null,Y=null,ee=null,Te=null,Se=null,Ye=null,It=null,Jt=null;return{setTest:function(pt){F||(pt?he(s.STENCIL_TEST):Oe(s.STENCIL_TEST))},setMask:function(pt){me!==pt&&!F&&(s.stencilMask(pt),me=pt)},setFunc:function(pt,zn,fi){(Y!==pt||ee!==zn||Te!==fi)&&(s.stencilFunc(pt,zn,fi),Y=pt,ee=zn,Te=fi)},setOp:function(pt,zn,fi){(Se!==pt||Ye!==zn||It!==fi)&&(s.stencilOp(pt,zn,fi),Se=pt,Ye=zn,It=fi)},setLocked:function(pt){F=pt},setClear:function(pt){Jt!==pt&&(s.clearStencil(pt),Jt=pt)},reset:function(){F=!1,me=null,Y=null,ee=null,Te=null,Se=null,Ye=null,It=null,Jt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,v=!1,p=null,g=null,y=null,x=null,_=null,A=null,b=null,w=new Ie(0,0,0),C=0,S=!1,M=null,D=null,O=null,U=null,k=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,J=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=J>=2);let oe=null,Q={};const se=s.getParameter(s.SCISSOR_BOX),be=s.getParameter(s.VIEWPORT),He=new ct().fromArray(se),K=new ct().fromArray(be);function Z(F,me,Y,ee){const Te=new Uint8Array(4),Se=s.createTexture();s.bindTexture(F,Se),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<Y;Ye++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,ee,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(me+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return Se}const xe={};xe[s.TEXTURE_2D]=Z(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=Z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=Z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=Z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(s.DEPTH_TEST),o.setFunc(hr),ae(!1),Me(Bu),he(s.CULL_FACE),N(Yi);function he(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Oe(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function ke(F,me){return u[F]!==me?(s.bindFramebuffer(F,me),u[F]=me,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=me),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=me),!0):!1}function Ae(F,me){let Y=f,ee=!1;if(F){Y=d.get(me),Y===void 0&&(Y=[],d.set(me,Y));const Te=F.textures;if(Y.length!==Te.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let Se=0,Ye=Te.length;Se<Ye;Se++)Y[Se]=s.COLOR_ATTACHMENT0+Se;Y.length=Te.length,ee=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ee=!0);ee&&s.drawBuffers(Y)}function $e(F){return m!==F?(s.useProgram(F),m=F,!0):!1}const ne={[ds]:s.FUNC_ADD,[i0]:s.FUNC_SUBTRACT,[s0]:s.FUNC_REVERSE_SUBTRACT};ne[r0]=s.MIN,ne[o0]=s.MAX;const de={[a0]:s.ZERO,[l0]:s.ONE,[c0]:s.SRC_COLOR,[Zc]:s.SRC_ALPHA,[m0]:s.SRC_ALPHA_SATURATE,[f0]:s.DST_COLOR,[u0]:s.DST_ALPHA,[h0]:s.ONE_MINUS_SRC_COLOR,[Jc]:s.ONE_MINUS_SRC_ALPHA,[p0]:s.ONE_MINUS_DST_COLOR,[d0]:s.ONE_MINUS_DST_ALPHA,[g0]:s.CONSTANT_COLOR,[v0]:s.ONE_MINUS_CONSTANT_COLOR,[_0]:s.CONSTANT_ALPHA,[x0]:s.ONE_MINUS_CONSTANT_ALPHA};function N(F,me,Y,ee,Te,Se,Ye,It,Jt,pt){if(F===Yi){v===!0&&(Oe(s.BLEND),v=!1);return}if(v===!1&&(he(s.BLEND),v=!0),F!==n0){if(F!==p||pt!==S){if((g!==ds||_!==ds)&&(s.blendEquation(s.FUNC_ADD),g=ds,_=ds),pt)switch(F){case tr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jc:s.blendFunc(s.ONE,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case tr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,x=null,A=null,b=null,w.set(0,0,0),C=0,p=F,S=pt}return}Te=Te||me,Se=Se||Y,Ye=Ye||ee,(me!==g||Te!==_)&&(s.blendEquationSeparate(ne[me],ne[Te]),g=me,_=Te),(Y!==y||ee!==x||Se!==A||Ye!==b)&&(s.blendFuncSeparate(de[Y],de[ee],de[Se],de[Ye]),y=Y,x=ee,A=Se,b=Ye),(It.equals(w)===!1||Jt!==C)&&(s.blendColor(It.r,It.g,It.b,Jt),w.copy(It),C=Jt),p=F,S=!1}function Le(F,me){F.side===gn?Oe(s.CULL_FACE):he(s.CULL_FACE);let Y=F.side===tn;me&&(Y=!Y),ae(Y),F.blending===tr&&F.transparent===!1?N(Yi):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const ee=F.stencilWrite;a.setTest(ee),ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(F){M!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),M=F)}function Me(F){F!==e0?(he(s.CULL_FACE),F!==D&&(F===Bu?s.cullFace(s.BACK):F===t0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Oe(s.CULL_FACE),D=F}function ue(F){F!==O&&(V&&s.lineWidth(F),O=F)}function Be(F,me,Y){F?(he(s.POLYGON_OFFSET_FILL),(U!==me||k!==Y)&&(s.polygonOffset(me,Y),U=me,k=Y)):Oe(s.POLYGON_OFFSET_FILL)}function Re(F){F?he(s.SCISSOR_TEST):Oe(s.SCISSOR_TEST)}function P(F){F===void 0&&(F=s.TEXTURE0+$-1),oe!==F&&(s.activeTexture(F),oe=F)}function T(F,me,Y){Y===void 0&&(oe===null?Y=s.TEXTURE0+$-1:Y=oe);let ee=Q[Y];ee===void 0&&(ee={type:void 0,texture:void 0},Q[Y]=ee),(ee.type!==F||ee.texture!==me)&&(oe!==Y&&(s.activeTexture(Y),oe=Y),s.bindTexture(F,me||xe[F]),ee.type=F,ee.texture=me)}function H(){const F=Q[oe];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function G(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ke(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(F){He.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),He.copy(F))}function ye(F){K.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function et(F,me){let Y=c.get(me);Y===void 0&&(Y=new WeakMap,c.set(me,Y));let ee=Y.get(F);ee===void 0&&(ee=s.getUniformBlockIndex(me,F.name),Y.set(F,ee))}function Xe(F,me){const ee=c.get(me).get(F);l.get(me)!==ee&&(s.uniformBlockBinding(me,ee,F.__bindingPointIndex),l.set(me,ee))}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},oe=null,Q={},u={},d=new WeakMap,f=[],m=null,v=!1,p=null,g=null,y=null,x=null,_=null,A=null,b=null,w=new Ie(0,0,0),C=0,S=!1,M=null,D=null,O=null,U=null,k=null,He.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Oe,bindFramebuffer:ke,drawBuffers:Ae,useProgram:$e,setBlending:N,setMaterial:Le,setFlipSided:ae,setCullFace:Me,setLineWidth:ue,setPolygonOffset:Be,setScissorTest:Re,activeTexture:P,bindTexture:T,unbindTexture:H,compressedTexImage2D:G,compressedTexImage3D:ie,texImage2D:re,texImage3D:_e,updateUBOMapping:et,uniformBlockBinding:Xe,texStorage2D:Ke,texStorage3D:ce,texSubImage2D:j,texSubImage3D:Pe,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ee,scissor:Ce,viewport:ye,reset:lt}}function Bd(s,e,t,n){const i=nb(n);switch(t){case sp:return s*e;case op:return s*e;case ap:return s*e*2;case cu:return s*e/i.components*i.byteLength;case hu:return s*e/i.components*i.byteLength;case lp:return s*e*2/i.components*i.byteLength;case uu:return s*e*2/i.components*i.byteLength;case rp:return s*e*3/i.components*i.byteLength;case In:return s*e*4/i.components*i.byteLength;case du:return s*e*4/i.components*i.byteLength;case ja:case Za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ch:case uh:return Math.max(s,16)*Math.max(e,8)/4;case lh:case hh:return Math.max(s,8)*Math.max(e,8)/2;case dh:case fh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ph:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case _h:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case xh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case yh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case bh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Th:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case el:case Ch:case Ph:return Math.ceil(s/4)*Math.ceil(e/4)*16;case cp:case Lh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ih:case Dh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nb(s){switch(s){case Pi:case tp:return{byteLength:1,components:1};case Io:case np:case Qo:return{byteLength:2,components:1};case au:case lu:return{byteLength:2,components:4};case xs:case ou:case Yn:return{byteLength:4,components:1};case ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ib(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return f?new OffscreenCanvas(P,T):Uo("canvas")}function v(P,T,H){let G=1;const ie=Re(P);if((ie.width>H||ie.height>H)&&(G=H/Math.max(ie.width,ie.height)),G<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(G*ie.width),Pe=Math.floor(G*ie.height);u===void 0&&(u=m(j,Pe));const ve=T?m(j,Pe):u;return ve.width=j,ve.height=Pe,ve.getContext("2d").drawImage(P,0,0,j,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Pe+")."),ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function p(P){return P.generateMipmaps}function g(P){s.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(P,T,H,G,ie=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=T;if(T===s.RED&&(H===s.FLOAT&&(j=s.R32F),H===s.HALF_FLOAT&&(j=s.R16F),H===s.UNSIGNED_BYTE&&(j=s.R8)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.R8UI),H===s.UNSIGNED_SHORT&&(j=s.R16UI),H===s.UNSIGNED_INT&&(j=s.R32UI),H===s.BYTE&&(j=s.R8I),H===s.SHORT&&(j=s.R16I),H===s.INT&&(j=s.R32I)),T===s.RG&&(H===s.FLOAT&&(j=s.RG32F),H===s.HALF_FLOAT&&(j=s.RG16F),H===s.UNSIGNED_BYTE&&(j=s.RG8)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RG8UI),H===s.UNSIGNED_SHORT&&(j=s.RG16UI),H===s.UNSIGNED_INT&&(j=s.RG32UI),H===s.BYTE&&(j=s.RG8I),H===s.SHORT&&(j=s.RG16I),H===s.INT&&(j=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGB8UI),H===s.UNSIGNED_SHORT&&(j=s.RGB16UI),H===s.UNSIGNED_INT&&(j=s.RGB32UI),H===s.BYTE&&(j=s.RGB8I),H===s.SHORT&&(j=s.RGB16I),H===s.INT&&(j=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),H===s.UNSIGNED_INT&&(j=s.RGBA32UI),H===s.BYTE&&(j=s.RGBA8I),H===s.SHORT&&(j=s.RGBA16I),H===s.INT&&(j=s.RGBA32I)),T===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),T===s.RGBA){const Pe=ie?El:rt.getTransfer(G);H===s.FLOAT&&(j=s.RGBA32F),H===s.HALF_FLOAT&&(j=s.RGBA16F),H===s.UNSIGNED_BYTE&&(j=Pe===vt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(P,T){let H;return P?T===null||T===xs||T===fr?H=s.DEPTH24_STENCIL8:T===Yn?H=s.DEPTH32F_STENCIL8:T===Io&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xs||T===fr?H=s.DEPTH_COMPONENT24:T===Yn?H=s.DEPTH_COMPONENT32F:T===Io&&(H=s.DEPTH_COMPONENT16),H}function A(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){const T=P.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&h.delete(T)}function w(P){const T=P.target;T.removeEventListener("dispose",w),M(T)}function C(P){const T=n.get(P);if(T.__webglInit===void 0)return;const H=P.source,G=d.get(H);if(G){const ie=G[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(P),Object.keys(G).length===0&&d.delete(H)}n.remove(P)}function S(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const H=P.source,G=d.get(H);delete G[T.__cacheKey],o.memory.textures--}function M(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(T.__webglFramebuffer[G]))for(let ie=0;ie<T.__webglFramebuffer[G].length;ie++)s.deleteFramebuffer(T.__webglFramebuffer[G][ie]);else s.deleteFramebuffer(T.__webglFramebuffer[G]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[G])}else{if(Array.isArray(T.__webglFramebuffer))for(let G=0;G<T.__webglFramebuffer.length;G++)s.deleteFramebuffer(T.__webglFramebuffer[G]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let G=0;G<T.__webglColorRenderbuffer.length;G++)T.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[G]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const H=P.textures;for(let G=0,ie=H.length;G<ie;G++){const j=n.get(H[G]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(H[G])}n.remove(P)}let D=0;function O(){D=0}function U(){const P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function k(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function $(P,T){const H=n.get(P);if(P.isVideoTexture&&ue(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){const G=P.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,P,T);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function V(P,T){const H=n.get(P);if(P.version>0&&H.__version!==P.version){K(H,P,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function J(P,T){const H=n.get(P);if(P.version>0&&H.__version!==P.version){K(H,P,T);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function W(P,T){const H=n.get(P);if(P.version>0&&H.__version!==P.version){Z(H,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}const oe={[wn]:s.REPEAT,[Xi]:s.CLAMP_TO_EDGE,[rl]:s.MIRRORED_REPEAT},Q={[ln]:s.NEAREST,[ep]:s.NEAREST_MIPMAP_NEAREST,[ao]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[Ya]:s.LINEAR_MIPMAP_NEAREST,[Ti]:s.LINEAR_MIPMAP_LINEAR},se={[N0]:s.NEVER,[z0]:s.ALWAYS,[U0]:s.LESS,[up]:s.LEQUAL,[O0]:s.EQUAL,[B0]:s.GEQUAL,[F0]:s.GREATER,[k0]:s.NOTEQUAL};function be(P,T){if(T.type===Yn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===Ya||T.magFilter===ao||T.magFilter===Ti||T.minFilter===Mn||T.minFilter===Ya||T.minFilter===ao||T.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,oe[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,oe[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,oe[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Q[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Q[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==ao&&T.minFilter!==Ti||T.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function He(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));const G=T.source;let ie=d.get(G);ie===void 0&&(ie={},d.set(G,ie));const j=k(T);if(j!==P.__cacheKey){ie[j]===void 0&&(ie[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ie[j].usedTimes++;const Pe=ie[P.__cacheKey];Pe!==void 0&&(ie[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(T)),P.__cacheKey=j,P.__webglTexture=ie[j].texture}return H}function K(P,T,H){let G=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(G=s.TEXTURE_3D);const ie=He(P,T),j=T.source;t.bindTexture(G,P.__webglTexture,s.TEXTURE0+H);const Pe=n.get(j);if(j.version!==Pe.__version||ie===!0){t.activeTexture(s.TEXTURE0+H);const ve=rt.getPrimaries(rt.workingColorSpace),Ee=T.colorSpace===Vi?null:rt.getPrimaries(T.colorSpace),Ke=T.colorSpace===Vi||ve===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ce=v(T.image,!1,i.maxTextureSize);ce=Be(T,ce);const re=r.convert(T.format,T.colorSpace),_e=r.convert(T.type);let Ce=x(T.internalFormat,re,_e,T.colorSpace,T.isVideoTexture);be(G,T);let ye;const et=T.mipmaps,Xe=T.isVideoTexture!==!0,lt=Pe.__version===void 0||ie===!0,F=j.dataReady,me=A(T,ce);if(T.isDepthTexture)Ce=_(T.format===pr,T.type),lt&&(Xe?t.texStorage2D(s.TEXTURE_2D,1,Ce,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,Ce,ce.width,ce.height,0,re,_e,null));else if(T.isDataTexture)if(et.length>0){Xe&&lt&&t.texStorage2D(s.TEXTURE_2D,me,Ce,et[0].width,et[0].height);for(let Y=0,ee=et.length;Y<ee;Y++)ye=et[Y],Xe?F&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,ye.width,ye.height,re,_e,ye.data):t.texImage2D(s.TEXTURE_2D,Y,Ce,ye.width,ye.height,0,re,_e,ye.data);T.generateMipmaps=!1}else Xe?(lt&&t.texStorage2D(s.TEXTURE_2D,me,Ce,ce.width,ce.height),F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce.width,ce.height,re,_e,ce.data)):t.texImage2D(s.TEXTURE_2D,0,Ce,ce.width,ce.height,0,re,_e,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Xe&&lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,Ce,et[0].width,et[0].height,ce.depth);for(let Y=0,ee=et.length;Y<ee;Y++)if(ye=et[Y],T.format!==In)if(re!==null)if(Xe){if(F)if(T.layerUpdates.size>0){const Te=Bd(ye.width,ye.height,T.format,T.type);for(const Se of T.layerUpdates){const Ye=ye.data.subarray(Se*Te/ye.data.BYTES_PER_ELEMENT,(Se+1)*Te/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,Se,ye.width,ye.height,1,re,Ye)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,ye.width,ye.height,ce.depth,re,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Ce,ye.width,ye.height,ce.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?F&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,ye.width,ye.height,ce.depth,re,_e,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,Ce,ye.width,ye.height,ce.depth,0,re,_e,ye.data)}else{Xe&&lt&&t.texStorage2D(s.TEXTURE_2D,me,Ce,et[0].width,et[0].height);for(let Y=0,ee=et.length;Y<ee;Y++)ye=et[Y],T.format!==In?re!==null?Xe?F&&t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,ye.width,ye.height,re,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,Ce,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?F&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,ye.width,ye.height,re,_e,ye.data):t.texImage2D(s.TEXTURE_2D,Y,Ce,ye.width,ye.height,0,re,_e,ye.data)}else if(T.isDataArrayTexture)if(Xe){if(lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,Ce,ce.width,ce.height,ce.depth),F)if(T.layerUpdates.size>0){const Y=Bd(ce.width,ce.height,T.format,T.type);for(const ee of T.layerUpdates){const Te=ce.data.subarray(ee*Y/ce.data.BYTES_PER_ELEMENT,(ee+1)*Y/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,re,_e,Te)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,re,_e,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ce,ce.width,ce.height,ce.depth,0,re,_e,ce.data);else if(T.isData3DTexture)Xe?(lt&&t.texStorage3D(s.TEXTURE_3D,me,Ce,ce.width,ce.height,ce.depth),F&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,re,_e,ce.data)):t.texImage3D(s.TEXTURE_3D,0,Ce,ce.width,ce.height,ce.depth,0,re,_e,ce.data);else if(T.isFramebufferTexture){if(lt)if(Xe)t.texStorage2D(s.TEXTURE_2D,me,Ce,ce.width,ce.height);else{let Y=ce.width,ee=ce.height;for(let Te=0;Te<me;Te++)t.texImage2D(s.TEXTURE_2D,Te,Ce,Y,ee,0,re,_e,null),Y>>=1,ee>>=1}}else if(et.length>0){if(Xe&&lt){const Y=Re(et[0]);t.texStorage2D(s.TEXTURE_2D,me,Ce,Y.width,Y.height)}for(let Y=0,ee=et.length;Y<ee;Y++)ye=et[Y],Xe?F&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,re,_e,ye):t.texImage2D(s.TEXTURE_2D,Y,Ce,re,_e,ye);T.generateMipmaps=!1}else if(Xe){if(lt){const Y=Re(ce);t.texStorage2D(s.TEXTURE_2D,me,Ce,Y.width,Y.height)}F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,re,_e,ce)}else t.texImage2D(s.TEXTURE_2D,0,Ce,re,_e,ce);p(T)&&g(G),Pe.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Z(P,T,H){if(T.image.length!==6)return;const G=He(P,T),ie=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);const j=n.get(ie);if(ie.version!==j.__version||G===!0){t.activeTexture(s.TEXTURE0+H);const Pe=rt.getPrimaries(rt.workingColorSpace),ve=T.colorSpace===Vi?null:rt.getPrimaries(T.colorSpace),Ee=T.colorSpace===Vi||Pe===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Ke=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,re=[];for(let ee=0;ee<6;ee++)!Ke&&!ce?re[ee]=v(T.image[ee],!0,i.maxCubemapSize):re[ee]=ce?T.image[ee].image:T.image[ee],re[ee]=Be(T,re[ee]);const _e=re[0],Ce=r.convert(T.format,T.colorSpace),ye=r.convert(T.type),et=x(T.internalFormat,Ce,ye,T.colorSpace),Xe=T.isVideoTexture!==!0,lt=j.__version===void 0||G===!0,F=ie.dataReady;let me=A(T,_e);be(s.TEXTURE_CUBE_MAP,T);let Y;if(Ke){Xe&&lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,me,et,_e.width,_e.height);for(let ee=0;ee<6;ee++){Y=re[ee].mipmaps;for(let Te=0;Te<Y.length;Te++){const Se=Y[Te];T.format!==In?Ce!==null?Xe?F&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,Se.width,Se.height,Ce,Se.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,et,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,0,0,Se.width,Se.height,Ce,ye,Se.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te,et,Se.width,Se.height,0,Ce,ye,Se.data)}}}else{if(Y=T.mipmaps,Xe&&lt){Y.length>0&&me++;const ee=Re(re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,me,et,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ce){Xe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,re[ee].width,re[ee].height,Ce,ye,re[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,et,re[ee].width,re[ee].height,0,Ce,ye,re[ee].data);for(let Te=0;Te<Y.length;Te++){const Ye=Y[Te].image[ee].image;Xe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Ye.width,Ye.height,Ce,ye,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,et,Ye.width,Ye.height,0,Ce,ye,Ye.data)}}else{Xe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce,ye,re[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,et,Ce,ye,re[ee]);for(let Te=0;Te<Y.length;Te++){const Se=Y[Te];Xe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,0,0,Ce,ye,Se.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Te+1,et,Ce,ye,Se.image[ee])}}}p(T)&&g(s.TEXTURE_CUBE_MAP),j.__version=ie.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function xe(P,T,H,G,ie,j){const Pe=r.convert(H.format,H.colorSpace),ve=r.convert(H.type),Ee=x(H.internalFormat,Pe,ve,H.colorSpace),Ke=n.get(T),ce=n.get(H);if(ce.__renderTarget=T,!Ke.__hasExternalTextures){const re=Math.max(1,T.width>>j),_e=Math.max(1,T.height>>j);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Ee,re,_e,T.depth,0,Pe,ve,null):t.texImage2D(ie,j,Ee,re,_e,0,Pe,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Me(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,ie,ce.__webglTexture,0,ae(T)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,ie,ce.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(P,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const G=T.depthTexture,ie=G&&G.isDepthTexture?G.type:null,j=_(T.stencilBuffer,ie),Pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=ae(T);Me(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,j,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,j,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,j,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,P)}else{const G=T.textures;for(let ie=0;ie<G.length;ie++){const j=G[ie],Pe=r.convert(j.format,j.colorSpace),ve=r.convert(j.type),Ee=x(j.internalFormat,Pe,ve,j.colorSpace),Ke=ae(T);H&&Me(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,Ee,T.width,T.height):Me(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke,Ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(T.depthTexture);G.__renderTarget=T,(!G.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);const ie=G.__webglTexture,j=ae(T);if(T.depthTexture.format===nr)Me(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(T.depthTexture.format===pr)Me(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ke(P){const T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const G=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),G){const ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,G.removeEventListener("dispose",ie)};G.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=G}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Oe(T.__webglFramebuffer,P)}else if(H){T.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[G]),T.__webglDepthbuffer[G]===void 0)T.__webglDepthbuffer[G]=s.createRenderbuffer(),he(T.__webglDepthbuffer[G],P,!1);else{const ie=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),he(T.__webglDepthbuffer,P,!1);else{const G=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(P,T,H){const G=n.get(P);T!==void 0&&xe(G.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&ke(P)}function $e(P){const T=P.texture,H=n.get(P),G=n.get(T);P.addEventListener("dispose",w);const ie=P.textures,j=P.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=T.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[ve]=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)H.__webglFramebuffer[ve][Ee]=s.createFramebuffer()}else H.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)H.__webglFramebuffer[ve]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let ve=0,Ee=ie.length;ve<Ee;ve++){const Ke=n.get(ie[ve]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Me(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ve=0;ve<ie.length;ve++){const Ee=ie[ve];H.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ve]);const Ke=r.convert(Ee.format,Ee.colorSpace),ce=r.convert(Ee.type),re=x(Ee.internalFormat,Ke,ce,Ee.colorSpace,P.isXRRenderTarget===!0),_e=ae(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,re,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,H.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),he(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),be(s.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)xe(H.__webglFramebuffer[ve][Ee],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ee);else xe(H.__webglFramebuffer[ve],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(T)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ve=0,Ee=ie.length;ve<Ee;ve++){const Ke=ie[ve],ce=n.get(Ke);t.bindTexture(s.TEXTURE_2D,ce.__webglTexture),be(s.TEXTURE_2D,Ke),xe(H.__webglFramebuffer,P,Ke,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,0),p(Ke)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,G.__webglTexture),be(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)xe(H.__webglFramebuffer[Ee],P,T,s.COLOR_ATTACHMENT0,ve,Ee);else xe(H.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,ve,0);p(T)&&g(ve),t.unbindTexture()}P.depthBuffer&&ke(P)}function ne(P){const T=P.textures;for(let H=0,G=T.length;H<G;H++){const ie=T[H];if(p(ie)){const j=y(P),Pe=n.get(ie).__webglTexture;t.bindTexture(j,Pe),g(j),t.unbindTexture()}}}const de=[],N=[];function Le(P){if(P.samples>0){if(Me(P)===!1){const T=P.textures,H=P.width,G=P.height;let ie=s.COLOR_BUFFER_BIT;const j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=n.get(P),ve=T.length>1;if(ve)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);const Ke=n.get(T[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,H,G,0,0,H,G,ie,s.NEAREST),l===!0&&(de.length=0,N.length=0,de.push(s.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.resolveDepthBuffer===!1&&(de.push(j),N.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);const Ke=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,Ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ae(P){return Math.min(i.maxSamples,P.samples)}function Me(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ue(P){const T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Be(P,T){const H=P.colorSpace,G=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==cn&&H!==Vi&&(rt.getTransfer(H)===vt?(G!==In||ie!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Ae,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Me}function sb(s,e){function t(n,i=Vi){let r;const o=rt.getTransfer(i);if(n===Pi)return s.UNSIGNED_BYTE;if(n===au)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ip)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tp)return s.BYTE;if(n===np)return s.SHORT;if(n===Io)return s.UNSIGNED_SHORT;if(n===ou)return s.INT;if(n===xs)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===Qo)return s.HALF_FLOAT;if(n===sp)return s.ALPHA;if(n===rp)return s.RGB;if(n===In)return s.RGBA;if(n===op)return s.LUMINANCE;if(n===ap)return s.LUMINANCE_ALPHA;if(n===nr)return s.DEPTH_COMPONENT;if(n===pr)return s.DEPTH_STENCIL;if(n===cu)return s.RED;if(n===hu)return s.RED_INTEGER;if(n===lp)return s.RG;if(n===uu)return s.RG_INTEGER;if(n===du)return s.RGBA_INTEGER;if(n===ja||n===Za||n===Ja||n===Qa)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lh||n===ch||n===hh||n===uh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===fh||n===ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dh||n===fh)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ph)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mh||n===gh||n===vh||n===_h||n===xh||n===yh||n===bh||n===Mh||n===Sh||n===wh||n===Th||n===Eh||n===Ah||n===Rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Th)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ah)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===Ch||n===Ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cp||n===Lh||n===Ih||n===Dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class rb extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class an extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ob={type:"move"};class gc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ob)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`;class cb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Gt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:ab,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hb extends Rr{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const v=new cb,p=t.getContextAttributes();let g=null,y=null;const x=[],_=[],A=new le;let b=null;const w=new on;w.viewport=new ct;const C=new on;C.viewport=new ct;const S=[w,C],M=new rb;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Z=x[K];return Z===void 0&&(Z=new gc,x[K]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(K){let Z=x[K];return Z===void 0&&(Z=new gc,x[K]=Z),Z.getGripSpace()},this.getHand=function(K){let Z=x[K];return Z===void 0&&(Z=new gc,x[K]=Z),Z.getHandSpace()};function U(K){const Z=_.indexOf(K.inputSource);if(Z===-1)return;const xe=x[Z];xe!==void 0&&(xe.update(K.inputSource,K.frame,c||o),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",$);for(let K=0;K<x.length;K++){const Z=_[K];Z!==null&&(_[K]=null,x[K].disconnect(Z))}D=null,O=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,i=null,y=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",k),i.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){const Z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Z),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ys(f.framebufferWidth,f.framebufferHeight,{format:In,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let Z=null,xe=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=p.stencil?pr:nr,xe=p.stencil?fr:xs);const Oe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Oe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ys(d.textureWidth,d.textureHeight,{format:In,type:Pi,depthTexture:new Sp(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),He.setContext(i),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(K){for(let Z=0;Z<K.removed.length;Z++){const xe=K.removed[Z],he=_.indexOf(xe);he>=0&&(_[he]=null,x[he].disconnect(xe))}for(let Z=0;Z<K.added.length;Z++){const xe=K.added[Z];let he=_.indexOf(xe);if(he===-1){for(let ke=0;ke<x.length;ke++)if(ke>=_.length){_.push(xe),he=ke;break}else if(_[ke]===null){_[ke]=xe,he=ke;break}if(he===-1)break}const Oe=x[he];Oe&&Oe.connect(xe)}}const V=new R,J=new R;function W(K,Z,xe){V.setFromMatrixPosition(Z.matrixWorld),J.setFromMatrixPosition(xe.matrixWorld);const he=V.distanceTo(J),Oe=Z.projectionMatrix.elements,ke=xe.projectionMatrix.elements,Ae=Oe[14]/(Oe[10]-1),$e=Oe[14]/(Oe[10]+1),ne=(Oe[9]+1)/Oe[5],de=(Oe[9]-1)/Oe[5],N=(Oe[8]-1)/Oe[0],Le=(ke[8]+1)/ke[0],ae=Ae*N,Me=Ae*Le,ue=he/(-N+Le),Be=ue*-N;if(Z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Be),K.translateZ(ue),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Oe[10]===-1)K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Re=Ae+ue,P=$e+ue,T=ae-Be,H=Me+(he-Be),G=ne*$e/P*Re,ie=de*$e/P*Re;K.projectionMatrix.makePerspective(T,H,G,ie,Re,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function oe(K,Z){Z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Z=K.near,xe=K.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(xe=v.depthFar)),M.near=C.near=w.near=Z,M.far=C.far=w.far=xe,(D!==M.near||O!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,O=M.far),w.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,M.layers.mask=w.layers.mask|C.layers.mask;const he=K.parent,Oe=M.cameras;oe(M,he);for(let ke=0;ke<Oe.length;ke++)oe(Oe[ke],he);Oe.length===2?W(M,w,C):M.projectionMatrix.copy(w.projectionMatrix),Q(K,M,he)};function Q(K,Z,xe){xe===null?K.matrix.copy(Z.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(Z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrixInverse.copy(Z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=mr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let se=null;function be(K,Z){if(h=Z.getViewerPose(c||o),m=Z,h!==null){const xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let he=!1;xe.length!==M.cameras.length&&(M.cameras.length=0,he=!0);for(let ke=0;ke<xe.length;ke++){const Ae=xe[ke];let $e=null;if(f!==null)$e=f.getViewport(Ae);else{const de=u.getViewSubImage(d,Ae);$e=de.viewport,ke===0&&(e.setRenderTargetTextures(y,de.colorTexture,d.ignoreDepthValues?void 0:de.depthStencilTexture),e.setRenderTarget(y))}let ne=S[ke];ne===void 0&&(ne=new on,ne.layers.enable(ke),ne.viewport=new ct,S[ke]=ne),ne.matrix.fromArray(Ae.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ae.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set($e.x,$e.y,$e.width,$e.height),ke===0&&(M.matrix.copy(ne.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),he===!0&&M.cameras.push(ne)}const Oe=i.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){const ke=u.getDepthInformation(xe[0]);ke&&ke.isValid&&ke.texture&&v.init(e,ke,i.renderState)}}for(let xe=0;xe<x.length;xe++){const he=_[xe],Oe=x[xe];he!==null&&Oe!==void 0&&Oe.update(he,Z,c||o)}se&&se(K,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}const He=new Mp;He.setAnimationLoop(be),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}}const ss=new Jn,ub=new Ge;function db(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,_p(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,y,x,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,x):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===tn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===tn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=e.get(g),x=y.envMap,_=y.envMapRotation;x&&(p.envMap.value=x,ss.copy(_),ss.x*=-1,ss.y*=-1,ss.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),p.envMapRotation.value.setFromMatrix4(ub.makeRotationFromEuler(ss)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=x*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fb(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function c(y,x){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",p));const A=x.program;n.updateUBOMapping(y,A);const b=e.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function h(y){const x=u();y.__bindingPointIndex=x;const _=s.createBuffer(),A=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=i[y.id],_=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,w=_.length;b<w;b++){const C=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,M=C.length;S<M;S++){const D=C[S];if(f(D,b,S,A)===!0){const O=D.__offset,U=Array.isArray(D.value)?D.value:[D.value];let k=0;for(let $=0;$<U.length;$++){const V=U[$],J=v(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,O+k,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,k),k+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,_,A){const b=y.value,w=x+"_"+_;if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:A[w]=b.clone(),!0;{const C=A[w];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return A[w]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function m(y){const x=y.uniforms;let _=0;const A=16;for(let w=0,C=x.length;w<C;w++){const S=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,D=S.length;M<D;M++){const O=S[M],U=Array.isArray(O.value)?O.value:[O.value];for(let k=0,$=U.length;k<$;k++){const V=U[k],J=v(V),W=_%A,oe=W%J.boundary,Q=W+oe;_+=oe,Q!==0&&A-Q<J.storage&&(_+=A-Q),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=J.storage}}}const b=_%A;return b>0&&(_+=A-b),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){const x=y.target;x.removeEventListener("dispose",p);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function g(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}class zd{constructor(e={}){const{canvas:t=ig(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let p=null,g=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=ji,this.toneMappingExposure=1;const _=this;let A=!1,b=0,w=0,C=null,S=-1,M=null;const D=new ct,O=new ct;let U=null;const k=new Ie(0);let $=0,V=t.width,J=t.height,W=1,oe=null,Q=null;const se=new ct(0,0,V,J),be=new ct(0,0,V,J);let He=!1;const K=new mu;let Z=!1,xe=!1;const he=new Ge,Oe=new Ge,ke=new R,Ae=new ct,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function de(){return C===null?W:1}let N=n;function Le(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${iu}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Se,!1),N===null){const B="webgl2";if(N=Le(B,E),N===null)throw Le(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ae,Me,ue,Be,Re,P,T,H,G,ie,j,Pe,ve,Ee,Ke,ce,re,_e,Ce,ye,et,Xe,lt,F;function me(){ae=new xx(N),ae.init(),Xe=new sb(N,ae),Me=new fx(N,ae,e,Xe),ue=new tb(N,ae),Me.reverseDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),Be=new Mx(N),Re=new zy,P=new ib(N,ae,ue,Re,Me,Xe,Be),T=new mx(_),H=new _x(_),G=new Cg(N),lt=new ux(N,G),ie=new yx(N,G,Be,lt),j=new wx(N,ie,G,Be),Ce=new Sx(N,Me,P),ce=new px(Re),Pe=new By(_,T,H,ae,Me,lt,ce),ve=new db(_,Re),Ee=new Vy,Ke=new Ky(ae),_e=new hx(_,T,H,ue,j,f,l),re=new Qy(_,j,Me),F=new fb(N,Be,Me,ue),ye=new dx(N,ae,Be),et=new bx(N,ae,Be),Be.programs=Pe.programs,_.capabilities=Me,_.extensions=ae,_.properties=Re,_.renderLists=Ee,_.shadowMap=re,_.state=ue,_.info=Be}me();const Y=new hb(_,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=ae.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ae.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(V,J,!1))},this.getSize=function(E){return E.set(V,J)},this.setSize=function(E,B,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,J=B,t.width=Math.floor(E*W),t.height=Math.floor(B*W),X===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(V*W,J*W).floor()},this.setDrawingBufferSize=function(E,B,X){V=E,J=B,W=X,t.width=Math.floor(E*X),t.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(se)},this.setViewport=function(E,B,X,q){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,B,X,q),ue.viewport(D.copy(se).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(be)},this.setScissor=function(E,B,X,q){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,B,X,q),ue.scissor(O.copy(be).multiplyScalar(W).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(E){ue.setScissorTest(He=E)},this.setOpaqueSort=function(E){oe=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(E=!0,B=!0,X=!0){let q=0;if(E){let z=!1;if(C!==null){const fe=C.texture.format;z=fe===du||fe===uu||fe===hu}if(z){const fe=C.texture.type,we=fe===Pi||fe===xs||fe===Io||fe===fr||fe===au||fe===lu,De=_e.getClearColor(),Ne=_e.getClearAlpha(),qe=De.r,je=De.g,Ue=De.b;we?(m[0]=qe,m[1]=je,m[2]=Ue,m[3]=Ne,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=qe,v[1]=je,v[2]=Ue,v[3]=Ne,N.clearBufferiv(N.COLOR,0,v))}else q|=N.COLOR_BUFFER_BIT}B&&(q|=N.DEPTH_BUFFER_BIT),X&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ee.dispose(),Ke.dispose(),Re.dispose(),T.dispose(),H.dispose(),j.dispose(),lt.dispose(),F.dispose(),Pe.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ru),Y.removeEventListener("sessionend",Cu),Ji.stop()};function ee(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Be.autoReset,B=re.enabled,X=re.autoUpdate,q=re.needsUpdate,z=re.type;me(),Be.autoReset=E,re.enabled=B,re.autoUpdate=X,re.needsUpdate=q,re.type=z}function Se(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){const B=E.target;B.removeEventListener("dispose",Ye),It(B)}function It(E){Jt(E),Re.remove(E)}function Jt(E){const B=Re.get(E).programs;B!==void 0&&(B.forEach(function(X){Pe.releaseProgram(X)}),E.isShaderMaterial&&Pe.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,q,z,fe){B===null&&(B=$e);const we=z.isMesh&&z.matrixWorld.determinant()<0,De=ym(E,B,X,q,z);ue.setMaterial(q,we);let Ne=X.index,qe=1;if(q.wireframe===!0){if(Ne=ie.getWireframeAttribute(X),Ne===void 0)return;qe=2}const je=X.drawRange,Ue=X.attributes.position;let ot=je.start*qe,Mt=(je.start+je.count)*qe;fe!==null&&(ot=Math.max(ot,fe.start*qe),Mt=Math.min(Mt,(fe.start+fe.count)*qe)),Ne!==null?(ot=Math.max(ot,0),Mt=Math.min(Mt,Ne.count)):Ue!=null&&(ot=Math.max(ot,0),Mt=Math.min(Mt,Ue.count));const Tt=Mt-ot;if(Tt<0||Tt===1/0)return;lt.setup(z,q,De,X,Ne);let hn,ht=ye;if(Ne!==null&&(hn=G.get(Ne),ht=et,ht.setIndex(hn)),z.isMesh)q.wireframe===!0?(ue.setLineWidth(q.wireframeLinewidth*de()),ht.setMode(N.LINES)):ht.setMode(N.TRIANGLES);else if(z.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),ue.setLineWidth(Fe*de()),z.isLineSegments?ht.setMode(N.LINES):z.isLineLoop?ht.setMode(N.LINE_LOOP):ht.setMode(N.LINE_STRIP)}else z.isPoints?ht.setMode(N.POINTS):z.isSprite&&ht.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ht.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))ht.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Fe=z._multiDrawStarts,pi=z._multiDrawCounts,ut=z._multiDrawCount,Hn=Ne?G.get(Ne).bytesPerElement:1,ws=Re.get(q).currentProgram.getUniforms();for(let _n=0;_n<ut;_n++)ws.setValue(N,"_gl_DrawID",_n),ht.render(Fe[_n]/Hn,pi[_n])}else if(z.isInstancedMesh)ht.renderInstances(ot,Tt,z.count);else if(X.isInstancedBufferGeometry){const Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,pi=Math.min(X.instanceCount,Fe);ht.renderInstances(ot,Tt,pi)}else ht.render(ot,Tt)};function pt(E,B,X){E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,sa(E,B,X),E.side=Ci,E.needsUpdate=!0,sa(E,B,X),E.side=gn):sa(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),g=Ke.get(X),g.init(B),x.push(g),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),E!==X&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),g.setupLights();const q=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const fe=z.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){const De=fe[we];pt(De,X,z),q.add(De)}else pt(fe,X,z),q.add(fe)}),x.pop(),g=null,q},this.compileAsync=function(E,B,X=null){const q=this.compile(E,B,X);return new Promise(z=>{function fe(){if(q.forEach(function(we){Re.get(we).currentProgram.isReady()&&q.delete(we)}),q.size===0){z(E);return}setTimeout(fe,10)}ae.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let zn=null;function fi(E){zn&&zn(E)}function Ru(){Ji.stop()}function Cu(){Ji.start()}const Ji=new Mp;Ji.setAnimationLoop(fi),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(E){zn=E,Y.setAnimationLoop(E),E===null?Ji.stop():Ji.start()},Y.addEventListener("sessionstart",Ru),Y.addEventListener("sessionend",Cu),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,C),g=Ke.get(E,x.length),g.init(B),x.push(g),Oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(Oe),xe=this.localClippingEnabled,Z=ce.init(this.clippingPlanes,xe),p=Ee.get(E,y.length),p.init(),y.push(p),Y.enabled===!0&&Y.isPresenting===!0){const fe=_.xr.getDepthSensingMesh();fe!==null&&Ol(fe,B,-1/0,_.sortObjects)}Ol(E,B,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(oe,Q),ne=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ne&&_e.addToRenderList(p,E),this.info.render.frame++,Z===!0&&ce.beginShadows();const X=g.state.shadowsArray;re.render(X,E,B),Z===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,z=p.transmissive;if(g.setupLights(),B.isArrayCamera){const fe=B.cameras;if(z.length>0)for(let we=0,De=fe.length;we<De;we++){const Ne=fe[we];Lu(q,z,E,Ne)}ne&&_e.render(E);for(let we=0,De=fe.length;we<De;we++){const Ne=fe[we];Pu(p,E,Ne,Ne.viewport)}}else z.length>0&&Lu(q,z,E,B),ne&&_e.render(E),Pu(p,E,B);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,B),lt.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(g=x[x.length-1],Z===!0&&ce.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Ol(E,B,X,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){q&&Ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Oe);const we=j.update(E),De=E.material;De.visible&&p.push(E,we,De,X,Ae.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const we=j.update(E),De=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ae.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ae.copy(we.boundingSphere.center)),Ae.applyMatrix4(E.matrixWorld).applyMatrix4(Oe)),Array.isArray(De)){const Ne=we.groups;for(let qe=0,je=Ne.length;qe<je;qe++){const Ue=Ne[qe],ot=De[Ue.materialIndex];ot&&ot.visible&&p.push(E,we,ot,X,Ae.z,Ue)}}else De.visible&&p.push(E,we,De,X,Ae.z,null)}}const fe=E.children;for(let we=0,De=fe.length;we<De;we++)Ol(fe[we],B,X,q)}function Pu(E,B,X,q){const z=E.opaque,fe=E.transmissive,we=E.transparent;g.setupLightsView(X),Z===!0&&ce.setGlobalState(_.clippingPlanes,X),q&&ue.viewport(D.copy(q)),z.length>0&&ia(z,B,X),fe.length>0&&ia(fe,B,X),we.length>0&&ia(we,B,X),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Lu(E,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[q.id]===void 0&&(g.state.transmissionRenderTarget[q.id]=new ys(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Qo:Pi,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const fe=g.state.transmissionRenderTarget[q.id],we=q.viewport||D;fe.setSize(we.z,we.w);const De=_.getRenderTarget();_.setRenderTarget(fe),_.getClearColor(k),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),ne&&_e.render(X);const Ne=_.toneMapping;_.toneMapping=ji;const qe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),g.setupLightsView(q),Z===!0&&ce.setGlobalState(_.clippingPlanes,q),ia(E,X,q),P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe),ae.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ue=0,ot=B.length;Ue<ot;Ue++){const Mt=B[Ue],Tt=Mt.object,hn=Mt.geometry,ht=Mt.material,Fe=Mt.group;if(ht.side===gn&&Tt.layers.test(q.layers)){const pi=ht.side;ht.side=tn,ht.needsUpdate=!0,Iu(Tt,X,q,hn,ht,Fe),ht.side=pi,ht.needsUpdate=!0,je=!0}}je===!0&&(P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe))}_.setRenderTarget(De),_.setClearColor(k,$),qe!==void 0&&(q.viewport=qe),_.toneMapping=Ne}function ia(E,B,X){const q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,fe=E.length;z<fe;z++){const we=E[z],De=we.object,Ne=we.geometry,qe=q===null?we.material:q,je=we.group;De.layers.test(X.layers)&&Iu(De,B,X,Ne,qe,je)}}function Iu(E,B,X,q,z,fe){E.onBeforeRender(_,B,X,q,z,fe),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,B,X,q,E,fe),z.transparent===!0&&z.side===gn&&z.forceSinglePass===!1?(z.side=tn,z.needsUpdate=!0,_.renderBufferDirect(X,B,q,z,E,fe),z.side=Ci,z.needsUpdate=!0,_.renderBufferDirect(X,B,q,z,E,fe),z.side=gn):_.renderBufferDirect(X,B,q,z,E,fe),E.onAfterRender(_,B,X,q,z,fe)}function sa(E,B,X){B.isScene!==!0&&(B=$e);const q=Re.get(E),z=g.state.lights,fe=g.state.shadowsArray,we=z.state.version,De=Pe.getParameters(E,z.state,fe,B,X),Ne=Pe.getProgramCacheKey(De);let qe=q.programs;q.environment=E.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(E.isMeshStandardMaterial?H:T).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",Ye),qe=new Map,q.programs=qe);let je=qe.get(Ne);if(je!==void 0){if(q.currentProgram===je&&q.lightsStateVersion===we)return Nu(E,De),je}else De.uniforms=Pe.getUniforms(E),E.onBeforeCompile(De,_),je=Pe.acquireProgram(De,Ne),qe.set(Ne,je),q.uniforms=De.uniforms;const Ue=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=ce.uniform),Nu(E,De),q.needsLights=Mm(E),q.lightsStateVersion=we,q.needsLights&&(Ue.ambientLightColor.value=z.state.ambient,Ue.lightProbe.value=z.state.probe,Ue.directionalLights.value=z.state.directional,Ue.directionalLightShadows.value=z.state.directionalShadow,Ue.spotLights.value=z.state.spot,Ue.spotLightShadows.value=z.state.spotShadow,Ue.rectAreaLights.value=z.state.rectArea,Ue.ltc_1.value=z.state.rectAreaLTC1,Ue.ltc_2.value=z.state.rectAreaLTC2,Ue.pointLights.value=z.state.point,Ue.pointLightShadows.value=z.state.pointShadow,Ue.hemisphereLights.value=z.state.hemi,Ue.directionalShadowMap.value=z.state.directionalShadowMap,Ue.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ue.spotShadowMap.value=z.state.spotShadowMap,Ue.spotLightMatrix.value=z.state.spotLightMatrix,Ue.spotLightMap.value=z.state.spotLightMap,Ue.pointShadowMap.value=z.state.pointShadowMap,Ue.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=je,q.uniformsList=null,je}function Du(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=tl.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Nu(E,B){const X=Re.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function ym(E,B,X,q,z){B.isScene!==!0&&(B=$e),P.resetTextureUnits();const fe=B.fog,we=q.isMeshStandardMaterial?B.environment:null,De=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:cn,Ne=(q.isMeshStandardMaterial?H:T).get(q.envMap||we),qe=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!X.morphAttributes.position,ot=!!X.morphAttributes.normal,Mt=!!X.morphAttributes.color;let Tt=ji;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Tt=_.toneMapping);const hn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=hn!==void 0?hn.length:0,Fe=Re.get(q),pi=g.state.lights;if(Z===!0&&(xe===!0||E!==M)){const Tn=E===M&&q.id===S;ce.setState(q,E,Tn)}let ut=!1;q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==pi.state.version||Fe.outputColorSpace!==De||z.isBatchedMesh&&Fe.batching===!1||!z.isBatchedMesh&&Fe.batching===!0||z.isBatchedMesh&&Fe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Fe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Fe.instancing===!1||!z.isInstancedMesh&&Fe.instancing===!0||z.isSkinnedMesh&&Fe.skinning===!1||!z.isSkinnedMesh&&Fe.skinning===!0||z.isInstancedMesh&&Fe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Fe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Fe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Fe.instancingMorph===!1&&z.morphTexture!==null||Fe.envMap!==Ne||q.fog===!0&&Fe.fog!==fe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ce.numPlanes||Fe.numIntersection!==ce.numIntersection)||Fe.vertexAlphas!==qe||Fe.vertexTangents!==je||Fe.morphTargets!==Ue||Fe.morphNormals!==ot||Fe.morphColors!==Mt||Fe.toneMapping!==Tt||Fe.morphTargetsCount!==ht)&&(ut=!0):(ut=!0,Fe.__version=q.version);let Hn=Fe.currentProgram;ut===!0&&(Hn=sa(q,B,z));let ws=!1,_n=!1,Or=!1;const Et=Hn.getUniforms(),ei=Fe.uniforms;if(ue.useProgram(Hn.program)&&(ws=!0,_n=!0,Or=!0),q.id!==S&&(S=q.id,_n=!0),ws||M!==E){ue.buffers.depth.getReversed()?(he.copy(E.projectionMatrix),rg(he),og(he),Et.setValue(N,"projectionMatrix",he)):Et.setValue(N,"projectionMatrix",E.projectionMatrix),Et.setValue(N,"viewMatrix",E.matrixWorldInverse);const Ii=Et.map.cameraPosition;Ii!==void 0&&Ii.setValue(N,ke.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&Et.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Et.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,_n=!0,Or=!0)}if(z.isSkinnedMesh){Et.setOptional(N,z,"bindMatrix"),Et.setOptional(N,z,"bindMatrixInverse");const Tn=z.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Et.setValue(N,"boneTexture",Tn.boneTexture,P))}z.isBatchedMesh&&(Et.setOptional(N,z,"batchingTexture"),Et.setValue(N,"batchingTexture",z._matricesTexture,P),Et.setOptional(N,z,"batchingIdTexture"),Et.setValue(N,"batchingIdTexture",z._indirectTexture,P),Et.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Et.setValue(N,"batchingColorTexture",z._colorsTexture,P));const Fr=X.morphAttributes;if((Fr.position!==void 0||Fr.normal!==void 0||Fr.color!==void 0)&&Ce.update(z,X,Hn),(_n||Fe.receiveShadow!==z.receiveShadow)&&(Fe.receiveShadow=z.receiveShadow,Et.setValue(N,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ei.envMap.value=Ne,ei.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(ei.envMapIntensity.value=B.environmentIntensity),_n&&(Et.setValue(N,"toneMappingExposure",_.toneMappingExposure),Fe.needsLights&&bm(ei,Or),fe&&q.fog===!0&&ve.refreshFogUniforms(ei,fe),ve.refreshMaterialUniforms(ei,q,W,J,g.state.transmissionRenderTarget[E.id]),tl.upload(N,Du(Fe),ei,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(tl.upload(N,Du(Fe),ei,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Et.setValue(N,"center",z.center),Et.setValue(N,"modelViewMatrix",z.modelViewMatrix),Et.setValue(N,"normalMatrix",z.normalMatrix),Et.setValue(N,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Tn=q.uniformsGroups;for(let Ii=0,Di=Tn.length;Ii<Di;Ii++){const Uu=Tn[Ii];F.update(Uu,Hn),F.bind(Uu,Hn)}}return Hn}function bm(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Mm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,X){Re.get(E.texture).__webglTexture=B,Re.get(E.depthTexture).__webglTexture=X;const q=Re.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const X=Re.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,X=0){C=E,b=B,w=X;let q=!0,z=null,fe=!1,we=!1;if(E){const Ne=Re.get(E);if(Ne.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(Ne.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Ne.__hasExternalTextures)P.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ue=E.depthTexture;if(Ne.__boundDepthTexture!==Ue){if(Ue!==null&&Re.has(Ue)&&(E.width!==Ue.image.width||E.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(we=!0);const je=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(je[B])?z=je[B][X]:z=je[B],fe=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?z=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(je)?z=je[X]:z=je,D.copy(E.viewport),O.copy(E.scissor),U=E.scissorTest}else D.copy(se).multiplyScalar(W).floor(),O.copy(be).multiplyScalar(W).floor(),U=He;if(ue.bindFramebuffer(N.FRAMEBUFFER,z)&&q&&ue.drawBuffers(E,z),ue.viewport(D),ue.scissor(O),ue.setScissorTest(U),fe){const Ne=Re.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,X)}else if(we){const Ne=Re.get(E.texture),qe=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.__webglTexture,X||0,qe)}S=-1},this.readRenderTargetPixels=function(E,B,X,q,z,fe,we){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){ue.bindFramebuffer(N.FRAMEBUFFER,De);try{const Ne=E.texture,qe=Ne.format,je=Ne.type;if(!Me.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&X>=0&&X<=E.height-z&&N.readPixels(B,X,q,z,Xe.convert(qe),Xe.convert(je),fe)}finally{const Ne=C!==null?Re.get(C).__webglFramebuffer:null;ue.bindFramebuffer(N.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,q,z,fe,we){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){const Ne=E.texture,qe=Ne.format,je=Ne.type;if(!Me.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-q&&X>=0&&X<=E.height-z){ue.bindFramebuffer(N.FRAMEBUFFER,De);const Ue=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(B,X,q,z,Xe.convert(qe),Xe.convert(je),0);const ot=C!==null?Re.get(C).__webglFramebuffer:null;ue.bindFramebuffer(N.FRAMEBUFFER,ot);const Mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sg(N,Mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.deleteBuffer(Ue),N.deleteSync(Mt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,X=0){E.isTexture!==!0&&(lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-X),z=Math.floor(E.image.width*q),fe=Math.floor(E.image.height*q),we=B!==null?B.x:0,De=B!==null?B.y:0;P.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,we,De,z,fe),ue.unbindTexture()},this.copyTextureToTexture=function(E,B,X=null,q=null,z=0){E.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,X=null);let fe,we,De,Ne,qe,je,Ue,ot,Mt;const Tt=E.isCompressedTexture?E.mipmaps[z]:E.image;X!==null?(fe=X.max.x-X.min.x,we=X.max.y-X.min.y,De=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,qe=X.min.y,je=X.isBox3?X.min.z:0):(fe=Tt.width,we=Tt.height,De=Tt.depth||1,Ne=0,qe=0,je=0),q!==null?(Ue=q.x,ot=q.y,Mt=q.z):(Ue=0,ot=0,Mt=0);const hn=Xe.convert(B.format),ht=Xe.convert(B.type);let Fe;B.isData3DTexture?(P.setTexture3D(B,0),Fe=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Fe=N.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Fe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const pi=N.getParameter(N.UNPACK_ROW_LENGTH),ut=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Hn=N.getParameter(N.UNPACK_SKIP_PIXELS),ws=N.getParameter(N.UNPACK_SKIP_ROWS),_n=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),N.pixelStorei(N.UNPACK_SKIP_ROWS,qe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,je);const Or=E.isDataArrayTexture||E.isData3DTexture,Et=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const ei=Re.get(E),Fr=Re.get(B),Tn=Re.get(ei.__renderTarget),Ii=Re.get(Fr.__renderTarget);ue.bindFramebuffer(N.READ_FRAMEBUFFER,Tn.__webglFramebuffer),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ii.__webglFramebuffer);for(let Di=0;Di<De;Di++)Or&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,z,je+Di),E.isDepthTexture?(Et&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(B).__webglTexture,z,Mt+Di),N.blitFramebuffer(Ne,qe,fe,we,Ue,ot,fe,we,N.DEPTH_BUFFER_BIT,N.NEAREST)):Et?N.copyTexSubImage3D(Fe,z,Ue,ot,Mt+Di,Ne,qe,fe,we):N.copyTexSubImage2D(Fe,z,Ue,ot,Mt+Di,Ne,qe,fe,we);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Et?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Fe,z,Ue,ot,Mt,fe,we,De,hn,ht,Tt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Fe,z,Ue,ot,Mt,fe,we,De,hn,Tt.data):N.texSubImage3D(Fe,z,Ue,ot,Mt,fe,we,De,hn,ht,Tt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,Ue,ot,fe,we,hn,ht,Tt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,Ue,ot,Tt.width,Tt.height,hn,Tt.data):N.texSubImage2D(N.TEXTURE_2D,z,Ue,ot,fe,we,hn,ht,Tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,pi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ut),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Hn),N.pixelStorei(N.UNPACK_SKIP_ROWS,ws),N.pixelStorei(N.UNPACK_SKIP_IMAGES,_n),z===0&&B.generateMipmaps&&N.generateMipmap(Fe),ue.unbindTexture()},this.copyTextureToTexture3D=function(E,B,X=null,q=null,z=0){return E.isTexture!==!0&&(lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,X,q,z)},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),ue.unbindTexture()},this.resetState=function(){b=0,w=0,C=null,ue.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}class _o{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new _o(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pb extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Rp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new R;class Oo{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Oo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fo extends Bn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const Wr=new R,Hs=new R,Vs=new R,Gs=new le,Xr=new le,Cp=new Ge,Aa=new R,qr=new R,Ra=new R,Hd=new le,vc=new le,Vd=new le;class ko extends xt{constructor(e=new Fo){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rp(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new Oo(n,3,0,!1)),zs.setAttribute("uv",new Oo(n,2,3,!1))}this.geometry=zs,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Cp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Vs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ca(Aa.set(-.5,-.5,0),Vs,o,Hs,i,r),Ca(qr.set(.5,-.5,0),Vs,o,Hs,i,r),Ca(Ra.set(.5,.5,0),Vs,o,Hs,i,r),Hd.set(0,0),vc.set(1,0),Vd.set(1,1);let a=e.ray.intersectTriangle(Aa,qr,Ra,!1,Wr);if(a===null&&(Ca(qr.set(-.5,.5,0),Vs,o,Hs,i,r),vc.set(0,1),a=e.ray.intersectTriangle(Aa,Ra,qr,!1,Wr),a===null))return;const l=e.ray.origin.distanceTo(Wr);l<e.near||l>e.far||t.push({distance:l,point:Wr.clone(),uv:Ln.getInterpolation(Wr,Aa,qr,Ra,Hd,vc,Vd,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ca(s,e,t,n,i,r){Gs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Xr.x=r*Gs.x-i*Gs.y,Xr.y=i*Gs.x+r*Gs.y):Xr.copy(Gs),s.copy(e),s.x+=Xr.x,s.y+=Xr.y,s.applyMatrix4(Cp)}const Gd=new R,Wd=new ct,Xd=new ct,mb=new R,qd=new Ge,Pa=new R,_c=new ci,$d=new Ge,xc=new Al;class Pp extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pa),this.boundingSphere.expandByPoint(Pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(i),e.ray.intersectsSphere(_c)!==!1&&($d.copy(i).invert(),xc.copy(e.ray).applyMatrix4($d),!(this.boundingBox!==null&&xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===R0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Wd.fromBufferAttribute(i.attributes.skinIndex,e),Xd.fromBufferAttribute(i.attributes.skinWeight,e),Gd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Xd.getComponent(r);if(o!==0){const a=Wd.getComponent(r);qd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(mb.copy(Gd).applyMatrix4(qd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class _u extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Lp extends Gt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=ln,h=ln,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kd=new Ge,gb=new Ge;class Cl{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:gb;Kd.multiplyMatrices(a,t[r]),Kd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Cl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Lp(t,e,e,In,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _u),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class sr extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new Ge,Yd=new Ge,La=[],jd=new Zn,vb=new Ge,$r=new ze,Kr=new ci;class ll extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),jd.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(jd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Kr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ws),Yd.multiplyMatrices(n,Ws),$r.matrixWorld=Yd,$r.raycast(e,La);for(let o=0,a=La.length;o<a;o++){const l=La[o];l.instanceId=r,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lp(new Float32Array(i*this.count),i,this.count,cu,Yn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ip extends Bn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const cl=new R,hl=new R,Zd=new Ge,Yr=new Al,Ia=new ci,yc=new R,Jd=new R;class Pl extends xt{constructor(e=new bt,t=new Ip){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)cl.fromBufferAttribute(t,i-1),hl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=cl.distanceTo(hl);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Zd.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Zd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=c){const g=h.getX(v),y=h.getX(v+1),x=Da(this,e,Yr,l,g,y);x&&t.push(x)}if(this.isLineLoop){const v=h.getX(m-1),p=h.getX(f),g=Da(this,e,Yr,l,v,p);g&&t.push(g)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=c){const g=Da(this,e,Yr,l,v,v+1);g&&t.push(g)}if(this.isLineLoop){const v=Da(this,e,Yr,l,m-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Da(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(cl.fromBufferAttribute(o,i),hl.fromBufferAttribute(o,r),t.distanceSqToSegment(cl,hl,yc,Jd)>n)return;yc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(yc);if(!(l<e.near||l>e.far))return{distance:l,point:Jd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Qd=new R,ef=new R;class _b extends Pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Qd.fromBufferAttribute(t,i),ef.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qd.distanceTo(ef);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xb extends Pl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Dp extends Bn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const tf=new Ge,Fh=new Al,Na=new ci,Ua=new R;class yb extends xt{constructor(e=new bt,t=new Dp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(i),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;tf.copy(i).invert(),Fh.copy(e.ray).applyMatrix4(tf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){const p=c.getX(m);Ua.fromBufferAttribute(u,p),nf(Ua,p,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)Ua.fromBufferAttribute(u,m),nf(Ua,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function nf(s,e,t,n,i,r,o){const a=Fh.distanceSqToPoint(s);if(a<t){const l=new R;Fh.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Pr extends Gt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new le:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,i=[],r=[],o=[],a=new R,l=new Ge;for(let f=0;f<=e;f++){const m=f/e;i[f]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Vt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Vt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class xu extends hi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bb extends xu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Oa=new R,bc=new yu,Mc=new yu,Sc=new yu;class vr extends hi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Oa.subVectors(i[0],i[1]).add(i[0]),c=Oa);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Oa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),bc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,p),Mc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,p),Sc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Mc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Sc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(bc.calc(l),Mc.calc(l),Sc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function sf(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Mb(s,e){const t=1-s;return t*t*e}function Sb(s,e){return 2*(1-s)*s*e}function wb(s,e){return s*s*e}function xo(s,e,t,n){return Mb(s,e)+Sb(s,t)+wb(s,n)}function Tb(s,e){const t=1-s;return t*t*t*e}function Eb(s,e){const t=1-s;return 3*t*t*s*e}function Ab(s,e){return 3*(1-s)*s*s*e}function Rb(s,e){return s*s*s*e}function yo(s,e,t,n,i){return Tb(s,e)+Eb(s,t)+Ab(s,n)+Rb(s,i)}class Np extends hi{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,i.x,r.x,o.x,a.x),yo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cb extends hi{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,i.x,r.x,o.x,a.x),yo(e,i.y,r.y,o.y,a.y),yo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Up extends hi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pb extends hi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Op extends hi{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,i.x,r.x,o.x),xo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fp extends hi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,i.x,r.x,o.x),xo(e,i.y,r.y,o.y),xo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kp extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(sf(a,l.x,c.x,h.x,u.x),sf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new le().fromArray(i))}return this}}var ul=Object.freeze({__proto__:null,ArcCurve:bb,CatmullRomCurve3:vr,CubicBezierCurve:Np,CubicBezierCurve3:Cb,EllipseCurve:xu,LineCurve:Up,LineCurve3:Pb,QuadraticBezierCurve:Op,QuadraticBezierCurve3:Fp,SplineCurve:kp});class Lb extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ul[i.type]().fromJSON(i))}return this}}class kh extends Lb{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Up(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Op(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Np(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new kp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new xu(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ea extends bt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Vt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,d=new le,f=new R,m=new R,v=new R;let p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-p,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=t;y++){const x=n+y*h*i,_=Math.sin(x),A=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*_,u.y=e[b].y,u.z=e[b].x*A,o.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);const w=l[3*b+0]*_,C=l[3*b+1],S=l[3*b+0]*A;c.push(w,C,S)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const _=x+y*e.length,A=_,b=_+e.length,w=_+e.length+1,C=_+1;r.push(A,b,C),r.push(w,C,b)}this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.points,e.segments,e.phiStart,e.phiLength)}}class jt extends ea{constructor(e=1,t=1,n=4,i=8){const r=new kh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new jt(e.radius,e.length,e.capSegments,e.radialSegments)}}class bo extends bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new R,h=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $t extends bt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const v=[],p=n/2;let g=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function y(){const _=new R,A=new R;let b=0;const w=(t-e)/n;for(let C=0;C<=r;C++){const S=[],M=C/r,D=M*(t-e)+e;for(let O=0;O<=i;O++){const U=O/i,k=U*l+a,$=Math.sin(k),V=Math.cos(k);A.x=D*$,A.y=-M*n+p,A.z=D*V,u.push(A.x,A.y,A.z),_.set($,w,V).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-M),S.push(m++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const M=v[S][C],D=v[S+1][C],O=v[S+1][C+1],U=v[S][C+1];(e>0||S!==0)&&(h.push(M,D,U),b+=3),(t>0||S!==r-1)&&(h.push(D,O,U),b+=3)}c.addGroup(g,b,0),g+=b}function x(_){const A=m,b=new le,w=new R;let C=0;const S=_===!0?e:t,M=_===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),m++;const D=m;for(let O=0;O<=i;O++){const k=O/i*l+a,$=Math.cos(k),V=Math.sin(k);w.x=S*V,w.y=p*M,w.z=S*$,u.push(w.x,w.y,w.z),d.push(0,M,0),b.x=$*.5+.5,b.y=V*.5*M+.5,f.push(b.x,b.y),m++}for(let O=0;O<i;O++){const U=A+O,k=D+O;_===!0?h.push(k,k+1,U):h.push(k+1,k,U),C+=3}c.addGroup(g,C,_===!0?1:2),g+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bp extends kh{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new kh().fromJSON(i))}return this}}const Ib={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=zp(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Fb(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let m=t;m<i;m+=t)u=s[m],d=s[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Bo(r,o,t,a,l,f,0),o}};function zp(s,e,t,n,i){let r,o;if(i===Kb(s,e,t,n)>0)for(r=e;r<t;r+=n)o=rf(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=rf(r,s[r],s[r+1],o);return o&&Ll(o,o.next)&&(Ho(o),o=o.next),o}function bs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ll(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Vb(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Nb(s,n,i,r):Db(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Ho(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Ub(bs(s),e,t),Bo(s,e,t,n,i,r,2)):o===2&&Ob(s,e,t,n,i,r):Bo(bs(s),e,t,n,i,r,1);break}}}function Db(s){const e=s.prev,t=s,n=s.next;if(Lt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&js(i,a,r,l,o,c,m.x,m.y)&&Lt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Nb(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Lt(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,g=Bh(f,m,e,t,n),y=Bh(v,p,e,t,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=g&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==i&&x!==o&&js(a,h,l,u,c,d,x.x,x.y)&&Lt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==i&&_!==o&&js(a,h,l,u,c,d,_.x,_.y)&&Lt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=p&&x!==i&&x!==o&&js(a,h,l,u,c,d,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=p&&_!==i&&_!==o&&js(a,h,l,u,c,d,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ub(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Ll(i,r)&&Hp(i,n,n.next,r)&&zo(i,r)&&zo(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ho(n),Ho(n.next),n=s=r),n=n.next}while(n!==s);return bs(n)}function Ob(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xb(o,a)){let l=Vp(o,a);o=bs(o,o.next),l=bs(l,l.next),Bo(o,e,t,n,i,r,0),Bo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Fb(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=zp(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Wb(c));for(i.sort(kb),r=0;r<i.length;r++)t=Bb(i[r],t);return t}function kb(s,e){return s.x-e.x}function Bb(s,e){const t=zb(s,e);if(!t)return e;const n=Vp(t,s);return bs(n,n.next),bs(t,t.next)}function zb(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&js(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),zo(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Hb(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function Hb(s,e){return Lt(s.prev,s,e.prev)<0&&Lt(e.next,s,s.next)<0}function Vb(s,e,t,n){let i=s;do i.z===0&&(i.z=Bh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Gb(i)}function Gb(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function Bh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Wb(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function js(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Xb(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!qb(s,e)&&(zo(s,e)&&zo(e,s)&&$b(s,e)&&(Lt(s.prev,s,e.prev)||Lt(s,e.prev,e))||Ll(s,e)&&Lt(s.prev,s,s.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ll(s,e){return s.x===e.x&&s.y===e.y}function Hp(s,e,t,n){const i=ka(Lt(s,e,t)),r=ka(Lt(s,e,n)),o=ka(Lt(t,n,s)),a=ka(Lt(t,n,e));return!!(i!==r&&o!==a||i===0&&Fa(s,t,e)||r===0&&Fa(s,n,e)||o===0&&Fa(t,s,n)||a===0&&Fa(t,e,n))}function Fa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ka(s){return s>0?1:s<0?-1:0}function qb(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Hp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function zo(s,e){return Lt(s.prev,s,s.next)<0?Lt(s,e,s.next)>=0&&Lt(s,s.prev,e)>=0:Lt(s,e,s.prev)<0||Lt(s,s.next,e)<0}function $b(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Vp(s,e){const t=new zh(s.i,s.x,s.y),n=new zh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rf(s,e,t,n){const i=new zh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ho(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function zh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Kb(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Mo{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Mo.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];of(e),af(n,e);let o=e.length;t.forEach(of);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,af(n,t[l]);const a=Ib.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function of(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function af(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class bu extends bt{constructor(e=new Bp([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Je(i,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Yb;let x,_=!1,A,b,w,C;g&&(x=g.getSpacedPoints(h),_=!0,d=!1,A=g.computeFrenetFrames(h,!1),b=new R,w=new R,C=new R),d||(p=0,f=0,m=0,v=0);const S=a.extractPoints(c);let M=S.shape;const D=S.holes;if(!Mo.isClockWise(M)){M=M.reverse();for(let ne=0,de=D.length;ne<de;ne++){const N=D[ne];Mo.isClockWise(N)&&(D[ne]=N.reverse())}}const U=Mo.triangulateShape(M,D),k=M;for(let ne=0,de=D.length;ne<de;ne++){const N=D[ne];M=M.concat(N)}function $(ne,de,N){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(de,N)}const V=M.length,J=U.length;function W(ne,de,N){let Le,ae,Me;const ue=ne.x-de.x,Be=ne.y-de.y,Re=N.x-ne.x,P=N.y-ne.y,T=ue*ue+Be*Be,H=ue*P-Be*Re;if(Math.abs(H)>Number.EPSILON){const G=Math.sqrt(T),ie=Math.sqrt(Re*Re+P*P),j=de.x-Be/G,Pe=de.y+ue/G,ve=N.x-P/ie,Ee=N.y+Re/ie,Ke=((ve-j)*P-(Ee-Pe)*Re)/(ue*P-Be*Re);Le=j+ue*Ke-ne.x,ae=Pe+Be*Ke-ne.y;const ce=Le*Le+ae*ae;if(ce<=2)return new le(Le,ae);Me=Math.sqrt(ce/2)}else{let G=!1;ue>Number.EPSILON?Re>Number.EPSILON&&(G=!0):ue<-Number.EPSILON?Re<-Number.EPSILON&&(G=!0):Math.sign(Be)===Math.sign(P)&&(G=!0),G?(Le=-Be,ae=ue,Me=Math.sqrt(T)):(Le=ue,ae=Be,Me=Math.sqrt(T/2))}return new le(Le/Me,ae/Me)}const oe=[];for(let ne=0,de=k.length,N=de-1,Le=ne+1;ne<de;ne++,N++,Le++)N===de&&(N=0),Le===de&&(Le=0),oe[ne]=W(k[ne],k[N],k[Le]);const Q=[];let se,be=oe.concat();for(let ne=0,de=D.length;ne<de;ne++){const N=D[ne];se=[];for(let Le=0,ae=N.length,Me=ae-1,ue=Le+1;Le<ae;Le++,Me++,ue++)Me===ae&&(Me=0),ue===ae&&(ue=0),se[Le]=W(N[Le],N[Me],N[ue]);Q.push(se),be=be.concat(se)}for(let ne=0;ne<p;ne++){const de=ne/p,N=f*Math.cos(de*Math.PI/2),Le=m*Math.sin(de*Math.PI/2)+v;for(let ae=0,Me=k.length;ae<Me;ae++){const ue=$(k[ae],oe[ae],Le);he(ue.x,ue.y,-N)}for(let ae=0,Me=D.length;ae<Me;ae++){const ue=D[ae];se=Q[ae];for(let Be=0,Re=ue.length;Be<Re;Be++){const P=$(ue[Be],se[Be],Le);he(P.x,P.y,-N)}}}const He=m+v;for(let ne=0;ne<V;ne++){const de=d?$(M[ne],be[ne],He):M[ne];_?(w.copy(A.normals[0]).multiplyScalar(de.x),b.copy(A.binormals[0]).multiplyScalar(de.y),C.copy(x[0]).add(w).add(b),he(C.x,C.y,C.z)):he(de.x,de.y,0)}for(let ne=1;ne<=h;ne++)for(let de=0;de<V;de++){const N=d?$(M[de],be[de],He):M[de];_?(w.copy(A.normals[ne]).multiplyScalar(N.x),b.copy(A.binormals[ne]).multiplyScalar(N.y),C.copy(x[ne]).add(w).add(b),he(C.x,C.y,C.z)):he(N.x,N.y,u/h*ne)}for(let ne=p-1;ne>=0;ne--){const de=ne/p,N=f*Math.cos(de*Math.PI/2),Le=m*Math.sin(de*Math.PI/2)+v;for(let ae=0,Me=k.length;ae<Me;ae++){const ue=$(k[ae],oe[ae],Le);he(ue.x,ue.y,u+N)}for(let ae=0,Me=D.length;ae<Me;ae++){const ue=D[ae];se=Q[ae];for(let Be=0,Re=ue.length;Be<Re;Be++){const P=$(ue[Be],se[Be],Le);_?he(P.x,P.y+x[h-1].y,x[h-1].x+N):he(P.x,P.y,u+N)}}}K(),Z();function K(){const ne=i.length/3;if(d){let de=0,N=V*de;for(let Le=0;Le<J;Le++){const ae=U[Le];Oe(ae[2]+N,ae[1]+N,ae[0]+N)}de=h+p*2,N=V*de;for(let Le=0;Le<J;Le++){const ae=U[Le];Oe(ae[0]+N,ae[1]+N,ae[2]+N)}}else{for(let de=0;de<J;de++){const N=U[de];Oe(N[2],N[1],N[0])}for(let de=0;de<J;de++){const N=U[de];Oe(N[0]+V*h,N[1]+V*h,N[2]+V*h)}}n.addGroup(ne,i.length/3-ne,0)}function Z(){const ne=i.length/3;let de=0;xe(k,de),de+=k.length;for(let N=0,Le=D.length;N<Le;N++){const ae=D[N];xe(ae,de),de+=ae.length}n.addGroup(ne,i.length/3-ne,1)}function xe(ne,de){let N=ne.length;for(;--N>=0;){const Le=N;let ae=N-1;ae<0&&(ae=ne.length-1);for(let Me=0,ue=h+p*2;Me<ue;Me++){const Be=V*Me,Re=V*(Me+1),P=de+Le+Be,T=de+ae+Be,H=de+ae+Re,G=de+Le+Re;ke(P,T,H,G)}}}function he(ne,de,N){l.push(ne),l.push(de),l.push(N)}function Oe(ne,de,N){Ae(ne),Ae(de),Ae(N);const Le=i.length/3,ae=y.generateTopUV(n,i,Le-3,Le-2,Le-1);$e(ae[0]),$e(ae[1]),$e(ae[2])}function ke(ne,de,N,Le){Ae(ne),Ae(de),Ae(Le),Ae(de),Ae(N),Ae(Le);const ae=i.length/3,Me=y.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);$e(Me[0]),$e(Me[1]),$e(Me[3]),$e(Me[1]),$e(Me[2]),$e(Me[3])}function Ae(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function $e(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jb(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ul[i.type]().fromJSON(i)),new bu(n,e.options)}}const Yb={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new le(r,o),new le(a,l),new le(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-u),new le(d,1-m),new le(v,1-g)]:[new le(a,1-l),new le(h,1-u),new le(f,1-m),new le(p,1-g)]}};function jb(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class zt extends bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){const y=[],x=g/n;let _=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const b=A/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(b+_,1-x),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const x=h[g][y+1],_=h[g][y],A=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&f.push(x,_,b),(g!==n-1||l<Math.PI)&&f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ta extends bt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const v=m/i*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const v=(i+1)*f+m-1,p=(i+1)*(f-1)+m-1,g=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(v,p,y),o.push(p,g,y)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Lr extends bt{constructor(e=new Fp(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new le;let h=new R;const u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function v(){for(let x=0;x<t;x++)p(x);p(r===!1?t:0),y(),g()}function p(x){h=e.getPointAt(x/t,h);const _=o.normals[x],A=o.binormals[x];for(let b=0;b<=i;b++){const w=b/i*Math.PI*2,C=Math.sin(w),S=-Math.cos(w);l.x=S*_.x+C*A.x,l.y=S*_.y+C*A.y,l.z=S*_.z+C*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=t;x++)for(let _=1;_<=i;_++){const A=(i+1)*(x-1)+(_-1),b=(i+1)*x+(_-1),w=(i+1)*x+_,C=(i+1)*(x-1)+_;m.push(A,b,C),m.push(b,w,C)}}function y(){for(let x=0;x<=t;x++)for(let _=0;_<=i;_++)c.x=x/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Lr(new ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class at extends Bn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ui extends at{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class rs extends Bn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Ba(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Zb(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Jb(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function lf(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Gp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class na{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Qb extends na{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gu,endingEnd:Gu}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wu:r=e,a=2*t-n;break;case Xu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wu:o=e,l=2*n-t;break;case Xu:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-f)*p+(1.5+f)*v+.5*m,_=f*p-f*v;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+y*o[c+A]+x*o[l+A]+_*o[u+A];return r}}class eM extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class tM extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class di{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qb(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Do:t=this.InterpolantFactoryMethodDiscrete;break;case No:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Zb(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=No;class Ir extends di{constructor(e,t,n){super(e,t,n)}}Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Do;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;class Wp extends di{}Wp.prototype.ValueTypeName="color";class _r extends di{}_r.prototype.ValueTypeName="number";class nM extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Zt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class xr extends di{InterpolantFactoryMethodLinear(e){return new nM(this.times,this.values,this.getValueSize(),e)}}xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;class Dr extends di{constructor(e,t,n){super(e,t,n)}}Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=Do;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class yr extends di{}yr.prototype.ValueTypeName="vector";class iM{constructor(e="",t=-1,n=[],i=C0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=kn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(rM(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(di.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Jb(l);l=lf(l,1,h),c=lf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new _r(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,m,v){if(f.length!==0){const p=[],g=[];Gp(f,p,g,m),p.length!==0&&v.push(new u(d,p,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(const v in f){const p=[],g=[];for(let y=0;y!==d[m].morphTargets.length;++y){const x=d[m];p.push(x.time),g.push(x.morphTarget===v?1:0)}i.push(new _r(".morphTargetInfluence["+v+"]",p,g))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(yr,f+".position",d,"pos",i),n(xr,f+".quaternion",d,"rot",i),n(yr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function sM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _r;case"vector":case"vector2":case"vector3":case"vector4":return yr;case"color":return Wp;case"quaternion":return xr;case"bool":case"boolean":return Ir;case"string":return Dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function rM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=sM(s.type);if(s.times===void 0){const t=[],n=[];Gp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const qi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class oM{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const aM=new oM;class Nr{constructor(e){this.manager=e!==void 0?e:aM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";const yi={};class lM extends Error{constructor(e,t){super(e),this.response=t}}class Xp extends Nr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=qi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:i});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=yi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let v=0;const p=new ReadableStream({start(g){y();function y(){u.read().then(({done:x,value:_})=>{if(x)g.close();else{v+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let b=0,w=h.length;b<w;b++){const C=h[b];C.onProgress&&C.onProgress(A)}g.enqueue(_),y()}},x=>{g.error(x)})}}});return new Response(p)}else throw new lM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{qi.add(e,c);const h=yi[e];delete yi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=yi[e];if(h===void 0)throw this.manager.itemError(e),c;delete yi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class cM extends Nr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=qi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Uo("img");function l(){h(),qi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class hM extends Nr{constructor(e){super(e)}load(e,t,n,i){const r=new Gt,o=new cM(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Il extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class uM extends Il{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const wc=new Ge,cf=new R,hf=new R;class Mu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mu,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dM extends Mu{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=mr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class fM extends Il{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const uf=new Ge,jr=new R,Tc=new R;class pM extends Mu{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(jr),Tc.copy(n.position),Tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tc),n.updateMatrixWorld(),i.makeTranslation(-jr.x,-jr.y,-jr.z),uf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf)}}class mM extends Il{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class gM extends Mu{constructor(){super(new gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hh extends Il{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new gM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class So{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class vM extends Nr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=qi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),qi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});qi.add(e,l),r.manager.itemStart(e)}}const Su="\\[\\]\\.:\\/",_M=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",xM="[^"+Su.replace("\\.","")+"]",yM=/((?:WC+[\/:])*)/.source.replace("WC",wu),bM=/(WCOD+)?/.source.replace("WCOD",xM),MM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),SM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),wM=new RegExp("^"+yM+bM+MM+SM+"$"),TM=["material","materials","bones","map"];class EM{constructor(e,t,n){const i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_M,"")}static parseTrackName(e){const t=wM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);TM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=EM;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:iu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=iu);class AM{constructor(e,t){L(this,"camera");L(this,"view","fpv");L(this,"replayMode","lbw");L(this,"src");L(this,"eye",new R);L(this,"target",new R);L(this,"smoothEye",new R);L(this,"smoothTarget",new R);L(this,"hasSmooth",!1);L(this,"portrait",!1);this.camera=e,this.src=t}setView(e){this.view=e,this.hasSmooth=!1}setReplayMode(e){this.replayMode=e}getView(){return this.view}setPortrait(e){this.portrait=e}setFov(e){const t=this.portrait?Math.min(80,e*1.4):e;Math.abs(this.camera.fov-t)>.01&&(this.camera.fov=t,this.camera.updateProjectionMatrix())}update(e,t,n,i){if(t){const r=n*n*(3-2*n);if(this.replayMode==="wide"){this.setFov(46-r*12),this.camera.position.set(0,Ka+r*.55,mo-r*10.5),this.camera.lookAt(0,.35+r*.3,.2);return}this.setFov(44-r*14),this.camera.position.set(0,Ka+r*.75,mo-r*11.5),this.camera.lookAt(0,.55+r*.75,.3*r);return}switch(this.view){case"fpv":{const r=Math.sin(e*.0016)*.005,o=Math.cos(e*9e-4)*.004;this.setFov(46),this.camera.position.set(o,Ka+r,mo),this.camera.lookAt(0,.8,0);break}case"broadcast":this.setFov(15),this.camera.position.set(.9,9.5,Ot+36),this.camera.lookAt(0,.9,3);break;case"keeper":{if(this.src.getKeeperEye(this.eye,this.target),!this.hasSmooth)this.smoothEye.copy(this.eye),this.smoothTarget.copy(this.target),this.hasSmooth=!0;else{const r=1-Math.exp(-i*12);this.smoothEye.lerp(this.eye,r),this.smoothTarget.lerp(this.target,r)}this.setFov(this.src.keeperUp?56:25),this.camera.position.copy(this.smoothEye),this.camera.lookAt(this.smoothTarget);break}}}}const I={hips:0,spine:1,chest:2,neck:3,head:4,shoulderL:5,elbowL:6,wristL:7,shoulderR:8,elbowR:9,wristR:10,hipL:11,kneeL:12,ankleL:13,hipR:14,kneeR:15,ankleR:16},Ms=17,te={hipsPos:51,footL:54,footR:58,batGrip:62,batTip:65,batFace:68,legIK:71,armIK:72,poleL:73,poleR:76},si=79,RM=.96,CM={shoulderL:[0,0,.08],shoulderR:[0,0,-.08],elbowL:[-.12,0,0],elbowR:[-.12,0,0],hipsPos:[0,RM,0],footL:[.11,0,.03,.1],footR:[-.11,0,.03,-.1],batGrip:[0,.9,.3],batTip:[0,-1,0],batFace:[0,0,1],poleL:[.6,-.4,-1],poleR:[-.6,-.4,-1]};function fn(s,e){const t=e?new Float32Array(e):new Float32Array(si),n=e?s:{...CM,...s};for(const r of Object.keys(I)){const o=n[r];if(o){const a=I[r]*3;t[a]=o[0],t[a+1]=o[1],t[a+2]=o[2]}}const i=(r,o)=>{if(o)for(let a=0;a<o.length;a++)t[r+a]=o[a]};return i(te.hipsPos,n.hipsPos),i(te.footL,n.footL),i(te.footR,n.footR),i(te.batGrip,n.batGrip),i(te.batTip,n.batTip),i(te.batFace,n.batFace),i(te.poleL,n.poleL),i(te.poleR,n.poleR),n.legIK!==void 0&&(t[te.legIK]=n.legIK),n.armIK!==void 0&&(t[te.armIK]=n.armIK),t}function Kt(s,e){return fn(e,s)}const PM=[[I.shoulderL,I.shoulderR],[I.elbowL,I.elbowR],[I.wristL,I.wristR],[I.hipL,I.hipR],[I.kneeL,I.kneeR],[I.ankleL,I.ankleR]],dl=new Int8Array(Ms);for(let s=0;s<Ms;s++)dl[s]=s;for(const[s,e]of PM)dl[s]=e,dl[e]=s;function qp(s,e){for(let n=0;n<Ms;n++){const i=dl[n]*3,r=n*3;e[r]=s[i],e[r+1]=-s[i+1],e[r+2]=-s[i+2]}const t=(n,i)=>{e[n]=-s[i],e[n+1]=s[i+1],e[n+2]=s[i+2]};return t(te.hipsPos,te.hipsPos),t(te.footL,te.footR),e[te.footL+3]=-s[te.footR+3],t(te.footR,te.footL),e[te.footR+3]=-s[te.footL+3],t(te.batGrip,te.batGrip),t(te.batTip,te.batTip),t(te.batFace,te.batFace),t(te.poleL,te.poleR),t(te.poleR,te.poleL),e[te.legIK]=s[te.legIK],e[te.armIK]=s[te.armIK],e}function Mi(s,e,t,n){for(let i=0;i<si;i++)n[i]=s[i]+(e[i]-s[i])*t;return n}function Ec(s,e){return e.set(s),e}class $p{constructor(e,t=!1){L(this,"keys");L(this,"loop");L(this,"duration");this.keys=e,this.loop=t,this.duration=e[e.length-1].t}sample(e,t){const n=this.keys,i=n.length;if(i===1)return Ec(n[0].pose,t);let r=e;if(this.loop)r=(r%this.duration+this.duration)%this.duration;else{if(r<=n[0].t)return Ec(n[0].pose,t);if(r>=n[i-1].t)return Ec(n[i-1].pose,t)}let o=0;for(;o<i-2&&n[o+1].t<=r;)o++;const a=n[o],l=n[o+1],c=o>0?n[o-1]:this.loop?n[i-2]:a,h=o+2<i?n[o+2]:this.loop?n[1]:l,u=Math.max(1e-6,l.t-a.t),d=(r-a.t)/u,f=d*d,m=f*d,v=c.pose,p=a.pose,g=l.pose,y=h.pose;for(let x=0;x<si;x++){const _=v[x],A=p[x],b=g[x],w=y[x];t[x]=.5*(2*A+(-_+b)*d+(2*_-5*A+4*b-w)*f+(-_+3*A-3*b+w)*m)}return t}}function Yt(s){const e=s<0?0:s>1?1:s;return e*e*(3-2*e)}const pn=fn({legIK:1,armIK:1,hipsPos:[-.01,.885,-.02],hips:[.14,.18,0],spine:[.16,.06,.02],chest:[.1,.06,0],neck:[.06,.55,0],head:[.14,.72,-.05],footL:[.24,0,.04,.35],footR:[-.23,0,0,.08],batGrip:[0,.84,.29],batTip:[-.1,-.95,-.04],batFace:[1,0,.15],poleL:[.9,-.5,-.1],poleR:[-.5,-.9,.3]}),ho=Kt(pn,{hipsPos:[-.04,.875,0],hips:[.15,.22,0],spine:[.15,.06,.02],chest:[.08,.07,0],neck:[.04,.55,0],head:[.14,.68,-.05],footR:[-.3,0,.07,.05],footL:[.21,0,.07,.35],batGrip:[-.1,1.06,.25],batTip:[-.4,.86,.2],batFace:[.15,-.35,1],poleL:[.8,-.2,-.4],poleR:[-.6,-.8,.2]}),za={footR:[-.3,0,.06,.05]},wo={forward_defence:Kt(pn,{...za,hipsPos:[.3,.8,.05],hips:[.15,.6,0],spine:[.32,.12,0],chest:[.16,.12,0],neck:[.15,.3,0],head:[.36,.33,-.04],footL:[.8,0,.14,.6],batGrip:[.84,.84,.3],batTip:[-.12,-1,-.02],batFace:[1,-.25,-.1],poleL:[.8,.5,-.4],poleR:[-.1,-1,.5]}),back_defence:Kt(pn,{hipsPos:[-.14,.92,.13],hips:[.08,.38,0],spine:[.1,.1,0],chest:[.06,.08,0],neck:[.1,.45,0],head:[.34,.55,-.03],footR:[-.4,0,.2,.15],footL:[.16,0,.16,.45],batGrip:[.22,1.02,.36],batTip:[.06,-1,-.06],batFace:[1,-.1,-.15],poleL:[.6,.8,-.2],poleR:[-.3,-1,.5]}),flick_miss:Kt(pn,{...za,hipsPos:[.24,.83,.02],hips:[.12,.85,0],spine:[.25,.3,0],chest:[.12,.25,0],neck:[.1,0,0],head:[.34,.05,0],footL:[.68,0,.04,.5],batGrip:[.62,.98,.5],batTip:[.55,-.75,-.1],batFace:[.55,0,-.8],poleL:[.6,.4,-.6],poleR:[-.2,-1,.4]}),drive_miss:Kt(pn,{...za,hipsPos:[.36,.78,.07],hips:[.18,.55,0],spine:[.35,.1,0],chest:[.15,.1,0],neck:[.15,.35,0],head:[.38,.35,-.03],footL:[.9,0,.18,.65],batGrip:[.86,.86,.42],batTip:[.35,-.92,.15],batFace:[.9,0,.4],poleL:[.8,.5,-.3],poleR:[-.1,-1,.5]}),sweep_miss:Kt(pn,{hipsPos:[.18,.58,.06],hips:[.35,.65,0],spine:[.4,.15,0],chest:[.15,.1,0],neck:[.1,.25,0],head:[.28,.35,0],footL:[.78,0,.14,.6],footR:[-.4,0,0,.1],batGrip:[.74,.56,.38],batTip:[.3,-.25,.92],batFace:[.5,-.85,0],poleL:[.8,.6,-.3],poleR:[0,-1,.4]}),no_shot:Kt(pn,{...za,hipsPos:[.28,.82,.04],hips:[.12,.55,0],spine:[.22,.12,0],chest:[.1,.1,0],neck:[.12,.35,0],head:[.3,.4,-.03],footL:[.78,0,.12,.55],batGrip:[.05,1.42,.24],batTip:[-.55,.75,.12],batFace:[0,.2,1],poleL:[.5,-.6,.5],poleR:[-.6,-.6,.4]})},LM={flick_miss:Kt(wo.flick_miss,{hips:[.12,1.1,0],spine:[.22,.35,0],batGrip:[.55,1.18,-.12],batTip:[.7,-.25,-.65],batFace:[0,-.3,-1]}),drive_miss:Kt(wo.drive_miss,{hips:[.12,.75,0],spine:[.2,.25,0],chest:[.05,.1,0],batGrip:[.6,1.5,.22],batTip:[-.3,.85,-.35],batFace:[-.5,0,1],poleL:[.3,1,0],poleR:[0,-.5,1]}),sweep_miss:Kt(wo.sweep_miss,{hips:[.35,.9,0],batGrip:[.8,.62,-.12],batTip:[.35,-.1,-.93],batFace:[.4,-.9,0]})};function IM(s){return wo[s]}function df(s){const e=wo[s],t=s==="back_defence",n=Mi(ho,e,.45,new Float32Array(si));t?n[te.footR+1]=.1:(n[te.footL]=(ho[te.footL]+e[te.footL])*.5,n[te.footL+1]=.14,n[te.hipsPos+1]=Math.min(ho[te.hipsPos+1],e[te.hipsPos+1])+.04);const i=(h,u,d,f)=>{for(let m=0;m<3;m++)h[te.batGrip+m]=u[m],h[te.batTip+m]=d[m],h[te.batFace+m]=f[m]},r=[e[te.batGrip],e[te.batGrip+1],e[te.batGrip+2]];s!=="no_shot"&&i(n,[-.06+r[0]*.15,1.16,.27],[-.32,.9,.18],[.2,-.3,1]);const o=Mi(n,e,.78,new Float32Array(si));s!=="no_shot"&&s!=="sweep_miss"&&i(o,[r[0]*.75,Math.max(r[1],.95)+.08,r[2]],[-.75,-.6,0],[.6,-.2,.6]);const a=t?te.footR:te.footL;for(let h=0;h<4;h++)o[a+h]=e[a+h];const l=LM[s]??Kt(e,{}),c=Kt(l,{});return c[te.hipsPos+1]=Math.min(.9,l[te.hipsPos+1]+.07),c[I.spine*3]*=.6,c[I.hips*3]*=.7,c[te.batGrip+1]=.92,c[te.batTip]=.05,c[te.batTip+1]=-1,c[te.batTip+2]=.08,c[te.batFace]=1,c[te.batFace+1]=0,c[te.batFace+2]=.2,new $p([{t:-.42,pose:ho},{t:-.24,pose:n},{t:-.1,pose:o},{t:0,pose:e},{t:.3,pose:l},{t:1,pose:c},{t:1.8,pose:c}])}const DM={stepLen:1.45,stance:.36,lift:.22,width:.08,bob:.045,hipY:.93,armSwing:.75,elbow:-1.45,lean:.16},NM={stepLen:.95,stance:.42,lift:.13,width:.09,bob:.03,hipY:.94,armSwing:.45,elbow:-1.2,lean:.1},UM={stepLen:.55,stance:.6,lift:.07,width:.1,bob:.018,hipY:.95,armSwing:.3,elbow:-.3,lean:.04},OM=fn({legIK:1,armIK:0});function Ac(s,e,t,n,i){i.set(n);const r=e.stepLen,o=e.stance,a=s/(2*r);let l=0;for(let h=0;h<2;h++){const u=h===0?0:.5,d=a-u,f=Math.floor(d),m=d-f;h===0&&(l=m);const v=(f+o/2+u)*2*r;let p=v,g=0;if(m>=o){const _=(m-o)/(1-o);p=v+2*r*Yt(_),g=e.lift*t*Math.sin(Math.PI*_)}const y=s+(h===0?.04:-.04);p=y+(p-y)*t;const x=h===0?te.footL:te.footR;i[x]=h===0?e.width:-e.width,i[x+1]=g,i[x+2]=p,i[x+3]=h===0?.06:-.06}const c=2*Math.PI*l;return i[te.hipsPos]=0,i[te.hipsPos+1]=e.hipY-e.bob*t*Math.cos(2*c-2*Math.PI*o),i[te.hipsPos+2]=s,i[I.hips*3]=e.lean*t,i[I.hips*3+1]=.12*t*Math.cos(c),i[I.chest*3+1]=-.14*t*Math.cos(c),i[I.spine*3]=.05*t,i[I.shoulderL*3]=e.armSwing*t*Math.cos(c),i[I.shoulderR*3]=-e.armSwing*t*Math.cos(c),i[I.elbowL*3]=e.elbow*(.4+.6*t),i[I.elbowR*3]=e.elbow*(.4+.6*t),i[te.legIK]=1,i}const ff=OM;function Kp(s){const e=s?.6:1,t=s?1.25:1,n=s?.65:1,i=s?.45:1,r=fn({legIK:1,hipsPos:[.02,.96+.14*i,-2.2*e],hips:[.05,-.45*n,0],spine:[.05,-.15*n,0],chest:[0,-.2*n,0],neck:[0,.35*n,0],head:[.05,.35*n,0],footL:[.08,.3*i+.05,-1.95*e,-.3],footR:[-.05,.2*i+.05,-2.5*e,-.6],shoulderL:[-1.4,0,.3],elbowL:[-1,0,0],shoulderR:[-1.2,0,-.2],elbowR:[-1.4,0,0]}),o=fn({legIK:1,hipsPos:[0,.98,-1.05*e],hips:[.05,-1.25*n,.05],spine:[.05,-.2*n,0],chest:[-.05,-.15*n,0],neck:[0,.6*n,0],head:[0,.85*n,0],footR:[0,0,-.95*e,-1.35*n],footL:[.1,.32*(s?.6:1),-.45*e,-.4],shoulderL:[-.2,0,2.5],elbowL:[-.25,0,0],shoulderR:[.25,0,-.5],elbowR:[-.3,0,0]}),a=fn({legIK:1,hipsPos:[.04,.96,-.5*e],hips:[.1,-.9*n,0],spine:[.08,-.25*n,0],chest:[.05,-.2*n,0],neck:[0,.5*n,0],head:[.05,.7*n,0],footL:[.12,0,.02,-.35*n],footR:[0,0,-.95*e,-1.35*n],shoulderL:[.2,0,1.6],elbowL:[-.8,0,0],shoulderR:[0,0,-1.75],elbowR:[-.05,0,0]}),l=fn({legIK:1,hipsPos:[.06,.94,-.32*e],hips:[.18*(s?.6:1),-.35*n,0],spine:[.15*(s?.5:1),-.1*n,0],chest:[.1,0,-.05],neck:[0,.15*n,0],head:[.05,.25*n,0],footL:[.12,0,.02,-.35*n],footR:[0,.12,-.75*e,-1.1*n],shoulderL:[.7,0,.45],elbowL:[-1.6,0,0],shoulderR:[0,0,s?-3.05:-2.95],elbowR:[0,0,0],wristR:[s?-.7:-.3,0,0]}),c=fn({legIK:1,hipsPos:[.08,s?.9:.84,.25*e],hips:[.45*(s?.5:1),.2,0],spine:[.35*(s?.5:1),.15,0],chest:[.2*(s?.6:1),.1,0],neck:[-.25,0,0],head:[-.25,-.1,0],footL:[.12,.02,.02,-.35*n],footR:[.1,.28*(s?.6:1),.55*e,-.2],shoulderL:[1,0,.35],elbowL:[-1.2,0,0],shoulderR:[-.6,0,-4.9],elbowR:[-.3,0,0]}),h=fn({legIK:1,hipsPos:[.12,.9,1*e],hips:[.3*(s?.5:1),.25,0],spine:[.2,.05,0],chest:[.1,0,0],neck:[-.1,0,0],head:[-.1,-.2,0],footL:[.2,.18,.75*e,-.1],footR:[.1,0,1.15*e,.1],shoulderL:[.5,0,.25],elbowL:[-1.3,0,0],shoulderR:[-.4,0,-6],elbowR:[-.9,0,0]}),u=fn({legIK:1,hipsPos:[.18,.95,1.9*e],hips:[.12,.3,0],spine:[.1,0,0],chest:[.05,0,0],neck:[-.05,0,0],head:[-.05,-.15,0],footL:[.3,0,2*e,.2],footR:[.1,.05,1.7*e,.3],shoulderL:[.2,0,.15],elbowL:[-.8,0,0],shoulderR:[-.2,0,-6.2],elbowR:[-.6,0,0]});return{clip:new $p([{t:-.55*t,pose:r},{t:-.3*t,pose:o},{t:-.1*t,pose:a},{t:0,pose:l},{t:.22*t,pose:c},{t:.5*t,pose:h},{t:.9*t,pose:u}]),gatherT:-.55*t,gatherZ:-2.2*e,blend:.16*t,run:s?NM:DM,runEndSpeed:s?3.6:6.6,releasePose:l,endT:.9*t}}const pf=Kp(!1),FM=Kp(!0),Vo=fn({legIK:1,hipsPos:[0,.5,-.1],hips:[.55,0,0],spine:[.22,0,0],chest:[.1,0,0],neck:[-.35,0,0],head:[-.3,0,0],footL:[.25,0,0,.4],footR:[-.25,0,0,-.4],shoulderL:[-1,0,.12],elbowL:[-.55,0,0],shoulderR:[-1,0,-.12],elbowR:[-.55,0,0]}),mf=Kt(Vo,{hipsPos:[0,.76,-.06],hips:[.5,0,0],spine:[.25,0,0],chest:[.05,0,0],neck:[-.35,0,0],head:[-.3,0,0],footL:[.3,0,0,.35],footR:[-.3,0,0,-.35],shoulderL:[-.75,0,.2],elbowL:[-1.05,0,0],wristL:[-.25,-1.1,0],shoulderR:[-.75,0,-.2],elbowR:[-1.05,0,0],wristR:[-.25,1.1,0]}),gf=Kt(Vo,{hipsPos:[0,.86,-.06],hips:[.5,0,0],spine:[.25,0,0],neck:[-.42,0,0],head:[-.3,0,0],footL:[.22,0,0,.25],footR:[-.22,0,0,-.25],shoulderL:[-.5,0,.18],elbowL:[-.3,0,0],shoulderR:[-.5,0,-.18],elbowR:[-.3,0,0]}),kM=Kt(Vo,{hipsPos:[0,.98,0],hips:[-.05,0,0],spine:[-.1,0,0],chest:[-.05,0,0],neck:[.08,0,0],head:[.1,0,0],footL:[.18,0,.02,.2],footR:[-.18,0,0,-.2],shoulderL:[-2.75,0,.4],elbowL:[-.3,0,0],shoulderR:[-2.75,0,-.4],elbowR:[-.3,0,0]}),Dl=fn({legIK:1,hipsPos:[0,.95,0],hips:[.04,0,0],footL:[.13,0,.02,.2],footR:[-.13,0,0,-.2],shoulderL:[.05,0,.12],elbowL:[-.25,0,0],shoulderR:[.05,0,-.12],elbowR:[-.25,0,0]}),Yp=Kt(Dl,{hipsPos:[0,.94,0],footL:[.1,0,.3,.05],footR:[-.1,.03,-.3,-.05],shoulderL:[.35,0,.1],shoulderR:[-.35,0,-.1]}),BM=qp(Yp,new Float32Array(si)),zM=fn({legIK:1,hipsPos:[0,.72,-.08],hips:[.55,0,0],spine:[.25,0,0],neck:[-.45,0,0],head:[-.35,0,0],footL:[.27,0,0,.3],footR:[-.27,0,0,-.3],shoulderL:[-.95,0,.12],elbowL:[-.5,0,0],shoulderR:[-.95,0,-.12],elbowR:[-.5,0,0]}),HM=Kt(Dl,{hipsPos:[0,.97,0],spine:[-.1,0,0],head:[.08,0,0],shoulderL:[-2.7,0,.35],elbowL:[-.3,0,0],shoulderR:[-2.7,0,-.35],elbowR:[-.3,0,0]}),vf=Kt(Dl,{shoulderL:[-.35,0,.2],elbowL:[-1.3,0,0],shoulderR:[-.35,0,-.2],elbowR:[-1.3,0,0]}),_f=fn({legIK:1,hipsPos:[0,.95,0],hips:[.05,0,0],spine:[.04,0,0],footL:[.12,0,.03,.15],footR:[-.12,0,0,-.15],shoulderL:[.05,0,.14],elbowL:[-.35,0,0],shoulderR:[-.35,0,-.12],elbowR:[-.35,0,0],wristR:[.1,0,0]});function VM(s){for(let e=0;e<51;e++){let t=s[e];for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;s[e]=t}return s}function Un(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new bt;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=xf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const m=xf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function xf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Ft(o,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){const v=h.getComponent(d,m);a.setComponent(d+u,m,v)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function yf(s,e){if(e===P0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Nh||e===hp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Nh)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class GM extends Nr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new KM(t)}),this.register(function(t){return new YM(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new oS(t)}),this.register(function(t){return new ZM(t)}),this.register(function(t){return new JM(t)}),this.register(function(t){return new QM(t)}),this.register(function(t){return new eS(t)}),this.register(function(t){return new $M(t)}),this.register(function(t){return new tS(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new iS(t)}),this.register(function(t){return new nS(t)}),this.register(function(t){return new XM(t)}),this.register(function(t){return new aS(t)}),this.register(function(t){return new lS(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=So.extractUrlBase(e);o=So.resolveURL(c,this.path)}else o=So.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xp(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jp){try{o[it.KHR_BINARY_GLTF]=new cS(e)}catch(u){i&&i(u);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new MS(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:o[u]=new qM;break;case it.KHR_DRACO_MESH_COMPRESSION:o[u]=new hS(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[u]=new uS;break;case it.KHR_MESH_QUANTIZATION:o[u]=new dS;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function WM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class XM{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ie(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],cn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hh(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new mM(h),c.distance=u;break;case"spot":c=new fM(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class qM{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,n){const i=[];e.color=new Ie(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(i)}}class $M{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class KM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(a,a)}return Promise.all(r)}}class YM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class jM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class ZM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class JM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class QM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}}class eS{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class tS{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(r)}}class nS{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class iS{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class sS{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class rS{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class oS{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class aS{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class lS{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Cn.TRIANGLES&&c.mode!==Cn.TRIANGLE_STRIP&&c.mode!==Cn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const m of u){const v=new Ge,p=new R,g=new Zt,y=new R(1,1,1),x=new ll(m.geometry,m.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),x.setMatrixAt(_,v.compose(p,g,y));for(const _ in l)if(_==="_COLOR_0"){const A=l[_];x.instanceColor=new sr(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);xt.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const jp="glTF",Zr=12,bf={JSON:1313821514,BIN:5130562};class cS{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Zr,r=new DataView(e,Zr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===bf.JSON){const c=new Uint8Array(e,Zr+o,a);this.content=n.decode(c)}else if(l===bf.BIN){const c=Zr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class hS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Vh[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Vh[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=rr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const v=f.attributes[m],p=l[m];p!==void 0&&(v.normalized=p)}u(f)},a,c,cn,d)})})}}class uS{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class dS{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Zp extends na{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,v=m-c,p=-2*f+3*d,g=f-d,y=1-p,x=g-d+u;for(let _=0;_!==a;_++){const A=o[v+_+a],b=o[v+_+l]*h,w=o[m+_+a],C=o[m+_]*h;r[_]=y*A+x*b+p*w+g*C}return r}}const fS=new Zt;class pS extends Zp{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return fS.fromArray(r).normalize().toArray(r),r}}const Cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mf={9728:ln,9729:Mn,9984:ep,9985:Ya,9986:ao,9987:Ti},Sf={33071:Xi,33648:rl,10497:wn},Rc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mS={CUBICSPLINE:void 0,LINEAR:No,STEP:Do},Cc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),s.DefaultMaterial}function os(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function vS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function _S(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xS(s){let e;const t=s.extensions&&s.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pc(t.attributes):e=s.indices+":"+Pc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Pc(s.targets[n]);return e}function Pc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Gh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const bS=new Ge;class MS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new WM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new hM(this.options.manager):this.textureLoader=new vM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return os(r,a,i),Si(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(So.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Rc[i.type],a=rr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ft(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Rc[i.type],c=rr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,p;if(f&&f!==u){const g=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let x=t.cache.get(y);x||(v=new c(a,g*f,i.count*f/h),x=new Rp(v,f/h),t.cache.add(y,x)),p=new Oo(x,l,d%f/h,m)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),p=new Ft(v,l,m);if(i.sparse!==void 0){const g=Rc.SCALAR,y=rr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,A=new y(o[1],x,i.sparse.count*g),b=new c(o[2],_,i.sparse.count*l);a!==null&&(p=new Ft(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,C=A.length;w<C;w++){const S=A[w];if(p.setX(S,b[w*l]),l>=2&&p.setY(S,b[w*l+1]),l>=3&&p.setZ(S,b[w*l+2]),l>=4&&p.setW(S,b[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Mf[d.magFilter]||Mn,h.minFilter=Mf[d.minFilter]||Ti,h.wrapS=Sf[d.wrapS]||wn,h.wrapT=Sf[d.wrapT]||wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ln&&h.minFilter!==Mn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(v){const p=new Gt(v);p.needsUpdate=!0,d(p)}),t.load(So.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Si(u,o),u.userData.mimeType=o.mimeType||yS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Dp,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ip,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return at}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){const u=i[it.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],cn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gn);const h=r.alphaMode||Cc.OPAQUE;if(h===Cc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Cc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ct){const u=r.emissiveFactor;a.emissive=new Ie().setRGB(u[0],u[1],u[2],cn)}return r.emissiveTexture!==void 0&&o!==Ct&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Si(u,r),t.associations.set(u,{materials:e}),r.extensions&&os(i,u,r),u})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return wf(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=xS(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=wf(new bt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?gS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const v=h[f],p=o[f];let g;const y=c[f];if(p.mode===Cn.TRIANGLES||p.mode===Cn.TRIANGLE_STRIP||p.mode===Cn.TRIANGLE_FAN||p.mode===void 0)g=r.isSkinnedMesh===!0?new Pp(v,y):new ze(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===Cn.TRIANGLE_STRIP?g.geometry=yf(g.geometry,hp):p.mode===Cn.TRIANGLE_FAN&&(g.geometry=yf(g.geometry,Nh));else if(p.mode===Cn.LINES)g=new _b(v,y);else if(p.mode===Cn.LINE_STRIP)g=new Pl(v,y);else if(p.mode===Cn.LINE_LOOP)g=new xb(v,y);else if(p.mode===Cn.POINTS)g=new yb(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&_S(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Si(g,r),p.extensions&&os(i,g,p),t.assignFinalMaterial(g),u.push(g)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&os(i,u[0],r),u[0];const d=new an;r.extensions&&os(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(qn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new gu(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Ge;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Cl(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],v=f.target,p=v.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],v=u[3],p=u[4],g=[];for(let y=0,x=d.length;y<x;y++){const _=d[y],A=f[y],b=m[y],w=v[y],C=p[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,A,b,w,C);if(S)for(let M=0;M<S.length;M++)g.push(S[M])}return new iM(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,bS)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new _u:c.length>1?h=new an:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Si(h,r),r.extensions&&os(n,h,r),r.matrix!==void 0){const u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new an;n.name&&(r.name=i.createUniqueName(n.name)),Si(r,n),n.extensions&&os(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Bn||d instanceof Gt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];zi[r.path]===zi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(zi[r.path]){case zi.weights:c=_r;break;case zi.rotation:c=xr;break;case zi.position:case zi.scale:c=yr;break;default:switch(n.itemSize){case 1:c=_r;break;case 2:case 3:default:c=yr;break}break}const h=i.interpolation!==void 0?mS[i.interpolation]:No,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const m=new c(l[d]+"."+zi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Gh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof xr?pS:Zp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function SS(s,e,t){const n=e.attributes,i=new Zn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const h=Gh(rr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new R,l=new R;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const v=Gh(rr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ci;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function wf(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=Vh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return rt.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Si(s,e),SS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?vS(s,e.targets,t):s})}function wS(s){const e=new Map,t=new Map,n=s.clone();return Jp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Jp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Jp(s.children[n],e.children[n],t)}const TS="/models/cricketer.glb",ES={[I.hips]:"Hips",[I.spine]:"Spine",[I.chest]:"Spine2",[I.neck]:"Neck",[I.head]:"Head",[I.shoulderL]:"LeftArm",[I.elbowL]:"LeftForeArm",[I.wristL]:"LeftHand",[I.shoulderR]:"RightArm",[I.elbowR]:"RightForeArm",[I.wristR]:"RightHand",[I.hipL]:"LeftUpLeg",[I.kneeL]:"LeftLeg",[I.ankleL]:"LeftFoot",[I.hipR]:"RightUpLeg",[I.kneeR]:"RightLeg",[I.ankleR]:"RightFoot"},AS=[[I.neck,I.head,"Neck","Head"],[I.shoulderL,I.elbowL,"LeftArm","LeftForeArm"],[I.elbowL,I.wristL,"LeftForeArm","LeftHand"],[I.shoulderR,I.elbowR,"RightArm","RightForeArm"],[I.elbowR,I.wristR,"RightForeArm","RightHand"],[I.hipL,I.kneeL,"LeftUpLeg","LeftLeg"],[I.kneeL,I.ankleL,"LeftLeg","LeftFoot"],[I.hipR,I.kneeR,"RightUpLeg","RightLeg"],[I.kneeR,I.ankleR,"RightLeg","RightFoot"]],RS=[I.hips,I.spine,I.chest,I.neck,I.head,I.shoulderL,I.elbowL,I.wristL,I.shoulderR,I.elbowR,I.wristR,I.hipL,I.kneeL,I.ankleL,I.hipR,I.kneeR,I.ankleR],CS=8,PS=.87;let Lc=null;const LS=.91;function IS(){return Lc||(Lc=new GM().loadAsync(TS).then(s=>DS(s.scene)).catch(s=>(console.warn("Player model failed to load; using procedural bodies.",s),null))),Lc}function DS(s){let e=null;if(s.traverse(O=>{O.isSkinnedMesh&&(e=O)}),!e)throw new Error("no skinned mesh");const t=e;t.skeleton.pose();let n=t.geometry;n.index&&(n=n.toNonIndexed());const i=n.attributes.uv,r=n.attributes.position.count/3,o=O=>O>.82?0:O>.65?1:O>.47?2:O>.28?3:4;s.updateMatrixWorld(!0);const a=new Zn().setFromObject(s,!0),l=a.min.y+(a.max.y-a.min.y)*.058,c=a.min.y+(a.max.y-a.min.y)*.012,h=Math.abs(t.skeleton.getBoneByName("LeftHand").getWorldPosition(new R).z)-.004*(a.max.y-a.min.y),u=n.attributes.position,d=new R,f=new R,m=Array.from({length:CS},()=>[]);for(let O=0;O<r;O++){d.set(0,0,0);for(let k=0;k<3;k++)d.add(f.fromBufferAttribute(u,O*3+k).applyMatrix4(t.matrixWorld));d.multiplyScalar(1/3);let U=o(i.getY(O*3));d.y<c?U=6:d.y<l&&U!==1?U=5:Math.abs(d.z)>h&&d.y>a.min.y+(a.max.y-a.min.y)*.5&&(U=7),m[U].push(O)}const v=m.flat(),p=n,g=new bt;for(const O of Object.keys(p.attributes)){if(O==="uv"||O==="normal")continue;const U=p.attributes[O],k=U.itemSize,$=U.array.constructor,V=new $(v.length*3*k);v.forEach((J,W)=>{for(let oe=0;oe<3;oe++)for(let Q=0;Q<k;Q++)V[(W*3+oe)*k+Q]=U.array[(J*3+oe)*k+Q]}),g.setAttribute(O,new Ft(V,k,U.normalized))}let y=0;m.forEach((O,U)=>{g.addGroup(y*3,O.length*3,U),y+=O.length}),Qp(g),t.geometry=g,t.frustumCulled=!1,t.castShadow=!0,s.updateMatrixWorld(!0);const _=t.skeleton.getBoneByName("LeftUpLeg").getWorldPosition(new R).y,A=new Zn().setFromObject(s,!0),b=LS/Math.max(.01,_-A.min.y),w=O=>t.skeleton.getBoneByName(O).getWorldPosition(new R),C=(O,U)=>w(O).distanceTo(w(U))*b,S=w("LeftArm"),M=w("LeftUpLeg"),D={thigh:C("LeftUpLeg","LeftLeg"),shin:C("LeftLeg","LeftFoot"),upperArm:C("LeftArm","LeftForeArm"),forearm:C("LeftForeArm","LeftHand"),hipX:Math.abs(M.z)*b,shoulderX:Math.abs(S.z)*b,shoulderY:(S.y-A.min.y)*b-1.24,ankleY:(w("LeftFoot").y-A.min.y)*b};return{scene:s,scale:b,dims:D}}function Qp(s){const e=s.attributes.position,t=e.count,n=new Float32Array(t*3),i=new Map,r=h=>`${e.getX(h).toFixed(4)},${e.getY(h).toFixed(4)},${e.getZ(h).toFixed(4)}`,o=new R,a=new R,l=new R,c=new R;for(let h=0;h<t;h+=3){o.fromBufferAttribute(e,h),a.fromBufferAttribute(e,h+1),l.fromBufferAttribute(e,h+2),c.subVectors(l,a).cross(o.clone().sub(a));for(let u=0;u<3;u++){const d=r(h+u);let f=i.get(d);f||(f=new R,i.set(d,f)),f.add(c)}}for(let h=0;h<t;h++){const u=i.get(r(h)),d=u.length()||1;n[h*3]=u.x/d,n[h*3+1]=u.y/d,n[h*3+2]=u.z/d}s.setAttribute("normal",new Ft(n,3))}const Ha=new Zt,Va=new Zt,Xs=new R,Jr=new Ge;class NS{constructor(e,t,n,i){L(this,"root",new an);L(this,"mesh");L(this,"bones",[]);L(this,"offsets",[]);L(this,"hipsLocal",new R);L(this,"headBone");const r=wS(e.scene);let o=null;r.traverse(l=>{l.isSkinnedMesh&&(o=l)}),this.mesh=o,this.mesh.material=i,this.mesh.frustumCulled=!1,this.root.rotation.y=-Math.PI/2,this.root.scale.setScalar(e.scale),this.root.add(r),n.add(this.root);const a=this.mesh.skeleton;for(let l=0;l<Ms;l++){const c=ES[l];this.bones.push(c?a.getBoneByName(c)??null:null),this.offsets.push(new Zt)}this.headBone=this.bones[I.head],this.headBone.scale.setScalar(PS),this.calibrate(t,n)}calibrate(e,t){const n=e.map(p=>p.quaternion.clone()),i=e[I.hips].position.clone(),r=t.position.clone(),o=t.quaternion.clone();t.position.set(0,0,0),t.quaternion.identity();for(const p of e)p.quaternion.identity();e[I.hips].position.set(0,.96,0),e[I.shoulderL].rotation.set(0,0,Math.PI/2),e[I.shoulderR].rotation.set(0,0,-Math.PI/2),this.mesh.skeleton.pose(),t.updateMatrixWorld(!0);const a=this.mesh.skeleton,l=new R,c=new R,h=new R,u=new R,d=new Zt,f=new Zt,m=new Zt;for(const[p,g,y,x]of AS){const _=a.getBoneByName(y),A=a.getBoneByName(x);!_||!A||(_.getWorldPosition(l),A.getWorldPosition(c),u.subVectors(c,l).normalize(),e[p].getWorldPosition(l),e[g].getWorldPosition(c),h.subVectors(c,l).normalize(),d.setFromUnitVectors(h,u),e[p].getWorldQuaternion(f),e[p].parent.getWorldQuaternion(m),e[p].quaternion.copy(m.invert().multiply(d.multiply(f))),e[p].updateMatrixWorld(!0))}for(let p=0;p<Ms;p++){const g=this.bones[p];g&&(e[p].getWorldQuaternion(Va),g.getWorldQuaternion(Ha),this.offsets[p].copy(Va.invert()).multiply(Ha))}this.bones[I.hips].getWorldPosition(Xs),this.hipsLocal.copy(e[I.hips].worldToLocal(Xs.clone())),e.forEach((p,g)=>p.quaternion.copy(n[g])),e[I.hips].position.copy(i),t.position.copy(r),t.quaternion.copy(o),t.updateMatrixWorld(!0)}retarget(e){const t=this.bones[I.hips];Xs.copy(this.hipsLocal).applyMatrix4(e[I.hips].matrixWorld),t.parent.updateWorldMatrix(!0,!1),Jr.copy(t.parent.matrixWorld).invert(),t.position.copy(Xs.applyMatrix4(Jr));for(const n of RS){const i=this.bones[n];i&&(n!==I.hips&&n!==I.spine&&(Xs.setFromMatrixPosition(e[n].matrixWorld),Jr.copy(i.parent.matrixWorld).invert(),i.position.copy(Xs.applyMatrix4(Jr))),Ha.setFromRotationMatrix(Jr.extractRotation(e[n].matrixWorld)).multiply(this.offsets[n]),i.parent.getWorldQuaternion(Va),i.quaternion.copy(Va.invert().multiply(Ha)),i.updateMatrixWorld(!0))}}}const Qr=new R;function An(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Qr.copy(e),Qr[n]=0,Qr.normalize();const c=.5*o/(o+a),h=1-Qr.angleTo(s)/l;return Math.sign(Qr[t])===1?h*c:a/(o+a)+c+c*(1-h)}class Wh extends Dn{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new R,l=new R,c=new R(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new R,v=.5/i;for(let p=0,g=0;p<h.length;p+=3,g+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*r,h[p+1]=c.y*Math.sign(a.y)+l.y*r,h[p+2]=c.z*Math.sign(a.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/f)){case 0:m.set(1,0,0),d[g+0]=An(m,l,"z","y",r,n),d[g+1]=1-An(m,l,"y","z",r,t);break;case 1:m.set(-1,0,0),d[g+0]=1-An(m,l,"z","y",r,n),d[g+1]=1-An(m,l,"y","z",r,t);break;case 2:m.set(0,1,0),d[g+0]=1-An(m,l,"x","z",r,e),d[g+1]=An(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),d[g+0]=1-An(m,l,"x","z",r,e),d[g+1]=1-An(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),d[g+0]=1-An(m,l,"x","y",r,e),d[g+1]=1-An(m,l,"y","x",r,t);break;case 5:m.set(0,0,-1),d[g+0]=An(m,l,"x","y",r,e),d[g+1]=1-An(m,l,"y","x",r,t);break}}}const US=new R(.13,.136,.152),uo=new R(0,.114,0),Tf=-.38,eo=.58*Math.PI;function to(s,e,t=new R){t.set(Math.sin(s)*Math.sin(e),Math.cos(s),Math.sin(s)*Math.cos(e)),t.multiply(US);const n=Math.cos(Tf),i=Math.sin(Tf),r=t.y*n-t.z*i,o=t.y*i+t.z*n;return t.set(t.x,r,o).add(uo),t}function Ss(s){for(const t of Object.keys(s.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&s.deleteAttribute(t);s.attributes.normal||s.computeVertexNormals();const e=s.attributes.position.count;if(s.attributes.uv||s.setAttribute("uv",new Je(new Float32Array(e*2),2)),!s.index){const t=[];for(let n=0;n<e;n++)t.push(n);s.setIndex(t)}return s}function or(s){return Un(s.map(Ss))}function no(s,e,t=!1,n=6){const i=new vr(s,t,"centripetal");return new Lr(i,Math.max(8,s.length*3),e,n,t)}function OS(){const s=new zt(1,36,18,0,Math.PI*2,0,eo),e=s.attributes.position,t=new R;for(let p=0;p<e.count;p++){t.fromBufferAttribute(e,p);const g=Math.acos(qn.clamp(t.y,-1,1)),y=Math.atan2(t.x,t.z);to(g,y,t),e.setXYZ(p,t.x,t.y,t.z)}s.computeVertexNormals();const n=26,i=[],r=[],o=new R;for(let p=0;p<=n;p++){const g=-1.05+2.1*p/n;to(eo-.03,g,o);const y=new R(o.x-uo.x,0,o.z-uo.z).normalize(),x=.062*Math.pow(Math.cos(g/1.05*(Math.PI/2)),.6),_=o.clone().addScaledVector(y,x);if(_.y-=x*.28,i.push(o.x,o.y,o.z,_.x,_.y,_.z),p<n){const A=p*2;r.push(A,A+2,A+1,A+1,A+2,A+3)}}const a=new bt;a.setAttribute("position",new Je(i,3)),a.setIndex(r),a.computeVertexNormals();const l=or([s,a]),c=[];for(let p=0;p<40;p++)c.push(to(eo,p/40*Math.PI*2-Math.PI));const h=[];for(let p=0;p<=14;p++){const g=-1+2*p/14,y=to(eo-.03,g),x=new R(y.x-uo.x,0,y.z-uo.z).normalize(),_=.062*Math.pow(Math.cos(g/1.05*(Math.PI/2)),.6);h.push(y.clone().addScaledVector(x,_).add(new R(0,-_*.28,0)))}const u=or([no(c,.0055,!0,6),no(h,.0035,!1,5)]),d=[[.112,.176,.9],[.074,.18,.86],[.036,.175,.8],[-.006,.158,.74]],f=(p,g,y,x)=>{const _=[];for(let A=0;A<=10;A++){const b=y+(x-y)*A/10;_.push(new R(Math.sin(b)*g,p,Math.cos(b)*g-.012))}return _},m=[];for(const[p,g,y]of d)m.push(no(f(p,g,-y,y),.0042));for(const p of[0,.42,-.42,1,-1]){const g=d.map(([y,x,_])=>{const A=p*_;return new R(Math.sin(A)*x,y,Math.cos(A)*x-.012)});m.push(no(g,Math.abs(p)===1?.0048:.0038))}for(const p of[-1,1]){const g=.9*p,y=new R(Math.sin(g)*.176,.112,Math.cos(g)*.176-.012),x=to(eo-.08,(Math.PI/2-.55)*p);m.push(no([y,y.clone().lerp(x,.5),x],.0055));const _=new $t(.013,.013,.008,12);_.rotateZ(Math.PI/2),_.translate(x.x+p*.002,x.y,x.z),m.push(_)}const v=or(m);return{shell:l,trim:u,grille:v}}function em(s,e,t){const n=new $t(e*.94,e,t,18,1,!1);n.scale(.9,1,1.05),n.translate(0,-s+t*.42,0);const i=new ta(e*.97,.0065,6,22);return i.rotateX(Math.PI/2),i.scale(.9,1,1.05),i.translate(0,-s+t*.88,0),{cuff:n,band:i}}function FS(s){const e=[],t=new Wh(.078,.125,.128,3,.026);t.translate(0,-.05,.006),e.push(t);for(let a=0;a<4;a++){const l=new jt(.0168,.07,4,10);l.rotateX(-.08),l.translate(.003,-.146,-.047+a*.031),e.push(l)}const n=new jt(.019,.055,4,10);n.rotateX(.55),n.translate(.004,-.07,.076),e.push(n);const i=or(e),{cuff:r,band:o}=em(s,.05,.09);return{hand:i,cuff:Ss(r),band:Ss(o)}}function kS(s){const e=[],t=new Wh(.082,.13,.15,3,.03);t.translate(0,-.055,.008),e.push(t);const n=new Wh(.066,.11,.165,3,.03);n.translate(.006,-.165,-.004),e.push(n);const i=new jt(.024,.07,4,10);i.rotateX(.5),i.translate(.006,-.08,.092),e.push(i);const r=new zt(.05,12,8);r.scale(.4,1.1,.75),r.translate(.012,-.135,.07),e.push(r);const o=or(e),{cuff:a,band:l}=em(s,.056,.1);return{hand:o,cuff:Ss(a),band:Ss(l)}}const Ef=-.08,BS=.24,Af=-.07,Ic=.02;function Dc(s){const e=.043+.016*Math.exp(-(((s-.68)/.26)**2)),t=s<.5?1-(1-2*s)**8:1-(2*s-1)**3.2;return e*Math.sqrt(Math.max(0,t))}function Nc(s){const e=(n,i,r)=>{const o=qn.clamp((r-n)/(i-n),0,1);return o*o*(3-2*o)};let t=.104-.05*e(.36,.8,s)-.022*e(.8,1,s);return s>.9&&(t*=Math.sqrt(Math.max(0,1-((s-.9)/.1)**2))*.6+.4),s<.08&&(t*=.9+.1*(s/.08)),t}function zS(){const s=m=>Ef+(BS-Ef)*m,e=Af+Ic-.002,t=28,n=16,i=[],r=[];for(let m=0;m<=t;m++){const v=m/t,p=Math.max(.0015,Dc(v)*.97),g=Nc(v),y=s(v);for(let x=0;x<=n;x++){const _=x/n*Math.PI,A=Math.sin(_),b=-Math.sign(Math.cos(_))*Math.pow(Math.abs(Math.cos(_)),.75)*p,w=e+Math.pow(A,.6)*g;i.push(b,w,y)}}const o=n+1;for(let m=0;m<t;m++)for(let v=0;v<n;v++){const p=m*o+v,g=(m+1)*o+v;r.push(p,g,p+1,g,g+1,p+1)}const a=new bt;a.setAttribute("position",new Je(i,3)),a.setIndex(r),a.computeVertexNormals();const l=new Bp,c=30;for(let m=0;m<=c;m++){const v=m/c,p=Dc(v)*1.05+.002;m===0?l.moveTo(p,s(v)):l.lineTo(p,s(v))}for(let m=c;m>=0;m--){const v=m/c;l.lineTo(-(Dc(v)*1.05+.002),s(v))}const h=new bu(l,{depth:Ic-.006,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:4});h.rotateX(Math.PI/2),h.translate(0,Af+Ic-.003,0),h.computeVertexNormals();const u=[];for(const m of[.44,.51,.58,.65]){const v=Nc(m),p=new jt(.0028,.03,2,6);p.rotateZ(Math.PI/2),p.translate(0,e+v+.0012,s(m)),u.push(p)}const d=new Dn(.022,.03,.006);d.translate(0,e+Nc(0)-.012,s(0)-.001),u.push(d);const f=or(u);return{upper:Ss(a),sole:Ss(h),laces:f}}const ft={thigh:.42,shin:.41,upperArm:.29,forearm:.25,hipX:.092,hipY:-.05,shoulderX:.175,shoulderY:.235,ankleY:.08};function Rf(s){return s*s*(3-2*s)}function io(s,e,t,n,i=.35,r=12,o=9){const a=[];for(let l=0;l<=3;l++){const c=l/3*(Math.PI/2);a.push(new le(Math.max(1e-4,e*Math.sin(c)),e*.75*Math.cos(c)))}for(let l=1;l<o;l++){const c=l/o,h=c<i?e+(t-e)*Rf(c/i):t+(n-t)*Rf((c-i)/(1-i));a.push(new le(h,-s*c))}for(let l=0;l<=3;l++){const c=Math.PI/2+l/3*(Math.PI/2);a.push(new le(Math.max(1e-4,n*Math.sin(c)),-s+n*.75*Math.cos(c)))}return a.reverse(),new ea(a,r)}function Uc(s,e=16){return new ea(s.map(([t,n])=>new le(Math.max(1e-4,t),n)),e)}function Oc(s,e,t,n,i){const r=[];for(let o=0;o<=8;o++){const a=t+(n-t)*o/8;r.push(new R(Math.sin(a)*s,e,Math.cos(a)*s))}return new Lr(new vr(r),12,i,4,!1)}function Fc(s,e,t,n,i){const r=[new R(Math.sin(e)*s,t,Math.cos(e)*s),new R(Math.sin(e)*(s+.004),(t+n)/2,Math.cos(e)*(s+.004)),new R(Math.sin(e)*s,n,Math.cos(e)*s)];return new Lr(new vr(r),4,i,4,!1)}const Cf={};function HS(s){const e=s==="high",t=e?14:8,n=e?9:5,i=Uc([[0,-.135],[.085,-.125],[.13,-.085],[.148,-.02],[.145,.05],[.132,.1],[0,.11]],t+2);i.scale(1.1,1,.78);const r=Uc([[0,-.02],[.133,-.01],[.136,.08],[.146,.17],[.152,.24],[0,.25]],t+2);r.scale(1.08,1,.74);const o=Uc([[0,-.05],[.15,-.04],[.163,.06],[.172,.16],[.168,.22],[.14,.27],[.085,.3],[0,.31]],t+2);o.scale(1.13,1,.72);const a=new ta(.056,.013,6,t+2);a.rotateX(Math.PI/2),a.scale(1.05,1,.92);const l=new $t(.046,.054,.12,t,1,!0);l.translate(0,.04,0);const c=new zt(.1,e?24:12,e?18:9);c.scale(.9,1.1,1),c.translate(0,.09,0);const h=new zt(.02,8,6);h.scale(.8,1.35,1),h.translate(0,.075,.094);const u=new zt(.024,8,6);u.scale(.45,1.15,.8);const d=new zt(.106,e?20:10,e?12:7,0,Math.PI*2,0,Math.PI*.5);d.rotateX(-.5),d.scale(.95,1.12,1.05),d.translate(0,.093,-.01);const f=new zt(.06,t,Math.max(6,t-4));f.scale(1,1,.9),f.translate(0,-.015,0);const m=io(ft.upperArm,.05,.048,.037,.3,t,n),v=io(.15,.062,.058,.054,.5,t,3),p=io(ft.forearm,.038,.041,.027,.3,t,n),g=new zt(.03,10,8);g.scale(1.15,1.9,.72),g.translate(0,-.055,.005);const y=new jt(.011,.035,2,6);y.rotateZ(.5),y.translate(.022,-.04,.018);const x=new jt(.011,.035,2,6);x.rotateZ(-.5),x.translate(-.022,-.04,.018);const _=[],A=new $t(.044,.04,.07,12);A.translate(0,-.005,0),_.push(A);const b=new jt(.036,.05,4,10);b.scale(.85,1,1.25),b.translate(0,-.075,0),_.push(b);for(let Ae=0;Ae<4;Ae++){const $e=new jt(.0125,.06,3,8);$e.rotateX(-.25),$e.translate(0,-.15,-.036+Ae*.024),_.push($e)}const w=new jt(.013,.045,3,8);w.rotateX(.6),w.translate(.012,-.095,.05),_.push(w);const C=Un(_),S=[],M=new $t(.05,.046,.07,12);S.push(M);const D=new jt(.05,.08,4,12);D.scale(.7,1,1.45),D.translate(0,-.11,0),S.push(D);for(let Ae=0;Ae<4;Ae++){const $e=new jt(.016,.05,3,8);$e.translate(0,-.18,-.048+Ae*.032),S.push($e)}const O=new zt(.045,10,8);O.scale(.45,1,.9),O.translate(0,-.08,.07),S.push(O);const U=new jt(.02,.05,3,8);U.rotateX(.7),U.translate(0,-.08,.09),S.push(U);const k=Un(S),$=io(ft.thigh,.088,.078,.056,.3,t,n),V=io(ft.shin,.056,.058,.04,.28,t,n),J=new jt(.043,.15,4,t);J.rotateX(Math.PI/2),J.scale(1.05,.72,1),J.translate(0,-.04,.045);const W=new jt(.083,.4,4,t+2);W.scale(1.08,1,.82),W.translate(0,-.2,.03);const oe=new zt(.088,t,8);oe.scale(1.08,.78,.88),oe.translate(0,.03,.035);const Q=new zt(.121,e?22:12,e?12:7,0,Math.PI*2,0,Math.PI*.56);Q.rotateX(-.22),Q.scale(.95,1.04,1.06),Q.translate(0,.098,-.012);const se=new $t(.135,.135,.008,18,1,!1,-.95,1.9);se.scale(.92,1,1.12),se.rotateX(.2),se.translate(0,.138,.012);const be=.122,He=Un([Oc(be,.098,-.95,.95,.0042),Oc(be+.004,.06,-.85,.85,.0042),Oc(be-.002,.022,-.7,.7,.0042),Fc(be,0,.018,.1,.0038),Fc(be,.45,.02,.1,.0038),Fc(be,-.45,.02,.1,.0038)]);He.translate(0,0,.004);const K=new zt(.108,e?18:10,8,0,Math.PI*2,0,Math.PI*.5);K.scale(.95,.8,1.04),K.translate(0,.128,-.006);const Z=new $t(.12,.12,.006,16,1,!1,-.85,1.7);Z.scale(.85,1,1.25),Z.rotateX(-.08),Z.translate(0,.136,.02);const xe=new Dn(.108,.56,.036,1,4,1);xe.translate(0,-.25-.28,0);const he=new $t(.03,.022,.5,8,1,!1,Math.PI/2,Math.PI);he.scale(1.4,1,.9),he.translate(0,-.25-.3,-.016);const Oe=Un([xe,he]),ke=new $t(.017,.016,.31,10);return ke.translate(0,-.09,0),{pelvis:i,abdomen:r,chest:o,collar:a,neck:l,skull:c,nose:h,ear:u,hair:d,deltoid:f,upperArm:m,sleeve:v,forearm:p,hand:g,thumb:y,thumbR:x,batGlove:C,keeperGlove:k,thigh:$,shin:V,shoe:J,pad:W,kneeRoll:oe,helmetShell:Q,helmetPeak:se,grille:He,capCrown:K,capBrim:Z,batBlade:Oe,batHandle:ke}}function VS(s){let e=Cf[s];return e||(e=HS(s),Cf[s]=e),e}const To=["#f7dcc6","#f3d0b4","#eec6a6","#e9bc99","#e3b28d"],Pf=["#1b1512","#2b1d14","#4a3020","#0f0d0c","#6b4a2b"];function qs(s,e){const t=new Ie(s);return t.multiplyScalar(e),`#${t.getHexString()}`}function GS(s,e,t){const r=document.createElement("canvas");r.width=256,r.height=128;const o=r.getContext("2d");o.fillStyle=s,o.fillRect(0,0,256,128);const a=256*.25,l=o.createRadialGradient(a,66,6,a,66,60);l.addColorStop(0,qs(s,1.06)),l.addColorStop(.6,s),l.addColorStop(1,qs(s,.86)),o.fillStyle=l,o.fillRect(0,0,256,128),o.fillStyle="rgba(0,0,0,0.08)",o.fillRect(a+64,0,128,128),o.fillStyle="rgba(200, 80, 70, 0.09)",o.beginPath(),o.ellipse(a-17,76,8,6,0,0,Math.PI*2),o.ellipse(a+17,76,8,6,0,0,Math.PI*2),o.fill(),o.fillStyle=qs(s,.82),o.beginPath(),o.ellipse(a-11,61,8,4.6,0,0,Math.PI*2),o.ellipse(a+11,61,8,4.6,0,0,Math.PI*2),o.fill();for(const h of[a-11,a+11])o.fillStyle="#f4f1ea",o.beginPath(),o.ellipse(h,62,5.2,2.7,0,0,Math.PI*2),o.fill(),o.fillStyle="#3b2a1e",o.beginPath(),o.arc(h,62,2.3,0,Math.PI*2),o.fill(),o.fillStyle="#0b0908",o.beginPath(),o.arc(h,62,1.1,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(30,20,15,0.8)",o.lineWidth=1.2,o.beginPath(),o.ellipse(h,62,5.4,2.9,0,Math.PI*1.05,Math.PI*1.95),o.stroke();o.strokeStyle=e,o.lineCap="round",o.lineWidth=2.4,o.beginPath(),o.moveTo(a-17,55.5),o.quadraticCurveTo(a-11,52.5,a-5,54.5),o.moveTo(a+5,54.5),o.quadraticCurveTo(a+11,52.5,a+17,55.5),o.stroke(),o.strokeStyle=qs(s,.78),o.lineWidth=1.4,o.beginPath(),o.moveTo(a-2,64),o.quadraticCurveTo(a-4,72,a-3,75),o.stroke(),o.fillStyle=qs(s,.7),o.beginPath(),o.ellipse(a-3,76,1.6,1,0,0,Math.PI*2),o.ellipse(a+3,76,1.6,1,0,0,Math.PI*2),o.fill(),o.fillStyle=qs(s,.68),o.beginPath(),o.ellipse(a,84,6.5,1.6,0,0,Math.PI*2),o.fill(),o.fillStyle="rgba(150, 70, 60, 0.55)",o.beginPath(),o.ellipse(a,85.5,5,1.6,0,0,Math.PI),o.fill(),o.fillStyle="rgba(0,0,0,0.07)",o.beginPath(),o.ellipse(a,98,20,8,0,0,Math.PI*2),o.fill(),t&&(o.fillStyle=e,o.globalAlpha=.72,o.beginPath(),o.moveTo(a-22,74),o.quadraticCurveTo(a-20,102,a,104),o.quadraticCurveTo(a+20,102,a+22,74),o.quadraticCurveTo(a+12,90,a,90),o.quadraticCurveTo(a-12,90,a-22,74),o.fill(),o.fillRect(a-7,79,14,2.4),o.globalAlpha=1),o.fillStyle=e,o.fillRect(0,0,256,30),o.fillRect(0,0,Math.max(0,a-44),84),o.fillRect(a+44,0,256-a-44,84),o.beginPath(),o.moveTo(a-34,30),o.quadraticCurveTo(a,40,a+34,30),o.fill(),o.fillRect(a-40,28,6,30),o.fillRect(a+34,28,6,30);const c=new Pr(r);return c.colorSpace=Pt,c.anisotropy=2,c}function tm(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d");e.fillStyle="#f7f7f2",e.fillRect(0,0,128,128);for(let n=0;n<16;n++){const i=n*8,r=e.createLinearGradient(i,0,i+8,0);r.addColorStop(0,"rgba(0,0,0,0.12)"),r.addColorStop(.5,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(0,0,0,0.12)"),e.fillStyle=r,e.fillRect(i,0,8,128)}e.fillStyle="rgba(40,40,40,0.25)",e.fillRect(0,34,128,5),e.fillRect(0,84,128,5);const t=new Pr(s);return t.colorSpace=Pt,t}class WS{constructor(){L(this,"faces",[]);L(this,"skins",[]);L(this,"hairs",[]);L(this,"shoeWhite",new at({color:15856108,roughness:.6}));L(this,"shoeDark",new at({color:2369324,roughness:.6}));L(this,"pad");L(this,"gloveBat",new at({color:15987694,roughness:.75}));L(this,"gloveKeeper",new at({color:15328470,roughness:.8}));L(this,"grille",new at({color:10134445,roughness:.35,metalness:.8}));L(this,"batWood",new at({color:15125656,roughness:.55}));L(this,"batGrip",new at({color:1844272,roughness:.9}));L(this,"eyes",new at({color:2365972,roughness:.4}));L(this,"sole",new at({color:13225169,roughness:.8}));L(this,"hidden",new Ct({visible:!1}));L(this,"mouth",new at({color:4857370,roughness:.8}));for(let e=0;e<To.length;e++){const t=To[e],n=Pf[e%Pf.length];this.faces.push(new at({map:GS(t,n,e%2===1),roughness:.62})),this.skins.push(new at({color:t,roughness:.62})),this.hairs.push(new at({color:n,roughness:.85}))}this.pad=new at({map:tm(),roughness:.7})}}let kc=null;function Bc(s,e,t,n){return kc||(kc=tm()),{shirt:new at({color:s,roughness:.82}),trousers:new at({color:e,roughness:.85}),trim:new at({color:t,roughness:.7}),helmet:new at({color:n,roughness:.42,metalness:.08,side:gn}),pad:new at({map:kc,color:16777215,roughness:.7}),glove:new at({color:15987694,roughness:.75})}}const Lf={y:.03,z:.109},nm=new zt(.022,10,6);nm.scale(1.2,1,.35);const zc=new R,Hc=new R,If=new R,Xn=new R,Hi=new R,Ga=new R,so=new R,fl=new R,Gi=new R,$n=new R,pl=new Ge,ps=new Zt,Zs=new Zt,$s=new R,as=new R,ls=new Zt,XS=new R(0,1,0);let Vc=null;function qS(){return Vc||(Vc={helmet:OS(),batGlove:FS(ft.forearm),keepGlove:kS(ft.forearm),shoe:zS()}),Vc}const Gc={headScale:1.16,headLift:-.005,headFwd:.026};class fo{constructor(e,t,n={}){L(this,"root",new an);L(this,"joints",[]);L(this,"bat",null);L(this,"batMode");L(this,"mirrored",!1);L(this,"headLock","level");L(this,"scratch",new Float32Array(si));L(this,"lib");L(this,"body");L(this,"bodyMaterials");L(this,"skinSlots",[]);L(this,"faceSlots",[]);L(this,"hairSlots",[]);L(this,"rigidMeshes",[]);L(this,"parts",[]);L(this,"hasLegIK",!1);L(this,"model",null);L(this,"modelMaterials",null);L(this,"mouth",null);L(this,"opacity",1);L(this,"shadowsOn",!0);L(this,"handIsSkin",!0);L(this,"fadeClones",new Map);this.lib=e;const i=n.detail??"high",r=VS(i),o=n.shadows??!0;this.shadowsOn=o;const a=n.skinIndex??1,l=e.skins[a],c=e.faces[a],h=e.hairs[a];this.batMode=n.bat??null;for(let A=0;A<Ms;A++)this.joints.push(new _u);const u=this.joints,d=this.root,f=!!n.model,m=(A,b,w,C,S=!1)=>{const M=new xt;return u[A].add(M),(!f||S)&&this.parts.push({proxy:M,joint:A,geo:b,mat:w,kind:C,gear:S}),M},v=(A,b=!1)=>(f&&(A.scale.setScalar(Gc.headScale*(b?1.08:1)),A.position.set(0,Gc.headLift+(b?-.012:0),Gc.headFwd+(b?-.012:0))),A);u[I.hips].position.set(0,.96,0),u[I.hips].add(u[I.spine]),u[I.spine].position.set(0,.08,0),u[I.spine].add(u[I.chest]),u[I.chest].position.set(0,.2,0),u[I.chest].add(u[I.neck]),u[I.neck].position.set(0,.275,.005),u[I.neck].add(u[I.head]),u[I.head].position.set(0,.085,.01),u[I.chest].add(u[I.shoulderL]),u[I.shoulderL].position.set(ft.shoulderX,ft.shoulderY,-.012),u[I.shoulderL].add(u[I.elbowL]),u[I.elbowL].position.set(0,-ft.upperArm,0),u[I.elbowL].add(u[I.wristL]),u[I.wristL].position.set(0,-ft.forearm,0),u[I.chest].add(u[I.shoulderR]),u[I.shoulderR].position.set(-ft.shoulderX,ft.shoulderY,-.012),u[I.shoulderR].add(u[I.elbowR]),u[I.elbowR].position.set(0,-ft.upperArm,0),u[I.elbowR].add(u[I.wristR]),u[I.wristR].position.set(0,-ft.forearm,0),u[I.hips].add(u[I.hipL]),u[I.hipL].position.set(ft.hipX,ft.hipY,0),u[I.hipL].add(u[I.kneeL]),u[I.kneeL].position.set(0,-ft.thigh,0),u[I.kneeL].add(u[I.ankleL]),u[I.ankleL].position.set(0,-ft.shin,0),u[I.hips].add(u[I.hipR]),u[I.hipR].position.set(-ft.hipX,ft.hipY,0),u[I.hipR].add(u[I.kneeR]),u[I.kneeR].position.set(0,-ft.thigh,0),u[I.kneeR].add(u[I.ankleR]),u[I.ankleR].position.set(0,-ft.shin,0),m(I.hips,r.pelvis,t.trousers),m(I.spine,r.abdomen,t.shirt),m(I.chest,r.chest,t.shirt),m(I.chest,r.collar,t.trim).position.set(0,.285,.004),m(I.neck,r.neck,l,"skin"),m(I.head,r.skull,c,"face"),m(I.head,r.nose,l,"skin"),m(I.head,r.ear,l,"skin").position.set(.089,.085,-.004),m(I.head,r.ear,l,"skin").position.set(-.089,.085,-.004);const p=f?qS():null;n.helmet&&p?(m(I.head,p.helmet.shell,t.helmet,void 0,!0),m(I.head,p.helmet.trim,e.batGrip,void 0,!0),m(I.head,p.helmet.grille,e.grille,void 0,!0)):n.helmet?(v(m(I.head,r.helmetShell,t.helmet,void 0,!0)),v(m(I.head,r.helmetPeak,t.helmet,void 0,!0)),v(m(I.head,r.grille,e.grille,void 0,!0))):n.cap?(v(m(I.head,r.capCrown,t.helmet,void 0,!0),!0),v(m(I.head,r.capBrim,t.helmet,void 0,!0),!0)):m(I.head,r.hair,h,"hair");for(const A of["L","R"]){const b=A==="L";m(b?I.shoulderL:I.shoulderR,r.deltoid,t.shirt),m(b?I.shoulderL:I.shoulderR,r.upperArm,l,"skin"),m(b?I.shoulderL:I.shoulderR,r.sleeve,t.shirt),m(b?I.elbowL:I.elbowR,r.forearm,l,"skin");const w=b?I.wristL:I.wristR,C=b?I.elbowL:I.elbowR;if(p&&n.gloves){const S=n.gloves==="batting"?p.batGlove:p.keepGlove;m(w,S.hand,t.glove,void 0,!0),m(C,S.cuff,t.glove,void 0,!0),m(C,S.band,t.trim,void 0,!0)}else n.gloves==="batting"?m(w,r.batGlove,t.glove,void 0,!0).scale.setScalar(f?1.12:1):n.gloves==="keeping"?m(w,r.keeperGlove,t.glove,void 0,!0).scale.setScalar(f?1.08:1):(m(w,r.hand,l,"skin"),m(w,b?r.thumb:r.thumbR,l,"skin"));if(m(b?I.hipL:I.hipR,r.thigh,t.trousers),m(b?I.kneeL:I.kneeR,r.shin,t.trousers),n.pads&&(m(b?I.kneeL:I.kneeR,r.pad,t.pad,void 0,!0).scale.set(f?1.12:1,1,f?1.12:1),m(b?I.kneeL:I.kneeR,r.kneeRoll,t.pad,void 0,!0).scale.setScalar(f?1.1:1)),p){const S=b?I.ankleL:I.ankleR;m(S,p.shoe.upper,n.darkShoes?e.shoeDark:e.shoeWhite,void 0,!0),m(S,p.shoe.sole,e.sole,void 0,!0),m(S,p.shoe.laces,e.sole,void 0,!0)}else m(b?I.ankleL:I.ankleR,r.shoe,n.darkShoes?e.shoeDark:e.shoeWhite,void 0,!0)}d.updateMatrixWorld(!0),u[I.hips].updateMatrixWorld(!0);const g=new Map;for(const A of this.parts){const b=A.geo.clone();b.applyMatrix4(A.proxy.matrixWorld);const w=b.attributes.position.count,C=new Uint16Array(w*4),S=new Float32Array(w*4);for(let D=0;D<w;D++)C[D*4]=A.joint,S[D*4]=1;b.setAttribute("skinIndex",new al(C,4)),b.setAttribute("skinWeight",new Je(S,4));let M=g.get(A.mat);M||(M={geos:[],kind:A.kind},g.set(A.mat,M)),M.geos.push(b)}const y=[];this.bodyMaterials=[];for(const[A,b]of g){const w=Un(b.geos,!1);b.geos.forEach(S=>S.dispose());const C=y.length;y.push(w),this.bodyMaterials.push(A),b.kind==="skin"&&this.skinSlots.push(C),b.kind==="face"&&this.faceSlots.push(C),b.kind==="hair"&&this.hairSlots.push(C)}if(y.length===0){const A=new bt;A.setAttribute("position",new Je([0,0,0,0,0,0,0,0,0],3)),A.setAttribute("normal",new Je([0,1,0,0,1,0,0,1,0],3)),A.setAttribute("skinIndex",new al([0,0,0,0,0,0,0,0,0,0,0,0],4)),A.setAttribute("skinWeight",new Je([1,0,0,0,1,0,0,0,1,0,0,0],4)),A.addGroup(0,3,0),y.push(A),this.bodyMaterials.push(t.shirt)}const x=Un(y,!0);y.forEach(A=>A.dispose());const _=new Pp(x,this.bodyMaterials);if(_.castShadow=o,_.frustumCulled=!1,_.add(u[I.hips]),d.add(_),d.updateMatrixWorld(!0),_.bind(new Cl(u)),this.body=_,n.model){const A=n.gloves?e.hidden:l,b=[l,e.eyes,n.helmet||n.cap?e.hidden:h,t.shirt,t.trousers,e.hidden,e.hidden,A];this.handIsSkin=!n.gloves,this.modelMaterials=b;const w=new NS(n.model,u,d,b);w.mesh.castShadow=o,this.model=w;const C=new ze(nm,e.mouth);C.position.set(0,Lf.y,Lf.z),C.scale.set(1,.25,1),u[I.head].add(C),this.mouth=C}if(n.bat){const A=new an;for(const[b,w]of[[r.batBlade,e.batWood],[r.batHandle,e.batGrip]]){const C=new ze(b,w);C.castShadow=o,A.add(C),this.rigidMeshes.push(C)}n.bat==="grip"?d.add(A):(u[I.wristR].add(A),A.position.set(0,-.06,.01),A.rotation.set(.15,0,0)),this.bat=A}}setSkin(e){const t=(e%To.length+To.length)%To.length;for(const n of this.skinSlots)this.bodyMaterials[n]=this.lib.skins[t];for(const n of this.faceSlots)this.bodyMaterials[n]=this.lib.faces[t];for(const n of this.hairSlots)this.bodyMaterials[n]=this.lib.hairs[t];this.modelMaterials&&(this.modelMaterials[0]=this.lib.skins[t],this.modelMaterials[2]!==this.lib.hidden&&(this.modelMaterials[2]=this.lib.hairs[t]),this.handIsSkin&&(this.modelMaterials[7]=this.lib.skins[t])),this.opacity<1&&this.setOpacity(this.opacity,!0)}setShadows(e){this.shadowsOn=e,this.body.castShadow=e,this.model&&(this.model.mesh.castShadow=e);for(const t of this.rigidMeshes)t.castShadow=e}setMouth(e){this.mouth&&this.mouth.scale.set(1+e*.15,.25+e*1.1,1)}setOpacity(e,t=!1){const n=Math.max(0,Math.min(1,e));if(!t&&Math.abs(n-this.opacity)<.005)return;this.opacity=n;const i=[this.body,...this.rigidMeshes];this.model&&i.push(this.model.mesh),this.mouth&&i.push(this.mouth);const r=(o,a)=>o===this.body?this.bodyMaterials[a]:this.model&&o===this.model.mesh?this.modelMaterials[a]:o.userData.opaque[a];for(const o of i){o.userData.opaque||(o.userData.opaque=[].concat(o.material));const a=Array.isArray(o.material)?o.material.length:1,l=[];for(let c=0;c<a;c++){const h=r(o,c);if(n>=.999){l.push(h);continue}let u=this.fadeClones.get(h);u||(u=h.clone(),u.transparent=!0,this.fadeClones.set(h,u));const d=h,f=u;d.color&&f.color&&f.color.copy(d.color),f.map=d.map??null,u.opacity=n,l.push(u)}o===this.body?o.material=n>=.999?this.bodyMaterials:l:this.model&&o===this.model.mesh?o.material=n>=.999?this.modelMaterials:l:o.material=Array.isArray(o.material)?l:l[0],o.castShadow=n>.6&&this.shadowsOn&&o!==this.mouth}}applyPose(e){const t=this.mirrored?qp(e,this.scratch):e,n=this.joints;for(let l=0;l<Ms;l++){const c=l*3;n[l].rotation.set(t[c],t[c+1],t[c+2])}const i=this.headLock,r=this.mirrored?-1:1;n[I.neck].rotation.y=i==="level"?0:i[0]*r,n[I.neck].rotation.z=i==="level"?0:i[1]*r,n[I.head].rotation.y=i==="level"?0:i[2]*r,n[I.head].rotation.z=i==="level"?0:i[3]*r,n[I.hips].position.set(t[te.hipsPos],t[te.hipsPos+1],t[te.hipsPos+2]);const o=t[te.legIK]>.5,a=t[te.armIK]>.5&&this.batMode==="grip"&&this.bat;if(this.hasLegIK=o,this.batMode==="grip"&&this.bat){const l=this.bat;l.position.set(t[te.batGrip],t[te.batGrip+1],t[te.batGrip+2]),Gi.set(-t[te.batTip],-t[te.batTip+1],-t[te.batTip+2]).normalize(),$n.set(t[te.batFace],t[te.batFace+1],t[te.batFace+2]),$n.addScaledVector(Gi,-$n.dot(Gi)),$n.lengthSq()<1e-6&&$n.set(0,0,1),$n.normalize(),fl.crossVectors(Gi,$n),pl.makeBasis(fl,Gi,$n),l.quaternion.setFromRotationMatrix(pl)}this.root.updateMatrixWorld(!0),o&&(this.solveLeg(!0,t),this.solveLeg(!1,t)),a&&this.solveArmsOnBat(t),(o||a)&&(this.root.updateMatrixWorld(!0),o&&(this.orientFoot(!0,t[te.footL+3]),this.orientFoot(!1,t[te.footR+3])),a&&(this.orientHandToBat(I.wristL,I.elbowL),this.orientHandToBat(I.wristR,I.elbowR)),this.root.updateMatrixWorld(!0)),this.model&&this.model.retarget(this.joints)}solveLeg(e,t){const n=e?te.footL:te.footR,i=this.joints[e?I.hipL:I.hipR],r=this.joints[e?I.kneeL:I.kneeR];$s.set(t[n],t[n+1]+ft.ankleY,t[n+2]).applyMatrix4(this.root.matrixWorld);const o=t[n+3],a=e?.25:-.25;as.set(Math.sin(o)+a,.1,Math.cos(o)),ls.setFromRotationMatrix(this.root.matrixWorld),as.applyQuaternion(ls),Wc(i,r,ft.thigh,ft.shin,$s,as,-1)}solveArmsOnBat(e){const t=this.bat;zc.set(0,0,0).applyMatrix4(t.matrixWorld),Hc.set(0,-1,0).transformDirection(t.matrixWorld);const n=!this.mirrored,i=n?I.shoulderL:I.shoulderR,r=n?I.elbowL:I.elbowR,o=n?I.shoulderR:I.shoulderL,a=n?I.elbowR:I.elbowL;ls.setFromRotationMatrix(this.root.matrixWorld),$s.copy(zc).addScaledVector(Hc,-.03);const l=n?te.poleL:te.poleR;as.set(e[l],e[l+1],e[l+2]).applyQuaternion(ls),Wc(this.joints[i],this.joints[r],ft.upperArm,ft.forearm,$s,as,1),$s.copy(zc).addScaledVector(Hc,.085);const c=n?te.poleR:te.poleL;as.set(e[c],e[c+1],e[c+2]).applyQuaternion(ls),Wc(this.joints[o],this.joints[a],ft.upperArm,ft.forearm,$s,as,1)}orientFoot(e,t){const n=this.joints[e?I.kneeL:I.kneeR],i=this.joints[e?I.ankleL:I.ankleR];ps.setFromRotationMatrix(this.root.matrixWorld),ls.setFromAxisAngle(XS,t),ps.multiply(ls),Zs.setFromRotationMatrix(n.matrixWorld).invert(),i.quaternion.copy(Zs.multiply(ps))}orientHandToBat(e,t){const n=this.bat;ps.setFromRotationMatrix(n.matrixWorld),Zs.setFromRotationMatrix(this.joints[t].matrixWorld).invert(),this.joints[e].quaternion.copy(Zs.multiply(ps))}jointWorld(e,t,n,i,r){return r.set(t,n,i).applyMatrix4(this.joints[e].matrixWorld)}bowlingWrist(){return this.mirrored?I.wristL:I.wristR}frontKnee(){return this.mirrored?I.kneeR:I.kneeL}frontAnkle(){return this.mirrored?I.ankleR:I.ankleL}get usesLegIK(){return this.hasLegIK}}function Wc(s,e,t,n,i,r,o){const a=s.parent;If.copy(s.position).applyMatrix4(a.matrixWorld),Xn.subVectors(i,If);let l=Xn.length();l<1e-5?Xn.set(0,-1,0):Xn.multiplyScalar(1/l),l=Math.min(Math.max(l,.03),(t+n)*.9995);const c=Math.min(1,Math.max(-1,(t*t+l*l-n*n)/(2*t*l))),h=Math.acos(c),u=Math.min(1,Math.max(-1,(t*t+n*n-l*l)/(2*t*n))),d=Math.PI-Math.acos(u);Hi.copy(r).addScaledVector(Xn,-r.dot(Xn)),Hi.lengthSq()<1e-8&&(Hi.set(0,0,1).addScaledVector(Xn,-Xn.z),Hi.lengthSq()<1e-8&&Hi.set(1,0,0)),Hi.normalize(),Ga.copy(Xn).multiplyScalar(Math.cos(h)).addScaledVector(Hi,Math.sin(h)),so.copy(Xn).addScaledVector(Ga,-Xn.dot(Ga)),so.lengthSq()<1e-8&&so.copy(Hi).negate(),so.normalize(),Gi.copy(Ga).negate(),$n.copy(so).multiplyScalar(o),fl.crossVectors(Gi,$n),pl.makeBasis(fl,Gi,$n),ps.setFromRotationMatrix(pl),Zs.setFromRotationMatrix(a.matrixWorld).invert(),s.quaternion.copy(Zs.multiply(ps)),e.rotation.set(-o*d,0,0),s.updateMatrixWorld(!0)}function cs(s,e,t,n){const i=new fo(s,e,{...n,detail:"low",shadows:!1});i.applyPose(t),i.root.updateMatrixWorld(!0);const r=new Map;for(const c of i.parts){const h=c.geo.clone();h.applyMatrix4(c.proxy.matrixWorld);let u=r.get(c.mat);u||(u=[],r.set(c.mat,u)),u.push(h)}if(i.model){const c=i.model.mesh;c.updateMatrixWorld(!0);const h=c.geometry,u=new R,d=c.material;for(const f of h.groups){const m=new Float32Array(f.count*3);for(let x=0;x<f.count;x++)c.getVertexPosition(f.start+x,u),u.applyMatrix4(c.matrixWorld),m[x*3]=u.x,m[x*3+1]=u.y,m[x*3+2]=u.z;const v=new bt;v.setAttribute("position",new Ft(m,3)),Qp(v),v.setAttribute("uv",new Ft(new Float32Array(f.count*2),2));const p=[];for(let x=0;x<f.count;x++)p.push(x);v.setIndex(p);const g=d[f.materialIndex??0];if(g===s.hidden)continue;let y=r.get(g);y||(y=[],r.set(g,y)),y.push(v)}}const o=[],a=[];for(const[c,h]of r){const u=Un(h,!1);h.forEach(d=>d.dispose()),u&&(o.push(u),a.push(c))}const l=Un(o,!0);return o.forEach(c=>c.dispose()),i.body.geometry.dispose(),i.body.skeleton.dispose(),{geometry:l,materials:a}}const $S=new R(0,1,0);function KS(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}class YS{constructor(e){L(this,"scene");L(this,"lib",new WS);L(this,"batKit");L(this,"fieldKit");L(this,"umpireKit");L(this,"bowler");L(this,"batsman");L(this,"nonStriker");L(this,"keeper");L(this,"fielders",[]);L(this,"figures",{});L(this,"squareLegUmpire",null);L(this,"params",null);L(this,"action",pf);L(this,"shotClip",df("forward_defence"));L(this,"runupStart",-2.6);L(this,"runDistance",9);L(this,"veer",1);L(this,"bowlerDy",0);L(this,"strideOffset",new R);L(this,"batEdgeShift",0);L(this,"impactTime",.5);L(this,"keeperStandsUp",!1);L(this,"nsStartZ",0);L(this,"appealTr",1/0);L(this,"appealIntensity",.5);L(this,"bowlerSide",-1);L(this,"pA",new Float32Array(si));L(this,"pB",new Float32Array(si));L(this,"pC",new Float32Array(si));L(this,"tmp",new R);L(this,"tmp2",new R);L(this,"tmp3",new R);L(this,"model",null);L(this,"shadowsOn",!0);L(this,"lastReset",null);L(this,"keeperVisible",!0);L(this,"everyoneHidden",!1);this.scene=e,this.batKit=Bc(16052970,15855590,1981023,1781586),this.fieldKit=Bc(16052970,15855590,8003371,8003371),this.umpireKit=Bc(13227750,2303791,2303791,15722968),[this.bowler,this.batsman,this.nonStriker,this.keeper]=this.createRigs(null),this.bakeFigures(),this.buildFielders(),this.poseIdle(),IS().then(t=>{t&&this.useModel(t)})}createRigs(e){const t=new fo(this.lib,this.fieldKit,{skinIndex:2,model:e}),n=new fo(this.lib,this.batKit,{helmet:!0,pads:!0,gloves:"batting",bat:"grip",skinIndex:1,model:e}),i=new fo(this.lib,this.batKit,{helmet:!0,pads:!0,gloves:"batting",bat:"handR",skinIndex:3,model:e}),r=new fo(this.lib,this.fieldKit,{pads:!0,gloves:"keeping",cap:!0,skinIndex:0,model:e});n.headLock=[pn[I.neck*3+1],pn[I.neck*3+2],pn[I.head*3+1],pn[I.head*3+2]];for(const o of[t,n,i,r]){for(const a of[I.hips,I.spine,I.chest,I.neck,I.head])o.joints[a].rotation.order="YXZ";o.setShadows(this.shadowsOn),this.scene.add(o.root)}return[t,n,i,r]}useModel(e){this.model=e,Object.assign(ft,e.dims);for(const t of[this.bowler,this.batsman,this.nonStriker,this.keeper])this.scene.remove(t.root),t.body.geometry.dispose(),t.body.skeleton.dispose();[this.bowler,this.batsman,this.nonStriker,this.keeper]=this.createRigs(e),this.keeper.root.visible=this.keeperVisible,this.bakeFigures();for(const t of this.fielders)t.mesh.geometry=this.figures.stand.geometry,t.mesh.material=this.figures.stand.materials;if(this.squareLegUmpire){this.squareLegUmpire.geometry.dispose();const t=cs(this.lib,this.umpireKit,vf,{cap:!0,skinIndex:3,darkShoes:!0,model:e});this.squareLegUmpire.geometry=t.geometry,this.squareLegUmpire.material=t.materials}this.lastReset?this.resetForDelivery(...this.lastReset):this.poseIdle()}bakeFigures(){for(const t of Object.values(this.figures))t?.geometry.dispose();const e={cap:!0,skinIndex:2,model:this.model};this.figures={stand:cs(this.lib,this.fieldKit,Dl,e),walkA:cs(this.lib,this.fieldKit,Yp,e),walkB:cs(this.lib,this.fieldKit,BM,e),crouch:cs(this.lib,this.fieldKit,zM,e),appeal:cs(this.lib,this.fieldKit,HM,e)}}buildFielders(){for(let t=0;t<9;t++){const n=this.figures.stand,i=new ze(n.geometry,n.materials);i.castShadow=!1,this.scene.add(i),this.fielders.push({mesh:i,base:new R,dir:new R,slip:!1})}const e=cs(this.lib,this.umpireKit,vf,{cap:!0,skinIndex:3,darkShoes:!0,model:this.model});this.squareLegUmpire=new ze(e.geometry,e.materials),this.scene.add(this.squareLegUmpire)}setFigure(e,t){const n=this.figures[t];e.mesh.geometry!==n.geometry&&(e.mesh.geometry=n.geometry,e.mesh.material=n.materials)}setShadowQuality(e){this.shadowsOn=e;for(const t of[this.bowler,this.batsman,this.nonStriker,this.keeper])t.setShadows(e)}applyFormat(e){const t=(n,i,r,o,a,l,c)=>{n.shirt.color.setHex(i),n.trousers.color.setHex(r),n.trim.color.setHex(o),n.helmet.color.setHex(a),n.pad.color.setHex(l),n.glove.color.setHex(c)};e==="test"?(t(this.batKit,16052970,15855590,1981023,1781586,16777215,15987694),t(this.fieldKit,16052970,15855590,8003371,8003371,16777215,15328470)):(t(this.batKit,5944554,2051705,1456732,1456732,5210032,14150135),t(this.fieldKit,10165562,4853538,15909198,4853538,9056592,15784352))}poseIdle(){this.bowler.root.visible=!1,this.placeDefaultField(!0),this.batsman.mirrored=!1,this.batsman.root.position.set(.14,0,1),this.batsman.root.rotation.y=-Math.PI/2,this.batsman.applyPose(pn),this.keeper.root.position.set(-.6,0,-16.5),this.keeper.applyPose(gf),this.nonStriker.root.position.set(1.25,0,Ot-.9),this.nonStriker.root.rotation.y=Math.PI,this.nonStriker.applyPose(_f)}placeDefaultField(e,t=1){const r=e?[[-1.9,-16.2,!0],[-3.1,-15.6,!0],[-4.3,-14.8,!0],[-8.5,-10.5,!0],[-24,2,!1],[-26,18,!1],[-12,34,!1],[12,33,!1],[26,2,!1]]:[[-1.2,-1.9,!0],[3,2.3,!0],[-15,1,!1],[-21,15,!1],[-10,30,!1],[10,30,!1],[21,15,!1],[38,-6,!1],[-30,-30,!1]];for(let o=0;o<this.fielders.length;o++){const a=this.fielders[o],[l,c,h]=r[o];a.base.set(l*t,0,c),a.slip=h,a.dir.set(0-a.base.x,0,1.2-a.base.z).normalize(),a.mesh.position.copy(a.base),a.mesh.rotation.y=Math.atan2(a.dir.x,a.dir.z),this.setFigure(a,h?"crouch":"stand")}this.squareLegUmpire&&(this.squareLegUmpire.position.set(22*t,0,1.3),this.squareLegUmpire.rotation.y=t>0?-Math.PI/2:Math.PI/2)}resetForDelivery(e,t,n){this.lastReset=[e,t,n],this.params=e,this.impactTime=t.impactTime,this.appealTr=1/0,this.runupStart=-n;const i=e.bowler.isSpinner;this.action=i?FM:pf;const r=e.batsmanHand==="right"?1:-1,o=KS(e.bowler.name);this.bowler.setSkin(o%5),this.batsman.setSkin((e.seed>>>3)%5),this.nonStriker.setSkin((e.seed>>>7)%5);const a=this.bowler;a.root.visible=!0,a.mirrored=e.bowler.arm==="left",a.root.rotation.set(0,Math.PI,0),a.root.position.set(0,0,0),a.applyPose(this.action.releasePose);const l=a.bowlingWrist();a.jointWorld(l,0,-.08,.02,this.tmp),a.root.position.set(e.releasePos.x-this.tmp.x,0,e.releasePos.z-this.tmp.z),this.bowlerDy=qn.clamp(e.releasePos.y-this.tmp.y,-.09,.09),this.veer=e.bowlingSide==="over"?1:-1,this.bowlerSide=a.root.position.x<0?-1:1,this.bowler.setOpacity(1),this.batsman.setOpacity(1),this.batsman.setMouth(0),this.action.run;const c=this.action.gatherT-this.runupStart;this.runDistance=this.action.runEndSpeed*c/1.5;const h=this.batsman;h.mirrored=e.batsmanHand==="left",h.root.rotation.set(0,r>0?-Math.PI/2:Math.PI/2,0),h.root.position.set(.14*r,0,1),this.shotClip=df(e.shot),h.applyPose(IM(e.shot));const u=h.jointWorld(h.frontKnee(),0,0,0,this.tmp),d=h.jointWorld(h.frontAnkle(),0,0,0,this.tmp2),f=h.jointWorld(h.mirrored?I.hipR:I.hipL,0,0,0,this.tmp3);let m,v;if(t.impactPos.y<=u.y+.03){const _=Math.max(t.impactPos.y,d.y+.04),A=qn.clamp((u.y-_)/Math.max(.05,u.y-d.y),-.1,.95);m=u.x+(d.x-u.x)*A,v=u.z+(d.z-u.z)*A}else{const _=qn.clamp((t.impactPos.y-u.y)/Math.max(.05,f.y-u.y),0,.92);m=u.x+(f.x-u.x)*_,v=u.z+(f.z-u.z)*_}const p=t.impactPos.x-m,g=t.impactPos.z-(st+.07)-v;e.missesBody?this.strideOffset.set(0,0,0):(this.strideOffset.set(p,0,g).applyAxisAngle($S,-h.root.rotation.y),h.mirrored&&(this.strideOffset.x=-this.strideOffset.x),this.strideOffset.x=qn.clamp(this.strideOffset.x,-.6,.6),this.strideOffset.z=qn.clamp(this.strideOffset.z,-.55,.55)),this.batEdgeShift=e.batFirst?-.15:e.batAfterPad?-.1:0,this.keeperStandsUp=i;const y=-r;i?this.keeper.root.position.set(y*.5,0,-.8):this.keeper.root.position.set(y*.65,0,-16.8),this.keeper.root.rotation.set(0,0,0);const x=e.releasePos.x>0?-1:1;this.nonStriker.root.position.set(x*1.25,0,Ot-.9),this.nonStriker.root.rotation.set(0,Math.PI,0),this.nsStartZ=0,this.placeDefaultField(!i,r),this.update(this.runupStart)}triggerAppeal(e,t){this.appealTr=e,this.appealIntensity=t}clearAppeal(){this.appealTr=1/0}update(e){this.params&&(this.updateBowler(e),this.updateBatsman(e),this.updateKeeper(e),this.updateNonStriker(e),this.updateFielders(e),this.everyoneHidden&&this.applyEveryoneHidden())}bowlerPose(e,t){const n=this.action,i=n.gatherT,r=i-n.blend,o=i-this.runupStart,a=c=>{const h=(c-this.runupStart)/o;if(h<=0)return n.gatherZ-this.runDistance;if(h<=1){const u=.5*h+.5*h*h;return n.gatherZ-this.runDistance+this.runDistance*u}return n.gatherZ+(c-i)*n.runEndSpeed};if(e<r){const c=qn.clamp((e-this.runupStart)/o,0,1),h=Yt(c*5);Ac(a(e),n.run,h,ff,t)}else if(e<i){Ac(a(e),n.run,1,ff,this.pB),n.clip.sample(i,this.pC);const c=Yt((e-r)/n.blend);Mi(this.pB,this.pC,c,t),t[te.hipsPos+2]=a(e)}else n.clip.sample(Math.min(e,n.endT),t);const l=Yt((e-i)/.2)*(1-Yt((e-.15)/.3));if(t[te.hipsPos+1]+=this.bowlerDy*l,e<-.22){const c=1.55*(1-Yt((e+.65)/.43)),h=-this.bowlerSide*c*(this.bowler.mirrored?-1:1);t[te.hipsPos]+=h,t[te.footL]+=h,t[te.footR]+=h}if(e>0){const c=this.veer*1.25*Yt(e/(n.endT*.9));t[te.hipsPos]+=c,t[te.footL]+=c,t[te.footR]+=c}if(e>this.appealTr){const c=Yt((e-this.appealTr)/.38);VM(t);const h=this.appealIntensity,u=this.pC;u.set(t);for(const f of[I.spine,I.chest])u[f*3]=-.04,u[f*3+1]=0,u[f*3+2]=0;u[I.hips*3]=.02,u[I.neck*3]=.02,u[I.head*3]=.02,u[I.shoulderR*3]=-.15-.25*(1-h),u[I.shoulderR*3+1]=0,u[I.shoulderR*3+2]=-2.98+.4*(1-h),u[I.elbowR*3]=-.1-.4*(1-h),u[I.elbowR*3+1]=0,u[I.elbowR*3+2]=0,u[I.shoulderL*3]=.05,u[I.shoulderL*3+1]=0,u[I.shoulderL*3+2]=.12,u[I.elbowL*3]=-.3,u[I.elbowL*3+1]=0,u[I.elbowL*3+2]=0,u[te.hipsPos+1]=Math.max(u[te.hipsPos+1],.95);const d=e-this.appealTr;u[te.hipsPos+1]+=h>.6?Math.max(0,Math.sin(Math.min(1,d/.45)*Math.PI))*.08*h:0,Mi(t,u,c,t)}return t}updateBowler(e){if(e<this.runupStart-.01){this.bowler.root.visible=!1;return}this.bowler.root.visible=!0,this.bowler.applyPose(this.bowlerPose(e,this.pA));const t=e-this.appealTr;this.bowler.setMouth(t>0?Math.min(1,t/.15)*(t<1.6?1:Math.max(0,1-(t-1.6)/.3)):0),this.keeper.setMouth(t>.05?Math.min(1,(t-.05)/.15)*(t<1.4?.9:0):0)}updateBatsman(e){const t=this.pA,n=e-this.impactTime;if(e<-.5){t.set(pn);const i=Math.sin(e*2.2)*.006;t[te.hipsPos+1]+=i}else e<0?Mi(pn,ho,Yt((e+.5)/.5),t):this.shotClip.sample(n,t);if(e>=0){const i=Yt((n+.3)/.22),r=this.strideOffset.x*i,o=this.strideOffset.z*i,l=this.params.shot==="back_defence"?1:.4;t[te.hipsPos]+=r,t[te.hipsPos+2]+=o,t[te.footL]+=r,t[te.footL+2]+=o,t[te.footR]+=r*l,t[te.footR+2]+=o*l,t[te.batGrip]+=r,t[te.batGrip+2]+=o+this.batEdgeShift*Yt((n+.25)/.2)}this.batsman.applyPose(t)}updateKeeper(e){const t=this.pA;if(this.keeperStandsUp){const n=Yt((e+.25)/.35);Mi(Vo,mf,n,t)}else{const n=Yt((e+.7)/.55);Mi(gf,Vo,n,t);const i=Yt((e-this.impactTime+.25)/.3);i>0&&Mi(t,mf,i*.8,t)}if(e>this.appealTr+.05){const n=Yt((e-this.appealTr-.05)/.35)*(.6+.4*this.appealIntensity);Mi(t,kM,n,t)}this.keeper.applyPose(t)}updateNonStriker(e){const t=Yt((e+1.1)/1.45),n=this.nsStartZ+1.6*t,i=Math.sin(Math.PI*qn.clamp((e+1.1)/1.45,0,1));Ac(n,UM,Math.min(1,i*1.6),_f,this.pA),this.pA[I.shoulderR*3]=-.3,this.pA[I.elbowR*3]=-.35,this.nonStriker.applyPose(this.pA)}updateFielders(e){const t=qn.clamp((e+1.4)/1.3,0,1),n=Yt(t)*1.6,i=t>0&&t<1,r=e>this.appealTr+.1;for(let o=0;o<this.fielders.length;o++){const a=this.fielders[o];if(a.slip){a.mesh.position.copy(a.base),this.setFigure(a,r?"appeal":"crouch");continue}a.mesh.position.copy(a.base).addScaledVector(a.dir,n),r&&o%2===0?this.setFigure(a,"appeal"):i?this.setFigure(a,Math.floor((e+10)*3.4+o)%2===0?"walkA":"walkB"):this.setFigure(a,"stand")}}getBallInHand(e){return this.bowler.jointWorld(this.bowler.bowlingWrist(),0,-.08,.02,e)}getKeeperEye(e,t){this.keeper.jointWorld(I.head,0,.11,.09,e),this.keeperStandsUp?t.set(e.x*.5,Math.max(.55,e.y*.6),Ot*.62):t.set(e.x*.3,1,5.5)}setBatsmanOpacity(e){this.batsman.setOpacity(e)}setEveryoneVisible(e){this.everyoneHidden=!e,this.applyEveryoneHidden()}applyEveryoneHidden(){const e=!this.everyoneHidden;this.bowler.root.visible=e,this.batsman.root.visible=e,this.nonStriker.root.visible=e,this.keeper.root.visible=e&&this.keeperVisible;for(const t of this.fielders)t.mesh.visible=e;this.squareLegUmpire&&(this.squareLegUmpire.visible=e)}setNonStrikerVisible(e){this.nonStriker.root.visible=e}setBowlerOpacity(e){this.bowler.setOpacity(e)}getBowlerChest(e){return this.bowler.jointWorld(I.chest,0,.1,0,e)}getStrikerCentre(e){return this.batsman.jointWorld(I.hips,0,.2,0,e)}get deliverySide(){return this.bowlerSide}get bowlerVisible(){return this.bowler.root.visible}setKeeperVisible(e){this.keeperVisible=e,this.keeper.root.visible=e}getLegSign(){return this.params?.batsmanHand==="left"?-1:1}get keeperUp(){return this.keeperStandsUp}}function jS(s,e){const t=document.createElement("canvas");t.width=64,t.height=64;const n=t.getContext("2d");n.fillStyle="rgba(15,23,42,0.85)",n.beginPath(),n.arc(32,32,28,0,Math.PI*2),n.fill(),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.fillStyle="#fff",n.font="bold 34px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,32,34);const i=new Pr(t);i.colorSpace=Pt;const r=new ko(new Fo({map:i,depthTest:!1,transparent:!0}));return r.scale.set(.16,.16,1),r.renderOrder=5,r}const Xc=st*.95,im=2278750,sm=15680580,rm=16096779;function qc(s){return s==="in_line"||s==="hitting"||s==="full_toss"?im:s==="umpires_call"?rm:sm}class ZS{constructor(e){L(this,"group",new an);L(this,"scene");L(this,"actual",null);L(this,"predicted",null);L(this,"pitchMarker",null);L(this,"impactMarker",null);L(this,"stumpsBall",null);L(this,"lbwCardCanvas",null);L(this,"lbwCardTex",null);L(this,"lbwCardVerdict",null);L(this,"lbwCardStage",-1);L(this,"bounceT",0);L(this,"impactT",0);L(this,"endT",0);this.scene=e,this.group.visible=!1,this.scene.add(this.group)}show(e,t,n){if(this.clear(),this.group.visible=!0,t.missesBody){const p=n==="right"?1:-1,g=e.stumpsPos.x*p<=0,y=t.wideLineX??(g?-p*gs:p*oo),x=new ze(new Nn(.06,2.6),new Ct({color:t.truth==="UMPIRES_CALL"?rm:t.isWide?sm:im,transparent:!0,opacity:.92,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(y,.016,.05),this.group.add(x)}else this.buildBands(n);const i=[];for(const p of e.samples)p.t<=e.impactTime+1e-4&&i.push(new R(p.pos.x,p.pos.y,p.pos.z));i.push(new R(e.impactPos.x,e.impactPos.y,e.impactPos.z));const r=e.naturalSamples,o=p=>{if(r.length===0)return 0;for(let g=1;g<r.length;g++){const y=r[g-1].pos,x=r[g].pos;if((y.z-p)*(x.z-p)<=0){const _=(p-y.z)/(x.z-y.z||1);return y.x+(x.x-y.x)*_}}return r[r.length-1].pos.x},a=new Ie(16777215),l=new Ie(3718648),c=new Ie(1920728),h=new Ie;this.actual=this.buildTube(i,Xc,p=>{const g=Math.abs(p.x-o(p.z));return g<.1?h.copy(a).lerp(l,Math.max(0,(g-.02)/.08)):h.copy(l).lerp(c,Math.min(1,(g-.1)/.15))},1);const u=r.map(p=>new R(p.pos.x,p.pos.y,p.pos.z));if(u.length>=2){const p=[];for(const g of u)(!p.length||p[p.length-1].distanceToSquared(g)>1e-6)&&p.push(g);if(p.length>=2){const g=new vr(p,!1,"centripetal"),y=g.getLength(),x=.24,_=.42,A=Math.max(1,Math.floor(y/_)),b=new $t(st*.24,st*.24,x,8);b.rotateX(Math.PI/2);const w=new Ct({color:15857145,transparent:!0,opacity:.85}),C=new ll(b,w,A),S=new xt,M=new R,D=new R;for(let O=0;O<A;O++){const U=Math.min(1,(O+.5)*_/Math.max(.01,y));g.getPointAt(U,M),g.getTangentAt(U,D),S.position.copy(M),S.lookAt(M.clone().add(D)),S.updateMatrix(),C.setMatrixAt(O,S.matrix)}C.instanceMatrix.needsUpdate=!0,C.renderOrder=3,this.group.add(C)}}const d=e.predictedSamples.map(p=>new R(p.pos.x,p.pos.y,p.pos.z)),f=new Ie(3900150);if(this.predicted=d.length>=2?this.buildTube(d,Xc,()=>f,.8):null,this.pitchMarker=null,this.bounceT=0,e.bouncePos){const p=new ze(new $t(st*1.6,st*1.6,.006,20),new Ct({color:qc(t.pitching)}));p.position.set(e.bouncePos.x,.012,e.bouncePos.z),this.group.add(p),this.pitchMarker=p,this.bounceT=e.bounceTime??0}const m=new ze(new zt(st*1.25,14,10),new Ct({color:qc(t.impact)}));m.position.set(e.impactPos.x,e.impactPos.y,e.impactPos.z),this.group.add(m),this.impactMarker=m,this.impactT=e.impactTime;const v=new ze(new zt(st*1.15,18,14),new Ct({color:qc(t.wickets),transparent:!0,opacity:.75}));if(v.position.set(e.stumpsPos.x,e.stumpsPos.y,0),this.group.add(v),this.stumpsBall=v,this.endT=e.predictedSamples.length?e.predictedSamples[e.predictedSamples.length-1].t:e.impactTime,!t.missesBody){const p=n==="right"?-1:1,g=document.createElement("canvas");g.width=512,g.height=280;const y=new Pr(g);y.colorSpace=Pt;const x=new ko(new Fo({map:y,transparent:!0,depthTest:!1}));x.scale.set(.95,.52,1),x.position.set(p*.72,.58,2.8),x.renderOrder=6,this.group.add(x),this.lbwCardCanvas=g,this.lbwCardTex=y,this.lbwCardVerdict=t,this.lbwCardStage=-1}this.setProgress(0,99)}buildTube(e,t,n,i){const r=[];for(const v of e)(!r.length||r[r.length-1].distanceToSquared(v)>1e-6)&&r.push(v);r.length<2&&r.push(r[0].clone().add(new R(0,0,-.01)));const o=new vr(r,!1,"centripetal"),a=Math.min(400,Math.max(8,Math.round(o.getLength()*14))),l=14,c=new Lr(o,a,t,l,!1),h=c.attributes.position,u=new Float32Array(h.count*3),d=new Float32Array(a+1),f=new R;for(let v=0;v<=a;v++){o.getPointAt(v/a,f),d[v]=f.z;const p=n(f);for(let g=0;g<=l;g++){const y=v*(l+1)+g;u[y*3]=p.r,u[y*3+1]=p.g,u[y*3+2]=p.b}}c.setAttribute("color",new Ft(u,3));const m=new ze(c,new at({vertexColors:!0,roughness:.45,metalness:.05,emissive:2236962,transparent:i<1,opacity:i,depthWrite:i>=.85}));return m.renderOrder=2,this.group.add(m),{mesh:m,ringZ:d,segs:a,radial:l}}setProgress(e,t){const n=(i,r)=>{if(!i)return;let o=0;for(;o<i.segs&&i.ringZ[o+1]>=r;)o++;i.mesh.geometry.setDrawRange(0,o*i.radial*6)};n(this.actual,e<=this.impactT?t:-1e9),n(this.predicted,e<=this.impactT?1e9:t),this.pitchMarker&&(this.pitchMarker.visible=e>=this.bounceT),this.impactMarker&&(this.impactMarker.visible=e>=this.impactT),this.stumpsBall&&(this.stumpsBall.visible=e>=this.endT-.001),this.updateLbwCard(e)}updateLbwCard(e){if(!this.lbwCardCanvas||!this.lbwCardTex||!this.lbwCardVerdict)return;const t=this.lbwCardVerdict,i=!(t.pitching==="full_toss")&&e>=this.bounceT,r=e>=this.impactT,o=e>=this.endT-.001,a=(i?1:0)|(r?2:0)|(o?4:0);if(a===this.lbwCardStage)return;this.lbwCardStage=a;const l=t.pitching==="in_line"?"IN LINE":t.pitching==="full_toss"?"FULL TOSS":t.pitching==="outside_off"?"OUTSIDE OFF":"OUTSIDE LEG",c=t.pitching==="outside_leg"?"#22c55e":"#ef4444",h=t.impact==="in_line"?"IN LINE":t.impact==="umpires_call"?"UMPIRE'S CALL":t.impact==="outside_off"?t.shotOffered?"OUTSIDE OFF":"NO SHOT · OFF":"OUTSIDE LEG",u=t.impact==="in_line"||t.impact==="outside_off"&&!t.shotOffered?"#ef4444":t.impact==="umpires_call"?"#f59e0b":"#22c55e",d=t.wickets==="hitting"?"HITTING":t.wickets==="umpires_call"?"UMPIRE'S CALL":"MISSING",f=t.wickets==="hitting"?"#ef4444":t.wickets==="umpires_call"?"#f59e0b":"#22c55e",m=[{title:"PITCHED",active:i,value:l,color:c},{title:"IMPACT",active:r,value:h,color:u},{title:"WICKETS",active:o,value:d,color:f}],v=this.lbwCardCanvas.getContext("2d"),p=this.lbwCardCanvas.width,g=this.lbwCardCanvas.height;v.clearRect(0,0,p,g),v.save(),v.shadowColor="rgba(0, 0, 0, 0.45)",v.shadowBlur=12,v.shadowOffsetY=4,v.fillStyle="rgba(15, 23, 42, 0.90)",v.beginPath(),v.roundRect(12,10,p-24,g-22,18),v.fill(),v.restore(),v.lineWidth=2,v.strokeStyle="rgba(148, 163, 184, 0.35)",v.beginPath(),v.roundRect(12,10,p-24,g-22,18),v.stroke(),v.fillStyle="#38bdf8",v.beginPath(),v.roundRect(28,22,48,4,2),v.fill(),v.font="bold 16px Arial, sans-serif",v.textBaseline="middle",v.textAlign="left",v.fillStyle="#94a3b8",v.fillText("BALL TRACKING",86,25);const y=44,x=(g-y-18)/3,_=248,A=p-26-_;m.forEach((b,w)=>{const S=y+w*x+5,M=x-10;v.fillStyle="rgba(30, 41, 59, 0.92)",v.beginPath(),v.roundRect(24,S,p-48,M,10),v.fill(),v.font="bold 23px Arial, sans-serif",v.textBaseline="middle",v.textAlign="left",v.fillStyle=b.active?"#f8fafc":"#94a3b8",v.fillText(b.title,40,S+M/2),v.fillStyle=b.active?b.color:"rgba(51, 65, 85, 0.65)",v.beginPath(),v.roundRect(A,S+4,_,M-8,8),v.fill(),v.textAlign="center",v.font="bold 21px Arial, sans-serif",v.fillStyle=b.active?"#ffffff":"#94a3b8",v.fillText(b.active?b.value:"—",A+_/2,S+M/2)}),this.lbwCardTex.needsUpdate=!0}buildBands(e){const t=new Ct({color:3718648,transparent:!0,opacity:.24,depthWrite:!1}),n=new ze(new Nn(tt*2,Ot),t);n.rotation.x=-Math.PI/2,n.position.set(0,.015,Ot/2),this.group.add(n);const i=e==="right"?-1:1,r=new ze(new Nn(1.1,Ot),new Ct({color:6333946,transparent:!0,opacity:.08,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(i*(tt+.55),.014,Ot/2),this.group.add(r);const o=new ze(new Nn(1.1,Ot),new Ct({color:16281969,transparent:!0,opacity:.08,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(-i*(tt+.55),.014,Ot/2),this.group.add(o)}showOver(e,t){this.clear(),this.group.visible=!0,this.buildBands(t),this.actual=null,this.predicted=null;for(const n of e){const i=n.samples.map(l=>new R(l.pos.x,l.pos.y,l.pos.z));if(i.length<2)continue;const r=new Ie(n.color);this.buildTube(i,Xc*.8,()=>r,.92);const o=i[i.length-1],a=jS(n.label,n.color);a.position.set(o.x,o.y+.22,o.z+.05),this.group.add(a);for(let l=1;l<n.samples.length;l++)if(n.samples[l].vel.y>0&&n.samples[l-1].vel.y<=0){const c=new ze(new $t(st*1.4,st*1.4,.006,18),new Ct({color:r}));c.position.set(n.samples[l].pos.x,.012,n.samples[l].pos.z),this.group.add(c);break}}}get endTime(){return this.endT}hide(){this.group.visible=!1,this.clear()}clear(){for(this.lbwCardCanvas=null,this.lbwCardTex=null,this.lbwCardVerdict=null,this.lbwCardStage=-1;this.group.children.length>0;){const e=this.group.children[0];this.group.remove(e),e instanceof ko?(e.material.map?.dispose(),e.material.dispose()):(e instanceof ze||e instanceof Pl)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}}}const Dt=Ot/2,Wa=1.12,Wi=3.05,ml=-2.3,Xh=Ot+2.3;function Go(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function jn(s,e=!0){const t=new Pr(s);return e&&(t.colorSpace=Pt),t.anisotropy=4,t}function JS(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),i=Go(7),r=h=>{const u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=i();return(d,f)=>{const m=d/256*h,v=f/256*h,p=Math.floor(m),g=Math.floor(v),y=m-p,x=v-g,_=y*y*(3-2*y),A=x*x*(3-2*x),b=(S,M)=>u[(M%h+h)%h*h+(S%h+h)%h],w=b(p,g)+(b(p+1,g)-b(p,g))*_,C=b(p,g+1)+(b(p+1,g+1)-b(p,g+1))*_;return w+(C-w)*A}},o=r(8),a=r(32),l=r(128);for(let h=0;h<256;h++)for(let u=0;u<256;u++){const d=o(u,h),f=a(u,h),m=l(u,h),v=(h*256+u)*4;n.data[v]=Math.round((m*.55+f*.3+i()*.15)*255),n.data[v+1]=Math.round((d*.7+f*.3)*255),n.data[v+2]=Math.round(f*255),n.data[v+3]=255}t.putImageData(n,0,0);const c=jn(e,!1);return c.wrapS=wn,c.wrapT=wn,c}function QS(s){const n=document.createElement("canvas");n.width=512,n.height=2048;const i=n.getContext("2d"),r=Go(s.length*977+13),o=Xh-ml,a=_=>(_-ml)/o*2048,l=_=>(_+Wi/2)/Wi*512,c=512/Wi,h={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#bfa373"};i.fillStyle=h[s],i.fillRect(0,0,512,2048);for(let _=0;_<60;_++){const A=r()*512,b=r()*2048,w=40+r()*140,C=i.createRadialGradient(A,b,0,A,b,w),S=r()<.5;C.addColorStop(0,S?"rgba(90,70,40,0.10)":"rgba(255,245,215,0.10)"),C.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=C,i.fillRect(A-w,b-w,w*2,w*2)}const u=s==="dusty"?26e3:18e3;for(let _=0;_<u;_++){const A=r()*512,b=r()*2048,w=r();i.fillStyle=w<.5?`rgba(80,60,35,${.08+r()*.12})`:`rgba(255,248,225,${.06+r()*.1})`,i.fillRect(A,b,1+r()*1.5,1+r()*2.5)}const d=s==="green"?26e3:s==="bouncy"?8500:s==="flat"?1500:900;for(let _=0;_<d;_++){const A=r()*512,b=r()*2048,w=90+Math.floor(r()*70);i.strokeStyle=`rgba(${50+Math.floor(r()*40)},${w},${30+Math.floor(r()*25)},${s==="green"?.55:.35})`,i.lineWidth=1,i.beginPath(),i.moveTo(A,b),i.lineTo(A+(r()-.5)*2,b+3+r()*6),i.stroke()}const f=s==="dusty"?140:s==="flat"?12:s==="bouncy"?10:6;i.lineCap="round";for(let _=0;_<f;_++){let A=r()*512,b=r()*2048;i.strokeStyle=`rgba(70,50,30,${s==="dusty"?.5:.3})`,i.lineWidth=s==="dusty"?1.6:1.1,i.beginPath(),i.moveTo(A,b);const w=4+Math.floor(r()*8);for(let C=0;C<w;C++)A+=(r()-.5)*26,b+=(r()-.5)*40,i.lineTo(A,b);i.stroke()}if(s==="bouncy"){const _=i.createLinearGradient(0,0,512,0);_.addColorStop(0,"rgba(255,255,255,0)"),_.addColorStop(.5,"rgba(255,252,240,0.16)"),_.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=_,i.fillRect(0,0,512,2048)}const m=(_,A,b,w,C)=>{const S=i.createRadialGradient(l(_),a(A),0,l(_),a(A),Math.max(b,w)*c);S.addColorStop(0,`rgba(110,82,48,${C})`),S.addColorStop(1,"rgba(110,82,48,0)"),i.save(),i.translate(l(_),a(A)),i.scale(b/Math.max(b,w),w/Math.max(b,w)*(2048/o/c)),i.translate(-l(_),-a(A)),i.fillStyle=S,i.beginPath(),i.arc(l(_),a(A),Math.max(b,w)*c,0,Math.PI*2),i.fill(),i.restore()},v=s==="dusty"?.55:.28;for(const _ of[0,Ot]){const A=_===0?1:-1;m(.05,_+A*1.2,.35,.35,.3),m(-.55,_+A*1,.35,.6,v),m(.55,_+A*1,.35,.6,v),m(-.85,_+A*2.6,.32,1.2,v*.8),m(.85,_+A*2.6,.32,1.2,v*.8)}m(0,4.5,.6,2.2,.12),m(0,Ot-4.5,.6,2.2,.12);for(let _=0;_<26;_++){const A=2.5+r()*5,b=(r()-.5)*.9;i.fillStyle="rgba(80,58,34,0.35)",i.beginPath(),i.ellipse(l(b),a(A),3,5,0,0,Math.PI*2),i.fill()}const p=i.createLinearGradient(0,0,14,0);p.addColorStop(0,"rgba(90,120,60,0.55)"),p.addColorStop(1,"rgba(90,120,60,0)"),i.fillStyle=p,i.fillRect(0,0,14,2048),i.save(),i.translate(512,0),i.scale(-1,1),i.fillRect(0,0,14,2048),i.restore(),i.fillStyle="rgba(250,250,246,0.95)";const g=.05,y=(_,A,b)=>{const w=a(b),C=Math.max(3,g*(2048/o));i.fillRect(l(_),w-C/2,l(A)-l(_),C)},x=(_,A,b)=>{const w=Math.max(3,g*c),C=a(Math.min(A,b)),S=a(Math.max(A,b));i.fillRect(l(_)-w/2,C,w,S-C)};for(const _ of[0,Ot]){const A=_===0?1:-1;y(-ra,ra,_),y(-Wi/2,Wi/2,_+A*Ks),x(-ra,_+A*Ks,_-A*1.22),x(ra,_+A*Ks,_-A*1.22)}return x(-gs,Ks,-1.22),x(gs,Ks,-1.22),jn(n)}function e1(s){const n=document.createElement("canvas");n.width=1024,n.height=256;const i=n.getContext("2d");i.clearRect(0,0,1024,256);const r=Go(s==="overcast"?99:42);if(s==="night"){for(let l=0;l<500;l++){const c=r()*.8+.1;i.fillStyle=`rgba(255,255,255,${c*.7})`,i.fillRect(r()*1024,r()*256*.75,1,1)}return jn(n)}const o=s==="overcast"?900:260;for(let l=0;l<o;l++){const c=r()*1024,h=Math.pow(r(),.8),u=20+h*(256*.82),d=(s==="overcast"?26:14)+r()*(s==="overcast"?60:34)*(.4+h),f=i.createRadialGradient(c,u,0,c,u,d),m=s==="overcast"?150+Math.floor(r()*60):235+Math.floor(r()*20),v=s==="overcast"?.22:.18+r()*.12;if(f.addColorStop(0,`rgba(${m},${m},${m+4},${v})`),f.addColorStop(1,`rgba(${m},${m},${m},0)`),i.fillStyle=f,!(s==="day"&&r()<.7&&l%6!==0)&&(i.fillRect(c-d,u-d,d*2,d*2),s==="day"))for(let p=0;p<7;p++){const g=c+(r()-.5)*d*2.4,y=u+(r()-.6)*d*.6,x=d*(.5+r()*.6),_=i.createRadialGradient(g,y,0,g,y,x);_.addColorStop(0,`rgba(255,255,255,${.35+r()*.2})`),_.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=_,i.fillRect(g-x,y-x,x*2,x*2)}}const a=jn(n);return a.wrapS=wn,a}const Df=[{name:"HOWZAT ARENA",bg:"#1d1d2b",fg:"#fbbf24",accent:"#f472b6"},{name:"ORBITAL",bg:"#101820",fg:"#5eead4",accent:"#5eead4"},{name:"SCANT",bg:"#0f3d7a",fg:"#ffffff",accent:"#ffcc33"},{name:"HOWZAT ARENA",bg:"#7c2d12",fg:"#fde68a",accent:"#fde68a"},{name:"ORBITAL",bg:"#0b6e4f",fg:"#ffffff",accent:"#a7f3d0"},{name:"SCANT",bg:"#c8102e",fg:"#fff6e0",accent:"#ffd166"},{name:"HOWZAT ARENA",bg:"#1b4f9c",fg:"#e0f2fe",accent:"#7dd3fc"},{name:"ORBITAL",bg:"#1d1d2b",fg:"#5eead4",accent:"#fbbf24"}];function Nf(){const s=document.createElement("canvas");s.width=2048,s.height=64;const e=s.getContext("2d"),t=s.width/Df.length;return Df.forEach((n,i)=>{const r=i*t,o=e.createLinearGradient(0,0,0,64);o.addColorStop(0,n.bg),o.addColorStop(1,t1(n.bg,.75)),e.fillStyle=o,e.fillRect(r,0,t,64),e.fillStyle=n.accent,e.fillRect(r+8,10,8,44),e.fillStyle=n.fg,e.font='bold 34px "Arial Black", Arial, sans-serif',e.textBaseline="middle",e.textAlign="center",e.fillText(n.name,r+t/2+6,34,t-36)}),jn(s)}function t1(s,e){return`#${new Ie(s).multiplyScalar(e).getHexString()}`}function n1(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");e.fillStyle="#3a4250",e.fillRect(0,0,64,64);for(let n=0;n<4;n++){const i=n*16;e.fillStyle="#2a303b",e.fillRect(0,i,64,5),e.fillStyle=n%2===0?"#5b6b85":"#56657d";for(let r=0;r<8;r++)e.fillRect(r*8+1,i+6,6,8)}const t=jn(s);return t.wrapS=wn,t.wrapT=wn,t}function i1(){const t=document.createElement("canvas");t.width=512,t.height=256;const n=t.getContext("2d"),i=["#e11d48","#2563eb","#f8fafc","#facc15","#16a34a","#f97316","#7c3aed","#0ea5e9"],r=["#f0c6a0","#c98e63","#8d5a38","#e0ac80","#5f3b24","#b97c52","#f3d2b0","#7a4a2e"],o=["#1b1512","#3b2a1e","#0f0d0c","#6b4a2b","#1b1512","#d6b370","#2b1d14","#111"];for(let l=0;l<2;l++)for(let c=0;c<8;c++){const h=c*64,u=l*128,d=h+64/2,f=l===1,m=u+(f?22:36);n.fillStyle=i[c],n.beginPath(),n.moveTo(d-17,m+30),n.quadraticCurveTo(d-19,m+70,d-15,m+92),n.lineTo(d+15,m+92),n.quadraticCurveTo(d+19,m+70,d+17,m+30),n.quadraticCurveTo(d,m+22,d-17,m+30),n.fill(),n.strokeStyle=i[c],n.lineWidth=9,n.lineCap="round",n.beginPath(),f?(n.moveTo(d-14,m+34),n.lineTo(d-24,m+6),n.lineTo(d-22,m-14),n.moveTo(d+14,m+34),n.lineTo(d+24,m+6),n.lineTo(d+22,m-14)):(n.moveTo(d-15,m+34),n.lineTo(d-19,m+62),n.lineTo(d-10,m+74),n.moveTo(d+15,m+34),n.lineTo(d+19,m+62),n.lineTo(d+10,m+74)),n.stroke(),n.fillStyle=r[c],n.beginPath(),f?(n.arc(d-22,m-17,5,0,Math.PI*2),n.arc(d+22,m-17,5,0,Math.PI*2)):(n.arc(d-9,m+75,4.5,0,Math.PI*2),n.arc(d+9,m+75,4.5,0,Math.PI*2)),n.fill(),n.fillRect(d-4,m+18,8,10),n.beginPath(),n.ellipse(d,m+8,11,13,0,0,Math.PI*2),n.fill(),n.fillStyle=o[c],n.beginPath(),n.ellipse(d,m+1,11.5,7.5,0,Math.PI,Math.PI*2),n.fill(),(c===2||c===6)&&(n.fillStyle=c===2?"#1d4ed8":"#dc2626",n.fillRect(d-12,m-6,24,6),n.fillRect(d-2,m-2,16,4)),f&&(c===1||c===5)&&(n.fillStyle="#e5e7eb",n.fillRect(d+21,u+2,2,22),n.fillStyle=c===1?"#f59e0b":"#10b981",n.fillRect(d+23,u+2,18,12)),f&&(n.fillStyle="#334155",n.fillRect(d-13,m+90,11,16),n.fillRect(d+2,m+90,11,16))}const a=jn(t);return a.generateMipmaps=!0,a}const s1=`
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
`,r1=`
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
`;class o1{constructor(e){L(this,"scene");L(this,"pitchMesh");L(this,"outfieldMat");L(this,"scoreGroup");L(this,"sightscreenMat",new at({color:16053492,roughness:.9}));L(this,"hemiLight");L(this,"sunLight");L(this,"fillLight");L(this,"skyMat");L(this,"cloudMat");L(this,"floodHeadMat",new at({color:14410990,roughness:.4,emissive:0}));L(this,"floodGlows",[]);L(this,"noiseTex",JS());L(this,"skyTextures",{});L(this,"appliedPitch",null);L(this,"appliedConditions",null);L(this,"crowdMesh",null);L(this,"crowdMat");L(this,"seatSlots",[]);L(this,"crowdSurgeUntil",0);L(this,"crowdSurgeStart",0);L(this,"waveStart",-1e9);L(this,"nextWaveAt",25e3);L(this,"scoreCanvas",document.createElement("canvas"));L(this,"scoreTex");L(this,"lastScoreText","");L(this,"strikerStumps",[]);L(this,"strikerBails",[]);L(this,"stumpTilt",[0,0,0]);L(this,"stumpTiltTarget",[0,0,0]);L(this,"stumpLean",[0,0,0]);L(this,"dustGroup",new an);L(this,"dustSprites",[]);L(this,"dustMat");L(this,"dustTime",-1);L(this,"pitchMark");this.scene=e,this.crowdMat=new oi({uniforms:xp.merge([ge.fog,{uMap:{value:i1()},uTime:{value:0},uSurge:{value:0},uWaveAngle:{value:0},uWaveOn:{value:0},uLight:{value:1},uDesat:{value:.35}}]),vertexShader:s1,fragmentShader:r1,fog:!0}),this.scoreCanvas.width=512,this.scoreCanvas.height=256,this.scoreTex=jn(this.scoreCanvas);const t=(()=>{const i=document.createElement("canvas");i.width=64,i.height=64;const r=i.getContext("2d"),o=r.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"rgba(255,255,255,0.9)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,64,64),jn(i)})();this.dustMat=new Fo({map:t,color:14271642,transparent:!0,depthWrite:!1});const n=new Ct({color:5914918,transparent:!0,opacity:.45,depthWrite:!1});this.pitchMark=new ze(new bo(.05,14),n),this.pitchMark.rotation.x=-Math.PI/2,this.pitchMark.scale.set(1,1.6,1),this.pitchMark.visible=!1,this.scene.add(this.pitchMark),this.buildSky(),this.buildLights(),this.buildGround(),this.buildStumps(),this.buildStands(),this.buildBoundary(),this.buildFloodlights(),this.buildScreens(),this.buildDustPuff(),this.updateScoreboard("1.0",0,null)}buildSky(){this.skyMat=new oi({uniforms:{uTop:{value:new Ie(4163281)},uHorizon:{value:new Ie(13625077)},uSunDir:{value:new R(.4,.6,.5).normalize()},uSunColor:{value:new Ie(16773584)},uSunAmt:{value:1}},vertexShader:`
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
        }`,side:tn,depthWrite:!1});const e=new ze(new zt(500,32,16),this.skyMat);e.position.set(0,0,Dt),e.renderOrder=-10,e.frustumCulled=!1,this.scene.add(e),this.cloudMat=new Ct({transparent:!0,depthWrite:!1,fog:!1,side:tn});const t=new ze(new $t(420,420,230,48,1,!0),this.cloudMat);t.position.set(0,120,Dt),t.renderOrder=-9,t.frustumCulled=!1,this.scene.add(t)}buildLights(){this.hemiLight=new uM(14478591,4877114,1.1),this.scene.add(this.hemiLight),this.sunLight=new Hh(16773852,2.6),this.sunLight.position.set(26,42,Dt+24),this.sunLight.target.position.set(0,0,6),this.scene.add(this.sunLight.target),this.sunLight.shadow.mapSize.set(2048,2048);const e=this.sunLight.shadow.camera;e.near=10,e.far=120,e.left=-21,e.right=21,e.top=26,e.bottom=-26,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.025,this.sunLight.shadow.radius=3,this.scene.add(this.sunLight),this.fillLight=new Hh(15266047,0),this.fillLight.position.set(-30,40,Dt-30),this.fillLight.target.position.set(0,0,6),this.scene.add(this.fillLight.target),this.fillLight.shadow.mapSize.set(1024,1024);const t=this.fillLight.shadow.camera;t.near=10,t.far=120,t.left=-18,t.right=18,t.top=22,t.bottom=-22,this.fillLight.shadow.bias=-5e-4,this.fillLight.shadow.normalBias=.03,this.scene.add(this.fillLight)}setShadowMapSize(e){this.sunLight.shadow.mapSize.x!==e&&(this.sunLight.shadow.mapSize.set(e,e),this.sunLight.shadow.map?.dispose(),this.sunLight.shadow.map=null)}buildGround(){this.outfieldMat=new at({color:4033082,roughness:.92,metalness:0});const e=this.noiseTex;this.outfieldMat.onBeforeCompile=f=>{f.uniforms.uNoise={value:e},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGPos;
uniform sampler2D uNoise;`).replace("#include <map_fragment>",`
          vec2 gp = vGPos.xz;
          float stripe = smoothstep(0.42, 0.5, fract(gp.x / 8.0)) - smoothstep(0.92, 1.0, fract(gp.x / 8.0));
          float cross = smoothstep(0.45, 0.5, fract((gp.y - ${Dt.toFixed(2)}) / 16.0)) * 0.25;
          vec3 n1 = texture2D(uNoise, gp * 0.31).rgb;
          vec3 n2 = texture2D(uNoise, gp * 0.021).rgb;
          float shade = mix(0.86, 1.08, clamp(stripe + cross * 0.2, 0.0, 1.0));
          shade *= 0.86 + 0.28 * n1.r;
          shade *= 0.9 + 0.2 * n2.g;
          diffuseColor.rgb *= shade;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 1.0, 0.82), (n2.b - 0.45) * 0.35);
          // the square: slightly drier, closer-mown grass around the pitch
          float sq = (1.0 - smoothstep(9.0, 12.0, abs(gp.x))) * (1.0 - smoothstep(12.0, 15.0, abs(gp.y - ${Dt.toFixed(2)})));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.08, 1.04, 0.86), sq * 0.45);
          `)};const t=new ze(new bo(80,72),this.outfieldMat);t.rotation.x=-Math.PI/2,t.scale.set(1,Wa,1),t.position.set(0,0,Dt),t.receiveShadow=!0,this.scene.add(t);const n=new at({roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.pitchMesh=new ze(new Nn(Wi,Xh-ml),n),this.pitchMesh.rotation.x=-Math.PI/2,this.pitchMesh.position.set(0,.008,(ml+Xh)/2),this.pitchMesh.receiveShadow=!0,this.scene.add(this.pitchMesh);const i=[],r=3.66/2-Wi/2;for(const f of[0,Ot]){const m=f===0?1:-1;for(const v of[-1,1]){const p=new Nn(r,.05);p.rotateX(-Math.PI/2),p.translate(v*(Wi/2+r/2),.012,f+m*Ks),i.push(p)}}const o=new ze(Un(i),new Ct({color:16119280,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));this.scene.add(o);const a=new bo(.18,10);a.rotateX(-Math.PI/2);const l=72,c=new ll(a,new Ct({color:15921902}),l),h=new Ge;let u=0;const d=27.4;for(let f=0;f<l;f++){const m=f/l*Math.PI*2,v=Math.cos(m)*d;let p=Math.sin(m)*d;p+=p>0?Ot:0,h.makeTranslation(v,.012,p),c.setMatrixAt(u++,h)}c.instanceMatrix.needsUpdate=!0,this.scene.add(c)}buildStumps(){const e=new $t(Ts,Ts,dn,12),t=new at({color:15852221,roughness:.45}),n=new jt(.0105,tt-.03,2,8);n.rotateZ(Math.PI/2);const i=new at({color:14201447,roughness:.45});for(const r of[0,Ot]){for(const o of[-tt+Ts,0,tt-Ts]){const a=new an;a.position.set(o,0,r);const l=new ze(e,t);l.position.y=dn/2,l.castShadow=!0,a.add(l),this.scene.add(a),r===0&&this.strikerStumps.push(a)}for(const o of[-tt/2,tt/2]){const a=new ze(n,i);a.position.set(o,dn+.012,r),a.castShadow=!0,this.scene.add(a),r===0&&this.strikerBails.push({mesh:a,home:a.position.clone(),vel:new R,spin:new R,flying:!1})}}}oval(e,t,n,i=0){return n.set(Math.sin(e)*t,i,Dt+Math.cos(e)*t*Wa)}buildStands(){const e=n1(),t=96,n=[{r0:77,r1:97,y0:1.2,y1:14,rows:24},{r0:99,r1:116,y0:17,y1:31,rows:20}],i=new rs({map:e}),r=new rs({color:2765117}),o=new rs({color:14015459,side:gn}),a=new R;for(const m of n){const v=[],p=[],g=[];for(let b=0;b<=t;b++){const w=b/t*Math.PI*2;this.oval(w,m.r0,a,m.y0),v.push(a.x,a.y,a.z),p.push(b/t*220,0),this.oval(w,m.r1,a,m.y1),v.push(a.x,a.y,a.z),p.push(b/t*220,m.rows/4)}for(let b=0;b<t;b++){const w=b*2;g.push(w,w+1,w+2,w+1,w+3,w+2)}const y=new bt;y.setAttribute("position",new Je(v,3)),y.setAttribute("uv",new Je(p,2)),y.setIndex(g),y.computeVertexNormals();const x=new ze(y,i);this.scene.add(x);const _=new ze(this.ovalBand(m.r0-.05,m.y0-(m===n[0]?1.2:2.6),m.y0,t),r);this.scene.add(_);const A=Go(m.r0|0);for(let b=0;b<m.rows;b++){const w=(b+.5)/m.rows,C=m.r0+(m.r1-m.r0)*w,S=m.y0+(m.y1-m.y0)*w+.15,M=2*Math.PI*C*1.06,D=Math.floor(M/.62);for(let O=0;O<D;O++){const U=O/D*Math.PI*2+b%2*.004;Math.min(Math.abs(Math.atan2(Math.sin(U),Math.cos(U))),Math.abs(Math.atan2(Math.sin(U-Math.PI),Math.cos(U-Math.PI))))<.09||A()<.08||(this.oval(U,C,a,S),this.seatSlots.push({x:a.x,y:a.y,z:a.z,ang:U}))}}}const l=Nf();l.wrapS=wn,l.repeat.set(6,1);const c=new ze(this.ovalBand(98.2,14.4,16.6,t,!0),new Ct({map:l,side:gn,color:12895428}));this.scene.add(c),this.scene.add(new ze(this.ovalBand(117,30,36,t),r));const h=[],u=[];for(let m=0;m<=t;m++){const v=m/t*Math.PI*2;this.oval(v,121,a,37.5),h.push(a.x,a.y,a.z),this.oval(v,92,a,41),h.push(a.x,a.y,a.z)}for(let m=0;m<t;m++){const v=m*2;u.push(v,v+1,v+2,v+1,v+3,v+2)}const d=new bt;d.setAttribute("position",new Je(h,3)),d.setIndex(u),d.computeVertexNormals(),this.scene.add(new ze(d,o));const f=[];for(let m=0;m<32;m++){const v=m/32*Math.PI*2+.05;this.oval(v,118.5,a,0);const p=new $t(.45,.6,40,6);p.translate(a.x,20,a.z),f.push(p)}this.scene.add(new ze(Un(f),r))}ovalBand(e,t,n,i,r=!1){const o=[],a=[],l=[],c=new R;for(let u=0;u<=i;u++){const d=u/i*Math.PI*2;this.oval(d,e,c,t),o.push(c.x,c.y,c.z),this.oval(d,e,c,n),o.push(c.x,c.y,c.z),r?a.push(1-u/i,0,1-u/i,1):a.push(0,0,0,1)}for(let u=0;u<i;u++){const d=u*2;l.push(d,d+1,d+2,d+1,d+3,d+2)}const h=new bt;return h.setAttribute("position",new Je(o,3)),h.setAttribute("uv",new Je(a,2)),h.setIndex(l),h.computeVertexNormals(),h}buildBoundary(){const e=new ze(new ta(63,.09,6,160),new at({color:16316658,roughness:.7}));e.rotation.x=Math.PI/2,e.scale.set(1,Wa,1),e.position.set(0,.09,Dt),this.scene.add(e);const t=Nf();t.wrapS=wn,t.repeat.set(9,1);const n=new ze(this.ovalBand(66.5,0,.95,160,!0),new Ct({map:t,side:gn,color:12895428}));this.scene.add(n);const i=new ze(this.ovalBand(66.9,0,1.05,80),new rs({color:1777447}));this.scene.add(i);for(const r of[-1,1]){const o=new an,a=new ze(new Dn(18,7.5,.35),this.sightscreenMat);a.position.y=4.4,o.add(a);const l=new rs({color:3817288});for(const c of[-7,0,7]){const h=new ze(new Dn(.25,.8,.25),l);h.position.set(c,.4,0),o.add(h)}o.position.set(0,0,Dt+r*73*Wa),this.scene.add(o)}}buildFloodlights(){const e=new rs({color:8095124}),t=(()=>{const a=document.createElement("canvas");a.width=128,a.height=128;const l=a.getContext("2d"),c=l.createRadialGradient(64,64,0,64,64,64);return c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.2,"rgba(255,250,235,0.55)"),c.addColorStop(1,"rgba(255,240,210,0)"),l.fillStyle=c,l.fillRect(0,0,128,128),jn(a)})(),n=(()=>{const a=document.createElement("canvas");a.width=128,a.height=64;const l=a.getContext("2d");l.fillStyle="#3b4250",l.fillRect(0,0,128,64);for(let c=0;c<4;c++)for(let h=0;h<8;h++)l.fillStyle="#f8fafc",l.beginPath(),l.arc(8+h*16,8+c*16,6,0,Math.PI*2),l.fill();return jn(a)})();this.floodHeadMat.map=n,this.floodHeadMat.emissiveMap=n;const i=[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75],r=new R,o=[];for(const a of i){this.oval(a,128,r);const l=new $t(.7,1.5,62,8);l.translate(r.x,31,r.z),o.push(l);const c=new ze(new Dn(12,6,.8),this.floodHeadMat);c.position.set(r.x,63,r.z),c.lookAt(0,0,Dt),c.rotateX(-.12),this.scene.add(c);const h=new ko(new Fo({map:t,color:16774885,transparent:!0,depthWrite:!1,blending:jc,fog:!1}));h.position.set(r.x*.985,63,Dt+(r.z-Dt)*.985),h.scale.set(34,34,1),h.visible=!1,this.scene.add(h),this.floodGlows.push(h)}this.scene.add(new ze(Un(o),e))}buildScreens(){const e=new ze(new Dn(30,15.5,1.2),new rs({color:1382431})),t=new ze(new Nn(28,14),new Ct({map:this.scoreTex,fog:!1}));t.position.z=.62;const n=new an;n.add(e,t),n.position.set(-34,33,Dt-112),n.lookAt(0,8,Dt),this.scoreGroup=n,this.scene.add(n)}setPortrait(e){this.scoreGroup&&(this.scoreGroup.position.set(e?0:-34,33,Dt-112),this.scoreGroup.lookAt(0,8,Dt))}updateScoreboard(e,t,n,i=null){const r=n===null?"--":`${n.toFixed(1)}s`,o=i===null?"--":`${i.toFixed(1)} km/h`,a=`${e}|${t}|${r}|${o}`;if(a===this.lastScoreText)return;this.lastScoreText=a;const l=this.scoreCanvas.getContext("2d"),c=512,h=256,u=l.createLinearGradient(0,0,0,h);u.addColorStop(0,"#0b1730"),u.addColorStop(1,"#050a16"),l.fillStyle=u,l.fillRect(0,0,c,h),l.fillStyle="#fbbf24",l.font="bold 34px Arial, sans-serif",l.textAlign="center",l.fillText("HOWZAT! THE UMPIRE'S CALL",c/2,46),l.fillStyle="rgba(255,255,255,0.12)",l.fillRect(24,62,c-48,2),l.textAlign="left",l.font="bold 30px Arial, sans-serif",l.fillStyle="#cbd5e1",l.font="bold 26px Arial, sans-serif",l.fillText("OVER",40,102),l.fillText("LAST BALL",40,144),l.fillText("UMPIRE PTS",40,186),l.fillText("DECISION",40,228),l.textAlign="right",l.font="bold 34px Arial, sans-serif",l.fillStyle="#ffffff",l.fillText(e,c-40,104),l.fillStyle="#fde68a",l.fillText(o,c-40,146),l.fillStyle="#4ade80",l.fillText(String(t),c-40,188),l.fillStyle=n!==null&&n<=2?"#f87171":"#38bdf8",l.fillText(r,c-40,230),this.scoreTex.needsUpdate=!0}buildCrowd(e){this.crowdMesh&&(this.scene.remove(this.crowdMesh),this.crowdMesh.geometry.dispose(),this.crowdMesh.dispose());const t=this.seatSlots,n=Math.min(e,t.length),i=new Nn(.62,1.24);i.translate(0,.5,0);const r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=new ll(i,this.crowdMat,n),c=new xt,h=Go(1234),u=t.length/n,d=new Ie;for(let f=0;f<n;f++){const m=t[Math.floor(f*u+h()*(u-.001))];c.position.set(m.x,m.y,m.z),c.lookAt(0,m.y,Dt);const v=.92+h()*.16;c.scale.set(v,v,v),c.updateMatrix(),l.setMatrixAt(f,c.matrix),r[f]=Math.floor(h()*8),o[f]=h(),a[f]=m.ang;const p=.85+h()*.25;l.setColorAt(f,d.setRGB(p,p,p))}i.setAttribute("aVariant",new sr(r,1)),i.setAttribute("aPhase",new sr(o,1)),i.setAttribute("aAngle",new sr(a,1)),l.instanceMatrix.needsUpdate=!0,l.frustumCulled=!1,this.crowdMesh=l,this.scene.add(l)}triggerCrowdSurge(e){this.crowdSurgeStart=e,this.crowdSurgeUntil=e+2200}updateCrowd(e){const t=this.crowdMat.uniforms;t.uTime.value=e/1e3;let n=0;if(e<this.crowdSurgeUntil){const r=(e-this.crowdSurgeStart)/(this.crowdSurgeUntil-this.crowdSurgeStart);n=Math.min(1,r*6)*(1-Math.max(0,(r-.6)/.4))}t.uSurge.value=n,e>this.nextWaveAt&&(this.waveStart=e,this.nextWaveAt=e+25e3+e*7.3%2e4);const i=(e-this.waveStart)/9e3;i>=0&&i<=1?(t.uWaveOn.value=Math.min(1,i*8,(1-i)*8),t.uWaveAngle.value=i*Math.PI*2):t.uWaveOn.value=0}buildDustPuff(){for(let e=0;e<14;e++){const t=new ko(this.dustMat);t.scale.setScalar(.1),this.dustSprites.push(t),this.dustGroup.add(t)}this.dustGroup.visible=!1,this.scene.add(this.dustGroup)}triggerDustPuff(e){this.dustGroup.position.set(e.x,.02,e.z),this.dustGroup.visible=!0,this.dustTime=0}dislodgeStumps(e,t,n){const i=[-tt+Ts,0,tt-Ts];let r=0;for(let a=1;a<3;a++)Math.abs(i[a]-e)<Math.abs(i[r]-e)&&(r=a);const o=t<dn*.5?1:.75;for(let a=0;a<3;a++){const l=Math.abs(a-r);this.stumpTiltTarget[a]=n?l===0?.07:0:l===0?.62*o:l===1?.16:.04,this.stumpLean[a]=n?0:(i[a]-e)*1.2}this.strikerBails.forEach((a,l)=>{const c=Math.abs(a.home.x-e)<=Math.abs(this.strikerBails[1-l].home.x-e);n&&!c||(a.flying=!0,a.vel.set((a.home.x-e)*6+(l?.5:-.5),n?1.5:2.3+Math.random()*.5,-(n?1.2:2.6)),a.spin.set(8+Math.random()*6,Math.random()*4,10+Math.random()*8))})}updateStumps(e){for(let t=0;t<3;t++){const n=1-Math.exp(-e*14);this.stumpTilt[t]+=(this.stumpTiltTarget[t]-this.stumpTilt[t])*n,this.strikerStumps[t]?.rotation.set(-this.stumpTilt[t],0,this.stumpLean[t]*this.stumpTilt[t])}for(const t of this.strikerBails)t.flying&&(t.vel.y-=9.81*e,t.mesh.position.addScaledVector(t.vel,e),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.y+=t.spin.y*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.position.y<=.012&&(t.mesh.position.y=.012,t.vel.multiplyScalar(.35),t.vel.y=Math.abs(t.vel.y)*.25,t.spin.multiplyScalar(.4),t.vel.lengthSq()<.02&&(t.flying=!1,t.mesh.rotation.set(0,t.mesh.rotation.y,Math.PI/2*0))))}resetStumps(){for(let e=0;e<3;e++)this.stumpTilt[e]=this.stumpTiltTarget[e]=0,this.stumpLean[e]=0,this.strikerStumps[e]?.rotation.set(0,0,0);for(const e of this.strikerBails)e.flying=!1,e.mesh.position.copy(e.home),e.mesh.rotation.set(0,0,0)}showPitchMark(e){this.pitchMark.position.set(e.x,.007,e.z),this.pitchMark.visible=!0}hidePitchMark(){this.pitchMark.visible=!1}updateDust(e){if(this.dustTime<0)return;this.dustTime+=e;const t=.9;if(this.dustTime>t){this.dustGroup.visible=!1,this.dustTime=-1;return}const n=this.dustTime/t;this.dustMat.opacity=.55*(1-n)*Math.min(1,n*8);for(let i=0;i<this.dustSprites.length;i++){const r=i/this.dustSprites.length*Math.PI*2+i*.37,o=(.15+i%3*.08)*Math.sqrt(n)*1.4,a=this.dustSprites[i];a.position.set(Math.cos(r)*o,.05+n*(.18+i%4*.05),Math.sin(r)*o*1.3-n*.25),a.scale.setScalar(.12+n*.38)}}applyEnvironment(e,t,n,i,r=!1){if(this.appliedPitch!==t){const l=this.pitchMesh.material;l.map?.dispose();const c=QS(t);l.map=c,l.roughness=t==="bouncy"?.55:t==="green"?.85:.92,l.needsUpdate=!0,this.appliedPitch=t}if(this.sightscreenMat.color.setHex(n==="test"?16053488:1119256),this.appliedConditions!==e){let l=this.skyTextures[e];l||(l=e1(e),this.skyTextures[e]=l),this.cloudMat.map=l,this.cloudMat.needsUpdate=!0,this.appliedConditions=e}const o=this.skyMat.uniforms,a=this.crowdMat.uniforms;e==="day"?(o.uTop.value.setHex(5932984),o.uHorizon.value.setHex(14016744),o.uSunAmt.value=1,this.cloudMat.opacity=1,this.cloudMat.color.setHex(16777215),this.scene.fog=new _o(14016744,140,420),this.hemiLight.color.setHex(14871282),this.hemiLight.groundColor.setHex(5925714),this.hemiLight.intensity=1.05,this.sunLight.color.setHex(16774374),this.sunLight.intensity=2.5,this.sunLight.position.set(26,42,Dt+24),this.sunLight.castShadow=i,this.sunLight.shadow.radius=2.5,this.fillLight.intensity=0,this.fillLight.castShadow=!1,this.floodHeadMat.emissive.setHex(0),this.floodGlows.forEach(l=>l.visible=!1),this.outfieldMat.roughness=.92,this.outfieldMat.color.setHex(5603404),a.uLight.value=.95,a.uDesat.value=.45):e==="night"?(o.uTop.value.setHex(132107),o.uHorizon.value.setHex(1779008),o.uSunAmt.value=0,this.cloudMat.opacity=1,this.cloudMat.color.setHex(16777215),this.scene.fog=new _o(1317936,150,430),this.hemiLight.color.setHex(12374256),this.hemiLight.groundColor.setHex(2310175),this.hemiLight.intensity=.75,this.sunLight.color.setHex(15857151),this.sunLight.intensity=2.1,this.sunLight.position.set(34,50,Dt+34),this.sunLight.castShadow=i,this.sunLight.shadow.radius=5,this.fillLight.color.setHex(15857151),this.fillLight.intensity=1.5,this.fillLight.position.set(-34,50,Dt-34),this.fillLight.castShadow=i&&r,this.fillLight.shadow.radius=5,this.floodHeadMat.emissive.setHex(16777215),this.floodHeadMat.emissiveIntensity=2.2,this.floodGlows.forEach(l=>l.visible=!0),this.outfieldMat.roughness=.58,this.outfieldMat.color.setHex(4161596),a.uLight.value=.72,a.uDesat.value=.3):(o.uTop.value.setHex(8226708),o.uHorizon.value.setHex(12107977),o.uSunAmt.value=0,this.cloudMat.opacity=1,this.cloudMat.color.setHex(15067115),this.scene.fog=new _o(11844806,110,380),this.hemiLight.color.setHex(15133682),this.hemiLight.groundColor.setHex(5599306),this.hemiLight.intensity=1.7,this.sunLight.color.setHex(15659767),this.sunLight.intensity=.9,this.sunLight.position.set(10,50,Dt+8),this.sunLight.castShadow=i,this.sunLight.shadow.radius=8,this.fillLight.intensity=0,this.fillLight.castShadow=!1,this.floodHeadMat.emissive.setHex(2236962),this.floodGlows.forEach(l=>l.visible=!1),this.outfieldMat.roughness=.95,this.outfieldMat.color.setHex(5076551),a.uLight.value=.82,a.uDesat.value=.45)}}class gl{constructor(e,t,n,i){L(this,"canvas");L(this,"renderer");L(this,"scene");L(this,"camera");L(this,"qualityManager");L(this,"callbacks");L(this,"audio");L(this,"stadium");L(this,"players");L(this,"cameraCtrl");L(this,"replayVis");L(this,"ballMesh");L(this,"rafId",0);L(this,"isPaused",!1);L(this,"isContextLost",!1);L(this,"lastTimeMs",0);L(this,"phase","idle");L(this,"phaseElapsed",0);L(this,"runupDuration",1.6);L(this,"currentSim",null);L(this,"currentParams",null);L(this,"bounceTriggered",!1);L(this,"impactTriggered",!1);L(this,"appealTriggered",!1);L(this,"deadTriggered",!1);L(this,"lastFootstepAt",0);L(this,"replayDuration",2.6);L(this,"onReplayComplete");L(this,"currentConditions","day");L(this,"currentPitch","flat");L(this,"currentFormat","test");L(this,"tmpVec",new R);L(this,"ballTexRed",gl.makeBallTexture("#9e1424","#f3e6c8"));L(this,"ballTexWhite",gl.makeBallTexture("#f4f4ef","#1f2937"));L(this,"overView",!1);L(this,"holdReplayView",!1);L(this,"allowResultOrbit",!1);L(this,"draggingOrbit",!1);L(this,"orbitStarted",!1);L(this,"orbitPointerId",null);L(this,"orbitLastX",0);L(this,"orbitLastY",0);L(this,"orbitDownX",0);L(this,"orbitDownY",0);L(this,"orbitAzimuth",0);L(this,"orbitElevation",.12);L(this,"orbitDist",1);L(this,"orbitTarget",new R(0,1.3,.3));L(this,"handleOrbitPointerDown",e=>{this.phase!=="result"||!this.holdReplayView||!this.allowResultOrbit||this.overView||e.target?.closest("button, input, select, a, .hud-pill, .hud-top-actions, .bottom-actions")||(this.draggingOrbit=!0,this.orbitPointerId=e.pointerId,this.orbitDownX=e.clientX,this.orbitDownY=e.clientY,this.orbitLastX=e.clientX,this.orbitLastY=e.clientY)});L(this,"handleOrbitPointerMove",e=>{if(!this.draggingOrbit||e.pointerId!==this.orbitPointerId)return;if(this.phase!=="result"||!this.holdReplayView||!this.allowResultOrbit){this.draggingOrbit=!1,this.orbitPointerId=null;return}const t=e.clientX-this.orbitLastX,n=e.clientY-this.orbitLastY;this.orbitLastX=e.clientX,this.orbitLastY=e.clientY,this.orbitAzimuth-=t*.008,this.orbitElevation=Math.max(.04,Math.min(.72,this.orbitElevation+n*.005)),!this.orbitStarted&&Math.hypot(e.clientX-this.orbitDownX,e.clientY-this.orbitDownY)>4&&(this.orbitStarted=!0,this.callbacks.onResultOrbitStart?.())});L(this,"handleOrbitPointerUp",e=>{e.pointerId===this.orbitPointerId&&(this.draggingOrbit=!1,this.orbitPointerId=null)});L(this,"stumpsHit",!1);L(this,"replayVerdict",null);L(this,"bowlerFade",1);L(this,"tmpA",new R);L(this,"tmpB",new R);L(this,"loop",e=>{if(this.rafId=requestAnimationFrame(this.loop),this.isPaused||this.isContextLost||this.debugHold)return;const t=Math.min(.05,Math.max(1e-4,(e-this.lastTimeMs)/1e3));this.lastTimeMs=e,this.qualityManager.recordFrame(e),this.callbacks.onFpsUpdate(this.qualityManager.getFps(),this.qualityManager.getConfig().tier),this.update(t,e),this.renderer.render(this.scene,this.camera)});L(this,"handleResize",()=>{const e=window.innerWidth,t=window.innerHeight;if(e===0||t===0)return;const n=e/t;this.cameraCtrl?.setPortrait(n<1),this.stadium?.setPortrait(n<1),this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)});L(this,"handleVisibility",()=>{this.isPaused=document.hidden,this.isPaused||(this.lastTimeMs=performance.now())});L(this,"handleContextLost",e=>{e.preventDefault(),this.isContextLost=!0,this.callbacks.onContextLost(!0)});L(this,"handleContextRestored",()=>{this.isContextLost=!1,this.lastTimeMs=performance.now(),this.callbacks.onContextLost(!1)});L(this,"debugHold",!1);L(this,"debugCam",null);this.canvas=e,this.qualityManager=t,this.callbacks=n,this.audio=i,this.scene=new pb,this.camera=new on(46,1,.08,1100),this.camera.position.set(0,Ka,mo),this.initRenderer(),this.stadium=new o1(this.scene),this.players=new YS(this.scene),this.cameraCtrl=new AM(this.camera,this.players),this.replayVis=new ZS(this.scene),this.buildBall(),this.applyQuality(this.qualityManager.getConfig()),this.applyMatchEnvironment("day","flat","test"),this.handleResize(),window.addEventListener("resize",this.handleResize),window.addEventListener("orientationchange",this.handleResize),window.addEventListener("pointerdown",this.handleOrbitPointerDown),window.addEventListener("pointermove",this.handleOrbitPointerMove),window.addEventListener("pointerup",this.handleOrbitPointerUp),window.addEventListener("pointercancel",this.handleOrbitPointerUp),document.addEventListener("visibilitychange",this.handleVisibility),this.canvas.addEventListener("webglcontextlost",this.handleContextLost,!1),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored,!1),this.lastTimeMs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}initRenderer(){const e=this.qualityManager.getConfig();try{this.renderer=new zd({canvas:this.canvas,antialias:e.antialias,powerPreference:"high-performance"})}catch{this.renderer=new zd({canvas:this.canvas,antialias:!1})}this.renderer.outputColorSpace=Pt,this.renderer.toneMapping=Jf,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=e.shadowsEnabled,this.renderer.shadowMap.type=Yc}applyQuality(e){const t=Math.min(window.devicePixelRatio||1,e.dprCap);this.renderer.setPixelRatio(t),this.renderer.shadowMap.enabled=e.shadowsEnabled,this.renderer.shadowMap.type=e.tier==="high"?Yc:su,this.stadium?.setShadowMapSize(e.shadowMapSize),this.stadium?.buildCrowd(Math.round(18e3*e.crowdMultiplier)),this.stadium?.applyEnvironment(this.currentConditions,this.currentPitch,this.currentFormat,e.shadowsEnabled,e.tier==="high"),this.players?.setShadowQuality(e.shadowsEnabled),this.scene.traverse(n=>{const i=n.material;Array.isArray(i)?i.forEach(r=>r.needsUpdate=!0):i&&(i.needsUpdate=!0)}),this.handleResize()}applyMatchEnvironment(e,t,n){this.currentConditions=e,this.currentPitch=t,this.currentFormat=n;const i=this.qualityManager.getConfig();if(this.stadium.applyEnvironment(e,t,n,i.shadowsEnabled,i.tier==="high"),this.players.applyFormat(n),this.ballMesh){const r=this.ballMesh.material;r.map=n==="test"?this.ballTexRed:this.ballTexWhite,r.needsUpdate=!0}}setCameraView(e){this.holdReplayView=!1,this.resetOrbitDrag(),this.cameraCtrl.setView(e),this.players.setKeeperVisible(e!=="keeper")}setResultOrbitEnabled(e){this.allowResultOrbit=e,e||this.resetOrbitDrag()}updateScoreboard(e,t,n,i=null){this.stadium.updateScoreboard(e,t,n,i)}getCameraView(){return this.cameraCtrl.getView()}static makeBallTexture(e,t){const n=document.createElement("canvas");n.width=128,n.height=64;const i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,128,64),i.fillStyle="rgba(0,0,0,0.18)",i.fillRect(0,29,128,6),i.fillStyle=t;for(let o=0;o<128;o+=4)i.fillRect(o,28,2,2),i.fillRect(o+1,34,2,2);i.strokeStyle="rgba(0,0,0,0.15)",i.beginPath(),i.moveTo(32,0),i.lineTo(32,64),i.moveTo(96,0),i.lineTo(96,64),i.stroke();const r=new Pr(n);return r.colorSpace=Pt,r}buildBall(){const e=new zt(st,20,14),t=new at({map:this.ballTexRed,roughness:.32,metalness:.05});this.ballMesh=new ze(e,t),this.ballMesh.castShadow=!0,this.ballMesh.visible=!1,this.scene.add(this.ballMesh)}startDelivery(e,t){this.replayVis.hide(),this.currentParams=e,this.currentSim=t,this.phase="runup",this.phaseElapsed=0,this.runupDuration=e.bowler.isSpinner?1.6:2.6,this.bounceTriggered=!1,this.impactTriggered=!1,this.appealTriggered=!1,this.deadTriggered=!1,this.lastFootstepAt=0,this.ballMesh.visible=!0,this.stadium.hidePitchMark(),this.stadium.resetStumps(),this.holdReplayView=!1,this.overView=!1,this.resetOrbitDrag(),this.applyMatchEnvironment(e.conditions,e.pitch,e.format),this.players.resetForDelivery(e,t,this.runupDuration),this.players.setKeeperVisible(this.cameraCtrl.getView()!=="keeper")}showOverSummary(e){this.overView=!0,this.replayVis.showOver(e,this.currentParams?.batsmanHand??"right"),this.ballMesh.visible=!1,this.players.setEveryoneVisible(!1),this.stadium.resetStumps();const t=this.camera.aspect<1;this.camera.fov=t?46:22,this.camera.updateProjectionMatrix(),this.camera.position.set(0,t?4:3.4,mo+(t?3.5:4)),this.camera.lookAt(0,t?.6:1.05,7.5)}abortToIdle(){this.clearOverSummary(),this.phase="idle",this.onReplayComplete=void 0,this.replayVis.hide(),this.ballMesh.visible=!1,this.holdReplayView=!1,this.players.setBatsmanOpacity(1)}clearOverSummary(){this.overView&&(this.overView=!1,this.replayVis.hide(),this.players.setEveryoneVisible(!0),this.holdReplayView=!1)}setPhase(e){this.phase=e}setPaused(e){this.isPaused=e,e||(this.lastTimeMs=performance.now())}startReplay(e,t){if(!this.currentSim||!this.currentParams){t();return}this.phase="replay",this.phaseElapsed=0,this.onReplayComplete=t,this.ballMesh.visible=!0,this.players.setKeeperVisible(!0),this.players.clearAppeal();const n=e.missesBody?"wide":"lbw";this.cameraCtrl.setReplayMode(n),this.replayVis.show(this.currentSim,e,this.currentParams.batsmanHand),this.replayVerdict=e,this.stumpsHit=!1,this.stadium.resetStumps(),this.replayDuration=Math.max(2,this.replayVis.endTime/.4+1.1),this.players.setBatsmanOpacity(n==="lbw"?.35:1)}sampleTrajectory(e,t,n){if(e.length===0)return;if(t<=e[0].t){n.set(e[0].pos.x,e[0].pos.y,e[0].pos.z);return}const i=e[e.length-1];if(t>=i.t){n.set(i.pos.x,i.pos.y,i.pos.z);return}let r=0,o=e.length-1;for(;o-r>1;){const h=r+o>>1;e[h].t<=t?r=h:o=h}const a=e[r],l=e[o],c=(t-a.t)/Math.max(1e-6,l.t-a.t);n.set(a.pos.x+c*(l.pos.x-a.pos.x),a.pos.y+c*(l.pos.y-a.pos.y),a.pos.z+c*(l.pos.z-a.pos.z))}update(e,t){if(this.phaseElapsed+=e,this.stadium.updateCrowd(t),this.stadium.updateDust(e),this.stadium.updateStumps(e),this.phase==="replay"&&this.currentSim){const i=Math.min(this.replayVis.endTime,this.phaseElapsed*.4);if(i<=this.currentSim.impactTime?this.sampleTrajectory(this.currentSim.samples,i,this.tmpVec):this.sampleTrajectory(this.currentSim.predictedSamples,i,this.tmpVec),this.ballMesh.position.copy(this.tmpVec),this.replayVis.setProgress(i,this.tmpVec.z),!this.stumpsHit&&this.replayVerdict&&!this.replayVerdict.missesBody&&i>=this.replayVis.endTime-.001&&this.replayVerdict.wickets!=="missing"&&(this.stumpsHit=!0,this.stadium.dislodgeStumps(this.currentSim.stumpsPos.x,this.currentSim.stumpsPos.y,this.replayVerdict.wickets==="umpires_call"),this.audio.playStumpsHit()),this.players.update(i),this.cameraCtrl.update(t,!0,Math.min(1,this.phaseElapsed*.4/Math.max(.1,this.replayVis.endTime)),e),this.updateBowlerClearance(e),this.phaseElapsed>=this.replayDuration){this.phase="result",this.holdReplayView=!0,this.initResultOrbit();const r=this.onReplayComplete;this.onReplayComplete=void 0,r?.()}return}if(this.phase==="runup"&&this.currentParams){const i=Math.min(1,this.phaseElapsed/this.runupDuration);this.players.update(this.phaseElapsed-this.runupDuration),this.players.getBallInHand(this.tmpVec),this.ballMesh.position.copy(this.tmpVec);const r=this.currentParams.bowler.isSpinner?.28:.24-i*.08;if(this.phaseElapsed-this.lastFootstepAt>=r&&(this.lastFootstepAt=this.phaseElapsed,this.audio.playFootstep(!0)),i>=1){this.phase="delivery",this.phaseElapsed=0,this.ballMesh.visible=!0;const o=this.currentParams.releaseVel;this.audio.playRelease(this.currentParams.bowler.isSpinner,Math.hypot(o.x,o.y,o.z)*3.6)}}else if((this.phase==="delivery"||this.phase==="appeal"||this.phase==="decision")&&this.currentSim&&this.currentParams){const i=this.phaseElapsed;if(this.sampleTrajectory(this.currentSim.samples,i,this.tmpVec),this.ballMesh.position.copy(this.tmpVec),this.ballMesh.rotation.x-=e*(this.currentParams.spinRpm/60)*2,this.players.update(i),!this.bounceTriggered&&this.currentSim.bounceTime!==null&&this.currentSim.bouncePos!==null&&i>=this.currentSim.bounceTime){this.bounceTriggered=!0;const r=this.currentParams.releaseVel;this.audio.playPitchBounce(this.currentParams.pitch,Math.hypot(r.x,r.y,r.z)*3.6),this.stadium.showPitchMark(this.currentSim.bouncePos),this.currentParams.pitch==="dusty"&&this.stadium.triggerDustPuff(this.currentSim.bouncePos)}!this.impactTriggered&&i>=this.currentSim.impactTime&&(this.impactTriggered=!0,this.currentParams.missesBody||this.audio.playPadImpact(this.currentParams.hasEdge,this.currentParams.difficulty==="easy")),!this.appealTriggered&&i>=this.currentSim.impactTime+.15&&(this.appealTriggered=!0,this.phase="appeal",this.players.triggerAppeal(i,this.currentParams.appealIntensity),this.stadium.triggerCrowdSurge(t),this.audio.playHowzat(),this.callbacks.onAppeal(this.currentParams.appealIntensity)),!this.deadTriggered&&i>=this.currentSim.ballDeadTime&&(this.deadTriggered=!0,this.phase="decision",this.callbacks.onBallDead())}if(!this.overView){if(this.phase==="result"&&this.holdReplayView){if(this.allowResultOrbit&&this.orbitStarted){const i=Math.cos(this.orbitElevation)*this.orbitDist;this.camera.position.set(this.orbitTarget.x+Math.sin(this.orbitAzimuth)*i,this.orbitTarget.y+Math.sin(this.orbitElevation)*this.orbitDist,this.orbitTarget.z+Math.cos(this.orbitAzimuth)*i),this.camera.lookAt(this.orbitTarget)}return}this.cameraCtrl.update(t,!1,0,e),this.updateBowlerClearance(e)}}initResultOrbit(){const e=this.replayVerdict?.missesBody??!1;this.orbitTarget.set(0,e?.65:1.3,e?.2:.3);const t=this.camera.position.x-this.orbitTarget.x,n=this.camera.position.y-this.orbitTarget.y,i=this.camera.position.z-this.orbitTarget.z,r=Math.max(.5,Math.hypot(t,i));this.orbitDist=Math.max(1,Math.hypot(r,n)),this.orbitAzimuth=Math.atan2(t,i),this.orbitElevation=Math.max(.04,Math.min(.72,Math.atan2(n,r))),this.orbitStarted=!1,this.draggingOrbit=!1,this.orbitPointerId=null}resetOrbitDrag(){this.draggingOrbit=!1,this.orbitStarted=!1,this.orbitPointerId=null}updateBowlerClearance(e){let t=1;if((this.phase==="replay"||this.cameraCtrl.getView()==="fpv")&&this.players.bowlerVisible&&this.currentParams){const r=this.camera.position,o=this.players.getStrikerCentre(this.tmpA).sub(r),a=this.players.getBowlerChest(this.tmpB).sub(r),l=o.length(),c=a.length();if(c<1.2)t=.25;else if(c<l-1){const h=o.angleTo(a);h<.2&&(t=.3+.7*Math.max(0,(h-.1)/.1))}}const i=1-Math.exp(-e*10);this.bowlerFade+=(t-this.bowlerFade)*i,this.players.setBowlerOpacity(this.bowlerFade>.98?1:this.bowlerFade)}debugPause(e){this.debugHold=e,this.lastTimeMs=performance.now()}debugStep(e){const t=Math.max(1,Math.round(e*60));let n=performance.now();for(let i=0;i<t;i++)n+=1e3/60,this.update(1/60,n);if(this.debugCam){const i=this.debugCam;this.camera.position.set(i[0],i[1],i[2]),this.camera.lookAt(i[3],i[4],i[5]),this.camera.fov=i[6]??40,this.camera.updateProjectionMatrix(),this.players.setKeeperVisible(!0)}this.renderer.render(this.scene,this.camera)}debugCamera(e){this.debugCam=e}debugInfo(){const e=this.renderer.info;return{calls:e.render.calls,triangles:e.render.triangles,textures:e.memory.textures,geometries:e.memory.geometries,phase:this.phase}}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),window.removeEventListener("orientationchange",this.handleResize),document.removeEventListener("visibilitychange",this.handleVisibility),this.canvas.removeEventListener("webglcontextlost",this.handleContextLost),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.renderer.dispose()}}const a1={low:{tier:"low",dprCap:1.15,shadowsEnabled:!1,shadowMapSize:512,antialias:!0,crowdMultiplier:.25,postProcessing:!1},medium:{tier:"medium",dprCap:1.65,shadowsEnabled:!0,shadowMapSize:1024,antialias:!0,crowdMultiplier:.7,postProcessing:!1},high:{tier:"high",dprCap:2,shadowsEnabled:!0,shadowMapSize:2048,antialias:!0,crowdMultiplier:1,postProcessing:!0}};class l1{constructor(e="auto",t){L(this,"setting","auto");L(this,"activeTier");L(this,"onTierChange");L(this,"frameCount",0);L(this,"lastSampleTime",0);L(this,"currentFps",60);L(this,"lowFpsSeconds",0);this.setting=e,this.onTierChange=t,this.activeTier=e==="auto"?this.detectInitialTier():e}detectInitialTier(){if(typeof navigator>"u")return"high";const e=navigator.userAgent,t=/Android/i.test(e),n=/iPhone|iPad|iPod/i.test(e),i=navigator.hardwareConcurrency||4,r=typeof window<"u"&&window.devicePixelRatio||1;return t||n?i>=8&&r>=2.5||n&&i>=6&&r>=3?"high":t||i>=4?"medium":"low":i>=4?"high":"medium"}setSetting(e){this.setting=e;const t=e==="auto"?this.detectInitialTier():e;t!==this.activeTier&&(this.activeTier=t,this.lowFpsSeconds=0,this.onTierChange?.(this.getConfig()))}getSetting(){return this.setting}getConfig(){return a1[this.activeTier]}getFps(){return this.currentFps}recordFrame(e){if(this.lastSampleTime===0){this.lastSampleTime=e;return}this.frameCount++;const t=e-this.lastSampleTime;t>=1e3&&(this.currentFps=Math.round(this.frameCount*1e3/t),this.frameCount=0,this.lastSampleTime=e,this.setting==="auto"&&(this.currentFps<35?(this.lowFpsSeconds++,this.lowFpsSeconds>=3&&(this.stepDown(),this.lowFpsSeconds=0)):this.lowFpsSeconds=0))}stepDown(){this.activeTier==="high"?(this.activeTier="medium",this.onTierChange?.(this.getConfig())):this.activeTier==="medium"&&(this.activeTier="low",this.onTierChange?.(this.getConfig()))}}const c1="modulepreload",h1=function(s){return"/"+s},Uf={},Tu=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=o(t.map(c=>{if(c=h1(c),c in Uf)return;Uf[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":c1,h||(d.as="script"),d.crossOrigin="",d.href=c,l&&d.setAttribute("nonce",l),document.head.appendChild(d),h)return new Promise((f,m)=>{d.addEventListener("load",f),d.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};/*! Capacitor: https://capacitorjs.com/ - MIT License */const u1=s=>{const e=new Map;e.set("web",{name:"web"});const t=s.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},n=(r,o)=>{t.platforms.set(r,o)},i=r=>{t.platforms.has(r)&&(t.currentPlatform=t.platforms.get(r))};return t.addPlatform=n,t.setPlatform=i,t},d1=s=>s.CapacitorPlatforms=u1(s),om=d1(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});om.addPlatform;om.setPlatform;var br;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(br||(br={}));class $c extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}}const f1=s=>{var e,t;return s?.androidBridge?"android":!((t=(e=s?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},p1=s=>{var e,t,n,i,r;const o=s.CapacitorCustomPlatform||null,a=s.Capacitor||{},l=a.Plugins=a.Plugins||{},c=s.CapacitorPlatforms,h=()=>o!==null?o.name:f1(s),u=((e=c?.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||h,d=()=>u()!=="web",f=((t=c?.currentPlatform)===null||t===void 0?void 0:t.isNativePlatform)||d,m=w=>{const C=_.get(w);return!!(C?.platforms.has(u())||g(w))},v=((n=c?.currentPlatform)===null||n===void 0?void 0:n.isPluginAvailable)||m,p=w=>{var C;return(C=a.PluginHeaders)===null||C===void 0?void 0:C.find(S=>S.name===w)},g=((i=c?.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||p,y=w=>s.console.error(w),x=(w,C,S)=>Promise.reject(`${S} does not have an implementation of "${C}".`),_=new Map,A=(w,C={})=>{const S=_.get(w);if(S)return console.warn(`Capacitor plugin "${w}" already registered. Cannot register plugins twice.`),S.proxy;const M=u(),D=g(w);let O;const U=async()=>(!O&&M in C?O=typeof C[M]=="function"?O=await C[M]():O=C[M]:o!==null&&!O&&"web"in C&&(O=typeof C.web=="function"?O=await C.web():O=C.web),O),k=(Q,se)=>{var be,He;if(D){const K=D?.methods.find(Z=>se===Z.name);if(K)return K.rtype==="promise"?Z=>a.nativePromise(w,se.toString(),Z):(Z,xe)=>a.nativeCallback(w,se.toString(),Z,xe);if(Q)return(be=Q[se])===null||be===void 0?void 0:be.bind(Q)}else{if(Q)return(He=Q[se])===null||He===void 0?void 0:He.bind(Q);throw new $c(`"${w}" plugin is not implemented on ${M}`,br.Unimplemented)}},$=Q=>{let se;const be=(...He)=>{const K=U().then(Z=>{const xe=k(Z,Q);if(xe){const he=xe(...He);return se=he?.remove,he}else throw new $c(`"${w}.${Q}()" is not implemented on ${M}`,br.Unimplemented)});return Q==="addListener"&&(K.remove=async()=>se()),K};return be.toString=()=>`${Q.toString()}() { [capacitor code] }`,Object.defineProperty(be,"name",{value:Q,writable:!1,configurable:!1}),be},V=$("addListener"),J=$("removeListener"),W=(Q,se)=>{const be=V({eventName:Q},se),He=async()=>{const Z=await be;J({eventName:Q,callbackId:Z},se)},K=new Promise(Z=>be.then(()=>Z({remove:He})));return K.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await He()},K},oe=new Proxy({},{get(Q,se){switch(se){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return D?W:V;case"removeListener":return J;default:return $(se)}}});return l[w]=oe,_.set(w,{name:w,proxy:oe,platforms:new Set([...Object.keys(C),...D?[M]:[]])}),oe},b=((r=c?.currentPlatform)===null||r===void 0?void 0:r.registerPlugin)||A;return a.convertFileSrc||(a.convertFileSrc=w=>w),a.getPlatform=u,a.handleError=y,a.isNativePlatform=f,a.isPluginAvailable=v,a.pluginMethodNoop=x,a.registerPlugin=b,a.Exception=$c,a.DEBUG=!!a.DEBUG,a.isLoggingEnabled=!!a.isLoggingEnabled,a.platform=a.getPlatform(),a.isNative=a.isNativePlatform(),a},m1=s=>s.Capacitor=p1(s),Qn=m1(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ur=Qn.registerPlugin;Qn.Plugins;class am{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e);const o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){const i=this.listeners[e];if(!i){if(n){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}i.forEach(r=>r(t))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:n=>{this.notifyListeners(t,n)}}}unimplemented(e="not implemented"){return new Qn.Exception(e,br.Unimplemented)}unavailable(e="not available"){return new Qn.Exception(e,br.Unavailable)}async removeListener(e,t){const n=this.listeners[e];if(!n)return;const i=n.indexOf(t);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(n=>{this.notifyListeners(e,n)}))}}const Of=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ff=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class g1 extends am{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(n=>{if(n.length<=0)return;let[i,r]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Ff(i).trim(),r=Ff(r).trim(),t[i]=r}),t}async setCookie(e){try{const t=Of(e.key),n=Of(e.value),i=`; expires=${(e.expires||"").replace("expires=","")}`,r=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${n||""}${i}; path=${r}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Ur("CapacitorCookies",{web:()=>new g1});const v1=async s=>new Promise((e,t)=>{const n=new FileReader;n.onload=()=>{const i=n.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>t(i),n.readAsDataURL(s)}),_1=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,r,o)=>(i[r]=s[e[o]],i),{})},x1=(s,e=!0)=>s?Object.entries(s).reduce((n,i)=>{const[r,o]=i;let a,l;return Array.isArray(o)?(l="",o.forEach(c=>{a=e?encodeURIComponent(c):c,l+=`${r}=${a}&`}),l.slice(0,-1)):(a=e?encodeURIComponent(o):o,l=`${r}=${a}`),`${n}&${l}`},"").substr(1):null,y1=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),i=_1(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[o,a]of Object.entries(s.data||{}))r.set(o,a);t.body=r.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const r=new FormData;if(s.data instanceof FormData)s.data.forEach((a,l)=>{r.append(l,a)});else for(const a of Object.keys(s.data))r.append(a,s.data[a]);t.body=r;const o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class b1 extends am{async request(e){const t=y1(e,e.webFetchExtra),n=x1(e.params,e.shouldEncodeUrlParams),i=n?`${e.url}?${n}`:e.url,r=await fetch(i,t),o=r.headers.get("content-type")||"";let{responseType:a="text"}=r.ok?e:{};o.includes("application/json")&&(a="json");let l,c;switch(a){case"arraybuffer":case"blob":c=await r.blob(),l=await v1(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const h={};return r.headers.forEach((u,d)=>{h[d]=u}),{data:l,headers:h,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Ur("CapacitorHttp",{web:()=>new b1});const Kc=Ur("App",{web:()=>Tu(()=>import("./web-BXsWWrpj.js"),[]).then(s=>new s.AppWeb)});var kf;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(kf||(kf={}));var Bf;(function(s){s.None="NONE",s.Slide="SLIDE",s.Fade="FADE"})(Bf||(Bf={}));const zf=Ur("StatusBar"),Hf=Ur("KeepAwake",{web:()=>Tu(()=>import("./web-DDG1UYe-.js"),[]).then(s=>new s.KeepAwakeWeb)});class vl{static isNative(){return Qn.isNativePlatform()}static async init(e){if(this.isNative()){try{await zf.hide()}catch{}await Kc.addListener("backButton",()=>{e.onBackButton()}),await Kc.addListener("appStateChange",({isActive:t})=>{t?(zf.hide().catch(()=>{}),e.onResume()):e.onPause()})}}static async setKeepAwake(e){if(this.isNative())try{e?await Hf.keepAwake():await Hf.allowSleep()}catch{}}static async exitApp(){this.isNative()&&await Kc.exitApp()}}const Eu=Ur("Preferences",{web:()=>Tu(()=>import("./web-CmOvVx6t.js"),[]).then(s=>new s.PreferencesWeb)}),M1={},Au="howzat_jwt",lm=(M1?.VITE_API_BASE_URL||"").replace(/\/+$/,"");let Eo=null;function S1(){return lm}async function cm(){if(!Qn.isNativePlatform())return null;if(Eo)return Eo;const{value:s}=await Eu.get({key:Au});return Eo=s,s}async function Vf(s){!Qn.isNativePlatform()||!s||(Eo=s,await Eu.set({key:Au,value:s}))}async function w1(){Eo=null,Qn.isNativePlatform()&&await Eu.remove({key:Au})}async function ti(s,e){const t={"Content-Type":"application/json",...e?.headers||{}};if(Qn.isNativePlatform()){const r=await cm();r&&(t.Authorization=`Bearer ${r}`)}let n;try{n=await fetch(`${lm}${s}`,{credentials:Qn.isNativePlatform()?"omit":"include",...e,headers:t})}catch{throw new Error("Can't reach the HOWZAT server. Check your connection, or play as Guest.")}const i=await n.json().catch(()=>null);if(i===null&&!n.ok)throw new Error("Can't reach the HOWZAT server. Make sure it is running (npm run dev:server), or play as Guest.");if(!n.ok)throw new Error(i.error||`Request failed (${n.status})`);return i??{}}const un={me:()=>ti("/api/auth/me"),login:async(s,e)=>{const t=await ti("/api/auth/login",{method:"POST",body:JSON.stringify({email:s,password:e})});return await Vf(t.token),t},signup:async(s,e)=>{const t=await ti("/api/auth/signup",{method:"POST",body:JSON.stringify({email:s,password:e})});return await Vf(t.token),t},logout:async()=>(await w1(),ti("/api/auth/logout",{method:"POST"})),getCareer:()=>ti("/api/career"),saveCareer:s=>ti("/api/career",{method:"PUT",body:JSON.stringify(s)}),getStats:()=>ti("/api/stats"),recordBallStat:s=>ti("/api/stats/ball",{method:"POST",body:JSON.stringify(s)}),submitStreak:s=>ti("/api/stats/streak",{method:"POST",body:JSON.stringify(s)}),getStreakLeaderboard:(s="daily",e="green")=>ti(`/api/stats/leaderboard?period=${s}&pitch=${encodeURIComponent(e)}`)};class T1{constructor(e){L(this,"ws",null);L(this,"onMessage");this.onMessage=e}async connect(){let e;if(Qn.isNativePlatform()){const n=S1().replace(/^https:\/\//i,"wss://").replace(/^http:\/\//i,"ws://"),i=await cm();e=`${n}/ws${i?`?token=${encodeURIComponent(i)}`:""}`}else e=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws`;return new Promise((t,n)=>{this.ws=new WebSocket(e),this.ws.onopen=()=>t(),this.ws.onerror=()=>n(new Error("WebSocket connection failed")),this.ws.onmessage=i=>{try{this.onMessage(JSON.parse(i.data))}catch{}},this.ws.onclose=()=>{this.onMessage({type:"disconnected"})}})}isConnected(){return this.ws!==null&&this.ws.readyState===WebSocket.OPEN}send(e){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}joinRandom(e){this.send({type:"join_random",playerName:e})}cancelRandom(){this.send({type:"cancel_random"})}createRoom(e,t,n){this.send({type:"create_room",settings:e,playerName:t,code:n})}joinRoom(e,t){this.send({type:"join_room",code:e,playerName:t})}startRoom(){this.send({type:"start_room"})}rematch(){this.send({type:"rematch"})}sendDecision(e,t,n){this.send({type:"decision",ballIndex:e,decision:t,decisionTime:n})}sendReadyNext(e){this.send({type:"ready_next",ballIndex:e})}close(){this.ws?.close(),this.ws=null}}function Xa(s){return s.toUpperCase().replace(/\s/g,"")}class E1{constructor(e,t){L(this,"el");L(this,"callbacks");L(this,"user",null);L(this,"isGuest",!1);L(this,"screen","auth");L(this,"errorMsg","");L(this,"careerSave",null);L(this,"stats",null);L(this,"appSettings");L(this,"mpClient",null);L(this,"mpMyId","");L(this,"mpQueueStatus","");L(this,"mpRoomCode","");L(this,"mpHostId","");L(this,"mpPlayers",[]);L(this,"mpError","");L(this,"mpPlayerName","");L(this,"mpStep","choice");L(this,"mpRandomStartAt",null);L(this,"mpRandomTimer",0);this.callbacks=e,this.appSettings=t,this.el=document.createElement("div"),this.el.id="menu-overlay",document.getElementById("app").appendChild(this.el),this.checkSession()}async checkSession(){try{const e=await un.me();this.user=e.user,this.isGuest=!1,this.careerSave=await un.getCareer(),this.screen="home"}catch{this.isGuest=!0,this.screen="home"}this.render()}show(e){e&&(this.screen=e),this.el.classList.remove("hidden"),this.render()}hide(){this.clearRandomCountdown(),this.el.classList.add("hidden")}clearRandomCountdown(){window.clearInterval(this.mpRandomTimer),this.mpRandomTimer=0,this.mpRandomStartAt=null}isVisible(){return!this.el.classList.contains("hidden")}handleBack(){return this.screen==="signup"?(this.screen="auth",this.render(),!0):this.screen==="auth"?(this.screen="home",this.render(),!0):["quickplay","career","stats","settings","multiplayer","leaderboard"].includes(this.screen)?(this.screen="home",this.render(),!0):!1}getUser(){return this.user}getMpMyId(){return this.mpMyId}getCareerSave(){return this.careerSave}setCareerSave(e){this.careerSave=e}render(){this.screen==="auth"?this.renderAuth():this.screen==="signup"?this.renderSignup():this.screen==="home"?this.renderHome():this.screen==="quickplay"?this.renderQuickPlay():this.screen==="career"?this.renderCareer():this.screen==="stats"?this.renderStats():this.screen==="settings"?this.renderSettings():this.screen==="multiplayer"?this.renderMultiplayer():this.screen==="leaderboard"&&this.renderLeaderboard()}renderAuth(){this.el.innerHTML=`
      <div class="menu-card">
        <h1 class="menu-title">HOWZAT! The Umpire's Call</h1>
        <p class="menu-sub">You are the on-field umpire. ${Co} seconds to judge every LBW.</p>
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
        <button class="menu-btn secondary" id="btn-auth-back">Back</button>
      </div>
    `,document.getElementById("login-form")?.addEventListener("submit",async e=>{e.preventDefault(),this.errorMsg="";const t=document.getElementById("login-email").value,n=document.getElementById("login-pw").value;try{const i=await un.login(t,n);this.user=i.user,this.isGuest=!1,this.careerSave=await un.getCareer(),this.screen="home",this.render()}catch(i){this.errorMsg=i.message,this.render()}}),document.getElementById("btn-go-signup")?.addEventListener("click",()=>{this.errorMsg="",this.screen="signup",this.render()}),document.getElementById("btn-auth-back")?.addEventListener("click",()=>{this.errorMsg="",this.screen="home",this.render()})}renderSignup(){this.el.innerHTML=`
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
    `,document.getElementById("signup-form")?.addEventListener("submit",async e=>{e.preventDefault(),this.errorMsg="";const t=document.getElementById("su-email").value,n=document.getElementById("su-pw").value;try{const i=await un.signup(t,n);this.user=i.user,this.isGuest=!1,this.careerSave=await un.getCareer(),this.screen="home",this.render()}catch(i){this.errorMsg=i.message,this.render()}}),document.getElementById("btn-back-auth")?.addEventListener("click",()=>{this.errorMsg="",this.screen="auth",this.render()})}renderHome(){if(!this.user){this.el.innerHTML=`
        <div class="menu-card">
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
          <div class="welcome-actions">
            <button class="menu-btn success" id="btn-qp">Quick Play</button>
            <button class="menu-btn" id="btn-mp">Multiplayer</button>
          </div>
          <div style="text-align:center;margin-top:12px;">
            <a href="#" id="link-login" style="color:#38bdf8;font-size:13px;font-weight:700;text-decoration:underline;">Login</a>
          </div>
        </div>
      `,document.getElementById("btn-qp")?.addEventListener("click",()=>{this.screen="quickplay",this.render()}),document.getElementById("btn-mp")?.addEventListener("click",()=>{this.screen="multiplayer",this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.mpStep="choice",this.render(),this.ensureMpClient()}),document.getElementById("link-login")?.addEventListener("click",n=>{n.preventDefault(),this.errorMsg="",this.screen="auth",this.render()});return}const e=this.careerSave?.activeMatch,t=e?$a.find(n=>n.id===e.assignmentId):null;this.el.innerHTML=`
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
    `,document.getElementById("btn-resume")?.addEventListener("click",()=>{t&&(this.hide(),this.callbacks.onStartCareerMatch(t,!0))}),document.getElementById("btn-qp")?.addEventListener("click",()=>{this.screen="quickplay",this.render()}),document.getElementById("btn-career")?.addEventListener("click",()=>{this.screen="career",this.render()}),document.getElementById("btn-mp")?.addEventListener("click",()=>{this.screen="multiplayer",this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.mpStep="choice",this.render(),this.ensureMpClient()}),document.getElementById("btn-stats")?.addEventListener("click",async()=>{this.stats=await un.getStats(),this.screen="stats",this.render()}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.screen="settings",this.render()}),document.getElementById("btn-logout")?.addEventListener("click",async()=>{await un.logout(),this.user=null,this.isGuest=!0,this.careerSave=null,this.screen="home",this.render()})}renderQuickPlay(){this.el.innerHTML=`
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
        `,t.disabled=!1,t.style.opacity="1",t.style.cursor="pointer",n&&(n.disabled=!1,n.style.opacity="1",n.style.cursor="pointer"),i&&(i.disabled=!1,i.style.opacity="1",i.style.cursor="pointer"))};e?.addEventListener("change",r),r();const o=document.getElementById("qp-pitch"),a=document.getElementById("qp-pitch-err");o?.addEventListener("change",()=>{o.value&&(a&&(a.style.display="none"),o.style.borderColor="")}),document.getElementById("btn-start-qp")?.addEventListener("click",()=>{const l=document.getElementById("qp-pitch").value;if(!l){a&&(a.style.display="block"),o&&(o.style.borderColor="#ef4444");return}const c=document.getElementById("qp-mode").value==="streak",h=Number(document.getElementById("qp-overs").value),u={conditions:document.getElementById("qp-cond").value,pitch:l,format:document.getElementById("qp-format").value,overs:h===1||h===3||h===5?h:1,difficulty:c?"realistic":document.getElementById("qp-diff").value,camera:document.getElementById("qp-cam").value,callMode:c?"lbw_wides":document.getElementById("qp-calls").value,streakMode:c};this.hide(),this.callbacks.onStartQuickPlay(u)}),document.getElementById("btn-qp-leaderboard")?.addEventListener("click",()=>{this.screen="leaderboard",this.render()}),document.getElementById("btn-qp-mp")?.addEventListener("click",()=>{this.mpError="",this.mpQueueStatus="",this.mpRoomCode="",this.screen="multiplayer",this.render(),this.ensureMpClient()}),document.getElementById("btn-qp-back")?.addEventListener("click",()=>{this.screen="home",this.render()})}renderCareer(){const e=this.careerSave,n=["Club","Domestic","International","Elite Panel"][e?.tierIndex??0]??"Club",i=$a.filter(r=>r.tier===n).map(r=>{const o=e?.completedAssignments.includes(r.id);return`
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
        <p class="menu-sub">Pass threshold: ${Tm[n]}% · Rating: ${e?.umpireRating??1e3}</p>
        ${i}
        <button class="menu-btn secondary" id="btn-car-back">Back</button>
      </div>
    `,document.querySelectorAll("[data-assign]").forEach(r=>{r.addEventListener("click",()=>{const o=r.getAttribute("data-assign"),a=$a.find(l=>l.id===o);a&&(this.hide(),this.callbacks.onStartCareerMatch(a,!1))})}),document.getElementById("btn-car-back")?.addEventListener("click",()=>{this.screen="home",this.render()})}renderStats(){const e=this.stats;if(!e)return;const t=e.ballsJudged?Math.round(e.correctCount/e.ballsJudged*100):0,n=e.outTotal?Math.round(e.outCorrect/e.outTotal*100):0,i=e.notOutTotal?Math.round(e.notOutCorrect/e.notOutTotal*100):0,r=e.ballsJudged?(e.totalDecisionTime/e.ballsJudged).toFixed(2):"0.00",o=a=>Object.entries(a).map(([l,c])=>`${l}: ${c.total?Math.round(c.correct/c.total*100):0}% (${c.total})`).join(" · ")||"No data yet";this.el.innerHTML=`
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
    `,document.getElementById("btn-set-save")?.addEventListener("click",()=>{this.appSettings={masterVol:Number(document.getElementById("set-master").value),crowdVol:Number(document.getElementById("set-crowd").value),sfxVol:Number(document.getElementById("set-sfx").value),muted:document.getElementById("set-mute").checked,quality:document.getElementById("set-qual").value,showFps:document.getElementById("set-fps").checked},this.callbacks.onSettingsChange(this.appSettings),this.screen="home",this.render()})}async ensureMpClient(){if(!this.mpClient?.isConnected()){this.mpClient?.close(),this.mpClient=new T1(e=>{const t=String(e.type??"");if(t==="connected")this.mpMyId=String(e.userId??"");else if(t==="disconnected")this.clearRandomCountdown(),this.mpClient=null;else if(t==="error")this.mpError=String(e.message??"Error"),this.screen==="multiplayer"&&this.render();else if(t==="matchmaking_status")this.mpQueueStatus=`Searching... (${e.playersFound}/${e.maxPlayers??10} players found, max 20s)`,this.screen==="multiplayer"&&this.render();else if(t==="random_match_found"){const n=typeof e.serverNow=="number"?e.serverNow-Date.now():0;this.mpRandomStartAt=typeof e.startAt=="number"?e.startAt-n:Date.now()+5e3;const i=()=>{if(!this.mpRandomStartAt)return;const r=Math.max(0,Math.ceil((this.mpRandomStartAt-Date.now())/1e3));this.mpQueueStatus=`Match found! Match will start in ${r}s...`;const o=document.getElementById("mp-queue-status");o?o.textContent=this.mpQueueStatus:this.screen==="multiplayer"&&this.render()};window.clearInterval(this.mpRandomTimer),i(),this.mpRandomTimer=window.setInterval(i,250)}else if(t==="room_state")if(this.mpRoomCode=String(e.code??""),this.mpHostId=String(e.hostId??""),this.mpPlayers=e.players??[],e.isPrivate&&e.state==="lobby"){const n=typeof e.serverNow=="number"?e.serverNow-Date.now():0;this.hide(),this.callbacks.onEnterMultiplayerLobby(this.mpClient,{code:this.mpRoomCode,hostId:this.mpHostId,myId:this.mpMyId,settings:e.settings,players:this.mpPlayers,soloCloseAt:typeof e.soloCloseAt=="number"?e.soloCloseAt-n:null,autoStartAt:typeof e.autoStartAt=="number"?e.autoStartAt-n:null})}else this.screen==="multiplayer"&&this.render();else if(t==="room_closed")this.mpRoomCode="",this.mpError=String(e.reason??"Room closed."),this.show("multiplayer");else if(t==="match_start"){this.clearRandomCountdown(),this.mpQueueStatus="";const n=e.settings,i=e.players??[],r=!!this.mpRoomCode,o=r?this.mpHostId===this.mpMyId:!1;this.hide(),this.callbacks.onStartMultiplayerMatch(this.mpClient,n,i,r,o)}});try{await this.mpClient.connect()}catch(e){this.mpError=e.message,this.render()}}}renderMultiplayer(){if(this.mpRoomCode){const t=this.mpHostId===this.mpMyId,n=this.mpPlayers.map(i=>`<div class="stat-box" style="margin-bottom:6px;">${i.name} ${i.id===this.mpHostId?"👑":""}</div>`).join("");this.el.innerHTML=`
        <div class="menu-card">
          <h2 class="menu-title">Private Room: ${this.mpRoomCode}</h2>
          <p class="menu-sub">Share this 6-character code (${this.mpPlayers.length}/6 players)</p>
          ${n}
          ${t?'<button class="menu-btn success" id="btn-mp-start">Start Match</button>':'<p class="menu-sub">Waiting for host to start...</p>'}
          <button class="menu-btn secondary" id="btn-mp-leave">Leave Room</button>
        </div>
      `,document.getElementById("btn-mp-start")?.addEventListener("click",()=>this.mpClient?.startRoom()),document.getElementById("btn-mp-leave")?.addEventListener("click",()=>{this.mpClient?.close(),this.mpClient=null,this.mpRoomCode="",this.screen=this.isGuest?"quickplay":"home",this.render()});return}if(this.mpPlayerName||(this.mpPlayerName=this.user?.email.split("@")[0]||localStorage.getItem("howzat_player_name")||""),this.mpStep==="choice"){this.el.innerHTML=`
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
              <li><strong>Decision (${Co.toFixed(1)}s):</strong> &le; ${Po.toFixed(1)}s = <strong>+5 pts</strong> · &gt; ${Po.toFixed(1)}s = <strong>+3 pts</strong> · Wrong/Timeout = 0 pts</li>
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
      `;const t=document.getElementById("mp-join-code");t?.addEventListener("input",()=>{t.value=Xa(t.value)}),document.getElementById("btn-mp-join")?.addEventListener("click",async()=>{this.mpError="";const n=Xa(t?.value??"");if(n.length<4||n.length>10){this.mpError="Enter a 4-10 character room ID.",this.render();return}await this.ensureMpClient(),this.mpClient?.joinRoom(n,this.mpPlayerName)}),document.getElementById("btn-mp-step-back")?.addEventListener("click",()=>{this.mpError="",this.mpStep="choice",this.render()});return}this.el.innerHTML=`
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
    `;const e=document.getElementById("mp-create-code");e?.addEventListener("input",()=>{e.value=Xa(e.value)}),document.getElementById("btn-mp-create")?.addEventListener("click",async()=>{this.mpError="";const t=Xa(e?.value??"");if(t&&!/^[A-Z0-9]{4,10}$/.test(t)){this.mpError="Room ID must be 4-10 letters or numbers.",this.render();return}await this.ensureMpClient();const n={conditions:document.getElementById("mp-cond").value,pitch:document.getElementById("mp-pitch").value,format:document.getElementById("mp-format").value,overs:Number(document.getElementById("mp-overs").value),camera:document.getElementById("mp-cam").value,callMode:document.getElementById("mp-calls").value};this.mpClient?.createRoom(n,this.mpPlayerName,t||void 0)}),document.getElementById("btn-mp-step-back")?.addEventListener("click",()=>{this.mpError="",this.mpClient?.cancelRandom(),this.mpStep="choice",this.render()})}async renderLeaderboard(e="daily",t="green"){const n=["green","dusty","bouncy","flat"],i={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#bfa373"};this.el.innerHTML=`
      <div class="menu-card">
        <h2 class="menu-title">🏆 Top 10 Streaks</h2>
        <div class="lb-seg">
          <button class="lb-seg-btn ${e==="daily"?"active":""}" data-lb="daily">Daily</button>
          <button class="lb-seg-btn ${e==="weekly"?"active":""}" data-lb="weekly">Weekly</button>
          <button class="lb-seg-btn ${e==="monthly"?"active":""}" data-lb="monthly">Monthly</button>
        </div>
        <div class="pitch-chips">
          ${n.map(o=>`<button class="pitch-chip ${t===o?"active":""}" data-lbp="${o}">
                  <span class="pitch-dot" style="background:${i[o]}"></span>${o}
                </button>`).join("")}
        </div>
        <div id="lb-rows" style="font-size:13px;min-height:120px;max-height:48vh;overflow:auto;">Loading...</div>
        <button class="menu-btn secondary" id="btn-lb-back">Back</button>
      </div>
    `,this.el.querySelectorAll("[data-lb]").forEach(o=>{o.addEventListener("click",()=>{this.renderLeaderboard(o.getAttribute("data-lb"),t)})}),this.el.querySelectorAll("[data-lbp]").forEach(o=>{o.addEventListener("click",()=>{this.renderLeaderboard(e,o.getAttribute("data-lbp"))})}),document.getElementById("btn-lb-back")?.addEventListener("click",()=>{this.screen="home",this.render()});const r=document.getElementById("lb-rows");if(r)try{const o=await un.getStreakLeaderboard(e,t);o.entries.length===0?r.innerHTML=`<div style="opacity:0.75;padding:12px 0;">No ${t}-pitch streaks for ${e} yet.</div>`:r.innerHTML=`
          <div style="display:grid;grid-template-columns:34px 1fr 64px 64px;gap:6px;font-size:11px;font-weight:800;opacity:0.7;padding:4px 8px;">
            <span>#</span><span>Name</span><span style="text-align:right;">Streak</span><span style="text-align:right;">Points</span>
          </div>
          ${o.entries.map((a,l)=>`<div class="stat-box" style="display:grid;grid-template-columns:34px 1fr 64px 64px;gap:6px;align-items:center;margin-bottom:4px;padding:6px 8px;">
                  <span>#${l+1}</span>
                  <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a.name}${a.isGuest?" (G)":""}</strong>
                  <span style="text-align:right;">${a.streak}</span>
                  <span style="text-align:right;">${a.points}</span>
                </div>`).join("")}
        `}catch{r.innerHTML='<div style="opacity:0.75;padding:12px 0;">Could not reach server leaderboard.</div>'}}}const A1=document.getElementById("game-canvas"),R1=document.getElementById("hud");let _l={masterVol:.8,crowdVol:.75,sfxVol:.7,muted:!1,quality:"auto",showFps:!0},Ve={conditions:"day",pitch:"flat",format:"test",overs:1,difficulty:"realistic",camera:"fpv"},rn=null,vn=0,qh=0,Ao=null,ri=0,Mr=0,vs=!1,Zi=0,mn=0,wi=0,Nl=!1,nl=0,Sr=!1,wr=!1,xl=0,yl=!1,_s=!1,$h=!1,ii="daily",$i="green",Wo=[],Kh=!1,Ki=!1,Ul=!1,Li=Math.floor(Date.now()%1e6),Ut=1,Bt=0,Pn=Jo(Ri(Li,Ut)),ai=wl(),ar=null,Sn=null,wt=null,Xo="",At=!1,li=null;const C1=3;let Yh=0,bl=0,qo=!1;function ms(){window.clearInterval(bl),bl=0,qo=!1}function hm(){const s=$o>=Ve.overs*6;if(qo)return"Waiting for the other umpires…";const e=Math.max(0,Math.ceil((Yh-performance.now())/1e3));return`${s?"Final standings":"Bowl next"} (${e}s)`}function P1(){ms(),Yh=performance.now()+C1*1e3,bl=window.setInterval(()=>{if(performance.now()>=Yh){um();return}const s=document.getElementById("btn-mp-next");s&&(s.textContent=hm())},200)}function um(){qo||!li||(window.clearInterval(bl),qo=!0,li.sendReadyNext($o),nt())}let Js=[],$o=0,jh=!1,Zh=!1,Ml=[],Nt=null,po=0,Ko="",Yo="",ro=!1,qa=!1,bn=0,Qs=0,er=0,dm=0,fm=0,Rn=0,lr=[],Gf="result",pe="ready",Tr=0,Jh=0,jo=0;function Zo(){cancelAnimationFrame(Jh),window.clearTimeout(jo),jo=0}let pm="",Qh="60 fps (auto)",mm=!1,Wf=!1,eu=3;const _t=new Qm,gm=new l1(_l.quality,s=>{yt.applyQuality(s)}),yt=new gl(A1,gm,{onAppeal:s=>{pe==="bowling"&&(pe="appeal",nt(s>.5?"HOWZAT!!":"HOWZAT!"))},onBallDead:()=>{Ar&&(cr=Ar.speedKmh),(pe==="bowling"||pe==="appeal")&&(pe="deciding",Tr=performance.now(),eu=3,I1())},onContextLost:s=>{mm=s,nt()},onFpsUpdate:(s,e)=>{Qh=`${s} fps (${e})`;const t=document.getElementById("fps-meter");t&&(t.textContent=Qh)},onResultOrbitStart:()=>{Ul=!0,nt()}},_t),On=new E1({onStartQuickPlay:s=>{_t.unlock(),At=!1,rn=null,il(s)},onStartCareerMatch:(s,e)=>{_t.unlock(),At=!1,rn=s;const t=On.getCareerSave();if(e&&t?.activeMatch){const n=t.activeMatch;Li=n.seed,Ut=n.over,Bt=n.ballInOver,vn=n.points,Zi=n.correct,ri=n.ballsJudged,ai={battingReviews:n.battingReviews,fieldingReviews:n.fieldingReviews},Pn=Jo(Ri(Li,Ut)),Ve={conditions:s.conditions,pitch:s.pitch,format:s.format,overs:s.overs,difficulty:s.difficulty,camera:"fpv"},pe="ready",yt.applyMatchEnvironment(Ve.conditions,Ve.pitch,Ve.format),yt.setCameraView("fpv"),nt()}else il({conditions:s.conditions,pitch:s.pitch,format:s.format,overs:s.overs,difficulty:s.difficulty,camera:"fpv"})},onEnterMultiplayerLobby:(s,e)=>{_t.unlock(),At=!0,li=s,Nt=e,Ko=e.code,Yo=e.myId,Js=e.players,jh=!0,Zh=e.hostId===e.myId,Ve={conditions:e.settings.conditions,pitch:e.settings.pitch,format:e.settings.format,overs:e.settings.overs,difficulty:"realistic",camera:e.settings.camera,callMode:e.settings.callMode??"lbw_wides"},yt.applyMatchEnvironment(Ve.conditions,Ve.pitch,Ve.format),yt.setCameraView(Ve.camera),pe="mp_lobby",window.clearInterval(po),po=window.setInterval(()=>{pe==="mp_lobby"?nt():window.clearInterval(po)},1e3),nt()},onStartMultiplayerMatch:(s,e,t,n,i)=>{window.clearInterval(po),window.clearInterval(Rn),Rn=0,er=0,ms(),$o=0,bn=0,Nt?.code&&(Ko=Nt.code),Yo=On.getMpMyId(),Nt=null,_t.unlock(),At=!0,li=s,Js=t,jh=n,Zh=i,Ml=[],rn=null,il({conditions:e.conditions,pitch:e.pitch,format:e.format,overs:e.overs,difficulty:"realistic",camera:e.camera,callMode:e.callMode??"lbw_wides"}),s.onMessage=r=>{const o=String(r.type??"");if(o==="ball_start"){ms(),window.clearInterval(Rn),Rn=0,er=0,Zo(),bn=Number(r.overDeadlineAt??bn),!Qs&&bn>0&&(Qs=window.setInterval(()=>{if(At&&pe!=="match_over"&&pe!=="mp_lobby"){const l=document.getElementById("mp-over-rem"),c=Math.max(0,Math.ceil((bn-Date.now())/1e3));l&&(l.textContent=`${c}s`),pe==="mp_waiting_over"&&nt()}},1e3)),$o=Number(r.ballIndex),Ut=Number(r.over),Bt=Number(r.ballInOver),Bt===1&&Ut>1&&(ai=wl()),ar=null,Xo=r.switchNotice?`Bowler switches to ${r.bowlingSide} the wicket!`:"";const a=jf({seed:Number(r.ballSeed),bowler:r.bowler,bowlingSide:r.bowlingSide,batsmanHand:r.batsmanHand,conditions:Ve.conditions,pitch:Ve.pitch,format:Ve.format,difficulty:"realistic",forcedTarget:r.target??void 0,callMode:r.callMode??Ve.callMode??"lbw_wides"});Sn=a.params,Ar=Kf(a.params,a.simulation),Bt===1&&(lr=[],Xo=`Over ${Ut}: ${a.params.bowler.name} — ${nu(a.params.bowler)}, ${a.params.bowlingSide} the wicket`),_m(a.params,a.simulation),wt=a.verdict,pe="bowling",nt(),yt.startDelivery(Sn,a.simulation)}else if(o==="waiting_over")ms(),bn=Number(r.overDeadlineAt??bn),pe="mp_waiting_over",nt();else if(o==="over_ended"){ms(),Zo(),(pe==="bowling"||pe==="appeal"||pe==="deciding"||pe==="replay")&&yt.abortToIdle();const a=typeof r.serverNow=="number"?r.serverNow-Date.now():0;dm=Number(r.completedOver??Ut),fm=Number(r.nextOver??Ut+1),er=(typeof r.nextOverAt=="number"?r.nextOverAt:Date.now()+4e3)-a,pe="mp_over_break",window.clearInterval(Rn),Rn=window.setInterval(()=>{pe==="mp_over_break"?nt():(window.clearInterval(Rn),Rn=0)},250),nt()}else o==="over_deadline"||o==="your_ball_outcome"?typeof r.overDeadlineAt=="number"&&r.overDeadlineAt>bn&&(bn=r.overDeadlineAt):o==="leaderboard"?(Js=r.players??Js,nt()):o==="match_end"&&(ms(),window.clearInterval(Qs),window.clearInterval(Rn),Qs=0,Rn=0,er=0,Ml=r.standings??[],pe="match_over",nt())}},onSettingsChange:s=>{_l=s,_t.setVolumes(s.masterVol,s.crowdVol,s.sfxVol,s.muted),gm.setSetting(s.quality),nt()}},_l);function il(s){vl.setKeepAwake(!0),Ve=s,Li=Math.floor(Date.now()%1e6),Ut=1,Bt=0,vn=0,ri=0,Mr=0,vs=!1,Zi=0,mn=0,wi=0,Nl=!1,nl=0,Sr=!1,wr=!1,yl=!1,_s=!1,window.clearTimeout(xl),$h=!1,ii="daily",$i=s.pitch,Wo=[],ai=wl(),cr=null,Pn=Jo(Ri(Li,Ut)),Ki=!At,Ul=!1,yt.setResultOrbitEnabled(!At),pe="ready",yt.applyMatchEnvironment(s.conditions,s.pitch,s.format),yt.setCameraView(s.camera),nt()}function Sl(){Ki=!1,Sr=!1,wr=!1,yl=!1,_s=!1,window.clearTimeout(xl),window.clearInterval(po),window.clearInterval(Qs),window.clearInterval(Rn),Qs=0,Rn=0,er=0,bn=0,Ko="",Yo="",Nt=null,Zo(),ms(),At&&(li?.close(),li=null,At=!1),yt.abortToIdle(),pe="ready",vl.setKeepAwake(!1),On.show("home")}function L1(){_t.unlock(),_t.playUiClick();let s="";if(pe!=="match_over"&&(s=At?"Leave this multiplayer match and go to the home screen?":rn?"Go to the home screen? Career progress is saved up to the last completed ball.":"Go to the home screen? This Quick Play match will end."),s){const e=performance.now();yt.setPaused(!0);const t=confirm(s);if(yt.setPaused(!1),Tr+=performance.now()-e,!t){if(pe==="deciding"){const n=Math.max(0,Er()*1e3-(performance.now()-Tr));window.clearTimeout(jo),jo=window.setTimeout(()=>{pe==="deciding"&&Fn(null,Er())},n)}return}}Sl()}function Er(){return Ve.streakMode&&Nl?2:Co}function I1(){Ki=!1,Zo();const s=Er(),e=s<=2?1:2;jo=window.setTimeout(()=>{pe==="deciding"&&Fn(null,s)},s*1e3);const t=()=>{if(pe!=="deciding")return;const n=(performance.now()-Tr)/1e3,i=Math.max(0,s-n);if(i<=0){Fn(null,s);return}const r=document.getElementById("timer-val"),o=document.getElementById("timer-ring");r&&(r.textContent=i.toFixed(1)),yt.updateScoreboard(xm(),vn,i,cr),o&&o.classList.toggle("urgent",i<=e),i<=e&&Math.ceil(i)<eu&&(eu=Math.ceil(i),_t.playTimerTick()),Jh=requestAnimationFrame(t)};nt(),Jh=requestAnimationFrame(t)}function D1(){Ki=!1,Ul=!1,_t.unlock(),_t.playUiClick();const s=Ve.overs*6;if(!Ve.streakMode&&Mr>=s){pe="match_over",nt();return}if(Bt>=6&&!vs&&pe==="result"){pe="ready",yt.clearOverSummary(),nt();return}const e=vs;vs=!1,e||Bt++,Bt>6&&(Ut++,Bt=1,Pn=Jo(Ri(Li,Ut)),ai=wl()),Bt===1&&!e&&(lr=[]),ar=null;const n=Pn.switchAtBall!==null&&Bt>=Pn.switchAtBall?Pn.initialSide==="over"?"around":"over":Pn.initialSide;Xo=e?"Wide — extra ball to be bowled!":Pn.switchAtBall===Bt?`Bowler switches to ${n} the wicket!`:"";const i=Ri(Li,Ut,Bt,ri),r=jf({seed:i,bowler:Pn.bowler,bowlingSide:n,batsmanHand:Pn.batsmanHand,conditions:Ve.conditions,pitch:Ve.pitch,format:Ve.format,difficulty:Ve.difficulty,forcedTarget:Xm(Pn,Bt,Ve.difficulty),callMode:Ve.callMode??"lbw_only",tighterCalls:!!(Ve.streakMode&&mn>=10)});Sn=r.params,Ar=Kf(r.params,r.simulation),_m(r.params,r.simulation),wt=r.verdict,pe="bowling",nt(),yt.startDelivery(Sn,r.simulation)}async function N1(s,e,t,n,i){if(!(!On.getUser()||!wt))try{if(await un.recordBallStat({correct:s,points:e,decisionTime:t,truth:wt.truth,overturned:n,pitch:Ve.pitch,conditions:Ve.conditions,matchCompleted:i,matchPoints:vn}),rn){const r=On.getCareerSave()??Em();if(i){if((ri>0?Math.round(Zi/ri*100):0)>=rn.requiredAccuracy&&!r.completedAssignments.includes(rn.id)){r.completedAssignments.push(rn.id),r.umpireRating+=50;const l=["Club","Domestic","International","Elite Panel"];$a.filter(h=>h.tier===rn.tier&&r.completedAssignments.includes(h.id)).length>=4&&r.tierIndex<l.length-1&&r.tierIndex++,r.unlockedVenues.includes(rn.venue)||r.unlockedVenues.push(rn.venue)}r.activeMatch=null}else r.activeMatch={assignmentId:rn.id,seed:Li,over:Ut,ballInOver:Bt,points:vn,correct:Zi,ballsJudged:ri,battingReviews:ai.battingReviews,fieldingReviews:ai.fieldingReviews};On.setCareerSave(r),await un.saveCareer(r)}}catch(r){console.warn("Persist error:",r)}}function Fn(s,e){if(pe!=="deciding"||!wt||!Sn)return;Zo();const t=Er(),n=e!==void 0?e:(performance.now()-Tr)/1e3;if(e===void 0&&n>t){Fn(null,t);return}const i=Math.min(t,Math.max(0,n)),r=Om({seed:Sn.seed,decision:s,verdict:wt,drsState:ai,maxMargin:Ve.streakMode&&mn>=10?.05:void 0});ai=r.nextDrsState,ar=r;const o=Zm(s,i,wt.truth,r);ri++,wt.truth==="WIDE"?vs=!0:(vs=!1,Mr++);let a=o.points,l=!1,c=!1,h=!1;if(o.correct)Zi++,Ve.streakMode&&(mn++,nl++,a=Jm(o.points,nl),mn>=10&&wi<1&&r.reviewed&&r.banner==="Decision stands"&&(wi++,l=!0),!yl&&mn>=10&&(yl=!0,h=!0));else if(Ve.streakMode)if(wi>0&&!r.overturned)wi--,Nl=!0,nl=0,c=!0,a=-10;else{const w=`howzat_guest_best_streak_${Ve.pitch}`,C=Number(localStorage.getItem(w)||"0");mn>C&&localStorage.setItem(w,String(mn))}const u=vn;vn=Math.max(0,vn+a),qh=vn-u,Ao=o.correct;const d=Ve.overs*6,f=Ve.streakMode?!o.correct&&!c:Mr>=d;At&&li?li.sendDecision($o,s,i):N1(o.correct,a,i,r.overturned,f),Ve.streakMode&&f&&mn===0&&sl(ii,$i);const m=o.timedOut?`TIME OUT (${a} pts)`:r.overturned?`OVERTURNED BY DRS (${a} pts)`:o.correct?`CORRECT (+${a} pts${o.reviewAdjust>0?`, incl. +${o.reviewAdjust} review stood`:""})`:`WRONG (${a} pts)`,v=wt.pitching==="outside_leg"?"drs-green":"drs-red",p=wt.impact==="in_line"||wt.impact==="outside_off"&&!wt.shotOffered?"drs-red":wt.impact==="umpires_call"?"drs-amber":"drs-green",g=wt.wickets==="hitting"?"drs-red":wt.wickets==="umpires_call"?"drs-amber":"drs-green",y=w=>w.replace("_"," ").toUpperCase(),x=wt.impact==="outside_off"&&!wt.shotOffered?"NO SHOT · OFF":y(wt.impact),_=r.reviewed?`
      <div class="drs-panels">
        <div class="drs-panel ${v}">
          <div class="drs-panel-label">Pitching</div>
          <div class="drs-panel-val">${y(wt.pitching)}</div>
        </div>
        <div class="drs-panel ${p}">
          <div class="drs-panel-label">Impact</div>
          <div class="drs-panel-val">${x}</div>
        </div>
        <div class="drs-panel ${g}">
          <div class="drs-panel-label">Wickets</div>
          <div class="drs-panel-val">${y(wt.wickets)}</div>
        </div>
      </div>
      <div style="margin-top:4px;font-weight:800;font-size:16px;color:#b45309;">${r.banner}</div>
    `:"",A=l?`<div style="font-size:13px;font-weight:800;color:#15803d;margin-top:4px;">❤️ +1 Life Earned via DRS! (${wi} ${wi===1?"life":"lives"})</div>`:c?`<div style="font-size:13px;font-weight:800;color:#b45309;margin-top:4px;">💔 Life Burned! (${a} pts · ${wi} left · 2.0s timer active · Points multiplier reset to 1x)</div>`:"";pm=`
    <div class="result-card">
      <div style="font-size:20px;font-weight:800;margin-bottom:6px;color:${o.correct?"#15803d":"#b91c1c"}">${m}</div>
      <div style="font-size:14px;opacity:0.9;margin-bottom:6px;">${wt.reason}</div>
      <div style="font-size:12px;opacity:0.75;">Decision time: ${i.toFixed(2)}s</div>
      ${A}
      ${vm()}
      ${_}
    </div>
  `;const b=()=>{pe!=="drs_intro"&&pe!=="deciding"||(pe="replay",nt(),yt.startReplay(wt,()=>{qh=0,Ao=null,_t.playResultStinger(o.correct),At?(pe="result",P1(),nt()):(pe=f?"match_over":"result",(l||c)&&pe==="result"?(Sr=l,wr=c,window.clearTimeout(xl),xl=window.setTimeout(()=>{Sr=!1,wr=!1,h&&pe==="result"&&(_s=!0),pe==="result"&&nt()},1300)):h&&pe==="result"&&(_s=!0),nt())}))};r.reviewed?(pe="drs_intro",nt(),setTimeout(b,1200)):b()}let Ar=null,cr=null;function vm(){if(!Ar)return"";const s=Ar,e=s.fullToss?`${s.airLabel} ${Hl(s.airDeg)} (full toss)`:`${s.airLabel} ${Hl(s.airDeg)}`,t=s.fullToss?"":` · ${s.pitchLabel} ${Hl(s.pitchDeg)} · Bounce ${s.bounceDeg.toFixed(1)}°`;return`<div class="delivery-stats">${Sn?.variation?`${Sn.variation} · ${Sn.lengthLabel??""} · `:""}${s.speedKmh.toFixed(1)} km/h · ${e}${t}</div>`}function _m(s,e){lr.push({samples:e.samples.filter(t=>t.t<=e.impactTime+1e-4),label:`${s.variation??"Ball"} · ${s.lengthLabel??""}`})}const Xf=["#f8fafc","#facc15","#38bdf8","#f472b6","#4ade80","#fb923c"];function tu(){return!Ve.streakMode&&Mr>=Ve.overs*6?null:Bt===0?{over:Ut,plan:Pn}:Bt>=6&&!vs?{over:Ut+1,plan:Jo(Ri(Li,Ut+1))}:null}async function sl(s=ii,e=$i){ii=s,$i=e,Kh=!0,nt();try{Wo=(await un.getStreakLeaderboard(s,e)).entries}catch{Wo=[]}Kh=!1,nt()}function U1(){const s=tu();if(!s)return"";const e=s.plan.bowler,t=s.plan.batsmanHand==="right"?"right-handed":"left-handed";return`<div class="over-intro">
    <div class="over-intro-k">Over ${s.over}</div>
    <div class="over-intro-name">${e.name}</div>
    <div class="over-intro-type">${nu(e)}</div>
    <div class="over-intro-sub">${s.plan.initialSide} the wicket · to a ${t} batsman</div>
  </div>`}function xm(){return`${Math.max(0,Ut-1)}.${Math.max(0,Math.min(6,Bt))}`}function O1(){const s=At?"Multiplayer":Ve.streakMode?"Streak Challenge":"Quick Play",e=Ve.streakMode?`<li><strong>Streak Multiplier:</strong> Up to <strong>3x</strong> (+0.5x every 3 correct).</li>
       <li><strong>DRS Lives:</strong> After streak <strong>10</strong>, each successful tight DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max <strong>1</strong> life at a time). Burning a life deducts <strong>10 pts</strong>, saves your streak, resets points multiplier to <strong>1x</strong>, and locks timer to <strong>2.0s</strong> (5 pts/call) for the rest of the run.</li>
       <li><strong>Overturned DRS:</strong> Ends your streak immediately.</li>`:"",t=At?"<li><strong>Multiplayer Over Limit:</strong> <strong>60s per over</strong> (+10s per wide) — unfinished balls are forfeited (0 pts). Wait only after each over!</li>":"";return`
    <div class="result-card" style="max-width:340px;text-align:left;pointer-events:auto;">
      <div style="font-size:18px;font-weight:900;margin-bottom:6px;text-align:center;">📋 ${s} Scoring</div>
      <ul style="margin:0 0 10px 18px;padding:0;font-size:13px;line-height:1.45;">
        <li><strong>Fast Call (&le; ${Po.toFixed(1)}s):</strong> +5 pts</li>
        <li><strong>Standard Call (${Po.toFixed(1)}s – ${Co.toFixed(1)}s):</strong> +3 pts</li>
        <li><strong>Wrong / Time Out:</strong> 0 pts</li>
        <li><strong>DRS Review:</strong> +2 pts if stands · -2 pts if overturned</li>
        ${e}
        ${t}
        ${At?"":"<li><strong>360° Trajectory View:</strong> After replay, drag the screen to rotate around the ball path.</li>"}
      </ul>
      <button id="btn-close-scoring" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">Got it</button>
    </div>
  `}function nt(s=""){const e=pe==="drs_intro"||pe==="replay",t=e?vn-qh:vn,n=e&&Ao!==null?Math.max(0,ri-1):ri,i=e&&Ao===!0?Math.max(0,Zi-1):Zi,r=e&&Ao===!0?Math.max(0,mn-1):mn;yt.updateScoreboard(xm(),t,pe==="deciding"?Er():null,cr);const o=n>0?Math.round(i/n*100):0,a=Ve.overs*6,l=Math.max(0,a-Mr),c=window.innerHeight>window.innerWidth,h=Sn?`${Sn.bowler.name}, ${nu(Sn.bowler)}, ${Sn.bowlingSide} the wicket`:"Ready at the crease",u=cr!==null?` &nbsp;|&nbsp; <strong>Last ball:</strong> ${cr.toFixed(1)} km/h`:"";let d="";if(mm)d='<div class="caption-banner">Restoring WebGL Context...</div>';else if(pe==="mp_lobby"&&Nt){const b=Nt.players.filter(O=>!O.disconnected),w=Date.now(),C=b.length<2?Nt.soloCloseAt?`Waiting for at least 2 players... (auto-closing in ${Math.max(0,Math.ceil((Nt.soloCloseAt-w)/1e3))}s)`:"Waiting for at least 2 players...":Nt.autoStartAt?`Auto-starting in ${Math.max(0,Math.ceil((Nt.autoStartAt-w)/1e3))}s...`:"Ready to start!",M=(qa?Nt.players:Nt.players.slice(0,3)).map((O,U)=>`<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid rgba(15,23,42,0.08);font-size:13px;">
            <span>${U+1}. <strong>${O.name}</strong> ${O.id===Nt.hostId?"👑":""}</span>
            <span>${O.disconnected?"Disconnected":"Ready"}</span>
          </div>`).join(""),D=Nt.players.length>3?`<button id="btn-toggle-mp-lobby" style="margin-bottom:8px;padding:3px 10px;border-radius:6px;border:1px solid rgba(15,23,42,0.2);background:#e2e8f0;color:#0f172a;font-size:11px;font-weight:700;cursor:pointer;">${qa?"Minimize":`Expand (${Nt.players.length})`}</button>`:"";d=`
      <div class="result-card" style="min-width:290px;pointer-events:auto;">
        <div style="font-size:20px;font-weight:900;margin-bottom:4px;">Room: ${Nt.code}</div>
        <div style="font-size:12px;opacity:0.8;margin-bottom:8px;">Share code · ${b.length}/8 players</div>
        <div style="text-align:left;margin-bottom:6px;">${M}</div>
        ${D}
        <div style="font-size:13px;font-weight:700;color:${b.length<2?"#b45309":"#15803d"};">${C}</div>
      </div>
    `}else if(pe==="mp_waiting_over"){const b=Math.max(0,Math.ceil((bn-Date.now())/1e3));d=`
      <div class="result-card">
        <div style="font-size:19px;font-weight:900;margin-bottom:4px;">Over ${Ut} Complete!</div>
        <div style="font-size:13px;opacity:0.85;">Waiting for other umpires... (${b}s)</div>
      </div>
    `}else if(pe==="mp_over_break"){const b=Math.max(0,Math.ceil((er-Date.now())/1e3));d=`
      <div class="result-card">
        <div style="font-size:19px;font-weight:900;margin-bottom:4px;">Over ${dm} Ended!</div>
        <div style="font-size:13px;opacity:0.85;">Starting new over (${fm}/${Ve.overs}) in ${b}s...</div>
      </div>
    `}else if(Ki&&pe!=="deciding"&&pe!=="match_over")d=O1();else if(pe==="ready"&&!At&&tu())d=U1();else if(pe==="over_view")d=`<div class="over-legend"><div class="over-legend-t">Over ${Ut} — all deliveries (actual path)</div>${lr.map((b,w)=>`<div><span class="dot" style="background:${Xf[w%6]}"></span>${w+1}. ${b.label}</div>`).join("")}</div>`;else if(pe==="bowling"&&Xo)d=`<div class="caption-banner" style="font-size:15px;">${Xo}</div>`;else if(pe==="appeal"&&s)d=`<div class="caption-banner">${s}</div>`;else if(pe==="deciding")d=`
      <div id="timer-ring" class="timer-ring">
        <span id="timer-val">${Er().toFixed(1)}</span>
      </div>
    `;else if(pe==="drs_intro"&&ar)d="";else if(pe==="replay")d='<div class="hud-pill" style="font-weight:700;">Ball Tracking Replay (0.4x)</div>';else if(pe==="result")d=_s?`
        <div class="result-card streak-milestone-card" style="max-width:340px;text-align:left;pointer-events:auto;">
          <div style="font-size:19px;font-weight:900;margin-bottom:6px;text-align:center;color:#b45309;">🔥 Streak 10 Reached!</div>
          <p style="font-size:13px;margin:0 0 8px 0;opacity:0.9;">From the next ball, <strong>DRS Lives</strong> are active:</p>
          <ul style="margin:0 0 12px 18px;padding:0;font-size:13px;line-height:1.45;">
            <li>Each successful tight DRS (excluding <em>Umpire's call</em>) awards <strong>+1 life</strong> (max <strong>1</strong> life at a time).</li>
            <li>Burning a life deducts <strong>10 pts</strong>, saves your streak, resets points multiplier to <strong>1x</strong>, and locks timer to <strong>2.0s</strong> (5 pts/call) for the rest of the run.</li>
            <li><strong>Overturned DRS</strong> ends your streak immediately without using lives.</li>
          </ul>
          <button id="btn-close-streak10" class="btn btn-primary" style="width:100%;padding:8px 14px;font-size:14px;">OK</button>
        </div>
      `:Ul?"":pm;else if(pe==="match_over")if(At&&Ml.length>0)d=`
        <div class="result-card">
          <div style="font-size:20px;font-weight:900;margin-bottom:8px;">Final Standings</div>
          ${Ml.map((w,C)=>`<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;">
              <span>#${C+1} ${w.name}${w.disconnected?" (DC)":""}</span>
              <strong>${w.points} pts (${w.ballsJudged?Math.round(w.correct/w.ballsJudged*100):0}%)</strong>
            </div>`).join("")}
        </div>
      `;else{const b=rn?.requiredAccuracy,w=b?o>=b?`<div style="color:#15803d;font-weight:800;margin-top:6px;">Assignment Passed! (Required ${b}%)</div>`:`<div style="color:#b91c1c;font-weight:800;margin-top:6px;">Assignment Failed (Required ${b}%)</div>`:"";if(Ve.streakMode){const C=On.getUser()?.email.split("@")[0]||localStorage.getItem("howzat_player_name")||"Umpire",S=mn>0&&!$h,M=S?`<div style="margin-top:8px;padding:6px 8px;border-radius:8px;background:#cbd5e1;display:inline-flex;gap:6px;justify-content:center;align-items:center;">
              <input id="streak-name-input" value="${C}" maxlength="24" placeholder="Your name" style="height:30px;box-sizing:border-box;padding:4px 8px;border-radius:6px;border:1px solid #94a3b8;font-size:13px;width:135px;" />
              <button id="btn-submit-streak" class="btn" style="height:30px;min-height:0;min-width:0;padding:0 12px;border-radius:6px;border:none;background:#2563eb;color:#fff;font-size:13px;font-weight:700;cursor:pointer;">Save</button>
            </div>`:"",D={green:"#8a9a5c",dusty:"#cdb07c",bouncy:"#d7c79a",flat:"#bfa373"},O=S?"":`<div class="lb-seg" style="margin-top:8px;">
              <button class="lb-seg-btn ${ii==="daily"?"active":""}" data-sp="daily">Daily</button>
              <button class="lb-seg-btn ${ii==="weekly"?"active":""}" data-sp="weekly">Weekly</button>
              <button class="lb-seg-btn ${ii==="monthly"?"active":""}" data-sp="monthly">Monthly</button>
            </div>
            <div class="pitch-chips">
              ${["green","dusty","bouncy","flat"].map($=>`<button class="pitch-chip ${$i===$?"active":""}" data-sp-pitch="${$}" style="${$i===$?"background:#1e293b;color:#fbbf24;":"background:#f1f5f9;color:#0f172a;"}">
                      <span class="pitch-dot" style="background:${D[$]}"></span>${$}
                    </button>`).join("")}
            </div>`,U=S?"":Kh?'<div style="font-size:12px;opacity:0.7;margin-top:8px;">Loading Top 10...</div>':Wo.length>0?`${O}<div style="margin-top:6px;text-align:left;max-height:170px;overflow:auto;font-size:12px;">
                  <div style="display:grid;grid-template-columns:28px 1fr 54px 54px;gap:4px;font-size:11px;font-weight:800;opacity:0.65;padding:2px 0;">
                    <span>#</span><span>Name</span><span style="text-align:right;">Streak</span><span style="text-align:right;">Points</span>
                  </div>
                  ${Wo.map(($,V)=>`<div style="display:grid;grid-template-columns:28px 1fr 54px 54px;gap:4px;padding:3px 0;border-bottom:1px solid rgba(15,23,42,0.08);">
                          <span>#${V+1}</span>
                          <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${$.name}${$.isGuest?" (G)":""}</strong>
                          <span style="text-align:right;">${$.streak}</span>
                          <span style="text-align:right;">${$.points}</span>
                        </div>`).join("")}
                </div>`:`${O}<div style="font-size:12px;opacity:0.7;margin-top:6px;">No ${$i}-pitch streaks for ${ii} yet.</div>`,k=wt?`<div style="font-size:13px;font-weight:700;color:#b91c1c;margin-top:5px;">Last ball: ${wt.reason}</div>${vm()}`:"";d=`
          <div class="result-card" style="min-width:290px;">
            <div style="font-size:21px;font-weight:900;margin-bottom:4px;">Streak Ended!</div>
            <div>Best Streak: <strong>${mn}</strong> &nbsp;|&nbsp; Points: <strong>${vn}</strong></div>
            ${k}
            ${M}
            ${U}
          </div>
        `}else d=`
          <div class="result-card">
            <div style="font-size:22px;font-weight:900;margin-bottom:6px;">Match Complete!</div>
            <div>Total Points: <strong>${vn}</strong></div>
            <div>Accuracy: <strong>${o}%</strong> (${Zi}/${ri})</div>
            ${w}
          </div>
        `}let f="";const m=Bt>=6&&lr.length>0,v=!At&&m&&(pe==="result"||pe==="match_over"||pe==="ready"&&Bt>=6)?'<button id="btn-view-over" class="btn btn-secondary-pill">🎯 View over</button>':"";if(pe==="mp_lobby"&&Nt){const b=Nt.players.filter(C=>!C.disconnected).length;f=`
      <div class="bottom-actions">
        ${Nt.hostId===Nt.myId?`<button id="btn-mp-lobby-start" class="btn btn-primary" ${b<2?'disabled style="opacity:0.55;"':""}>${b<2?"Waiting for 2+ Players":"Start Match"}</button>`:""}
        <button id="btn-mp-lobby-leave" class="btn btn-secondary-pill">Leave Room</button>
      </div>
    `}else if(pe==="over_view")f='<button id="btn-close-over" class="btn btn-primary">Close</button>';else if(At&&pe==="result")f=`<div class="bottom-actions"><button id="btn-mp-next" class="btn btn-primary" ${qo?"disabled":""}>${hm()}</button></div>`;else if(!At&&(pe==="ready"||pe==="result")){if(!Sr&&!wr&&!_s){const b=pe==="ready"?tu()?"Start over":"Bowl":"Next";f=`<div class="bottom-actions">${v}<button id="btn-bowl" class="btn btn-primary">${b}</button></div>`}}else if(pe==="match_over"){const b=!At&&!rn;f=At&&jh&&Zh?'<div style="display:flex;gap:10px;margin:0 auto;"><button id="btn-rematch" class="btn btn-primary">Rematch</button><button id="btn-back-menu" class="btn btn-primary" style="background:#475569;">Menu</button></div>':`<div class="bottom-actions">${v}${b?'<button id="btn-play-again" class="btn btn-primary">Play Again</button>':""}<button id="btn-back-menu" class="btn btn-primary" ${b?'style="background:#475569;"':""}>Main Menu</button></div>`}else pe==="deciding"&&(f=!!wt?.missesBody?`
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
    `);const p=c&&!Wf?'<div class="rotate-hint">Rotate for the best view <button id="btn-dismiss-hint" style="pointer-events:auto;background:none;border:none;color:#0369a1;font-weight:700;cursor:pointer;">✕</button></div>':"",g=!At&&(pe==="ready"||pe==="result"),y=Js.map((b,w)=>({p:b,rank:w+1}));let x=y;if(!ro&&y.length>3){const b=y.findIndex(w=>w.p.id===Yo);b>=3?x=[y[0],y[1],y[b]]:x=y.slice(0,3)}const _=At?`<div class="hud-pill hud-mp-board" style="font-size:11px;min-width:140px;pointer-events:auto;">
        ${Ko?`<div style="font-weight:800;color:#fbbf24;margin-bottom:3px;">Room: ${Ko}</div>`:""}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;gap:6px;">
          <span style="font-weight:800;">Leaderboard</span>
          ${Js.length>3?`<button id="btn-toggle-mp-board" aria-label="${ro?"Collapse leaderboard":"Expand leaderboard"}" style="width:20px;height:20px;padding:0;line-height:18px;text-align:center;border-radius:5px;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.14);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">${ro?"−":"+"}</button>`:""}
        </div>
        ${x.map(({p:b,rank:w})=>{const C=b.id===Yo;return`<div style="${C?"color:#4ade80;font-weight:800;":""}">${w}. ${b.name}${C?" (You)":""}${b.disconnected?" (DC)":""}: <strong>${b.points}</strong></div>`}).join("")}
      </div>`:"",A=g?`<div style="display:flex;gap:6px;margin-top:4px;pointer-events:auto;flex-wrap:wrap;">
        ${["fpv","broadcast","keeper"].map(b=>`<button data-cam="${b}" style="padding:4px 8px;border-radius:6px;border:1px solid rgba(255,255,255,0.25);background:${yt.getCameraView()===b?"#2563eb":"rgba(15,23,42,0.75)"};color:#fff;font-size:11px;cursor:pointer;">${b.replace("_"," ")}</button>`).join("")}
      </div>`:"";R1.innerHTML=`
    <div class="hud-top">
      <div class="hud-pill hud-stats">
        <div><strong>Pts:</strong> ${t} &nbsp;|&nbsp; ${Ve.streakMode?`<strong>Streak:</strong> ${r} &nbsp;|&nbsp; <strong>❤️:</strong> ${wi}${Nl?" &nbsp;|&nbsp; <strong>⚡2.0s</strong>":""}`:`<strong>Over:</strong> ${Ut}/${Ve.overs} &nbsp;|&nbsp; <strong>Acc:</strong> ${o}% &nbsp;|&nbsp; <strong>Left:</strong> ${l}`}${At&&bn>0&&pe!=="mp_lobby"&&pe!=="mp_over_break"&&pe!=="match_over"?` &nbsp;|&nbsp; <strong>Time:</strong> <span id="mp-over-rem">${Math.max(0,Math.ceil((bn-Date.now())/1e3))}s</span>`:""}${u}</div>
        <div style="font-size:12px;opacity:0.8;">${h} &nbsp;|&nbsp; DRS: ${Math.min(ai.battingReviews,ai.fieldingReviews)}/1</div>
        ${A}
      </div>
      <div class="hud-top-right">
        ${_}
        <div class="hud-top-actions">
          ${pe==="ready"||pe==="result"?'<button id="btn-scoring-help" class="hud-home" aria-label="Scoring Rules" title="Scoring Rules">?</button>':""}
          <button id="btn-home" class="hud-home" aria-label="Home" title="Home">🏠</button>
          ${_l.showFps?`<div class="hud-pill" id="fps-meter">${Qh}</div>`:""}
        </div>
      </div>
    </div>
    <div class="hud-center">
      ${p}
      ${d}
    </div>
    ${pe==="drs_intro"&&ar?`<div class="drs-review-pop">${ar.reviewingTeam==="batting"?"📺 BATTER REVIEWS!":"📺 BOWLER REVIEWS!"}</div>`:""}
    ${Sr?'<div class="life-earned-pop">❤️ +1 LIFE EARNED!</div>':""}
    ${wr?'<div class="life-burned-pop">💔 LIFE BURNT!</div>':""}
    <div class="hud-bottom">${f}</div>
  `,document.getElementById("btn-bowl")?.addEventListener("click",D1),document.getElementById("btn-close-streak10")?.addEventListener("click",()=>{_t.playUiClick(),_s=!1,nt()}),document.getElementById("btn-mp-lobby-start")?.addEventListener("click",()=>{_t.unlock(),_t.playUiClick(),li?.startRoom()}),document.getElementById("btn-mp-lobby-leave")?.addEventListener("click",Sl),document.getElementById("btn-toggle-mp-lobby")?.addEventListener("click",()=>{qa=!qa,nt()}),document.getElementById("btn-toggle-mp-board")?.addEventListener("click",()=>{ro=!ro,nt()}),document.getElementById("btn-mp-next")?.addEventListener("click",()=>{_t.unlock(),_t.playUiClick(),um()}),document.getElementById("btn-view-over")?.addEventListener("click",()=>{Gf=pe,pe="over_view",yt.showOverSummary(lr.map((b,w)=>({samples:b.samples,color:Xf[w%6],label:String(w+1)}))),nt()}),document.getElementById("btn-close-over")?.addEventListener("click",()=>{pe=Gf,yt.clearOverSummary(),nt()}),document.getElementById("btn-rematch")?.addEventListener("click",()=>li?.rematch()),document.getElementById("btn-play-again")?.addEventListener("click",()=>{_t.unlock(),_t.playUiClick(),il(Ve)}),document.getElementById("btn-back-menu")?.addEventListener("click",Sl),document.getElementById("btn-home")?.addEventListener("click",L1),document.getElementById("btn-close-scoring")?.addEventListener("click",()=>{_t.unlock(),_t.playUiClick(),Ki=!1,nt()}),document.getElementById("btn-scoring-help")?.addEventListener("click",()=>{_t.unlock(),_t.playUiClick(),Ki=!Ki,nt()}),document.getElementById("btn-out")?.addEventListener("click",()=>Fn("OUT")),document.getElementById("btn-not-out")?.addEventListener("click",()=>Fn("NOT_OUT")),document.getElementById("btn-wide")?.addEventListener("click",()=>Fn("WIDE")),document.getElementById("btn-fair")?.addEventListener("click",()=>Fn("FAIR")),document.getElementById("btn-submit-streak")?.addEventListener("click",async()=>{const w=(document.getElementById("streak-name-input")?.value??"").trim()||"Umpire";localStorage.setItem("howzat_player_name",w),$h=!0;try{await un.submitStreak({name:w,streak:mn,points:vn,callMode:Ve.callMode??"lbw_only",pitch:Ve.pitch,isGuest:!On.getUser()})}catch{}sl(ii,Ve.pitch)}),document.querySelectorAll("[data-sp]").forEach(b=>{b.addEventListener("click",()=>{sl(b.getAttribute("data-sp"),$i)})}),document.querySelectorAll("[data-sp-pitch]").forEach(b=>{b.addEventListener("click",()=>{sl(ii,b.getAttribute("data-sp-pitch"))})}),document.querySelectorAll("[data-cam]").forEach(b=>{b.addEventListener("click",()=>{const w=b.getAttribute("data-cam");yt.setCameraView(w),nt()})}),document.getElementById("btn-dismiss-hint")?.addEventListener("click",()=>{Wf=!0,nt()})}let qf=window.innerHeight>window.innerWidth;window.addEventListener("resize",()=>{const s=window.innerHeight>window.innerWidth;s!==qf&&pe!=="appeal"&&(qf=s,nt())});window.addEventListener("keydown",s=>{if(pe!=="deciding")return;const e=s.key.toLowerCase();wt?.missesBody?e==="w"?Fn("WIDE"):(e==="f"||e==="n")&&Fn("FAIR"):e==="y"?Fn("OUT"):e==="n"&&Fn("NOT_OUT")});nt();vl.init({onBackButton:()=>{if(On.isVisible()){On.handleBack()||confirm("Exit HOWZAT!?")&&vl.exitApp();return}yt.setPaused(!0),_t.suspend();const s=performance.now();confirm("Pause / Quit match?")?(yt.setPaused(!1),_t.resume(),Sl()):(Tr+=performance.now()-s,yt.setPaused(!1),_t.resume())},onPause:()=>{if(yt.setPaused(!0),_t.suspend(),rn&&On.getUser()){const s=On.getCareerSave();s&&un.saveCareer(s)}},onResume:()=>{yt.setPaused(!1),_t.resume()}});export{am as W};
