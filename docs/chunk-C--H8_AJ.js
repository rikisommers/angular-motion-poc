import{t as Qr}from"./chunk-Bqt5wu-c.js";import"./chunk-CRS0q5J3.js";import{Bt as sI,Ct as hE,D as Ey,N as Ka,Nt as nI,Ot as mE,Pt as nc,Qt as zo,_ as to,bt as gE,it as Wf,pt as aI,tt as Uv}from"./main-F2G4IOWR.js";var v=()=>({});var w=()=>({opacity:0,y:20});var C=()=>({opacity:1,y:0});var S=()=>({type:`spring`,stiffness:400,damping:10});var b=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(zo(0,`div`,5),nI(1),Ka()),e&2){let t=o.$implicit;Wf(`initial`,sI(4,w))(`animate`,sI(5,C))(`transition`,aI(7,b,sI(6,S))),Ey(),nc(` `,t,` `)}}var h=class e{staggerWords=[`Staggered`,`text`,`animation`,`example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=Uv({type:e,selectors:[[`app-stagger-example`]],decls:7,vars:9,consts:[[1,`p-8`,`h-screen`],[`title`,`Stagger Children`,`description`,`Staggered animations triggered when entering viewport with automatic reset on exit.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`min-h-[400px]`],[1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`runInView`,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,c){t&1&&(zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3)(4,`div`,4),gE(5,E,2,9,`div`,5,hE),Ka()()()()()),t&2&&(Ey(),Wf(`showBreadcrumbs`,!0)(`exampleTitle`,`Stagger Children`)(`codeString`,c.codeExample),Ey(3),Wf(`runInView`,`always`)(`staggerChildren`,.1)(`initial`,sI(7,v))(`animate`,sI(8,v)),Ey(),mE(c.staggerWords))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{h as StaggerExampleComponent};