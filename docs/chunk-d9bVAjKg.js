import{t as Qr}from"./chunk-CdRkgTFe.js";import"./chunk-BjO2LpPU.js";import{t as m}from"./chunk-ChJCmyCO.js";import{At as dp,H as Ko,P as Hy,Pt as ep,fn as xI,kt as dc,ot as SI,st as TI,t as Tt,tn as sc,un as wo,xt as aE,zt as ip}from"./main-6FQCOLDP.js";var b=()=>({opacity:0,scale:.6,y:40});var w=()=>({opacity:1,scale:1,y:0});var E=()=>({duration:.6});var _=e=>({opacity:0,scale:.6,y:40,transition:e});var C=()=>({duration:.4});function k(e,i){e&1&&(Ko(0,`div`)(1,`div`,6),TI(2,` Card `),sc()()),e&2&&(Hy(),ip(`initial`,SI(4,b))(`animate`,SI(5,w))(`exit`,xI(7,_,SI(6,E)))(`transition`,SI(9,C)))}var v=class e{show=wo(!0);toggle(){this.show.update(i=>!i)}codeExample=`<button (click)="show.set(!show())">Toggle</button>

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
</div>`;static ɵfac=function(o){return new(o||e)};static ɵcmp=aE({type:e,selectors:[[`app-presence-example`]],decls:7,vars:5,consts:[[1,`p-8`,`h-screen`],[`title`,`Exit Animations`,`description`,`*motionIf plays the exit animation before removing the element. Toggle again while it's leaving and it animates back in instead of disappearing.`,`language`,`html`,3,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`flex-col`,`gap-8`,`justify-center`,`items-center`,`min-h-[260px]`],[`type`,`button`,1,`toggle`,`px-16`,`py-8`,`text-sm`,`text-white`,`bg-gray-700`,`rounded-lg`,`hover:bg-gray-600`,3,`click`],[1,`h-[140px]`,`flex`,`items-center`],[4,`motionIf`],[`motionone`,``,1,`presence-card`,`flex`,`justify-center`,`items-center`,`w-[120px]`,`h-[120px]`,`text-black`,`bg-emerald-300`,`rounded-xl`,3,`initial`,`animate`,`exit`,`transition`]],template:function(o,a){o&1&&(Ko(0,`div`,0)(1,`block-example`,1)(2,`div`,2)(3,`button`,3),dp(`click`,function(){return a.toggle()}),TI(4),sc(),Ko(5,`div`,4),ep(6,k,3,10,`div`,5),sc()()()()),o&2&&(Hy(),ip(`showBreadcrumbs`,!0)(`exampleTitle`,`Exit Animations`)(`codeString`,a.codeExample),Hy(3),dc(` `,a.show()?`Hide`:`Show`,` `),Hy(2),ip(`motionIf`,a.show()))},dependencies:[Qr,Tt,m],encapsulation:2,changeDetection:1})};export{v as PresenceExampleComponent};