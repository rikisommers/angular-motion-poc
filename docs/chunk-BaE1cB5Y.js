import{t as m}from"./chunk-1J6Qs0JB.js";import{t as Qr}from"./chunk-sbULNsmd.js";import"./chunk-CVVEgMrF.js";import{Dt as xE,J as SE,M as If,N as Is,V as Mf,X as Va,m as $a,ot as bE,u as qs,ut as gf,v as Bm,y as Bo,yt as pv}from"./main-LPDL3L3A.js";var b=()=>({opacity:0,scale:.6,y:40});var w=()=>({opacity:1,scale:1,y:0});var E=()=>({duration:.6});var _=e=>({opacity:0,scale:.6,y:40,transition:e});var C=()=>({duration:.4});function k(e,i){e&1&&(Bo(0,`div`)(1,`div`,6),bE(2,` Card `),Va()()),e&2&&(Bm(),If(`initial`,SE(4,b))(`animate`,SE(5,w))(`exit`,xE(7,_,SE(6,E)))(`transition`,SE(9,C)))}var v=class e{show=Is(!0);toggle(){this.show.update(i=>!i)}codeExample=`<button (click)="show.set(!show())">Toggle</button>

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
</div>`;static ɵfac=function(o){return new(o||e)};static ɵcmp=pv({type:e,selectors:[[`app-presence-example`]],decls:7,vars:5,consts:[[1,`p-8`,`h-screen`],[`title`,`Exit Animations`,`description`,`*motionIf plays the exit animation before removing the element. Toggle again while it's leaving and it animates back in instead of disappearing.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`flex-col`,`gap-8`,`justify-center`,`items-center`,`min-h-[260px]`],[`type`,`button`,1,`toggle`,`px-16`,`py-8`,`text-sm`,`text-white`,`bg-gray-700`,`rounded-lg`,`hover:bg-gray-600`,3,`click`],[1,`h-[140px]`,`flex`,`items-center`],[4,`motionIf`],[`motionone`,``,1,`presence-card`,`flex`,`justify-center`,`items-center`,`w-[120px]`,`h-[120px]`,`text-black`,`bg-emerald-300`,`rounded-xl`,3,`initial`,`animate`,`exit`,`transition`]],template:function(o,a){o&1&&(Bo(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`button`,3),Mf(`click`,function(){return a.toggle()}),bE(4),Va(),Bo(5,`div`,4),gf(6,k,3,10,`div`,5),Va()()()()),o&2&&(Bm(),If(`showBreadcrumbs`,!0)(`exampleTitle`,`Exit Animations`)(`codeString`,a.codeExample),Bm(3),$a(` `,a.show()?`Hide`:`Show`,` `),Bm(2),If(`motionIf`,a.show()))},dependencies:[Qr,qs,m],encapsulation:2,changeDetection:1})};export{v as PresenceExampleComponent};