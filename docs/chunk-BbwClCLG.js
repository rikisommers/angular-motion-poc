import{t as Qr}from"./chunk-DOtt3FoW.js";import"./chunk-jZvLRBDx.js";import{$t as lE,B as FE,N as $y,Ot as ac,P as AI,Y as Ko,Yt as jE,cn as qE,fn as sp,kt as ap,t as xt,tt as OI,vt as VE}from"./main-XQJ72CNK.js";var C=()=>({scaleY:1});var D=()=>({scaleY:2});var h=(n,t)=>({duration:1,ease:`easeInOutCirc`,delay:n,repeat:t,repeatType:`mirror`});function I(n,t){if(n&1&&(Ko(0,`div`,3),ap(1,`div`,4),ac()),n&2){let e=t.$index,a=qE();$y(),sp(`initial`,AI(3,C))(`animate`,AI(4,D))(`transition`,OI(5,h,e*.4,a.Infinity))}}var v=class n{delayItems=Array.from({length:16},(t,e)=>e);Infinity=1/0;codeExample=`<div
  motionone
  [initial]="{ scaleY: 1 }"
  [animate]="{ scaleY: 2 }"
  [transition]="{
    duration: 1,
    ease: 'easeInOutCirc',
    delay: 0.4,
    repeat: Infinity,
    repeatType: 'mirror'
  }"
  class="w-4 h-[40px] rounded-lg bg-yellow-300"
></div>`;static ɵfac=function(e){return new(e||n)};static ɵcmp=lE({type:n,selectors:[[`app-delay-example`]],decls:5,vars:3,consts:[[1,`p-8`,`h-screen`],[`title`,`Delay Animation`,`description`,`Delay animation with delay property.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-4`,`h-[40px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`]],template:function(e,a){e&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),jE(3,I,2,8,`div`,3,FE),ac()()()),e&2&&($y(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Delay`)(`codeString`,a.codeExample),$y(2),VE(a.delayItems))},dependencies:[Qr,xt],encapsulation:2,changeDetection:1})};export{v as DelayExampleComponent};