import{t as Qr}from"./chunk-D1d_CfNQ.js";import"./chunk-CofTBAtm.js";import{Bt as uh,C as Ey,D as I,Dt as nI,E as Gf,Et as mr,Ft as sp,G as SE,Ht as vo,J as Uf,K as Te,Pt as sI,Q as Wf,Qt as v,Rt as uE,S as Cl,St as mE,Ut as wE,Wt as xE,Y as Uv,_ as c,_t as gp,a as J$1,c as hr,ct as ap,et as Xf,h as to,ht as gE,k as Ka,l as pn,lt as b,mt as fE,nt as Yf,o as V,q as Tl,qt as zo,r as $,st as aI,v as p,x as CE}from"./main-YRRA7O5I.js";function G(n){n||(n=I(Te));let e=new b(t=>{if(n.destroyed){t.next();return}return n.onDestroy(t.next.bind(t))});return t=>t.pipe(uh(e))}var Y=[`wipe`];var W=n=>({x:n});var Z=()=>({type:`spring`,stiffness:500,damping:38});var ee=()=>({y:`101%`});var te=(n,e)=>e.path;function ne(n,e){if(n&1){let t=wE();zo(0,`a`,10),Yf(`click`,function(){let r=Tl(t).$index,K=CE();return Cl(K.active.set(r))}),nI(1),Ka()}if(n&2){let t=e.$implicit,i=e.$index,r=CE();sp(`color`,r.active()===i?`#f5f5f7`:null),ap(`text-gray-500`,r.active()!==i),Wf(`routerLink`,t.path),Uf(`aria-current`,r.active()===i?`page`:null),Ey(),gp(t.label)}}function ie(n,e){n&1&&Gf(0,`div`,9,0),n&2&&Wf(`initial`,sI(1,ee))}var H=[.65,0,.35,1];var X=class n{router=I(V);state=I(c);mode=I(J$1).snapshot.data.mode??`elements`;title=this.mode===`page`?`Route Transitions: Page`:`Route Transitions: Elements`;description=this.mode===`page`?`The whole page animates, not just its elements. A canDeactivate guard holds navigation while the page container runs its exit animation and a cover panel slides over it; the router swaps routes under the cover, then the panel reveals the new page and its elements stagger in.`:`The page stays put while its elements animate. A canDeactivate guard staggers the current page's elements out before the router swaps it; the next page's elements stagger in.`;tabs=p.map(e=>({path:e,label:e[0].toUpperCase()+e.slice(1)}));active=vo(this.indexOf(this.router.url));wipe;covered=!1;constructor(){this.state.mode.set(this.mode),this.mode===`page`&&(this.state.wipe={cover:()=>this.cover(),reveal:()=>this.reveal()},I(Te).onDestroy(()=>this.state.wipe=null)),this.router.events.pipe(mr(e=>e instanceof $),G()).subscribe(e=>{this.active.set(this.indexOf(e.urlAfterRedirects)),this.covered&&this.reveal()})}cover(){return v(this,null,function*(){this.wipe&&(this.covered=!0,this.wipe.exit={y:`0%`,transition:{duration:.55,ease:H}},yield this.wipe.runExitAnimation())})}reveal(){return v(this,null,function*(){this.wipe&&(this.covered=!1,this.wipe.exit={y:`-101%`,transition:{duration:.55,ease:H}},yield this.wipe.runExitAnimation(),this.covered||this.wipe.forceResetToInitial())})}indexOf(e){return Math.max(0,p.findIndex(t=>e.split(/[?#]/)[0].endsWith(`/`+t)))}get codeExample(){return this.mode===`page`?oe:re}static ɵfac=function(t){return new(t||n)};static ɵcmp=Uv({type:n,selectors:[[`app-routing-example`]],viewQuery:function(t,i){if(t&1&&Xf(Y,5),t&2){let r;SE(r=xE())&&(i.wipe=r.first)}},decls:11,vars:14,consts:[[`wipe`,`motionone`],[1,`p-8`,`h-screen`],[`language`,`typescript`,3,`title`,`description`,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`px-16`,`w-full`,`h-full`],[1,`routing-app`,`flex`,`flex-col`,`w-full`,`max-w-[640px]`,`h-[460px]`,`rounded-2xl`,`border`,`border-white/10`,`bg-[#0b0b12]`,`overflow-hidden`,`shadow-2xl`],[`aria-label`,`Routing example tabs`,1,`flex`,`relative`,`gap-0`,`items-center`,`p-[6px]`,`m-[12px]`,`self-start`,`rounded-xl`,`bg-white/[0.04]`],[`motionone`,``,`aria-hidden`,`true`,1,`absolute`,`top-[6px]`,`left-[6px]`,`w-[120px]`,`h-[36px]`,`rounded-lg`,`bg-white/10`,3,`initial`,`animate`,`transition`],[1,`relative`,`z-10`,`w-[120px]`,`h-[36px]`,`leading-[36px]`,`text-center`,`text-sm`,`no-underline`,`transition-colors`,3,`routerLink`,`text-gray-500`,`color`],[1,`overflow-hidden`,`relative`,`flex-1`,`px-24`,`pb-24`,2,`perspective`,`1000px`],[`motionone`,``,`aria-hidden`,`true`,1,`wipe`,`absolute`,`inset-0`,`z-20`,`rounded-t-xl`,`pointer-events-none`,`bg-[#1c1c27]`,3,`initial`],[1,`relative`,`z-10`,`w-[120px]`,`h-[36px]`,`leading-[36px]`,`text-center`,`text-sm`,`no-underline`,`transition-colors`,3,`click`,`routerLink`]],template:function(t,i){t&1&&(zo(0,`div`,1)(1,`block-example`,2)(2,`div`,3)(3,`div`,4)(4,`nav`,5),Gf(5,`span`,6),gE(6,ne,2,7,`a`,7,te),Ka(),zo(8,`div`,8),Gf(9,`router-outlet`),uE(10,ie,2,2,`div`,9),Ka()()()()()),t&2&&(Ey(),Wf(`title`,i.title)(`description`,i.description)(`showBreadcrumbs`,!0)(`exampleTitle`,i.title)(`codeString`,i.codeExample),Ey(4),Wf(`initial`,aI(9,W,i.active()*120))(`animate`,aI(11,W,i.active()*120))(`transition`,sI(13,Z)),Ey(),mE(i.tabs),Ey(4),fE(i.mode===`page`?10:-1))},dependencies:[Qr,to,hr,pn],encapsulation:2,changeDetection:1})};var J=`// routes: the guard runs the page's exit before the router swaps it
{
  path: 'examples/routing',
  component: RoutingExampleComponent,
  children: [
    { path: 'overview', component: OverviewPage, canDeactivate: [animateLeave] },
    { path: 'activity', component: ActivityPage, canDeactivate: [animateLeave] },
    { path: 'settings', component: SettingsPage, canDeactivate: [animateLeave] },
  ]
}

export const animateLeave: CanDeactivateFn<AnimatedPage> =
  (page, _route, current, next) => page.leave(direction(current.url, next.url));
`;var re=J+`
// Elements: every leaf element fades up and out, staggered; the page stays put
async leave() {
  await Promise.all(this.leaves.map((el, i) => {
    el.exit = { opacity: 0, y: -10, transition: { duration: 0.22, delay: i * 0.018 } };
    return el.runExitAnimation();
  }));
  return true;
}

<!-- The next page's elements stagger in -->
<section motionone [transition]="{ staggerChildren: 0.06 }">
  @for (card of cards; track card.id) {
    <div motionone
      [initial]="{ opacity: 0, y: 24 }"
      [animate]="{ opacity: 1, y: 0 }"
      [transition]="{ type: 'spring', stiffness: 380, damping: 30 }">...</div>
  }
</section>`;var oe=J+`
// Page: the container tilts back while a panel wipes over it
async leave() {
  this.page.exit = {
    opacity: 0.6, scale: 0.92, y: -24, rotateX: 6, filter: 'blur(4px)',
    transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] },
  };
  await Promise.all([this.page.runExitAnimation(), wipe.cover()]);
  return true;
}

// The wipe panel: cover = slide up over the page, reveal = keep going
cover()  { wipe.exit = { y: '0%' };    return wipe.runExitAnimation(); }
reveal() { wipe.exit = { y: '-101%' }; wipe.runExitAnimation().then(() => wipe.forceResetToInitial()); }

<div class="outlet" style="perspective: 1000px">
  <router-outlet />
  <div motionone #wipe="motionone" [initial]="{ y: '101%' }"></div>
</div>

<!-- After the reveal, the new page's elements stagger in -->
<section motionone [delayChildren]="0.25" [transition]="{ staggerChildren: 0.06 }">...</section>`;export{X as RoutingExampleComponent};