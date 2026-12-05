import{t as Qr}from"./chunk-DQLHtGJY.js";import"./chunk-DBoPWINS.js";import{t as m}from"./chunk-CZ1m0FJU.js";import{A as Fy,Et as cp,H as NI,Ht as np,L as Kf,R as Ko,Rt as lc,Ut as oc,V as MI,Xt as sE,an as wo,i as cs,in as wI}from"./main-ABZPHIBB.js";var b=()=>({opacity:0,scale:.6,y:40});var w=()=>({opacity:1,scale:1,y:0});var E=()=>({duration:.6});var _=e=>({opacity:0,scale:.6,y:40,transition:e});var C=()=>({duration:.4});function k(e,i){e&1&&(Ko(0,`div`)(1,`div`,6),wI(2,` Card `),oc()()),e&2&&(Fy(),np(`initial`,MI(4,b))(`animate`,MI(5,w))(`exit`,NI(7,_,MI(6,E)))(`transition`,MI(9,C)))}var v=class e{show=wo(!0);toggle(){this.show.update(i=>!i)}codeExample=`<button (click)="show.set(!show())">Toggle</button>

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
</div>`;static ɵfac=function(o){return new(o||e)};static ɵcmp=sE({type:e,selectors:[[`app-presence-example`]],decls:7,vars:5,consts:[[1,`p-8`,`h-screen`],[`title`,`Exit Animations`,`description`,`*motionIf plays the exit animation before removing the element. Toggle again while it's leaving and it animates back in instead of disappearing.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`flex-col`,`gap-8`,`justify-center`,`items-center`,`min-h-[260px]`],[`type`,`button`,1,`toggle`,`px-16`,`py-8`,`text-sm`,`text-white`,`bg-gray-700`,`rounded-lg`,`hover:bg-gray-600`,3,`click`],[1,`h-[140px]`,`flex`,`items-center`],[4,`motionIf`],[`motionone`,``,1,`presence-card`,`flex`,`justify-center`,`items-center`,`w-[120px]`,`h-[120px]`,`text-black`,`bg-emerald-300`,`rounded-xl`,3,`initial`,`animate`,`exit`,`transition`]],template:function(o,a){o&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`button`,3),cp(`click`,function(){return a.toggle()}),wI(4),oc(),Ko(5,`div`,4),Kf(6,k,3,10,`div`,5),oc()()()()),o&2&&(Fy(),np(`showBreadcrumbs`,!0)(`exampleTitle`,`Exit Animations`)(`codeString`,a.codeExample),Fy(3),lc(` `,a.show()?`Hide`:`Show`,` `),Fy(2),np(`motionIf`,a.show()))},dependencies:[Qr,cs,m],encapsulation:2,changeDetection:1})};export{v as PresenceExampleComponent};