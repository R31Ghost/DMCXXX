(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[`light`,`launcher`,`lunge`,`guardBreak`,`parry`,`dodge`,`jump`,`skill1`,`skill2`,`skill3`,`skill4`,`skill5`],t=[`combo`,`skill`,`jump`,`dodge`,`move`],n=[`flinch`,`knockback`,`launch`,`slam`,`knockAway`,`guardBreak`],r=[`ground`,`air`,`both`],i=[`extend`,`interrupt`],a=1/60;function o(e){return Math.round(e*60)}function s(e){return e/60}function c(e){return s(o(e))}var l=.25,u=.04,d=.08,f=1800,p={from:.4,to:.6};function m(e){let[t,n,r]=[c(e.startup),c(e.active),c(e.recovery)],i=c(t+n),a=c(i+r),o={from:i,to:Math.min(c(i+l),a)},s={from:c(a-c(r/3)),to:a},d=e.travel??0,{from:p,to:m}=e.travelWindow??{from:0,to:t};return{label:e.label,startup:t,active:n,recovery:r,untilLanding:e.untilLanding??!1,travel:d===0?null:{distance:d,from:c(p),to:c(m)},tracking:e.tracking??f,hit:{angle:110,offset:0,band:`both`,low:-.4,high:1.9,push:0,unguardable:!1,...e.hit,hitstun:c(e.hit.hitstun),hitstop:c(e.hit.hitstop??u),rehit:e.hit.rehit?c(e.hit.rehit):null},parryLevel:e.parryLevel??null,invulnerable:null,superArmor:e.armored?{from:0,to:a}:null,cancels:{...e.comboCancel?{combo:o}:{},...e.skillCancel?{skill:o}:{},...e.jumpCancel?{jump:{from:i,to:a}}:{},dodge:s,move:s},usableOn:e.usableOn??`ground`,keepsString:e.keepsString??!1}}var h={L1:m({label:`L1`,startup:.1,active:.05,recovery:.25,travel:.3,comboCancel:!0,hit:{radius:1.3,level:1,damage:10,stagger:20,blow:5,guardDamage:5,reaction:`flinch`,hitstun:.35,juggle:`extend`}}),L2:m({label:`L2`,startup:.12,active:.05,recovery:.28,travel:.3,comboCancel:!0,skillCancel:!0,hit:{radius:1.3,level:1,damage:12,stagger:25,blow:8,guardDamage:6,reaction:`flinch`,hitstun:.38,juggle:`extend`}}),L3:m({label:`L3`,startup:.18,active:.08,recovery:.45,travel:.5,hit:{radius:1.4,angle:130,level:2,damage:24,stagger:60,blow:40,guardDamage:15,reaction:`knockback`,push:2,hitstun:.5,hitstop:d,juggle:`interrupt`}}),launcher:m({label:`Launcher`,startup:.2,active:.08,recovery:.4,travel:.2,jumpCancel:!0,hit:{radius:1.3,angle:90,band:`ground`,level:2,damage:16,stagger:30,blow:100,guardDamage:10,reaction:`launch`,hitstun:.5,hitstop:d,juggle:null}}),lunge:m({label:`Lunge`,startup:.15,active:.3,recovery:.4,travel:5,travelWindow:{from:.15,to:.45},keepsString:!0,hit:{radius:.5,angle:120,level:2,damage:20,stagger:40,blow:60,guardDamage:15,reaction:`knockAway`,push:4,hitstun:.45,hitstop:d,juggle:`interrupt`}}),guardBreak:m({label:`Guard Break`,startup:.4,active:.1,recovery:.5,travel:.5,hit:{radius:1.3,angle:80,band:`ground`,level:3,damage:18,stagger:40,blow:20,guardDamage:100,reaction:`guardBreak`,hitstun:.6,hitstop:d,juggle:null,unguardable:!0}}),A1:m({label:`A1`,startup:.08,active:.05,recovery:.2,travel:.2,usableOn:`air`,comboCancel:!0,skillCancel:!0,hit:{radius:1.2,low:-1.2,high:2,level:1,damage:8,stagger:15,blow:0,guardDamage:4,reaction:`flinch`,hitstun:.35,juggle:`extend`}}),A2:m({label:`A2`,startup:.08,active:.05,recovery:.2,travel:.2,usableOn:`air`,comboCancel:!0,skillCancel:!0,hit:{radius:1.2,low:-1.2,high:2,level:1,damage:9,stagger:15,blow:0,guardDamage:4,reaction:`flinch`,hitstun:.35,juggle:`extend`}}),A3:m({label:`A3`,startup:.12,active:.06,recovery:.3,travel:.2,usableOn:`air`,hit:{radius:1.3,angle:130,low:-1.2,high:2,level:2,damage:16,stagger:30,blow:60,guardDamage:10,reaction:`knockAway`,push:4,hitstun:.45,hitstop:d,juggle:`interrupt`}}),airSlam:m({label:`Air Slam`,startup:.15,active:1,recovery:.35,untilLanding:!0,usableOn:`air`,hit:{radius:1.3,angle:160,low:-.8,high:1.6,level:2,damage:24,stagger:40,blow:100,guardDamage:20,reaction:`slam`,hitstun:.5,hitstop:d,juggle:`interrupt`}}),parry:{label:`Parry`,startup:c(.05),active:c(.12),recovery:c(.35),untilLanding:!1,travel:null,tracking:f,hit:null,parryLevel:2,invulnerable:null,superArmor:null,cancels:{},usableOn:`ground`,keepsString:!0},dodge:{label:`Dodge`,startup:0,active:.3,recovery:0,untilLanding:!1,travel:{distance:3,from:0,to:.3},tracking:0,hit:null,parryLevel:null,invulnerable:{from:.05,to:.25},superArmor:null,cancels:{},usableOn:`ground`,keepsString:!1},cannonShot:m({label:`Cannon Shot`,startup:.4,active:.05,recovery:.55,hit:{radius:9,angle:8,offset:.6,high:3.6,level:2,damage:18,stagger:30,blow:30,guardDamage:15,reaction:`knockback`,push:1.5,hitstun:.4,juggle:`extend`}}),spinCutter:m({label:`Spin Cutter`,startup:.2,active:.4,recovery:.35,travel:.6,hit:{radius:1.9,angle:360,level:1,damage:8,stagger:15,blow:5,guardDamage:5,reaction:`flinch`,hitstun:.35,juggle:`extend`,rehit:.133}}),risingDrive:m({label:`Rising Drive`,startup:.25,active:.25,recovery:.45,travel:3.5,travelWindow:{from:.25,to:.5},jumpCancel:!0,hit:{radius:.9,angle:120,band:`ground`,level:2,damage:16,stagger:30,blow:100,guardDamage:10,reaction:`launch`,hitstun:.5,hitstop:d,juggle:null}}),shieldBash:m({label:`Shield Bash`,startup:.15,active:.2,recovery:.5,travel:.8,travelWindow:{from:.15,to:.35},parryLevel:3,hit:{radius:1.1,angle:120,level:2,damage:12,stagger:45,blow:20,guardDamage:40,reaction:`knockback`,push:2.5,hitstun:.5,hitstop:d,juggle:`interrupt`}}),tetherPull:m({label:`Tether Pull`,startup:.35,active:.05,recovery:.45,hit:{radius:6,angle:10,offset:.5,high:3.2,level:1,damage:6,stagger:50,blow:0,guardDamage:5,reaction:`knockback`,push:-4,hitstun:.5,juggle:`interrupt`}}),swing:m({label:`Swing`,startup:.6,active:.1,recovery:.7,travel:.8,travelWindow:p,tracking:120,hit:{radius:1.5,band:`ground`,level:1,damage:12,stagger:50,blow:10,guardDamage:20,reaction:`flinch`,hitstun:.4,juggle:null}}),bigSwing:m({label:`Big Swing`,startup:.6,active:.12,recovery:.9,travel:.8,travelWindow:p,tracking:120,hit:{radius:1.7,angle:140,level:2,damage:20,stagger:60,blow:100,guardDamage:40,reaction:`knockAway`,push:3,hitstun:.5,hitstop:d,juggle:`interrupt`}}),heavySwing:m({label:`Heavy Swing`,startup:.6,active:.12,recovery:.9,travel:.8,travelWindow:p,tracking:120,hit:{radius:1.7,angle:140,level:2,damage:26,stagger:60,blow:100,guardDamage:50,reaction:`knockAway`,push:4,hitstun:.5,hitstop:d,juggle:`interrupt`}}),quake:m({label:`Quake`,startup:.8,active:.1,recovery:1,tracking:0,hit:{radius:3.2,angle:360,band:`ground`,high:.8,level:3,damage:18,stagger:60,blow:100,guardDamage:40,reaction:`launch`,hitstun:.5,hitstop:d,juggle:null}}),bullCharge:m({label:`Bull Charge`,startup:.7,active:.5,recovery:.9,travel:6,travelWindow:{from:.7,to:1.2},tracking:90,armored:!0,hit:{radius:.9,angle:160,level:2,damage:22,stagger:60,blow:100,guardDamage:40,reaction:`knockAway`,push:4,hitstun:.5,hitstop:d,juggle:`interrupt`}}),tripleCleave:m({label:`Triple Cleave`,startup:.6,active:.75,recovery:.8,travel:1.8,travelWindow:{from:.6,to:1.35},tracking:120,hit:{radius:1.6,angle:130,level:1,damage:9,stagger:25,blow:10,guardDamage:10,reaction:`flinch`,hitstun:.4,juggle:`extend`,rehit:.25}}),crusher:m({label:`Crusher`,startup:.9,active:.1,recovery:1.1,travel:.6,travelWindow:{from:.7,to:.9},tracking:90,hit:{radius:2.3,angle:50,offset:.3,band:`ground`,level:3,damage:30,stagger:60,blow:100,guardDamage:100,reaction:`slam`,hitstun:.6,hitstop:d,juggle:null,unguardable:!0}}),riftWave:m({label:`Rift Wave`,startup:.75,active:.1,recovery:.8,tracking:60,hit:{radius:7.5,angle:14,offset:.6,band:`ground`,high:.7,level:2,damage:14,stagger:50,blow:20,guardDamage:25,reaction:`knockback`,push:2,hitstun:.5,juggle:null}})};function g(e){return e.startup+e.active+e.recovery}function _(e){return e.hit?(e.travel?.distance??0)+e.hit.offset+e.hit.radius:0}var v={string:[`L1`,`L2`,`L3`],airString:[`A1`,`A2`,`A3`],ground:{launcher:`launcher`,lunge:`lunge`,guardBreak:`guardBreak`,parry:`parry`,dodge:`dodge`},air:{launcher:`airSlam`},canJump:!0},y={label:`Player`,team:`heroes`,radius:.4,height:1.7,mass:1,moveSpeed:6,turnSpeed:1080,health:100,staggerThreshold:50,blowThreshold:100,guardDurability:null,refill:{delay:3,duration:1},armoredAttacks:!1,kit:v},b={skill1:`quake`,skill2:`bullCharge`,skill3:`tripleCleave`,skill4:`crusher`,skill5:`riftWave`},x={label:`Dummy`,team:`enemies`,radius:.45,height:1.8,mass:4,moveSpeed:2.5,turnSpeed:240,health:300,staggerThreshold:50,blowThreshold:100,guardDurability:60,refill:{delay:1,duration:.4},armoredAttacks:!1,kit:{string:[`swing`],airString:[],ground:{launcher:`bigSwing`,...b},air:{},canJump:!1}},S={player:y,partner:{...y,label:`Partner`,kit:{...v,ground:{...v.ground,skill1:`cannonShot`,skill2:`spinCutter`,skill3:`risingDrive`,skill4:`shieldBash`,skill5:`tetherPull`}}},dummy:x,heavyDummy:{...x,label:`Heavy`,blowThreshold:250,armoredAttacks:!0,kit:{...x.kit,string:[`heavySwing`],ground:b}}},C={none:{label:`No rest`,from:0,to:0},short:{label:`About 0.5 s`,from:.4,to:.6},normal:{label:`About 1 s`,from:.8,to:1.4},long:{label:`2–3 s`,from:2,to:3}},w={partner:{label:`Partner`,bodies:[`partner`],modes:[`follow`,`stand`,`guard`,`attack`,`auto`]},enemy:{label:`Enemy`,bodies:[`dummy`,`heavyDummy`],modes:[`stand`,`guard`,`attack`,`auto`]}},T=[`light`,`launcher`,`lunge`,`guardBreak`,`skill1`,`skill2`,`skill3`,`skill4`,`skill5`];function E(e){let{kit:t}=S[e];return T.flatMap(e=>{let n=e===`light`?t.string[0]:t.ground[e];return n?[{button:e,action:n}]:[]})}function D(e){let{bodies:t,modes:n}=w[e];return{body:t[0],mode:n[0],attacks:[...T],rest:`normal`,goal:null}}var O={reachMargin:.3,reguardDelay:1,follow:{start:2.6,stop:1.8}},k={width:20,depth:12},A={gravity:25,jumpApex:1.5,groundAcceleration:60,airAcceleration:18,maxSeparation:.15},j={resumeTime:.6},M={flinch:{duration:.7},knockback:{duration:.45},launch:{apex:2.5,airtime:1.2,down:.5},knockAway:{lift:5,down:.5},slam:{speed:18,bounce:3,down:.8},guardBroken:{duration:1.5,staggerMultiplier:2},repelled:{duration:.6}},N={floatSpeed:2.4,floatDecay:.92,floatGravity:8,maxTime:4},ee={gravity:8,slamSpeed:20},te={angle:120,justGuardTime:.1,justGuardLevel:3,clashAngle:120,clashWindow:.08},ne={radius:0,angle:0,offset:0,band:`both`,low:0,high:0,level:0,damage:10,stagger:10,blow:0,guardDamage:0,reaction:`flinch`,push:0,hitstun:.25,hitstop:c(.04),juggle:`extend`,unguardable:!0,rehit:null},re={defend:`Defend`,juggle:`Juggle`,guardBreak:`Guard break`,launch:`Launch`,slam:`Slam`,knockAway:`Knock away`,damage:`Damage`},ie=[`guardBreak`,`launch`,`knockAway`,`damage`],ae={move:`Move`,build:`Build up`,guardBreak:`Break guard`,launch:`Launch`,knockAway:`Knock away`,slam:`Slam`,strike:`Strike`,jump:`Jump after it`,air:`Air string`,airSlam:`Air slam`,defend:`Defend`},P={sight:{from:.14,to:.22},walkAhead:.4,tiers:{defend:1,juggle:2,guardBreak:3,launch:4,slam:5,knockAway:6,damage:7},cooldown:{length:4,penalty:.5},leaning:{distance:.06,current:.15,hitBy:.2,open:.2},giveUp:{time:3,tries:2},planner:{budget:3,maxSteps:3,maxNodes:200,stepCost:.3,buildCost:1},points:{rings:[.8,2.6,5],angles:16,every:.1,travel:.35,danger:.8,inTheWay:.5,lineWidth:.7,margin:.15,jump:1.4},handBack:.3,cards:{depth:3,next:.6,loose:.4,damage:.3,risk:.3,startup:.25,exposed:.7,ahead:.5,repeat:.15,noise:.06,mix:.5,least:.05,pause:.05,eager:{from:0,to:.5,perSecond:.4}},defend:{chance:.65,slip:.04,interrupt:.7,parry:.75,dodge:.6,guard:.55,noise:.35,stance:{chance:.5,within:3}},spacing:2.6,claim:.8},oe=[{side:`partner`,when:[`guardBroken`],goal:`launch`,why:`A broken guard is always worth a launch`}],F=(e,t,n,r,i=1)=>({label:e,unit:t,min:n,max:r,step:i}),se=[`startup`,`active`,`recovery`],ce={startup:F(`Startup`,`frames`,0,180),active:F(`Active`,`frames`,1,180),recovery:F(`Recovery`,`frames`,0,180)},le={damage:F(`Damage`,``,0,300),stagger:F(`Stagger`,``,0,300),blow:F(`Blow`,``,0,300),guardDamage:F(`Guard damage`,``,0,300),hitstun:F(`Hitstun`,`frames`,0,180),hitstop:F(`Freeze on contact`,`frames`,0,30),radius:F(`Radius`,`m`,.1,12,.1),angle:F(`Angle`,`°`,1,360),offset:F(`Offset forward`,`m`,-3,6,.1),low:F(`Lowest point`,`m`,-3,6,.1),high:F(`Highest point`,`m`,-3,6,.1),push:F(`Push`,`m`,-8,10,.1),level:F(`Level`,``,0,3)},ue=F(`Hits again after`,`frames`,2,180),de=F(`Travel`,`m`,-8,12,.1),fe=F(`Turns to the target`,`°/s`,0,3600,10),pe=F(`Parry level`,``,0,3),me=[...t,`invulnerable`,`superArmor`,`travel`];function he(e,t){return t===`invulnerable`||t===`superArmor`||t===`travel`?e[t]:e.cancels[t]??null}function ge(e,t,n){let r=n&&function(e,t){let n=o(t),r=Math.min(n-1,Math.max(0,o(e.from))),i=Math.min(n,Math.max(r+1,o(e.to)));return{from:s(r),to:s(i)}}(n,g(e));if(t===`travel`)return{...e,travel:r&&{distance:e.travel?.distance??1,...r}};if(t===`invulnerable`||t===`superArmor`)return{...e,[t]:r};let i={...e.cancels};return r?i[t]=r:delete i[t],{...e,cancels:i}}function _e(e,t,n){let{min:r,max:i}=ce[t],a=Math.min(i,Math.max(r,Math.round(n))),c=a-o(e[t]),l=o(e.startup),u={startup:l,active:l+o(e.active),recovery:o(g(e))},d=u[t],f=e=>e>=d?e+c:Math.min(e,d+c),p={...e,[t]:s(a)};for(let n of me){let r=he(e,n);if(!r)continue;let[i,a]=[o(r.from),o(r.to)],l=t===`recovery`&&a===u.recovery&&i>u.active;p=ge(p,n,{from:s(l?Math.max(u.active,i+c):f(i)),to:s(f(a))})}return p}function ve(e,t){if(!e.hit)return e;let n={...e.hit,...t};return n.juggle=n.band===`ground`?null:n.juggle??`interrupt`,n.high<n.low&&(n.high=n.low),{...e,hit:n}}function ye(e){let t=o(e.active)+o(e.recovery);return{onHit:o(e.hit?.hitstun??0)-t,onGuard:-t}}function be(e){return{...h,...e}}function xe(e,t){return JSON.stringify(Se(e))===JSON.stringify(Se(t))}function Se(e){return typeof e==`number`?Math.round(e*1e6)/1e6:typeof e!=`object`||!e?e:Object.entries(e).sort(([e],[t])=>e<t?-1:1).map(([e,t])=>[e,Se(t)])}function I(e){let t={};for(let[n,r]of Object.entries(L(e,`Frame data`))){let e=Ce(n);t[e]=we(e,r)}return t}function Ce(e){if(typeof e!=`string`||!Object.hasOwn(h,e))throw Error(`Unknown action: ${String(e)}`);return e}function we(e,t){let a=h[e],o=L(t,e),s=t=>`${e}: ${t}`,c=e=>z(o[e],ce[e],s(e)),l=(e,t)=>{if(e==null)return null;let n=L(e,s(t)),r=F(t,`frames`,0,540);return{from:z(n.from,r,s(t)),to:z(n.to,r,s(t))}},u={...a,startup:c(`startup`),active:c(`active`),recovery:c(`recovery`),tracking:z(o.tracking,fe,s(`tracking`)),parryLevel:o.parryLevel===null?null:z(o.parryLevel,pe,s(`parryLevel`)),travel:null,invulnerable:null,superArmor:null,cancels:{}},d=L(o.cancels,s(`cancels`));for(let e of me){let t=l(e===`invulnerable`||e===`superArmor`||e===`travel`?o[e]:d[e],e);t&&(u=ge(u,e,t))}if(u.travel){let{distance:e}=L(o.travel,s(`travel`));u={...u,travel:{...u.travel,distance:z(e,de,s(`travel distance`))}}}if(!a.hit)return u;let f=L(o.hit,s(`hit`)),p=Object.entries(le).map(([e,t])=>[e,z(f[e],t,s(e))]);return ve(u,{...Object.fromEntries(p),band:R(f.band,r,s(`band`)),reaction:R(f.reaction,n,s(`reaction`)),juggle:f.juggle===null?null:R(f.juggle,i,s(`juggle`)),rehit:f.rehit===null?null:z(f.rehit,ue,s(`rehit`)),unguardable:f.unguardable===!0})}function Te(t,n){let r=L(n,`Setup`),{bodies:i,modes:a}=w[t];return{body:R(r.body,i,`${t} body`),mode:R(r.mode,a,`${t} mode`),attacks:Ee(r.attacks,`${t} attacks`).map(n=>R(n,e,`${t} attack`)),rest:R(r.rest,Object.keys(C),`${t} rest`),goal:r.goal==null?null:R(r.goal,ie,`${t} goal`)}}function L(e,t){if(typeof e!=`object`||!e||Array.isArray(e))throw Error(`${t} must be an object`);return e}function Ee(e,t){if(!Array.isArray(e))throw Error(`${t} must be a list`);return e}function R(e,t,n){let r=t.find(t=>t===e);if(r===void 0)throw Error(`${n} is unknown: ${String(e)}`);return r}function z(e,{unit:t,min:n,max:r,step:i},a){if(typeof e!=`number`||!Number.isFinite(e))throw Error(`${a} must be a number`);if(t!==`frames`&&i>=1&&!Number.isInteger(e))throw Error(`${a} must be a whole number`);let s=t===`frames`?o(e):e;if(s<n||s>r)throw Error(`${a} must be between ${n} and ${r}${t===`frames`?` frames`:``}`);return t===`frames`?c(e):e}var et={protect:`Protect`,sync:`Sync attack`,trigger:`Trigger attack`,launch:`Launch`},tt={waveform:`Waveform`,countdown:`Countdown`},nt={on:`Holo Link`,attention:`Attention`,distance:`Distance`,availability:`Availability`,symbol:`Call symbol`},rt={size:{label:`Size`,unit:`m`,min:1,max:2,step:.1},barHeight:{label:`Bar height`,unit:`%`,min:50,max:150,step:5},opacity:{label:`Opacity`,unit:`%`,min:20,max:100,step:5},near:{label:`Near up to`,unit:`m`,min:1,max:15,step:.5},far:{label:`Far from`,unit:`m`,min:1,max:15,step:.5},shortWait:{label:`Short wait up to`,unit:`s`,min:.1,max:1,step:.05}},it={on:!0,attention:!0,distance:!0,availability:!0,symbol:!0,style:`waveform`,size:1.4,barHeight:100,opacity:90,near:3,far:6,shortWait:.35,colors:{protect:`#2fb88e`,sync:`#ff7ac6`,trigger:`#9089ee`,launch:`#d2f25a`}},at={requestTime:4,settleTime:.9,planTime:5,successTime:.9,countdown:[7,5,3,1],barHeight:.8,barGap:.2,barLengths:{near:.2,mid:.4,far:.65},restingAttention:.4};function ot(e){let t=ct(e),n=ct(t.colors),r=e=>typeof t[e]==`boolean`?t[e]:it[e],i=e=>{let n=t[e],{min:r,max:i}=rt[e];return typeof n==`number`&&n>=r&&n<=i?n:it[e]},a=e=>{let t=n[e];return typeof t==`string`&&/^#[0-9a-f]{6}$/i.test(t)?t.toLowerCase():it.colors[e]},o=Object.fromEntries(Object.keys(nt).map(e=>[e,r(e)])),s=Object.fromEntries(Object.keys(rt).map(e=>[e,i(e)])),c={...o,...s,style:typeof t.style==`string`&&Object.hasOwn(tt,t.style)?t.style:it.style,colors:Object.fromEntries(Object.keys(et).map(e=>[e,a(e)]))};return c.near>c.far&&Object.assign(c,{near:it.near,far:it.far}),c}function st(e,t,n){let r={...e,[t]:n};return t===`near`&&(r.far=Math.max(r.far,n)),t===`far`&&(r.near=Math.min(r.near,n)),r}function ct(e){return typeof e==`object`&&e?e:{}}function lt(){return{goal:null,plan:[],step:0,cards:[],idle:``,samples:[],spot:null,seen:[],decisions:[]}}function ut(e){let t=e=>Math.round(e*100)/100;return e.filter(e=>e.total>-1/0).map(e=>({card:e.card.action,score:t(e.total),goal:t(e.goal),damage:t(e.damage),next:t(e.next),risk:t(e.risk),then:e.then}))}var dt=1e-6,ft=Math.PI/180;function pt(e,t,n){return Math.min(n,Math.max(t,e))}function mt(e){let t=Math.PI*2;return e-t*Math.round(e/t)}function ht(e,t,n){return mt(e+pt(mt(t-e),-n,n))}function gt(e,t){return Math.atan2(t.y-e.y,t.x-e.x)}function _t(e,t){return Math.hypot(t.x-e.x,t.y-e.y)}function vt(e,t){return e!=null&&t>=e.from-1e-6&&t<e.to-1e-6}function yt(e,t,n){return e+pt(t-e,-n,n)}function bt(e,t,n,r,i){let a=S[t];return{id:e,def:t,x:n,y:r,z:0,vx:0,vy:0,vz:0,facing:i,status:{kind:`free`},hitstop:0,health:a.health,stagger:0,blow:0,guardDurability:a.guardDurability,calm:0,juggle:{time:0,hits:0},string:{next:0,left:0,held:!1},airString:0,buffer:null,pinnedTarget:null}}function B(e){return S[e.def]}function xt(e,t){return t===null?null:e.fighters.find(e=>e.id===t)??null}function St(e,t){let n=B(t).team;return e.fighters.filter(e=>B(e).team!==n)}function Ct(e){return e.z>0||e.vz>0}function wt(e){return e.status.kind===`juggled`||e.status.kind===`knockedAway`||e.status.kind===`slammed`}function Tt(e){return e.status.kind===`action`?e.status.data:null}function Et(e){if(e.status.kind!==`action`)return null;let{startup:t,active:n}=e.status.data;return vt({from:0,to:t},e.status.time)?`startup`:vt({from:t,to:t+n},e.status.time)?`active`:`recovery`}function en(e,t){return e.status.kind===`action`&&vt(e.status.data.cancels[t],e.status.time)}function tn(e){return e.status.kind===`action`&&vt(e.status.data.invulnerable,e.status.time)}function nn(e){if(e.status.kind!==`action`)return!1;let{data:t,time:n}=e.status;return vt(t.superArmor,n)||B(e).armoredAttacks&&t.hit!==null}var rn=[`hitstun`,`flinch`,`guardBroken`,`repelled`,`knockedDown`];function an(e){return rn.includes(e.kind)}function on(e,t,n){return Math.abs(mt(gt(e,t)-e.facing))<=n/2*ft}function sn(e,t){let n=xt(e,t.pinnedTarget);if(n)return n;let r=St(e,t),i=r.filter(e=>on(t,e,180));return cn(t,i.length>0?i:r)}function cn(e,t){let n=null;for(let r of t)(!n||_t(e,r)<_t(e,n))&&(n=r);return n}function ln(e){e.rng=e.rng+0x6d2b79f5|0;let t=e.rng;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function un(e,t){return t.from+ln(e)*(t.to-t.from)}var V={move:{x:0,y:0},press:[],guard:!1,cycleTarget:!1},dn={light:`combo`,launcher:`skill`,lunge:`skill`,guardBreak:`skill`,parry:`move`,dodge:`dodge`,jump:`jump`,skill1:`skill`,skill2:`skill`,skill3:`skill`,skill4:`skill`,skill5:`skill`},fn=Math.sqrt(2*A.gravity*A.jumpApex);function pn(e,t){return e.status.kind===`free`||e.status.kind===`guard`||en(e,dn[t])||en(e,`move`)?mn(e,t):null}function mn(e,t){let{kit:n}=B(e),r=Ct(e);return t===`jump`?n.canJump&&!r?`jump`:null:t===`light`?(r?n.airString[e.airString]:n.string[e.string.next])??null:(r?n.air:n.ground)[t]??null}function hn(e,t,n){let r=n.press.at(-1);r&&(t.buffer={button:r,age:0}),n.cycleTarget&&function(e,t){let n=St(e,t).map(e=>e.id);t.pinnedTarget=n[(t.pinnedTarget===null?-1:n.indexOf(t.pinnedTarget))+1]??null}(e,t)}function gn(e,t,n){if(t.buffer){let r=pn(t,t.buffer.button);if(r){t.buffer=null,r===`jump`?function(e,t){Sn(e);let n=B(e).moveSpeed;e.status={kind:`free`},e.vx=t.move.x*n,e.vy=t.move.y*n,e.vz=fn}(t,n):yn(e,t,r,n);return}t.buffer.age+=a,t.buffer.age>=.199999&&(t.buffer=null)}let r=t.status.kind===`free`||en(t,`move`);n.guard&&r&&!Ct(t)?(Cn(t),t.guardDurability===0&&(t.guardDurability=B(t).guardDurability),t.status={kind:`guard`,time:0}):(!n.guard&&t.status.kind===`guard`||t.status.kind===`action`&&en(t,`move`)&&_n(n))&&vn(t)}function _n(e){return Math.hypot(e.move.x,e.move.y)>.1}function vn(e){wn(e),e.status={kind:`free`}}function yn(e,t,n,r){let i=e.actions[n],{kit:a}=B(t);if(wn(t),i.usableOn===`air`){let e=a.airString.indexOf(n);e>=0&&(t.airString=e+1),t.vz=Math.max(t.vz,-1)}else if(a.string.includes(n)){let e=a.string.indexOf(n)+1,r=i.cancels.combo;e<a.string.length&&r?t.string={next:e,left:r.to,held:!1}:Sn(t)}else i.keepsString?Cn(t):Sn(t);let o=null;if(n===`dodge`){let e=_n(r);o=e?Math.atan2(r.move.y,r.move.x):t.facing+Math.PI,e&&(t.facing=o)}t.status={kind:`action`,action:n,data:i,time:0,targetId:sn(e,t)?.id??null,heading:o,spent:[]},t.vx=0,t.vy=0,e.events.push({type:`action`,id:t.id,action:n})}var bn=1.5;function xn(e,t,n){t.z=e.actions[n].usableOn===`air`?Math.max(t.z,bn):0,t.vz=0,t.hitstop=0,t.buffer=null,t.airString=0,Sn(t),yn(e,t,n,V)}function Sn(e){e.string={next:0,left:0,held:!1}}function Cn(e){e.string.next>0&&(e.string.held=!0)}function wn(e){e.string.held&&(e.string={...e.string,left:j.resumeTime,held:!1})}function Tn(e){e.string.next===0||e.string.held||(e.string.left-=a,e.string.left<=1e-6&&Sn(e))}function En(e){if(e.status.kind!==`action`)return!1;let t=e.status.data;if(e.status.time+=a,er(e),t.untilLanding&&Ct(e)){let n=t.startup+t.active-a;e.status.time=Math.min(e.status.time,n)}return e.status.time>=g(t)-dt}function er(e){if(e.status.kind!==`action`||!e.status.data.hit?.rehit)return;let{time:t,data:n}=e.status,r=o(t-n.startup);r>0&&r%o(n.hit.rehit)===0&&(e.status.spent=[])}function tr(e){if(e.status.kind!==`action`)return null;let t=e.status.data;return t.untilLanding?e.status.time<t.startup-1e-6?0:-ee.slamSpeed:null}var nr=4*M.launch.apex/M.launch.airtime,rr=8*M.launch.apex/M.launch.airtime**2;function ir(e,t,n){return(t+Math.sqrt(t*t+2*n*e))/n}function ar(e,t,n){or(e,t,n),sr(t,n),cr(t),t.x+=t.vx*a,t.y+=t.vy*a,dr(e,t)}function or(e,t,n){if(t.status.kind===`action`){let n=t.status.data,r=xt(e,t.status.targetId);r&&t.status.time<=n.startup+1e-6&&(t.facing=ht(t.facing,gt(t,r),n.tracking*ft*a));return}if(t.status.kind!==`free`&&t.status.kind!==`guard`)return;let r=B(t).turnSpeed*ft*a;if(t.status.kind===`free`&&Math.hypot(n.move.x,n.move.y)>.1)t.facing=ht(t.facing,Math.atan2(n.move.y,n.move.x),r);else{let n=sn(e,t);n&&(t.facing=ht(t.facing,gt(t,n),r))}}function sr(e,t){if(wt(e))return;let n=e.status.kind===`free`,r=Math.max(1,Math.hypot(t.move.x,t.move.y)),i=n?B(e).moveSpeed/r:0,o=(Ct(e)&&n?A.airAcceleration:A.groundAcceleration)*a;Ct(e)&&n&&Math.hypot(t.move.x,t.move.y)<.1||(e.vx=yt(e.vx,t.move.x*i,o),e.vy=yt(e.vy,t.move.y*i,o))}function cr(e){if(e.status.kind===`knockback`){let{time:t,distance:n,heading:r}=e.status,i=e=>{let t=1-pt(e/M.knockback.duration,0,1);return n*(1-t*t)};lr(e,r,i(t)-i(t-a));return}let t=Tt(e);if(e.status.kind!==`action`||!t?.travel||e.status.spent.length>0)return;let{from:n,to:r,distance:i}=t.travel,o=e=>i*pt((e-n)/(r-n),0,1),s=e.status.time;lr(e,e.status.heading??e.facing,o(s)-o(s-a))}function lr(e,t,n){e.x+=Math.cos(t)*n,e.y+=Math.sin(t)*n}function ur(e){return e.status.kind===`juggled`?e.juggle.time>=N.maxTime?A.gravity:e.status.floating>1e-6?N.floatGravity:rr:e.status.kind===`action`?ee.gravity:A.gravity}function dr(e,t){if(!Ct(t))return;let n=tr(t);n===null?t.vz-=ur(t)*a:t.vz=n,t.z+=(t.vz+(n===null?ur(t)*a/2:0))*a,t.z<=0&&fr(e,t)}function fr(e,t){switch(t.z=0,t.vz=0,t.vx=0,t.vy=0,t.airString=0,t.calm=0,e.events.push({type:`land`,id:t.id}),t.status.kind){case`action`:{let e=t.status.data;e.untilLanding?t.status.time=e.startup+e.active:t.status={kind:`free`};break}case`juggled`:pr(t,M.launch.down);break;case`knockedAway`:pr(t,M.knockAway.down);break;case`slammed`:t.status.bounced?pr(t,M.slam.down):(t.status.bounced=!0,t.vz=M.slam.bounce)}}function pr(e,t){e.status={kind:`knockedDown`,left:t},e.juggle={time:0,hits:0},Sn(e)}function mr(e){let t=B(e).radius;e.x=pt(e.x,t,k.width-t),e.y=pt(e.y,t,k.depth-t)}function hr(e){for(let t=0;t<e.fighters.length;t++)for(let n=t+1;n<e.fighters.length;n++){let r=e.fighters[t],i=e.fighters[n];if(!gr(r)||!gr(i)||Math.abs(r.z-i.z)>Math.min(B(r).height,B(i).height))continue;let a=Math.hypot(i.x-r.x,i.y-r.y),o=B(r).radius+B(i).radius-a;if(o<=0)continue;let s=a>1e-6?gt(r,i):r.facing,c=Math.min(o,A.maxSeparation),l=B(i).mass/(B(r).mass+B(i).mass);lr(r,s,-c*l),lr(i,s,c*(1-l))}}function gr(e){return wt(e)||e.status.kind===`knockedDown`?!1:e.status.kind!==`action`||e.status.action!==`dodge`}function _r(e,t){let n=e-(t+1);return n>=1?`attackerRepelled`:n===0?`nullified`:n===-1?`bothRepelled`:`defenderRepelled`}var vr=[`launch`,`slam`,`knockAway`];function yr(e,t){let n=B(e),r=e.status.kind===`guardBroken`?M.guardBroken.staggerMultiplier:1,i=e.stagger+t.stagger*r,a=e.blow+t.blow,o=e.status.kind===`knockedDown`||nn(e),s=a>=n.blowThreshold?`blow`:i>=n.staggerThreshold?`stagger`:null;return o?{stagger:i,blow:a,crossed:s,result:null,armored:o}:Ct(e)?t.juggle===`extend`?{...s?{stagger:0,blow:0}:{stagger:i,blow:a},crossed:s,result:`float`,armored:o}:{stagger:0,blow:0,crossed:s,result:t.reaction===`slam`?`slam`:`knockAway`,armored:o}:e.status.kind===`guard`&&t.reaction===`guardBreak`?{stagger:0,blow:0,crossed:s,result:`guardBreak`,armored:o}:s?{stagger:0,blow:0,crossed:s,result:s===`stagger`&&vr.includes(t.reaction)?`flinch`:t.reaction,armored:o}:{stagger:i,blow:a,crossed:s,result:null,armored:o}}function br(e,t,n){let r=Ct(n);if(t.band===`ground`&&r||t.band===`air`&&!r)return!1;let i=B(n);if(n.z>e.z+t.high||n.z+i.height<e.z+t.low)return!1;let a={x:e.x+Math.cos(e.facing)*t.offset,y:e.y+Math.sin(e.facing)*t.offset},o=_t(a,n);return o<=i.radius?!0:o-i.radius>t.radius?!1:Math.abs(mt(gt(a,n)-e.facing))<=t.angle/2*ft+Math.asin(Math.min(1,i.radius/o))}function xr(e){return Et(e)===`active`?Tt(e)?.hit??null:null}function Sr(e){let t=[];for(let n of e.fighters){let r=xr(n);if(!r||n.status.kind!==`action`)continue;let{action:i}=n.status;for(let a of St(e,n))wr(n,a)||tn(a)||br(n,r,a)&&t.push({attacker:n,target:a,hit:r,action:i})}return t}function Cr(e){if(e.status.kind!==`action`||e.status.data.parryLevel!==null)return null;let{hit:t,startup:n}=e.status.data,r=n-e.status.time<=te.clashWindow+dt;return t&&r&&Et(e)!==`recovery`?t:null}function wr(e,t){return e.status.kind===`action`&&e.status.spent.includes(t.id)}function Tr(e,t){e.status.kind===`action`&&e.status.spent.push(t.id)}function Er(e,t){let n=t;for(let{attacker:r,target:i,hit:a}of t){let t=Cr(i);if(!t||Tt(r)?.parryLevel!=null||wr(i,r)||wr(r,i)||!(on(r,i,te.clashAngle)&&on(i,r,te.clashAngle))||!br(i,t,r))continue;let[o,s]=a.level>=t.level?[r,i]:[i,r],c=_r(Math.max(a.level,t.level),Math.min(a.level,t.level));e.events.push({type:`clash`,ids:[o.id,s.id],outcome:c}),Tr(s,o),c!==`attackerRepelled`&&Tr(o,s),ni(o,s,c),li(o,s,Math.max(a.hitstop,t.hitstop)),n=n.filter(e=>(e.attacker!==s||e.target!==o)&&(e.attacker!==o||e.target!==s||c===`attackerRepelled`))}return n}function ei(e,{attacker:t,target:n,hit:r,action:i}){Tr(t,n);let a=on(n,t,te.angle);if(a&&Et(n)===`active`){let i=Tt(n)?.parryLevel;if(i!=null)return ti(e,t,n,r,i,!1)}if(a&&n.status.kind===`guard`&&!r.unguardable)return vt({from:0,to:te.justGuardTime},n.status.time)?ti(e,t,n,r,te.justGuardLevel,!0):ii(e,t,n,r);ai(e,t,n,r,i)}function ti(e,t,n,r,i,a){let o=_r(i,r.level);e.events.push({type:`parry`,attackerId:t.id,targetId:n.id,justGuard:a,outcome:o}),ni(n,t,o),n.calm=0,li(t,n,r.hitstop)}function ni(e,t,n){(n===`attackerRepelled`||n===`bothRepelled`)&&ri(t),(n===`defenderRepelled`||n===`bothRepelled`)&&ri(e)}function ri(e){Sn(e),e.status={kind:`repelled`,left:M.repelled.duration}}function ii(e,t,n,r){e.events.push({type:`block`,attackerId:t.id,targetId:n.id}),n.calm=0,li(t,n,r.hitstop),n.guardDurability!==null&&(n.guardDurability=Math.max(0,n.guardDurability-r.guardDamage),n.guardDurability===0&&ci(e,t,n,`guardBreak`,r))}function ai(e,t,n,r,i){let a=Ct(n),o=yr(n,r);n.stagger=o.stagger,n.blow=o.blow,n.health=Math.max(1,n.health-r.damage),n.calm=0,e.events.push({type:`hit`,attackerId:t?.id??null,targetId:n.id,action:i,damage:r.damage,armored:o.armored,airborne:a}),li(t,n,r.hitstop),o.armored||(n.status.kind===`action`&&Et(n)===`startup`&&e.events.push({type:`interrupt`,targetId:n.id,action:n.status.action}),Sn(n),o.result===`float`?si(t,n,r):o.result?ci(e,t,n,o.result,r):oi(n,`hitstun`,r.hitstun))}function oi(e,t,n){an(e.status)&&e.status.left>=n||(e.status={kind:t,left:n})}function si(e,t,n){let r=t.juggle.time>=N.maxTime;t.vx=0,t.vy=0,r||(t.vz=N.floatSpeed*N.floatDecay**t.juggle.hits),t.juggle.hits+=1,t.status={kind:`juggled`,floating:r?0:n.hitstun},e&&Ct(e)&&!r&&(e.vz=t.vz)}function ci(e,t,n,r,i){let a=t?gt(t,n):n.facing+Math.PI;switch(n.stagger=0,n.blow=0,e.events.push({type:`reaction`,targetId:n.id,reaction:r}),r){case`flinch`:oi(n,`flinch`,M.flinch.duration);break;case`knockback`:n.status={kind:`knockback`,time:0,distance:i.push,heading:a};break;case`guardBreak`:n.guardDurability!==null&&(n.guardDurability=0),n.status={kind:`guardBroken`,left:M.guardBroken.duration};break;case`launch`:n.vx=0,n.vy=0,n.vz=nr,n.status={kind:`juggled`,floating:0};break;case`knockAway`:{n.vz=M.knockAway.lift;let e=(i.push||2)/ir(n.z,n.vz,A.gravity);n.vx=Math.cos(a)*e,n.vy=Math.sin(a)*e,n.status={kind:`knockedAway`};break}case`slam`:{let e=!Ct(n);n.vx=0,n.vy=0,n.vz=e?M.slam.bounce:-M.slam.speed,n.status={kind:`slammed`,bounced:e}}}}function li(e,t,n){e&&(e.hitstop=Math.max(e.hitstop,n)),t.hitstop=Math.max(t.hitstop,n)}var ui=[`launcher`,`lunge`,`guardBreak`,`skill1`,`skill2`,`skill3`,`skill4`,`skill5`],di=[`light`,...ui];function fi(e,t){return di.filter(e=>t.includes(e)).flatMap(t=>{let n=pn(e,t);return n&&n!==`jump`?[{button:t,action:n}]:[]})}function pi(e,t,n=!1){let{kit:r}=B(e);return di.filter(e=>t.includes(e)).flatMap(e=>{let t=e===`light`?(n?r.airString:r.string)[0]:(n?r.air:r.ground)[e];return t?[{button:e,action:t}]:[]})}function mi(e,t,n,r){let{kit:i}=B(t),a=e.actions[n.action],o=a.usableOn===`air`,s=[],c=o?i.airString:i.string,l=c[c.indexOf(n.action)+1];if(a.cancels.combo&&c.includes(n.action)&&l&&s.push({card:{button:`light`,action:l},from:a.cancels.combo.from}),a.cancels.skill)for(let e of ui){let t=(o?i.air:i.ground)[e];t&&r.includes(e)&&s.push({card:{button:e,action:t},from:a.cancels.skill.from})}return s}function hi(e,t,n){let{hit:r,usableOn:i}=t;if(!r)return!1;if(i===`air`)return e===`air`?r.juggle===`extend`:e===`airSlam`&&r.reaction===`slam`;switch(e){case`build`:case`strike`:return!0;case`guardBreak`:return r.unguardable||n.guardDurability!==null&&r.guardDamage>=n.guardDurability;case`launch`:case`knockAway`:case`slam`:return r.reaction===e;default:return!1}}function gi(e,t,n){let r=[...pi(t,n),...pi(t,n,!0)];return Math.max(0,...r.map(({action:t})=>e.actions[t].hit).map(e=>e&&[`launch`,`slam`,`knockAway`].includes(e.reaction)?e.blow:0))}function _i(e){return B(e).kit.canJump&&!Ct(e)&&pn(e,`jump`)===`jump`}function vi(e,t){let n=Math.max(0,t-e.hitstop),r={...e,hitstop:Math.max(0,e.hitstop-t)};if(Ct(e))return xi(r,e,n),r;let{status:i}=e;if(i.kind===`free`)yi(r,e.vx,e.vy,Math.min(n,P.walkAhead));else if(i.kind===`knockback`){let e=e=>i.distance*(1-(1-pt(e/M.knockback.duration,0,1))**2),t=e(i.time+n)-e(i.time);yi(r,Math.cos(i.heading),Math.sin(i.heading),t),i.time+n>=M.knockback.duration&&(r.status={kind:`free`})}else if(an(i))r.status=i.left>n?{...i,left:i.left-n}:{kind:`free`};else if(i.kind===`action`){let t=i.spent.length>0?0:bi(i.data,i.time+n)-bi(i.data,i.time),a=i.heading??e.facing;yi(r,Math.cos(a),Math.sin(a),t),r.status={...i,time:i.time+n}}return r}function yi(e,t,n,r){e.x+=t*r,e.y+=n*r}function bi({travel:e},t){return e?e.distance*pt((t-e.from)/(e.to-e.from),0,1):0}function xi(e,t,n){yi(e,t.vx,t.vy,n);let r=(e,t,n)=>({z:e.z+e.vz*n-t*n*n/2,vz:e.vz-t*n}),i={z:t.z,vz:t.vz};if(t.status.kind===`juggled`&&t.juggle.time<N.maxTime){let e=Math.min(n,t.status.floating);i=r(r(i,N.floatGravity,e),rr,n-e)}else i=r(i,t.status.kind===`action`?ee.gravity:A.gravity,n);e.z=Math.max(0,i.z),e.vz=i.z>0?i.vz:0,i.z>0||(e.vx=e.vy=0,e.status=wt(t)?{kind:`knockedDown`,left:.5}:{kind:`free`})}function Si(e){let t=0;for(;t<3&&Ct(vi(e,t));)t+=a*2;return t}function Ci(e,t,n,r){let i=vi(t,n.startup),a=ht(e.facing,gt(e,i),n.tracking*ft*n.startup),o=Math.max(0,_t(e,i)-B(e).radius-B(t).radius),s=Math.min(bi(n,r),o),c={...e,facing:a,x:e.x+Math.cos(a)*s,y:e.y+Math.sin(a)*s};if(n.usableOn===`ground`)return c;if(n.untilLanding)c.z=Math.max(0,e.z-ee.slamSpeed*Math.max(0,r-n.startup));else if(c.z=e.z+Math.max(e.vz,-1)*r-ee.gravity*r*r/2,c.z<=0)return null;return c}function wi(e,t,n){if(!n.hit)return null;let r=n.untilLanding?12:4,i=n.untilLanding?e.z/ee.slamSpeed+a:n.active-a;for(let a=0;a<=r;a++){let o=n.startup+i*a/r,s=Ci(e,t,n,o);if(s&&br(s,n.hit,vi(t,o)))return o}return null}var Ti=`here`,Ei=`contact`;function ea(e){switch(e.status.kind){case`juggled`:return`airborne`;case`knockedAway`:return`away`;case`slammed`:case`knockedDown`:return`down`;case`guardBroken`:return`guardBroken`;case`hitstun`:case`flinch`:case`repelled`:case`knockback`:return`staggered`;case`guard`:return`guarding`;case`action`:return Et(e)===`recovery`?`recovering`:`attacking`;case`free`:return Ct(e)?`jumping`:`ground`}}function ta(e){let{status:t,hitstop:n}=e;return t.kind===`knockedDown`?0:an(t)?t.left+n:t.kind===`knockback`?M.knockback.duration-t.time+n:t.kind===`action`&&Et(e)===`recovery`&&!nn(e)?Math.max(0,g(t.data)-t.time)+n:0}function na(e,t){let n=B(e).blowThreshold-e.blow;return n<=t?`high`:n<=t*2?`mid`:`low`}function ra(e,t,n,{hit:r,active:i}){let a=r,o=n.status.kind===`guard`&&on(n,t,te.angle)&&!a.unguardable,s=o&&n.guardDurability!==null&&a.guardDamage>=n.guardDurability;if(o&&!s){let t=n.guardDurability===null?0:a.guardDamage/n.guardDurability;return{after:{...n,guardDurability:(n.guardDurability??0)-a.guardDamage},goal:e.goal===`guardBreak`?t*.5:-.2,damage:0,stun:0,allowed:!e.claimed}}let c=s?{stagger:0,blow:0,result:`guardBreak`,armored:!1}:yr(n,a);return{after:{...n,stagger:c.stagger,blow:c.blow,status:sa(n,c.result,a,c.armored)},goal:aa(e.goal,c.result,a,n,ia(a,i)),damage:s?0:a.damage*ia(a,i)/25,stun:c.armored?0:oa(c.result,a),allowed:!e.claimed||(Ct(n)?c.result===`float`:c.result===null)}}function ia(e,t){return e.rehit?Math.max(1,.8*(1+Math.floor(t/e.rehit))):1}function aa(e,t,n,r,i){return e===`damage`?n.damage*i/30:t==={launch:`launch`,slam:`slam`,knockAway:`knockAway`,guardBreak:`guardBreak`,juggle:`float`}[e]?e===`juggle`?.6:1:e===`juggle`?-1:e===`guardBreak`?0:t===`knockback`||t===`knockAway`||t===`slam`||t===`launch`?-.3:.4*Math.min(1,n.blow/B(r).blowThreshold)}function oa(e,t){switch(e){case`flinch`:return M.flinch.duration;case`knockback`:return M.knockback.duration;case`guardBreak`:return M.guardBroken.duration;case`launch`:return M.launch.airtime;case`slam`:case`knockAway`:return 1;default:return t.hitstun}}function sa(e,t,n,r){return r?e.status:t===`float`||t===`launch`?{kind:`juggled`,floating:n.hitstun}:t===`guardBreak`?{kind:`guardBroken`,left:M.guardBroken.duration}:t===`knockAway`?{kind:`knockedAway`}:t===`slam`?{kind:`slammed`,bounced:!0}:{kind:`hitstun`,left:oa(t,n)}}function ca({cancels:e},t){return Math.min(t,...[e.combo,e.skill,e.move,e.jump].map(e=>e?.from??1/0))}function la(e,t,n){let r=ca(e,g(e))-t-n;return r>0?P.cards.risk*Math.min(1,r):P.cards.ahead*Math.max(-.4,r)}function ua(e,t,n,r){return e+t*P.cards.damage-n-r.startup*P.cards.startup}function da(e,t,n,r,i,a,o){let s={value:0,then:[]};if(o<=1)return s;let c=_t(t,n)-B(n).radius;for(let{card:l,from:u}of mi(e.w,t,r,e.allowed)){let r=e.w.actions[l.action],{hit:d}=r;if(!d||c>_(r)||d.band===`ground`&&Ct(n))continue;let f=ra(e,t,n,r);if(!f.allowed)continue;let p=u-i+r.startup<=a?1:P.cards.loose,m=la(r,r.startup,f.stun),h=f.goal>=1?{value:0,then:[]}:da(e,t,f.after,l,r.startup,f.stun,o-1),g=p*(ua(f.goal,f.damage,m,r)+P.cards.next*h.value);g>s.value&&(s={value:g,then:[l.action,...h.then]})}return s}function fa(e,t,n){let{w:r,self:i,target:a,step:o}=e,s=ta(a)===0&&!wt(a)&&_t(i,a)<3;return t.map(t=>{let c=r.actions[t.action],l={card:t,total:-1/0,goal:0,damage:0,next:0,risk:0,touches:null,then:[]},u=wi(i,a,c);if(u===null)return l;let d=vi(a,u),f=Math.max(0,_t(i,d)-B(i).radius-B(d).radius),p=Math.min(f,c.travel?.distance??0)/Math.max(.01,_t(i,d)),m={...i,x:i.x+(d.x-i.x)*p,y:i.y+(d.y-i.y)*p},h=ra(e,m,d,c);if(!h.allowed)return{...l,touches:u};let g=la(c,u,h.stun)+(s&&!c.superArmor?P.cards.exposed*c.startup:0),_=h.goal>=1?{value:0,then:[]}:da(e,m,h.after,t,u,h.stun,P.cards.depth);if(![t.action,..._.then].some(e=>hi(o,r.actions[e],a)))return{...l,touches:u};let v=_.value*P.cards.next,y=e.recent.filter(e=>e===t.action).length*P.cards.repeat;return{card:t,total:ua(h.goal,h.damage,g,c)+v-y+n()*(o===`strike`?P.cards.mix:P.cards.noise),goal:h.goal,damage:h.damage*P.cards.damage,next:v,risk:g+y,touches:u,then:_.then}}).sort((e,t)=>t.total-e.total)}function pa(e,t){let n=null;for(let r of t){if(r.status.kind!==`action`||r.status.spent.includes(e.id))continue;let{data:t,time:i,action:o}=r.status,s=Et(r);if(!t.hit||s===`recovery`)continue;let c=Math.max(0,t.startup-i),l=ht(r.facing,gt(r,e),t.tracking*ft*c);for(let s=0;s<=4;s++){let c=t.startup+a+(t.active-a)*s/4;if(c<i)continue;let u=c-i+r.hitstop;if(br({...vi({...r,facing:l,status:{...r.status,heading:l}},u),facing:l},t.hit,vi(e,u))){(!n||u<n.in)&&(n={attacker:r,action:o,data:t,key:`${r.id}:${o}`,in:u});break}}}return n}function ma(e,t,n,r){let{defend:i}=P;if(r()>i.chance)return`none`;let{kit:a}=B(e),o=e.status.kind===`free`||e.status.kind===`guard`||en(e,`move`);if(Ct(e))return`none`;let s=t.data.hit,c=[];return n?.touches!=null&&n.touches<t.in-.03&&n.damage>0&&!nn(t.attacker)&&c.push([`interrupt`,i.interrupt]),o&&a.ground.parry&&t.in>.1&&[`attackerRepelled`,`nullified`].includes(_r(2,s.level))&&c.push([`parry`,i.parry]),(o||en(e,`dodge`))&&a.ground.dodge&&t.in>.06&&c.push([`dodge`,i.dodge]),o&&!s.unguardable&&c.push([`guard`,i.guard]),c.map(([e,t])=>[e,t+r()*i.noise]).sort((e,t)=>t[1]-e[1])[0]?.[0]??`none`}function ha(e,t,n){let r=e===`parry`?.1:.12;return t.in<=pt(r+n,.02,.3)}var ga={juggle:{juggled:[!0]},guardBreak:{target:[`guardBroken`,`down`]},launch:{target:[`airborne`]},slam:{target:[`down`]},knockAway:{target:[`away`]},damage:{hurt:[!0]}},_a=[`ground`,`attacking`,`recovering`,`staggered`,`guardBroken`];function va(e,{self:t,target:n,now:r,claimed:i}){let{kit:a}=B(t),o=ta(n)>0;switch(e){case`defend`:return!1;case`juggle`:return r.target===`airborne`&&a.airString.length>0&&!r.juggled;case`guardBreak`:return r.target===`guarding`&&!i;case`launch`:return o&&a.canJump&&r.blow===`high`&&_a.includes(r.target)&&!i;case`slam`:return!i&&(r.selfAir?r.target===`airborne`||r.target===`jumping`:o&&r.blow===`high`&&_a.includes(r.target));case`knockAway`:return o&&r.blow===`high`&&_a.includes(r.target)&&!i;case`damage`:return!r.selfAir&&(_a.includes(r.target)||r.target===`guarding`||r.target===`jumping`)}}function ya(e,{target:t},n){let{budget:r}=P.planner;return e===`juggle`||e===`slam`&&Ct(t)?Math.min(r,Si(t)):n===null&&(e===`launch`||e===`slam`||e===`knockAway`)?Math.min(r,ta(t)):r}function ba(e,t){let{done:n,current:r,hitBy:i,forced:o,resting:s}=t,c=[];for(let t of e){let e=oe.find(e=>e.side===t.side&&e.when.includes(t.now.target)&&!t.claimed);for(let l of Object.keys(ga)){let u=o===l?`Forced in the panel`:e?.goal===l?e.why:null;if(!(u?_a.includes(t.now.target)||l===`guardBreak`&&t.now.target===`guarding`||l===`launch`&&t.now.target===`guarding`:va(l,t)))continue;let d=l===`juggle`||l===`slam`&&t.now.selfAir||t.mine&&ta(t.target)>0&&l!==`damage`;if(o&&o!==l&&!d||s&&!d)continue;let f=(t.w.tick-(n[l]??-1/0))*a,p=.5-_t(t.self,t.target)*P.leaning.distance+(r===t.target.id?P.leaning.current:0)+(i===t.target.id?P.leaning.hitBy:0)+(ta(t.target)>0?P.leaning.open:0)-P.cooldown.penalty*Math.max(0,1-f/P.cooldown.length);c.push({id:l,target:t.target.id,tier:u?0:P.tiers[l],score:p,budget:ya(l,t,u),why:u})}}return c.sort((e,t)=>e.tier-t.tier||t.score-e.score||e.target-t.target)}function xa(e,t){let n=[...pi(e.self,e.allowed),...pi(e.self,e.allowed,!0)].map(({action:t})=>e.w.actions[t]),r=[],i=(i,a,o,s=0)=>{let c=n.filter(t=>hi(i,t,e.target)),l=t[i],u=i!==`air`&&i!==`airSlam`;if(i!==`jump`&&c.length===0||u&&!l)return;let d=i===`jump`?.15:Math.min(...c.map(e=>e.startup));r.push({step:i,needs:u?{at:[l.handle,Ei],selfAir:[!1],...a}:a,gives:o,cost:d+s,time:d})},a={target:_a},o={...a,blow:[`high`]},s=n.some(t=>hi(`guardBreak`,t,e.target)&&(t.hit.reaction===`guardBreak`||!t.hit.unguardable));return i(`build`,a,{blow:`high`,target:`staggered`,at:Ei},P.planner.buildCost),i(`guardBreak`,{target:[`guarding`]},{target:s?`guardBroken`:`down`,at:Ei}),i(`launch`,o,{target:`airborne`,at:Ei}),i(`knockAway`,o,{target:`away`}),i(`slam`,o,{target:`down`}),i(`strike`,{target:[..._a,`guarding`,`jumping`]},{hurt:!0}),B(e.self).kit.canJump&&i(`jump`,{target:[`airborne`]},{selfAir:!0}),i(`air`,{selfAir:[!0],target:[`airborne`]},{juggled:!0}),i(`airSlam`,{selfAir:[!0],target:[`airborne`,`jumping`]},{target:`down`}),r}function Sa(e,t){switch(e){case`juggle`:return t!==`airborne`;case`guardBreak`:return t!==`guarding`&&t!==`attacking`;case`launch`:case`knockAway`:case`damage`:return t===`down`||t===`away`||t===`airborne`;default:return!1}}function Ca(e,t){return wa(e,t)===0}function wa(e,t){return Ea(e).filter(n=>!Ta(e,n,t[n])).length}function Ta(e,t,n){return e[t].includes(n)}function Ea(e){return Object.keys(e)}function eo(e,t,n,r,i){let{maxNodes:a,maxSteps:o,stepCost:s}=P.planner,c=0,l=[{open:t,steps:[],cost:0,time:0,order:c}];for(let t=1;l.length>0&&t<=a;t++){let a=t=>t.cost+wa(t.open,e)*s,u=l.reduce((e,t)=>a(t)<a(e)||a(t)===a(e)&&t.order<e.order?t:e);if(l.splice(l.indexOf(u),1),Ca(u.open,e))return{steps:u.steps,time:u.time,nodes:t};if(!(u.steps.length>=o))for(let e of[...n,...to(u.open,r)]){let t=no(u.open,e),n=u.time+e.time;!t||n>i||l.push({open:t,steps:[e.step,...u.steps],cost:u.cost+e.cost+s,time:n,order:++c})}}return null}function to(e,t){return(e.at??[]).flatMap(e=>{let n=e===`here`||e===`contact`?null:t(e);return n===null?[]:[{step:`move`,needs:{selfAir:[!1]},gives:{at:e},cost:n,time:n}]})}function no(e,{needs:t,gives:n}){let r={...e},i=!1;for(let t of Ea(n))if(t in r){if(!Ta(e,t,n[t]))return null;delete r[t],i=!0}if(!i)return null;for(let e of Ea(t)){let n=t[e],i=r[e]?n.filter(t=>r[e].includes(t)):n;if(i.length===0)return null;r[e]=i}return r}var ro=[`strike`,`build`,`guardBreak`,`launch`,`knockAway`,`slam`,`jump`];function io(e,t,n,r,i){let{points:a}=P,o=pi(t,r).map(({action:t})=>e.actions[t]),s=ro.map(e=>({step:e,cards:o.filter(t=>hi(e,t,n))})),c=B(t).radius+B(n).radius,l=n.status.kind===`guard`,u=ea(n)===`attacking`&&n.status.kind===`action`?n.status.data.hit:null,d=u&&n.status.kind===`action`?vi(n,n.status.data.startup-n.status.time):n,f=[{handle:Ti,x:t.x,y:t.y}];a.rings.forEach((e,r)=>{for(let i=0;i<a.angles;i++){let o=i/a.angles*Math.PI*2,[s,l]=[n.x+Math.cos(o)*(c+e),n.y+Math.sin(o)*(c+e)],u=B(t).radius;s<u||l<u||s>k.width-u||l>k.depth-u||f.push({handle:`${r}/${i}`,x:s,y:l})}});let p={};return{spots:p,samples:f.map(({handle:e,x:r,y:o})=>{let c={...t,x:r,y:o},f=_t(c,n)-B(n).radius,m=_t(t,c)/B(t).moveSpeed,h=l&&on(n,c,te.angle),g=m*a.travel;u&&br(d,u,c)&&(g+=a.danger),i&&i!==t&&ao(i,n,c)&&(g+=a.inTheWay);let v=-1;for(let{step:t,cards:i}of s){let s=i.filter(e=>h&&!e.hit.unguardable&&t!==`guardBreak`||e.hit.band===`ground`&&Ct(n)?!1:f<=_(e)-a.margin).length,c=t===`jump`?Number(f<=a.jump):s/Math.max(1,i.length);if(c===0)continue;let l=c-g;v=Math.max(v,l),l>(p[t]?.score??-1/0)&&(p[t]={handle:e,dx:r-n.x,dy:o-n.y,travel:m,score:l})}return{x:r,y:o,score:v}})}}function ao(e,t,n){let r=_t(e,t);if(r<.1)return!1;let[i,a]=[(t.x-e.x)/r,(t.y-e.y)/r],o=(n.x-e.x)*i+(n.y-e.y)*a,s=Math.abs((n.x-e.x)*a-(n.y-e.y)*i);return o>0&&o<r&&s<P.points.lineWidth}var oo=Math.ceil(P.sight.to/a)+1;function so(e,t,n){n.push(e.fighters.filter(e=>e!==t).map(({id:e,x:t,y:n,z:r,vx:i,vy:a,vz:o,facing:s,status:c})=>({id:e,x:t,y:n,z:r,vx:i,vy:a,vz:o,facing:s,status:{...c}}))),n.length>oo&&n.shift()}function co(e){return an(e.status)||wt(e)||e.status.kind===`knockback`}function lo(e,t,n){if(co(e))return e;let r=Math.min(t.length-1,Math.round(n/a)),i=t[t.length-1-r]?.find(t=>t.id===e.id);if(!i)return e;let o=r*a;return{...e,...i,x:i.x+i.vx*o,y:i.y+i.vy*o,z:Ct(e)?e.z:0,vz:Ct(e)?e.vz:0,status:uo(i.status,o)}}function uo(e,t){if(e.kind===`action`){let n=e.time+t;return n<g(e.data)?{...e,time:n}:{kind:`free`}}return e.kind===`guard`?{...e,time:e.time+t}:{kind:`free`}}function fo({target:e,blow:t,selfAir:n}){return`${[`guarding`,`airborne`,`away`,`down`,`jumping`].includes(e)?e:`open`}/${t}/${n}`}var po=class{w;body;self;side;player;notes;a;constructor(e,t,n,r,i,a){this.w=e,this.body=t,this.self=n,this.side=r,this.player=i,this.notes=a,this.a=t.agent,a.decisions=[]}think(){let{a:e,w:t,self:n,notes:r}=this;so(t,n,e.seen),this.takeInEvents();let i=St(t,n).map(t=>lo(t,e.seen,e.delay));if(r.seen=i.map(({id:e,x:t,y:n})=>({id:e,x:t,y:n})),co(n))return this.settle(`interrupted`),e.threat=null,e.pause=null,this.body.restLeft=Math.max(0,this.body.restLeft-a),e.goal&&(e.goal.since+=1),r.idle=`Hit`,V;this.watchCard();let o=this.defend(i)??(n.hitstop>1e-6?this.hold():this.decide(i));return this.report(),o}takeInEvents(){let{a:e,w:t,self:n}=this;for(let r of t.events){if(r.type===`hit`&&r.attackerId!==null&&(e.claims=[...e.claims.filter(e=>e.target!==r.targetId||e.by!==r.attackerId),{target:r.targetId,by:r.attackerId,tick:t.tick}],r.targetId===n.id&&(e.hitBy=r.attackerId),r.attackerId===n.id&&e.goal?.target===r.targetId&&(e.goal.hits+=1)),!e.played)continue;let i=e=>e===n.id;r.type===`action`&&i(r.id)&&r.action===e.played.card&&(e.played.started=!0),r.type===`hit`&&r.attackerId!==null&&i(r.attackerId)&&(e.played.result??=r.armored?`hit, armored`:`hit`),r.type===`reaction`&&e.played.result?.startsWith(`hit`)&&r.targetId===e.played.target&&(e.played.result=`hit: ${r.reaction}`),r.type===`block`&&i(r.attackerId)&&(e.played.result=`blocked`),r.type===`parry`&&i(r.attackerId)&&(e.played.result=`parried`),r.type===`clash`&&r.ids.some(i)&&(e.played.result=`clash`)}}watchCard(){let{a:e,w:t,self:n}=this;if(!e.played)return;if(e.played.result)return this.settle(e.played.result);let r=n.status.kind===`action`&&n.status.action===e.played.card;(e.played.started?!r||Et(n)===`recovery`:(t.tick-e.played.tick)*.016666666666666666>.3)&&this.settle(e.played.started?`missed`:`not started`)}settle(e){let{a:t,self:n}=this;t.played&&=(this.notes.decisions.push({type:`outcome`,id:n.id,card:t.played.card,result:e}),t.goal&&!e.startsWith(`hit`)&&e!==`interrupted`&&(t.goal.tries+=1),null)}defend(e){let{a:t,self:n,body:r}=this,i=pa(n,e);if(!i)return t.threat=null,null;if(t.threat?.key!==i.key){if(this.committed())return null;let e=fa(this.table(`damage`,`strike`,i.attacker),fi(n,r.setup.attacks),()=>0)[0],a=ma(n,i,e,()=>ln(r));if(t.threat={key:i.key,answer:a,slip:(ln(r)*2-1)*P.defend.slip,pressed:!1},this.notes.decisions.push({type:`answer`,id:n.id,to:i.action,from:i.attacker.id,answer:a}),a===`interrupt`&&e)return t.threat.pressed=!0,this.play(e,`damage`,`strike`,[e],i.attacker)}return this.answer(t.threat,i)}answer(e,t){if(e.answer===`none`||e.answer===`interrupt`)return null;if(e.answer===`guard`)return{...V,guard:!0};if(e.pressed)return this.self.status.kind===`action`?V:null;if(!ha(e.answer,t,e.slip))return V;if(e.pressed=!0,e.answer===`parry`)return{...V,press:[`parry`]};let n=gt(t.attacker,this.self),r=[n+Math.PI/2,n-Math.PI/2].map(e=>({x:Math.cos(e),y:Math.sin(e)})),i=e=>-_t({x:this.self.x+e.x*3,y:this.self.y+e.y*3},{x:10,y:6});return{...V,move:i(r[0])>=i(r[1])?r[0]:r[1],press:[`dodge`]}}decide(e){let{a:t,self:n,body:r}=this,i=n.status.kind===`free`||n.status.kind===`guard`,a=fi(n,r.setup.attacks);if(!i&&a.length===0&&!_i(n))return V;let o=e.map(e=>this.read(e));return this.checkGoal(o),t.goal||this.chooseGoal(o),t.goal?this.pursue(t.goal,o.find(e=>e.target.id===t.goal.target),i):this.rest(e,i)}read(e){let{a:t,w:n,self:r,body:i,side:a}=this,o=i.setup.attacks,s=r=>t.claims.some(t=>t.target===e.id&&t.by===r&&(n.tick-t.tick)*.016666666666666666<P.claim),{airString:c}=B(r).kit,l=c[r.airString];return{w:n,self:r,target:e,now:{at:Ti,selfAir:Ct(r),target:ea(e),blow:na(e,gi(n,r,o)),juggled:Ct(r)&&(!l||n.actions[l].hit?.juggle!==`extend`),hurt:t.goal?.target===e.id&&t.goal.hits>0&&![`combo`,`skill`,`jump`].some(e=>en(r,e))},side:a,allowed:o,claimed:a===`partner`&&s(this.player?.id),mine:s(r.id)}}checkGoal(e){let{a:t,w:n}=this,{goal:r}=t;if(!r)return;let i=e.find(e=>e.target.id===r.target);if(!i)return this.endGoal(`target gone`);if(Ca(ga[r.id],i.now))return this.endGoal(`reached`);if(Sa(r.id,i.now.target))return this.endGoal(`no longer possible`);if(r.tries>=P.giveUp.tries)return this.endGoal(`${r.tries} failed tries`);if((n.tick-r.since)*.016666666666666666>P.giveUp.time)return this.endGoal(`out of time`);let a=this.listGoals(e).filter(e=>e.tier<(r.why?0:P.tiers[r.id]));a.length>0&&this.adopt(a,e,`more important`)}listGoals(e){let{a:t,body:n}=this;return ba(e,{done:t.done,current:t.goal?.target??null,hitBy:t.hitBy,forced:n.setup.goal,resting:!t.goal&&n.restLeft>0})}chooseGoal(e){this.adopt(this.listGoals(e),e,`chosen`)}adopt(e,t,n){let{a:r,w:i,self:a,body:o}=this;for(let s of e){let c=t.find(e=>e.target.id===s.target),l=this.planFor(s.id,c,s.budget);if(l){r.goal&&(r.done[r.goal.id]=i.tick),r.goal={id:s.id,target:s.target,why:s.why,since:i.tick,plan:l,step:0,tries:0,hits:0,idle:0,eager:un(o,P.cards.eager),basis:fo(c.now)},r.pause=null,this.notes.decisions.push({type:`goal`,id:a.id,goal:s.id,target:s.target,plan:l,why:s.why??n,considered:e.map(e=>`${e.id} ${e.tier+0}/${e.score.toFixed(2)}`)});return}}}planFor(e,t,n){let{spots:r}=this.survey(t);return eo(t.now,ga[e],xa(t,r),e=>Object.values(r).find(t=>t.handle===e)?.travel??null,n)?.steps??null}survey(e){let{a:t,w:n,self:r,side:i}=this;return(t.spots?.target!==e.target.id||(n.tick-t.spots.tick)*.016666666666666666>=P.points.every)&&(t.spots={target:e.target.id,tick:n.tick,...io(n,r,e.target,e.allowed,i===`partner`?this.player:null)}),t.spots}endGoal(e){let{a:t,w:n,self:r,body:i}=this;t.goal&&(this.notes.decisions.push({type:`end`,id:r.id,goal:t.goal.id,why:e}),t.done[t.goal.id]=n.tick,t.goal=null,t.pause=null,t.delay=un(i,P.sight),t.guards=ln(i)<P.defend.stance.chance,i.restLeft=un(i,C[i.setup.rest]))}pursue(e,t,n){let{a:r,self:i}=this,o=this.aim(t.target);if(o)return o;if(!this.checkPlan(e,t))return V;let s=e.plan[e.step];for(;e.step<e.plan.length-1&&this.isDone(s,t);)s=this.advance(e);if(s===`move`){let r=e.plan[e.step+1]??`strike`,i=r===`jump`?this.tryJump(t):this.tryCards(e,r,t,n);return i?(this.advance(e),i):this.walk(e,r,t,n)}let c=s===`jump`?this.tryJump(t):this.tryCards(e,s,t,n);return c?(e.idle=0,c):n?Ct(i)?{...V,move:this.toward(t.target,.5)}:(e.idle+=a,e.idle<P.handBack&&r.pause===null?V:this.walk(e,s,t,n)):V}checkPlan(e,t){let n=fo(t.now);if(n===e.basis)return!0;e.basis=n;let r=e.plan.slice(e.step);if(r.some(e=>this.isDone(e,t)))return!0;let i=this.planFor(e.id,t,P.planner.budget);return i?(i.join()===r.join()||i.join()===r.slice(1).join()||(Object.assign(e,{plan:i,step:0,idle:0}),this.notes.decisions.push({type:`plan`,id:this.self.id,goal:e.id,plan:i,why:`the target is ${t.now.target}`})),!0):(this.endGoal(`no plan left`),!1)}isDone(e,{now:t}){return e===`build`?t.blow===`high`&&t.target===`staggered`:e===`guardBreak`?t.target===`guardBroken`:e===`launch`?t.target===`airborne`:e===`jump`&&t.selfAir}advance(e){return e.step+=1,e.idle=0,this.a.pause=null,e.plan[e.step]}walk(e,t,n,r){let{self:i,notes:o}=this;if(!r)return V;let s=this.survey(n).spots[t];if(!s)return this.endGoal(`nowhere to start from`),V;let c={x:n.target.x+s.dx,y:n.target.y+s.dy};o.spot=s.handle===`here`?{x:i.x,y:i.y}:c;let l=P.giveUp.time-(this.w.tick-e.since)*a;return s.travel>l?(this.endGoal(`too far to arrive in time`),V):s.handle===`here`||_t(i,c)<.15?{...V,move:this.toward(n.target,.3)}:{...V,move:this.around(c,n.target)}}around(e,t){let{self:n}=this,r=gt(n,e),i=gt(n,t),a=_t(n,t),o=B(n).radius+B(t).radius+.3,s=Math.atan2(Math.sin(r-i),Math.cos(r-i)),c=a>o?Math.asin(Math.min(1,o/a)):Math.PI/2,l=_t(n,e)>a&&Math.abs(s)<c?i+(s>=0?c:-c):r;return{x:Math.cos(l),y:Math.sin(l)}}toward(e,t){let n=_t(this.self,e);return n<t?{x:0,y:0}:{x:(e.x-this.self.x)/n,y:(e.y-this.self.y)/n}}tryJump(e){let{self:t}=this;if(!_i(t)||_t(t,e.target)-B(e.target).radius>P.points.jump)return null;let n=_t(t,e.target),r=Math.min(1,Math.max(0,n-.6)/1.5),i=this.toward(e.target,0);return{...V,move:{x:i.x*r,y:i.y*r},press:[`jump`]}}tryCards(e,t,n,r){let{a:i,self:o,body:s,w:c}=this,l=fi(o,s.setup.attacks);if(l.length===0)return null;let u=this.table(t===`guardBreak`?`guardBreak`:e.id,t,n.target,n.claimed),d=fa(u,l,()=>ln(s));d.length>0&&(this.notes.cards=d);let f=d[0];if(!f||f.total<P.cards.least)return i.pause=null,null;if(r&&!Ct(o)&&o.string.next===0&&n.now.target!==`staggered`&&n.now.target!==`guardBroken`&&n.now.target!==`recovering`){let t=e.eager+P.cards.eager.perSecond*(c.tick-e.since)*a;if(f.total<this.bestUpClose(u)-t)return null}return!r&&(i.pause??=ln(s)*P.cards.pause,i.pause>1e-6)?(i.pause-=a,V):this.play(f,e.id,t,d,n.target)}bestUpClose(e){let{self:t,target:n}={self:e.self,target:e.target},r=B(t).radius+B(n).radius+.5,i=gt(n,t),a={...t,x:n.x+Math.cos(i)*r,y:n.y+Math.sin(i)*r,facing:i+Math.PI,vx:0,vy:0};return fa({...e,self:a},pi(t,e.allowed),()=>0)[0]?.total??-1/0}play(e,t,n,r,i){let{a,w:o,self:s}=this,{button:c,action:l}=e.card;return a.played={card:l,target:i.id,tick:o.tick,started:!1,result:null},a.recent=[...a.recent,l].slice(-4),a.pause=null,this.notes.cards=[...r],this.notes.decisions.push({type:`card`,id:s.id,goal:t,step:n,card:l,scores:ut(r)}),{...V,press:[c]}}table(e,t,n,r=!1){let{a:i,w:a,self:o,body:s}=this;return{w:a,self:o,target:n,goal:e,step:t,allowed:s.setup.attacks,recent:i.recent,claimed:r}}aim(e){let{w:t,self:n}=this;return St(t,n).length<2||n.pinnedTarget===e.id?null:{...V,cycleTarget:!0,guard:n.status.kind===`guard`}}rest(e,t){let{a:n,self:r,body:i,notes:o}=this;if(!t)return V;i.restLeft=Math.max(0,i.restLeft-a);let s=e.reduce((e,t)=>!e||_t(r,t)<_t(r,e)?t:e,null);if(!s||Ct(r))return V;let c=_t(r,s);return n.guards&&c<P.defend.stance.within?(o.idle=`Resting behind its guard`,{...V,guard:!0}):(o.idle=`Resting`,c>P.spacing+.8?{...V,move:this.toward(s,P.spacing)}:V)}hold(){return this.self.status.kind===`guard`?{...V,guard:!0}:V}committed(){let{self:e}=this;return e.status.kind===`action`?fi(e,this.body.setup.attacks).length===0:e.hitstop>dt}report(){let{a:e,notes:t}=this,{goal:n}=e;t.goal=n?{id:n.id,target:n.target,why:n.why}:null,t.plan=n?.plan??[],t.step=n?.step??0,t.samples=e.spots?.samples??[],n||(t.cards=[],t.spot=null),e.threat&&e.threat.answer!==`none`&&(t.idle=`Answer: ${e.threat.answer}`)}};function mo(e,t){let n=_t(e,t);return n===0?{x:0,y:0}:{x:(t.x-e.x)/n,y:(t.y-e.y)/n}}function ho(e,t){let n={setup:e,rng:t|0,next:null,restLeft:0,reguardIn:0,walking:!1,agent:{seen:[],delay:P.sight.from,goal:null,done:{},recent:[],played:null,pause:null,threat:null,guards:!1,hitBy:null,claims:[],spots:null}};return n.restLeft=un(n,C[e.rest]),n}function go(e,t){Object.assign(e,ho(t,e.rng))}function _o(e,t,n,r,i,a){switch(t.setup.mode){case`stand`:return V;case`follow`:return i?vo(t,n,i):V;case`guard`:return yo(t,n);case`attack`:return bo(e,t,n);case`auto`:return new po(e,t,n,r,i,a).think()}}function vo(e,t,n){let r=_t(t,n);return r>O.follow.start&&(e.walking=!0),r<O.follow.stop&&(e.walking=!1),e.walking?{...V,move:mo(t,n)}:V}function yo(e,t){return e.reguardIn=t.status.kind===`guardBroken`?O.reguardDelay:Math.max(0,e.reguardIn-a),{...V,guard:e.reguardIn===0}}function bo(e,t,n){if(n.status.kind===`action`)return en(n,`combo`)?{...V,press:[`light`]}:V;t.restLeft=Math.max(0,t.restLeft-a);let r=cn(n,St(e,n)),i=E(n.def).filter(({button:e})=>t.setup.attacks.includes(e));t.next??=function(e,t){return t[Math.floor(ln(e)*t.length)]}(t,i)?.button??null;let o=i.find(({button:e})=>e===t.next);if(!r||!o)return t.next=null,V;let s=_(e.actions[o.action]);return _t(n,r)-S[r.def].radius>s-Math.min(O.reachMargin,s/4)?{...V,move:mo(n,r)}:t.restLeft>0||n.status.kind!==`free`?V:(t.next=null,t.restLeft=un(t,C[t.setup.rest]),{...V,press:[o.button]})}function xo(e,t){e.def!==t.body&&(e.def=t.body,e.health=Math.min(e.health,B(e).health))}function So(e,t){e.tick+=1,e.events=[];for(let n of e.fighters){let r=t.get(n.id)??V;hn(e,n,r),n.hitstop>1e-6?n.hitstop-=a:(n.hitstop=0,Co(n),Tn(n),gn(e,n,r),ar(e,n,r),To(e,n))}hr(e);for(let t of e.fighters)mr(t);{let t=e,n=Er(t,Sr(t));for(let e of n)ei(t,e)}}function Co(e){wt(e)&&(e.juggle.time+=a);let{status:t}=e;switch(t.kind){case`action`:En(e)&&wo(e);break;case`guard`:t.time+=a;break;case`knockback`:t.time+=a,t.time>=M.knockback.duration-1e-6&&wo(e);break;case`juggled`:t.floating=Math.max(0,t.floating-a);break;default:an(t)&&(t.left-=a,t.left<=1e-6&&vn(e))}}function wo(e){cr(e),vn(e)}function To(e,t){if(Ct(t))return;let n=B(t),r=t.calm;t.calm+=a,t.calm<n.refill.delay-1e-6||(t.health<n.health||t.stagger>0||t.blow>0||t.guardDurability!==n.guardDurability)&&(r<n.refill.delay-1e-6&&e.events.push({type:`refill`,id:t.id}),t.stagger=0,t.blow=0,t.guardDurability=n.guardDurability,t.health=Math.min(n.health,t.health+n.health/n.refill.duration*a))}var Eo={partner:2,enemy:3},es=class{config;world;brains;notes={partner:lt(),enemy:lt()};constructor(e){this.config=e;let t=k.depth/2;this.world={tick:0,actions:be(I(e.tuning)),fighters:[bt(1,`player`,6,t,0),bt(2,e.partner.body,4.5,t+1.5,0),bt(3,e.enemy.body,12,t,Math.PI)],events:[]},this.brains={partner:ho(e.partner,e.seed^0x5bd1e995),enemy:ho(e.enemy,e.seed)}}fighter(e){let t=this.world.fighters.find(t=>t.id===e);if(!t)throw Error(`No fighter with id ${e}`);return t}step(e){let{world:t,brains:n}=this;for(let e of[`partner`,`enemy`])n[e].setup.mode!==`auto`&&(this.notes[e]=lt());let{notes:r}=this,i=this.fighter(1),a=this.fighter(2),o=this.fighter(3);for(let t of e.debug)this.before(t);So(t,new Map([[1,e.player],[2,_o(t,n.partner,a,`partner`,i,r.partner)],[3,_o(t,n.enemy,o,`enemy`,null,r.enemy)]]));for(let n of e.debug)n.type===`hit`&&ai(t,null,o,ne,null),n.type===`perform`&&xn(t,this.fighter(n.id),n.action)}before(e){if(e.type===`setup`)xo(this.fighter(Eo[e.side]),e.setup),go(this.brains[e.side],e.setup);else if(e.type===`tune`){let t=e.data?we(e.action,e.data):h[e.action];this.world.actions={...this.world.actions,[e.action]:t}}}hash(){let e=JSON.stringify([this.world,this.brains]),t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(16).padStart(8,`0`)}},ts=4,ns=216e3,rs=class{frames=[];lastKey=``;record(e){let t=JSON.stringify(e),n=this.frames.at(-1);n&&t===this.lastKey?n.count+=1:this.frames.push({count:1,input:JSON.parse(t)}),this.lastKey=t}finish(e){return{version:ts,config:{...e.config},frames:is(this.frames),hash:e.hash()}}};function is(e){return JSON.parse(JSON.stringify(e))}function*as(e){for(let{count:t,input:n}of e.frames)for(let e=0;e<t;e++)yield n}function os(e){let t=L(JSON.parse(e),`Replay`);if(typeof t.version==`number`&&t.version<ts)throw Error(`This replay is from an older version of the game and cannot be played any more`);if(t.version!==ts)throw Error(`Unsupported replay version: ${String(t.version)}`);let n=L(t.config,`Replay config`),r=0,i=Ee(t.frames,`Replay frames`).map(e=>{let t=L(e,`Replay frame`),n=ls(t.count,`count`);if(!Number.isInteger(n)||n<1)throw Error(`Replay count must be a positive integer`);if((r+=n)>ns)throw Error(`Replay is longer than one hour`);return{count:n,input:ss(t.input)}});return{version:ts,config:{seed:ls(n.seed,`seed`),partner:Te(`partner`,n.partner),enemy:Te(`enemy`,n.enemy),tuning:I(n.tuning)},frames:i,hash:String(t.hash)}}function ss(t){let n=L(t,`Replay input`),r=L(n.player,`Replay player`),i=L(r.move,`Replay move`);return{player:{move:{x:us(i.x,`move.x`),y:us(i.y,`move.y`)},press:Ee(r.press,`Replay press`).map(t=>R(t,e,`Replay button`)),guard:r.guard===!0,cycleTarget:r.cycleTarget===!0},debug:Ee(n.debug,`Replay debug`).map(cs)}}function cs(e){let t=L(e,`Replay debug action`),n=R(t.type,[`hit`,`setup`,`tune`,`perform`],`Replay debug action`);switch(n){case`hit`:return{type:n};case`setup`:{let e=R(t.side,[`partner`,`enemy`],`Replay side`);return{type:n,side:e,setup:Te(e,t.setup)}}case`tune`:{let e=Ce(t.action);return{type:n,action:e,data:t.data===null?null:we(e,t.data)}}case`perform`:{let e=[1,2,3].find(e=>e===t.id);if(e===void 0)throw Error(`Replay fighter is unknown: ${String(t.id)}`);return{type:n,id:e,action:Ce(t.action)}}}}function ls(e,t){if(typeof e!=`number`||!Number.isFinite(e))throw Error(`Replay ${t} must be a number`);return e}function us(e,t){let n=ls(e,t);if(Math.abs(n)>1)throw Error(`Replay ${t} must be between -1 and 1`);return n}var ds=class{dialog=document.querySelector(`#data`);title=this.dialog.querySelector(`h2`);text=this.dialog.querySelector(`textarea`);error=this.dialog.querySelector(`.error`);fileName=``;apply;constructor(){let e=(e,t)=>this.button(e).addEventListener(`click`,t);e(`apply`,()=>{try{this.apply?.run(this.text.value),this.dialog.close()}catch(e){this.error.textContent=e instanceof Error?e.message:String(e)}}),e(`copy`,()=>{navigator.clipboard.writeText(this.text.value).then(()=>this.button(`copy`).textContent=`Copied`,()=>this.text.select())}),e(`download`,()=>{let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([this.text.value],{type:`application/json`})),e.download=this.fileName,e.click(),URL.revokeObjectURL(e.href)}),this.button(`download`).hidden=window.self!==window.top}open({title:e,fileName:t,json:n,apply:r}){this.title.textContent=e,this.fileName=t,this.text.value=n,this.text.readOnly=!r,this.error.textContent=``,this.apply=r,this.button(`apply`).hidden=!r,r&&(this.button(`apply`).textContent=r.label),this.button(`copy`).textContent=`Copy`,this.dialog.showModal()}button(e){return this.dialog.querySelector(`button[value="${e}"]`)}},H={text:`#e9edf2`,soft:`#c2ccd8`,muted:`#8f9aa8`,ink:`#0b0e12`,line:`#1d242d`,player:{light:`#63b8ff`},partner:{light:`#ffad4d`},enemy:{light:`#ff5a4a`},health:`#dfe6ee`,stagger:`#ffb52e`,blow:`#b06bff`,guard:`#37d3e6`,guardDim:`#1f6f7c`,startup:`#f2a81d`,active:`#ff4338`,recovery:`#5d8fd6`,stun:`#9d6bd0`,airborne:`#c78ae0`,freeze:`#56616e`},fs={combo:`#e9edf2`,skill:`#ffb861`,jump:`#5fdbe4`,dodge:`#9fdc7c`,move:`#7fb4ff`},ps=`'Saira Semi Condensed', system-ui, sans-serif`,ms={flinch:[`STAGGER`,H.stagger],knockback:[`KNOCKBACK`,H.stagger],launch:[`LAUNCH`,H.blow],slam:[`SLAM`,H.blow],knockAway:[`KNOCK AWAY`,H.blow],guardBreak:[`GUARD BREAK`,H.guard]},hs={attackerRepelled:``,nullified:` (even)`,bothRepelled:` (both repelled)`,defenderRepelled:` (overpowered)`},gs=104,_s=class{live=[];reset(){this.live=[]}consume(e){for(let t of e.events)this.onEvent(e,t)}onEvent(e,t){let n=t=>e.fighters.find(e=>e.id===t);switch(t.type){case`hit`:{let r=n(t.targetId),i=t.damage>=16,a=(e.tick%5-2)*.16;this.add(String(t.damage),i?`#ffd9a0`:H.text,i?30:22,r.x+.6+a,r.y,r.z+1.5,.8),t.armored&&r.status.kind!==`knockedDown`&&this.add(`ARMOR`,H.muted,15,r.x,r.y,r.z+2.1,.7);break}case`reaction`:{let e=n(t.targetId),r=e.status.kind===`knockback`&&e.status.distance<0?[`PULL`,H.stagger]:ms[t.reaction],i=t.reaction===`launch`?4.4:2.5;r&&this.add(r[0],r[1],t.reaction===`flinch`?20:28,e.x,e.y,e.z+i,1.1);break}case`block`:{let e=n(t.targetId);this.add(`BLOCK`,H.guard,17,e.x,e.y,e.z+2.2,.6);break}case`parry`:{let e=n(t.targetId),r=t.justGuard?`JUST GUARD`:`PARRY`;this.add(r+hs[t.outcome],H.guard,28,e.x,e.y,e.z+2.4,1.1);break}case`clash`:{let[e,r]=[n(t.ids[0]),n(t.ids[1])];this.add(`CLASH`+hs[t.outcome],H.stagger,28,(e.x+r.x)/2,(e.y+r.y)/2,(e.z+r.z)/2+2.4,1.1);break}case`interrupt`:{let e=n(t.targetId);this.add(`INTERRUPT`,H.muted,17,e.x,e.y,e.z+2.9,.8)}}}add(e,t,n,r,i,a,o){this.live.push({text:e,color:t,size:n,x:r,y:i,z:a,age:0,life:o})}update(e){for(let t of this.live)t.age+=e;this.live=this.live.filter(e=>e.age<e.life)}draw(e,t,n){e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`;for(let r of this.live){let i=r.age/r.life,[a,o]=t(r.x,r.y,r.z+.5*Math.sqrt(i)),s=Math.max(o,gs),c=1+.5*Math.max(0,1-r.age/.09);e.globalAlpha=Math.min(1,(1-i)*2.5),e.font=`700 ${r.size*n*c}px ${ps}`,e.lineWidth=4*n,e.strokeStyle=`rgba(8, 10, 13, 0.75)`,e.strokeText(r.text,a,s),e.fillStyle=r.color,e.fillText(r.text,a,s)}e.globalAlpha=1}},vs=Array.from({length:7},(e,t)=>t-3),ys=e=>Math.exp(-((e/2.2)**2)),bs=e=>Math.exp(-e*e),xs=e=>e*e*(3-2*e),Ss=e=>Math.min(1,Math.max(0,e));function Cs(e,t){let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)}function ws(e,t,n){let r=Math.abs(t);switch(e){case`protect`:return .55+.18*Math.sin(n*1.1-r*.45)+.05*Math.sin(n*2.7+r*1.3);case`sync`:{let e=n%2.4/2.4;if(e<.75){let t=e/.75;return .1+.85*t**1.5*bs((r-3.2*(1-t))*1.05)}if(e<.9){let t=(e-.75)/.15;return .1+(.85+.05*Math.sin(Math.PI*t))*bs(r*1.05/(1+2.5*t))}return .1+.85*bs(r*.3)*(1-(e-.9)/.1)**2}case`trigger`:{let e=Math.floor(n/.3);return .08+.92*Math.exp(-(n%.3/.3)*5)*(.45+.55*Cs(e,r))*(r===0?1:.85)}case`launch`:{let e=((n-(3-r)*.08)%1.2+1.2)%1.2/.75;return e>=1?.1:.1+.9*(1-.15*r/3)*Math.sin(Math.PI*e**.55)}}}var Ts={protect:0,sync:1.8,trigger:.24,launch:.24},Es={protect:1.4,sync:1.26,trigger:0,launch:.45},ec=class{time=0;blend=0;shown=vs.map(()=>1);length=at.barLengths.near;next(e,t,n,r,i,a){this.time+=e;let{style:o}=i,{phase:s,time:c}=r,l=o===`waveform`&&s===`asking`&&c>at.requestTime-at.settleTime,u=s===`asking`&&!l||s===`confirmed`;this.blend=nc(this.blend,+!!u,u?30:3.7,e),this.blend<.002&&(this.blend=0);let{near:d,mid:f,far:p}=at.barLengths,m=i.distance?[d,f,p][t.distance-1]:f;this.length=nc(this.length,m,12,e);let h=i.availability?t.availability-1:3,g=i.distance||i.availability;vs.forEach((t,n)=>this.shown[n]=nc(this.shown[n],g&&Math.abs(t)<=h?1:0,12,e));let _=at.barHeight*(i.barHeight/100),v=a?1:.92+.08*Math.sin(this.time*4),y=i.attention?.5*n*v:0,b=e=>o===`waveform`?ws(r.call,e,a?Es[r.call]:Ts[r.call]+r.age):tc(r,e);return{up:vs.map(e=>_*(y*ys(e)*(1-this.blend)+b(e)*this.blend)),out:vs.map((e,t)=>this.length*ys(e)*this.shown[t]),tint:Ss(this.blend*1.4),symbol:i.symbol?Ss(this.blend*1.4):0,burst:s===`success`?Ss(c/at.successTime):null}}};function tc(e,t){let n=Math.abs(t);return n>(e.count-1)/2?0:e.phase===`asking`||e.end===`missed`?ys(t):e.phase===`confirmed`?ys(t)*(1-xs(Ss((e.time-n*.09)/.22))):0}function nc(e,t,n,r){return e+(t-e)*(1-Math.exp(-n*r))}var rc=.33,ic=5;function ac(e,t,n,r,i=0){return r(e.x+Math.cos(t)*n,e.y+Math.sin(t)*n,i)}function oc(e,t,n,r,i,a,o){let s=ac(e,t,n,a),c=at.barGap/n,[l,u]=ac(e,t-c/2,n,a),[d,f]=ac(e,t+c/2,n,a),p=Math.hypot(d-l,f-u),m=Math.min(1,Math.abs(f-u)/Math.max(1e-6,p)*1.25),h=d<l?-1:1,g=r.up.map((i,l)=>{let u=l-3,d=t+u*c,f=ac(e,d,n,a),p=ac(e,d,n,a,i),g=[f[0]+(s[0]+h*u*at.barGap*o-f[0])*m,f[1]+(s[1]-f[1])*m];return{foot:g,top:[g[0]+p[0]-f[0],g[1]+p[1]-f[1]],outFoot:f,outTip:ac(e,d,n+r.out[l],a)}}),_=ic+Math.max(...g.map(({foot:e,outFoot:t,outTip:n})=>e[1]-Math.min(t[1],n[1])));for(let{foot:e,top:t}of g)e[1]-=_,t[1]-=_;let[v,y]=ac(e,t,n,a,i+rc);return{bars:g,symbol:[v,y-_]}}function sc(e,t,{near:n,far:r,shortWait:i}){let a=_t(e,t),o=cc(t);return{angle:gt(e,t),distance:a<=n?1:a<r?2:3,availability:o<=1e-6?4:o<=i+1e-6?3:o<1/0?2:1}}function cc(e){if(an(e.status)||wt(e)||e.status.kind===`knockback`)return 1/0;if(e.status.kind!==`action`)return e.hitstop;let{data:t,time:n}=e.status,r=[t.cancels.skill,t.cancels.move].flatMap(e=>e&&n<e.to-1e-6?[Math.max(n,e.from)]:[]),i=Math.min(g(t),...r);if(!t.untilLanding||!Ct(e))return e.hitstop+i-n;let a=t.startup+t.active;return e.hitstop+Math.max(0,t.startup-n)+e.z/ee.slamSpeed+Math.max(0,i-a)}var lc=class{phase=`idle`;end=`none`;call=`launch`;time=0;age=0;left=at.countdown[0];ask(e){this.call=e,this.age=0,this.enter(`asking`)}confirm(){return this.phase===`asking`&&(this.left=this.count,this.enter(`confirmed`),!0)}succeed(){this.phase===`confirmed`&&this.enter(`success`)}fail(){this.phase===`confirmed`&&this.stop(`ended`)}update(e){this.age+=e,this.phase!==`idle`&&(this.time+=e,this.phase===`asking`&&this.time>=at.requestTime?this.stop(`missed`):this.phase===`confirmed`&&this.time>=at.planTime?this.stop(`expired`):this.phase===`success`&&this.time>=at.successTime&&this.stop(`done`))}get count(){let{countdown:e,requestTime:t}=at;return this.phase===`asking`?e[Math.min(e.length-1,Math.floor(this.time/t*e.length))]:this.left}enter(e){this.phase=e,this.end=`none`,this.time=0}stop(e){this.phase===`asking`&&(this.left=this.count),this.enter(`idle`),this.end=e}},uc=`#8a909a`,dc=`#9aa3ae`,fc=`rgba(8, 10, 13, 0.7)`,pc={protect:`M-9 5A9 9 0 0 1 9 5`,sync:`M-12 0H-3M-7-4L-3 0L-7 4M12 0H3M7-4L3 0L7 4`,trigger:`M3-10L-5 1H2L-3 10`,launch:`M0 9V-9M-7-2L0-9L7-2`},mc=class{settings;request=new lc;held={attention:null,distance:null,availability:null};previewing=!1;shaper=new ec;popups=new _s;answered=!1;constructor(e){this.settings=e}confirm(){this.request.confirm()&&(this.answered=!0)}draw(e,t,n,r,i,a,o){let{settings:s,request:c}=this,l=this.previewing?this.held:{};c.update(a);let u=sc(t,n,s),d={...u,distance:l.distance??u.distance,availability:l.availability??u.availability},f=this.shaper.next(a,d,l.attention??at.restingAttention,c,s,o),p=s.colors[c.call];if(this.answered&&s.on&&s.style===`waveform`&&this.popups.add(`ON IT`,p,26,n.x,n.y,n.z+2.2,1.1),this.answered=!1,this.popups.update(a),!s.on)return;e.save(),e.globalAlpha=s.opacity/100,e.lineCap=`round`,e.lineJoin=`round`;let m=s.size;this.ring(e,t,m,r,fc,4),this.ring(e,t,m,r,dc,1.5);let h=at.barHeight*(s.barHeight/100),{bars:g,symbol:_}=oc(t,d.angle,m,f,h,r,i),v=pt(i/77,.7,1.4);this.bars(e,g,fc,v,3),this.bars(e,g,hc(uc,p,f.tint),v,0),f.symbol>0&&this.symbol(e,pc[c.call],_,p,f.symbol,v),f.burst!==null&&(e.globalAlpha*=1-f.burst,this.ring(e,t,m+(o?0:f.burst*.7),r,p,3)),e.restore(),this.popups.draw(e,r,pt(i/78,.62,1.15))}ring(e,t,n,r,i,a){e.beginPath();for(let i=0;i<72;i++)e.lineTo(...ac(t,i/36*Math.PI,n,r));e.closePath(),e.strokeStyle=i,e.lineWidth=a,e.stroke()}bars(e,t,n,r,i){e.strokeStyle=n,t.forEach((n,a)=>{e.lineWidth=(a===(t.length-1)/2?3.6:3)*r+i,e.beginPath();for(let[t,r]of[[n.foot,n.top],[n.outFoot,n.outTip]])Math.hypot(r[0]-t[0],r[1]-t[1])<.75||(e.moveTo(...t),e.lineTo(...r));e.stroke()})}symbol(e,t,[n,r],i,a,o){let s=new Path2D(t);e.save(),e.globalAlpha*=a,e.translate(n,r),e.scale(o*1.25,o*1.25),e.strokeStyle=fc,e.lineWidth=7,e.stroke(s),e.strokeStyle=i,e.lineWidth=3,e.stroke(s),e.restore()}};function hc(e,t,n){let r=(e,t)=>parseInt(e.slice(1+t*2,3+t*2),16),[i,a,o]=[0,1,2].map(i=>Math.round(r(e,i)+(r(t,i)-r(e,i))*n));return`rgb(${i}, ${a}, ${o})`}var gc={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},_c={KeyJ:`light`,KeyK:`launcher`,KeyL:`lunge`,KeyU:`guardBreak`,KeyO:`parry`,ShiftLeft:`dodge`,ShiftRight:`dodge`,Space:`jump`},vc=`KeyI`,yc=`Tab`,bc={KeyH:`hit`,KeyP:`pause`,Period:`step`,KeyM:`slow`,KeyR:`reset`,KeyV:`tools`,KeyC:`look`,Escape:`leave`},xc=[[`W A S D`,`Move`],[`J`,`Light string, also in the air`],[`K`,`Launcher, in the air: slam`],[`L`,`Lunge`],[`U`,`Guard break`],[`I`,`Guard (hold)`],[`O`,`Parry`],[`Shift`,`Dodge`],[`Space`,`Jump`],[`Tab`,`Change target`],[`H`,`Debug hit`],[`P`,`Pause`],[`.`,`Step one tick`],[`M`,`Slow motion`],[`R`,`Reset`],[`V`,`Hide or show the tools`],[`C`,`Change the characters`],[`Wheel`,`Zoom`],[`Esc`,`Leave the arena`]],Sc=class{onViewerKey;held=new Set;pressed=[];cycle=!1;constructor(e){this.onViewerKey=e,window.addEventListener(`keydown`,e=>this.down(e)),window.addEventListener(`keyup`,e=>this.held.delete(e.code)),window.addEventListener(`blur`,()=>this.clear())}clear(){this.held.clear(),this.pressed=[],this.cycle=!1}read(){let e=0,t=0;for(let n of this.held){let[r,i]=gc[n]??[0,0];e+=r,t+=i}let n=Math.max(1,Math.hypot(e,t)),r={move:{x:Math.sign(e)*Math.min(1,Math.abs(e)/n),y:Math.sign(t)*Math.min(1,Math.abs(t)/n)},press:this.pressed,guard:this.held.has(vc),cycleTarget:this.cycle};return this.pressed=[],this.cycle=!1,r}down(e){if(e.ctrlKey||e.metaKey||e.altKey)return;let t=e.target;if(t.closest(`dialog, textarea, input, select`)||t.closest(`button`)!==null&&[`Tab`,`Space`,`Enter`].includes(e.code)||!(e.code in gc||e.code in _c||e.code in bc||e.code===vc||e.code===yc)||(e.preventDefault(),e.repeat&&bc[e.code]!==`step`))return;this.held.add(e.code);let n=_c[e.code];n&&this.pressed.push(n),e.code===yc&&(this.cycle=!0);let r=bc[e.code];r&&this.onViewerKey(r)}};function*Cc(e,t=V,n=6){for(let r=0;r<n&&!e();r+=a)yield t}function*wc(e,t){yield*Cc(()=>pn(e,t)!==null),yield{...V,press:[t]}}function*Tc(e,t){let n=e.fighter(1),r=e.fighter(3),i=()=>_t(n,r)-B(n).radius-B(r).radius;for(;i()>t;)yield{...V,move:mo(n,r)}}function*Ec(e,t){let n=e.fighter(3);yield*Cc(()=>{if(n.status.kind!==`action`)return!1;let e=n.status.data.startup-n.status.time;return e>0&&e<=t+1e-6})}var el=D(`enemy`),tl={...el,mode:`guard`},nl={...el,mode:`attack`,attacks:[`light`]},rl=[{id:`string`,label:`String L1–L3`,enemy:el,run:function*(e){let t=e.fighter(1);yield*Tc(e,.5),yield*wc(t,`light`),yield*wc(t,`light`),yield*wc(t,`light`)}},{id:`launch`,label:`Launch, air string, slam`,enemy:el,run:function*(e){let t=e.fighter(1);yield*Tc(e,.4),yield*wc(t,`launcher`),yield*wc(t,`jump`),yield*Cc(()=>Ct(t)&&t.vz<4),yield*wc(t,`light`),yield*wc(t,`light`),yield*wc(t,`launcher`)}},{id:`guardBreak`,label:`Guard break, then launch`,enemy:tl,run:function*(e){let t=e.fighter(1);yield*Tc(e,.6),yield*wc(t,`light`),yield*wc(t,`guardBreak`),yield*wc(t,`light`),yield*wc(t,`light`),yield*wc(t,`launcher`)}},{id:`parry`,label:`Parry a swing`,enemy:nl,run:function*(e){yield*Tc(e,.8),yield*Ec(e,.1),yield*wc(e.fighter(1),`parry`)}},{id:`justGuard`,label:`Just guard a swing`,enemy:nl,run:function*(e){yield*Tc(e,.8),yield*Ec(e,.06),yield*Cc(()=>!1,{...V,guard:!0},.3)}},{id:`resume`,label:`L1, L2, parry, L3`,enemy:el,run:function*(e){let t=e.fighter(1);yield*Tc(e,.5),yield*wc(t,`light`),yield*wc(t,`light`),yield*wc(t,`parry`),yield*wc(t,`light`)}}];function U(e,t,n=``,r=``){let i=document.createElement(t);return n&&(i.textContent=n),r&&(i.className=r),e.append(i),i}function il(e,t,n=`group`){return U(e,`h2`,t),U(e,`div`,``,n)}function al(e,t,n){let r=U(e,`button`,t);return r.type=`button`,r.addEventListener(`click`,n),r}function ol(e,t){let n=String(t);e.getAttribute(`aria-pressed`)!==n&&e.setAttribute(`aria-pressed`,n)}function sl(e){return e.getAttribute(`aria-pressed`)===`true`}function cl(e,t){e.textContent!==t&&(e.textContent=t)}function ll(e,t,n){let r=U(e,`select`);for(let{value:e,label:n}of t)r.add(new Option(n,e));return r.addEventListener(`change`,()=>n(r.value)),r}var ul=[[`combo`,`Combo cancel`,fs.combo],[`skill`,`Skill cancel`,fs.skill],[`jump`,`Jump cancel`,fs.jump],[`dodge`,`Dodge cancel`,fs.dodge],[`move`,`Move cancel`,fs.move],[`invulnerable`,`Invulnerable`,H.text],[`superArmor`,`Super armor`,H.blow],[`travel`,`Travel`,H.muted]],dl=class{onEdit;root;ruler;phases=new Map;rows=[];action;scale=30;dragging=!1;constructor(e,t){this.onEdit=t,this.root=U(e,`div`,``,`frame-bar`);let n=U(this.root,`div`,``,`bar-row`);U(n,`span`,`Frame`),this.ruler=U(n,`div`,``,`ruler`),U(n,`span`,`first–last`,`range-head`);let r=U(this.root,`div`,``,`bar-row`);U(r,`span`,`Phases`);let i=U(r,`div`,``,`bar-track tall`);for(let e of se){let t=U(i,`div`,``,`bar`);t.style.background=H[e],U(t,`span`),this.grip(t,`end`,i,(t,n)=>{let r=e===`startup`?0:o(t.startup)+(e===`recovery`?o(t.active):0);return _e(t,e,n-r)}),this.phases.set(e,t)}for(let[e,t,n]of ul)this.addRow(e,t,n)}addRow(e,t,n){let r=U(this.root,`div`,``,`bar-row`),i=U(r,`label`,``,`check`),a=U(i,`input`);a.type=`checkbox`,i.append(t);let c=U(r,`div`,``,`bar-track`),l=U(c,`div`,``,`bar movable`);l.style.background=n;let u=t=>he(t,e);this.grip(l,`start`,c,(t,n)=>ge(t,e,{from:s(Math.min(n,o(u(t).to)-1)),to:u(t).to})),this.grip(l,`end`,c,(t,n)=>ge(t,e,{from:u(t).from,to:s(Math.max(n,o(u(t).from)+1))})),this.drag(l,c,(t,n,r)=>{let{from:i,to:a}=u(t),c=o(g(t))-o(a),l=s(Math.max(-o(i),Math.min(c,r)));return ge(t,e,{from:i+l,to:a+l})});let d=U(r,`span`,``,`range`),f=e=>{let n=U(d,`input`);return n.type=`number`,n.min=`1`,n.setAttribute(`aria-label`,`${t}, ${e} frame`),n},p=f(`first`),m=f(`last`),h=()=>{let t=u(this.action),n=p.valueAsNumber||o(t.from)+1,r=m.valueAsNumber||o(t.to);this.onEdit(ge(this.action,e,{from:s(n-1),to:s(r)}))};p.addEventListener(`change`,h),m.addEventListener(`change`,h),a.addEventListener(`change`,()=>{let{startup:t,active:n}=this.action,r=g(this.action),i=e===`superArmor`||e===`travel`||e===`invulnerable`?{from:0,to:Math.max(t,s(1))}:{from:t+n,to:r};this.onEdit(ge(this.action,e,a.checked?i:null))}),this.rows.push({name:e,on:a,bar:l,from:p,to:m})}grip(e,t,n,r){let i=U(e,`i`,``,`grip ${t}`);this.drag(i,n,(e,t)=>r(e,t))}drag(e,t,n){e.addEventListener(`pointerdown`,r=>{if(r.button!==0||this.root.closest(`fieldset`)?.disabled)return;r.preventDefault(),r.stopPropagation(),e.setPointerCapture(r.pointerId);let i=this.action,a=t.getBoundingClientRect(),o=e=>(e.clientX-a.left)/a.width*this.scale,s=o(r),c=Math.round(s),l=0;this.dragging=!0;let u=e=>{let t=Math.round(o(e)),r=Math.round(o(e)-s);(t!==c||r!==l)&&(c=t,l=r,this.onEdit(n(i,t,r)))};e.addEventListener(`pointermove`,u),e.addEventListener(`lostpointercapture`,()=>{this.dragging=!1,e.removeEventListener(`pointermove`,u),this.show(this.action)},{once:!0})})}show(e){this.action=e;let t=o(g(e));this.dragging||(this.scale=Math.max(20,Math.ceil((t+4)/10)*10)),this.root.style.setProperty(`--cell`,`${100/this.scale}%`),this.drawRuler();let n=0;for(let[t,r]of this.phases){let i=o(e[t]);this.place(r,n,n+i),cl(r.firstElementChild,i/this.scale>=.08?String(i):``),n+=i}for(let{name:n,on:r,bar:i,from:a,to:s}of this.rows){let c=he(e,n);r.checked=c!==null,i.hidden=a.disabled=s.disabled=c===null,a.value=c?String(o(c.from)+1):``,s.value=c?String(o(c.to)):``,a.max=s.max=String(t),c&&this.place(i,o(c.from),o(c.to))}}place(e,t,n){e.style.left=`${t/this.scale*100}%`,e.style.width=`${(n-t)/this.scale*100}%`}drawRuler(){let e=this.scale<=60?10:this.scale<=160?20:50,t=`${this.scale}/${e}`;if(this.ruler.dataset.key!==t){this.ruler.dataset.key=t,this.ruler.replaceChildren();for(let t=e;t<this.scale;t+=e)U(this.ruler,`span`,String(t)).style.left=`${(t-.5)/this.scale*100}%`}}},fl=(()=>{let e=new Set(w.enemy.bodies.flatMap(e=>E(e).map(e=>e.action))),t=new Set(E(`player`).map(e=>e.action)),n=new Set(E(`partner`).map(e=>e.action).filter(e=>!t.has(e))),r=Object.keys(h).map(t=>[t,e.has(t)?`enemy`:n.has(t)?`partner`:`player`]);return Object.fromEntries(r)})(),pl=[[`player`,`Player and partner`],[`partner`,`Partner only`],[`enemy`,`Enemy`]],ml={flinch:`Stagger`,knockback:`Knockback`,launch:`Launch`,slam:`Slam`,knockAway:`Knock away`,guardBreak:`Guard break`},hl={ground:`Ground only`,air:`Air only`,both:`Ground and air`},gl={extend:`Keeps it up`,interrupt:`Ends the juggle`},_l=[`damage`,`stagger`,`blow`,`guardDamage`,`level`,`hitstun`,`hitstop`],vl=[`radius`,`angle`,`offset`,`low`,`high`],yl=class{actions;id=`L1`;tuning={};field;picker;playButton;resetButton;resetAllButton;summary;bar;fields=[];hitSections=[];constructor(e,t){this.actions=t,this.field=U(e,`fieldset`),this.field.setAttribute(`aria-label`,`Frame data`);let a=U(this.field,`div`,``,`editor-top`);this.picker=U(a,`select`),this.picker.setAttribute(`aria-label`,`Attack`);for(let[e,t]of pl){let n=U(this.picker,`optgroup`);n.label=t;for(let t of Object.keys(h))fl[t]===e&&n.append(new Option(h[t].label,t))}this.picker.addEventListener(`change`,()=>this.open(this.picker.value)),this.playButton=al(a,`Play`,()=>t.perform(fl[this.id],this.id)),this.resetButton=al(a,`Reset`,()=>t.tune(this.id,null)),this.summary=U(this.field,`p`,``,`summary`);let c=il(this.field,`Timing`,`fields three`);for(let e of se)this.number(c,ce[e],t=>t[e],(t,n)=>_e(t,e,o(n)));this.bar=new dl(this.field,e=>this.edit(e));let l=il(this.field,`Hit`,`fields`);for(let e of _l)this.hitNumber(l,e);this.options(l,`Reaction`,n,ml,e=>e.hit?.reaction,(e,t)=>ve(e,{reaction:t})),this.hitNumber(l,`push`),this.optionalNumber(l,ue,s(10),e=>e.hit?.rehit??null,(e,t)=>ve(e,{rehit:t})),this.check(l,`Cannot be guarded`,e=>e.hit?.unguardable??!1,(e,t)=>ve(e,{unguardable:t}));let u=il(this.field,`Hit area`,`fields`);this.options(u,`Can touch`,r,hl,e=>e.hit?.band,(e,t)=>ve(e,{band:t})),this.options(u,`On an airborne target`,i,gl,e=>e.hit?.juggle??void 0,(e,t)=>ve(e,{juggle:t}));for(let e of vl)this.hitNumber(u,e);for(let e of[l,u])this.hitSections.push(e,e.previousElementSibling);let d=il(this.field,`Movement and parry`,`fields`);this.number(d,de,e=>e.travel?.distance??null,(e,t)=>e.travel?{...e,travel:{...e.travel,distance:t}}:e),this.number(d,fe,e=>e.tracking,(e,t)=>({...e,tracking:t})),this.optionalNumber(d,pe,2,e=>e.parryLevel,(e,t)=>({...e,parryLevel:t}));let f=il(this.field,`All attacks`);al(f,`Copy or load`,t.showData),this.resetAllButton=al(f,`Reset all`,t.resetAll),this.field.addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target instanceof HTMLInputElement&&(e.target.blur(),document.querySelector(`#stage`).focus())}),this.show()}update(e,t){this.field.disabled!==t&&(this.field.disabled=t),e!==this.tuning&&(this.tuning=e,this.show())}open(e){this.id=e,this.show()}get action(){return this.tuning[this.id]??h[this.id]}edit(e){if(xe(e,this.action))return this.show();this.actions.tune(this.id,xe(e,h[this.id])?null:e)}show(){let{action:e}=this,t=h[this.id];this.picker.value=this.id;for(let e of this.picker.options){let t=e.value;cl(e,h[t].label+(this.tuning[t]?` (edited)`:``))}let n=fl[this.id];cl(this.playButton,`Play with ${n===`enemy`?`the enemy`:S[n].label.toLowerCase()}`),this.resetButton.disabled=!this.tuning[this.id],this.resetAllButton.disabled=Object.keys(this.tuning).length===0;for(let t of this.hitSections)t.hidden=e.hit===null;let r=g(e),i=[`${o(r)} frames, ${r.toFixed(2)} s`];if(e.hit){let t=e=>e>0?`+${e}`:String(e).replace(`-`,`−`),{onHit:n,onGuard:r}=ye(e);i[0]+=`. First hit on frame ${o(e.startup)+1}`,e.untilLanding||i.push(`Advantage without cancels: ${t(n)} against hitstun, ${t(r)} on guard`)}e.untilLanding&&i.push(`Active until it lands. The number is the upper limit`),cl(this.summary,`${i.join(`. `)}.`),this.bar.show(e);for(let n of this.fields)n.show(e,t)}row(e,t){let n=U(e,`label`,``,`field`);U(n,`span`,t);let r=document.createElement(`small`);return{row:n,note:r,mark:(e,t)=>{n.classList.toggle(`changed`,e!==null),cl(r,e===null?t:`was ${e}`)}}}input(e,t,n){let r=U(e,`input`);return r.type=`number`,Object.assign(r,{min:String(t.min),max:String(t.max),step:String(t.step)}),r.addEventListener(`change`,()=>{let e=r.valueAsNumber;if(!Number.isFinite(e))return this.show();let i=Math.round(e/t.step)*t.step,a=Number(Math.min(t.max,Math.max(t.min,i)).toFixed(3));n(t.unit===`frames`?s(a):a)}),r}number(e,t,n,r){let{row:i,note:a,mark:s}=this.row(e,t.label),c=this.input(i,t,e=>this.edit(r(this.action,e)));i.append(a);let l=e=>e===null?``:String(t.unit===`frames`?o(e):e);this.fields.push({show:(e,r)=>{let[i,a]=[l(n(e)),l(n(r))];c.value=i,c.disabled=i===``,s(i===a||i===``?null:a||`none`,t.unit===`frames`?`f`:t.unit)}})}hitNumber(e,t){this.number(e,le[t],e=>e.hit?.[t]??null,(e,n)=>ve(e,{[t]:n}))}optionalNumber(e,t,n,r,i){let a=U(e,`div`,``,`field`),s=U(a,`label`,``,`check`),c=U(s,`input`);c.type=`checkbox`,s.append(t.label),c.addEventListener(`change`,()=>this.edit(i(this.action,c.checked?n:null)));let l=this.input(a,t,e=>this.edit(i(this.action,e)));l.setAttribute(`aria-label`,t.label);let u=U(a,`small`),d=e=>e===null?``:String(t.unit===`frames`?o(e):e);this.fields.push({show:(e,n)=>{let[i,o]=[d(r(e)),d(r(n))];c.checked=i!==``,l.value=i,l.disabled=i===``,a.classList.toggle(`changed`,i!==o),cl(u,i===o?t.unit===`frames`?`f`:t.unit:`was ${o||`off`}`)}})}options(e,t,n,r,i,a){let{row:o,note:s,mark:c}=this.row(e,t);o.classList.add(`wide`);let l=ll(o,n.map(e=>({value:e,label:r[e]})),e=>this.edit(a(this.action,e)));o.append(s),this.fields.push({show:(e,t)=>{let[n,a]=[i(e),i(t)];l.value=n??``,l.disabled=n===void 0,c(n===a||n===void 0?null:a?r[a]:`none`,``)}})}check(e,t,n,r){let i=U(e,`div`,``,`field`);i.classList.add(`wide`);let a=U(i,`label`,``,`check`),o=U(a,`input`);o.type=`checkbox`,a.append(t),o.addEventListener(`change`,()=>this.edit(r(this.action,o.checked))),this.fields.push({show:(e,t)=>{o.checked=n(e),i.classList.toggle(`changed`,n(e)!==n(t))}})}},bl={value:``,label:`Follow the fight`},xl=[{key:`attention`,label:`Attention`,values:[0,25,50,75,100].map(e=>({value:String(e/100),label:`${e} %`}))},{key:`distance`,label:`Distance`,values:[{value:`1`,label:`Near`},{value:`2`,label:`Mid`},{value:`3`,label:`Far`}]},{key:`availability`,label:`Availability`,values:[{value:`4`,label:`Now`},{value:`3`,label:`After a short wait`},{value:`2`,label:`Later`},{value:`1`,label:`Hit, down or launched`}]}],Sl={none:`Pick a call and press Request.`,missed:`Not confirmed in time.`,expired:`No result after ${at.planTime} s: the plan ends.`,ended:`The plan ended.`,done:`The plan succeeded.`};function Cl(e){let t=et[e.call];return e.phase===`asking`?`${t}: confirm within ${Math.ceil(at.requestTime-e.time)} s.`:e.phase===`confirmed`?`${t} confirmed.`:Sl[e.phase===`success`?`done`:e.end]}var wl=class{root;holo;onChange;parts=new Map;styles=new Map;calls=new Map;numbers=new Map;colors=new Map;status;answer;results;restore;call=`launch`;shown=null;constructor(e,t,n){this.root=e,this.holo=t,this.onChange=n;let r=il(e,`Show`);for(let[e,t]of El(nt))this.parts.set(e,al(r,t,()=>this.change({[e]:!this.holo.settings[e]})));let i=il(e,`Style`);for(let[e,t]of El(tt))this.styles.set(e,al(i,t,()=>this.change({style:e})));let a=il(e,`Preview`);for(let[e,t]of El(et))this.calls.set(e,al(a,t,()=>this.pick(e)));let o=U(e,`div`,``,`settings`);for(let{key:e,label:t,values:n}of xl){let r=U(o,`label`,``,`line`);U(r,`span`,t),ll(r,[bl,...n],t=>Object.assign(this.holo.held,{[e]:t===``?null:Number(t)}))}let{request:s}=t,c=U(e,`div`,``,`group`);al(c,`Request`,()=>s.ask(this.call)),this.answer=al(c,`Confirm`,()=>t.confirm()),this.results=[al(c,`Plan succeeds`,()=>s.succeed()),al(c,`Plan ends`,()=>s.fail())],this.status=U(e,`p`,``,`summary`),this.status.setAttribute(`role`,`status`),this.number(il(e,`Look`,`settings`),`size`,`barHeight`,`opacity`),this.number(il(e,`Steps`,`settings`),`near`,`far`,`shortWait`);let l=il(e,`Call colours`,`settings pairs`);for(let[e,t]of El(et)){let n=U(l,`label`,``,`line`);U(n,`span`,t);let r=U(n,`input`);r.type=`color`,r.addEventListener(`input`,()=>this.change({colors:{...this.holo.settings.colors,[e]:r.value}})),this.colors.set(e,r)}this.restore=al(U(e,`div`,``,`group last`),`Reset all`,()=>this.change(it))}update(){let{settings:e,request:t}=this.holo;if(this.holo.previewing=!this.root.hidden,!this.root.hidden){cl(this.status,Cl(t)),Tl(this.answer,t.phase===`asking`);for(let e of this.results)Tl(e,t.phase===`confirmed`);for(let[e,t]of this.calls)ol(t,e===this.call);if(e!==this.shown){this.shown=e;for(let[t,n]of this.parts)ol(n,e[t]);for(let[t,n]of this.styles)ol(n,t===e.style);for(let[t,{input:n,text:r}]of this.numbers)n.value=String(e[t]),cl(r,`${e[t]} ${rt[t].unit}`);for(let[t,n]of this.colors)n.value=e.colors[t];this.restore.disabled=JSON.stringify(e)===JSON.stringify(it)}}}change(e){this.onChange({...this.holo.settings,...e})}pick(e){this.call=e}number(e,...t){for(let n of t){let{label:t,min:r,max:i,step:a}=rt[n],o=U(e,`label`,``,`slide`);U(o,`span`,t);let s=U(o,`input`);s.type=`range`,Object.assign(s,{min:String(r),max:String(i),step:String(a)}),s.addEventListener(`input`,()=>this.onChange(st(this.holo.settings,n,s.valueAsNumber))),this.numbers.set(n,{input:s,text:U(o,`small`)})}}};function Tl(e,t){e.disabled===t&&(e.disabled=!t)}function El(e){return Object.entries(e)}function eu(e,t){let n=e=>t?`auto`:D(e).mode;return{...e,partner:{...e.partner,mode:n(`partner`)},enemy:{...e.enemy,mode:n(`enemy`)}}}function tu({partner:e,enemy:t}){return e.mode===`auto`&&t.mode===`auto`}var nu={machines:`Machines`,witches:`Witches & gunslingers`},ru=`combat-sim.settings`,iu=`combat-sim.look`,au=`combat-sim.holo`,ou=4,su=class{root;goal;plan;rows;constructor(e){this.root=U(e,`div`,``,`mind`),this.goal=U(this.root,`p`,``,`mind-goal`),this.plan=U(this.root,`ol`,``,`mind-plan`),this.rows=Array.from({length:ou},()=>{let e=U(this.root,`div`,``,`mind-card`);return{root:e,name:U(e,`span`),bar:U(U(e,`span`,``,`mind-track`),`i`),score:U(e,`small`)}})}update(e,t,n){if(this.root.hidden===n&&(this.root.hidden=!n),!n)return;let r=t.find(t=>t.id===e.goal?.target);cl(this.goal,e.goal&&r?`${re[e.goal.id]}: ${S[r.def].label}`:e.idle||`Waiting`),this.goal.title=e.goal?.why??``;let i=e.plan.map(e=>ae[e]);this.plan.childElementCount!==i.length&&this.plan.replaceChildren(...i.map(()=>document.createElement(`li`))),[...this.plan.children].forEach((t,n)=>{cl(t,i[n]),t.classList.toggle(`now`,n===e.step),t.classList.toggle(`done`,n<e.step)});let a=e.cards.filter(e=>e.total>-1/0).slice(0,ou);this.rows.forEach(({root:e,name:t,bar:n,score:r},i)=>{let o=a[i];e.classList.toggle(`empty`,!o),e.classList.toggle(`best`,i===0&&!!o),o&&(cl(t,[o.card.action,...o.then].map(e=>h[e].label).join(` › `)),n.style.width=`${Math.round(Math.min(1,Math.max(0,o.total/1.6))*100)}%`,cl(r,o.total.toFixed(2)),e.title=`Goal ${o.goal.toFixed(2)}, damage ${o.damage.toFixed(2)}, next cards ${o.next.toFixed(2)}, risk ${o.risk.toFixed(2)}`)})}},cu={stand:`Stand`,follow:`Follow`,guard:`Guard`,attack:`Attack`,auto:`Auto`},lu=class{onChange;modes=new Map;bodies=new Map;attackArea;attackList;rest;goalArea;goal;mind;attacks=new Map;field;setup;constructor(e,t,n){this.onChange=n;let{label:r,bodies:i,modes:a}=w[t];if(this.field=U(il(e,r,`setup`),`fieldset`),this.field.setAttribute(`aria-label`,r),i.length>1){let e=U(this.field,`div`,``,`group`);for(let t of i)this.bodies.set(t,al(e,S[t].label,()=>this.change({body:t})))}let o=U(this.field,`div`,``,`group`);for(let e of a)this.modes.set(e,al(o,cu[e],()=>this.change({mode:e})));this.goalArea=U(this.field,`label`,``,`line goal`),U(this.goalArea,`span`,`Goal`);let s=[{value:``,label:`Chooses itself`},...ie.map(e=>({value:e,label:re[e]}))];this.goal=ll(this.goalArea,s,e=>this.change({goal:e===``?null:e})),this.mind=new su(this.field),this.attackArea=U(this.field,`div`,``,`attacks`);let c=U(this.attackArea,`div`,``,`line`);U(c,`span`,`Attacks`),al(c,`All`,()=>this.change({attacks:E(this.setup.body).map(e=>e.button)})),al(c,`None`,()=>this.change({attacks:[]})),this.attackList=U(this.attackArea,`div`,``,`group`);let l=U(this.attackArea,`label`,``,`line`);U(l,`span`,`Rest between attacks`);let u=Object.entries(C).map(([e,{label:t}])=>({value:e,label:t}));this.rest=ll(l,u,e=>this.change({rest:e}))}change(e){this.onChange({...this.setup,...e})}update(e,t){if(this.field.disabled!==t&&(this.field.disabled=t),e!==this.setup){e.body!==this.setup?.body&&this.listAttacks(e.body),this.setup=e;for(let[t,n]of this.modes)ol(n,t===e.mode);for(let[t,n]of this.bodies)ol(n,t===e.body);for(let[t,n]of this.attacks)ol(n,e.attacks.includes(t));this.attackArea.hidden=e.mode!==`attack`&&e.mode!==`auto`,this.rest.value=e.rest,this.goalArea.hidden=e.mode!==`auto`,this.goal.value=e.goal??``}}showMind(e,t,n){this.mind.update(e,t,n)}listAttacks(e){this.attackList.replaceChildren(),this.attacks=new Map(E(e).map(({button:t,action:n})=>{let r=S[e].kit.string,i=t===`light`&&r.length>1?`${h[n].label}–${h[r.at(-1)].label}`:h[n].label;return[t,al(this.attackList,i,()=>{let{attacks:e}=this.setup;this.change({attacks:e.includes(t)?e.filter(e=>e!==t):[...e,t]})})]}))}},uu=class{setups;demos=new Map;looks=new Map;pages=new Map;auto;pause;slow;editor;holo;constructor(e,t,n){U(e,`h1`,`Combat sim`);let r=U(e,`div`,``,`tabs`),i=U(e,`div`,``,`group time`),a=(t,n)=>{let i=U(e,`div`,``,`page`),a=al(r,t,()=>{for(let[e,t]of this.pages)ol(e,e===a),t.hidden=e!==a;document.body.classList.toggle(`editing`,n)});return i.hidden=this.pages.size>0,ol(a,this.pages.size===0),this.pages.set(a,i),i};this.pause=al(i,`Pause`,t.togglePause),al(i,`Step`,t.step),this.slow=al(i,`Slow`,t.toggleSlow),al(i,`Reset`,t.reset);let o=a(`Fight`,!1);this.auto=al(il(o,`Partner and enemy`),`Auto fight`,()=>t.setAuto(!sl(this.auto)));let s=il(o,`Characters`);for(let[e,n]of Object.entries(nu))this.looks.set(e,al(s,n,()=>t.setLook(e)));let c=il(o,`Demos`);for(let e of rl)this.demos.set(e.id,al(c,e.label,()=>t.playDemo(e)));let l=il(o,`Debug`);du(l,`Hitboxes`,n,`hitboxes`),du(l,`Meters`,n,`meters`),du(l,`AI view`,n,`ai`),al(l,`Debug hit`,t.debugHit),al(l,`Replay`,t.showReplay),al(l,`Event log`,t.showLog).title=`What happened, and every decision of the AI with its scores`;let u=U(il(o,`Keys`,`keys`),`dl`);for(let[e,t]of xc)U(u,`dt`,e),U(u,`dd`,t);let d=a(`AI`,!1);this.setups={partner:new lu(d,`partner`,e=>t.setSetup(`partner`,e)),enemy:new lu(d,`enemy`,e=>t.setSetup(`enemy`,e))},this.editor=new yl(a(`Frame data`,!0),t),this.holo=new wl(a(`Holo Link`,!1),n.holo,t.setHolo);let f=!1;e.addEventListener(`pointerdown`,()=>f=!0),e.addEventListener(`keydown`,()=>f=!1),e.addEventListener(`change`,e=>{let t=e.target;f&&t.matches(`select, [type=checkbox], [type=range], [type=color]`)&&requestAnimationFrame(()=>t.blur())}),e.addEventListener(`pointerup`,e=>{let t=e.target.closest(`button`);t&&requestAnimationFrame(()=>t.blur())})}update({settings:e,locked:t,demo:n,paused:r,slow:i,look:a,sim:o}){ol(this.auto,tu(e)),this.auto.disabled!==t&&(this.auto.disabled=t);for(let n of[`partner`,`enemy`])this.setups[n].update(e[n],t),this.setups[n].showMind(o.notes[n],o.world.fighters,o.brains[n].setup.mode===`auto`);this.editor.update(e.tuning,t),this.holo.update();for(let[e,t]of this.demos)ol(t,e===n);for(let[e,t]of this.looks)ol(t,e===a);ol(this.pause,r),ol(this.slow,i)}focus(){this.pages.keys().next().value?.focus()}};function du(e,t,n,r){let i=al(e,t,()=>{n[r]=!n[r],ol(i,n[r])});ol(i,n[r])}var fu=1e3,pu=1001,mu=1002,hu=1003,gu=1004,_u=1005,vu=1006,yu=1007,bu=1008,xu=1009,Su=1010,Cu=1011,wu=1012,Tu=1013,Eu=1014,ed=1015,td=1016,nd=1017,rd=1018,id=1020,ad=35902,od=35899,sd=1021,cd=1022,ld=1023,ud=1026,dd=1027,fd=1028,pd=1029,md=1030,hd=1031,gd=1033,_d=33776,vd=33777,yd=33778,bd=33779,xd=35840,Sd=35841,Cd=35842,wd=35843,Td=36196,Ed=37492,ef=37496,tf=37488,nf=37489,rf=37490,af=37491,of=37808,sf=37809,cf=37810,lf=37811,uf=37812,df=37813,ff=37814,pf=37815,mf=37816,hf=37817,gf=37818,_f=37819,vf=37820,yf=37821,bf=36492,xf=36494,Sf=36495,Cf=36283,wf=36284,Tf=36285,Ef=36286,ep=2300,tp=2301,np=2302,rp=2303,ip=2400,ap=2401,op=2402,sp=3200,cp=`srgb`,lp=`srgb-linear`,up=`linear`,dp=`srgb`,fp=7680,pp=35044,mp=35048,hp=2e3;function gp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _p(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function vp(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function yp(){let e=vp(`canvas`);return e.style.display=`block`,e}var bp={};function xp(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Sp(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=Sp(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=Sp(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Cp(...e){let t=e.join(` `);t in bp||(bp[t]=!0,W(...e))}function wp(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Tp={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ep=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},em=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tm=1234567,nm=Math.PI/180,rm=180/Math.PI;function im(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(em[e&255]+em[e>>8&255]+em[e>>16&255]+em[e>>24&255]+`-`+em[t&255]+em[t>>8&255]+`-`+em[t>>16&15|64]+em[t>>24&255]+`-`+em[n&63|128]+em[n>>8&255]+`-`+em[n>>16&255]+em[n>>24&255]+em[r&255]+em[r>>8&255]+em[r>>16&255]+em[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function am(e,t){return(e%t+t)%t}function om(e,t,n){return(1-n)*e+n*t}function sm(e){return 2**Math.floor(Math.log2(e))}function cm(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function lm(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cm(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function um(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cm(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var dm={DEG2RAD:nm,RAD2DEG:rm,generateUUID:im,clamp:K,euclideanModulo:am,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:om,damp:function(e,t,n,r){return om(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(am(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(tm=e);let t=tm+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*nm},radToDeg:function(e){return e*rm},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:sm,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:um,denormalize:lm},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fm=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pm.copy(this).projectOnVector(e),this.sub(pm)}reflect(e){return this.sub(pm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pm=new J,mm=new fm,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Cp(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hm.makeScale(e,t)),this}rotate(e){return Cp(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hm.makeRotation(-e)),this}translate(e,t){return Cp(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hm=new Y,gm=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_m=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vm=function(){let e={enabled:!0,workingColorSpace:lp,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ym(e.r),e.g=ym(e.g),e.b=ym(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bm(e.r),e.g=bm(e.g),e.b=bm(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?up:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[lp]:{primaries:t,whitePoint:r,transfer:up,toXYZ:gm,fromXYZ:_m,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:cp},outputColorSpaceConfig:{drawingBufferColorSpace:cp}},[cp]:{primaries:t,whitePoint:r,transfer:dp,toXYZ:gm,fromXYZ:_m,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:cp}}}),e}();function ym(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bm(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xm,Sm=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xm===void 0&&(xm=vp(`canvas`)),xm.width=e.width,xm.height=e.height;let t=xm.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xm}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vp(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ym(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ym(t[e]/255)*255):t[e]=ym(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cm=0,wm=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=im(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tm(r[t].image)):e.push(Tm(r[t]))}else e=Tm(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tm(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sm.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var Em=0,eh=new J,th=class e extends Ep{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pu,i=pu,a=vu,o=bu,s=ld,c=xu,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=im(),this.name=``,this.source=new wm(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fu:e.x-=Math.floor(e.x);break;case pu:e.x=e.x<0?0:1;break;case mu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case fu:e.y-=Math.floor(e.y);break;case pu:e.y=e.y<0?0:1;break;case mu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};th.DEFAULT_IMAGE=null,th.DEFAULT_MAPPING=300,th.DEFAULT_ANISOTROPY=1;var nh=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=K(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rh=class extends Ep{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vu,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nh(0,0,e,t),this.scissorTest=!1,this.viewport=new nh(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new th({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vu,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wm(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ih=class extends rh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ah=class extends th{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hu,this.minFilter=hu,this.wrapR=pu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oh=class extends th{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hu,this.minFilter=hu,this.wrapR=pu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sh=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ch.setFromMatrixColumn(e,0).length(),i=1/ch.setFromMatrixColumn(e,1).length(),a=1/ch.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uh,e,dh)}lookAt(e,t,n){let r=this.elements;return mh.subVectors(e,t),mh.lengthSq()===0&&(mh.z=1),mh.normalize(),fh.crossVectors(n,mh),fh.lengthSq()===0&&(Math.abs(n.z)===1?mh.x+=1e-4:mh.z+=1e-4,mh.normalize(),fh.crossVectors(n,mh)),fh.normalize(),ph.crossVectors(mh,fh),r[0]=fh.x,r[4]=ph.x,r[8]=mh.x,r[1]=fh.y,r[5]=ph.y,r[9]=mh.y,r[2]=fh.z,r[6]=ph.z,r[10]=mh.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ch.set(r[0],r[1],r[2]).length(),o=ch.set(r[4],r[5],r[6]).length(),s=ch.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lh.copy(this);let c=1/a,l=1/o,u=1/s;return lh.elements[0]*=c,lh.elements[1]*=c,lh.elements[2]*=c,lh.elements[4]*=l,lh.elements[5]*=l,lh.elements[6]*=l,lh.elements[8]*=u,lh.elements[9]*=u,lh.elements[10]*=u,t.setFromRotationMatrix(lh),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=hp,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=hp,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ch=new J,lh=new sh,uh=new J(0,0,0),dh=new J(1,1,1),fh=new J,ph=new J,mh=new J,hh=new sh,gh=new fm,_h=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_h.DEFAULT_ORDER=`XYZ`;var vh=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yh=0,bh=new J,xh=new fm,Sh=new sh,Ch=new J,wh=new J,Th=new J,Eh=new fm,eg=new J(1,0,0),tg=new J(0,1,0),ng=new J(0,0,1),rg={type:`added`},ig={type:`removed`},ag={type:`childadded`,child:null},og={type:`childremoved`,child:null},sg=!0,cg=!0,lg=class e extends Ep{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=im(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new _h,r=new fm,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sh},normalMatrix:{value:new Y}}),this.matrix=new sh,this.matrixWorld=new sh,this.matrixAutoUpdate=sg,this.matrixWorldAutoUpdate=cg,this.matrixWorldNeedsUpdate=!1,this.layers=new vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xh.setFromAxisAngle(e,t),this.quaternion.multiply(xh),this}rotateOnWorldAxis(e,t){return xh.setFromAxisAngle(e,t),this.quaternion.premultiply(xh),this}rotateX(e){return this.rotateOnAxis(eg,e)}rotateY(e){return this.rotateOnAxis(tg,e)}rotateZ(e){return this.rotateOnAxis(ng,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eg,e)}translateY(e){return this.translateOnAxis(tg,e)}translateZ(e){return this.translateOnAxis(ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sh.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ch.copy(e):Ch.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wh.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sh.lookAt(wh,Ch,this.up):Sh.lookAt(Ch,wh,this.up),this.quaternion.setFromRotationMatrix(Sh),r&&(Sh.extractRotation(r.matrixWorld),xh.setFromRotationMatrix(Sh),this.quaternion.premultiply(xh.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rg),ag.child=e,this.dispatchEvent(ag),ag.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ig),og.child=e,this.dispatchEvent(og),og.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sh.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sh.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sh),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rg),ag.child=e,this.dispatchEvent(ag),ag.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wh,e,Th),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wh,Eh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cp(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),sg}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Cp(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),sg=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cp(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),cg}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Cp(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),cg=e}};lg.DEFAULT_UP=new J(0,1,0);var ug=class extends lg{constructor(){super(),this.isGroup=!0,this.type=`Group`}},dg={type:`move`},fg=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ug,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ug,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ug,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ug;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pg={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mg={h:0,s:0,l:0},hg={h:0,s:0,l:0};function gg(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cp){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vm.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vm.workingColorSpace){return this.r=e,this.g=t,this.b=n,vm.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vm.workingColorSpace){if(e=am(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gg(i,r,e+1/3),this.g=gg(i,r,e),this.b=gg(i,r,e-1/3)}return vm.colorSpaceToWorking(this,r),this}setStyle(e,t=cp){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cp){let n=pg[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ym(e.r),this.g=ym(e.g),this.b=ym(e.b),this}copyLinearToSRGB(e){return this.r=bm(e.r),this.g=bm(e.g),this.b=bm(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cp){return vm.workingToColorSpace(_g.copy(this),e),Math.round(K(_g.r*255,0,255))*65536+Math.round(K(_g.g*255,0,255))*256+Math.round(K(_g.b*255,0,255))}getHexString(e=cp){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vm.workingColorSpace){vm.workingToColorSpace(_g.copy(this),t);let n=_g.r,r=_g.g,i=_g.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vm.workingColorSpace){return vm.workingToColorSpace(_g.copy(this),t),e.r=_g.r,e.g=_g.g,e.b=_g.b,e}getStyle(e=cp){vm.workingToColorSpace(_g.copy(this),e);let t=_g.r,n=_g.g,r=_g.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mg),this.setHSL(mg.h+e,mg.s+t,mg.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mg),e.getHSL(hg),mg.s===0&&(mg.h=hg.h),hg.s===0&&(hg.h=mg.h);let n=om(mg.h,hg.h,t),r=om(mg.s,hg.s,t),i=om(mg.l,hg.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_g=new X;X.NAMES=pg;var vg=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new X(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yg=class extends lg{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _h,this.environmentIntensity=1,this.environmentRotation=new _h,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bg=new J,xg=new J,Sg=new J,Cg=new J,wg=new J,Tg=new J,Eg=new J,e_=new J,t_=new J,n_=new J,r_=new nh,i_=new nh,a_=new nh,o_=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bg.subVectors(e,t),r.cross(bg);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bg.subVectors(r,t),xg.subVectors(n,t),Sg.subVectors(e,t);let a=bg.dot(bg),o=bg.dot(xg),s=bg.dot(Sg),c=xg.dot(xg),l=xg.dot(Sg),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cg)!==null&&Cg.x>=0&&Cg.y>=0&&Cg.x+Cg.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Cg)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Cg.x),s.addScaledVector(a,Cg.y),s.addScaledVector(o,Cg.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return r_.setScalar(0),i_.setScalar(0),a_.setScalar(0),r_.fromBufferAttribute(e,t),i_.fromBufferAttribute(e,n),a_.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(r_,i.x),a.addScaledVector(i_,i.y),a.addScaledVector(a_,i.z),a}static isFrontFacing(e,t,n,r){return bg.subVectors(n,t),xg.subVectors(e,t),bg.cross(xg).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bg.subVectors(this.c,this.b),xg.subVectors(this.a,this.b),bg.cross(xg).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wg.subVectors(r,n),Tg.subVectors(i,n),e_.subVectors(e,n);let s=wg.dot(e_),c=Tg.dot(e_);if(s<=0&&c<=0)return t.copy(n);t_.subVectors(e,r);let l=wg.dot(t_),u=Tg.dot(t_);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wg,a);n_.subVectors(e,i);let f=wg.dot(n_),p=Tg.dot(n_);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tg,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Eg.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Eg,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wg,a).addScaledVector(Tg,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},s_=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(l_.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(l_.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=l_.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,l_):l_.fromBufferAttribute(r,t),l_.applyMatrix4(e.matrixWorld),this.expandByPoint(l_);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),u_.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),u_.copy(e.boundingBox)),u_.applyMatrix4(e.matrixWorld),this.union(u_)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,l_),l_.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(__),v_.subVectors(this.max,__),d_.subVectors(e.a,__),f_.subVectors(e.b,__),p_.subVectors(e.c,__),!S_(x_,d_,f_,p_,v_)))return!1;m_.subVectors(f_,d_),h_.subVectors(p_,f_),g_.subVectors(d_,p_);let t=[0,-m_.z,m_.y,0,-h_.z,h_.y,0,-g_.z,g_.y,m_.z,0,-m_.x,h_.z,0,-h_.x,g_.z,0,-g_.x,-m_.y,m_.x,0,-h_.y,h_.x,0,-g_.y,g_.x,0];return S_(t,d_,f_,p_,v_)?(y_.crossVectors(m_,h_),t=[y_.x,y_.y,y_.z],S_(t,d_,f_,p_,v_)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,l_).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(l_).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(c_[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),c_[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),c_[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),c_[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),c_[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),c_[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),c_[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),c_[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(c_)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},c_=[new J,new J,new J,new J,new J,new J,new J,new J],l_=new J,u_=new s_,d_=new J,f_=new J,p_=new J,m_=new J,h_=new J,g_=new J,__=new J,v_=new J,y_=new J,b_=new J,x_=[1,0,0,0,1,0,0,0,1];function S_(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){b_.fromArray(e,a);let o=i.x*Math.abs(b_.x)+i.y*Math.abs(b_.y)+i.z*Math.abs(b_.z),s=t.dot(b_),c=n.dot(b_),l=r.dot(b_);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var C_=new J,w_=new q,T_=0,E_=class extends Ep{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T_++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pp,this.updateRanges=[],this.gpuType=ed,this.version=0,this._normalizationScale=e===void 0?void 0:cm(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)w_.fromBufferAttribute(this,t),w_.applyMatrix3(e),this.setXY(t,w_.x,w_.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)C_.fromBufferAttribute(this,t),C_.applyMatrix3(e),this.setXYZ(t,C_.x,C_.y,C_.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)C_.fromBufferAttribute(this,t),C_.applyMatrix4(e),this.setXYZ(t,C_.x,C_.y,C_.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)C_.fromBufferAttribute(this,t),C_.applyNormalMatrix(e),this.setXYZ(t,C_.x,C_.y,C_.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)C_.fromBufferAttribute(this,t),C_.transformDirection(e),this.setXYZ(t,C_.x,C_.y,C_.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?lm(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?um(e,this.array):Math.round(e*t)}},e1=class extends E_{constructor(e,t,n){super(new Uint16Array(e),t,n)}},t1=class extends E_{constructor(e,t,n){super(new Uint32Array(e),t,n)}},n1=class extends E_{constructor(e,t,n){super(new Float32Array(e),t,n)}},r1=new s_,i1=new J,a1=new J,o1=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?r1.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;i1.subVectors(e,this.center);let t=i1.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(i1,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(a1.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(i1.copy(e.center).add(a1)),this.expandByPoint(i1.copy(e.center).sub(a1))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},s1=0,c1=new sh,l1=new lg,u1=new J,d1=new s_,f1=new s_,p1=new J,m1=new J,h1=new J,g1=class e extends Ep{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=im(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(gp(e)?t1:e1)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return c1.makeRotationFromQuaternion(e),this.applyMatrix4(c1),this}rotateX(e){return c1.makeRotationX(e),this.applyMatrix4(c1),this}rotateY(e){return c1.makeRotationY(e),this.applyMatrix4(c1),this}rotateZ(e){return c1.makeRotationZ(e),this.applyMatrix4(c1),this}translate(e,t,n){return c1.makeTranslation(e,t,n),this.applyMatrix4(c1),this}scale(e,t,n){return c1.makeScale(e,t,n),this.applyMatrix4(c1),this}lookAt(e){return l1.lookAt(e),l1.updateMatrix(),this.applyMatrix4(l1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(u1).negate(),this.translate(u1.x,u1.y,u1.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new n1(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new s_);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];d1.setFromBufferAttribute(n),this.morphTargetsRelative?(m1.addVectors(this.boundingBox.min,d1.min),h1.addVectors(this.boundingBox.max,d1.max),this.boundingBox.expandByPoint(m1),this.boundingBox.expandByPoint(h1)):(this.boundingBox.expandByPoint(d1.min),this.boundingBox.expandByPoint(d1.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new o1);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(d1.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];f1.setFromBufferAttribute(n),this.morphTargetsRelative?(m1.addVectors(d1.min,f1.min),h1.addVectors(d1.max,f1.max),d1.expandByPoint(m1),d1.expandByPoint(h1)):(d1.expandByPoint(f1.min),d1.expandByPoint(f1.max))}d1.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)p1.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(p1));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)p1.fromBufferAttribute(a,t),o&&(u1.fromBufferAttribute(e,t),p1.add(u1)),r=Math.max(r,n.distanceToSquared(p1))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new E_(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new E_(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)p1.fromBufferAttribute(e,t),p1.normalize(),e.setXYZ(t,p1.x,p1.y,p1.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new E_(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_1=new J,v1=new J,y1=new Y,b1=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_1.subVectors(n,t).cross(v1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_1),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y1.getNormalMatrix(e),r=this.coplanarPoint(_1).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},x1=0,S1=class extends Ep{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=im(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fp,this.stencilZFail=fp,this.stencilZPass=fp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new b1().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},C1=new J,w1=new J,T1=new J,E1=new J,e0=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,C1)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=C1.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(C1.copy(this.origin).addScaledVector(this.direction,t),C1.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){w1.copy(e).add(t).multiplyScalar(.5),T1.copy(t).sub(e).normalize(),E1.copy(this.origin).sub(w1);let i=e.distanceTo(t)*.5,a=-this.direction.dot(T1),o=E1.dot(this.direction),s=-E1.dot(T1),c=E1.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(w1).addScaledVector(T1,d),f}intersectSphere(e,t){if(e.radius<0)return null;C1.subVectors(e.center,this.origin);let n=C1.dot(this.direction),r=C1.dot(C1)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,C1)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,P=k-te*A,oe=j-ee*N,F=M-te*N,se=oe*P-F*ae,ce=re*F-ie*oe,le=ae*ie-P*re;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ne*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},t0=class extends S1{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _h,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},n0=new sh,r0=new e0,i0=new o1,a0=new J,o0=new J,s0=new J,c0=new J,l0=new J,u0=new J,d0=new J,f0=new q,p0=new q,m0=new q,h0=new nh,g0=new nh,_0=new J,v0=new J,y0=class extends lg{constructor(e=new g1,t=new t0){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){g0.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(h0.fromBufferAttribute(a[e],t),o?g0.addScaledVector(h0,r):g0.addScaledVector(h0.sub(n),r))}n.add(g0)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),i0.copy(n.boundingSphere),i0.applyMatrix4(i),r0.copy(e.ray).recast(e.near),i0.containsPoint(r0.origin)===!1&&(r0.intersectSphere(i0,a0)===null||r0.origin.distanceToSquared(a0)>(e.far-e.near)**2)||(n0.copy(i).invert(),r0.copy(e.ray).applyMatrix4(n0),(n.boundingBox===null||r0.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,r0)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=x0(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=x0(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=x0(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=x0(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function b0(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;v0.copy(s),v0.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(v0);return c<n.near||c>n.far?null:{distance:c,point:v0.clone(),object:e}}function x0(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,o0),e.getVertexAttribute(`position`,c,s0),e.getVertexAttribute(`position`,l,c0);let u=b0(e,t,n,r,o0,s0,c0,_0);if(u){let t=new J;o_.getBarycoord(_0,o0,s0,c0,t),i&&(e.getVertexAttribute(`uv`,s,f0),e.getVertexAttribute(`uv`,c,p0),e.getVertexAttribute(`uv`,l,m0),u.uv=new q().addScaledVector(f0,t.x).addScaledVector(p0,t.y).addScaledVector(m0,t.z)),a&&(e.getVertexAttribute(`uv1`,s,f0),e.getVertexAttribute(`uv1`,c,p0),e.getVertexAttribute(`uv1`,l,m0),u.uv1=new q().addScaledVector(f0,t.x).addScaledVector(p0,t.y).addScaledVector(m0,t.z)),o&&(e.getVertexAttribute(`normal`,s,l0),e.getVertexAttribute(`normal`,c,u0),e.getVertexAttribute(`normal`,l,d0),u.normal=new J().addScaledVector(l0,t.x).addScaledVector(u0,t.y).addScaledVector(d0,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};o_.getNormal(o0,s0,c0,n.normal),u.face=n,u.barycoord=t}return u}var S0=class extends th{constructor(e=null,t=1,n=1,r,i,a,o,s,c=hu,l=hu,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},C0=class extends E_{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},w0=new sh,T0=new sh,E0=[],ev=new s_,tv=new sh,nv=new y0,rv=new o1,iv=class extends y0{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new C0(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new s_),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,w0),ev.copy(e.boundingBox).applyMatrix4(w0),this.boundingBox.union(ev)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new o1),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,w0),rv.copy(e.boundingSphere).applyMatrix4(w0),this.boundingSphere.union(rv)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nv.geometry=this.geometry,nv.material=this.material,nv.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rv.copy(this.boundingSphere),rv.applyMatrix4(n),e.ray.intersectsSphere(rv)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,w0),T0.multiplyMatrices(n,w0),nv.matrixWorld=T0,nv.raycast(e,E0);for(let e=0,n=E0.length;e<n;e++){let n=E0[e];n.instanceId=i,n.object=this,t.push(n)}E0.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new C0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new S0(new Float32Array(r*this.count),r,this.count,fd,ed));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},av=new o1,ov=new q(.5,.5),sv=new J,cv=class{constructor(e=new b1,t=new b1,n=new b1,r=new b1,i=new b1,a=new b1){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hp,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),av.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),av.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(av)}intersectsSprite(e){return av.center.set(0,0,0),av.radius=.7071067811865476+ov.distanceTo(e.center),av.applyMatrix4(e.matrixWorld),this.intersectsSphere(av)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sv.x=r.normal.x>0?e.max.x:e.min.x,sv.y=r.normal.y>0?e.max.y:e.min.y,sv.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sv)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lv=new sh,uv=class e{constructor(){this.coordinateSystem=hp,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lv.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cv),n[e].setFromProjectionMatrix(lv,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cv),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dv=class extends S1{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fv=new J,pv=new J,mv=new sh,hv=new e0,gv=new o1,_v=new J,vv=new J,yv=class extends lg{constructor(e=new g1,t=new dv){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fv.fromBufferAttribute(t,e-1),pv.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fv.distanceTo(pv);e.setAttribute(`lineDistance`,new n1(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gv.copy(n.boundingSphere),gv.applyMatrix4(r),gv.radius+=i,e.ray.intersectsSphere(gv)===!1)return;mv.copy(r).invert(),hv.copy(e.ray).applyMatrix4(mv);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bv(this,e,hv,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bv(this,e,hv,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bv(this,e,hv,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bv(this,e,hv,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bv(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fv.fromBufferAttribute(s,i),pv.fromBufferAttribute(s,a),n.distanceSqToSegment(fv,pv,_v,vv)>r)return;_v.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_v);if(!(c<t.near||c>t.far))return{distance:c,point:vv.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xv=new J,Sv=new J,Cv=class extends yv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xv.fromBufferAttribute(t,e),Sv.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xv.distanceTo(Sv);e.setAttribute(`lineDistance`,new n1(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wv=class extends th{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tv=class extends th{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ev=class extends th{constructor(e,t,n=Eu,r,i,a,o=hu,s=hu,c,l=ud,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ey=class extends Ev{constructor(e,t=Eu,n=301,r,i,a=hu,o=hu,s,c=ud){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ty=class extends th{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ny=class e extends g1{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new n1(c,3)),this.setAttribute(`normal`,new n1(l,3)),this.setAttribute(`uv`,new n1(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ry=class e extends g1{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new n1(u,3)),this.setAttribute(`normal`,new n1(d,3)),this.setAttribute(`uv`,new n1(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},iy=class e extends g1{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new n1(i,3)),this.setAttribute(`normal`,new n1(i.slice(),3)),this.setAttribute(`uv`,new n1(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new J,t=new J,n=new J,r=new J,o=new q,s=new q,c=new q;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ay=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new q:new J);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new sh;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(K(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(K(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function oy(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var sy=new J,cy=new J,ly=new oy,uy=new oy,dy=new oy,fy=class extends ay{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(cy.subVectors(r[0],r[1]).add(r[0]),c=cy);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(sy.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=sy),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ly.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),uy.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),dy.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ly.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),uy.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),dy.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ly.calc(s),uy.calc(s),dy.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},py=class e extends g1{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new n1(p,3)),this.setAttribute(`normal`,new n1(m,3)),this.setAttribute(`uv`,new n1(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},my=class e extends g1{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new n1(p,3)),this.setAttribute(`normal`,new n1(m,3)),this.setAttribute(`uv`,new n1(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hy=class e extends iy{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}};function gy(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vy(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vy(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _y(e){let t={};for(let n=0;n<e.length;n++){let r=gy(e[n]);for(let e in r)t[e]=r[e]}return t}function vy(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yy(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function by(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vm.workingColorSpace}var xy={clone:gy,merge:_y},Sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wy=class extends S1{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sy,this.fragmentShader=Cy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gy(e.uniforms),this.uniformsGroups=yy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nh().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sh().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ty=class extends wy{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ey=class extends S1{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _h,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},e2=class extends S1{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new X(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},t2=class extends S1{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},n2=class extends S1{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function r2(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function i2(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var a2=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},o2=class extends a2{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ip,endingEnd:ip}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ap:i=e,o=2*t-n;break;case op:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ap:a=e,s=2*n-t;break;case op:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},s2=class extends a2{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},c2=class extends a2{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},l2=class extends a2{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=f2(n,t,g,y,r);i[p]=u2(x,o,_,b,m)}return i}};function u2(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function d2(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function f2(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=u2(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=d2(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var p2=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=r2(t,this.TimeBufferType),this.values=r2(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:r2(e.times,Array),values:r2(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),i2(e.settings)&&(n.settings={inTangents:r2(e.settings.inTangents,Array),outTangents:r2(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new c2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new s2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new o2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new l2(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ep:t=this.InterpolantFactoryMethodDiscrete;break;case tp:t=this.InterpolantFactoryMethodLinear;break;case np:t=this.InterpolantFactoryMethodSmooth;break;case rp:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ep;case this.InterpolantFactoryMethodLinear:return tp;case this.InterpolantFactoryMethodSmooth:return np;case this.InterpolantFactoryMethodBezier:return rp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;i2(this.settings)&&(m2(this.settings.inTangents,e),m2(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;i2(this.settings)&&(h2(this.settings.inTangents,e),h2(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&_p(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===np,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,i2(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function m2(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function h2(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}p2.prototype.ValueTypeName=``,p2.prototype.TimeBufferType=Float32Array,p2.prototype.ValueBufferType=Float32Array,p2.prototype.DefaultInterpolation=tp;var g2=class extends p2{constructor(e,t,n){super(e,t,n)}};g2.prototype.ValueTypeName=`bool`,g2.prototype.ValueBufferType=Array,g2.prototype.DefaultInterpolation=ep,g2.prototype.InterpolantFactoryMethodLinear=void 0,g2.prototype.InterpolantFactoryMethodSmooth=void 0;var _2=class extends p2{constructor(e,t,n,r){super(e,t,n,r)}};_2.prototype.ValueTypeName=`color`;var v2=class extends p2{constructor(e,t,n,r){super(e,t,n,r)}};v2.prototype.ValueTypeName=`number`;var y2=class extends a2{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fm.slerpFlat(i,0,a,c-o,a,c,s);return i}},b2=class extends p2{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new y2(this.times,this.values,this.getValueSize(),e)}};b2.prototype.ValueTypeName=`quaternion`,b2.prototype.InterpolantFactoryMethodSmooth=void 0;var x2=class extends p2{constructor(e,t,n){super(e,t,n)}};x2.prototype.ValueTypeName=`string`,x2.prototype.ValueBufferType=Array,x2.prototype.DefaultInterpolation=ep,x2.prototype.InterpolantFactoryMethodLinear=void 0,x2.prototype.InterpolantFactoryMethodSmooth=void 0;var S2=class extends p2{constructor(e,t,n,r){super(e,t,n,r)}};S2.prototype.ValueTypeName=`vector`;var C2=class extends lg{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},w2=class extends C2{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(lg.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},T2=new sh,E2=new J,e4=new J,t4=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=xu,this.map=null,this.mapPass=null,this.matrix=new sh,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cv,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new nh(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;E2.setFromMatrixPosition(e.matrixWorld),t.position.copy(E2),e4.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(e4),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){T2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(T2,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(T2)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},n4=new J,r4=new fm,i4=new J,a4=class extends lg{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sh,this.projectionMatrix=new sh,this.projectionMatrixInverse=new sh,this.coordinateSystem=hp,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(n4,r4,i4),i4.x===1&&i4.y===1&&i4.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(n4,r4,i4.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(n4,r4,i4),i4.x===1&&i4.y===1&&i4.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(n4,r4,i4.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},o4=new J,s4=new q,c4=new q,l4=class extends a4{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rm*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rm*2*Math.atan(Math.tan(nm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){o4.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(o4.x,o4.y).multiplyScalar(-e/o4.z),o4.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(o4.x,o4.y).multiplyScalar(-e/o4.z)}getViewSize(e,t){return this.getViewBounds(e,s4,c4),t.subVectors(c4,s4)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nm*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},u4=class extends t4{constructor(){super(new l4(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rm*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},d4=class extends C2{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(lg.DEFAULT_UP),this.updateMatrix(),this.target=new lg,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new u4}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},f4=class extends t4{constructor(){super(new l4(90,1,.5,500)),this.isPointLightShadow=!0}},p4=class extends C2{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new f4}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},m4=class extends a4{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},h4=class extends t4{constructor(){super(new m4(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},g4=class extends C2{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(lg.DEFAULT_UP),this.updateMatrix(),this.target=new lg,this.shadow=new h4}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_4=class extends g1{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},v4=-90,y4=1,b4=class extends lg{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new l4(v4,y4,e,t);r.layers=this.layers,this.add(r);let i=new l4(v4,y4,e,t);i.layers=this.layers,this.add(i);let a=new l4(v4,y4,e,t);a.layers=this.layers,this.add(a);let o=new l4(v4,y4,e,t);o.layers=this.layers,this.add(o);let s=new l4(v4,y4,e,t);s.layers=this.layers,this.add(s);let c=new l4(v4,y4,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},x4=class extends l4{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},S4=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=C4.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function C4(){this._document.hidden===!1&&this.reset()}var w4=RegExp(`[\\[\\]\\.:\\/]`,`g`),T4=`[^\\[\\]\\.:\\/]`,E4=`((?:WC+[\\/:])*)`.replace(`WC`,T4),e3=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,T4),t3=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,T4),n3=RegExp(`^`+E4+`([^\\[\\]:\\/]+)?`+e3+t3+`$`),r3=[`material`,`materials`,`bones`,`map`],i3=[`__proto__`,`constructor`,`prototype`],a3=class{constructor(e,t,n){let r=n||o3.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},o3=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(w4,``)}static parseTrackName(e){let t=n3.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);r3.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(i3.includes(r)||i3.includes(n.objectIndex)||i3.includes(i)||i3.includes(a)){G(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){G(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};o3.Composite=a3,o3.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},o3.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},o3.prototype.GetterByBindingType=[o3.prototype._getValue_direct,o3.prototype._getValue_array,o3.prototype._getValue_arrayElement,o3.prototype._getValue_toArray],o3.prototype.SetterByBindingTypeAndVersioning=[[o3.prototype._setValue_direct,o3.prototype._setValue_direct_setNeedsUpdate,o3.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[o3.prototype._setValue_array,o3.prototype._setValue_array_setNeedsUpdate,o3.prototype._setValue_array_setMatrixWorldNeedsUpdate],[o3.prototype._setValue_arrayElement,o3.prototype._setValue_arrayElement_setNeedsUpdate,o3.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[o3.prototype._setValue_fromArray,o3.prototype._setValue_fromArray_setNeedsUpdate,o3.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var s3=new J,c3=new J,l3=new J,u3=new J,d3=new J,f3=new J,p3=new J,m3=class{constructor(e=new J,t=new J){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){s3.subVectors(e,this.start),c3.subVectors(this.end,this.start);let n=c3.dot(c3);if(n===0)return 0;let r=c3.dot(s3)/n;return t&&(r=K(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=f3,n=p3){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;l3.subVectors(c,o),u3.subVectors(l,s),d3.subVectors(o,s);let u=l3.dot(l3),d=u3.dot(u3),f=u3.dot(d3);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=K(a,0,1);else{let e=l3.dot(d3);if(d<=r)a=0,i=K(-e/u,0,1);else{let t=l3.dot(u3),n=u*d-t*t;i=n===0?0:K((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=K(-e/u,0,1)):a>1&&(a=1,i=K((t-e)/u,0,1))}}return t.copy(o).addScaledVector(l3,i),n.copy(s).addScaledVector(u3,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function h3(e,t,n,r){let i=g3(r);switch(n){case sd:return e*t;case fd:case pd:return e*t/i.components*i.byteLength;case md:case hd:return e*t*2/i.components*i.byteLength;case cd:return e*t*3/i.components*i.byteLength;case ld:case gd:return e*t*4/i.components*i.byteLength;case _d:case vd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yd:case bd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sd:case wd:return Math.max(e,16)*Math.max(t,8)/4;case xd:case Cd:return Math.max(e,8)*Math.max(t,8)/2;case Td:case Ed:case tf:case nf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ef:case rf:case af:case of:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case cf:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case lf:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case uf:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case df:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ff:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pf:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case mf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case hf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case gf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _f:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case yf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bf:case xf:case Sf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Cf:case wf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Tf:case Ef:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function g3(e){switch(e){case xu:case Su:return{byteLength:1,components:1};case wu:case Cu:case td:return{byteLength:2,components:1};case nd:case rd:return{byteLength:2,components:4};case Eu:case Tu:case ed:return{byteLength:4,components:1};case ad:case od:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function _3(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function v3(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var y3={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},b3=class extends ih{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wv(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ny(5,5,5),i=new wy({name:`CubemapFromEquirect`,uniforms:gy(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new y0(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=vu),new b4(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},x3=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new b4(1,10,null),this._boxMesh=new y0(new ny(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=T3(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=w3(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T3(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w3(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function S3(e,t,n){return new b3(e,{minFilter:bu,generateMipmaps:t,type:td,colorSpace:lp,depthBuffer:n})}function C3(e,t,n){return new wy({name:e,uniforms:t,vertexShader:y3.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function w3(e){return C3(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function T3(e){return C3(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E3=256,e6=256,t6=512,n6=class{constructor(e){this._cubeMapGenerator=new x3(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sm(6/i),16),E3),o=Math.min(2*a,e6),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=S3(a,!1,!1),n.texture.minFilter=vu);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=r6());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sm(n),e6),t6);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=S3(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function r6(){return C3(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},i6={basic:{uniforms:_y([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:y3.meshbasic_vert,fragmentShader:y3.meshbasic_frag},lambert:{uniforms:_y([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:y3.meshlambert_vert,fragmentShader:y3.meshlambert_frag},phong:{uniforms:_y([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:y3.meshphong_vert,fragmentShader:y3.meshphong_frag},standard:{uniforms:_y([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:y3.meshphysical_vert,fragmentShader:y3.meshphysical_frag},toon:{uniforms:_y([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new X(0)}}]),vertexShader:y3.meshtoon_vert,fragmentShader:y3.meshtoon_frag},matcap:{uniforms:_y([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:y3.meshmatcap_vert,fragmentShader:y3.meshmatcap_frag},points:{uniforms:_y([Z.points,Z.fog]),vertexShader:y3.points_vert,fragmentShader:y3.points_frag},dashed:{uniforms:_y([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:y3.linedashed_vert,fragmentShader:y3.linedashed_frag},depth:{uniforms:_y([Z.common,Z.displacementmap]),vertexShader:y3.depth_vert,fragmentShader:y3.depth_frag},normal:{uniforms:_y([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:y3.meshnormal_vert,fragmentShader:y3.meshnormal_frag},sprite:{uniforms:_y([Z.sprite,Z.fog]),vertexShader:y3.sprite_vert,fragmentShader:y3.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:y3.background_vert,fragmentShader:y3.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:y3.backgroundCube_vert,fragmentShader:y3.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:y3.cube_vert,fragmentShader:y3.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:y3.equirect_vert,fragmentShader:y3.equirect_frag},distance:{uniforms:_y([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:y3.distance_vert,fragmentShader:y3.distance_frag},shadow:{uniforms:_y([Z.lights,Z.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:y3.shadow_vert,fragmentShader:y3.shadow_frag}};i6.physical={uniforms:_y([i6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:y3.meshphysical_vert,fragmentShader:y3.meshphysical_frag};var a6={r:0,b:0,g:0},o6=new sh,s6=new Y;s6.set(-1,0,0,0,1,0,0,0,1);function c6(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new n6(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(a6,by(e)),n.buffers.color.setClear(a6.r,a6.g,a6.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new y0(new ny(1,1,1),new wy({name:`BackgroundCubeMaterial`,uniforms:gy(i6.backgroundCube.uniforms),vertexShader:i6.backgroundCube.vertexShader,fragmentShader:i6.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o6.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s6),l.material.toneMapped=vm.getTransfer(i.colorSpace)!==dp,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new y0(new py(2,2),new wy({name:`BackgroundMaterial`,uniforms:gy(i6.background.uniforms),vertexShader:i6.background.vertexShader,fragmentShader:i6.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vm.getTransfer(i.colorSpace)!==dp,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function l6(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function u6(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function d6(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function f6(e){let t=this,n=null,r=0,i=!1,a=!1,o=new b1,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var p6=256,m6=3,h6=20,g6=256,_6=16,v6=3,y6=new J,b6=new X,x6=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new x3(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=y6}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(b6));let h=new b4(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(p6,sm(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?p6:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=S3(e,!1,!1),n=Math.log2(e)-m6;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=S3(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=S6(),this._integrationMaterial=C6());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_6);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-v6)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(g6*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w6());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function S6(){return C3(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g6}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C6(){return C3(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_6}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function w6(){return C3(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h6}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function T6(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new b3(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new x6(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new x6(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function E6(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Cp(`WebGLRenderer: `+e+` extension not supported.`),t}}}function eb(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?t1:e1)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function tb(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nb(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function rb(e,t,n){let r=new WeakMap,i=new nh;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ah(h,p,m,u);g.type=ed,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new q(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ib(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ab={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ob(e,t,n,r,i,a){let o=new ih(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new g1;u.setAttribute(`position`,new n1([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new n1([0,2,0,0,2,0],2));let d=new Ty({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new y0(u,d),p=new m4(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ih(t,n,{type:td,depthBuffer:!1,stencilBuffer:!1}),c=new ih(t,n,{type:td,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ev(t,n),a===!0&&(l.format=dd,l.type=id)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vm.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ab[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var sb=new th,cb=new Ev(1,1),lb=new ey(1),ub=new ah,db=new oh,fb=new wv,pb=[],mb=[],hb=new Float32Array(16),gb=new Float32Array(9),_b=new Float32Array(4);function vb(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=pb[i];if(a===void 0&&(a=new Float32Array(i),pb[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yb(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bb(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xb(e,t){let n=mb[t];n===void 0&&(n=new Int32Array(t),mb[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Sb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yb(n,t))return;e.uniform2fv(this.addr,t),bb(n,t)}}function wb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yb(n,t))return;e.uniform3fv(this.addr,t),bb(n,t)}}function Tb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yb(n,t))return;e.uniform4fv(this.addr,t),bb(n,t)}}function Eb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yb(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bb(n,t)}else{if(yb(n,r))return;_b.set(r),e.uniformMatrix2fv(this.addr,!1,_b),bb(n,r)}}function e8(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yb(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bb(n,t)}else{if(yb(n,r))return;gb.set(r),e.uniformMatrix3fv(this.addr,!1,gb),bb(n,r)}}function t8(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yb(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bb(n,t)}else{if(yb(n,r))return;hb.set(r),e.uniformMatrix4fv(this.addr,!1,hb),bb(n,r)}}function n8(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function r8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yb(n,t))return;e.uniform2iv(this.addr,t),bb(n,t)}}function i8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yb(n,t))return;e.uniform3iv(this.addr,t),bb(n,t)}}function a8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yb(n,t))return;e.uniform4iv(this.addr,t),bb(n,t)}}function o8(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function s8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yb(n,t))return;e.uniform2uiv(this.addr,t),bb(n,t)}}function c8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yb(n,t))return;e.uniform3uiv(this.addr,t),bb(n,t)}}function l8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yb(n,t))return;e.uniform4uiv(this.addr,t),bb(n,t)}}function u8(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function d8(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?u8(cb):sb,n.setTexture2D(t||a,i)}function f8(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||db,i)}function p8(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?u8(lb):fb,n.setTextureCube(t||a,i)}function m8(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ub,i)}function h8(e){switch(e){case 5126:return Sb;case 35664:return Cb;case 35665:return wb;case 35666:return Tb;case 35674:return Eb;case 35675:return e8;case 35676:return t8;case 5124:case 35670:return n8;case 35667:case 35671:return r8;case 35668:case 35672:return i8;case 35669:case 35673:return a8;case 5125:return o8;case 36294:return s8;case 36295:return c8;case 36296:return l8;case 35678:case 36198:case 36298:case 36306:case 35682:return d8;case 35679:case 36299:case 36307:return f8;case 35680:case 36300:case 36308:case 36293:return p8;case 36289:case 36303:case 36311:case 36292:return m8}}function g8(e,t){e.uniform1fv(this.addr,t)}function _8(e,t){let n=vb(t,this.size,2);e.uniform2fv(this.addr,n)}function v8(e,t){let n=vb(t,this.size,3);e.uniform3fv(this.addr,n)}function y8(e,t){let n=vb(t,this.size,4);e.uniform4fv(this.addr,n)}function b8(e,t){let n=vb(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function x8(e,t){let n=vb(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function S8(e,t){let n=vb(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function C8(e,t){e.uniform1iv(this.addr,t)}function w8(e,t){e.uniform2iv(this.addr,t)}function T8(e,t){e.uniform3iv(this.addr,t)}function E8(e,t){e.uniform4iv(this.addr,t)}function ex(e,t){e.uniform1uiv(this.addr,t)}function tx(e,t){e.uniform2uiv(this.addr,t)}function nx(e,t){e.uniform3uiv(this.addr,t)}function rx(e,t){e.uniform4uiv(this.addr,t)}function ix(e,t,n){let r=this.cache,i=t.length,a=xb(n,i),o;yb(r,a)||(e.uniform1iv(this.addr,a),bb(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?u8(cb):sb;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ax(e,t,n){let r=this.cache,i=t.length,a=xb(n,i);yb(r,a)||(e.uniform1iv(this.addr,a),bb(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||db,a[e])}function ox(e,t,n){let r=this.cache,i=t.length,a=xb(n,i),o;yb(r,a)||(e.uniform1iv(this.addr,a),bb(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?u8(lb):fb;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function sx(e,t,n){let r=this.cache,i=t.length,a=xb(n,i);yb(r,a)||(e.uniform1iv(this.addr,a),bb(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ub,a[e])}function cx(e){switch(e){case 5126:return g8;case 35664:return _8;case 35665:return v8;case 35666:return y8;case 35674:return b8;case 35675:return x8;case 35676:return S8;case 5124:case 35670:return C8;case 35667:case 35671:return w8;case 35668:case 35672:return T8;case 35669:case 35673:return E8;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return sx}}var lx=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h8(t.type)}},ux=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},dx=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},fx=/(\w+)(\])?(\[|\.)?/g;function px(e,t){e.seq.push(t),e.map[t.id]=t}function mx(e,t,n){let r=e.name,i=r.length;for(fx.lastIndex=0;;){let a=fx.exec(r),o=fx.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){px(n,l===void 0?new lx(s,e,t):new ux(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new dx(s),px(n,e)),n=e}}}var hx=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);mx(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function gx(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _x=37297,vx=0;function yx(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var bx=new Y;function xx(e){vm._getMatrix(bx,vm.workingColorSpace,e);let t=`mat3( ${bx.elements.map(e=>e.toFixed(4))} )`;switch(vm.getTransfer(e)){case up:return[t,`LinearTransferOETF`];case dp:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Sx(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+yx(e.getShaderSource(t),r)}return i}var Cx={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},wx=new J;function Tx(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ex(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function e5(e){return e!==``}function t5(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function n5(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r5=/^[ \t]*#include +<([\w\d./]+)>/gm;function i5(e){return e.replace(r5,a5)}function a5(e,t){let n=y3[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return i5(n)}var o5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s5(e){return e.replace(o5,c5)}function c5(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function l5(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var u5={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},d5={302:`ENVMAP_MODE_REFRACTION`},f5={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function p5(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return u5[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:d5[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:f5[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(e5).join(`
`),p=Tx(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e5).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e5).join(`
`)).length>0&&(g+=`
`)):(h=[l5(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(e5).join(`
`),g=[l5(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:y3.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Cx[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,y3.colorspace_pars_fragment,function(e,t){let n=xx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vm.getLuminanceCoefficients(wx),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wx.x.toFixed(4)}, ${wx.y.toFixed(4)}, ${wx.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(e5).join(`
`)),o=i5(o),o=t5(o,n),o=n5(o,n),s=i5(s),s=t5(s,n),s=n5(s,n),o=s5(o),s=s5(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=gx(i,i.VERTEX_SHADER,v),x=gx(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Sx(i,b,`vertex`),n=Sx(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new hx(i,m),w=Ex(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_x)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var m5=0,h5=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new g5(e),t.set(e,n)),n}},g5=class{constructor(e){this.id=m5++,this.code=e,this.usedTimes=0}};function _5(e,t,n,r,i,a){let o=new vh,s=new h5,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=i6[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,P=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,z=!!i.specularIntensityMap,et=ve&&!!i.transmissionMap,tt=ve&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vm.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ct.length-1:null,envMapSize:ie?ct[0].width:null,aoMap:ae,lightMap:P,bumpMap:oe,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:z,transmission:ve,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:P&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&vm.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&vm.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=i6[t];n=xy.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new p5(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function v5(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function y5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function b5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x5(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||y5),r.length>1&&r.sort(t||b5),i.length>1&&i.sort(t||b5)}}}function S5(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new x5,e.set(t,[i])):n>=r.length?(i=new x5,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function C5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new X};break;case`SpotLight`:n={position:new J,direction:new J,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function w5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var T5=0;function E5(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function e7(e){let t=new C5,n=w5(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new sh,o=new sh;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(E5);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=T5++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function t7(e){let t=new e7(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function n7(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new t7(e),t.set(n,[a])):r>=i.length?(a=new t7(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var r7=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i7=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,a7=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],o7=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],s7=new sh,c7=new J,l7=new J;function u7(e,t,n){let r=new cv,i=new q,a=new q,o=new nh,s=new t2,c=new n2,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new wy({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:r7,fragmentShader:i7}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new g1;m.setAttribute(`position`,new E_(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new y0(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ih(i.x,i.y,{format:md,type:td,minFilter:vu,magFilter:vu,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ev(i.x,i.y,ed),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ud,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=hu,d.map.depthTexture.magFilter=hu}else l.isPointLight?(d.map=new b3(i.x),d.map.depthTexture=new ey(i.x,Eu)):(d.map=new ih(i.x,i.y),d.map.depthTexture=new Ev(i.x,i.y,Eu)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ud,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=vu,d.map.depthTexture.magFilter=vu):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=hu,d.map.depthTexture.magFilter=hu);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),c7.setFromMatrixPosition(l.matrixWorld),e.position.copy(c7),l7.copy(e.position),l7.add(a7[t]),e.up.copy(o7[t]),e.lookAt(l7),e.updateMatrixWorld(),n.makeTranslation(-c7.x,-c7.y,-c7.z),s7.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(s7,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ih(i.x,i.y,{format:md,type:td}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function d7(e,t){let n=new function(){let t=!1,n=new nh,r=null,i=new nh(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tp[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new nh().fromArray(te),ie=new nh().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),oe(e.CULL_FACE),le(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function f7(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):vp(`canvas`)}function v(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?up:vm.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[fu]:e.REPEAT,[pu]:e.CLAMP_TO_EDGE,[mu]:e.MIRRORED_REPEAT},ae={[hu]:e.NEAREST,[gu]:e.NEAREST_MIPMAP_NEAREST,[_u]:e.NEAREST_MIPMAP_LINEAR,[vu]:e.LINEAR,[yu]:e.LINEAR_MIPMAP_NEAREST,[bu]:e.LINEAR_MIPMAP_LINEAR},P={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Cp(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=hu,s=s!==1003&&s!==1006&&a.mipmaps.length>0?gu:hu),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,P[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function F(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=F(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=vm.getPrimaries(vm.workingColorSpace),r=o.colorSpace===``?null:vm.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ve(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);oe(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===dd,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ce(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=h3(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=h3(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ye(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ye(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=F(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=vm.getPrimaries(vm.workingColorSpace),r=o.colorSpace===``?null:vm.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ve(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(oe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===dd,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vm.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),oe(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function p7(e,t){return{convert:function(n,r=``){let i,a=vm.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var m7=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h7=`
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

}`,g7=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ty(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wy({vertexShader:m7,fragmentShader:h7,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new y0(new py(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_7=class extends Ep{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new g7,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new q,C=null,w=null,T=new l4;T.viewport=new nh;let E=new l4;E.viewport=new nh;let D=[T,E],O=new x4,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new fg,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new fg,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new fg,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?dd:ud,a=_.stencil?id:Eu);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ih(d.textureWidth,d.textureHeight,{format:ld,type:xu,depthTexture:new Ev(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ih(f.framebufferWidth,f.framebufferHeight,{format:ld,type:xu,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rm*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new _3;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new l4,o.layers.enable(n),o.viewport=new nh,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ty,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},v7=new sh,y7=new Y;y7.set(-1,0,0,0,1,0,0,0,1);function b7(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(v7.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(y7),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,by(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function x7(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var S7=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),C7=null;function w7(){return C7===null&&(C7=new S0(S7,16,16,md,td),C7.name=`DFG_LUT`,C7.minFilter=vu,C7.magFilter=vu,C7.wrapS=pu,C7.wrapT=pu,C7.generateMipmaps=!1,C7.needsUpdate=!0),C7}var T7=class{constructor(e={}){let{canvas:t=yp(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xu}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([gd,hd,pd]),g=new Set([xu,Eu,wu,id,nd,rd]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=cp;let j=0,M=0,N=null,ee=-1,te=null,ne=new nh,re=new nh,ie=null,ae=new X(0),P=0,oe=t.width,F=t.height,se=1,ce=null,le=null,ue=new nh(0,0,oe,F),de=new nh(0,0,oe,F),fe=!1,pe=new cv,me=new uv,he=!1,ge=!1,_e=new sh,ve=new J,ye=new nh,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?se:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,z,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,B,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),G(`WebGLRenderer: `+e.message),e}function _t(){we=new E6(I),we.init(),mt=new p7(I,we),Te=new d6(I,we,e,mt),L=new d7(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new nb(I),R=new v5,z=new f7(I,we,L,R,Te,mt,Ee),et=new T6(T),tt=new v3(I),ht=new l6(I,tt),nt=new eb(I,tt,Ee,ht),rt=new ib(I,nt,tt,ht,Ee),dt=new rb(I,Te,z),ct=new f6(R),it=new _5(T,et,we,Te,ht,ct),at=new b7(T,R),ot=new S5,st=new n7(we),ut=new c6(T,et,L,rt,p,s),lt=new u7(T,rt,Te),gt=new x7(I,Ee,Te,L),ft=new u6(I,we,Ee),pt=new tb(I,we,Ee),Ee.programs=it.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=ot,T.shadowMap=lt,T.state=L,T.info=Ee}m!==1009&&(w=new ob(m,t.width,t.height,o,r,i));let vt=new _7(T,I);this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){vt.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*se,F*se).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(ne.copy(ue).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(re.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,B,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),z.dispose(),R.dispose(),et.dispose(),rt.dispose(),nt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,wt),vt.removeEventListener(`sessionend`,Tt),Et.stop()};function yt(e){e.preventDefault(),xp(`WebGLRenderer: Context Lost.`),E=!0}function bt(){xp(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Ee.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function B(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&it.releaseShaderCache(e)})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=V(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function St(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sn(e,t,r),e.side=0,e.needsUpdate=!0,sn(e,t,r),e.side=2):sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ct.init(this.clippingPlanes,ge))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];St(o,n,t,e),r.add(o)}else St(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ct=null;function wt(){Et.stop()}function Tt(){Et.start()}let Et=new _3;Et.setAnimationLoop(function(e){Ct&&Ct(e)}),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){Ct=e,vt.setAnimationLoop(e),e===null?Et.stop():Et.start()},vt.addEventListener(`sessionstart`,wt),vt.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=st.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,hp,t.reversedDepth),ge=this.localClippingEnabled,he=ct.init(this.clippingPlanes,ge),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&en(e,t,-1/0,T.sortObjects)}en(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(xe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),he===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nn(n,r,e,i[t]);xe&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tn(b,e,n,n.viewport)}}else r.length>0&&nn(n,r,e,t),xe&&ut.render(e),tn(b,e,t)}N!==null&&M===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function en(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)en(i[e],t,n,r)}function tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ne.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ih(1,1,{generateMipmaps:!0,type:e?td:xu,minFilter:bu,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vm.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(P=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ct.setGlobalState(T.clippingPlanes,r),rn(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,an(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,P),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function on(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sn(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=on(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cn(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=hx.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function V(e,t,n,r,i){t.isScene!==!0&&(t=be),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:vm.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==te)){let t=e===te&&r.id===ee;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===on(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?cn(r,t,i,s,h):sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=w7()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&dn(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,se,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}hx.upload(I,ln(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(hx.upload(I,ln(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}function dn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(ne),L.scissor(re),L.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(ue).multiplyScalar(se).round(),re.copy(de).multiplyScalar(se).round(),ie=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ne),L.scissor(re),L.setScissorTest(ie),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function fn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=fn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=fn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await wp(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return hp}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vm._getDrawingBufferColorSpace(e),t.unpackColorSpace=vm._getUnpackColorSpace()}},E7={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},e9=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},t9=new m4(-1,1,1,-1,0,1),n9=new class extends g1{constructor(){super(),this.setAttribute(`position`,new n1([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new n1([0,2,0,0,2,0],2))}},r9=class{constructor(e){this._mesh=new y0(n9,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,t9)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},i9=class extends e9{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wy?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xy.clone(e.uniforms),this.material=new wy({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new r9(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},a9=class extends e9{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},o9=class extends e9{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},s9=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new q);this._width=n.width,this._height=n.height,t=new ih(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:td}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new i9(E7),this.copyPass.material.blending=0,this.timer=new S4}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}a9!==void 0&&(r instanceof a9?n=!0:r instanceof o9&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},c9={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},l9=class extends e9{constructor(){super(),this.isOutputPass=!0,this.uniforms=xy.clone(c9.uniforms),this.material=new Ty({name:c9.name,uniforms:this.uniforms,vertexShader:c9.vertexShader,fragmentShader:c9.fragmentShader}),this._fsQuad=new r9(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vm.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},u9=class extends e9{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new X}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},d9={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new X(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},f9=class e extends e9{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new q(256,256):new q(e.x,e.y),this.clearColor=new X(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ih(i,a,{type:td,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ih(i,a,{type:td,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ih(i,a,{type:td,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=d9;this.highPassUniforms=xy.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wy({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xy.clone(E7.uniforms),this.blendMaterial=new wy({uniforms:this.copyUniforms,vertexShader:E7.vertexShader,fragmentShader:E7.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new X,this._oldClearAlpha=1,this._basic=new t0,this._fsQuad=new r9(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new wy({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new q(.5,.5)},direction:{value:new q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new wy({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};f9.BlurDirectionX=new q(1,0),f9.BlurDirectionY=new q(0,1);var p9=[[`partner`,2,H.partner.light],[`enemy`,3,H.enemy.light]];function m9(e,t,n,r){e.save(),e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`;for(let[i,a,o]of p9){let s=n.find(e=>e.id===a),c=t[i];if(!s)continue;if(c.goal){for(let{x:t,y:n,score:i}of c.samples){let[a,s]=r(t,n,0),c=Math.min(1,Math.max(0,i));e.globalAlpha=.12+.6*c,e.fillStyle=o,e.beginPath(),e.arc(a,s,1.5+4*c,0,Math.PI*2),e.fill()}if(c.spot){let[t,n]=r(c.spot.x,c.spot.y,0),[i,a]=r(s.x,s.y,0);e.globalAlpha=.9,e.strokeStyle=o,e.lineWidth=2,e.beginPath(),e.arc(t,n,9,0,Math.PI*2),e.moveTo(i,a),e.lineTo(t,n),e.stroke()}}e.setLineDash([4,4]),e.globalAlpha=.8,e.strokeStyle=o,e.lineWidth=1.5;for(let{x:t,y:n}of c.seen){e.beginPath();for(let i=0;i<=24;i++)e.lineTo(...r(t+Math.cos(i/12*Math.PI)*.55,n+Math.sin(i/12*Math.PI)*.55,0));e.stroke()}e.setLineDash([]);let l=c.goal?`${re[c.goal.id]}: ${ae[c.plan[c.step]??`strike`]}`:c.idle;if(!l)continue;let[u,d]=r(s.x,s.y,s.z+B(s).height+.7);e.globalAlpha=1,e.font=`600 15px ${ps}`,e.lineWidth=4,e.strokeStyle=`rgba(8, 10, 13, 0.8)`,e.strokeText(l,u,d),e.fillStyle=o,e.fillText(l,u,d)}e.restore()}var h9=Math.PI*2,g9=class{canvas;popups=new _s;ctx;width=0;height=0;clock=0;aim=null;constructor(e){this.canvas=e,this.ctx=e.getContext(`2d`)}resize(){let e=window.devicePixelRatio||1;this.width=this.canvas.clientWidth,this.height=this.canvas.clientHeight,this.canvas.width=Math.round(this.width*e),this.canvas.height=Math.round(this.height*e),this.ctx.setTransform(e,0,0,e,0,0)}reset(){this.popups.reset(),this.aim=null}draw(e,t,n,r,i,{meters:a,holo:o,ai:s},c,l,u){let{ctx:d}=this;this.clock+=l,this.popups.update(c),d.clearRect(0,0,this.width,this.height);let f=n.find(e=>e.id===1),p=n.find(e=>e.id===2);s&&m9(d,t,n,r),f&&p&&o.draw(d,f,p,r,i,l,u);let m=f&&sn(e,f),h=m?n.find(e=>e.id===m.id):void 0;f&&h?(this.reticle(f,h,r,i,l),this.targetPanel(h,a)):this.aim=null,this.popups.draw(d,r,pt(i/78,.62,1.15)),f&&this.pilotPanel(f,p)}reticle(e,t,n,r,i){let{ctx:a}=this,o=B(t),[s,c]=n(t.x,t.y,t.z+o.height*.55);this.aim?.id!==t.id&&(this.aim={id:t.id,x:s,y:c});let l=1-Math.exp(-28*i);this.aim.x+=(s-this.aim.x)*l,this.aim.y+=(c-this.aim.y)*l;let{x:u,y:d}=this.aim,f=pt(o.height*.78*r,44,120),p=e.pinnedTarget!==null,m=an(t.status)&&t.status.kind!==`hitstun`,h=m?H.enemy.light:H.text;a.lineCap=`butt`;let g=(e,t,n,r,i,o)=>{a.globalAlpha=o,a.strokeStyle=r,a.lineWidth=i,a.beginPath(),a.arc(u,d,e,t,n),a.stroke()};for(let e of[0,Math.PI])g(f,e-1.2,e+1.2,h,1,.32);let _=.92,v=(e,t,n,r)=>{let i=e-t*_,a=[i,e+t*_].sort((e,t)=>e-t);if(g(f+6,a[0],a[1],H.ink,4,.38),n<=0)return;let o=i+t*_*2*Math.min(1,n);g(f+6,Math.min(i,o),Math.max(i,o),r,4,n>=1?.65+.35*Math.sin(this.clock*26):.95)};v(Math.PI,1,t.stagger/o.staggerThreshold,H.stagger),v(0,-1,t.blow/o.blowThreshold,H.blow),a.globalAlpha=.9,a.strokeStyle=h,a.lineWidth=p?3:1.5;let y=m?this.clock*2.4:0;for(let e=0;e<4;e++){let t=y+h9/8+e*h9/4,n=f*(p?.74:.86);a.beginPath(),a.moveTo(u+Math.cos(t)*n,d+Math.sin(t)*n),a.lineTo(u+Math.cos(t)*f*.98,d+Math.sin(t)*f*.98),a.stroke()}let b=Math.max(0,_t(e,t)-o.radius);a.globalAlpha=.9,a.font=`600 13px ${ps}`,a.textAlign=`center`,a.textBaseline=`middle`,a.lineWidth=3,a.strokeStyle=`rgba(8, 10, 13, 0.7)`,a.strokeText(`${b.toFixed(1)} m`,u,d+f+14),a.fillStyle=h,a.fillText(`${b.toFixed(1)} m`,u,d+f+14),a.globalAlpha=1}targetPanel(e,t){let n=B(e),r=Math.min(460,this.width-48),i=(this.width-r)/2,{ctx:a}=this,o=a.createLinearGradient(0,0,0,108);if(o.addColorStop(0,`rgba(8, 10, 13, 0.72)`),o.addColorStop(1,`rgba(8, 10, 13, 0)`),a.fillStyle=o,a.fillRect(0,0,this.width,108),this.text(n.label,i,30,18,H.text,`left`),this.text(`${Math.round(e.health)}`,i+r,30,18,H.text,`right`),this.bar(i,38,r,7,e.health/n.health,H.enemy.light),!t)return;let s=[{label:`Stagger`,value:e.stagger,max:n.staggerThreshold,color:H.stagger},{label:`Blow`,value:e.blow,max:n.blowThreshold,color:H.blow}];n.guardDurability!==null&&s.push({label:`Guard`,value:e.guardDurability??0,max:n.guardDurability,color:H.guard});let c=(r-14*(s.length-1))/s.length;s.forEach(({label:e,value:t,max:n,color:r},a)=>{let o=i+a*(c+14);this.bar(o,53,c,4,t/n,r),this.text(e,o,73,14,H.soft,`left`),this.text(`${Math.round(t)}/${n}`,o+c,73,14,H.text,`right`)})}pilotPanel(e,t){let n=this.height-30,r=pt(this.width*.26,130,260);if(this.text(`${Math.round(e.health)}`,24,n-9,40,H.text,`left`),this.bar(24,n,r,6,e.health/B(e).health,H.player.light),!t)return;let i=24+r+22,a=Math.max(76,r*.5);this.text(`Partner`,i,n-9,15,H.soft,`left`),this.text(`${Math.round(t.health)}`,i+a,n-9,18,H.text,`right`),this.bar(i,n,a,6,t.health/B(t).health,H.partner.light)}bar(e,t,n,r,i,a){let{ctx:o}=this;o.fillStyle=`rgba(8, 10, 13, 0.66)`,o.fillRect(e-1,t-1,n+2,r+2),o.fillStyle=a,o.fillRect(e,t,n*pt(i,0,1),r)}text(e,t,n,r,i,a){let{ctx:o}=this;o.font=`600 ${r}px ${ps}`,o.textAlign=a,o.textBaseline=`alphabetic`,o.shadowColor=`rgba(0, 0, 0, 0.8)`,o.shadowBlur=6,o.fillStyle=i,o.fillText(e,t,n),o.shadowBlur=0}},_9=0,v9=1,y9=new J,b9=new m3,x9=new b1,S9=new J,C9=new o_,w9=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new tS,this.unassigned=new tS,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new eS(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new J;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,y9)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===_9){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new J,t=new J,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,b9.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){b9.closestPointToPoint(n.point,!0,S9);let e=S9.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,x9.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(x9.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(x9.distanceToPoint(l.point)<0){u.push(T9.create(o,s,c),T9.create(l,s,o),T9.create(l,c,s),T9.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(T9.create(o,c,s),T9.create(l,o,s),T9.create(l,s,c),T9.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===_9&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=v9;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===_9&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=T9.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},T9=class e{constructor(){this.normal=new J,this.midpoint=new J,this.area=0,this.constant=0,this.outside=null,this.mark=_9,this.edge=null}static create(t,n,r){let i=new e,a=new E9(t,i),o=new E9(n,i),s=new E9(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return C9.set(e.point,t.point,n.point),C9.getNormal(this.normal),C9.getMidpoint(this.midpoint),this.area=C9.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},E9=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},eS=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},tS=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},nS=class extends g1{constructor(e=[]){super();let t=[],n=[],r=new w9().setFromPoints(e).faces;for(let e=0;e<r.length;e++){let i=r[e],a=i.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(i.normal.x,i.normal.y,i.normal.z),a=a.next}while(a!==i.edge)}this.setAttribute(`position`,new n1(t,3)),this.setAttribute(`normal`,new n1(n,3))}};function rS(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new g1;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=iS(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=iS(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function iS(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ed:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new E_(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function Q(e,t,n,r={}){let{bevel:i=.016,top:a=[1,1],bottom:o=[1,1],shear:s=[0,0]}=r,c=Math.min(i,e*.45,t*.45,n*.45),l=[];for(let r of[-1,1])for(let i of[-1,1])for(let u of[-1,1])for(let d of[0,1,2]){let f=i*(t/2-(d===1?0:c)),p=f/t+.5,m=o[0]+(a[0]-o[0])*p,h=o[1]+(a[1]-o[1])*p,g=r*(e/2*m-(d===0?0:c)),_=u*(n/2*h-(d===2?0:c));l.push(new J(g+s[0]*p,f,_+s[1]*p))}return aS(new nS(l),.82)}function $(e,t,n=12,r=e){return aS(new ry(e,r,t,n).toNonIndexed(),0)}function aS(e,t){let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=new Float32Array(n.count*2),a=new Float32Array(n.count*3),o=(n.getX(0)*7.3+n.getY(0)*3.1+n.count*.17)%1;for(let e=0;e<n.count;e++){let s=[Math.abs(r.getX(e)),Math.abs(r.getY(e)),Math.abs(r.getZ(e))],c=Math.max(...s),[l,u]=c===s[0]?[n.getZ(e),n.getY(e)]:c===s[1]?[n.getX(e),n.getZ(e)]:[n.getX(e),n.getY(e)];i[e*2]=l*1.6+o,i[e*2+1]=u*1.6+o*.7,a.fill(c<t?1.75:1,e*3,e*3+3)}return e.setAttribute(`uv`,new E_(i,2)),e.setAttribute(`color`,new E_(a,3)),e}var oS=class{pieces=new Map;add(e,t,{at:n=[0,0,0],turn:r=[0,0,0]}={}){let i=new sh().makeRotationFromEuler(new _h(...r));i.setPosition(...n),t.applyMatrix4(i);let a=this.pieces.get(e);return a?a.push(t):this.pieces.set(e,[t]),this}build(e){let t=new ug;for(let[n,r]of this.pieces){let i=new y0(rS(r),e[n]),a=!(e[n]instanceof t0);i.castShadow=a,i.receiveShadow=a,t.add(i);for(let e of r)e.dispose()}return t}},sS=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vView = normalize(-eye.xyz);
    gl_Position = projectionMatrix * eye;
  }
`,cS=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
    return v;
  }
`;function lS(e,t,n={}){return new wy({uniforms:e,vertexShader:sS,fragmentShader:`varying vec2 vUv; varying vec3 vNormalView; varying vec3 vView;
${cS}
${t}`,transparent:!0,depthWrite:!1,blending:2,side:2,...n})}function uS(e){return lS({tint:{value:e},power:{value:0},time:{value:0}},`
      uniform vec3 tint; uniform float power, time;
      void main() {
        // Edge samples can land just outside 0–1, and pow of a negative number is NaN.
        float y = clamp(1.0 - vUv.y, 0.0, 1.0);
        float edge = pow(abs(dot(vNormalView, vView)), 1.6);
        float flicker = 0.75 + 0.45 * noise(vec2(vUv.x * 9.0, y * 5.0 - time * 26.0));
        float body = pow(1.0 - y, 1.7) * edge * flicker * power;
        vec3 core = mix(tint * 2.2, vec3(3.4), smoothstep(0.55, 0.0, y));
        gl_FragColor = vec4(core * body * body, 1.0);
      }
    `)}function dS(e){return lS({tint:{value:e},power:{value:0},time:{value:0}},`
      uniform vec3 tint; uniform float power, time;
      void main() {
        float edge = pow(abs(dot(vNormalView, vView)), 2.4);
        float crackle = 0.8 + 0.4 * noise(vec2(vUv.x * 6.0, vUv.y * 14.0 + time * 30.0));
        gl_FragColor = vec4(tint * 2.4 * edge * crackle * power, 1.0);
      }
    `)}function fS(){return lS({tint:{value:new X},head:{value:0},fade:{value:0},seed:{value:0}},`
      uniform vec3 tint; uniform float head, fade, seed;
      void main() {
        float behind = head - vUv.x;
        if (behind < 0.0) discard;
        float tail = pow(clamp(1.0 - behind / 1.05, 0.0, 1.0), 1.4);
        float rim = smoothstep(0.55, 0.93, vUv.y) * (1.0 - smoothstep(0.96, 1.0, vUv.y));
        float sheet = smoothstep(0.0, 0.9, vUv.y) * 0.55;
        float streak = 0.35 + 0.95 * noise(vec2(vUv.x * 3.0 + seed, vUv.y * 34.0));
        float lead = smoothstep(0.16, 0.0, behind);
        float ends = smoothstep(0.0, 0.06, vUv.x);
        float a = (rim * 1.7 + sheet * streak + lead * vUv.y * 0.6) * tail * fade * ends;
        vec3 c = mix(tint * 2.0, vec3(3.2), clamp(rim * tail * fade * 0.4 + lead * 0.2, 0.0, 1.0));
        gl_FragColor = vec4(c * min(a, 1.4), 1.0);
      }
    `)}function pS(e){return lS({tint:{value:e},power:{value:0},flash:{value:0},time:{value:0}},`
      uniform vec3 tint; uniform float power, flash, time;
      float hexEdge(vec2 p) {
        vec2 s = vec2(1.0, 1.732);
        vec2 a = mod(p, s) - s * 0.5;
        vec2 b = mod(p - s * 0.5, s) - s * 0.5;
        vec2 g = abs(dot(a, a) < dot(b, b) ? a : b);
        return max(dot(g, normalize(s)), g.x) * 2.0;
      }
      void main() {
        float cell = smoothstep(0.80, 0.98, hexEdge(vUv * vec2(9.0, 8.0)));
        float rim = 1.0 - pow(abs(dot(vNormalView, vView)), 0.8);
        vec2 q = abs(vUv - 0.5) * 2.0;
        float mask = (1.0 - smoothstep(0.82, 1.0, q.x)) * (1.0 - smoothstep(0.78, 1.0, q.y));
        float border = smoothstep(0.66, 0.84, max(q.x, q.y)) * mask;
        float sweep = 0.6 + 0.4 * sin(vUv.y * 20.0 - time * 7.0);
        float a = (cell * 0.4 * sweep + rim * 0.1 + border * 0.55 + 0.035 + flash * (0.1 + cell * 0.7)) * mask * power;
        gl_FragColor = vec4(mix(tint * 1.5, vec3(1.9), flash * 0.4) * min(a, 1.0), 1.0);
      }
    `)}function mS(){return new wy({uniforms:{tint:{value:new X},fill:{value:0},power:{value:0},halfAngle:{value:1},time:{value:0}},vertexShader:`
      varying vec2 vPos;
      void main() { vPos = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      varying vec2 vPos;
      uniform vec3 tint; uniform float fill, power, halfAngle, time;
      void main() {
        float r = length(vPos);
        float a = abs(atan(vPos.x, vPos.y));
        float side = (halfAngle - a) * r;
        if (r > 1.0 || side < 0.0) discard;
        float line = max(smoothstep(0.965, 0.985, r), 1.0 - smoothstep(0.012, 0.026, side));
        float inside = step(r, fill);
        float front = smoothstep(0.10, 0.0, fill - r) * inside;
        float scan = 0.55 + 0.45 * step(0.5, fract(r * 14.0 - time * 1.6));
        float v = line * 1.5 + inside * 0.30 * scan + front * 0.9 + 0.05;
        gl_FragColor = vec4(tint * v * 1.5, clamp(v * power, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,blending:2,side:2,polygonOffset:!0,polygonOffsetFactor:-4})}function hS(){let e=mS();return e.uniforms={tint:{value:new X},fill:{value:0},power:{value:0},span:{value:1},time:{value:0}},e.fragmentShader=`
    varying vec2 vPos;
    uniform vec3 tint; uniform float fill, power, span, time;
    void main() {
      float x = abs(vPos.x), along = (vPos.y + 1.0) * 0.5;
      if (x > 1.0 || along > 1.0 || along < 0.0) discard;
      float edge = smoothstep(0.93, 0.965, x);
      float arrow = step(0.72, fract(along * span * 0.8 + x * 0.4 - time * 1.8)) * step(x, 0.62);
      float inside = step(along, fill);
      float v = edge * 1.4 + arrow * 0.45 * inside + inside * 0.10 + 0.03;
      gl_FragColor = vec4(tint * v * 1.5, clamp(v * power, 0.0, 1.0));
    }
  `,e}function gS(){return lS({tint:{value:new X},head:{value:0},fade:{value:0},seed:{value:0}},`
      uniform vec3 tint; uniform float head, fade, seed;
      void main() {
        float reach = step(vUv.x, head);
        float x = abs(vUv.y - 0.5) * 2.0;
        float ragged = noise(vec2(vUv.x * 26.0 + seed, vUv.y * 3.0));
        float core = exp(-pow(x / 0.16, 2.0)), halo = exp(-pow(x / 0.5, 2.0)) * (0.35 + 0.65 * ragged);
        float life = clamp(fade * 1.6 - (1.0 - vUv.x) * (1.0 - fade), 0.0, 1.0);
        vec3 c = tint * halo * 1.5 + mix(tint, vec3(1.0), 0.6) * core * 2.2;
        gl_FragColor = vec4(c * reach * life, 1.0);
      }
    `)}function _S(){return lS({tint:{value:new X},age:{value:1}},`
      uniform vec3 tint; uniform float age;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float at = 0.15 + 0.8 * (1.0 - pow(1.0 - age, 2.5));
        float band = exp(-pow((r - at) / (0.028 + 0.04 * age), 2.0));
        float ragged = 0.6 + 0.7 * noise(vec2(atan(p.y, p.x) * 7.0, age * 5.0));
        float a = band * ragged * pow(1.0 - age, 1.4);
        gl_FragColor = vec4(tint * 1.05 * min(a, 1.0), 1.0);
      }
    `)}function vS(e,t){return new wy({uniforms:{near:{value:e},far:{value:t},time:{value:0}},vertexShader:`
      varying vec3 vWorld;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
    `,fragmentShader:`
      varying vec3 vWorld; uniform vec3 near, far; uniform float time;
      ${cS}
      void main() {
        vec2 p = vWorld.xz * 0.05;
        float a = fbm(p + vec2(time * 0.012, 0.0));
        float b = fbm(p * 2.3 - vec2(0.0, time * 0.02) + a);
        float light = smoothstep(0.48, 0.85, fbm(p * 0.7 + 9.0)) * (0.5 + b);
        gl_FragColor = vec4(mix(far, near, smoothstep(0.25, 0.8, a * b * 2.0)) + near * light * 1.1, 1.0);
      }
    `})}var yS={uniforms:{tDiffuse:{value:null},time:{value:0},impact:{value:0},grain:{value:.035}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    varying vec2 vUv; uniform sampler2D tDiffuse; uniform float time, impact, grain;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 off = vUv - 0.5;
      float d = dot(off, off);
      vec2 split = off * (0.0012 + impact * 0.0045) * (0.3 + d * 3.0);
      vec3 c = vec3(texture2D(tDiffuse, vUv + split).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - split).b);
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, 1.08);
      c += vec3(-0.006, 0.002, 0.014) * (1.0 - smoothstep(0.0, 0.45, l));
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.30);
      c *= 1.0 - smoothstep(0.12, 0.62, d) * 0.72;
      c += (hash(vUv * 917.0 + fract(time)) - 0.5) * grain;
      gl_FragColor = vec4(c, 1.0);
    }
  `};function bS(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,t|1);return(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function xS(e,t){let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.fillStyle=t,r.fillRect(0,0,e,e),r}var SS=(e,t=1)=>`rgba(${e}, ${e}, ${e}, ${t})`;function CS(e,t,n,r){let i=xS(e,SS(128));for(let a=0;a<n;a++){let n=t*2**a,o=xS(n+2,SS(128)),s=o.getImageData(0,0,n+2,n+2),c=Array.from({length:n*n},()=>r()*255);for(let e=0;e<n+2;e++)for(let t=0;t<n+2;t++){let r=c[(e+n-1)%n*n+(t+n-1)%n],i=(e*(n+2)+t)*4;s.data[i]=s.data[i+1]=s.data[i+2]=r}o.putImageData(s,0,0),i.globalAlpha=1/(a+1.6),i.imageSmoothingQuality=`high`;let l=e/n;i.drawImage(o.canvas,-l,-l,e+l*2,e+l*2)}return i.globalAlpha=1,i}function wS(e,t){let n=new Tv(e.canvas);return n.wrapS=n.wrapT=fu,n.anisotropy=8,t&&(n.colorSpace=cp),n}function TS(e,t,n,r){let i=e.canvas.width,a=t.getImageData(0,0,i,i).data,o=n.getImageData(0,0,i,i).data,s=r.rust?.getImageData(0,0,i,i).data,c=xS(i,`#8080ff`),l=xS(i,`#000`),u=c.getImageData(0,0,i,i),d=l.getImageData(0,0,i,i),f=i-1;for(let e=0;e<i;e++){let t=(e-1&f)*i,n=(e+1&f)*i,c=e*i;for(let e=0;e<i;e++){let i=(c+e)*4,l=(a[(c+(e-1&f))*4]-a[(c+(e+1&f))*4])*r.bump,p=(a[(n+e)*4]-a[(t+e)*4])*r.bump,m=Math.hypot(l,p,255);u.data[i]=127.5+l/m*127.5,u.data[i+1]=127.5+p/m*127.5,u.data[i+2]=127.5+255/m*127.5;let h=s?s[i+3]/255:0;d.data[i+1]=Math.min(255,o[i]+(r.random()-.5)*14+h*60),d.data[i+2]=r.metal*255*(1-h)}}return c.putImageData(u,0,0),l.putImageData(d,0,0),{map:wS(e,!0),normalMap:wS(c,!1),ormMap:wS(l,!1)}}function ES(e,t,n){let r=[],i=e=>{let a=e.w>e.h,o=a?e.w:e.h;if(o<t*2||o<t*3.2&&n()<.35){r.push(e);return}let s=Math.round(o*(.35+n()*.3)/8)*8;a?(i({...e,w:s}),i({...e,x:e.x+s,w:e.w-s})):(i({...e,h:s}),i({...e,y:e.y+s,h:e.h-s}))};return i({x:0,y:0,w:e,h:e}),r}function eC(e){let t=bS(7),n=xS(e,`#3b3f45`),r=xS(e,SS(140)),i=xS(e,SS(150)),a=xS(e,`rgba(0,0,0,0)`);a.clearRect(0,0,e,e);let o=e/2048,s=Math.round(28*o),c=xS(s*2,`rgba(0,0,0,0)`);c.clearRect(0,0,s*2,s*2),c.strokeStyle=SS(210),c.lineCap=`round`,c.lineWidth=5*o;for(let[e,t,n]of[[0,0,1],[1,0,-1],[0,1,-1],[1,1,1]]){let r=(e+.5)*s,i=(t+.5)*s,a=s*.27;c.beginPath(),c.moveTo(r-a,i-a*n),c.lineTo(r+a,i+a*n),c.stroke()}let l=r.createPattern(c.canvas,`repeat`);for(let s of ES(e,190*o,t)){let e=46+t()*26,c=t()<.16?7:0;n.fillStyle=`rgb(${e+c}, ${e+3+c*.4}, ${e+9-c})`,n.fillRect(s.x,s.y,s.w,s.h),r.fillStyle=SS(132+t()*16),r.fillRect(s.x,s.y,s.w,s.h),i.fillStyle=SS(118+t()*60),i.fillRect(s.x,s.y,s.w,s.h);let u=16*o,d=t();if(d<.42)r.fillStyle=l,r.fillRect(s.x+u,s.y+u,s.w-u*2,s.h-u*2),n.fillStyle=SS(0,.12),n.fillRect(s.x+u,s.y+u,s.w-u*2,s.h-u*2);else if(d<.58){let e=15*o;for(let t=s.x+u;t<s.x+s.w-u;t+=e)r.fillStyle=SS(30),r.fillRect(t,s.y+u,e*.55,s.h-u*2),n.fillStyle=SS(6,.85),n.fillRect(t,s.y+u,e*.55,s.h-u*2)}else d<.8&&(r.strokeStyle=SS(96),r.lineWidth=4*o,r.strokeRect(s.x+u*1.8,s.y+u*1.8,s.w-u*3.6,s.h-u*3.6),n.strokeStyle=SS(10,.5),n.lineWidth=3*o,n.strokeRect(s.x+u*1.8,s.y+u*1.8,s.w-u*3.6,s.h-u*3.6));r.strokeStyle=SS(20),r.lineWidth=7*o,r.strokeRect(s.x,s.y,s.w,s.h),n.strokeStyle=SS(6,.95),n.lineWidth=6*o,n.strokeRect(s.x,s.y,s.w,s.h),n.strokeStyle=`rgba(176, 178, 180, 0.2)`,n.lineWidth=2*o,n.strokeRect(s.x+5*o,s.y+5*o,s.w-10*o,s.h-10*o);for(let e of[s.x+14*o,s.x+s.w-14*o])for(let i=s.y+14*o;i<s.y+s.h;i+=90*o)if(r.fillStyle=SS(225),r.beginPath(),r.arc(e,i,5*o,0,7),r.fill(),n.fillStyle=SS(14,.6),n.beginPath(),n.arc(e,i,7*o,0,7),n.fill(),t()<.3){let n=(20+t()*60)*o,r=a.createRadialGradient(e,i,0,e,i,n);r.addColorStop(0,`rgba(255,255,255,0.75)`),r.addColorStop(1,`rgba(255,255,255,0)`),a.fillStyle=r,a.fillRect(e-n,i-n,n*2,n*2)}}let u=xS(e,`#5d2f18`);u.globalCompositeOperation=`destination-in`,u.drawImage(a.canvas,0,0),n.globalAlpha=.42,n.drawImage(u.canvas,0,0),n.globalAlpha=1,n.globalCompositeOperation=`soft-light`,n.globalAlpha=.9,n.drawImage(CS(e,5,6,t).canvas,0,0),n.globalCompositeOperation=`multiply`,n.globalAlpha=.35,n.drawImage(CS(e,9,5,t).canvas,0,0),n.globalAlpha=1,n.globalCompositeOperation=`source-over`,i.globalAlpha=.4,i.drawImage(CS(e,7,5,t).canvas,0,0),i.globalAlpha=1;for(let r=0;r<420;r++){let r=t()*e,a=t()*e,s=t()*Math.PI*2,c=(20+t()*150)*o,l=(e,t,n)=>{e.strokeStyle=t,e.lineWidth=n,e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.cos(s)*c,a+Math.sin(s)*c),e.stroke()};l(n,`rgba(170, 176, 182, ${.06+t()*.2})`,(.7+t()*1.4)*o),l(i,SS(70,.5),1.5*o)}let d=CS(e,5,6,t),f=d.getImageData(0,0,e,e);for(let e=0;e<f.data.length;e+=4){let t=Math.min(1,Math.max(0,(f.data[e]-146)/22));f.data[e+3]=255*t*t*(3-2*t),f.data[e]=f.data[e+1]=f.data[e+2]=0}d.putImageData(f,0,0);let p=(t,n,r)=>{let i=xS(e,SS(n));i.globalCompositeOperation=`destination-in`,i.drawImage(d.canvas,0,0),t.globalAlpha=r,t.drawImage(i.canvas,0,0),t.globalAlpha=1};return p(i,46,.9),p(n,18,.38),p(r,140,.7),TS(n,r,i,{bump:1.5,metal:.72,rust:a,random:t})}function tC(e){let t=bS(21),n=xS(e,SS(214)),r=xS(e,SS(150)),i=xS(e,SS(120)),a=e/512;for(let i of ES(e,58*a,t)){n.fillStyle=SS(196+t()*40),n.fillRect(i.x,i.y,i.w,i.h),r.fillStyle=SS(140+t()*24),r.fillRect(i.x,i.y,i.w,i.h),r.strokeStyle=SS(40),r.lineWidth=3*a,r.strokeRect(i.x,i.y,i.w,i.h),n.strokeStyle=SS(38,.85),n.lineWidth=2*a,n.strokeRect(i.x,i.y,i.w,i.h);let e=t();if(e<.2){let e=8*a;for(let t=i.y+i.h*.3;t<i.y+i.h*.7;t+=e)r.fillStyle=SS(50),r.fillRect(i.x+i.w*.2,t,i.w*.6,e*.5),n.fillStyle=SS(30,.8),n.fillRect(i.x+i.w*.2,t,i.w*.6,e*.5)}else e<.45&&(r.strokeStyle=SS(80),r.lineWidth=2*a,r.strokeRect(i.x+i.w*.25,i.y+i.h*.25,i.w*.5,i.h*.5),n.strokeStyle=SS(60,.6),n.lineWidth=1.2*a,n.strokeRect(i.x+i.w*.25,i.y+i.h*.25,i.w*.5,i.h*.5));for(let[e,t]of[[.1,.1],[.9,.1],[.1,.9],[.9,.9]])r.fillStyle=SS(70),r.beginPath(),r.arc(i.x+i.w*e,i.y+i.h*t,2*a,0,7),r.fill()}n.globalCompositeOperation=`multiply`,n.globalAlpha=.45,n.drawImage(CS(e,4,6,t).canvas,0,0),n.globalCompositeOperation=`source-over`,n.globalAlpha=1,i.globalAlpha=.5,i.drawImage(CS(e,6,5,t).canvas,0,0),i.globalAlpha=1;for(let r=0;r<150;r++){let r=t()*e,i=t()*e,o=t()*Math.PI,s=(3+t()*26)*a;n.strokeStyle=`rgba(70, 70, 74, ${.25+t()*.5})`,n.lineWidth=(.6+t()*2)*a,n.beginPath(),n.moveTo(r,i),n.lineTo(r+Math.cos(o)*s,i+Math.sin(o)*s),n.stroke()}return TS(n,r,i,{bump:1.6,metal:.35,rust:null,random:t})}function nC(e=128){let t=CS(e,4,4,bS(5)),n=t.getImageData(0,0,e,e);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=(t*e+r)*4,a=Math.hypot(r/e-.5,t/e-.5)*2,o=n.data[i]/255;n.data[i+3]=255*Math.max(0,1-a)**1.4*Math.min(1,o*1.5),n.data[i]=n.data[i+1]=n.data[i+2]=255}return t.putImageData(n,0,0),new Tv(t.canvas)}function rC(e,t,n){let r=document.createElement(`canvas`);r.width=e*n,r.height=t*n;let i=r.getContext(`2d`),a=bS(3);i.scale(n,n);let o=`rgba(214, 206, 188, 0.62)`,s=.34;i.save(),i.beginPath(),i.rect(0,0,e,t),i.rect(s,t-s,e-s*2,-(t-s*2)),i.clip(`evenodd`),i.strokeStyle=`rgba(222, 164, 44, 0.78)`,i.lineWidth=.2;for(let n=-t;n<e+t;n+=.56)i.beginPath(),i.moveTo(n,0),i.lineTo(n+t,t),i.stroke();i.restore(),i.strokeStyle=o,i.lineWidth=.05,i.strokeRect(.44000000000000006,.44000000000000006,e-s*2-.2,t-s*2-.2);let c=e/2,l=t/2;i.lineWidth=.09,i.beginPath(),i.arc(c,l,3.4,0,Math.PI*2),i.stroke(),i.lineWidth=.32;for(let e=0;e<4;e++){let t=e*Math.PI/2+Math.PI/4;i.beginPath(),i.arc(c,l,2.9,t-.32,t+.32),i.stroke()}i.lineWidth=.05;for(let e=0;e<72;e++){let t=e/72*Math.PI*2,n=e%6==0?3.55:3.62;i.beginPath(),i.moveTo(c+Math.cos(t)*n,l+Math.sin(t)*n),i.lineTo(c+Math.cos(t)*3.8,l+Math.sin(t)*3.8),i.stroke()}i.fillStyle=o,i.font=`700 1.5px 'Saira Semi Condensed', sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.save(),i.translate(c,l),i.rotate(-Math.PI/4),i.fillText(`07`,0,.1),i.restore();for(let[n,r,a]of[[2.2,2,0],[e-2.2,t-2,Math.PI]])i.save(),i.translate(n,r),i.rotate(a),i.font=`700 0.62px 'Saira Semi Condensed', sans-serif`,i.fillText(`KEEP CLEAR`,0,0),i.restore();i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation=`destination-out`;let u=CS(512,12,5,a),d=u.getImageData(0,0,512,512);for(let e=0;e<d.data.length;e+=4)d.data[e+3]=Math.max(0,Math.min(255,(d.data[e]-112)*5));u.putImageData(d,0,0),i.globalAlpha=.85;for(let e=0;e<r.width;e+=512)for(let t=0;t<r.height;t+=512)i.drawImage(u.canvas,e,t);let f=new Tv(r);return f.colorSpace=cp,f.anisotropy=8,f}var iC=3.6,aC=-3.6,oC=k.width+iC,sC=-3.6,cC=k.depth+iC,lC=Math.PI/2,uC=[[-2.4,3.2,.1],[14.6,-2.5,.1],[5.2,-2.7,2.2]],dC=class{group=new ug;haze;beacons;clock=0;constructor(e,t){this.buildDeck(e);let n=(e,n)=>new Ey({color:e,metalness:n,roughness:1,vertexColors:!0,map:t.map,normalMap:t.normalMap,roughnessMap:t.ormMap});this.beacons=new t0({color:new X(8,.5,.25)});let r={steel:n(5857385,.6),dark:n(2830133,.7),ochre:n(0xa8701f,.35),lamp:new t0({color:new X(5.5,3.1,1.2)}),red:this.beacons,window:new t0({color:new X(1.6,.85,.3)})};this.group.add(fC().build(r),pC().build(r),hC().build(r)),this.haze=vS(new X(5913124),new X(1054237));let i=new y0(new py(240,240),this.haze);i.rotation.x=-lC,i.position.set(10,-24,6),this.group.add(i);for(let e of[mC(),gC()]){let t=e.build(r);t.traverse(e=>e.castShadow=e.receiveShadow=!1),this.group.add(t)}this.addLights()}buildDeck(e){let t=oC-aC,n=cC-sC,r=new py(t,n).rotateX(-lC),i=r.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setXY(e,i.getX(e)*t/9,i.getY(e)*n/9);let a=new y0(r,new Ey({map:e.map,normalMap:e.normalMap,roughnessMap:e.ormMap,metalnessMap:e.ormMap,color:0xb9bec6,metalness:1,roughness:1,envMapIntensity:1.2}));a.position.set((aC+oC)/2,0,(sC+cC)/2),a.receiveShadow=!0;let o=new y0(new py(k.width,k.depth).rotateX(-lC),new Ey({map:rC(k.width,k.depth,100),normalMap:e.normalMap,normalScale:new q(.4,.4),transparent:!0,roughness:.7,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1}));o.position.set(k.width/2,.002,k.depth/2),o.receiveShadow=!0,o.renderOrder=1,this.group.add(a,o)}addLights(){let{group:e}=this;e.add(new w2(9416924,2760988,.95));let t=new g4(0xb4d0ff,3.4);t.position.set(-6,24,5),t.target.position.set(10,0,6),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.bias=-4e-4,t.shadow.normalBias=.03,t.shadow.radius=3;let n=t.shadow.camera;[n.left,n.right,n.top,n.bottom,n.near,n.far]=[-16,16,14,-14,4,50],e.add(t,t.target);let r=new g4(0xd8c3ab,1.15);r.position.set(18,12,22),e.add(r);let i=(t,n,r,i,a,o,s)=>{let c=new d4(s,o,34,.62,.75,1.5);c.position.set(t,n,r),c.target.position.set(i,0,a),e.add(c,c.target)};i(17.2,7.6,-2.9000000000000004,14.5,4,190,0xffa95e),i(3.4,7.6,-2.9000000000000004,5.5,3.6,170,0xffb06a),i(-3,6.6,9.4,2.6,8.8,110,0xffb67c);let a=new p4(0xff7a2a,42,11,1.7);a.position.set(10.2,1.9,-2.3);let o=new p4(4634569,26,11,1.6);o.position.set(oC-.5,1.2,12.6),e.add(a,o)}update(e){this.clock+=e,this.haze.uniforms.time.value=this.clock;let t=.12+.88*Math.max(0,Math.sin(this.clock*2.6))**3;this.beacons.color.setRGB(9*t,.5*t,.25*t)}};function fC(){let e=new oS,t=oC-aC,n=cC-sC,r=(aC+oC)/2,i=(sC+cC)/2;e.add(`dark`,Q(t,1.5,.5),{at:[r,-.76,cC-.2]}).add(`dark`,Q(.5,1.5,n),{at:[oC-.2,-.76,i]}).add(`ochre`,Q(t,.16,.24,{bevel:.03}),{at:[r,.07,cC-.05]}).add(`ochre`,Q(.24,.16,n,{bevel:.03}),{at:[oC-.05,.07,i]});for(let t=-2.6;t<oC;t+=2.4)e.add(`steel`,Q(.3,2.6,.5,{bottom:[1,.4]}),{at:[t,-1.6,cC+.1]}),e.add(`dark`,Q(.12,.72,.12),{at:[t,.4,cC-.05]});for(let t=-2.6;t<cC;t+=2.4)e.add(`steel`,Q(.5,2.6,.3,{bottom:[.4,1]}),{at:[oC+.1,-1.6,t]}),e.add(`dark`,Q(.12,.72,.12),{at:[oC-.05,.4,t]});for(let a of[.42,.72])e.add(`steel`,$(.035,t,8),{at:[r,a,cC-.05],turn:[0,0,lC]}),e.add(`steel`,$(.035,n,8),{at:[oC-.05,a,i],turn:[lC,0,0]});for(let a of[-.55,-.95])e.add(`steel`,$(.13,t,12),{at:[r,a,cC+.3],turn:[0,0,lC]}),e.add(`steel`,$(.13,n,12),{at:[oC+.3,a,i],turn:[lC,0,0]});for(let[t,n]of[[oC-.4,cC-.4],[oC-.4,-3.1],[-3.1,cC-.4]])e.add(`dark`,Q(.34,.9,.34,{top:[.7,.7]}),{at:[t,.45,n]}).add(`red`,$(.09,.14,12),{at:[t,.98,n]});return e.add(`ochre`,Q(1.5,.62,.9,{bevel:.04}),{at:[2.2,.31,cC-1.3],turn:[0,.3,0]}).add(`steel`,Q(.8,.5,.8,{bevel:.04}),{at:[3.7,.25,cC-1.1],turn:[0,-.2,0]}).add(`steel`,Q(.9,.66,1.4,{bevel:.04}),{at:[oC-1.3,.33,9.2],turn:[0,.1,0]}),e}function pC(){let e=new oS,t=sC,n={from:7.2,to:13.2};for(let r=aC;r<oC-.1;r+=1.8){let i=r+.9;if(i>n.from&&i<n.to)continue;let a=3.1+Math.round(r*10)*7%5*.16;e.add(`steel`,Q(1.74,a,.5,{bevel:.05}),{at:[i,a/2,-3.9]}).add(`dark`,Q(.22,a+.5,.8,{bevel:.03,top:[1,.6]}),{at:[r,(a+.5)/2,-3.75]}).add(`dark`,Q(1.2,.5,.12),{at:[i,.55,-3.62]}).add(`steel`,Q(1.3,.7,.16,{bevel:.03}),{at:[i,a-.7,t]}),Math.round(r*10)%4==0&&e.add(`lamp`,Q(.9,.05,.05),{at:[i,a-1.2,-3.54]})}e.add(`steel`,$(.17,n.from-aC,14),{at:[(n.from+aC)/2,1.5,-3.3600000000000003],turn:[0,0,lC]}).add(`ochre`,$(.09,n.from-aC,12),{at:[(n.from+aC)/2,1.16,-3.4],turn:[0,0,lC]}).add(`steel`,$(.13,oC-n.to,14),{at:[(n.to+oC)/2,1.7,-3.38],turn:[0,0,lC]});for(let t=-3;t<oC;t+=1.8)t>n.from-.3&&t<n.to+.3||e.add(`dark`,Q(.12,.8,.44),{at:[t,1.4,-3.48]});let r=(n.from+n.to)/2;for(let n of[-1,1])e.add(`ochre`,Q(.8,4.9,1.2,{bevel:.06,top:[.8,.8]}),{at:[r+n*3.05,2.45,t]}).add(`dark`,Q(.3,4.2,1.3),{at:[r+n*2.62,2.1,t]}).add(`steel`,Q(1.9,3.7,.3,{bevel:.05}),{at:[r+n*1.55,1.85,-3.7]}).add(`dark`,Q(1.5,.9,.12,{bevel:.04}),{at:[r+n*1.5,2.6,-3.5]}).add(`dark`,Q(1.5,.9,.12,{bevel:.04}),{at:[r+n*1.5,1.2,-3.5]}).add(`red`,$(.08,.12,12),{at:[r+n*3.05,4.97,-3.4]}).add(`lamp`,Q(.06,2.6,.06),{at:[r+n*2.6,1.9,-2.9000000000000004]});return e.add(`ochre`,Q(6.9,.75,1.1,{bevel:.06}),{at:[r,4.35,t]}).add(`dark`,Q(6.2,3.9,.1),{at:[r,1.9,-5.2]}).add(`lamp`,Q(.9,3.4,.06),{at:[r,1.8,-4.5]}).add(`lamp`,Q(3.4,.07,.08),{at:[r,4.05,-3.05]}),e}function mC(){let e=new oS;for(let t of[17.2,3.4])e.add(`dark`,Q(.4,8,.4,{top:[.6,.6]}),{at:[t,4,-3.8000000000000003]}).add(`dark`,Q(.16,.2,1.4),{at:[t,7.8,-3.3000000000000003]}).add(`steel`,Q(.9,.24,.5,{bevel:.03}),{at:[t,7.74,-2.8],turn:[.5,0,0]}).add(`lamp`,Q(.76,.05,.36),{at:[t,7.62,-2.74],turn:[.5,0,0]});return e.add(`dark`,Q(.44,7,.44,{top:[.6,.6]}),{at:[-3.5,3.5,9.4]}).add(`steel`,Q(.5,.24,.9,{bevel:.03}),{at:[-3,6.7,9.4],turn:[0,0,.5]}).add(`lamp`,Q(.36,.05,.76),{at:[-2.94,6.58,9.4],turn:[0,0,.5]}),e}function hC(){let e=new oS;for(let[t,n]of[[-.6,3.3],[1.9,3.9]])e.add(`steel`,$(1.02,n,28),{at:[-3.7,n/2+.2,t]}).add(`dark`,$(1.08,.16,28),{at:[-3.7,.5,t]}).add(`dark`,$(1.08,.16,28),{at:[-3.7,n*.62,t]}).add(`ochre`,$(1.06,.34,28),{at:[-3.7,n*.8,t]}).add(`dark`,$(.5,.3,20,1),{at:[-3.7,n+.34,t]}).add(`steel`,$(.1,n,10),{at:[-2.55,n/2,t+.5]});let t=(t,n,r,i)=>{e.add(r,Q(1.7,1.7,3.6,{bevel:.05}),{at:[-3.5,n+.86,t],turn:[0,i,0]});for(let a=-7;a<=7;a++)e.add(r,Q(.07,1.42,.12),{at:[-3.5+.87*Math.cos(i)+a*.23*Math.sin(i),n+.86,t+a*.23*Math.cos(i)-.87*Math.sin(i)],turn:[0,i,0]});for(let r of[-1,1])for(let a of[.08,1.64])e.add(`dark`,Q(1.78,.14,.16),{at:[-3.5+r*1.76*Math.sin(i),n+a,t+r*1.76*Math.cos(i)],turn:[0,i,0]})};return t(5.3,0,`ochre`,.04),t(5.5,1.74,`steel`,-.05),t(12.6,0,`steel`,.06),e.add(`dark`,Q(1,1.1,.8,{bevel:.04}),{at:[-3.2,.55,8.4]}).add(`lamp`,Q(.04,.12,.4),{at:[-2.68,.8,8.4]}),e}function gC(){let e=bS(12),t=new oS;for(let n=0;n<34;n++){let n=e()*Math.PI*2,r=19+e()*26,i=10+Math.cos(n)*r,a=6+Math.sin(n)*r,o=2.5+e()*6,s=2.5+e()*6,c=-7-e()*12,l=c+30;t.add(e()<.5?`steel`:`dark`,Q(o,l,s,{bevel:.1}),{at:[i,c-l/2,a]}),t.add(`dark`,Q(o*.5,1.4,s*.4,{bevel:.08}),{at:[i+o*.1,c+.7,a]}),e()<.5&&t.add(`red`,$(.12,.2,8),{at:[i-o*.3,c+.2,a+s*.3]});for(let n=0;n<9;n++){let n=c-.6-e()*7;e()<.5?t.add(`window`,Q(.35,.12,.05),{at:[i+(e()-.5)*o*.85,n,a+s/2+.02]}):t.add(`window`,Q(.05,.12,.35),{at:[i+o/2+.02,n,a+(e()-.5)*s*.85]})}}return t}function _C(e){let t=new yg;t.background=new X(1449512);let n=(e,n,r,i,a,o)=>{let s=new y0(new py(e,n),new t0({color:r,side:2}));s.position.set(i,a,o),s.lookAt(0,0,0),t.add(s)};n(20,5,new X(1.5,2.3,3.6),-4,9,-7),n(4,6,new X(5,2.4,.8),9,3,-4),n(5,2,new X(3.4,1.7,.6),-9,2.4,3),n(9,1.4,new X(.7,1.1,1.6),5,7,9),n(30,30,new X(.05,.035,.025),0,-8,0);let r=new x6(e),{texture:i}=r.fromScene(t,.035);return r.dispose(),i}var vC=1200,yC=18,bC=class{group=new ug;decals=new Map;lanes=new Map;quad=new py(2.04,2.04).rotateX(Math.PI/2);lines;points=new Float32Array(vC*6);colors=new Float32Array(vC*6);used=0;clock=0;constructor(){let e=new g1;e.setAttribute(`position`,new E_(this.points,3).setUsage(mp)),e.setAttribute(`color`,new E_(this.colors,3).setUsage(mp)),this.lines=new Cv(e,new dv({vertexColors:!0,transparent:!0,opacity:.75,depthTest:!1,depthWrite:!1})),this.lines.frustumCulled=!1,this.lines.renderOrder=9,this.group.add(this.lines)}update(e,t,n){this.clock+=n,this.used=0;for(let e of[...this.decals.values(),...this.lanes.values()])e.visible=!1;for(let n of e)this.telegraph(n),t&&this.volumes(n);let{geometry:r}=this.lines;r.setDrawRange(0,this.used*2),r.getAttribute(`position`).needsUpdate=!0,r.getAttribute(`color`).needsUpdate=!0}telegraph(e){if(e.status.kind!==`action`||B(e).team!==`enemies`)return;let t=Et(e),n=e.status.data;if(!n.hit||!t||t===`recovery`)return;let r=this.decals.get(e.id);r||(this.decals.set(e.id,r=new y0(this.quad,mS())),r.renderOrder=2,this.group.add(r));let i=SC(e,n.travel),[a,o]=xC(e,n.hit,i);r.visible=!0,r.position.set(a,.02,o),r.rotation.y=Math.PI/2-e.facing,r.scale.setScalar(n.hit.radius);let{uniforms:s}=r.material,c=t===`active`;s.tint.value.set(c?H.active:nn(e)?H.blow:H.startup),s.fill.value=c||n.startup===0?1:pt(e.status.time/n.startup,0,1);let l=pt(2.2/n.hit.radius,.55,1);s.power.value=(c?1.5:Math.min(1,.35+e.status.time*3))*l,s.halfAngle.value=n.hit.angle/2*ft,s.time.value=this.clock;let{travel:u,hit:d,startup:f}=n;if(!(u!==null&&u.to>f&&u.distance>d.radius*2)||i<.2)return;let p=this.lanes.get(e.id);p||(this.lanes.set(e.id,p=new y0(this.quad,hS())),p.renderOrder=2,this.group.add(p)),p.visible=!0,p.position.set(e.x+Math.cos(e.facing)*i/2,.018,e.y+Math.sin(e.facing)*i/2),p.rotation.y=r.rotation.y,p.scale.set(n.hit.radius,1,i/2),p.material.uniforms.tint.value.copy(s.tint.value),p.material.uniforms.fill.value=s.fill.value,p.material.uniforms.power.value=s.power.value*.7,p.material.uniforms.span.value=i,p.material.uniforms.time.value=this.clock}volumes(e){let{radius:t,height:n}=B(e),r=new X(B(e).team===`enemies`?H.enemy.light:H.player.light).multiplyScalar(.55);this.arc(e.x,e.y,e.z+.02,t,0,Math.PI,r),this.arc(e.x,e.y,e.z+n,t,0,Math.PI,r);let i=Et(e);if(e.status.kind!==`action`||!i||i===`recovery`)return;let a=e.status.data,{hit:o}=a;if(!o)return;let[s,c]=xC(e,o,B(e).team===`enemies`?SC(e,a.travel):0),l=new X(i===`active`?H.active:H.startup),u=o.angle/2*ft,d=Math.max(.03,e.z+o.low),f=e.z+o.high;for(let t of[d,f])this.arc(s,c,t,o.radius,e.facing,u,l);for(let t of[e.facing-u,e.facing+u]){let[e,n]=[s+Math.cos(t)*o.radius,c+Math.sin(t)*o.radius];for(let t of[d,f])this.line(s,c,t,e,n,t,l);this.line(e,n,d,e,n,f,l)}this.line(s,c,d,s,c,f,l)}arc(e,t,n,r,i,a,o){for(let s=0;s<yC;s++){let c=i-a+s/yC*a*2,l=i-a+(s+1)/yC*a*2;this.line(e+Math.cos(c)*r,t+Math.sin(c)*r,n,e+Math.cos(l)*r,t+Math.sin(l)*r,n,o)}}line(e,t,n,r,i,a,o){if(this.used>=vC)return;let s=this.used++*6;this.points.set([e,n,t,r,a,i],s),this.colors.set([o.r,o.g,o.b,o.r,o.g,o.b],s)}};function xC(e,t,n){let r=t.offset+n;return[e.x+Math.cos(e.facing)*r,e.y+Math.sin(e.facing)*r]}function SC(e,t){return!t||e.status.kind!==`action`?0:t.distance*(1-pt((e.status.time-t.from)/(t.to-t.from),0,1))}var CC=Math.PI/180*38,wC=Math.PI/180*50,TC=27,EC=13.5,ew=50,tw={side:.76,top:.66,bottom:.56},nw=class{camera=new l4(TC,1,1,160);zoom=1;focus=new J;distance=EC;settled=!1;shake=0;still=window.matchMedia(`(prefers-reduced-motion: reduce)`);point=new J;resize(e,t){this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}cut(){this.settled=!1,this.shake=0}get calm(){return this.still.matches}kick(e){this.calm||(this.shake=Math.min(1,Math.max(this.shake,e)))}update(e,t){let n=e[0];if(!n)return;let r=e.map(e=>e.x),i=e.map(e=>e.y),a={x:(Math.min(...r)+Math.max(...r))/2,y:(Math.min(...i)+Math.max(...i))/2},o=Math.hypot(Math.max(...r)-Math.min(...r),Math.max(...i)-Math.min(...i)),s=.55+.45*Math.min(1,Math.max(0,(o-7)/7)),c=this.point.set(n.x+(a.x-n.x)*s,.9,n.y+(a.y-n.y)*s),l=this.fit(e,c)*this.zoom,u=this.settled?1-Math.exp(-5*t):1,d=this.settled?1-Math.exp(-(l>this.distance?6:1.6)*t):1;this.focus.lerp(c,u),this.distance+=(l-this.distance)*d,this.settled=!0,this.shake*=Math.exp(-9*t);let{camera:f}=this;if(f.position.set(this.focus.x+Math.sin(CC)*Math.cos(wC)*this.distance,this.focus.y+Math.sin(wC)*this.distance,this.focus.z+Math.cos(CC)*Math.cos(wC)*this.distance),f.lookAt(this.focus),this.shake>.004){let e=performance.now()*.001,t=this.shake*this.shake*.42;f.translateX(Math.sin(e*71)*t),f.translateY(Math.sin(e*89+1)*t),f.rotateZ(Math.sin(e*63+2)*t*.03)}f.updateMatrixWorld()}fit(e,t){let n=Math.tan(TC*Math.PI/360),r=n*this.camera.aspect,i=EC;for(let a of e)for(let e of[a.z,a.z+a.height]){let o=a.x-t.x,s=e-t.y,c=a.y-t.z,l=o*Math.cos(CC)-c*Math.sin(CC),u=o*Math.sin(CC)+c*Math.cos(CC),d=s*Math.cos(wC)-u*Math.sin(wC),f=s*Math.sin(wC)+u*Math.cos(wC),p=d>0?d/(n*tw.top):-d/(n*tw.bottom);i=Math.max(i,f+Math.abs(l)/(r*tw.side),f+p)}return Math.min(ew,i)}project(e,t,n,r,i){let a=this.point.set(e,n,t).project(this.camera);return[(a.x*.5+.5)*r,(.5-a.y*.5)*i]}get range(){return this.distance}scaleAt(e){return e/(2*Math.tan(TC*Math.PI/360)*this.distance)}};function rw({x:e,y:t}){let n=e=>Math.min(1,Math.max(-1,Math.round(e*1e4)/1e4))||0;return{x:n(e*Math.cos(CC)+t*Math.sin(CC)),y:n(-e*Math.sin(CC)+t*Math.cos(CC))}}var iw=[`calm`,`fierce`,`hurt`,`shut`],aw={left:-.11,bottom:.02,size:.22},ow=256,sw=`#1c1418`;function cw({iris:e,brow:t,patch:n}){let r=document.createElement(`canvas`);r.width=r.height=ow*2;let i=r.getContext(`2d`);i.lineCap=i.lineJoin=`round`;let a=(e,t,...n)=>{if(i.strokeStyle=e,i.lineWidth=t,i.beginPath(),i.moveTo(...n[0]),n.length===3)i.quadraticCurveTo(...n[1],...n[2]);else for(let e of n.slice(1))i.lineTo(...e);i.stroke()},o=t=>{if(t===`hurt`)return a(sw,9,[24,-20],[-20,2],[24,22]);if(t===`shut`){a(sw,9,[-24,2],[2,22],[30,-4]);return}let n=t===`fierce`?-22:-34;i.save(),i.beginPath(),i.moveTo(-26,n*.45),i.quadraticCurveTo(-8,n*1.25,28,n*.7),i.quadraticCurveTo(34,14,14,30),i.quadraticCurveTo(-14,34,-22,12),i.closePath(),i.fillStyle=`#f6f7fa`,i.fill(),i.clip();let r=i.createLinearGradient(0,-34,0,34);r.addColorStop(0,`#120c14`),r.addColorStop(.42,e),r.addColorStop(1,`#ffffff`),i.fillStyle=r,i.beginPath(),i.ellipse(2,0,20,33,0,0,Math.PI*2),i.fill(),i.fillStyle=`#120c14`,i.beginPath(),i.ellipse(2,-2,8,14,0,0,Math.PI*2),i.fill(),i.restore(),i.fillStyle=`#ffffff`,i.beginPath(),i.ellipse(-5,-14,7,9,0,0,Math.PI*2),i.ellipse(11,14,4,5,0,0,Math.PI*2),i.fill(),a(sw,10,[-28,n*.4],[-6,n*1.35],[34,n*.55]),a(sw,3.5,[-12,32],[6,34],[20,26])};iw.forEach((e,r)=>{let[s,c]=[r%2*ow,Math.floor(r/2)*ow];i.save(),i.translate(s+ow/2,c);for(let r of[-1,1]){i.save(),i.scale(r,1),i.fillStyle=`rgba(240, 110, 100, 0.26)`,i.beginPath(),i.ellipse(62,182,20,9,0,0,Math.PI*2),i.fill(),i.translate(53,142),i.scale(1.12,1.16),r<0&&n?(i.fillStyle=n,i.beginPath(),i.ellipse(2,0,33,36,0,0,Math.PI*2),i.fill(),a(n,9,[-20,-26],[-110,-84]),a(n,9,[24,-22],[80,-52])):o(e);let s={calm:[-46,-54],fierce:[-28,-56],hurt:[-56,-40],shut:[-42,-48]}[e];a(t,7,[-24,s[0]],[4,(s[0]+s[1])/2-9],[30,s[1]]),i.restore()}a(`rgba(150, 70, 60, 0.55)`,4,[-2,178],[3,184]),e===`calm`?a(`#8c3b3b`,5,[-12,206],[0,213],[12,206]):e===`shut`?a(`#8c3b3b`,5,[-9,209],[9,209]):(i.fillStyle=`#7d2529`,i.beginPath(),i.ellipse(0,211,e===`fierce`?16:12,e===`fierce`?11:13,0,0,Math.PI*2),i.fill(),i.fillStyle=`#fff4f0`,e===`fierce`&&i.fillRect(-11,202,22,5)),i.restore()});let s=new Tv(r);return s.colorSpace=cp,s.anisotropy=4,s.repeat.set(.5,.5),s}function lw(e,t){let n=iw.indexOf(t);e.offset.set(n%2*.5,n<2?.5:0)}var uw=`
  attribute vec4 place;   // xyz, size
  attribute vec4 stretch; // xyz, spin
  attribute vec4 tone;
  varying vec2 vUv;
  varying vec4 vTone;
  void main() {
    vUv = uv;
    vTone = tone;
    vec4 mvPosition = viewMatrix * vec4(place.xyz, 1.0);
    vec3 along = (viewMatrix * vec4(stretch.xyz, 0.0)).xyz;
    float reach = length(along.xy);
    vec2 corner = position.xy;
    if (reach > 0.0005) {
      vec2 dir = along.xy / reach;
      mvPosition.xy += dir * corner.y * (reach + place.w) + vec2(-dir.y, dir.x) * corner.x * place.w;
      mvPosition.z += along.z * corner.y;
    } else {
      float s = sin(stretch.w), c = cos(stretch.w);
      mvPosition.xy += mat2(c, s, -s, c) * corner * place.w;
    }
    gl_Position = projectionMatrix * mvPosition;
  }
`,dw=`
  varying vec2 vUv; varying vec4 vTone;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float a = pow(max(0.0, 1.0 - dot(p, p)), 1.6);
    gl_FragColor = vec4(vTone.rgb * a * vTone.a, a * vTone.a);
  }
`,fw=`
  uniform sampler2D puff;
  varying vec2 vUv; varying vec4 vTone;
  void main() { gl_FragColor = vec4(vTone.rgb, vTone.a * texture2D(puff, vUv).a); }
`,pw={x:0,y:0,z:0,vx:0,vy:0,vz:0,size:.05,grow:0,life:1,gravity:0,drag:0,color:new X(1,1,1),alpha:1,streak:0,bounce:!1},mw=class{capacity;mesh;live=[];place;stretch;tone;geometry=new _4;constructor(e,t){this.capacity=e;let n=new py(1,1);this.geometry.index=n.index,this.geometry.setAttribute(`position`,n.getAttribute(`position`)),this.geometry.setAttribute(`uv`,n.getAttribute(`uv`));let r=t=>{let n=new C0(new Float32Array(e*4),4).setUsage(mp);return this.geometry.setAttribute(t,n),n};this.place=r(`place`),this.stretch=r(`stretch`),this.tone=r(`tone`),this.geometry.instanceCount=0;let i=new wy({uniforms:t?{puff:{value:t}}:{},vertexShader:uw,fragmentShader:t?fw:dw,transparent:!0,depthWrite:!1,blending:t?1:2});this.mesh=new y0(this.geometry,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t?6:7}emit(e){this.live.length>=this.capacity&&this.live.shift(),this.live.push({...pw,...e,age:0,spin:Math.random()*6.28,turn:(Math.random()-.5)*1.4})}clear(){this.live=[]}update(e){if(e>0){for(let t of this.live){t.age+=e;let n=Math.exp(-t.drag*e);t.vx*=n,t.vy=t.vy*n-t.gravity*e,t.vz*=n,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.size+=t.grow*e,t.spin+=t.turn*e,t.bounce&&t.y<.02&&t.vy<0&&(t.y=.02,t.vy*=-.35,t.vx*=.6,t.vz*=.6)}this.live=this.live.filter(e=>e.age<e.life)}this.live.forEach((e,t)=>{let n=e.age/e.life,r=e.streak>0||e.grow===0?1-n*n:Math.min(1,n*8)*(1-n);this.place.setXYZW(t,e.x,e.y,e.z,e.size),this.stretch.setXYZW(t,e.vx*e.streak,e.vy*e.streak,e.vz*e.streak,e.spin),this.tone.setXYZW(t,e.color.r,e.color.g,e.color.b,e.alpha*r)}),this.geometry.instanceCount=this.live.length;for(let e of[this.place,this.stretch,this.tone])e.needsUpdate=!0}},hw=class{capacity;mesh;pieces=[];matrix=new sh;rotation=new fm;scale=new J;constructor(e){this.capacity=e,this.mesh=new iv(new hy(1),new Ey({color:4869717,metalness:.7,roughness:.5}),e),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0}burst(e,t,n){for(let r=0;r<t;r++){let t=Math.random()*Math.PI*2,r=n*(.3+Math.random());this.pieces.length>=this.capacity&&this.pieces.shift(),this.pieces.push({at:e.clone(),v:new J(Math.cos(t)*r,n*(.5+Math.random()*1.2),Math.sin(t)*r),turn:new _h(Math.random()*6,Math.random()*6,0),spin:new J((Math.random()-.5)*24,(Math.random()-.5)*24,0),size:.02+Math.random()*.045,age:0,life:1+Math.random()*1.2})}}clear(){this.pieces=[]}update(e){for(let t of this.pieces)t.age+=e,t.v.y-=20*e,t.at.addScaledVector(t.v,e),t.at.y<t.size*.5&&(t.at.y=t.size*.5,t.v.set(t.v.x*.6,Math.abs(t.v.y)*.3,t.v.z*.6),t.spin.multiplyScalar(.5)),t.turn.x+=t.spin.x*e,t.turn.y+=t.spin.y*e;this.pieces=this.pieces.filter(e=>e.age<e.life),this.pieces.forEach((e,t)=>{let n=Math.min(1,(e.life-e.age)*4);this.matrix.compose(e.at,this.rotation.setFromEuler(e.turn),this.scale.setScalar(e.size*n)),this.mesh.setMatrixAt(t,this.matrix)}),this.mesh.count=this.pieces.length,this.mesh.instanceMatrix.needsUpdate=!0}},gw=new S0(new Uint8Array([0,0,0,10,140,255,255,255]),8,1,fd);gw.minFilter=gw.magFilter=hu,gw.needsUpdate=!0;function _w(){let e=new e2({vertexColors:!0,gradientMap:gw}),t={value:1};return e.onBeforeCompile=e=>{e.uniforms.glowPower=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 finish; varying vec3 vFinish;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFinish = finish;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vFinish; uniform float glowPower;`).replace(`#include <opaque_fragment>`,`
        vec3 toEye = normalize(vViewPosition);
        vec3 key = normalize((viewMatrix * vec4(-0.5, 0.75, 0.1, 0.0)).xyz);
        // Shade keeps some colour, so faces and dark cloth never sink into the deck.
        outgoingLight += diffuseColor.rgb * vec3(0.23, 0.21, 0.29);
        outgoingLight = max(outgoingLight, diffuseColor.rgb * vFinish.z);
        float rim = smoothstep(0.64, 0.70, 1.0 - dot(normal, toEye)) * step(0.0, dot(normal, key));
        outgoingLight += (diffuseColor.rgb * 0.5 + 0.06) * rim;
        // Several lamps add up. Keep the hue and hold the brightness, so white cloth does not burn out.
        float peak = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
        outgoingLight *= peak > 0.62 ? (0.62 + (1.0 - exp(-(peak - 0.62) * 1.3)) * 0.3) / peak : 1.0;
        outgoingLight += vec3(0.8) * vFinish.x * smoothstep(0.945, 0.96, dot(normal, normalize(key + toEye)));
        outgoingLight += diffuseColor.rgb * vFinish.y * glowPower;
        #include <opaque_fragment>`)},Object.assign(e,{power:t})}function vw(){return new wy({uniforms:{heat:{value:new X(0,0,0)}},vertexShader:`
      attribute vec3 hull, color; varying vec3 vInk;
      void main() {
        vInk = color * color * 0.10 + color * 0.03;
        vec4 eye = modelViewMatrix * vec4(position, 1.0);
        // About one and a half pixels, however far the camera is.
        eye.xyz += normalize(normalMatrix * hull) * 0.00062 * clamp(-eye.z, 7.0, 26.0);
        gl_Position = projectionMatrix * eye;
      }
    `,fragmentShader:`varying vec3 vInk; uniform vec3 heat; void main() { gl_FragColor = vec4(vInk + heat, 1.0); }`,side:1})}var yw=`
  float band(float r, float at, float width) { return smoothstep(width, width * 0.35, abs(r - at)); }
  /* Star {n/k}: n chords of the circle with radius R. */
  float star(vec2 p, float n, float k, float R, float turn, float width) {
    float d = 1.0, inside = cos(3.14159 * k / n) * R;
    for (float i = 0.0; i < 8.0; i++) {
      if (i >= n) break;
      float a = turn + i * 6.28318 / n;
      d = min(d, abs(dot(p, vec2(cos(a), sin(a))) - inside));
    }
    return smoothstep(width, width * 0.35, d) * step(length(p), R);
  }
`;function bw(e){return lS({tint:{value:e},power:{value:0},flash:{value:0},time:{value:0}},`
      uniform vec3 tint; uniform float power, flash, time;
      ${yw}
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p), a = atan(p.y, p.x);
        // Opens from the middle, then only brightens.
        float open = smoothstep(0.0, 0.45, power);
        float v = band(r, 0.96, 0.030) + band(r, 0.76, 0.018) + band(r, 0.38, 0.016);
        v += star(p, 8.0, 3.0, 0.76, time * 0.7, 0.014) * 0.7 + star(p, 6.0, 2.0, 0.38, -time * 1.1, 0.014) * 0.7;
        // Signs between the outer rings.
        float slot = (a / 6.28318 + 0.5 - time * 0.06) * 22.0;
        vec2 cell = vec2(fract(slot), (r - 0.80) / 0.12);
        float id = floor(mod(slot, 22.0));
        float ink = step(0.42, hash(vec2(id, floor(cell.y * 4.0)) + floor(cell.x * 3.0) * 7.0));
        v += ink * step(0.18, cell.x) * step(cell.x, 0.82) * step(0.0, cell.y) * step(cell.y, 1.0) * 0.8;
        float sheet = (0.05 + flash * 0.30) * (1.0 - smoothstep(0.90, 0.96, r));
        float glow = exp(-pow((r - 0.96) / 0.07, 2.0)) * 0.25 * step(r, 1.0);
        float shown = step(r, open * 1.02);
        vec3 c = mix(tint * 0.72, vec3(1.1), clamp(flash * 0.6 + v * 0.08, 0.0, 1.0));
        gl_FragColor = vec4(c * (min(v, 1.2) + sheet + glow) * power * shown, 1.0);
      }
    `)}function xw(e){return lS({tint:{value:e},power:{value:0},time:{value:0}},`
      uniform vec3 tint; uniform float power, time;
      ${yw}
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x) - time * 27.0;
        float blade = pow(0.5 + 0.5 * cos(a * 3.0), 5.0);
        float v = (0.10 + blade * 0.65) * smoothstep(0.16, 0.4, r) * smoothstep(1.0, 0.8, r) + band(r, 0.93, 0.05) * 0.9;
        gl_FragColor = vec4(mix(tint * 1.6, vec3(1.8), blade * 0.35) * v * power, 1.0);
      }
    `)}function Sw(){return lS({tint:{value:new X},age:{value:1},seed:{value:Math.random()*40}},`
      uniform vec3 tint; uniform float age, seed;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p), a = atan(p.y, p.x) + seed;
        float point = pow(abs(cos(a * 2.5)), 6.0) * (0.55 + 0.45 * noise(vec2(a * 2.0, seed)));
        float size = (0.25 + 0.75 * point) * (0.55 + 0.45 * age);
        float v = smoothstep(size, size * 0.35, r) * (1.0 - age * age);
        float core = smoothstep(0.34, 0.05, r) * (1.0 - age);
        gl_FragColor = vec4(tint * v * 2.0 + vec3(2.6) * core, 1.0);
      }
    `)}var Cw={L1:{side:1,pitch:[14,-8]},L2:{side:-1,pitch:[10,0]},L3:{side:1,pitch:[42,-26]},launcher:{over:[-75,100]},lunge:`thrust`,guardBreak:{over:[130,-48]},A1:{side:1,pitch:[26,-14]},A2:{side:-1,pitch:[-10,20]},A3:{side:1,pitch:[46,-24]},airSlam:{over:[130,-62]},swing:{side:1,pitch:[28,-12]},bigSwing:{side:-1,pitch:[30,-10]},heavySwing:{side:-1,pitch:[30,-10]},cannonShot:{beam:.34,from:1.45},spinCutter:{side:1,pitch:[6,-6]},risingDrive:{over:[-75,100]},tetherPull:{beam:.12,from:1.05},quake:{over:[140,-60]},bullCharge:`thrust`,tripleCleave:{side:1,pitch:[26,-12]},crusher:{over:[140,-52]},riftWave:{over:[-70,60]}},ww={quake:`around`,crusher:`tip`,riftWave:`line`},Tw=.05,Ew=1.9,eT=.085,tT=.2,nT=new X(1,.62,.26),rT=new X(.35,.95,1),iT=new X(.3,.29,.29),aT=new X(.42,.42,.44),oT=new X(4.5,1.3,.35),sT=new X(1,.66,.24),cT=new X(1.5,.95,.3),lT=class{rig;figureOf;group=new ug;impact=0;sparks=new mw(900,null);smoke=new mw(320,nC());debris=new hw(80);slashes=[];rings=[];shapes=new Map;ringShape=new py(2,2).rotateX(-Math.PI/2);burstShape=new py(2,2);swung=new Map;struck=new Set;airborne=new Set;shots=[];gunAt=new J;gunToward=new J;flash=new p4(0xffffff,0,9,1.6);ventClock=0;constructor(e,t){this.rig=e,this.figureOf=t,this.group.add(this.sparks.mesh,this.smoke.mesh,this.debris.mesh,this.flash);for(let e=0;e<70;e++)this.ember(!0)}reset(){for(let{mesh:e}of[...this.slashes,...this.rings])this.remove(e);this.slashes=[],this.rings=[],this.shots=[],this.swung.clear(),this.struck.clear();for(let e of[...this.shapes.values()].flat())e.dispose();this.shapes.clear(),this.airborne.clear(),this.debris.clear(),this.impact=0,this.flash.intensity=0}consume(e){for(let t of e.events)this.onEvent(e,t);for(let t of e.fighters){this.swing(t),Et(t)===`active`&&!this.struck.has(t.id)&&this.strike(t);let e=t.z>0;e&&!this.airborne.has(t.id)?(this.airborne.add(t.id),this.dust(t.x,t.y,9,2.6)):e||this.airborne.delete(t.id)}}onEvent(e,t){let n=t=>e.fighters.find(e=>e.id===t);switch(t.type){case`action`:this.swung.delete(t.id),this.struck.delete(t.id),t.action===`dodge`&&this.boostBurst(n(t.id));break;case`hit`:{let e=n(t.targetId),r=t.attackerId===null?null:n(t.attackerId),i=t.damage>=16,a=this.contact(e,r);this.spray(a,r?Math.atan2(e.y-r.y,e.x-r.x):0,i?46:22,i?10:7.5,nT),this.lightUp(a,nT,i?26:13),this.figureOf(e.id)?.hitFlash(new X(1,.72,.5),i?.24:.14),this.rig.kick(i?.62:.3),this.impact=Math.max(this.impact,i?.8:.25),i&&(this.figureOf(e.id)?.metal&&this.debris.burst(a,7,3.2),this.puffs(a,3,.5,iT,.3));break}case`reaction`:{let e=n(t.targetId);if(t.reaction===`launch`&&(this.ring(e.x,.03,e.y,2.3,.35,nT),this.dust(e.x,e.y,16,3.6)),t.reaction===`guardBreak`){let t=this.contact(e,null);this.spray(t,e.facing,70,8,rT,Math.PI),this.lightUp(t,rT,40),this.ring(e.x,.9,e.y,2,.3,rT),this.rig.kick(.8),this.impact=1}break}case`block`:{let[e,r]=[n(t.targetId),n(t.attackerId)],i=this.contact(e,r,.6);this.figureOf(e.id)?.shieldFlash(),this.spray(i,e.facing,16,6,rT),this.lightUp(i,rT,12),this.rig.kick(.22);break}case`parry`:{let[e,r]=[n(t.targetId),n(t.attackerId)],i=this.contact(e,r,.7);this.figureOf(e.id)?.shieldFlash(),this.spray(i,e.facing,t.justGuard?60:34,9,rT,1.5),this.ring(i.x,i.y,i.z,t.justGuard?2.4:1.6,.32,rT),this.lightUp(i,rT,t.justGuard?44:26),this.rig.kick(.5),this.impact=Math.max(this.impact,.7);break}case`clash`:{let[e,r]=[n(t.ids[0]),n(t.ids[1])],i=new J((e.x+r.x)/2,(e.z+r.z)/2+1.05,(e.y+r.y)/2);this.spray(i,0,80,10,nT,Math.PI),this.ring(i.x,i.y,i.z,2.2,.3,nT),this.lightUp(i,nT,46),this.rig.kick(.7),this.impact=1;break}case`land`:{let e=n(t.id),r=e.status.kind===`slammed`||e.status.kind===`action`&&e.status.action===`airSlam`;this.dust(e.x,e.y,r?26:8,r?5.5:2.2),r?(this.ring(e.x,.03,e.y,3.6,.45,nT),this.spray(new J(e.x,.1,e.y),0,40,7,nT,Math.PI),this.debris.burst(new J(e.x,.1,e.y),18,4.2),this.lightUp(new J(e.x,.5,e.y),nT,30),this.rig.kick(.95),this.impact=1):wt(e)&&this.rig.kick(.35)}}}contact(e,t,n=.75){let r=new J(e.x,e.z+B(e).height*.58,e.y);if(t){let i=Math.atan2(t.y-e.y,t.x-e.x),a=B(e).radius*n;r.x+=Math.cos(i)*a,r.z+=Math.sin(i)*a}return r}spray(e,t,n,r,i,a=.75){for(let o=0;o<n;o++){let n=t+(Math.random()+Math.random()-1)*a,o=r*(.25+Math.random()*.95);this.sparks.emit({x:e.x,y:e.y,z:e.z,vx:Math.cos(n)*o,vy:(Math.random()*.95-.2)*r*.7,vz:Math.sin(n)*o,size:.03+Math.random()*.03,life:.18+Math.random()*.5,gravity:15,drag:2.2,color:i.clone().lerp(new X(1,1,1),Math.random()*.5).multiplyScalar(3.4),streak:.045,bounce:!0})}for(let t=0;t<2;t++)this.sparks.emit({x:e.x,y:e.y,z:e.z,size:.28+t*.3,grow:3,life:.07+t*.03,color:i.clone().multiplyScalar(1.3/(t+1))})}lightUp(e,t,n){this.flash.position.copy(e).y+=.3,this.flash.color.copy(t),this.flash.intensity=Math.max(this.flash.intensity,n)}dust(e,t,n,r){for(let i=0;i<n;i++){let a=i/n*Math.PI*2+Math.random()*.5,o=r*(.6+Math.random()*.6);this.smoke.emit({x:e+Math.cos(a)*.25,y:.12,z:t+Math.sin(a)*.25,vx:Math.cos(a)*o,vy:.35+Math.random()*.5,vz:Math.sin(a)*o,size:.4+Math.random()*.3,grow:1.1,life:.5+Math.random()*.5,drag:4.5,color:iT,alpha:.3})}}puffs(e,t,n,r,i){for(let a=0;a<t;a++)this.smoke.emit({x:e.x,y:e.y,z:e.z,vx:(Math.random()-.5)*2,vy:.4+Math.random(),vz:(Math.random()-.5)*2,size:n,grow:1.6,life:.5+Math.random()*.4,drag:2,color:r,alpha:i})}boostBurst(e){let t=(e.status.kind===`action`?e.status.heading:null)??e.facing,n=this.figureOf(e.id)?.light??rT,r=t+Math.PI;for(let t=0;t<26;t++){let t=r+(Math.random()-.5)*.7,i=4+Math.random()*8;this.sparks.emit({x:e.x,y:e.z+.5+Math.random()*.8,z:e.y,vx:Math.cos(t)*i,vy:Math.random()-.6,vz:Math.sin(t)*i,size:.05,life:.12+Math.random()*.2,drag:3,color:n.clone().multiplyScalar(4),streak:.07})}for(let t=0;t<7;t++)this.smoke.emit({x:e.x,y:.3,z:e.y,vx:Math.cos(r)*3+(Math.random()-.5)*2,vy:.5,vz:Math.sin(r)*3+(Math.random()-.5)*2,size:.45,grow:1.5,life:.5+Math.random()*.3,drag:4,color:iT,alpha:.26})}ring(e,t,n,r,i,a){let o=new y0(this.ringShape,_S());o.material.uniforms.tint.value.copy(a),o.position.set(e,t,n),o.scale.setScalar(r),o.renderOrder=5,this.group.add(o),this.rings.push({mesh:o,age:0,life:i})}swing(e){if(e.status.kind!==`action`)return;let{action:t,data:n,time:r}=e.status,{hit:i,startup:a,active:o}=n,s=Cw[t],c=this.swung.get(e.id)??0,l=typeof s==`object`&&`beam`in s,u=a-(l?0:Tw)+c*(i?.rehit??0);if(!i||!s||r<u-1e-6||c>0&&(!i.rehit||u>=a+o-Tw-1e-6))return;this.swung.set(e.id,c+1);let d=this.shapes.get(i);d||this.shapes.set(i,d=[dT(i,s),dT(i,uT(s))]);let f=new y0(d[i.angle<360?c%2:0],l?gS():fS());if(f.material.uniforms.tint.value.copy(this.figureOf(e.id)?.light??nT),f.material.uniforms.seed.value=Math.random()*50,f.renderOrder=5,f.frustumCulled=!1,this.group.add(f),this.slashes.push({mesh:f,owner:e.id,use:e.status,hold:n.untilLanding,strength:i.rehit?.55:1,age:0}),t===`cannonShot`){let t=this.figureOf(e.id)?.muzzle(new J)??new J(e.x,1.45,e.y),n=this.figureOf(e.id)?.light??nT;this.spray(t,e.facing,34,11,n,.3),this.lightUp(t,n,34),this.puffs(t,5,.4,aT,.3),this.rig.kick(.4)}}shoot(e){let t=this.gunAt,n=this.gunToward;if(!this.figureOf(e)?.barrel(t,n))return;let r=new y0(this.burstShape,Sw());r.material.uniforms.tint.value.copy(sT),r.position.copy(t).addScaledVector(n,.12),r.quaternion.copy(this.rig.camera.quaternion),r.scale.setScalar(.62),r.renderOrder=6,this.group.add(r),this.rings.push({mesh:r,age:0,life:.1,gunOf:e});for(let e=0;e<14;e++){let e=9+Math.random()*14;this.sparks.emit({x:t.x,y:t.y,z:t.z,vx:n.x*e+(Math.random()-.5)*3,vy:n.y*e+(Math.random()-.5)*3,vz:n.z*e+(Math.random()-.5)*3,size:.03,life:.07+Math.random()*.1,drag:4,color:sT.clone().multiplyScalar(4),streak:.05})}this.sparks.emit({x:t.x-n.x*.5,y:t.y-n.y*.5+.1,z:t.z-n.z*.5,vx:-n.z*1.6,vy:2.6,vz:n.x*1.6,size:.035,life:.9,gravity:12,color:cT,streak:.02,bounce:!0}),this.lightUp(t,sT,9)}strike(e){if(this.struck.add(e.id),e.status.kind!==`action`)return;let{hit:t}=e.status.data,n=Cw[e.status.action];t&&n&&!(typeof n==`object`&&`beam`in n)&&this.shots.push(e.id);let r=ww[e.status.action];if(!t||!r)return;let[i,a]=[Math.cos(e.facing),Math.sin(e.facing)],o=(t,n=0)=>new J(e.x+i*t-a*n,.08,e.y+a*t+i*n);if(r===`around`)this.ring(e.x,.03,e.y,t.radius*1.15,.5,nT),this.ring(e.x,.05,e.y,t.radius*.7,.35,nT),this.dust(e.x,e.y,34,t.radius*2.4),this.debris.burst(o(.8),20,4.4),this.spray(o(.8),0,50,8,nT,Math.PI);else if(r===`tip`){let n=o(t.offset+t.radius*.7);this.ring(n.x,.03,n.z,1.7,.35,nT),this.dust(n.x,n.z,18,3.4),this.debris.burst(n,16,3.8),this.spray(n,e.facing,44,9,nT,.9)}else{let n=Math.ceil(t.radius/.55);for(let r=1;r<=n;r++){let i=t.offset+t.radius*r/n,a=o(i,(Math.random()-.5)*2*i*Math.tan(t.angle/2*ft));this.spray(a,e.facing,12,6.5,nT,.8),this.puffs(a,2,.45,iT,.4),r%2&&this.debris.burst(a,3,3.2)}}this.lightUp(o(1),nT,30),this.rig.kick(r===`around`?.9:.7),this.impact=Math.max(this.impact,.6)}ember(e=!1){this.sparks.emit({x:-4+Math.random()*28,y:e?Math.random()*3:-.5,z:-4+Math.random()*20,vx:.5+Math.random()*.8,vy:.3+Math.random()*.45,vz:.15+Math.random()*.5,size:.018+Math.random()*.026,life:4+Math.random()*4,color:oT,alpha:.4+Math.random()*.5,streak:.03})}update(e,t,n){for(let r of this.slashes){let i=t.fighters.find(e=>e.id===r.owner),a=n(r.owner),o=i?.status===r.use;r.age+=i&&i.hitstop>1e-6?e*.45:e,o&&r.hold&&i&&i.z>0&&(r.age=Math.min(r.age,eT*1.3)),a&&o&&(r.mesh.position.set(a.x,a.z+1.02,a.y),r.mesh.rotation.y=Math.PI/2-a.facing);let{uniforms:s}=r.mesh.material,c=r.age/eT;s.head.value=c<1?.12+.88*c:1+(c-1)*.12,s.fade.value=r.strength*(c<1?1:Math.max(0,1-(r.age-eT)/tT)**1.5),r.age>=.28500000000000003&&this.remove(r.mesh)}this.slashes=this.slashes.filter(e=>e.age<.28500000000000003);for(let e of this.shots)this.shoot(e);this.shots=[];for(let t of this.rings)t.age+=e,t.gunOf!==void 0&&this.figureOf(t.gunOf)?.barrel(this.gunAt,this.gunToward)&&t.mesh.position.copy(this.gunAt).addScaledVector(this.gunToward,.12),t.mesh.material.uniforms.age.value=Math.min(1,t.age/t.life),t.age>=t.life&&this.remove(t.mesh);this.rings=this.rings.filter(e=>e.age<e.life),this.ambient(e,t),this.sparks.update(e),this.smoke.update(e),this.debris.update(e),this.flash.intensity*=Math.exp(-16*e),this.impact*=Math.exp(-11*e)}ambient(e,t){if(!(e<=0)){Math.random()<e*11&&this.ember(),this.ventClock+=e;for(let[t,[n,r,i]]of uC.entries())!(Math.sin(this.ventClock*.9+t*2.1)>-.2)||Math.random()>e*13||this.smoke.emit({x:n+Math.random()*.3,y:i,z:r+Math.random()*.3,vx:.5+Math.random()*.5,vy:1.5+Math.random(),vz:.2,size:.35,grow:.9,life:1.6+Math.random(),drag:.7,color:aT,alpha:.16});for(let n of t.fighters){(n.status.kind===`hitstun`||n.status.kind===`guardBroken`||n.status.kind===`flinch`)&&Math.random()<e*26&&this.crackle(n);let t=Math.hypot(n.vx,n.vy);if(n.z>0||t<3.5||n.def===`dummy`||n.def===`heavyDummy`||Math.random()>e*34)continue;let r=Math.atan2(n.vy,n.vx)+Math.PI+(Math.random()-.5)*.7;if(this.smoke.emit({x:n.x+Math.cos(r)*.3,y:.1,z:n.y+Math.sin(r)*.3,vx:Math.cos(r)*1.6,vy:.25,vz:Math.sin(r)*1.6,size:.25,grow:.9,life:.45,drag:3,color:iT,alpha:.2}),Math.random()<.5){let e=2+Math.random()*3;this.sparks.emit({x:n.x,y:.05,z:n.y,vx:Math.cos(r)*e,vy:.6+Math.random()*1.4,vz:Math.sin(r)*e,size:.025,life:.3,gravity:12,color:oT,streak:.04,bounce:!0})}}}}crackle(e){let t=e.status.kind===`guardBroken`?rT:nT,n=Math.random()*Math.PI*2;for(let r=0;r<4;r++)this.sparks.emit({x:e.x+Math.cos(n)*.3,y:e.z+.5+Math.random()*1.1,z:e.y+Math.sin(n)*.3,vx:Math.cos(n+r*.2)*2.4,vy:1+Math.random()*2,vz:Math.sin(n+r*.2)*2.4,size:.022,life:.28,gravity:11,color:t.clone().multiplyScalar(5),streak:.05})}remove(e){e.removeFromParent(),e.material.dispose()}};function uT(e){return typeof e==`object`&&`side`in e?{side:e.side===1?-1:1,pitch:e.pitch}:e}function dT(e,t){let n=[],r=[],i=[],a=e=>{let t=n.length/3;for(let a=0;a<=40;a++)for(let o=0;o<=6;o++){let[s,c]=[a/40,o/6];if(n.push(...e(s,c)),r.push(s,c),a===40||o===6)continue;let l=t+a*7+o;i.push(l,l+6+1,l+1,l+1,l+6+1,l+6+2)}};if(t===`thrust`)for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])a((r,i)=>{let a=.34*(1-i)*Math.sin(Math.min(1,r*1.15)*Math.PI)**.6;return[t*a,n*a-.05,-2.6+r*(2.9+e.radius+e.offset)]});else if(`beam`in t)for(let[n,r]of[[1,0],[0,1]])a((i,a)=>{let o=(a-.5)*2*t.beam;return[n*o,t.from-1.02+r*o,.5+i*(e.offset+e.radius-.5)]});else{let n=`side`in t,r=n?e.radius:Math.min(e.radius,Ew),i=r*.38;a((a,o)=>{let s=n?t.side*(e.angle/2+28-a*(e.angle+42))*ft:0,c=n?t.pitch:t.over,l=(c[0]+(c[1]-c[0])*a)*ft,u=i+(r-i)*o;return[-Math.sin(s)*Math.cos(l)*u,Math.sin(l)*u,Math.cos(s)*Math.cos(l)*u]})}let o=new g1;return o.setAttribute(`position`,new n1(n,3)),o.setAttribute(`uv`,new n1(r,2)),o.setIndex(i),o.computeVertexNormals(),o}var fT={tumble:0,roll:0,spin:0,lean:8,twist:16,nod:-4,rYaw:30,rPitch:-58,rBend:30,lYaw:6,lPitch:-30,lBend:66,rHip:-16,rKnee:34,lHip:30,lKnee:42,splay:10,blade:0,boost:0,shield:0,prone:0},pT={...fT,lean:10,twist:6,nod:-6,rYaw:34,rPitch:-64,rBend:18,lYaw:28,lPitch:-62,lBend:40,rHip:-8,rKnee:26,lHip:24,lKnee:34,splay:15},mT={lHip:46,lKnee:48,rHip:-38,rKnee:26},hT={lHip:62,lKnee:88,rHip:18,rKnee:74},gT={L1:{wind:{twist:52,rYaw:66,rPitch:14,rBend:70,lean:6,blade:1,boost:.6},hit:{...mT,twist:-46,rYaw:-42,rPitch:-8,rBend:6,lean:20,lYaw:50,lPitch:-40,blade:1,boost:.9}},L2:{wind:{...mT,twist:-58,rYaw:-58,rPitch:10,rBend:66,lean:12,blade:1,boost:.5},hit:{rHip:40,rKnee:44,lHip:-34,lKnee:26,twist:46,rYaw:62,rPitch:2,rBend:4,lean:14,lYaw:40,blade:1,boost:.9}},L3:{wind:{twist:78,rYaw:60,rPitch:62,rBend:46,lean:-10,lYaw:-10,lPitch:10,blade:1,boost:.5},hit:{...mT,lHip:60,lKnee:74,twist:-64,rYaw:-36,rPitch:-38,rBend:2,lean:40,lYaw:60,lPitch:-20,blade:1,boost:1}},launcher:{wind:{lHip:62,lKnee:96,rHip:6,rKnee:78,twist:40,rYaw:34,rPitch:-78,rBend:8,lean:34,blade:1,boost:.4},hit:{lHip:12,lKnee:14,rHip:-22,rKnee:18,twist:-22,rYaw:-4,rPitch:88,rBend:2,lean:-18,nod:-22,blade:1,boost:1}},lunge:{wind:{twist:56,rYaw:40,rPitch:4,rBend:122,lean:22,tumble:10,lYaw:-6,lPitch:0,lBend:14,blade:1,boost:.7},hit:{lHip:-8,lKnee:36,rHip:-34,rKnee:30,twist:-52,rYaw:46,rPitch:8,rBend:0,lean:26,tumble:30,lYaw:70,lPitch:-50,blade:1,boost:1}},guardBreak:{wind:{twist:24,rYaw:8,rPitch:128,rBend:36,lYaw:0,lPitch:96,lBend:50,lean:-24,nod:14,blade:1,boost:.3},hit:{lHip:70,lKnee:88,rHip:-26,rKnee:46,twist:-20,rYaw:-6,rPitch:-44,rBend:0,lYaw:46,lPitch:-66,lean:52,blade:1,boost:1}},A1:{wind:{...hT,twist:52,rYaw:66,rPitch:28,rBend:62,blade:1,boost:.7},hit:{...hT,twist:-50,rYaw:-46,rPitch:-14,rBend:4,lean:22,tumble:10,blade:1,boost:.8}},A2:{wind:{...hT,twist:-58,rYaw:-58,rPitch:-8,rBend:60,blade:1,boost:.7},hit:{...hT,twist:52,rYaw:64,rPitch:18,rBend:4,lean:10,blade:1,boost:.8}},A3:{wind:{...hT,twist:80,rYaw:60,rPitch:54,rBend:40,lean:-14,blade:1,boost:.8},hit:{lHip:20,lKnee:50,rHip:-30,rKnee:60,twist:-70,rYaw:-40,rPitch:-22,rBend:0,lean:34,tumble:14,blade:1,boost:1}},airSlam:{wind:{...hT,twist:16,rYaw:8,rPitch:130,rBend:30,lPitch:100,lBend:40,lean:-28,blade:1,boost:1},hit:{lHip:34,lKnee:66,rHip:-12,rKnee:58,twist:-8,rYaw:4,rPitch:-58,rBend:0,lYaw:40,lPitch:30,lean:40,tumble:24,blade:1,boost:1}},parry:{wind:{twist:-20,lYaw:50,lPitch:-10,lBend:80,shield:.4},hit:{twist:38,lYaw:-14,lPitch:14,lBend:30,lean:14,lHip:42,lKnee:48,shield:1,boost:.4}},swing:{wind:{twist:64,rYaw:74,rPitch:30,rBend:34,lean:-4,lHip:36,lKnee:40,rHip:-20,rKnee:34,blade:1},hit:{...mT,twist:-54,rYaw:-46,rPitch:-10,rBend:0,lean:26,blade:1}},bigSwing:{wind:{...mT,twist:-70,rYaw:-62,rPitch:34,rBend:44,lean:4,lYaw:50,blade:1},hit:{rHip:46,rKnee:50,lHip:-34,lKnee:28,twist:62,rYaw:70,rPitch:-8,rBend:0,lean:22,blade:1}},cannonShot:{wind:{lHip:66,lKnee:92,rHip:-30,rKnee:66,lean:16,twist:-12,nod:-10,rYaw:34,rPitch:-66,rBend:60,lYaw:14,lPitch:-46,lBend:70,splay:16,boost:.3},hit:{lHip:58,lKnee:88,rHip:-38,rKnee:58,lean:-26,twist:34,nod:8,rYaw:58,rPitch:-26,rBend:40,lYaw:34,lPitch:-10,lBend:60,splay:16,boost:1}},spinCutter:{wind:{twist:70,rYaw:84,rPitch:4,rBend:40,lean:12,lHip:44,lKnee:66,rHip:4,rKnee:60,blade:1,boost:.6},hit:{twist:-20,rYaw:84,rPitch:0,rBend:0,lYaw:80,lPitch:-6,lBend:6,lean:14,lHip:26,lKnee:54,rHip:14,rKnee:50,blade:1,boost:1},turns:3},risingDrive:{wind:{lHip:70,lKnee:104,rHip:-14,rKnee:88,twist:58,rYaw:20,rPitch:-96,rBend:10,lean:40,tumble:12,blade:1,boost:.8},hit:{lHip:48,lKnee:60,rHip:-30,rKnee:24,twist:-34,rYaw:-8,rPitch:78,rBend:0,lean:6,tumble:16,nod:-26,blade:1,boost:1}},shieldBash:{wind:{twist:-46,lYaw:44,lPitch:0,lBend:96,lean:6,rYaw:50,rPitch:-40,lHip:24,lKnee:60,rHip:-10,rKnee:60,shield:.6,boost:.5},hit:{...mT,twist:60,lYaw:-24,lPitch:10,lBend:0,lean:24,rYaw:70,rPitch:-56,shield:1,boost:1}},tetherPull:{wind:{twist:-34,lYaw:20,lPitch:8,lBend:110,lean:8,lHip:40,lKnee:60,rHip:-24,rKnee:46,boost:.3},hit:{...mT,twist:44,lYaw:-8,lPitch:6,lBend:0,lean:22,rYaw:60,rPitch:-50,boost:.6}},quake:{wind:{twist:10,rYaw:4,rPitch:150,rBend:40,lYaw:4,lPitch:142,lBend:40,lean:-30,nod:-20,lHip:30,lKnee:34,rHip:4,rKnee:30,splay:22,blade:1},hit:{twist:-6,rYaw:-4,rPitch:-66,rBend:0,lYaw:-4,lPitch:-62,lBend:10,lean:60,nod:-30,lHip:78,lKnee:104,rHip:30,rKnee:100,splay:24,blade:1}},bullCharge:{wind:{twist:-30,lean:40,nod:-34,rYaw:62,rPitch:-40,rBend:50,lYaw:20,lPitch:-10,lBend:110,lHip:74,lKnee:96,rHip:-34,rKnee:60,blade:.9,boost:.5},hit:{twist:30,lean:46,tumble:14,nod:-44,rYaw:78,rPitch:-20,rBend:30,lYaw:8,lPitch:4,lBend:120,lHip:34,lKnee:60,rHip:-40,rKnee:34,blade:1,boost:1}},tripleCleave:{wind:{twist:68,rYaw:78,rPitch:26,rBend:40,lean:0,lHip:34,lKnee:40,rHip:-20,rKnee:34,blade:1},hit:{...mT,twist:-58,rYaw:-50,rPitch:-8,rBend:0,lean:24,blade:1},back:{rHip:44,rKnee:48,lHip:-34,lKnee:28,twist:60,rYaw:72,rPitch:6,rBend:0,lean:20,blade:1}},crusher:{wind:{twist:30,rYaw:10,rPitch:142,rBend:50,lYaw:0,lPitch:120,lBend:60,lean:-32,nod:8,lHip:-10,lKnee:26,rHip:24,rKnee:40,blade:1},hit:{...mT,lHip:70,lKnee:82,twist:-14,rYaw:-2,rPitch:-52,rBend:0,lYaw:6,lPitch:-48,lBend:10,lean:54,blade:1}},riftWave:{wind:{twist:76,rYaw:64,rPitch:-84,rBend:20,lean:26,lYaw:20,lPitch:-20,lHip:60,lKnee:80,rHip:-20,rKnee:60,blade:1},hit:{...mT,twist:-40,rYaw:-20,rPitch:40,rBend:0,lean:4,nod:-10,blade:1}}};gT.heavySwing=gT.bigSwing;var _T=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function vT(e,t,n){let r={...e};for(let e of Object.keys(r))r[e]+=(t[e]-r[e])*n;return r.spin=t.spin,r}function yT(e){return e.def===`player`||e.def===`partner`?fT:pT}function bT(e,t){let n=yT(e),r=n===fT,i=e.z>0||e.vz>0,a=(e,n=0)=>Math.sin(t.time*e+n);switch(e.status.kind){case`action`:return{pose:CT(e,e.status.action,e.status.data,e.status.time+t.ahead,n),rate:42};case`guard`:return{pose:{...n,twist:34,lean:14,lYaw:-10,lPitch:4,lBend:58,rYaw:40,rPitch:-50,rBend:60,lHip:40,lKnee:58,rHip:-20,rKnee:46,shield:1},rate:32};case`hitstun`:return{pose:{...n,lean:-20,nod:-24,twist:30,rYaw:70,rPitch:-30,lYaw:64,lPitch:-24,lBend:30,rHip:-34,rKnee:22,lHip:12,lKnee:40},rate:40};case`flinch`:return{pose:{...n,lean:34+a(9)*3,nod:28,twist:-14,rYaw:20,rPitch:-86,rBend:6,lYaw:14,lPitch:-84,lBend:20,lHip:58,lKnee:88,rHip:-10,rKnee:62},rate:22};case`guardBroken`:return{pose:{...n,lean:-12+a(7)*5,nod:26,roll:a(5)*3,twist:a(6)*8,rYaw:66,rPitch:-66,rBend:4,lYaw:74,lPitch:-52,lBend:4,lHip:34,lKnee:66,rHip:-6,rKnee:58},rate:24};case`repelled`:return{pose:{...n,lean:-26,nod:-10,twist:66,rYaw:96,rPitch:40,rBend:24,lYaw:40,lPitch:-40,rHip:-44,rKnee:24,lHip:18,lKnee:16},rate:34};case`knockback`:return{pose:{...n,tumble:-14,lean:16,nod:6,twist:10,rYaw:50,rPitch:-10,lYaw:54,lPitch:-6,lBend:34,lHip:44,lKnee:34,rHip:22,rKnee:50},rate:30};case`juggled`:return{pose:{...n,tumble:-62-16*_T(t.since*2),roll:a(3)*8,lean:-24,nod:-30,twist:a(4)*14,rYaw:76,rPitch:24+a(8)*18,rBend:18,lYaw:76,lPitch:20+a(8,2)*18,lBend:22,rHip:24+a(7)*14,rKnee:46,lHip:38+a(7,2)*14,lKnee:58},rate:18};case`knockedAway`:return{pose:{...n,tumble:-78,lean:26,nod:24,rYaw:20,rPitch:34,rBend:8,lYaw:20,lPitch:40,lBend:8,rHip:44,rKnee:20,lHip:58,lKnee:26},rate:26};case`slammed`:return{pose:{...n,tumble:e.status.bounced?-74:-118,lean:-30,nod:-30,rYaw:80,rPitch:60,rBend:6,lYaw:80,lPitch:60,lBend:6,rHip:50,rKnee:30,lHip:66,lKnee:40,prone:e.status.bounced?.6:0},rate:34};case`knockedDown`:{let t=1-_T(e.status.left/.35);return{pose:vT({...n,tumble:-86,lean:0,nod:-6,twist:0,rYaw:78,rPitch:-20,rBend:20,lYaw:70,lPitch:-30,lBend:30,rHip:26,rKnee:50,lHip:6,lKnee:12,splay:18,prone:1},{...n,lean:40,nod:10,lHip:74,lKnee:110,rHip:10,rKnee:92},t),rate:20}}case`free`:if(i){let t=_T(e.vz/6+.5);return{pose:vT({...n,lean:12,tumble:4,rYaw:60,rPitch:-20,lYaw:56,lPitch:-14,lBend:40,lHip:34,lKnee:62,rHip:-6,rKnee:48,boost:.25},{...n,lean:-4,tumble:6,rYaw:28,rPitch:-74,lYaw:22,lPitch:-70,lBend:26,lHip:12,lKnee:34,rHip:-22,rKnee:26,boost:1},t),rate:16}}return r?xT(e,n,a):ST(e,n,t,a)}}function xT(e,t,n){let r=Math.min(1,Math.hypot(e.vx,e.vy)/6),i={...t,tumble:13,lean:11,nod:-18,twist:12,rYaw:44,rPitch:-80,rBend:24,lYaw:26,lPitch:-62,lBend:52,lHip:20,lKnee:46,rHip:-22,rKnee:40,splay:8,boost:1,roll:n(6)*1.5};return{pose:vT({...t,lean:t.lean+n(1.7)*1.4,rPitch:t.rPitch+n(1.7,1)*2,lKnee:t.lKnee+n(1.7)*2},i,_T(r*1.4)),rate:13}}function ST(e,t,n,r){let i=Math.min(1,Math.hypot(e.vx,e.vy)/2),a=Math.sin(n.stride*4.2),o=Math.cos(n.stride*4.2),s={...t,lean:14,twist:a*12,roll:o*2.5,rHip:a*30+8,rKnee:22+Math.max(0,o)*44,lHip:-a*30+8,lKnee:22+Math.max(0,-o)*44,rPitch:-66+a*10,lPitch:-62-a*10};return{pose:vT({...t,lean:t.lean+r(1.3)*1.6,rPitch:t.rPitch+r(1.3,1)*2},s,i),rate:16}}function CT(e,t,{startup:n,active:r,recovery:i,hit:a},o,s){if(t===`dodge`){let t=(e.status.kind===`action`?e.status.heading??e.facing:e.facing)-e.facing;return{...s,tumble:Math.cos(t)*34,roll:-Math.sin(t)*30,lean:Math.cos(t)*14,nod:-20,lHip:30,lKnee:80,rHip:2,rKnee:70,rYaw:40,rPitch:-84,lYaw:34,lPitch:-80,boost:1}}let c=gT[t];if(!c)return s;let l={...s,...c.wind},u={...s,...c.hit},d=n-Math.min(.03,n*.3);if(o<d)return vT(s,l,_T(o/(d*.7)));let f=c.back&&a?.rehit?Math.ceil(r/a.rehit-1e-6):1,p=f>1?Math.min(f-1,Math.floor((o-d)/a.rehit)):0,m=e=>e<0?l:e%2==0?u:{...s,...c.back},h=(o-d-p*(a?.rehit??0))/(Math.min(r,.07)+.03);if(h<1||o<n+r){let e=vT(m(p-1),m(p),1-(1-Math.min(1,h))**2);return c.turns&&(e.spin=-360*c.turns*Math.min(1,Math.max(0,(o-d)/(n+r-d)))),e}let g=i>0?(o-n-r)/i:1;return vT(m(f-1),s,_T((g-.35)/.65))}var wT=class{bones;telegraphs;root=new ug;light;glare=0;metal=!0;body=new ug;torso=new ug;head=new ug;pads=[new ug,new ug];arms;legs;grip=new ug;clock=0;pose=null;stride=0;statusKey=``;since=0;flash=0;flashColor=new X;struck=0;constructor(e,t,n,r){this.bones=e,this.telegraphs=r,this.light=new X(t),this.root.scale.setScalar(n),this.root.add(this.body),this.torso.position.y=e.chest,this.body.add(this.torso),this.head.position.set(0,...e.neck),this.torso.add(this.head),this.arms=[-1,1].map((t,n)=>{let r=this.pads[n];r.position.set(t*e.shoulder[0],e.shoulder[1],0);let i=new ug;i.position.copy(r.position);let a=new ug;return a.position.y=-e.upperArm,i.add(a),this.torso.add(r,i),{root:i,joint:a}}),this.grip.position.y=-e.hand,this.arms[0].joint.add(this.grip),this.legs=[-1,1].map(t=>{let n=new ug;n.position.set(t*e.hip[0],e.hip[1],0);let r=new ug;r.position.y=-e.thigh;let i=new ug;return i.position.y=-e.shin,r.add(i),n.add(r),this.body.add(n),{root:n,joint:r,ankle:i}})}hitFlash(e,t){this.flash=Math.max(this.flash,t),this.flashColor.copy(e)}shieldFlash(){this.struck=1}reset(){this.pose=null}barrel(e,t){return!1}update(e,t,n,r){this.clock+=r,this.stride+=Math.hypot(e.vx,e.vy)*r;let i=e.status.kind===`action`?e.status.action:e.status.kind;this.since=i===this.statusKey?this.since+r:0,this.statusKey=i;let a=e.hitstop>dt,{pose:o,rate:s}=bT(e,{stride:this.stride,time:this.clock,since:this.since,ahead:a?0:n});this.pose=this.pose?vT(this.pose,o,1-Math.exp(-s*r)):{...yT(e),...o},this.apply(this.pose,e.z>0);let c=e.status.kind!==`action`&&e.status.kind!==`free`&&e.status.kind!==`guard`,l=a&&c?.035:0,u=e=>Math.sin(this.clock*900+performance.now()*.09*e)*l;this.root.position.set(t.x+u(1),t.z,t.y+u(1.7)),this.root.rotation.y=Math.PI/2-t.facing,this.shade(this.pose,e,r),this.animate(this.pose,e,r)}apply(e,t){let{thigh:n,shin:r,foot:i}=this.bones,a=(e,t)=>n*Math.cos(e*ft)+r*Math.cos((e-t)*ft)+i,o=Math.max(a(e.rHip,e.rKnee),a(e.lHip,e.lKnee));this.body.position.y=(t?.84:o)*(1-e.prone)+.24*e.prone,this.body.rotation.set(e.tumble*ft,-e.spin*ft,e.roll*ft,`YXZ`),this.torso.rotation.set(e.lean*ft,-e.twist*ft,0,`YXZ`),this.head.rotation.set(e.nod*ft,e.twist*.7*ft,0,`YXZ`),nE(this.arms[0],this.pads[0],-1,e.rYaw,e.rPitch,e.rBend),nE(this.arms[1],this.pads[1],1,e.lYaw,e.lPitch,e.lBend);let s=[[this.legs[0],e.rHip,e.rKnee,-1],[this.legs[1],e.lHip,e.lKnee,1]];for(let[n,r,i,a]of s){n.root.rotation.set(-r*ft,0,a*e.splay*ft),n.joint.rotation.x=i*ft;let o=r-i-(t?-28:e.tumble);n.ankle.rotation.set(o*ft*(1-e.prone),0,-a*e.splay*ft*(1-e.prone))}}shade(e,t,n){this.struck=Math.max(0,this.struck-n*5);let r=t.status.kind===`guard`?Math.max(0,1-t.status.time/.1):0,{uniforms:i}=this.shield.material;i.time.value=this.clock,i.power.value=e.shield,i.flash.value=Math.max(this.struck,r*.8),this.shield.visible=e.shield>.03,this.shield.scale.setScalar(.85+.15*e.shield+this.struck*.05);let a=0;t.status.kind===`action`&&this.telegraphs&&(a=e.blade*.045),tn(t)&&(a=.14),this.glare=Math.min(1,e.blade*.7+e.boost*.35+e.shield*.6),this.flash=Math.max(0,this.flash-n*6);for(let{emissive:e}of this.surfaces)e.copy(this.light).multiplyScalar(a),e.r+=this.flashColor.r*this.flash,e.g+=this.flashColor.g*this.flash,e.b+=this.flashColor.b*this.flash}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{e instanceof y0&&(e.geometry.dispose(),e.material.dispose())})}},TT=new J,ET=new J,eE=new J,tE=new sh;function nE(e,t,n,r,i,a){let o=r*ft*n,s=i*ft;TT.set(Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s)).negate(),ET.set(-Math.sin(o)*Math.sin(s),Math.cos(s),-Math.cos(o)*Math.sin(s)),eE.crossVectors(TT,ET),tE.makeBasis(eE,TT,ET),e.root.quaternion.setFromRotationMatrix(tE),e.root.rotateX(a/2*ft),e.joint.rotation.x=-a*ft;let c=Math.max(0,i+60)/150;t.rotation.set(-c*.35*Math.cos(o),0,n*c*.45)}var rE={player:{paint:4159689,trim:0xd5dbe3,frame:3159357,light:5223679,scale:1.14,bulk:1,head:`visor`,back:`fins`,weapon:`energy`},partner:{paint:0xd9741f,trim:3817287,frame:3422012,light:0xffa53d,scale:1.14,bulk:1.08,head:`mono`,back:`cannon`,weapon:`energy`},dummy:{paint:0xa3262a,trim:2829360,frame:3552047,light:0xff3b2a,scale:1.24,bulk:1.22,head:`brute`,back:`stacks`,weapon:`cleaver`},heavyDummy:{paint:8198946,trim:0xb98a1f,frame:2894634,light:0xff2f5a,scale:1.42,bulk:1.38,head:`brute`,back:`stacks`,weapon:`cleaver`}},iE=({bulk:e})=>({thigh:.4,shin:.44,foot:.1,upperArm:.26,hip:[.13*(.7+.3*e),-.02],shoulder:[.25*(.6+.4*e),.3],chest:.12,neck:[.42,.05],hand:.34}),aE=class extends wT{loadout;surfaces;shield;flames=[];glowMaterial;bladeCore;bladeHalo;flameShader;constructor(e,t){let n=rE[e];super(iE(n),n.light,n.scale,n.weapon===`cleaver`),this.loadout=n;let r=(e,n,r)=>new Ey({color:e,metalness:n,roughness:r,vertexColors:!0,map:t.map,normalMap:t.normalMap,roughnessMap:t.ormMap,normalScale:new q(.8,.8),envMapIntensity:1.5}),i=r(n.paint,.35,.95),a=r(n.trim,.45,.9),o=r(n.frame,.85,.85);this.surfaces=[i,a,o],this.glowMaterial=new t0({color:this.light.clone().multiplyScalar(3.2)});let s={paint:i,trim:a,frame:o,glow:this.glowMaterial};this.bladeCore=new t0({color:this.light.clone().lerp(new X(1,1,1),.65).multiplyScalar(3)}),this.bladeHalo=dS(this.light),this.flameShader=uS(this.light),this.body.add(sE(n).build(s)),this.torso.add(cE(n).build(s)),this.head.add(lE(n).build(s));let c=gE(n);this.torso.add(c.assembly.build(s));for(let e of c.nozzles)this.torso.add(this.addFlame(e,.075,.62));for(let[e,t]of[-1,1].entries()){let r=this.arms[e];this.pads[e].add(uE(n,t).build(s)),r.root.add(dE(n).build(s)),r.joint.add(fE(n,t).build(s));let i=this.legs[e];i.root.add(pE(n).build(s)),i.joint.add(mE(n).build(s),this.addFlame({at:[0,-.2,-.15],turn:[.7,0,0]},.045,.34)),i.ankle.add(hE(n).build(s))}n.weapon===`energy`?this.buildEnergyBlade():this.buildCleaver(s);let l=1.95,u=new my(.86,32,20,Math.PI/2-l/2,l,.85,1.35);this.shield=new y0(u,pS(this.light)),this.shield.position.y=.72,this.shield.renderOrder=4,this.root.add(this.shield)}addFlame(e,t,n){let r=new y0(new ry(t,t*.12,n,14,6,!0).translate(0,-n/2,0),this.flameShader);return r.position.set(...e.at),r.rotation.set(...e.turn),r.renderOrder=3,this.flames.push(r),r}buildEnergyBlade(){let e=new y0(Q(.022,.84,.05,{bevel:.01,bottom:[.3,.2]}).translate(0,-.42,0),this.bladeCore),t=new y0(new ry(.085,.03,.92,14,1,!0).translate(0,-.45,0),this.bladeHalo);t.renderOrder=3,this.grip.add(e,t)}buildCleaver(e){this.grip.add(new oS().add(`frame`,$(.028,.2),{at:[0,-.02,0]}).add(`frame`,Q(.05,.86,.17,{bottom:[.6,.75],shear:[0,-.02]}),{at:[0,-.52,.03]}).add(`trim`,Q(.07,.24,.2,{bevel:.02}),{at:[0,-.2,.02]}).build(e));let t=new y0(Q(.02,.76,.026).translate(0,-.54,.125),this.bladeCore),n=new y0(new ry(.075,.05,.84,12,1,!0).translate(0,-.54,.12),this.bladeHalo);n.renderOrder=3,this.grip.add(t,n)}animate(e,t){let n=.9+.1*Math.sin(this.clock*61);for(let e of[this.flameShader,this.bladeHalo])e.uniforms.time.value=this.clock;this.flameShader.uniforms.power.value=.12+e.boost*.95*n;for(let t of this.flames)t.scale.set(1,.18+e.boost*(.95+.15*Math.sin(this.clock*47)),1);this.bladeHalo.uniforms.power.value=e.blade*n,this.loadout.weapon===`energy`?(this.grip.visible=e.blade>.02,this.grip.scale.set(1,Math.max(.01,e.blade),1)):this.bladeCore.color.copy(this.light).multiplyScalar(.25+e.blade*3.4);let r=t.status.kind===`guardBroken`||t.status.kind===`flinch`||t.status.kind===`knockedDown`?.5+.5*Math.sign(Math.sin(this.clock*38)):1;this.glowMaterial.color.copy(this.light).multiplyScalar(.3+2.9*r)}muzzle(e){return this.torso.localToWorld(e.set(.21,.5,.64))}},oE=Math.PI/2;function sE(e){let t=e.bulk,n=new oS().add(`frame`,Q(.2,.15,.2)).add(`frame`,$(.065,.36),{turn:[0,0,oE]}).add(`frame`,$(.075,.12),{at:[0,.1,0]}).add(`paint`,Q(.12*t,.24,.05,{bottom:[.6,1]}),{at:[0,-.05,.15],turn:[-.18,0,0]}).add(`trim`,Q(.05,.1,.05),{at:[0,0,.18],turn:[-.18,0,0]}).add(`paint`,Q(.17*t,.2,.06,{bottom:[.7,1]}),{at:[0,-.02,-.15],turn:[.25,0,0]});for(let e of[-1,1])n.add(`paint`,Q(.05,.25,.21,{bottom:[1,.62]}),{at:[e*.225*t,-.04,0],turn:[0,0,e*.2]}).add(`trim`,Q(.03,.06,.17),{at:[e*.25*t,.04,0],turn:[0,0,e*.2]});return n}function cE(e){let t=e.bulk,n=new oS().add(`frame`,Q(.24,.14,.2,{top:[1.15,1.1]}),{at:[0,.05,0]}).add(`frame`,$(.055,.6*t),{at:[0,.3,0],turn:[0,0,oE]}).add(`paint`,Q(.4*t,.24,.3,{bevel:.028,bottom:[.7,.76],top:[.84,.72]}),{at:[0,.24,.01]}).add(`paint`,Q(.17,.18,.2,{bevel:.022,top:[.74,.5],shear:[0,-.05]}),{at:[0,.23,.2],turn:[.2,0,0]}).add(`trim`,Q(.2*t,.06,.16),{at:[0,.375,-.02]}).add(`trim`,Q(.09,.05,.14),{at:[0,.13,.2],turn:[.35,0,0]}).add(`glow`,Q(.05,.014,.02),{at:[0,.255,.3],turn:[.2,0,0]});for(let e of[-1,1])n.add(`trim`,Q(.1*t,.11,.07,{top:[.8,1]}),{at:[e*.145*t,.28,.155],turn:[-.1,e*.4,0]}).add(`frame`,Q(.07*t,.016,.03),{at:[e*.15*t,.3,.195],turn:[-.1,e*.4,0]}).add(`frame`,Q(.07*t,.016,.03),{at:[e*.15*t,.265,.197],turn:[-.1,e*.4,0]}).add(`paint`,Q(.05,.16,.2,{top:[1,.7]}),{at:[e*.2*t,.15,0],turn:[0,0,e*-.25]});return n}function lE(e){let t=new oS().add(`frame`,$(.04,.08),{at:[0,-.05,-.01]});if(e.head===`visor`){t.add(`paint`,Q(.13,.11,.18,{top:[.62,.55],shear:[0,-.02]}),{at:[0,.03,0]}).add(`trim`,Q(.08,.05,.1,{bottom:[.6,.7]}),{at:[0,-.03,.06]}).add(`glow`,Q(.105,.02,.02),{at:[0,.012,.087]}).add(`trim`,Q(.02,.05,.16,{top:[1,.4],shear:[0,-.04]}),{at:[0,.095,0]});for(let e of[-1,1])t.add(`trim`,Q(.014,.2,.05,{top:[.6,.3],shear:[0,-.1]}),{at:[e*.078,.1,-.02],turn:[0,0,e*-.16]})}else if(e.head===`mono`)t.add(`paint`,Q(.19,.1,.19,{bevel:.03,top:[.7,.7]}),{at:[0,.03,0]}).add(`frame`,Q(.15,.04,.05),{at:[0,.015,.085]}).add(`glow`,$(.026,.03),{at:[.025,.017,.105],turn:[oE,0,0]}).add(`trim`,Q(.05,.08,.09),{at:[.115,.05,0]}).add(`trim`,Q(.01,.24,.014),{at:[.125,.18,-.03],turn:[-.2,0,0]});else{t.add(`paint`,Q(.18,.1,.22,{top:[.55,.5],shear:[0,-.04]}),{at:[0,.01,.02]}).add(`frame`,Q(.13,.05,.1),{at:[0,-.03,.08]});for(let e of[-1,1])t.add(`glow`,Q(.05,.016,.02),{at:[e*.036,.008,.13],turn:[0,0,e*.3]}).add(`trim`,Q(.03,.17,.05,{top:[.3,.3],shear:[e*.05,.04]}),{at:[e*.1,.08,0],turn:[0,0,e*-.7]})}return t}function uE(e,t){let n=e.bulk,r=t*.07*n,i=new oS().add(`paint`,Q(.19*n,.24*n,.29*n,{bevel:.03,top:[.68,.72],bottom:[1,.9]}),{at:[r,.03,0],turn:[0,0,t*.14]}).add(`trim`,Q(.2*n,.045,.28*n),{at:[r*1.1,-.09*n,0],turn:[0,0,t*.14]}).add(`frame`,Q(.05,.1,.12),{at:[r*.3,-.02,.1*n]}).add(`glow`,Q(.016,.03,.05),{at:[r+t*.092*n,.05,.05],turn:[0,0,t*.3]});return e.head===`brute`?i.add(`trim`,Q(.05,.16,.07,{top:[.2,.3]}),{at:[r+t*.05,.19*n,0],turn:[0,0,t*-.4]}):i.add(`paint`,Q(.05,.14,.24,{top:[1,.6]}),{at:[r+t*.03,.15,-.02],turn:[0,0,t*-.25]}),i}function dE(e){return new oS().add(`frame`,$(.06,.13),{turn:[0,0,oE]}).add(`frame`,Q(.085,.26,.09),{at:[0,-.12,0]}).add(`trim`,Q(.11*e.bulk,.12,.13),{at:[0,-.14,0]})}function fE(e,t){let n=e.bulk,r=new oS().add(`frame`,$(.05,.13),{turn:[0,0,oE]}).add(`paint`,Q(.14*n,.27,.17*n,{bevel:.022,bottom:[.8,.8],top:[.86,.84]}),{at:[0,-.15,0]}).add(`trim`,Q(.05,.2,.1),{at:[t*.07*n,-.14,0]}).add(`frame`,Q(.08,.09,.1),{at:[0,-.31,0]});return t<0?r.add(`frame`,Q(.06,.12,.07),{at:[0,-.31,.06]}).add(`glow`,Q(.02,.05,.02),{at:[0,-.26,.1*n]}):r.add(`paint`,Q(.045,.34,.26,{bevel:.02,bottom:[1,.5],top:[1,.8]}),{at:[.12*n,-.16,0]}).add(`glow`,Q(.02,.18,.02),{at:[.148*n,-.16,0]}),r}function pE(e){return new oS().add(`frame`,Q(.1,.38,.12),{at:[0,-.2,0]}).add(`paint`,Q(.15*e.bulk,.27,.19*e.bulk,{bevel:.024,bottom:[.78,.72]}),{at:[0,-.17,.01]}).add(`trim`,Q(.06,.16,.03),{at:[0,-.18,.1*e.bulk],turn:[.08,0,0]})}function mE(e){let t=e.bulk;return new oS().add(`frame`,$(.062,.16*t),{turn:[0,0,oE]}).add(`paint`,Q(.13*t,.17,.08,{top:[.66,.7]}),{at:[0,.02,.1],turn:[.22,0,0]}).add(`frame`,Q(.09,.36,.1),{at:[0,-.2,0]}).add(`paint`,Q(.18*t,.32,.22*t,{bevel:.026,top:[.7,.66]}),{at:[0,-.24,-.01]}).add(`trim`,Q(.09*t,.27,.05,{top:[.7,1]}),{at:[0,-.23,.115*t],turn:[-.08,0,0]}).add(`frame`,$(.04,.1,10,.05),{at:[0,-.16,-.13*t],turn:[.7,0,0]})}function hE(e){let t=e.bulk;return new oS().add(`frame`,Q(.09,.09,.11),{at:[0,-.01,0]}).add(`paint`,Q(.16*t,.08,.26,{top:[.66,.5],shear:[0,-.04]}),{at:[0,-.058,.07]}).add(`trim`,Q(.1*t,.05,.09,{top:[.8,.5],shear:[0,-.02]}),{at:[0,-.074,.21]}).add(`trim`,Q(.1*t,.06,.1,{top:[.8,.5],shear:[0,.03]}),{at:[0,-.07,-.1]})}function gE(e){let t=e.bulk,n=new oS().add(`frame`,Q(.26*t,.25,.14),{at:[0,.24,-.2]}).add(`trim`,Q(.1,.18,.06),{at:[0,.26,-.28]}),r=[];for(let e of[-1,1]){let i=[.75,0,e*.18];n.add(`paint`,Q(.12*t,.17,.15,{bevel:.022,top:[.8,.6]}),{at:[e*.1*t,.31,-.24],turn:[-.2,0,e*-.1]}).add(`frame`,$(.05,.13,14,.072),{at:[e*.1*t,.14,-.29],turn:i}).add(`glow`,$(.04,.02,14,.056),{at:[e*.1*t,.115,-.313],turn:i}),r.push({at:[e*.11*t,.09,-.335],turn:i})}if(e.back===`fins`)for(let e of[-1,1])n.add(`trim`,Q(.022,.5,.17,{top:[.7,.3],shear:[0,-.2]}),{at:[e*.23,.42,-.26],turn:[-.35,0,e*-.55]}).add(`paint`,Q(.03,.26,.12,{top:[.7,.4],shear:[0,-.1]}),{at:[e*.2,.2,-.3],turn:[-.9,0,e*-.9]}).add(`glow`,Q(.028,.03,.03),{at:[e*.35,.6,-.4],turn:[-.35,0,e*-.55]});else if(e.back===`cannon`){n.add(`frame`,Q(.1,.14,.3),{at:[.21,.48,-.1]}).add(`trim`,Q(.13,.12,.2,{bevel:.02}),{at:[.21,.5,-.16]}).add(`frame`,$(.03,.62),{at:[.21,.5,.26],turn:[oE,0,0]}).add(`trim`,$(.045,.1),{at:[.21,.5,.55],turn:[oE,0,0]}).add(`paint`,Q(.2,.2,.22,{bevel:.024}),{at:[-.22,.48,-.16],turn:[-.25,0,0]});for(let e of[-.05,.05])for(let t of[-.045,.045])n.add(`frame`,$(.034,.03,10),{at:[-.22+e,.51+t,-.045+t*.25],turn:[oE-.25,0,0]})}else{for(let e of[-1,1])n.add(`frame`,$(.045,.42,12),{at:[e*.15*t,.52,-.25],turn:[-.3,0,e*-.12]}).add(`trim`,$(.058,.08,12),{at:[e*.17*t,.68,-.3],turn:[-.3,0,e*-.12]}).add(`glow`,$(.036,.02,12),{at:[e*.178*t,.735,-.316],turn:[-.3,0,e*-.12]});n.add(`paint`,Q(.3*t,.1,.12,{top:[.8,.5]}),{at:[0,.42,-.16]})}return{assembly:n,nozzles:r}}var _E=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i);function vE(e,t=3){let n=e.map(e=>({x:0,z:0,...e})),r=[];for(let e=0;e<n.length-1;e++){let i=e=>n[Math.min(n.length-1,Math.max(0,e))];for(let n=0;n<t;n++){let a=r=>_E(i(e-1)[r],i(e)[r],i(e+1)[r],i(e+2)[r],n/t);r.push({y:a(`y`),w:Math.max(.001,a(`w`)),d:Math.max(.001,a(`d`)),x:a(`x`),z:a(`z`)})}}return r.push(n.at(-1)),r}var yE=(e,t,n)=>{let r=new J(e.x+e.w*Math.sin(t),e.y,e.z+e.d*Math.cos(t));return n?.(r,t),r};function bE(e){let t=e[0].length,n=e.flat().flatMap(e=>[e.x,e.y,e.z]),r=[];for(let n=0;n<e.length-1;n++)for(let e=0;e<t;e++){let[i,a]=[n*t+e,n*t+(e+1)%t];r.push(i,i+t,a,a,i+t,a+t)}for(let[i,a]of[[0,!1],[e.length-1,!0]]){let o=e[i].reduce((e,t)=>e.add(t),new J).divideScalar(t),s=n.length/3;n.push(o.x,o.y,o.z);for(let e=0;e<t;e++){let[n,o]=[i*t+e,i*t+(e+1)%t];r.push(s,...a?[o,n]:[n,o])}}let i=new g1;return i.setAttribute(`position`,new n1(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function xE(e,{sides:t=18,warp:n}={}){let r=Array.from({length:t},(e,n)=>n/t*Math.PI*2);return bE(vE(e).map(e=>r.map(t=>yE(e,t,n))))}function SE(e,t,n,r=.012,i){let a=Math.max(3,Math.ceil(Math.abs(n-t)/.28));return bE(vE(e).map(e=>{let o={...e,w:Math.max(.001,e.w-r),d:Math.max(.001,e.d-r)},s=Array.from({length:a+1},(e,r)=>t+(n-t)*r/a);return[...s.map(t=>yE(e,t,i)),...s.reverse().map(e=>yE(o,e,i))]}))}function CE(e,t,n){let r=vE(e),i=[],a=[],o=[];r.forEach((e,s)=>{for(let c=0;c<=16;c++){let l=yE(e,-t+2*t*c/16);if(i.push(l.x,l.y,l.z),a.push((l.x-n.left)/n.size,(l.y-n.bottom)/n.size),s===r.length-1||c===16)continue;let u=s*17+c;o.push(u,u+16+1,u+1,u+1,u+16+1,u+16+2)}});let s=new g1;return s.setAttribute(`position`,new n1(i,3)),s.setAttribute(`uv`,new n1(a,2)),s.setIndex(o),s.computeVertexNormals(),s}function wE(e,t){let{width:n,thickness:r=n*.28,root:i=.7,around:a=new J(0,.12,0)}=t,o=new fy(e.map(e=>new J(...e))),s=[];for(let e=0;e<=9;e++){let t=e/9,c=o.getPoint(t),l=o.getTangent(t),u=c.clone().sub(a);u.addScaledVector(l,-u.dot(l)).normalize();let d=l.clone().cross(u),f=t<.35?i+(1-i)*Math.sin(t/.35*(Math.PI/2)):Math.max(.03,1-((t-.35)/.65)**1.7);s.push(Array.from({length:8},(e,t)=>{let i=t/8*Math.PI*2;return c.clone().addScaledVector(d,Math.cos(i)*n*f/2).addScaledVector(u,Math.sin(i)*r*Math.min(1,f*1.3)/2)}))}return bE(s)}function TE(e,t=e,n=e){return new my(1,14,10).scale(e,t,n)}var EE=class{pieces=[];add(e,t,{at:n=[0,0,0],turn:r=[0,0,0],shine:i=0,glow:a=0,least:o=0}={}){let s=t.index?t.toNonIndexed():t;for(let e of Object.keys(s.attributes))e!==`position`&&e!==`normal`&&s.deleteAttribute(e);let c=new sh().makeRotationFromEuler(new _h(...r));s.applyMatrix4(c.setPosition(...n));let{count:l}=s.getAttribute(`position`),{r:u,g:d,b:f}=new X(e),p=new Float32Array(l*3),m=new Float32Array(l*3);for(let e=0;e<l;e++)p.set([u,d,f],e*3),m.set([i,a,o],e*3);return s.setAttribute(`color`,new E_(p,3)),s.setAttribute(`finish`,new E_(m,3)),s.setAttribute(`hull`,eD(s)),this.pieces.push(s),this}build(e,t){let n=new ug,r=rS(this.pieces);for(let e of this.pieces)e.dispose();let i=new y0(r,e);return i.castShadow=!0,n.add(i,new y0(r,t)),n}};function eD(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=new Map,i=e=>[t.getX(e),t.getY(e),t.getZ(e)].map(e=>Math.round(e*1e4)).join(),a=new J;for(let e=0;e<t.count;e++){let t=i(e),o=r.get(t);o||r.set(t,o=new J),o.add(a.fromBufferAttribute(n,e))}let o=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)a.copy(r.get(i(e))).normalize().toArray(o,e*3);return new E_(o,3)}var tD=0xffd9c2,nD=3817290,rD=0xaab4c2,iD=0xe2b33c,aD=2303020,oD=Math.PI/2,sD=[{y:.298,w:.012,d:.012,z:-.008},{y:.286,w:.056,d:.062,z:-.01},{y:.25,w:.1,d:.11,z:-.01},{y:.2,w:.117,d:.126,z:-.01},{y:.15,w:.116,d:.121,z:-.006},{y:.1,w:.104,d:.11,z:.002},{y:.06,w:.077,d:.09,z:.014},{y:.035,w:.047,d:.062,z:.03},{y:.022,w:.018,d:.028,z:.045}],cD=(e,t)=>e.map(e=>({...e,y:e.y+t*.45,w:e.w+t,d:e.d+t})),lD=({flies:e})=>({thigh:.43,shin:.47,foot:e?.06:.085,upperArm:.255,hip:[.088,-.02],shoulder:[.165,.335],chest:.11,neck:[.43,.01],hand:.3}),uD={player:function(){let e=3104686,t=0xf2f5fa,n=0xdfe6f2,r=dD({jacket:e,sleeve:e,cuff:t,glove:t,hips:2506862});r.torso.add(t,SE([{y:.4,w:.098,d:.092},{y:.345,w:.152,d:.12},{y:.27,w:.172,d:.135,z:-.005}],.75,Math.PI*2-.75,.014)).add(t,SE([{y:.37,w:.1,d:.09},{y:.22,w:.147,d:.13,z:.006},{y:0,w:.112,d:.094}],-.34,.34,.008)).add(t,xE([{y:-.035,w:.118,d:.096},{y:-.075,w:.128,d:.104}])).add(iD,Q(.05,.036,.02,{bevel:.006}),{at:[0,-.055,.104],shine:.6});for(let e of[-1,1])for(let t of[.05,.12,.19])r.torso.add(iD,TE(.011),{at:[e*.048,t,.108+t*.12],shine:.7});r.torso.add(8176895,xE([{y:.43,w:.07,d:.066},{y:.41,w:.096,d:.09},{y:.375,w:.098,d:.092},{y:.35,w:.07,d:.066}]));for(let e of[0,1])r[`pad${e}`].add(t,pD(),{shine:.1}).add(iD,xE([{y:.012,w:.078,d:.084},{y:-.006,w:.08,d:.086}]),{shine:.4}),r[`thigh${e}`]=fD(3422796).add(2506862,xE([{y:.05,w:.082,d:.09},{y:-.06,w:.093,d:.1},{y:-.14,w:.092,d:.098}])),mD(r,e,{paint:4161494,band:t,dark:2765640,glow:8176895});return r.head=_D(gD(),n,{fringe:.055,sides:.23,nape:.05,wild:.012}),vD(r.head,n,t,.145),r.head.add(3104686,TE(.034,.02,.034),{at:[0,.25,-.128]}),r.grip=wD(5930936,t),{light:5223679,scale:1.08,flies:!0,parts:r,face:{iris:`#3f8fe8`,brow:`#a9b4c8`},blade:{length:.42,from:.56,width:.06,at:-.012},mouth:.56,hanging:[{from:`head`,at:[0,.25,-.125],tip:[0,-.2,-.17],stiffness:90,limit:80,part:yD(n,.26,.105,.75)},{from:`previous`,at:[0,-.18,-.15],tip:[0,-.3,-.05],stiffness:60,damping:9,limit:70,part:yD(n,.36,.1,.95)},...xD(n,t),...[-1,1].flatMap(e=>[{from:`torso`,at:[e*.05,.385,-.085],tip:[e*.06,-.2,-.13],stiffness:45,damping:7,weight:3,limit:85,part:bD(8176895,.25,.085)},{from:`previous`,at:[e*.05,-.19,-.12],tip:[e*.03,-.2,-.08],stiffness:40,damping:6,weight:3,limit:80,part:bD(8176895,.24,.095)}])]}},partner:function(){let e=0xd9742a,t=0xfff0d8,n=6171932,r=4867392,i=dD({jacket:e,sleeve:e,cuff:t,glove:5978662,hips:r});i.torso.add(t,SD([{y:.425,w:.08,d:.075},{y:.405,w:.122,d:.115},{y:.365,w:.13,d:.12},{y:.33,w:.1,d:.09}])).add(3817287,SE([{y:.36,w:.1,d:.09},{y:.22,w:.147,d:.13,z:.006},{y:0,w:.112,d:.094}],-.3,.3,.008)).add(t,SD([{y:-.02,w:.112,d:.09},{y:-.045,w:.14,d:.118},{y:-.085,w:.128,d:.106}],.05)).add(5978662,Q(.034,.5,.012),{at:[.02,.16,.125],turn:[0,0,.62]}).add(nD,$(.052,.88,14),{at:[.21,.5,.12],turn:[oD,0,0],shine:.35}).add(e,$(.064,.2,14),{at:[.21,.5,0],turn:[oD,0,0],shine:.2}).add(e,$(.066,.09,14,.056),{at:[.21,.5,.54],turn:[oD,0,0],shine:.2}).add(0xffa53d,$(.04,.02,14),{at:[.21,.5,.592],turn:[oD,0,0],glow:1.4}).add(aD,Q(.03,.1,.05),{at:[.21,.43,.2]}).add(aD,Q(.05,.12,.1),{at:[.2,.41,-.06]}).add(5978662,Q(.24,.2,.09,{bevel:.03}),{at:[-.02,.18,-.165]});for(let e of[-.08,-.02,.04])i.torso.add(iD,$(.022,.16,10),{at:[e,.27,-.17],shine:.6}).add(0xd9442a,TE(.022,.04,.022),{at:[e,.35,-.17]});for(let n of[0,1])i[`pad${n}`].add(e,pD()).add(t,xE([{y:-.02,w:.08,d:.086},{y:-.045,w:.078,d:.084}])),i[`thigh${n}`]=fD(r).add(5978662,xE([{y:-.2,w:.083,d:.09},{y:-.235,w:.08,d:.087}]),{shine:.2}),mD(i,n,{paint:0xe07a24,band:0xfff0d8,dark:3817287,glow:0xffb14d});i.head=_D(gD(),n,{fringe:.06,sides:.18,nape:-.02,wild:.024}),vD(i.head,n,0xffd2b8,.115),i.head.add(aD,xE([{y:.235,w:.132,d:.141,z:-.01},{y:.208,w:.136,d:.146,z:-.01}]));for(let e of[-1,1])i.head.add(iD,$(.04,.03,14),{at:[e*.045,.232,.132],turn:[oD-.45,0,e*-.25],shine:.5}).add(9429247,$(.031,.034,14),{at:[e*.045,.234,.134],turn:[oD-.45,0,e*-.25],shine:1,glow:.25});return i.grip=TD(0xd9742a),{light:0xffa53d,scale:1.07,flies:!0,parts:i,face:{iris:`#c9761c`,brow:`#6e3418`},blade:{length:.44,from:.48,width:.085,at:-.02},mouth:.48,hanging:[{from:`head`,at:[-.115,.2,-.06],tip:[-.12,-.17,-.05],stiffness:110,limit:60,part:yD(n,.25,.09,.8)},{from:`previous`,at:[-.1,-.15,-.045],tip:[-.02,-.22,-.02],stiffness:80,limit:60,part:yD(n,.27,.085,1)},...xD(n,0xffd2b8,.6)]}},dummy:function(){let e=0xb3242c,t=2500142,n=dD({jacket:e,sleeve:e,cuff:t,glove:t,hips:t});n.torso.add(0xf3efe9,SE([{y:.4,w:.096,d:.09},{y:.335,w:.156,d:.114,z:.002},{y:.27,w:.16,d:.127,z:.004},{y:.17,w:.146,d:.127,z:.006}],-.42,.42,.008)).add(t,SE([{y:.21,w:.153,d:.134,z:.006},{y:.08,w:.124,d:.105},{y:-.04,w:.126,d:.103}],-.55,.55,.008)).add(0xd8313a,Q(.032,.17,.012,{bevel:.005,top:[.6,1]}),{at:[0,.265,.141],turn:[-.1,0,0]}).add(0xd8313a,Q(.034,.03,.02,{bevel:.008}),{at:[0,.36,.108]}).add(t,SE([{y:.445,w:.108,d:.1,z:-.012},{y:.36,w:.108,d:.098},{y:.31,w:.158,d:.12}],.62,Math.PI*2-.62,.014)).add(7029542,xE([{y:-.035,w:.124,d:.102},{y:-.075,w:.133,d:.11}]),{shine:.25}).add(iD,Q(.05,.04,.02,{bevel:.006}),{at:[0,-.055,.112],shine:.7});let r=[{y:.33,w:.03,d:.03},{y:.31,w:.07,d:.046},{y:.21,w:.102,d:.055},{y:.08,w:.074,d:.05},{y:-.06,w:.135,d:.06},{y:-.2,w:.125,d:.058},{y:-.25,w:.06,d:.04}],i={at:[.02,.12,-.168],turn:[0,0,.5]};n.torso.add(4861732,xE(r),{at:[...i.at],turn:[...i.turn],shine:.35}).add(iD,xE([{y:.012,w:.112,d:.0585},{y:-.012,w:.119,d:.06}]),{at:[...i.at],turn:[...i.turn],shine:.5}).add(7029542,Q(.03,.46,.012),{at:[-.02,.2,.13],turn:[-.05,0,-.62]});for(let r of[0,1])n[`pad${r}`].add(e,pD()).add(t,Q(.05,.02,.13,{bevel:.008}),{at:[0,.062,0]}),n[`thigh${r}`]=fD(t),hD(n,r,5911586,iD);n.thigh0.add(7029542,Q(.03,.17,.08,{bevel:.012}),{at:[-.1,-.13,0],shine:.25}).add(nD,Q(.022,.07,.04),{at:[-.1,-.02,-.01],shine:.4}),n.head=_D(gD(),2761264,{fringe:.05,sides:.2,nape:-.06,fringeTo:.02});let a={at:[0,.225,-.012],turn:[-.3,0,0]};return n.head.add(t,xE([{y:.02,w:.12,d:.13},{y:.016,w:.2,d:.21},{y:.004,w:.252,d:.262},{y:-.008,w:.2,d:.21},{y:-.006,w:.1,d:.11}],{sides:30,warp:(e,t)=>{e.y+=Math.sin(t)**2*Math.max(0,Math.hypot(e.x,e.z)-.14)*.62}}),{at:[...a.at],turn:[...a.turn]}).add(t,xE([{y:.135,w:.03,d:.07},{y:.142,w:.07,d:.1},{y:.125,w:.098,d:.118},{y:.06,w:.12,d:.132},{y:0,w:.128,d:.14}]),{at:[...a.at],turn:[...a.turn]}).add(0xd8313a,xE([{y:.05,w:.126,d:.138},{y:.016,w:.131,d:.143}]),{at:[...a.at],turn:[...a.turn]}),n.grip=ED(7029542,1),{light:0xff3b2a,scale:1.14,flies:!1,parts:n,face:{iris:`#d8313a`,brow:`#2a2230`},blade:{length:.52,from:.36,width:.09,at:-.165},mouth:.6,hanging:CD(e,t,{top:-.05,length:.62,flare:.13})}},heavyDummy:function(){let e=9051178,t=3420732,n=0xf0cf7a,r=dD({jacket:e,sleeve:e,cuff:iD,glove:t,hips:2762800,build:1.12});r.torso.add(t,SE([{y:.33,w:.172,d:.13},{y:.22,w:.18,d:.158,z:.006},{y:.1,w:.144,d:.122},{y:.04,w:.13,d:.108}],-.95,.95,.014),{shine:.35}).add(iD,Q(.02,.24,.02,{bevel:.006}),{at:[0,.19,.158],turn:[-.12,0,0],shine:.6}).add(0xff2f5a,TE(.022,.03,.014),{at:[0,.29,.152],glow:1.6}).add(0xece6df,SD([{y:.455,w:.1,d:.095,z:-.01},{y:.43,w:.2,d:.165,z:-.01},{y:.37,w:.262,d:.2,z:-.012},{y:.31,w:.236,d:.18,z:-.012},{y:.29,w:.15,d:.12,z:-.01}],.1)).add(iD,xE([{y:-.03,w:.142,d:.118},{y:-.08,w:.152,d:.126}]),{shine:.4}).add(t,$(.13,.13,18),{at:[0,.12,-.2],turn:[oD,0,0],shine:.35}).add(iD,$(.09,.14,18),{at:[0,.12,-.204],turn:[oD,0,0],shine:.5});for(let[e,n]of[[0,-1],[1,1]])r[`pad${e}`].add(t,Q(.2,.17,.24,{bevel:.035,top:[.6,.66]}),{at:[n*.055,.03,0],turn:[0,0,n*.2],shine:.35}).add(iD,Q(.21,.03,.25,{bevel:.01}),{at:[n*.062,-.05,0],turn:[0,0,n*.2],shine:.5}).add(iD,Q(.04,.12,.05,{bevel:.01,top:[.15,.2]}),{at:[n*.08,.15,0],turn:[0,0,n*-.35],shine:.5}),r[`forearm${e}`].add(t,xE([{y:-.02,w:.066,d:.07},{y:-.12,w:.074,d:.078},{y:-.2,w:.062,d:.066}]),{shine:.35}),r[`thigh${e}`]=fD(2762800,1.1).add(t,Q(.12,.2,.05,{bevel:.02,bottom:[.8,1]}),{at:[0,-.18,.085],shine:.35}),hD(r,e,t,iD,1.18);r.head=_D(gD(),n,{fringe:.055,sides:.2,nape:.02});for(let e of[-1,1])r.head.add(t,TE(.032,.05,.05),{at:[e*.125,.19,-.01],shine:.4}).add(0xff2f5a,TE(.036,.018,.018),{at:[e*.13,.19,0],glow:1.2}).add(t,wE([[e*.12,.21,-.02],[e*.2,.28,-.05],[e*.235,.38,-.03],[e*.2,.48,.04]],{width:.062,thickness:.05,root:1}),{shine:.4});r.head.add(iD,SE([{y:.262,w:.122,d:.133,z:-.01},{y:.236,w:.131,d:.142,z:-.01}],-1.5,1.5,.012),{shine:.5}),r.grip=ED(3420732,1.25,!0);let i=(e,[,t,r])=>{let i=new EE;for(let a of[0,1,2]){let o=.12+a*.33;i.add(n,TE(.052-e*.004,.052,.044),{at:[(a%2?1:-1)*.013,t*o,r*o],shine:.15})}return e===2&&i.add(iD,TE(.034,.02,.034),{at:[0,-.2,0],shine:.5}).add(n,wE([[0,-.2,0],[0,-.26,.005],[0,-.33,0]],{width:.07,thickness:.05,around:new J(0,-.25,1)})),i},a=[[0,-.12,-.15],[0,-.18,-.06],[0,-.19,-.01]];return{light:0xff2f5a,scale:1.3,flies:!1,parts:r,face:{iris:`#e0457a`,brow:`#b8923c`,patch:`#1d1b22`},blade:{length:.54,from:.35,width:.11,at:-.21},mouth:.6,hanging:[...CD(e,2762800,{top:-.055,length:.66,flare:.16,build:1.14,hem:iD}),...a.map((e,t)=>({from:t===0?`head`:`previous`,at:t===0?[0,.12,-.15]:a[t-1],tip:e,stiffness:90-t*20,limit:70,part:i(t,e)}))]}}};function dD({jacket:e,sleeve:t,cuff:n,glove:r,hips:i,build:a=1}){let o={pelvis:new EE().add(i,xE([{y:.12,w:.104*a,d:.082*a},{y:.05,w:.124*a,d:.1*a},{y:-.03,w:.146*a,d:.114*a},{y:-.09,w:.138*a,d:.106*a},{y:-.13,w:.07,d:.06}])),torso:new EE().add(e,xE([{y:.4,w:.05,d:.05},{y:.375,w:.098*a,d:.075*a},{y:.335,w:.142*a,d:.096*a},{y:.27,w:.15*a,d:.112*a,z:.003},{y:.2,w:.14*a,d:.118*a,z:.006},{y:.1,w:.114*a,d:.096*a},{y:.02,w:.106*a,d:.085*a},{y:-.06,w:.122*a,d:.1*a},{y:-.09,w:.09*a,d:.07*a}])).add(tD,xE([{y:.48,w:.04,d:.042},{y:.42,w:.041,d:.043},{y:.37,w:.05,d:.05}]),{least:.5})};for(let e of[0,1])o[`pad${e}`]=new EE,o[`arm${e}`]=new EE().add(t,xE([{y:.05,w:.03,d:.03},{y:.025,w:.056*a,d:.06*a},{y:-.06,w:.056*a,d:.06*a},{y:-.17,w:.048*a,d:.052*a},{y:-.26,w:.046*a,d:.049*a},{y:-.29,w:.02,d:.02}])),o[`forearm${e}`]=new EE().add(t,xE([{y:.03,w:.025,d:.025},{y:0,w:.047*a,d:.05*a},{y:-.1,w:.047*a,d:.049*a},{y:-.19,w:.042*a,d:.044*a}])).add(n,xE([{y:-.165,w:.052*a,d:.055*a},{y:-.21,w:.054*a,d:.057*a},{y:-.225,w:.03,d:.03}])).add(r,xE([{y:-.2,w:.03,d:.034},{y:-.25,w:.033,d:.042},{y:-.3,w:.033,d:.046},{y:-.335,w:.022,d:.032}]));return o}function fD(e,t=1){return new EE().add(e,xE([{y:.06,w:.05,d:.06},{y:.02,w:.078*t,d:.088*t},{y:-.1,w:.082*t,d:.09*t},{y:-.26,w:.068*t,d:.074*t},{y:-.4,w:.055*t,d:.06*t},{y:-.47,w:.03,d:.03}]))}function pD(){return xE([{y:.07,w:.02,d:.03},{y:.058,w:.054,d:.062},{y:.02,w:.075,d:.081},{y:-.03,w:.076,d:.082},{y:-.045,w:.05,d:.056}])}function mD(e,t,n){let r=t===0?-1:1;e[`thigh${t}`].add(n.dark,xE([{y:-.29,w:.072,d:.078},{y:-.31,w:.09,d:.098},{y:-.35,w:.09,d:.097}]),{shine:.3}).add(n.paint,xE([{y:-.335,w:.084,d:.091},{y:-.4,w:.09,d:.1},{y:-.45,w:.082,d:.09},{y:-.48,w:.05,d:.05}]),{shine:.3}),e[`shin${t}`]=new EE().add(n.paint,xE([{y:.06,w:.05,d:.055},{y:.03,w:.082,d:.093},{y:-.08,w:.092,d:.112,z:-.006},{y:-.2,w:.084,d:.1,z:-.006},{y:-.31,w:.068,d:.076}]),{shine:.35}).add(n.band,xE([{y:-.29,w:.073,d:.083,z:-.002},{y:-.335,w:.065,d:.071}]),{shine:.35}).add(n.dark,xE([{y:-.32,w:.064,d:.07},{y:-.4,w:.054,d:.058},{y:-.475,w:.044,d:.046}]),{shine:.3}).add(n.dark,Q(.07,.1,.05,{bevel:.016,bottom:[.7,.4]}),{at:[0,-.04,.1],shine:.2}).add(n.glow,Q(.046,.016,.02,{bevel:.004}),{at:[0,-.008,.122],glow:1.1}).add(n.paint,Q(.2,.014,.1,{bevel:.005}),{at:[r*.16,-.13,-.01],turn:[.12,r*-.18,r*.22],shine:.3}).add(n.band,Q(.05,.016,.085,{bevel:.005}),{at:[r*.245,-.111,-.024],turn:[.12,r*-.18,r*.22]}).add(n.paint,Q(.014,.15,.11,{bevel:.005,bottom:[1,.45],shear:[0,-.03]}),{at:[0,-.22,-.12],shine:.3}),e[`foot${t}`]=new EE().add(n.band,xE([{y:.02,w:.045,d:.047},{y:-.02,w:.038,d:.04},{y:-.058,w:.012,d:.012}]),{shine:.5})}function hD(e,t,n,r,i=1){e[`shin${t}`]=new EE().add(n,xE([{y:.07,w:.05,d:.055},{y:.045,w:.074*i,d:.08*i},{y:-.08,w:.069*i,d:.08*i,z:-.01},{y:-.24,w:.058*i,d:.064*i,z:-.008},{y:-.4,w:.048*i,d:.054*i},{y:-.48,w:.046*i,d:.056*i}]),{shine:.25}).add(r,xE([{y:.05,w:.077*i,d:.083*i},{y:.025,w:.078*i,d:.085*i,z:-.002}]),{shine:.4}).add(r,Q(.1*i,.022,.03),{at:[0,-.38,.045],shine:.4}),e[`foot${t}`]=new EE().add(n,Q(.092*i,.08,.235*i,{bevel:.026,top:[.74,.5],shear:[0,-.045]}),{at:[0,-.04,.055],shine:.25}).add(aD,Q(.094*i,.02,.24*i,{bevel:.006}),{at:[0,-.076,.052]}).add(aD,Q(.07*i,.05,.06*i,{bevel:.008}),{at:[0,-.06,-.045]})}function gD(){return new EE().add(tD,xE(sD,{sides:22}),{least:.62})}function _D(e,t,{fringe:n,sides:r,nape:i,fringeTo:a=0,wild:o=0}){let s=.18,c=cD(sD.slice(0,4),.014);e.add(t,xE([...c.slice(0,3),{...c[3],y:.215},{y:.19,w:.1,d:.11,z:-.012}],{sides:22}),{shine:s}).add(t,SE([{y:.26,w:.112,d:.124,z:-.012},{y:.19,w:.134,d:.145,z:-.014},{y:.12,w:.131,d:.14,z:-.014},{y:.06,w:.112,d:.118,z:-.016},{y:.03,w:.09,d:.1,z:-.02}],1.15,Math.PI*2-1.15,.03),{shine:s});for(let[r,i]of[-1.2,-.88,-.56,-.24,.08,.38,.7,1,1.25].entries()){let c=.146+a+r%2*.018-Math.abs(i)*.03,l=Math.sin(i+.2);e.add(t,wE([[Math.sin(i)*.045,.312,.018+Math.cos(i)*.03],[Math.sin(i)*.112,.268,Math.cos(i)*.12],[Math.sin(i)*.137,.215,Math.cos(i)*.143-.006],[l*(.134+o),c,Math.cos(i)*.138+o*.4]],{width:n*1.25,thickness:.026}),{shine:s})}for(let n of[-1,1])e.add(t,wE([[n*.09,.285,.03],[n*.137,.21,.045],[n*(.138+o),.21-r*.55,.05],[n*.112,.21-r,.062]],{width:.052,thickness:.03}),{shine:s});for(let n=0;n<9;n++){let r=1.35+n/8*(Math.PI*2-2.7),a=i+n%2*.022;e.add(t,wE([[Math.sin(r)*.125,.17,Math.cos(r)*.135-.014],[Math.sin(r)*(.13+o),.1,Math.cos(r)*.136-.016],[Math.sin(r)*(.112+o*1.6),a,Math.cos(r)*(.115+o)-.02]],{width:.085,thickness:.036,root:.9}),{shine:s})}return e}function vD(e,t,n,r){for(let i of[-1,1]){let a={at:[i*.075,.272,-.012],turn:[-.12,i*.25,i*-.3]},o=(e,t)=>[{y:r*e,w:.003,d:.003,z:t},{y:r*e*.6,w:.026*e,d:.014,z:t},{y:r*e*.2,w:.044*e,d:.022,z:t},{y:-.01,w:.046*e,d:.026,z:t}];e.add(t,xE(o(1,0),{sides:10}),a).add(n,xE(o(.72,.014),{sides:10}),a)}}function yD(e,t,n,r){let i=new EE,a=new J(0,-t/2,1);for(let[o,s,c]of[[0,0,1],[-.032,.012,.86],[.032,.012,.9],[0,-.026,.94]])i.add(e,wE([[o*.3,.02,s*.3],[o,-t*.35*c,s-.02],[o*1.3,-t*.75*c,s],[o*(1.4-r),-t*c,s]],{width:n,thickness:n*.62,around:a,root:.55}),{shine:.18});return i}function bD(e,t,n){return new EE().add(e,Q(n,t,.012,{bevel:.005,top:[.72,1]}),{at:[0,-t/2+.01,0]})}function xD(e,t,n=1){let r=(e,t,r,i,a)=>({from:e,at:t,tip:r,stiffness:70,damping:9,weight:0,limit:50,part:new EE().add(i,xE(a.map(e=>({...e,w:e.w*n,d:e.d*n})),{sides:12}))});return[r(`pelvis`,[0,.03,-.1],[0,-.1,-.13],e,[{y:.01,w:.02,d:.02},{y:-.03,w:.036,d:.036,z:-.03},{y:-.1,w:.056,d:.056,z:-.11},{y:-.14,w:.05,d:.05,z:-.15}]),r(`previous`,[0,-.1,-.13],[0,-.13,-.09],e,[{y:.03,w:.045,d:.045,z:.02},{y:-.04,w:.074,d:.074,z:-.03},{y:-.12,w:.078,d:.078,z:-.08},{y:-.16,w:.066,d:.066,z:-.1}]),r(`previous`,[0,-.13,-.09],[0,-.13,-.02],t,[{y:.02,w:.06,d:.06,z:.01},{y:-.04,w:.074,d:.074,z:-.015},{y:-.12,w:.046,d:.046,z:-.02},{y:-.18,w:.006,d:.006,z:-.01}])]}function SD(e,t=.08){return xE(e,{sides:34,warp:(e,n)=>{let r=1+t*(Math.sin(n*11+e.y*60)*.6+Math.sin(n*17-e.y*90)*.4);e.x*=r,e.z*=r}})}function CD(e,t,{top:n,length:r,flare:i,build:a=1,hem:o}){return[{from:.35,to:1.35,leg:{side:1,forward:.85,back:0}},{from:-1.35,to:-.35,leg:{side:0,forward:.85,back:0}},{from:1.15,to:2.25,leg:{side:1,forward:.6,back:.9}},{from:-2.25,to:-1.15,leg:{side:0,forward:.6,back:.9}},{from:2.05,to:3.24,leg:{side:1,forward:0,back:1}},{from:-3.24,to:-2.05,leg:{side:0,forward:0,back:1}}].map(({from:s,to:c,leg:l},u)=>{let d=(s+c)/2,f={w:(.128+u%2*.004)*a,d:(.106+u%2*.004)*a},p=[Math.sin(d)*f.w*.9,.11+n,Math.cos(d)*f.d*.9],m=[{y:0,...f},{y:-.09,w:.18*a,d:.146*a},{y:-r*.55,w:.196*a+i*.4,d:.158*a+i*.5},{y:-r,w:.18*a+i,d:.15*a+i}].map(e=>({...e,x:-p[0],z:-p[2]})),h=m.map(e=>({...e,w:e.w-.011,d:e.d-.011,y:e.y*.985})),g=new EE().add(e,SE(m,s,c,.01)).add(t,SE(h,s+.03,c-.03,.006));return o&&g.add(o,SE([{...m[3],y:-r+.05,w:m[3].w-.004,d:m[3].d-.004},{...m[3],w:m[3].w+.006,d:m[3].d+.006}],s,c,.02),{shine:.4}),{from:`pelvis`,at:p,part:g,leg:l,tip:[Math.sin(d)*i*.8,-r,Math.cos(d)*i*.8],stiffness:85,damping:10,weight:3,limit:60}})}function wD(e,t){return new EE().add(e,Q(.034,.27,.075,{bevel:.012,bottom:[1,.55]}),{at:[0,.15,-.085],turn:[.12,0,0]}).add(nD,Q(.042,.2,.066,{bevel:.012}),{at:[0,-.06,-.012],shine:.4}).add(e,Q(.04,.24,.05,{bevel:.014,bottom:[.8,.7]}),{at:[0,-.26,-.014]}).add(t,Q(.044,.024,.054,{bevel:.006}),{at:[0,-.34,-.012],shine:.4}).add(rD,$(.014,.34,10),{at:[0,-.4,.004],shine:.5}).add(nD,$(.022,.06,10),{at:[0,-.54,.004],shine:.4}).add(nD,$(.017,.17,10),{at:[0,-.08,.05],shine:.4}).add(8176895,$(.013,.176,10),{at:[0,-.08,.05],glow:.8}).add(nD,Q(.03,.07,.08,{bevel:.008}),{at:[0,-.1,-.07],shine:.3})}function TD(e){return new EE().add(nD,Q(.03,.2,.04,{bevel:.008}),{at:[0,.12,-.075],turn:[.12,0,0],shine:.3}).add(nD,Q(.056,.24,.084,{bevel:.014}),{at:[0,-.07,-.01],shine:.4}).add(e,Q(.064,.13,.06,{bevel:.014,bottom:[.84,.8]}),{at:[0,-.24,0],shine:.2}).add(rD,$(.02,.18,10),{at:[0,-.38,.004],shine:.5}).add(nD,$(.028,.05,10),{at:[0,-.455,.004],shine:.4}).add(nD,$(.066,.046,16),{at:[0,-.12,-.082],turn:[0,0,oD],shine:.35})}function ED(e,t,n=!1){let r=new EE().add(e,Q(.04*t,.27,.085*t,{bevel:.014,bottom:[1,.55]}),{at:[0,.15,-.09*t],turn:[.12,0,0]}).add(nD,Q(.052*t,.24,.084*t,{bevel:.014}),{at:[0,-.07,-.012],shine:.4}).add(rD,Q(.022,.53,.11*t,{bevel:.008,bottom:[.8,.28],shear:[0,.03]}),{at:[0,-.615,-.11*t],shine:.6}).add(nD,Q(.034,.14,.09*t,{bevel:.01}),{at:[0,-.32,-.08*t],shine:.3});if(n){for(let e=0;e<5;e++){let t=e/5*Math.PI*2;r.add(rD,$(.012,.42,8),{at:[Math.cos(t)*.028,-.4,Math.sin(t)*.028+.006],shine:.5})}r.add(nD,$(.048,.034,14),{at:[0,-.58,.006],shine:.4}).add(nD,$(.05,.05,14),{at:[0,-.21,.006],shine:.4}).add(iD,$(.09,.08,16),{at:[.06,-.08,-.06],turn:[0,0,oD],shine:.5})}else r.add(e,Q(.046,.22,.05,{bevel:.014,bottom:[.8,.8]}),{at:[0,-.28,-.004]}).add(rD,$(.017,.3,10),{at:[0,-.45,.012],shine:.5}).add(nD,$(.025,.05,10),{at:[0,-.585,.012],shine:.4});return r}var eO=1/60,tO=new fm,nO=new J,rO=new J,iO=new J,aO=new J,oO=new fm,sO=new sh,cO=class{joint=new ug;rest=new fm;tip;at=new J;speed=new J;stiffness;damping;weight;limit;settled=!1;constructor(e,{at:t,tip:n,stiffness:r=130,damping:i=13,weight:a=5,limit:o=65}){this.joint.position.set(...t),this.tip=new J(...n),this.stiffness=r,this.damping=i,this.weight=a,this.limit=dm.degToRad(o),e.add(this.joint)}settle(){this.settled=!1}update(e){let{joint:t,at:n,speed:r}=this,i=t.parent;i.updateWorldMatrix(!0,!1),nO.copy(t.position).applyMatrix4(i.matrixWorld),rO.copy(this.tip).applyQuaternion(this.rest).add(t.position).applyMatrix4(i.matrixWorld);let a=rO.distanceTo(nO);(!this.settled||n.distanceTo(rO)>a*6+2)&&(n.copy(rO),r.set(0,0,0),this.settled=!0);for(let t=Math.min(e,.1);t>1e-6;t-=eO){let e=Math.min(eO,t);aO.subVectors(rO,n).multiplyScalar(this.stiffness).addScaledVector(r,-this.damping),aO.y-=this.weight,r.addScaledVector(aO,e),n.addScaledVector(r,e)}iO.subVectors(n,nO),iO.lengthSq()<1e-8&&iO.subVectors(rO,nO),n.copy(nO).addScaledVector(iO.normalize(),a),sO.copy(i.matrixWorld).invert(),iO.copy(n).applyMatrix4(sO).sub(t.position).normalize(),rO.copy(this.tip).applyQuaternion(this.rest).normalize(),oO.setFromUnitVectors(rO,iO);let o=oO.angleTo(tO);o>this.limit&&(oO.slerp(tO,1-this.limit/o),n.copy(rO).applyQuaternion(oO).multiplyScalar(this.tip.length()).add(t.position).applyMatrix4(i.matrixWorld)),t.quaternion.copy(oO).multiply(this.rest)}},lO=-13*ft,uO=new J(1,0,0),dO=class extends wT{metal=!1;surfaces;shield;outfit;toon=_w();ink=vw();sways=[];face;bladeCore;bladeHalo;propellers=[];propeller;circle;magic=0;constructor(e,t){let n=uD[e]();super(lD(n),n.light,n.scale,!n.flies),this.outfit=n,this.surfaces=[this.toon];let r={pelvis:this.body,torso:this.torso,head:this.head,grip:this.grip,pad0:this.pads[0],pad1:this.pads[1],arm0:this.arms[0].root,arm1:this.arms[1].root,forearm0:this.arms[0].joint,forearm1:this.arms[1].joint,thigh0:this.legs[0].root,thigh1:this.legs[1].root,shin0:this.legs[0].joint,shin1:this.legs[1].joint,foot0:this.legs[0].ankle,foot1:this.legs[1].ankle},i=new ug;i.rotation.x=lO,this.head.add(i),r.head=i;for(let[e,t]of Object.entries(n.parts))r[e].add(t.build(this.toon,this.ink));for(let{from:e,part:t,leg:i,...a}of n.hanging){let n=new cO(e===`previous`?this.sways.at(-1).sway.joint:r[e],a);n.joint.add(t.build(this.toon,this.ink)),this.sways.push({sway:n,leg:i})}this.face=t(n.face);let a=new y0(CE(sD.slice(2,-1).map(e=>({...e,w:e.w+.0025,d:e.d+.0025})),1.35,aw),new t0({map:this.face,color:0xc9c9cf,transparent:!0,depthWrite:!1}));i.add(a);let{length:o,from:s,width:c,at:l}=n.blade;this.bladeCore=new t0({color:this.light.clone().lerp(new X(1,1,1),.6).multiplyScalar(2.6)}),this.bladeHalo=dS(this.light);let u=new y0(Q(.014,o,n.flies?c:.02,{bevel:.006,bottom:[.4,.2]}).translate(0,-s-o/2,l),this.bladeCore),d=new y0(new my(1,16,12).scale(c*1.15,o*.6,c*1.15).translate(0,-s-o/2,l),this.bladeHalo);if(d.renderOrder=3,this.grip.add(u,d),this.propeller=xw(this.light),n.flies)for(let e of this.legs){let t=new y0(new py(.56,.56).rotateX(-Math.PI/2),this.propeller);t.position.y=-.43,t.renderOrder=3,e.joint.add(t),this.propellers.push(t)}let f=new py(1.7,1.7);this.circle=new y0(f.clone().rotateX(-Math.PI/2),bw(this.light)),this.circle.renderOrder=2,this.shield=new y0(f,bw(this.light)),this.shield.rotation.x=-.5,this.shield.position.set(0,.98,.62),this.shield.renderOrder=4,this.root.add(this.circle,this.shield)}animate(e,t,n){let{status:r}=t;lw(this.face,pO(t,this.clock)),this.toon.power.value=.55+e.blade*.9+e.boost*.4,this.ink.uniforms.heat.value.copy(this.toon.emissive).multiplyScalar(2.4),this.bladeHalo.uniforms.time.value=this.clock,this.bladeHalo.uniforms.power.value=e.blade;for(let t of this.grip.children)t instanceof y0&&(t.visible=e.blade>.03);this.bladeCore.color.copy(this.light).lerp(fO,.6*e.blade).multiplyScalar(.4+2.2*e.blade);let i=t.z>0,a=r.kind===`action`&&(e.blade>.5||e.boost>.5)?.75:0,o=this.outfit.flies?Math.max(a,i&&t.vz>0?.9:0):0;this.magic+=(o-this.magic)*(1-Math.exp(-(o>this.magic?16:6)*n)),this.circle.visible=this.magic>.02,this.circle.material.uniforms.power.value=this.magic*.8,this.circle.material.uniforms.time.value=this.clock,this.circle.position.y=.03-t.z/this.root.scale.y,this.circle.scale.setScalar(.7+.3*this.magic),this.propeller.uniforms.time.value=this.clock,this.propeller.uniforms.power.value=Math.max(e.boost,i?.6:0)*.85;let s=[e.rHip,e.lHip];for(let{sway:e,leg:t}of this.sways){if(t){let n=s[t.side],r=-Math.max(0,n)*t.forward+Math.max(0,-n)*t.back;e.rest.setFromAxisAngle(uO,r*ft)}e.update(n)}}reset(){super.reset(),this.magic=0;for(let{sway:e}of this.sways)e.settle()}muzzle(e){return this.torso.localToWorld(e.set(.21,.5,.62))}barrel(e,t){return this.grip.localToWorld(e.set(0,-this.outfit.mouth,0)),t.set(0,-1,0).transformDirection(this.grip.matrixWorld),!0}dispose(){super.dispose(),this.face.dispose()}},fO=new X(1,1,1);function pO({status:e},t){switch(e.kind){case`action`:return e.time<e.data.startup+e.data.active+.12&&e.data.hit?`fierce`:`calm`;case`guard`:return`fierce`;case`free`:return t%3.7<.11?`shut`:`calm`;case`knockedDown`:return`shut`;default:return`hurt`}}var mO=1317409,hO=.5,gO=class{canvas;paceFixed;gl;composer;grade;scene=new yg;fog=new vg(mO);rig=new nw;arena;areas=new bC;fx;hud;armor=tC(512);figures=new Map;width=1;height=1;quality=1;frameTime=1/60;judgeAt=0;beforeDrop=null;constructor(e,t,n){this.canvas=e,this.paceFixed=n,this.gl=new T7({canvas:e,powerPreference:`high-performance`}),this.gl.toneMapping=4,this.gl.toneMappingExposure=1.12,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=1,this.scene.background=new X(mO),this.scene.fog=this.fog,this.scene.environment=_C(this.gl),this.scene.environmentIntensity=.8,this.arena=new dC(eC(2048),this.armor),this.fx=new lT(this.rig,e=>this.figures.get(e)?.figure),this.scene.add(this.arena.group,this.areas.group,this.fx.group),this.hud=new g9(t);let r=new ih(1,1,{type:td,samples:4});this.composer=new s9(this.gl,r),this.grade=new i9(yS),this.composer.addPass(new u9(this.scene,this.rig.camera)),this.composer.addPass(new f9(new q(1,1),.3,.5,1)),this.composer.addPass(new l9),this.composer.addPass(this.grade),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.rig.zoom=Math.min(1.6,Math.max(.65,this.rig.zoom*Math.exp(e.deltaY*.001)))},{passive:!1})}resize(){this.width=this.canvas.clientWidth,this.height=this.canvas.clientHeight;let e=Math.min(2,window.devicePixelRatio||1)*this.quality;this.gl.setPixelRatio(e),this.gl.setSize(this.width,this.height,!1),this.composer.setPixelRatio(e),this.composer.setSize(this.width,this.height),this.rig.resize(this.width,this.height),this.hud.resize()}reset(){this.fx.reset(),this.hud.reset(),this.rig.cut();for(let{figure:e}of this.figures.values())e.reset()}consume(e){this.fx.consume(e),this.hud.popups.consume(e)}draw({world:e,notes:t},n,r,i){let{alpha:o,elapsed:s,dt:c}=r;this.adapt(c);let l=e.fighters.map(e=>({...e,...vO(n.get(e.id)??e,e,o)})),u=l.find(e=>e.id===1),d=u?[u,...l.filter(e=>e!==u)]:l;this.rig.update(d.map(e=>({x:e.x,y:e.y,z:e.z,height:B(e).height+.3})),c),this.fog.near=this.rig.range+11,this.fog.far=this.rig.range+62;for(let e of l)this.place(e,i.look,(o-1)*a,s);this.fx.update(s,e,e=>l.find(t=>t.id===e)),this.areas.update(l,i.hitboxes,s),this.arena.update(s),this.grade.uniforms.time.value=performance.now()*.001,this.grade.uniforms.impact.value=this.rig.calm?0:this.fx.impact,this.composer.render(c),this.hud.draw(e,t,l,(e,t,n)=>this.rig.project(e,t,n,this.width,this.height),this.rig.scaleAt(this.height),i,s,c,this.rig.calm)}place(e,t,n,r){let i=this.figures.get(e.id);if(i?.def!==e.def||i.look!==t){i?.figure.dispose();let n=t===`witches`?new dO(e.def,cw):new aE(e.def,this.armor),r=i?.lamp??new p4(0xffffff,0,5.5,1.8),a=i?.blob??_O();r.color.copy(n.light),this.scene.add(n.root,r,a),this.figures.set(e.id,i={def:e.def,look:t,figure:n,lamp:r,blob:a})}let{figure:a,lamp:o,blob:s}=i;a.update(e,e,n,r),o.position.set(e.x+Math.cos(e.facing)*1.1,e.z+1.1,e.y+Math.sin(e.facing)*1.1),o.intensity=a.glare*6,s.position.set(e.x,.012,e.y),s.scale.setScalar(B(e).radius*(3.6-Math.min(1.4,e.z*.5)))}adapt(e){if(this.paceFixed||e<=0||e>=.1)return;this.frameTime+=(e-this.frameTime)*.05;let t=performance.now();this.judgeAt||=t+3e3,t<this.judgeAt||(this.judgeAt=t+2e3,this.beforeDrop&&this.frameTime>this.beforeDrop.frameTime*.92?(this.quality=this.beforeDrop.quality,this.paceFixed=!0,this.resize()):this.frameTime>1/45&&this.quality>hO?(this.beforeDrop={frameTime:this.frameTime,quality:this.quality},this.quality=Math.max(hO,this.quality*.75),this.resize()):this.beforeDrop=null)}};function _O(){let e=document.createElement(`canvas`).getContext(`2d`);e.canvas.width=e.canvas.height=64;let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(0, 0, 0, 0.8)`),t.addColorStop(.45,`rgba(0, 0, 0, 0.45)`),t.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new y0(new py(1,1).rotateX(-Math.PI/2),new t0({map:new Tv(e.canvas),transparent:!0,depthWrite:!1}));return n.renderOrder=1,n}function vO(e,t,n){return{x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n,facing:e.facing+mt(t.facing-e.facing)*n}}var yO={guard:`Guard`,hitstun:`Hitstun`,flinch:`Stagger`,guardBroken:`Guard broken`,repelled:`Repelled`,knockedDown:`Down`,knockback:`Knockback`,juggled:`Juggled`,knockedAway:`Knocked away`,slammed:`Slammed`},bO=600,xO=class{lanes=[];reset(){this.lanes.length=0}push(e){for(let t of e.fighters){let n=this.lanes.find(({id:e})=>e===t.id);n||this.lanes.push(n={id:t.id,label:``,cells:[],status:null,hitstop:0}),n.label=B(t).label,n.cells.push(SO(e,t,n)),n.cells.length>bO&&n.cells.shift(),n.status=t.status,n.hitstop=t.hitstop}}};function SO(e,n,r){let i=r.cells.at(-1),a=!i||n.status!==r.status,s=!a&&r.hitstop>1e-6,c=n.status.kind===`action`;return{kind:CO(n),frozen:s,name:n.status.kind===`action`?n.status.data.label:yO[n.status.kind]??``,run:(i?.run??0)+ +!!a,frame:n.status.kind===`action`?o(n.status.time)+1:a?1:i.frame+ +!s,total:n.status.kind===`action`&&!n.status.data.untilLanding?o(g(n.status.data)):null,contact:e.events.some(e=>function(e,t){return e.type===`hit`||e.type===`block`||e.type===`parry`?e.attackerId===t:e.type===`clash`&&e.ids.includes(t)}(e,n.id)),cancels:s?[]:t.filter(e=>en(n,e)),invulnerable:c&&tn(n),superArmor:nn(n)}}function CO(e){return Et(e)||(e.status.kind===`guard`?vt({from:0,to:te.justGuardTime},e.status.time)?`justGuard`:`guard`:wt(e)?`airborne`:an(e.status)||e.status.kind===`knockback`?`stun`:`free`)}function wO(e){let t=[];return e.forEach((e,n)=>{let r=t.at(-1);r&&r.kind===e.kind&&r.run===e.run?(r.length+=1,r.frames+=+!e.frozen):t.push({kind:e.kind,run:e.run,name:e.name,from:n,length:1,frames:+!e.frozen})}),t}var TO=Object.keys(fs),EO={free:H.line,startup:H.startup,active:H.active,recovery:H.recovery,guard:H.guardDim,justGuard:H.guard,stun:H.stun,airborne:H.airborne},ek={startup:`startup`,active:`active`,recovery:`recovery`},tk=[[`Startup`,H.startup],[`Active`,H.active],[`Recovery`,H.recovery],[`Freeze`,H.freeze],[`Just guard`,H.guard],[`Stun`,H.stun],[`In the air`,H.airborne]],nk=62,rk=15,ik=180,ak=class{canvas;ctx;track=new xO;pointer=null;constructor(e){this.canvas=e,this.ctx=e.getContext(`2d`),e.addEventListener(`pointermove`,e=>this.pointer={x:e.offsetX,y:e.offsetY}),e.addEventListener(`pointerleave`,()=>this.pointer=null)}reset(){this.track.reset()}push(e){this.track.push(e)}resize(){let e=window.devicePixelRatio||1;this.canvas.width=Math.round(this.canvas.clientWidth*e),this.canvas.height=Math.round(this.canvas.clientHeight*e),this.ctx.setTransform(e,0,0,e,0,0)}draw(){let{ctx:e}=this,t=this.canvas.clientWidth,n=this.canvas.clientHeight;e.clearRect(0,0,t,n),e.textBaseline=`middle`,e.textAlign=`left`;let r=Math.max(4,Math.min(8,Math.floor((t-nk-12)/ik))),i=Math.floor((t-nk-12)/r),a=nk+i*r,o=this.drawLegend(t),s=(n-o)/3,c=this.pointer&&this.pointer.x>=nk&&this.pointer.x<a?Math.floor((this.pointer.x-nk)/r):null;this.track.lanes.forEach((t,n)=>{let l=t.cells.slice(-i),u=a-l.length*r,d=Math.round(o+n*s);if(e.font=`600 13px ${ps}`,e.fillStyle=H.text,e.fillText(t.label,12,d+13+rk/2),e.fillStyle=H.line,e.fillRect(nk,d+13,i*r,rk),this.drawCells(l,u,d+13,r),this.drawTexts(l,u,d,r),c!==null){let t=l[c-(i-l.length)];e.strokeStyle=H.text,e.lineWidth=1,e.strokeRect(nk+c*r-.5,d+11.5,r,18),t&&this.drawReadout(ok(t),nk+c*r,d,a)}})}drawCells(e,t,n,r){let{ctx:i}=this,a=+(r>4);e.forEach((e,o)=>{let s=t+o*r;e.kind!==`free`&&(i.fillStyle=e.frozen?H.freeze:EO[e.kind],i.fillRect(s,n,r-a,rk)),(e.superArmor||e.invulnerable)&&(i.fillStyle=e.invulnerable?H.text:H.blow,i.fillRect(s,n-3,r,2)),e.contact&&(i.fillStyle=H.text,i.fillRect(s,n-1,r-a,17));for(let t of e.cancels)i.fillStyle=fs[t],i.fillRect(s,n+rk+2+TO.indexOf(t)*3,r,2)})}drawTexts(e,t,n,r){let{ctx:i}=this,a=0,o=-1;for(let s of wO(e)){let c=t+s.from*r;if(s.kind===`free`||(i.font=`600 12px ${ps}`,s.run!==o&&s.name&&c>=a&&(i.fillStyle=H.soft,i.fillText(s.name,c,n+5),a=c+i.measureText(s.name).width+8),o=s.run,s.from===0&&e[0].frame>1))continue;let l=String(s.frames),u=i.measureText(l).width+3;if(u+r>s.length*r)continue;let d=c+s.length*r-1;i.fillStyle=EO[s.kind],i.fillRect(d-u,n+13,u,rk),i.fillStyle=s.kind===`guard`?H.text:H.ink,i.fillText(l,d-u+1,n+13+rk/2+.5)}}drawReadout(e,t,n,r){let{ctx:i}=this;i.font=`600 13px ${ps}`;let a=i.measureText(e).width+12,o=t+12+a>r?t-8-a:t+12;i.fillStyle=H.ink,i.fillRect(o,n+9,a,22),i.fillStyle=H.text,i.fillText(e,o+6,n+20.5)}drawLegend(e){let{ctx:t}=this;t.font=`600 13px ${ps}`;let n=12,r=12,i=(i,a,o)=>{let s=t.measureText(i).width;n+18+s>e&&(n=12,r+=16),t.fillStyle=a,t.fillRect(n,o?r-1:r-5,12,o?3:10),t.fillStyle=H.muted,t.fillText(i,n+17,r+.5),n+=s+29};for(let[e,t]of tk)i(e,t,!1);i(`Contact`,H.text,!1),t.fillStyle=H.muted;let a=t.measureText(`Cancels:`).width;n+6+a>e&&(n=6,r+=16),t.fillText(`Cancels:`,n+6,r+.5),n+=a+16;for(let e of TO)i(e,fs[e],!0);return r+12}};function ok(e){if(e.kind===`free`)return`Free`;let t=ek[e.kind],n=[`${e.name} frame ${e.frame}${e.total?` of ${e.total}`:``}`];return t&&n.push(t),e.kind===`justGuard`&&n.push(`just guard`),e.frozen&&n.push(`frozen`),e.contact&&n.push(`contact`),e.invulnerable&&n.push(`invulnerable`),e.superArmor&&n.push(`super armor`),e.cancels.length>0&&n.push(`cancels into ${e.cancels.join(`, `)}`),n.join(`, `)}var sk=.25,ck=5e3,lk={player:1,partner:2,enemy:3},uk=document.querySelector(`#stage`),dk=document.querySelector(`#status`),fk=document.querySelector(`#hint`),pk=document.querySelector(`#tools`);await Promise.allSettled([500,600,700].map(e=>document.fonts.load(`${e} 16px ${ps}`)));var mk={hitboxes:!1,meters:!0,look:function(){try{let e=localStorage.getItem(iu);if(e!==null&&Object.hasOwn(nu,e))return e}catch{}return`machines`}(),holo:new mc(function(){try{return ot(JSON.parse(localStorage.getItem(au)??`null`))}catch{return ot(null)}}()),ai:!1},hk=function(){let e=new URLSearchParams(location.search).has(`fixed`);try{return new gO(uk,document.querySelector(`#hud`),e)}catch(e){throw dk.textContent=`This viewer needs WebGL 2. Turn on hardware acceleration or try another browser.`,e}}(),gk=new ak(document.querySelector(`#timeline`)),_k=function(){let e={};try{e=Object(JSON.parse(localStorage.getItem(ru)??`{}`))}catch{}let t=(e,t)=>{try{return e()}catch{return t}},n=eu({partner:{...D(`partner`),rest:`long`},enemy:{...D(`enemy`),rest:`short`}},!0);return{partner:t(()=>Te(`partner`,e.partner),n.partner),enemy:t(()=>Te(`enemy`,e.enemy),n.enemy),tuning:t(()=>I(e.tuning),{})}}(),vk,yk,bk,xk,Sk={kind:`keyboard`},Ck,wk=h,Tk=[],Ek=!1,eA=!1,tA=0,nA=0;function rA(e){vk=new es(e),Ck={partner:e.partner,enemy:e.enemy},wk=vk.world.actions,yk=new rs,hk.reset(),bk=[],xk=new Map,Tk=[],tA=0,Sk={kind:`keyboard`},Ek=!1,gk.reset(),pA.clear(),cA(``)}function iA(){return{seed:sA(),..._k}}function aA(e){_k={..._k,...e},function(e){try{localStorage.setItem(ru,JSON.stringify(e))}catch{}}(_k),Sk.kind!==`replay`&&Tk.push(...oA(Object.keys(e)))}function oA(e=[`partner`,`enemy`,`tuning`]){let t=[];for(let n of[`partner`,`enemy`])e.includes(n)&&(_k[n]!==Ck[n]&&t.push({type:`setup`,side:n,setup:_k[n]}),Ck[n]=_k[n]);if(!e.includes(`tuning`))return t;let n=be(_k.tuning);for(let e of Object.keys(h))xe(n[e],wk[e])||(t.push({type:`tune`,action:e,data:_k.tuning[e]??null}),wk={...wk,[e]:n[e]});return t}function sA(){return Math.floor(Math.random()*2**31)}function cA(e){dk.textContent=e}function lA(){let e=uA();xk=new Map(vk.world.fighters.map(({id:e,x:t,y:n,z:r,facing:i})=>[e,{x:t,y:n,z:r,facing:i}])),yk.record(e),vk.step(e),hk.consume(vk.world),gk.push(vk.world);let t=Number((vk.world.tick*a).toFixed(3));for(let e of[...vk.world.events,...vk.notes.partner.decisions,...vk.notes.enemy.decisions])bk.push({time:t,...e});bk.length>ck&&bk.splice(0,bk.length-ck)}function uA(){if(Sk.kind===`replay`){let e=Sk.inputs.next();if(!e.done)return e.value;cA(vk.hash()===Sk.replay.hash?`Replay finished: same result as recorded`:`Replay finished: result differs from the recording`),Sk={kind:`keyboard`},Ck={partner:vk.brains.partner.setup,enemy:vk.brains.enemy.setup},wk=vk.world.actions,Tk=oA()}if(Sk.kind===`demo`){let e=Sk.script.next();if(!e.done)return{player:e.value,debug:dA()};cA(`Demo finished: you have control`),Sk={kind:`keyboard`},pA.clear(),Tk.push(...oA())}let e=pA.read();return{player:{...e,move:rw(e.move)},debug:dA()}}function dA(){let e=Tk;return Tk=[],e}var fA={playDemo(e){rA({seed:sA(),partner:D(`partner`),enemy:e.enemy,tuning:_k.tuning}),Sk={kind:`demo`,demo:e,script:e.run(vk)},cA(`Demo: ${e.label}`)},setSetup(e,t){aA({[e]:t})},setAuto(e){let{partner:t,enemy:n}=eu(_k,e);aA({partner:t,enemy:n})},tune(e,t){let n={..._k.tuning};t?n[e]=t:delete n[e],aA({tuning:n})},resetAll(){aA({tuning:{}})},perform(e,t){Sk.kind!==`replay`&&(Tk.push({type:`perform`,id:lk[e],action:t}),Ek&&fA.step())},showData(){hA.open({title:`Edited frame data`,fileName:`combat-sim-frame-data.json`,json:JSON.stringify(_k.tuning,null,1),apply:{label:`Use this data`,run:e=>aA({tuning:I(JSON.parse(e))})}})},togglePause(){Ek=!Ek},step(){Ek=!0,tA=0,lA(),nA+=a},toggleSlow(){eA=!eA},reset(){rA(iA())},debugHit(){Sk.kind!==`replay`&&Tk.push({type:`hit`})},setLook(e){mk.look=e,function(e){try{localStorage.setItem(iu,e)}catch{}}(e)},setHolo(e){mk.holo.settings=e,function(e){try{localStorage.setItem(au,JSON.stringify(e))}catch{}}(e)},toggleTools(){pk.textContent=document.body.classList.toggle(`clean`)?`Show tools`:`Hide tools`},showReplay(){Ek=!0,hA.open({title:`Replay`,fileName:`combat-sim-replay.json`,json:JSON.stringify(yk.finish(vk)),apply:{label:`Play this replay`,run:gA}})},showLog(){Ek=!0,hA.open({title:`Event log`,fileName:`combat-sim-log.json`,json:JSON.stringify(bk,null,1)})}},pA=new Sc(e=>{e===`hit`?fA.debugHit():e===`pause`?fA.togglePause():e===`step`?fA.step():e===`slow`?fA.toggleSlow():e===`reset`?fA.reset():e===`tools`?fA.toggleTools():e===`look`?fA.setLook(mk.look===`machines`?`witches`:`machines`):mA.focus()});pk.addEventListener(`click`,()=>{fA.toggleTools(),uk.focus()});var mA=new uu(document.querySelector(`#panel`),fA,mk),hA=new ds;function gA(e){let t=os(e);rA(t.config),Sk={kind:`replay`,replay:t,inputs:as(t)},cA(`Playing replay`)}function _A(){hk.resize(),gk.resize()}new ResizeObserver(_A).observe(uk);var vA=performance.now();function yA(e){let t=Math.min(.1,(e-vA)/1e3);vA=e;let n=Ek?nA:t*(eA?sk:1);if(nA=0,!Ek)for(tA+=n;tA>=a;)lA(),tA-=a;hk.draw(vk,xk,{alpha:Ek?1:tA/a,elapsed:n,dt:t},mk),gk.draw(),mA.update({settings:_k,locked:Sk.kind===`replay`,demo:Sk.kind===`demo`?Sk.demo.id:null,paused:Ek,slow:eA,look:mk.look,sim:vk}),fk.hidden=document.hasFocus(),requestAnimationFrame(yA)}rA(iA()),_A(),uk.focus(),requestAnimationFrame(yA);