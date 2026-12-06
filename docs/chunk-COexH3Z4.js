import{t as Qr}from"./chunk-hp75G9JF.js";import"./chunk-CvzpnAqH.js";import{Ct as ap,E as By,N as GE,Tt as cE,W as Ko,en as sc,et as PE,j as FE,nn as sp,pn as xI,st as RI,t as Tt,zt as jE}from"./main-Z3HMB2GX.js";var C=()=>({scaleY:1});var D=()=>({scaleY:2});var h=(n,t)=>({duration:1,ease:`easeInOutCirc`,delay:n,repeat:t,repeatType:`mirror`});function I(n,t){if(n&1&&(Ko(0,`div`,3),ap(1,`div`,4),sc()),n&2){let e=t.$index,a=GE();By(),sp(`initial`,xI(3,C))(`animate`,xI(4,D))(`transition`,RI(5,h,e*.4,a.Infinity))}}var v=class n{delayItems=Array.from({length:16},(t,e)=>e);Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(e){return new(e||n)};static ɵcmp=cE({type:n,selectors:[[`app-delay-example`]],decls:5,vars:3,consts:[[1,`p-8`,`h-screen`],[`title`,`Delay Animation`,`description`,`Delay animation with delay property.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-4`,`h-[40px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`]],template:function(e,a){e&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),FE(3,I,2,8,`div`,3,PE),sc()()()),e&2&&(By(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Delay`)(`codeString`,a.codeExample),By(2),jE(a.delayItems))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{v as DelayExampleComponent};