import{t as Qr}from"./chunk-CdRkgTFe.js";import"./chunk-BjO2LpPU.js";import{H as Ko,P as Hy,fn as xI,ot as SI,rn as sp,t as Tt,tn as sc,xt as aE,zt as ip}from"./main-6FQCOLDP.js";var s=()=>({scaleY:1});var m=()=>({scaleY:2});var g=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`forwards`});var x=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`reverse`});var C=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`loop`});var F=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`mirror`});var f=class e{Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(l){return new(l||e)};static ɵcmp=aE({type:e,selectors:[[`app-repeat-example`]],decls:11,vars:31,consts:[[1,`p-8`,`h-screen`],[`title`,`Repeat Animation`,`description`,`Comparison of different repeat functions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-300`,`rounded-lg`,3,`initial`,`animate`,`transition`]],template:function(l,a){l&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),sp(4,`div`,4),sc(),Ko(5,`div`,3),sp(6,`div`,5),sc(),Ko(7,`div`,3),sp(8,`div`,5),sc(),Ko(9,`div`,3),sp(10,`div`,5),sc()()()()),l&2&&(Hy(),ip(`showBreadcrumbs`,!0)(`exampleTitle`,`Repeat`)(`codeString`,a.codeExample),Hy(3),ip(`initial`,SI(15,s))(`animate`,SI(16,m))(`transition`,xI(17,g,a.Infinity)),Hy(2),ip(`initial`,SI(19,s))(`animate`,SI(20,m))(`transition`,xI(21,x,a.Infinity)),Hy(2),ip(`initial`,SI(23,s))(`animate`,SI(24,m))(`transition`,xI(25,C,a.Infinity)),Hy(2),ip(`initial`,SI(27,s))(`animate`,SI(28,m))(`transition`,xI(29,F,a.Infinity)))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{f as RepeatExampleComponent};