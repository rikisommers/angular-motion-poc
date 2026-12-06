import{t as Qr}from"./chunk-hp75G9JF.js";import"./chunk-CvzpnAqH.js";import{At as dc,D as CI,E as By,Tt as cE,W as Ko,en as sc,et as PE,j as FE,nn as sp,pn as xI,t as Tt,w as AI,zt as jE}from"./main-Z3HMB2GX.js";var v=()=>({});var b=()=>({opacity:0,y:20});var w=()=>({opacity:1,y:0});var T=()=>({type:`spring`,stiffness:400,damping:10});var h=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Ko(0,`div`,4),CI(1),sc()),e&2){let t=o.$implicit;sp(`initial`,xI(4,b))(`animate`,xI(5,w))(`transition`,AI(7,h,xI(6,T))),By(),dc(` `,t,` `)}}var C=class e{staggerWords=[`Staggered`,`Text`,`Animation`,`Example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=cE({type:e,selectors:[[`app-text-animation-example`]],decls:6,vars:8,consts:[[1,`p-8`,`h-screen`],[`title`,`Text Animation`,`description`,`Staggered text animations with motion effects.`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,m){t&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),FE(4,E,2,9,`div`,4,PE),sc()()()()),t&2&&(By(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Text Animation`)(`codeString`,m.codeExample),By(2),sp(`staggerChildren`,.1)(`initial`,xI(6,v))(`animate`,xI(7,v)),By(),jE(m.staggerWords))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{C as TextAnimationExampleComponent};