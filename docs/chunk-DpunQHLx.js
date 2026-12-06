import{t as Qr}from"./chunk-CmR1o5NL.js";import"./chunk-BgLKPZfh.js";import{$ as SI,At as ic,B as MI,G as PE,Ht as op,Kt as rp,Nt as jy,Pt as kE,R as Ko,qt as sE,t as Tt,tt as UE,z as LE}from"./main-UZX4ZMEE.js";var C=()=>({scaleY:1});var D=()=>({scaleY:2});var h=(n,t)=>({duration:1,ease:`easeInOutCirc`,delay:n,repeat:t,repeatType:`mirror`});function I(n,t){if(n&1&&(Ko(0,`div`,3),op(1,`div`,4),ic()),n&2){let e=t.$index,a=UE();jy(),rp(`initial`,MI(3,C))(`animate`,MI(4,D))(`transition`,SI(5,h,e*.4,a.Infinity))}}var v=class n{delayItems=Array.from({length:16},(t,e)=>e);Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(e){return new(e||n)};static ɵcmp=sE({type:n,selectors:[[`app-delay-example`]],decls:5,vars:3,consts:[[1,`p-8`,`h-screen`],[`title`,`Delay Animation`,`description`,`Delay animation with delay property.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-4`,`h-[40px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`]],template:function(e,a){e&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),LE(3,I,2,8,`div`,3,kE),ic()()()),e&2&&(jy(),rp(`showBreadcrumbs`,!0)(`exampleTitle`,`Delay`)(`codeString`,a.codeExample),jy(2),PE(a.delayItems))},dependencies:[Qr,Tt],encapsulation:2,changeDetection:1})};export{v as DelayExampleComponent};