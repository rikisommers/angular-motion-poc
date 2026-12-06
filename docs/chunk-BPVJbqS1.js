import{t as Qr}from"./chunk-BxjjYoA_.js";import"./chunk-sSY9IDJ6.js";import{H as Ko,P as Hy,U as LE,Z as PE,fn as xI,j as FE,kt as dc,ot as SI,st as TI,t as Tt,tn as sc,xt as aE,zt as ip}from"./main-4JY7IFEZ.js";var v=()=>({});var b=()=>({opacity:0,y:20});var w=()=>({opacity:1,y:0});var T=()=>({type:`spring`,stiffness:400,damping:10});var h=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Ko(0,`div`,4),TI(1),sc()),e&2){let t=o.$implicit;ip(`initial`,SI(4,b))(`animate`,SI(5,w))(`transition`,xI(7,h,SI(6,T))),Hy(),dc(` `,t,` `)}}var C=class e{staggerWords=[`Staggered`,`Text`,`Animation`,`Example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=aE({type:e,selectors:[[`app-text-animation-example`]],decls:6,vars:8,consts:[[1,`p-8`,`h-screen`],[`title`,`Text Animation`,`description`,`Staggered text animations with motion effects.`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,m){t&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),PE(4,E,2,9,`div`,4,LE),sc()()()()),t&2&&(Hy(),ip(`showBreadcrumbs`,!0)(`exampleTitle`,`Text Animation`)(`codeString`,m.codeExample),Hy(2),ip(`staggerChildren`,.1)(`initial`,SI(6,v))(`animate`,SI(7,v)),Hy(),FE(m.staggerWords))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{C as TextAnimationExampleComponent};