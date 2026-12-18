import{t as K}from"./chunk-Cx_2J45Q.js";import"./chunk-CNGRYRy4.js";import"./chunk-C5-Y-W35.js";import{It as Zo,Jt as dc,Lt as aE,W as FE,X as Hy,bt as SI,dt as PE,hn as sp,nt as LE,pn as sc,t as xt,wn as xI,xt as TI}from"./main-EMGXG6OT.js";var v=()=>({});var w=()=>({opacity:0,y:20});var C=()=>({opacity:1,y:0});var S=()=>({type:`spring`,stiffness:400,damping:10});var b=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Zo(0,`div`,5),TI(1),sc()),e&2){let t=o.$implicit;sp(`initial`,SI(4,w))(`animate`,SI(5,C))(`transition`,xI(7,b,SI(6,S))),Hy(),dc(` `,t,` `)}}var h=class e{staggerWords=[`Staggered`,`text`,`animation`,`example`];codeExample=`<div
  motionone
  [runInView]="'always'"
  [staggerChildren]="0.1"
  [initial]="{}"
  [animate]="{}"
  class="flex flex-wrap gap-2 justify-center"
>
  <div
    motionone
    [initial]="{ opacity: 0, y: 20 }"
    [animate]="{ opacity: 1, y: 0 }"
    [transition]="{ duration: 0.6, ease: { type: 'spring', stiffness: 400, damping: 10 } }"
  >
    Item
  </div>
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=aE({type:e,selectors:[[`app-stagger-example`]],decls:7,vars:9,consts:[[1,`p-8`,`h-screen`],[`title`,`Stagger Children`,`description`,`Staggered animations triggered when entering viewport with automatic reset on exit.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`min-h-[400px]`],[1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`runInView`,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,c){t&1&&(Zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3)(4,`div`,4),PE(5,E,2,9,`div`,5,LE),sc()()()()()),t&2&&(Hy(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Stagger Children`)(`codeString`,c.codeExample),Hy(3),sp(`runInView`,`always`)(`staggerChildren`,.1)(`initial`,SI(7,v))(`animate`,SI(8,v)),Hy(),FE(c.staggerWords))},dependencies:[K,xt],encapsulation:2,changeDetection:1})};export{h as StaggerExampleComponent};