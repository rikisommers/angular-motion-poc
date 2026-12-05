import{t as Qr}from"./chunk-Bezp26cl.js";import"./chunk-CGUqdW-g.js";import{A as Hv,Dt as xE,J as SE,M as If,X as Va,Z as Vv,ft as jv,m as $a,ot as bE,u as qs,v as Bm,y as Bo,yt as pv}from"./main-D7E5XIGE.js";var v=()=>({});var w=()=>({opacity:0,y:20});var C=()=>({opacity:1,y:0});var S=()=>({type:`spring`,stiffness:400,damping:10});var b=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Bo(0,`div`,5),bE(1),Va()),e&2){let t=o.$implicit;If(`initial`,SE(4,w))(`animate`,SE(5,C))(`transition`,xE(7,b,SE(6,S))),Bm(),$a(` `,t,` `)}}var h=class e{staggerWords=[`Staggered`,`text`,`animation`,`example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=pv({type:e,selectors:[[`app-stagger-example`]],decls:7,vars:9,consts:[[1,`p-8`,`h-screen`],[`title`,`Stagger Children`,`description`,`Staggered animations triggered when entering viewport with automatic reset on exit.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`min-h-[400px]`],[1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`runInView`,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,c){t&1&&(Bo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3)(4,`div`,4),Vv(5,E,2,9,`div`,5,jv),Va()()()()()),t&2&&(Bm(),If(`showBreadcrumbs`,!0)(`exampleTitle`,`Stagger Children`)(`codeString`,c.codeExample),Bm(3),If(`runInView`,`always`)(`staggerChildren`,.1)(`initial`,SE(7,v))(`animate`,SE(8,v)),Bm(),Hv(c.staggerWords))},dependencies:[Qr,qs],encapsulation:2,changeDetection:1})};export{h as StaggerExampleComponent};