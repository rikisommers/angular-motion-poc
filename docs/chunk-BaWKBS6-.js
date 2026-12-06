import{t as Qr}from"./chunk-CmR1o5NL.js";import"./chunk-BgLKPZfh.js";import{At as ic,B as MI,G as PE,Kt as rp,Nt as jy,Pt as kE,Qt as uc,R as Ko,V as NI,qt as sE,rn as wI,t as Tt,z as LE}from"./main-UZX4ZMEE.js";var v=()=>({});var w=()=>({opacity:0,y:20});var C=()=>({opacity:1,y:0});var S=()=>({type:`spring`,stiffness:400,damping:10});var b=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Ko(0,`div`,5),wI(1),ic()),e&2){let t=o.$implicit;rp(`initial`,MI(4,w))(`animate`,MI(5,C))(`transition`,NI(7,b,MI(6,S))),jy(),uc(` `,t,` `)}}var h=class e{staggerWords=[`Staggered`,`text`,`animation`,`example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=sE({type:e,selectors:[[`app-stagger-example`]],decls:7,vars:9,consts:[[1,`p-8`,`h-screen`],[`title`,`Stagger Children`,`description`,`Staggered animations triggered when entering viewport with automatic reset on exit.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`min-h-[400px]`],[1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`runInView`,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,c){t&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3)(4,`div`,4),LE(5,E,2,9,`div`,5,kE),ic()()()()()),t&2&&(jy(),rp(`showBreadcrumbs`,!0)(`exampleTitle`,`Stagger Children`)(`codeString`,c.codeExample),jy(3),rp(`runInView`,`always`)(`staggerChildren`,.1)(`initial`,MI(7,v))(`animate`,MI(8,v)),jy(),PE(c.staggerWords))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{h as StaggerExampleComponent};