import{t as K}from"./chunk-BVGBHS7B.js";import"./chunk-Kqo-1UR1.js";import"./chunk-CvDETDjT.js";import{Bt as ap,I as AI,It as Zo,Lt as aE,W as FE,X as Hy,bt as SI,dt as PE,hn as sp,kt as WE,nt as LE,pn as sc,t as xt}from"./main-ZONMGFEY.js";var C=()=>({scaleY:1});var D=()=>({scaleY:2});var h=(n,t)=>({duration:1,ease:`easeInOutCirc`,delay:n,repeat:t,repeatType:`mirror`});function I(n,t){if(n&1&&(Zo(0,`div`,3),ap(1,`div`,4),sc()),n&2){let e=t.$index,a=WE();Hy(),sp(`initial`,SI(3,C))(`animate`,SI(4,D))(`transition`,AI(5,h,e*.4,a.Infinity))}}var v=class n{delayItems=Array.from({length:16},(t,e)=>e);Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(e){return new(e||n)};static ɵcmp=aE({type:n,selectors:[[`app-delay-example`]],decls:5,vars:3,consts:[[1,`p-8`,`h-screen`],[`title`,`Delay Animation`,`description`,`Delay animation with delay property.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-4`,`h-[40px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`]],template:function(e,a){e&1&&(Zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2),PE(3,I,2,8,`div`,3,LE),sc()()()),e&2&&(Hy(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Delay`)(`codeString`,a.codeExample),Hy(2),FE(a.delayItems))},dependencies:[K,xt],encapsulation:2,changeDetection:1})};export{v as DelayExampleComponent};