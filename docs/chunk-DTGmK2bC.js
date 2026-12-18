import{t as K}from"./chunk-Cx_2J45Q.js";import"./chunk-CNGRYRy4.js";import"./chunk-C5-Y-W35.js";import{Bt as ap,It as Zo,Lt as aE,X as Hy,bt as SI,hn as sp,pn as sc,t as xt,wn as xI}from"./main-EMGXG6OT.js";var s=()=>({scaleY:1});var m=()=>({scaleY:2});var g=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`forwards`});var x=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`reverse`});var C=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`loop`});var F=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`mirror`});var f=class e{Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(l){return new(l||e)};static ɵcmp=aE({type:e,selectors:[[`app-repeat-example`]],decls:11,vars:31,consts:[[1,`p-8`,`h-screen`],[`title`,`Repeat Animation`,`description`,`Comparison of different repeat functions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-300`,`rounded-lg`,3,`initial`,`animate`,`transition`]],template:function(l,a){l&1&&(Zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),ap(4,`div`,4),sc(),Zo(5,`div`,3),ap(6,`div`,5),sc(),Zo(7,`div`,3),ap(8,`div`,5),sc(),Zo(9,`div`,3),ap(10,`div`,5),sc()()()()),l&2&&(Hy(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Repeat`)(`codeString`,a.codeExample),Hy(3),sp(`initial`,SI(15,s))(`animate`,SI(16,m))(`transition`,xI(17,g,a.Infinity)),Hy(2),sp(`initial`,SI(19,s))(`animate`,SI(20,m))(`transition`,xI(21,x,a.Infinity)),Hy(2),sp(`initial`,SI(23,s))(`animate`,SI(24,m))(`transition`,xI(25,C,a.Infinity)),Hy(2),sp(`initial`,SI(27,s))(`animate`,SI(28,m))(`transition`,xI(29,F,a.Infinity)))},dependencies:[K,xt],encapsulation:2,changeDetection:1})};export{f as RepeatExampleComponent};