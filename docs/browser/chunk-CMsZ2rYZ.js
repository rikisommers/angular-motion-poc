import{t as Fr}from"./chunk-BRdMxRR8.js";import"./chunk-DIGtGY-Q.js";import{D as Ra,I as _m,L as aE,O as Sa,Q as mv,T as Oo,Z as mf,b as Jy,bt as yv,ft as vv,it as rE,z as cE}from"./main-LKYGIKFT.js";import{t as Fo}from"./chunk-BvG6Pexa.js";var v=()=>({});var h=()=>({opacity:0,y:20});var C=()=>({opacity:1,y:0});var b=()=>({type:`spring`,stiffness:400,damping:10});var w=e=>({duration:.6,ease:e});function T(e,p){if(e&1&&(Oo(0,`div`,4),rE(1),Sa()),e&2){let t=p.$implicit;mf(`initial`,aE(4,h))(`animate`,aE(5,C))(`transition`,cE(7,w,aE(6,b))),_m(),Ra(` `,t,` `)}}var E=class e{prevExample={path:`/examples/hover`,title:`Hover Effects`};nextExample={path:`/examples/variants`,title:`Variants`};staggerWords=[`Staggered`,`Text`,`Animation`,`Example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=Jy({type:e,selectors:[[`app-text-animation-example`]],decls:6,vars:10,consts:[[1,`p-8`,`h-screen`],[`title`,`Text Animation`,`description`,`Staggered text animations with motion effects.`,3,`showBreadcrumbs`,`exampleTitle`,`prevExample`,`nextExample`,`codeString`],[`content`,``,1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,a){t&1&&(Oo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),yv(4,T,2,9,`div`,4,mv),Sa()()()()),t&2&&(_m(),mf(`showBreadcrumbs`,!0)(`exampleTitle`,`Text Animation`)(`prevExample`,a.prevExample)(`nextExample`,a.nextExample)(`codeString`,a.codeExample),_m(2),mf(`staggerChildren`,.1)(`initial`,aE(8,v))(`animate`,aE(9,v)),_m(),vv(a.staggerWords))},dependencies:[Fr,Fo],encapsulation:2,changeDetection:1})};export{E as TextAnimationExampleComponent};