import{t as Qr}from"./chunk-9rr-QJth.js";import"./chunk-C0VyPPRP.js";import{D as CI,Et as ep,F as HE,G as OE,It as nc,L as Ko,Nt as ky,T as AE,Ut as rE,Y as RE,_ as to,pt as _I,qt as tp}from"./main-IO6VN2SZ.js";var C=()=>({scaleY:1});var D=()=>({scaleY:2});var h=(n,t)=>({duration:1,ease:`easeInOutCirc`,delay:n,repeat:t,repeatType:`mirror`});function I(n,t){if(n&1&&(Ko(0,`div`,3),tp(1,`div`,4),nc()),n&2){let e=t.$index,a=HE();ky(),ep(`initial`,CI(3,C))(`animate`,CI(4,D))(`transition`,_I(5,h,e*.4,a.Infinity))}}var v=class n{delayItems=Array.from({length:16},(t,e)=>e);Infinity=1/0;codeExample=`<div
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
></div>`;static ɵfac=function(e){return new(e||n)};static ɵcmp=rE({type:n,selectors:[[`app-delay-example`]],decls:5,vars:3,consts:[[1,`p-8`,`h-screen`],[`title`,`Delay Animation`,`description`,`Delay animation with delay property.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`gap-8`,`justify-center`,`items-center`],[1,`flex`,`gap-2`,`items-center`],[`motionone`,``,1,`w-4`,`h-[40px]`,`rounded-lg`,`bg-yellow-300`,3,`initial`,`animate`,`transition`]],template:function(e,a){e&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2),RE(3,I,2,8,`div`,3,AE),nc()()()),e&2&&(ky(),ep(`showBreadcrumbs`,!0)(`exampleTitle`,`Delay`)(`codeString`,a.codeExample),ky(2),OE(a.delayItems))},dependencies:[Qr,to],encapsulation:2,changeDetection:1})};export{v as DelayExampleComponent};