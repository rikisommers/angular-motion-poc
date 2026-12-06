import{t as Qr}from"./chunk-CdRkgTFe.js";import"./chunk-BjO2LpPU.js";import{H as Ko,P as Hy,U as LE,Z as PE,fn as xI,j as FE,kt as dc,ot as SI,st as TI,t as Tt,tn as sc,xt as aE,zt as ip}from"./main-6FQCOLDP.js";var v=()=>({});var w=()=>({opacity:0,y:20});var C=()=>({opacity:1,y:0});var S=()=>({type:`spring`,stiffness:400,damping:10});var b=e=>({duration:.6,ease:e});function E(e,o){if(e&1&&(Ko(0,`div`,5),TI(1),sc()),e&2){let t=o.$implicit;ip(`initial`,SI(4,w))(`animate`,SI(5,C))(`transition`,xI(7,b,SI(6,S))),Hy(),dc(` `,t,` `)}}var h=class e{staggerWords=[`Staggered`,`text`,`animation`,`example`];codeExample=`<div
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
</div>`;static ɵfac=function(t){return new(t||e)};static ɵcmp=aE({type:e,selectors:[[`app-stagger-example`]],decls:7,vars:9,consts:[[1,`p-8`,`h-screen`],[`title`,`Stagger Children`,`description`,`Staggered animations triggered when entering viewport with automatic reset on exit.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`min-h-[400px]`],[1,`text-center`],[`motionone`,``,1,`flex`,`flex-wrap`,`gap-2`,`justify-center`,`text-2xl`,`font-bold`,3,`runInView`,`staggerChildren`,`initial`,`animate`],[`motionone`,``,1,`inline-block`,`px-3`,`py-2`,`text-black`,`text-white`,`bg-yellow-300`,`rounded-md`,3,`initial`,`animate`,`transition`]],template:function(t,c){t&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3)(4,`div`,4),PE(5,E,2,9,`div`,5,LE),sc()()()()()),t&2&&(Hy(),ip(`showBreadcrumbs`,!0)(`exampleTitle`,`Stagger Children`)(`codeString`,c.codeExample),Hy(3),ip(`runInView`,`always`)(`staggerChildren`,.1)(`initial`,SI(7,v))(`animate`,SI(8,v)),Hy(),FE(c.staggerWords))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{h as StaggerExampleComponent};