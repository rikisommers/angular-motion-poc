import{t as Qr}from"./chunk-Bezp26cl.js";import"./chunk-CGUqdW-g.js";import{A as Hv,J as SE,K as Qv,M as If,S as Df,X as Va,Z as Vv,ft as jv,h as AE,u as qs,v as Bm,y as Bo,yt as pv}from"./main-D7E5XIGE.js";var C=()=>({scaleY:1});var D=()=>({scaleY:2});var h=(n,t)=>({duration:1,ease:`easeInOutCirc`,delay:n,repeat:t,repeatType:`mirror`});function I(n,t){if(n&1&&(Bo(0,`div`,3),Df(1,`div`,4),Va()),n&2){let e=t.$index,a=Qv();Bm(),If(`initial`,SE(3,C))(`animate`,SE(4,D))(`transition`,AE(5,h,e*.4,a.Infinity))}}var v=class n{delayItems=Array.from({length:16},(t,e)=>e);Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(e){return new(e||n)};static ɵcmp=pv({type:n,selectors:[[`app-delay-example`]],decls:5,vars:3,consts:[[1,`p-8`,`h-screen`],[`title`,`Delay Animation`,`description`,`Delay animation with delay property.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-4`,`h-[40px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`]],template:function(e,a){e&1&&(Bo(0,`div`,0)(1,`block-example`,1)(2,`div`,2),Vv(3,I,2,8,`div`,3,jv),Va()()()),e&2&&(Bm(),If(`showBreadcrumbs`,!0)(`exampleTitle`,`Delay`)(`codeString`,a.codeExample),Bm(2),Hv(a.delayItems))},dependencies:[Qr,qs],encapsulation:2,changeDetection:1})};export{v as DelayExampleComponent};