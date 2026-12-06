import{t as Qr}from"./chunk-CRnmRlrK.js";import"./chunk-CGQnVb81.js";import{t as m}from"./chunk-f12pzobh.js";import{Et as ac,Ht as fc,M as AI,Ut as fp,Zt as lE,bn as wo,dt as RI,j as $y,kt as bI,pn as tp,q as Ko,t as wt,un as sp}from"./main-4MPEHJES.js";var b=()=>({opacity:0,scale:.6,y:40});var w=()=>({opacity:1,scale:1,y:0});var E=()=>({duration:.6});var _=e=>({opacity:0,scale:.6,y:40,transition:e});var C=()=>({duration:.4});function k(e,i){e&1&&(Ko(0,`div`)(1,`div`,6),bI(2,` Card `),ac()()),e&2&&($y(),sp(`initial`,AI(4,b))(`animate`,AI(5,w))(`exit`,RI(7,_,AI(6,E)))(`transition`,AI(9,C)))}var v=class e{show=wo(!0);toggle(){this.show.update(i=>!i)}codeExample=`<button (click)="show.set(!show())">Toggle</button>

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
</div>`;static ɵfac=function(o){return new(o||e)};static ɵcmp=lE({type:e,selectors:[[`app-presence-example`]],decls:7,vars:5,consts:[[1,`p-8`,`h-screen`],[`title`,`Exit Animations`,`description`,`*motionIf plays the exit animation before removing the element. Toggle again while it's leaving and it animates back in instead of disappearing.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`flex-col`,`gap-8`,`justify-center`,`items-center`,`min-h-[260px]`],[`type`,`button`,1,`toggle`,`px-16`,`py-8`,`text-sm`,`text-white`,`bg-gray-700`,`rounded-lg`,`hover:bg-gray-600`,3,`click`],[1,`h-[140px]`,`flex`,`items-center`],[4,`motionIf`],[`motionone`,``,1,`presence-card`,`flex`,`justify-center`,`items-center`,`w-[120px]`,`h-[120px]`,`text-black`,`bg-emerald-300`,`rounded-xl`,3,`initial`,`animate`,`exit`,`transition`]],template:function(o,a){o&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`button`,3),fp(`click`,function(){return a.toggle()}),bI(4),ac(),Ko(5,`div`,4),tp(6,k,3,10,`div`,5),ac()()()()),o&2&&($y(),sp(`showBreadcrumbs`,!0)(`exampleTitle`,`Exit Animations`)(`codeString`,a.codeExample),$y(3),fc(` `,a.show()?`Hide`:`Show`,` `),$y(2),sp(`motionIf`,a.show()))},dependencies:[Qr,wt,m],encapsulation:2,changeDetection:1})};export{v as PresenceExampleComponent};