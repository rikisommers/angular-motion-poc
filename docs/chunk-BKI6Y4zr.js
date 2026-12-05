import{t as Qr}from"./chunk-9rr-QJth.js";import"./chunk-C0VyPPRP.js";import{D as CI,Et as ep,G as OE,It as nc,L as Ko,Nt as ky,T as AE,Ut as rE,Y as RE,_ as to,_t as ac,j as EI,xt as bI}from"./main-IO6VN2SZ.js";var v=()=>({});var w=()=>({opacity:0,y:20});var C=()=>({opacity:1,y:0});var S=()=>({type:`spring`,stiffness:400,damping:10});var b=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Ko(0,`div`,5),EI(1),nc()),e&2){let t=o.$implicit;ep(`initial`,CI(4,w))(`animate`,CI(5,C))(`transition`,bI(7,b,CI(6,S))),ky(),ac(` `,t,` `)}}var h=class e{staggerWords=[`Staggered`,`text`,`animation`,`example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=rE({type:e,selectors:[[`app-stagger-example`]],decls:7,vars:9,consts:[[1,`p-8`,`h-screen`],[`title`,`Stagger Children`,`description`,`Staggered animations triggered when entering viewport with automatic reset on exit.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`min-h-[400px]`],[1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`runInView`,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,c){t&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3)(4,`div`,4),RE(5,E,2,9,`div`,5,AE),nc()()()()()),t&2&&(ky(),ep(`showBreadcrumbs`,!0)(`exampleTitle`,`Stagger Children`)(`codeString`,c.codeExample),ky(3),ep(`runInView`,`always`)(`staggerChildren`,.1)(`initial`,CI(7,v))(`animate`,CI(8,v)),ky(),OE(c.staggerWords))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{h as StaggerExampleComponent};