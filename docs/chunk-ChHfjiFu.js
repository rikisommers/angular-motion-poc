import{t as Qr}from"./chunk-sbULNsmd.js";import"./chunk-CVVEgMrF.js";import{J as SE,M as If,S as Df,X as Va,ot as bE,u as qs,v as Bm,y as Bo,yt as pv}from"./main-LPDL3L3A.js";var d=()=>({opacity:0,y:60});var u=()=>({opacity:1,y:0});var y=()=>({duration:.6});var w=class p{codeExample=`<!-- Animates the first time it scrolls into view -->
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
></div>`;static ɵfac=function(a){return new(a||p)};static ɵcmp=pv({type:p,selectors:[[`app-in-view-example`]],decls:16,vars:15,consts:[[1,`p-8`,`h-screen`],[`title`,`Run In View`,`description`,`runInView='once' animates the first time the element scrolls into view; runInView='always' resets when it leaves and replays when it returns. Scroll this box down, then back up and down again.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`in-view-scroller`,`flex`,`flex-col`,`items-center`,`w-full`,`h-[420px]`,`overflow-y-auto`],[1,`py-32`,`text-sm`,`text-gray-400`],[1,`shrink-0`,`h-[600px]`],[1,`flex`,`gap-16`],[1,`flex`,`flex-col`,`gap-4`,`items-center`],[`motionone`,``,`runInView`,`once`,1,`in-view-once`,`w-[120px]`,`h-[120px]`,`bg-orange-300`,`rounded-xl`,3,`initial`,`animate`,`transition`],[1,`text-sm`,`text-gray-300`],[`motionone`,``,`runInView`,`always`,1,`in-view-always`,`w-[120px]`,`h-[120px]`,`bg-violet-300`,`rounded-xl`,3,`initial`,`animate`,`transition`]],template:function(a,x){a&1&&(Bo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`p`,3),bE(4,`Scroll down ↓`),Va(),Df(5,`div`,4),Bo(6,`div`,5)(7,`div`,6),Df(8,`div`,7),Bo(9,`span`,8),bE(10,`once`),Va()(),Bo(11,`div`,6),Df(12,`div`,9),Bo(13,`span`,8),bE(14,`always`),Va()()(),Df(15,`div`,4),Va()()()),a&2&&(Bm(),If(`showBreadcrumbs`,!0)(`exampleTitle`,`Run In View`)(`codeString`,x.codeExample),Bm(7),If(`initial`,SE(9,d))(`animate`,SE(10,u))(`transition`,SE(11,y)),Bm(4),If(`initial`,SE(12,d))(`animate`,SE(13,u))(`transition`,SE(14,y)))},dependencies:[Qr,qs],encapsulation:2,changeDetection:1})};export{w as InViewExampleComponent};