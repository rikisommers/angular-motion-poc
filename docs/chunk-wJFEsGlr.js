import{t as Qr}from"./chunk-DQLHtGJY.js";import"./chunk-DBoPWINS.js";import{A as Fy,H as NI,Ht as np,It as kE,R as Ko,Rt as lc,Ut as oc,V as MI,Xt as sE,i as cs,in as wI,q as PE,z as LE}from"./main-ABZPHIBB.js";var v=()=>({});var b=()=>({opacity:0,y:20});var w=()=>({opacity:1,y:0});var T=()=>({type:`spring`,stiffness:400,damping:10});var h=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Ko(0,`div`,4),wI(1),oc()),e&2){let t=o.$implicit;np(`initial`,MI(4,b))(`animate`,MI(5,w))(`transition`,NI(7,h,MI(6,T))),Fy(),lc(` `,t,` `)}}var C=class e{staggerWords=[`Staggered`,`Text`,`Animation`,`Example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=sE({type:e,selectors:[[`app-text-animation-example`]],decls:6,vars:8,consts:[[1,`p-8`,`h-screen`],[`title`,`Text Animation`,`description`,`Staggered text animations with motion effects.`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,m){t&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),LE(4,E,2,9,`div`,4,kE),oc()()()()),t&2&&(Fy(),np(`showBreadcrumbs`,!0)(`exampleTitle`,`Text Animation`)(`codeString`,m.codeExample),Fy(2),np(`staggerChildren`,.1)(`initial`,MI(6,v))(`animate`,MI(7,v)),Fy(),PE(m.staggerWords))},dependencies:[Qr,cs],encapsulation:2,changeDetection:1})};export{C as TextAnimationExampleComponent};