import{t as Fr}from"./chunk-BRdMxRR8.js";import"./chunk-DIGtGY-Q.js";import{D as Ra,I as _m,L as aE,O as Sa,Q as mv,T as Oo,Z as mf,b as Jy,bt as yv,ft as vv,it as rE,z as cE}from"./main-LKYGIKFT.js";import{t as Fo}from"./chunk-BvG6Pexa.js";var v=()=>({});var w=()=>({opacity:0,y:20});var E=()=>({opacity:1,y:0});var C=()=>({type:`spring`,stiffness:400,damping:10});var S=e=>({duration:.6,ease:e});function b(e,o){if(e&1&&(Oo(0,`div`,5),rE(1),Sa()),e&2){let t=o.$implicit;mf(`initial`,aE(4,w))(`animate`,aE(5,E))(`transition`,cE(7,S,aE(6,C))),_m(),Ra(` `,t,` `)}}var h=class e{prevExample={path:`/examples/whileinview`,title:`WhileInView`};nextExample={path:`/examples/repeat`,title:`Repeat`};staggerWords=[`Staggered`,`text`,`animation`,`example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=Jy({type:e,selectors:[[`app-stagger-example`]],decls:7,vars:11,consts:[[1,`p-8`,`h-screen`],[`title`,`Stagger Children`,`description`,`Staggered animations triggered when entering viewport with automatic reset on exit.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`prevExample`,`nextExample`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`min-h-[400px]`],[1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`runInView`,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,a){t&1&&(Oo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3)(4,`div`,4),yv(5,b,2,9,`div`,5,mv),Sa()()()()()),t&2&&(_m(),mf(`showBreadcrumbs`,!0)(`exampleTitle`,`Stagger Children`)(`prevExample`,a.prevExample)(`nextExample`,a.nextExample)(`codeString`,a.codeExample),_m(3),mf(`runInView`,`always`)(`staggerChildren`,.1)(`initial`,aE(9,v))(`animate`,aE(10,v)),_m(),vv(a.staggerWords))},dependencies:[Fr,Fo],encapsulation:2,changeDetection:1})};export{h as StaggerExampleComponent};