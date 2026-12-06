import{t as Qr}from"./chunk-BnfkgkOG.js";import"./chunk-BR5qlnyT.js";import{Dt as ac,J as Ko,M as $y,N as AI,Ot as ap,Qt as lE,dn as sp,ft as RI,t as xt}from"./main-GK4B5KMT.js";var s=()=>({scaleY:1});var m=()=>({scaleY:2});var g=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`forwards`});var x=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`reverse`});var C=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`loop`});var F=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`mirror`});var f=class e{Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(l){return new(l||e)};static ɵcmp=lE({type:e,selectors:[[`app-repeat-example`]],decls:11,vars:31,consts:[[1,`p-8`,`h-screen`],[`title`,`Repeat Animation`,`description`,`Comparison of different repeat functions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-300`,`rounded-lg`,3,`initial`,`animate`,`transition`]],template:function(l,a){l&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),ap(4,`div`,4),ac(),Ko(5,`div`,3),ap(6,`div`,5),ac(),Ko(7,`div`,3),ap(8,`div`,5),ac(),Ko(9,`div`,3),ap(10,`div`,5),ac()()()()),l&2&&($y(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Repeat`)(`codeString`,a.codeExample),$y(3),sp(`initial`,AI(15,s))(`animate`,AI(16,m))(`transition`,RI(17,g,a.Infinity)),$y(2),sp(`initial`,AI(19,s))(`animate`,AI(20,m))(`transition`,RI(21,x,a.Infinity)),$y(2),sp(`initial`,AI(23,s))(`animate`,AI(24,m))(`transition`,RI(25,C,a.Infinity)),$y(2),sp(`initial`,AI(27,s))(`animate`,AI(28,m))(`transition`,RI(29,F,a.Infinity)))},dependencies:[Qr,xt],encapsulation:2,changeDetection:1})};export{f as RepeatExampleComponent};