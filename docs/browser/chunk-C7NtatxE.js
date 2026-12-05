import{t as Fr}from"./chunk-BRdMxRR8.js";import"./chunk-DIGtGY-Q.js";import{I as _m,L as aE,O as Sa,T as Oo,Z as mf,b as Jy,it as rE,yt as yf}from"./main-LKYGIKFT.js";import{t as Fo}from"./chunk-BvG6Pexa.js";var x=()=>({opacity:0,y:60});var y=()=>({opacity:1,y:0});var u=()=>({duration:.6});var v=class r{prevExample={path:`/examples/dynamic-list`,title:`Dynamic List`};nextExample={path:`/examples/basic`,title:`Basic Animation`};codeExample=`<!-- Animates the first time it scrolls into view -->
<div
  motionone
  runInView="once"
  [initial]="{ opacity: 0, y: 60 }"
  [animate]="{ opacity: 1, y: 0 }"
></div>

<!-- Resets when it leaves the viewport and replays every time it comes back -->
<div
  motionone
  runInView="always"
  [initial]="{ opacity: 0, y: 60 }"
  [animate]="{ opacity: 1, y: 0 }"
></div>`;static ɵfac=function(a){return new(a||r)};static ɵcmp=Jy({type:r,selectors:[[`app-in-view-example`]],decls:16,vars:17,consts:[[1,`p-8`,`h-screen`],[`title`,`Run In View`,`description`,`runInView='once' animates the first time the element scrolls into view; runInView='always' resets when it leaves and replays when it returns. Scroll this box down, then back up and down again.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`prevExample`,`nextExample`,`codeString`],[`content`,``,1,`in-view-scroller`,`flex`,`flex-col`,`items-center`,`w-full`,`h-[420px]`,`overflow-y-auto`],[1,`py-32`,`text-sm`,`text-gray-400`],[1,`shrink-0`,`h-[600px]`],[1,`flex`,`gap-16`],[1,`flex`,`flex-col`,`gap-4`,`items-center`],[`motionone`,``,`runInView`,`once`,1,`in-view-once`,`w-[120px]`,`h-[120px]`,`bg-orange-300`,`rounded-xl`,3,`initial`,`animate`,`transition`],[1,`text-sm`,`text-gray-300`],[`motionone`,``,`runInView`,`always`,1,`in-view-always`,`w-[120px]`,`h-[120px]`,`bg-violet-300`,`rounded-xl`,3,`initial`,`animate`,`transition`]],template:function(a,m){a&1&&(Oo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`p`,3),rE(4,`Scroll down ↓`),Sa(),yf(5,`div`,4),Oo(6,`div`,5)(7,`div`,6),yf(8,`div`,7),Oo(9,`span`,8),rE(10,`once`),Sa()(),Oo(11,`div`,6),yf(12,`div`,9),Oo(13,`span`,8),rE(14,`always`),Sa()()(),yf(15,`div`,4),Sa()()()),a&2&&(_m(),mf(`showBreadcrumbs`,!0)(`exampleTitle`,`Run In View`)(`prevExample`,m.prevExample)(`nextExample`,m.nextExample)(`codeString`,m.codeExample),_m(7),mf(`initial`,aE(11,x))(`animate`,aE(12,y))(`transition`,aE(13,u)),_m(4),mf(`initial`,aE(14,x))(`animate`,aE(15,y))(`transition`,aE(16,u)))},dependencies:[Fr,Fo],encapsulation:2,changeDetection:1})};export{v as InViewExampleComponent};