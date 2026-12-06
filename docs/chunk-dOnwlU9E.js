import{t as Qr}from"./chunk-DqyduJzq.js";import"./chunk-8AhzWtCK.js";import{Et as ac,Ht as fc,M as AI,R as FE,Zt as lE,dt as RI,gt as VE,j as $y,kt as bI,q as Ko,qt as jE,t as Vt,un as sp}from"./main-QOBD3LOL.js";var v=()=>({});var b=()=>({opacity:0,y:20});var w=()=>({opacity:1,y:0});var T=()=>({type:`spring`,stiffness:400,damping:10});var h=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Ko(0,`div`,4),bI(1),ac()),e&2){let t=o.$implicit;sp(`initial`,AI(4,b))(`animate`,AI(5,w))(`transition`,RI(7,h,AI(6,T))),$y(),fc(` `,t,` `)}}var C=class e{staggerWords=[`Staggered`,`Text`,`Animation`,`Example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=lE({type:e,selectors:[[`app-text-animation-example`]],decls:6,vars:8,consts:[[1,`p-8`,`h-screen`],[`title`,`Text Animation`,`description`,`Staggered text animations with motion effects.`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,m){t&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),jE(4,E,2,9,`div`,4,FE),ac()()()()),t&2&&($y(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Text Animation`)(`codeString`,m.codeExample),$y(2),sp(`staggerChildren`,.1)(`initial`,AI(6,v))(`animate`,AI(7,v)),$y(),VE(m.staggerWords))},dependencies:[Qr,Vt],encapsulation:2,changeDetection:1})};export{C as TextAnimationExampleComponent};