import{t as Qr}from"./chunk-D-KG_cqL.js";import"./chunk-DLMSkkBQ.js";import{A as Hv,Dt as xE,J as SE,M as If,X as Va,Z as Vv,ft as jv,m as $a,ot as bE,u as qs,v as Bm,y as Bo,yt as pv}from"./main-EH6FL4IW.js";var v=()=>({});var b=()=>({opacity:0,y:20});var w=()=>({opacity:1,y:0});var T=()=>({type:`spring`,stiffness:400,damping:10});var h=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Bo(0,`div`,4),bE(1),Va()),e&2){let t=o.$implicit;If(`initial`,SE(4,b))(`animate`,SE(5,w))(`transition`,xE(7,h,SE(6,T))),Bm(),$a(` `,t,` `)}}var C=class e{staggerWords=[`Staggered`,`Text`,`Animation`,`Example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=pv({type:e,selectors:[[`app-text-animation-example`]],decls:6,vars:8,consts:[[1,`p-8`,`h-screen`],[`title`,`Text Animation`,`description`,`Staggered text animations with motion effects.`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,m){t&1&&(Bo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),Vv(4,E,2,9,`div`,4,jv),Va()()()()),t&2&&(Bm(),If(`showBreadcrumbs`,!0)(`exampleTitle`,`Text Animation`)(`codeString`,m.codeExample),Bm(2),If(`staggerChildren`,.1)(`initial`,SE(6,v))(`animate`,SE(7,v)),Bm(),Hv(m.staggerWords))},dependencies:[Qr,qs],encapsulation:2,changeDetection:1})};export{C as TextAnimationExampleComponent};