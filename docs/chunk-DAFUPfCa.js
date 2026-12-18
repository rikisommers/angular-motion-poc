import{t as K}from"./chunk-BVGBHS7B.js";import"./chunk-Kqo-1UR1.js";import"./chunk-CvDETDjT.js";import{It as Zo,Jt as dc,Lt as aE,W as FE,X as Hy,bt as SI,dt as PE,hn as sp,nt as LE,pn as sc,t as xt,wn as xI,xt as TI}from"./main-ZONMGFEY.js";var v=()=>({});var b=()=>({opacity:0,y:20});var w=()=>({opacity:1,y:0});var T=()=>({type:`spring`,stiffness:400,damping:10});var h=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Zo(0,`div`,4),TI(1),sc()),e&2){let t=o.$implicit;sp(`initial`,SI(4,b))(`animate`,SI(5,w))(`transition`,xI(7,h,SI(6,T))),Hy(),dc(` `,t,` `)}}var C=class e{staggerWords=[`Staggered`,`Text`,`Animation`,`Example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=aE({type:e,selectors:[[`app-text-animation-example`]],decls:6,vars:8,consts:[[1,`p-8`,`h-screen`],[`title`,`Text Animation`,`description`,`Staggered text animations with motion effects.`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,m){t&1&&(Zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),PE(4,E,2,9,`div`,4,LE),sc()()()()),t&2&&(Hy(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Text Animation`)(`codeString`,m.codeExample),Hy(2),sp(`staggerChildren`,.1)(`initial`,SI(6,v))(`animate`,SI(7,v)),Hy(),FE(m.staggerWords))},dependencies:[K,xt],encapsulation:2,changeDetection:1})};export{C as TextAnimationExampleComponent};