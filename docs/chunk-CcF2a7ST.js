import{t as Qr}from"./chunk-Bqt5wu-c.js";import"./chunk-CRS0q5J3.js";import{Bt as sI,Ct as hE,D as Ey,N as Ka,Nt as nI,Ot as mE,Pt as nc,Qt as zo,_ as to,bt as gE,it as Wf,pt as aI,tt as Uv}from"./main-F2G4IOWR.js";var v=()=>({});var b=()=>({opacity:0,y:20});var w=()=>({opacity:1,y:0});var T=()=>({type:`spring`,stiffness:400,damping:10});var h=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(zo(0,`div`,4),nI(1),Ka()),e&2){let t=o.$implicit;Wf(`initial`,sI(4,b))(`animate`,sI(5,w))(`transition`,aI(7,h,sI(6,T))),Ey(),nc(` `,t,` `)}}var C=class e{staggerWords=[`Staggered`,`Text`,`Animation`,`Example`];codeExample=`<div
  class="flex flex-wrap gap-2 justify-center text-2xl font-bold"
  motionone
  [staggerChildren]="0.1"
  [initial]="{}"
  [animate]="{}"
>
  <div
    *ngFor="let word of words; let i = index"
    motionone
    [initial]="{ opacity: 0, y: 20 }"
    [animate]="{ opacity: 1, y: 0 }"
    [transition]="{ duration: 0.6, ease: { type: 'spring', stiffness: 400, damping: 10 } }"
  >
    {{ word }}
  </div>
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=Uv({type:e,selectors:[[`app-text-animation-example`]],decls:6,vars:8,consts:[[1,`p-8`,`h-screen`],[`title`,`Text Animation`,`description`,`Staggered text animations with motion effects.`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,m){t&1&&(zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),gE(4,E,2,9,`div`,4,hE),Ka()()()()),t&2&&(Ey(),Wf(`showBreadcrumbs`,!0)(`exampleTitle`,`Text Animation`)(`codeString`,m.codeExample),Ey(2),Wf(`staggerChildren`,.1)(`initial`,sI(6,v))(`animate`,sI(7,v)),Ey(),mE(m.staggerWords))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{C as TextAnimationExampleComponent};