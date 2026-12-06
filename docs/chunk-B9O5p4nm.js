import{t as Qr}from"./chunk-Cg9uwhGA.js";import"./chunk-FK3svrzo.js";import{H as MI,Ut as np,Wt as oc,Xt as rp,Zt as sE,an as wI,i as cs,j as Fy,z as Ko}from"./main-D7RZBJVS.js";var d=()=>({opacity:0,y:60});var u=()=>({opacity:1,y:0});var y=()=>({duration:.6});var w=class p{codeExample=`<!-- Animates the first time it scrolls into view -->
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
></div>`;static ɵfac=function(a){return new(a||p)};static ɵcmp=sE({type:p,selectors:[[`app-in-view-example`]],decls:16,vars:15,consts:[[1,`p-8`,`h-screen`],[`title`,`Run In View`,`description`,`runInView='once' animates the first time the element scrolls into view; runInView='always' resets when it leaves and replays when it returns. Scroll this box down, then back up and down again.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`in-view-scroller`,`flex`,`flex-col`,`items-center`,`w-full`,`h-[420px]`,`overflow-y-auto`],[1,`py-32`,`text-sm`,`text-gray-400`],[1,`shrink-0`,`h-[600px]`],[1,`flex`,`gap-16`],[1,`flex`,`flex-col`,`gap-4`,`items-center`],[`motionone`,``,`runInView`,`once`,1,`in-view-once`,`w-[120px]`,`h-[120px]`,`bg-orange-300`,`rounded-xl`,3,`initial`,`animate`,`transition`],[1,`text-sm`,`text-gray-300`],[`motionone`,``,`runInView`,`always`,1,`in-view-always`,`w-[120px]`,`h-[120px]`,`bg-violet-300`,`rounded-xl`,3,`initial`,`animate`,`transition`]],template:function(a,x){a&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`p`,3),wI(4,`Scroll down ↓`),oc(),rp(5,`div`,4),Ko(6,`div`,5)(7,`div`,6),rp(8,`div`,7),Ko(9,`span`,8),wI(10,`once`),oc()(),Ko(11,`div`,6),rp(12,`div`,9),Ko(13,`span`,8),wI(14,`always`),oc()()(),rp(15,`div`,4),oc()()()),a&2&&(Fy(),np(`showBreadcrumbs`,!0)(`exampleTitle`,`Run In View`)(`codeString`,x.codeExample),Fy(7),np(`initial`,MI(9,d))(`animate`,MI(10,u))(`transition`,MI(11,y)),Fy(4),np(`initial`,MI(12,d))(`animate`,MI(13,u))(`transition`,MI(14,y)))},dependencies:[Qr,cs],encapsulation:2,changeDetection:1})};export{w as InViewExampleComponent};