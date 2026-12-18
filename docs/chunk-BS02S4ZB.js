import{t as K}from"./chunk-Cx_2J45Q.js";import"./chunk-CNGRYRy4.js";import"./chunk-C5-Y-W35.js";import{o as x}from"./chunk-BKAX7SuU.js";import{It as Zo,Jt as dc,Lt as aE,Qt as fp,V as Do,X as Hy,_n as tp,bt as SI,hn as sp,pn as sc,t as xt,wn as xI,xt as TI}from"./main-EMGXG6OT.js";var b=()=>({opacity:0,scale:.6,y:40});var w=()=>({opacity:1,scale:1,y:0});var E=()=>({duration:.6});var _=e=>({opacity:0,scale:.6,y:40,transition:e});var C=()=>({duration:.4});function k(e,i){e&1&&(Zo(0,`div`)(1,`div`,6),TI(2,` Card `),sc()()),e&2&&(Hy(),sp(`initial`,SI(4,b))(`animate`,SI(5,w))(`exit`,xI(7,_,SI(6,E)))(`transition`,SI(9,C)))}var v=class e{show=Do(!0);toggle(){this.show.update(i=>!i)}codeExample=`<button (click)="show.set(!show())">Toggle</button>

<div *motionIf="show()">
  <div
    motionone
    [initial]="{ opacity: 0, scale: 0.6, y: 40 }"
    [animate]="{ opacity: 1, scale: 1, y: 0 }"
    [exit]="{ opacity: 0, scale: 0.6, y: 40, transition: { duration: 0.6 } }"
    [transition]="{ duration: 0.4 }"
  >
    Card
  </div>
</div>`;static ɵfac=function(o){return new(o||e)};static ɵcmp=aE({type:e,selectors:[[`app-presence-example`]],decls:7,vars:5,consts:[[1,`p-8`,`h-screen`],[`title`,`Exit Animations`,`description`,`*motionIf plays the exit animation before removing the element. Toggle again while it's leaving and it animates back in instead of disappearing.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`flex-col`,`gap-8`,`justify-center`,`items-center`,`min-h-[260px]`],[`type`,`button`,1,`toggle`,`px-16`,`py-8`,`text-sm`,`text-white`,`bg-gray-700`,`rounded-lg`,`hover:bg-gray-600`,3,`click`],[1,`h-[140px]`,`flex`,`items-center`],[4,`motionIf`],[`motionone`,``,1,`presence-card`,`flex`,`justify-center`,`items-center`,`w-[120px]`,`h-[120px]`,`text-black`,`bg-emerald-300`,`rounded-xl`,3,`initial`,`animate`,`exit`,`transition`]],template:function(o,a){o&1&&(Zo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`button`,3),fp(`click`,function(){return a.toggle()}),TI(4),sc(),Zo(5,`div`,4),tp(6,k,3,10,`div`,5),sc()()()()),o&2&&(Hy(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Exit Animations`)(`codeString`,a.codeExample),Hy(3),dc(` `,a.show()?`Hide`:`Show`,` `),Hy(2),sp(`motionIf`,a.show()))},dependencies:[K,xt,x],encapsulation:2,changeDetection:1})};export{v as PresenceExampleComponent};