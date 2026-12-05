import{t as Qr}from"./chunk-Bqt5wu-c.js";import"./chunk-CRS0q5J3.js";import{A as Gf,Bt as sI,D as Ey,N as Ka,Qt as zo,_ as to,it as Wf,pt as aI,tt as Uv}from"./main-F2G4IOWR.js";var s=()=>({scaleY:1});var m=()=>({scaleY:2});var g=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`forwards`});var x=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`reverse`});var C=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`loop`});var F=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`mirror`});var f=class e{Infinity=1/0;codeExample=`<div
  motionone
  [initial]="{ scaleY: 1 }"
  [animate]="{ scaleY: 2 }"
  [transition]="{
    duration: 2,
    ease: 'easeInOutCirc',
    repeat: Infinity,
    repeatType: 'forwards'
  }"
  class="w-[64px] h-[64px] rounded-lg bg-yellow-300"
></div>`;static ɵfac=function(l){return new(l||e)};static ɵcmp=Uv({type:e,selectors:[[`app-repeat-example`]],decls:11,vars:31,consts:[[1,`p-8`,`h-screen`],[`title`,`Repeat Animation`,`description`,`Comparison of different repeat functions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-300`,`rounded-lg`,3,`initial`,`animate`,`transition`]],template:function(l,a){l&1&&(zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),Gf(4,`div`,4),Ka(),zo(5,`div`,3),Gf(6,`div`,5),Ka(),zo(7,`div`,3),Gf(8,`div`,5),Ka(),zo(9,`div`,3),Gf(10,`div`,5),Ka()()()()),l&2&&(Ey(),Wf(`showBreadcrumbs`,!0)(`exampleTitle`,`Repeat`)(`codeString`,a.codeExample),Ey(3),Wf(`initial`,sI(15,s))(`animate`,sI(16,m))(`transition`,aI(17,g,a.Infinity)),Ey(2),Wf(`initial`,sI(19,s))(`animate`,sI(20,m))(`transition`,aI(21,x,a.Infinity)),Ey(2),Wf(`initial`,sI(23,s))(`animate`,sI(24,m))(`transition`,aI(25,C,a.Infinity)),Ey(2),Wf(`initial`,sI(27,s))(`animate`,sI(28,m))(`transition`,aI(29,F,a.Infinity)))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{f as RepeatExampleComponent};