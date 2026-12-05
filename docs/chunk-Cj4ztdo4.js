import{t as Qr}from"./chunk-9rr-QJth.js";import"./chunk-C0VyPPRP.js";import{D as CI,Et as ep,It as nc,L as Ko,Nt as ky,Ut as rE,_ as to,qt as tp,xt as bI}from"./main-IO6VN2SZ.js";var s=()=>({scaleY:1});var m=()=>({scaleY:2});var g=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`forwards`});var x=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`reverse`});var C=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`loop`});var F=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`mirror`});var f=class e{Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(l){return new(l||e)};static ɵcmp=rE({type:e,selectors:[[`app-repeat-example`]],decls:11,vars:31,consts:[[1,`p-8`,`h-screen`],[`title`,`Repeat Animation`,`description`,`Comparison of different repeat functions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-300`,`rounded-lg`,3,`initial`,`animate`,`transition`]],template:function(l,a){l&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),tp(4,`div`,4),nc(),Ko(5,`div`,3),tp(6,`div`,5),nc(),Ko(7,`div`,3),tp(8,`div`,5),nc(),Ko(9,`div`,3),tp(10,`div`,5),nc()()()()),l&2&&(ky(),ep(`showBreadcrumbs`,!0)(`exampleTitle`,`Repeat`)(`codeString`,a.codeExample),ky(3),ep(`initial`,CI(15,s))(`animate`,CI(16,m))(`transition`,bI(17,g,a.Infinity)),ky(2),ep(`initial`,CI(19,s))(`animate`,CI(20,m))(`transition`,bI(21,x,a.Infinity)),ky(2),ep(`initial`,CI(23,s))(`animate`,CI(24,m))(`transition`,bI(25,C,a.Infinity)),ky(2),ep(`initial`,CI(27,s))(`animate`,CI(28,m))(`transition`,bI(29,F,a.Infinity)))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{f as RepeatExampleComponent};