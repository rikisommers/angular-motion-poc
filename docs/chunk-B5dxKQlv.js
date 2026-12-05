import{t as Qr}from"./chunk-Bqt5wu-c.js";import"./chunk-CRS0q5J3.js";import{A as Gf,Bt as sI,D as Ey,N as Ka,Nt as nI,Qt as zo,_ as to,it as Wf,tt as Uv}from"./main-F2G4IOWR.js";var d=()=>({opacity:0,y:60});var u=()=>({opacity:1,y:0});var y=()=>({duration:.6});var w=class p{codeExample=`<!-- Animates the first time it scrolls into view -->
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
></div>`;static ɵfac=function(a){return new(a||p)};static ɵcmp=Uv({type:p,selectors:[[`app-in-view-example`]],decls:16,vars:15,consts:[[1,`p-8`,`h-screen`],[`title`,`Run In View`,`description`,`runInView='once' animates the first time the element scrolls into view; runInView='always' resets when it leaves and replays when it returns. Scroll this box down, then back up and down again.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`in-view-scroller`,`flex`,`flex-col`,`items-center`,`w-full`,`h-[420px]`,`overflow-y-auto`],[1,`py-32`,`text-sm`,`text-gray-400`],[1,`shrink-0`,`h-[600px]`],[1,`flex`,`gap-16`],[1,`flex`,`flex-col`,`gap-4`,`items-center`],[`motionone`,``,`runInView`,`once`,1,`in-view-once`,`w-[120px]`,`h-[120px]`,`bg-orange-300`,`rounded-xl`,3,`initial`,`animate`,`transition`],[1,`text-sm`,`text-gray-300`],[`motionone`,``,`runInView`,`always`,1,`in-view-always`,`w-[120px]`,`h-[120px]`,`bg-violet-300`,`rounded-xl`,3,`initial`,`animate`,`transition`]],template:function(a,x){a&1&&(zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`p`,3),nI(4,`Scroll down ↓`),Ka(),Gf(5,`div`,4),zo(6,`div`,5)(7,`div`,6),Gf(8,`div`,7),zo(9,`span`,8),nI(10,`once`),Ka()(),zo(11,`div`,6),Gf(12,`div`,9),zo(13,`span`,8),nI(14,`always`),Ka()()(),Gf(15,`div`,4),Ka()()()),a&2&&(Ey(),Wf(`showBreadcrumbs`,!0)(`exampleTitle`,`Run In View`)(`codeString`,x.codeExample),Ey(7),Wf(`initial`,sI(9,d))(`animate`,sI(10,u))(`transition`,sI(11,y)),Ey(4),Wf(`initial`,sI(12,d))(`animate`,sI(13,u))(`transition`,sI(14,y)))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{w as InViewExampleComponent};