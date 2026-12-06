import{t as Qr}from"./chunk-Cg9uwhGA.js";import"./chunk-FK3svrzo.js";import{B as LE,H as MI,J as PE,Lt as kE,U as NI,Ut as np,Wt as oc,Zt as sE,an as wI,i as cs,j as Fy,z as Ko,zt as lc}from"./main-D7RZBJVS.js";var v=()=>({});var w=()=>({opacity:0,y:20});var C=()=>({opacity:1,y:0});var S=()=>({type:`spring`,stiffness:400,damping:10});var b=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Ko(0,`div`,5),wI(1),oc()),e&2){let t=o.$implicit;np(`initial`,MI(4,w))(`animate`,MI(5,C))(`transition`,NI(7,b,MI(6,S))),Fy(),lc(` `,t,` `)}}var h=class e{staggerWords=[`Staggered`,`text`,`animation`,`example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=sE({type:e,selectors:[[`app-stagger-example`]],decls:7,vars:9,consts:[[1,`p-8`,`h-screen`],[`title`,`Stagger Children`,`description`,`Staggered animations triggered when entering viewport with automatic reset on exit.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`min-h-[400px]`],[1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`runInView`,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,c){t&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3)(4,`div`,4),LE(5,E,2,9,`div`,5,kE),oc()()()()()),t&2&&(Fy(),np(`showBreadcrumbs`,!0)(`exampleTitle`,`Stagger Children`)(`codeString`,c.codeExample),Fy(3),np(`runInView`,`always`)(`staggerChildren`,.1)(`initial`,MI(7,v))(`animate`,MI(8,v)),Fy(),PE(c.staggerWords))},dependencies:[Qr,cs],encapsulation:2,changeDetection:1})};export{h as StaggerExampleComponent};