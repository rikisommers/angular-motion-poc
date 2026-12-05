import{t as Qr}from"./chunk-Bezp26cl.js";import"./chunk-CGUqdW-g.js";import{Dt as xE,J as SE,M as If,S as Df,X as Va,u as qs,v as Bm,y as Bo,yt as pv}from"./main-D7E5XIGE.js";var s=()=>({scaleY:1});var m=()=>({scaleY:2});var g=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`forwards`});var x=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`reverse`});var C=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`loop`});var F=e=>({duration:2,ease:`easeInOutCirc`,repeat:e,repeatType:`mirror`});var f=class e{Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(l){return new(l||e)};static ɵcmp=pv({type:e,selectors:[[`app-repeat-example`]],decls:11,vars:31,consts:[[1,`p-8`,`h-screen`],[`title`,`Repeat Animation`,`description`,`Comparison of different repeat functions.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`],[`motionone`,``,1,`w-[64px]`,`h-[64px]`,`bg-yellow-300`,`rounded-lg`,3,`initial`,`animate`,`transition`]],template:function(l,a){l&1&&(Bo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`div`,3),Df(4,`div`,4),Va(),Bo(5,`div`,3),Df(6,`div`,5),Va(),Bo(7,`div`,3),Df(8,`div`,5),Va(),Bo(9,`div`,3),Df(10,`div`,5),Va()()()()),l&2&&(Bm(),If(`showBreadcrumbs`,!0)(`exampleTitle`,`Repeat`)(`codeString`,a.codeExample),Bm(3),If(`initial`,SE(15,s))(`animate`,SE(16,m))(`transition`,xE(17,g,a.Infinity)),Bm(2),If(`initial`,SE(19,s))(`animate`,SE(20,m))(`transition`,xE(21,x,a.Infinity)),Bm(2),If(`initial`,SE(23,s))(`animate`,SE(24,m))(`transition`,xE(25,C,a.Infinity)),Bm(2),If(`initial`,SE(27,s))(`animate`,SE(28,m))(`transition`,xE(29,F,a.Infinity)))},dependencies:[Qr,qs],encapsulation:2,changeDetection:1})};export{f as RepeatExampleComponent};