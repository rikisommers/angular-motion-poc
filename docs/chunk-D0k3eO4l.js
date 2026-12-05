import{t as Qr}from"./chunk-Bqt5wu-c.js";import"./chunk-CRS0q5J3.js";import{n as U}from"./chunk-DKjPkETp.js";import{$ as Tl,A as Gf,Bt as sI,D as Ey,E as Cl,Jt as vo,Mt as mr,N as Ka,Nt as nI,Ot as mE,Q as Te,Qt as zo,St as gp,T as CE,Vt as sp,Wt as uE,Xt as xE,Y as SE,Yt as wE,_ as to,b as c,bt as gE,ct as Yf,et as Uf,it as Wf,j as I,l as hr,mt as ap,o as J$1,ot as Xf,pt as aI,r as $,rn as v,s as V,tt as Uv,u as pn,x as p,yt as fE}from"./main-F2G4IOWR.js";var J=[`wipe`];var G=n=>({x:n});var K=()=>({type:`spring`,stiffness:500,damping:38});var Y=()=>({y:`101%`});var Z=(n,e)=>e.path;function ee(n,e){if(n&1){let i=wE();zo(0,`a`,10),Yf(`click`,function(){let a=Tl(i).$index,X=CE();return Cl(X.active.set(a))}),nI(1),Ka()}if(n&2){let i=e.$implicit,t=e.$index,a=CE();sp(`color`,a.active()===t?`#f5f5f7`:null),ap(`text-gray-500`,a.active()!==t),Wf(`routerLink`,i.path),Uf(`aria-current`,a.active()===t?`page`:null),Ey(),gp(i.label)}}function te(n,e){n&1&&Gf(0,`div`,9,0),n&2&&Wf(`initial`,sI(1,Y))}var q=[.65,0,.35,1];var H=class n{router=I(V);state=I(c);mode=I(J$1).snapshot.data.mode??`elements`;title=this.mode===`page`?`Route Transitions: Page`:`Route Transitions: Elements`;description=this.mode===`page`?`The whole page animates, not just its elements. A canDeactivate guard holds navigation while the page container runs its exit animation and a cover panel slides over it; the router swaps routes under the cover, then the panel reveals the new page and its elements stagger in.`:`The page stays put while its elements animate. A canDeactivate guard staggers the current page's elements out before the router swaps it; the next page's elements stagger in.`;tabs=p.map(e=>({path:e,label:e[0].toUpperCase()+e.slice(1)}));active=vo(this.indexOf(this.router.url));wipe;covered=!1;constructor(){this.state.mode.set(this.mode),this.mode===`page`&&(this.state.wipe={cover:()=>this.cover(),reveal:()=>this.reveal()},I(Te).onDestroy(()=>this.state.wipe=null)),this.router.events.pipe(mr(e=>e instanceof $),U()).subscribe(e=>{this.active.set(this.indexOf(e.urlAfterRedirects)),this.covered&&this.reveal()})}cover(){return v(this,null,function*(){this.wipe&&(this.covered=!0,this.wipe.exit={y:`0%`,transition:{duration:.55,ease:q}},yield this.wipe.runExitAnimation())})}reveal(){return v(this,null,function*(){this.wipe&&(this.covered=!1,this.wipe.exit={y:`-101%`,transition:{duration:.55,ease:q}},yield this.wipe.runExitAnimation(),this.covered||this.wipe.forceResetToInitial())})}indexOf(e){return Math.max(0,p.findIndex(i=>e.split(/[?#]/)[0].endsWith(`/`+i)))}get codeExample(){return this.mode===`page`?ne:ie}static ɵfac=function(i){return new(i||n)};static ɵcmp=Uv({type:n,selectors:[[`app-routing-example`]],viewQuery:function(i,t){if(i&1&&Xf(J,5),i&2){let a;SE(a=xE())&&(t.wipe=a.first)}},decls:11,vars:14,consts:[[`wipe`,`motionone`],[1,`p-8`,`h-screen`],[`language`,`typescript`,3,`title`,`description`,`showBreadcrumbs`,`exampleTitle`,`codeString`],[`content`,``,1,`flex`,`justify-center`,`items-center`,`px-16`,`w-full`,`h-full`],[1,`routing-app`,`flex`,`flex-col`,`w-full`,`max-w-[640px]`,`h-[460px]`,`rounded-2xl`,`border`,`border-white/10`,`bg-[#0b0b12]`,`overflow-hidden`,`shadow-2xl`],[`aria-label`,`Routing example tabs`,1,`flex`,`relative`,`gap-0`,`items-center`,`p-[6px]`,`m-[12px]`,`self-start`,`rounded-xl`,`bg-white/[0.04]`],[`motionone`,``,`aria-hidden`,`true`,1,`absolute`,`top-[6px]`,`left-[6px]`,`w-[120px]`,`h-[36px]`,`rounded-lg`,`bg-white/10`,3,`initial`,`animate`,`transition`],[1,`relative`,`z-10`,`w-[120px]`,`h-[36px]`,`leading-[36px]`,`text-center`,`text-sm`,`no-underline`,`transition-colors`,3,`routerLink`,`text-gray-500`,`color`],[1,`overflow-hidden`,`relative`,`flex-1`,`px-24`,`pb-24`,2,`perspective`,`1000px`],[`motionone`,``,`aria-hidden`,`true`,1,`wipe`,`absolute`,`inset-0`,`z-20`,`rounded-t-xl`,`pointer-events-none`,`bg-[#1c1c27]`,3,`initial`],[1,`relative`,`z-10`,`w-[120px]`,`h-[36px]`,`leading-[36px]`,`text-center`,`text-sm`,`no-underline`,`transition-colors`,3,`click`,`routerLink`]],template:function(i,t){i&1&&(zo(0,`div`,1)(1,`block-example`,2)(2,`div`,3)(3,`div`,4)(4,`nav`,5),Gf(5,`span`,6),gE(6,ee,2,7,`a`,7,Z),Ka(),zo(8,`div`,8),Gf(9,`router-outlet`),uE(10,te,2,2,`div`,9),Ka()()()()()),i&2&&(Ey(),Wf(`title`,t.title)(`description`,t.description)(`showBreadcrumbs`,!0)(`exampleTitle`,t.title)(`codeString`,t.codeExample),Ey(4),Wf(`initial`,aI(9,G,t.active()*120))(`animate`,aI(11,G,t.active()*120))(`transition`,sI(13,K)),Ey(),mE(t.tabs),Ey(4),fE(t.mode===`page`?10:-1))},dependencies:[Qr,to,hr,pn],encapsulation:2,changeDetection:1})};var W=`// routes: the guard runs the page's exit before the router swaps it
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
`;var ie=W+`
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
</section>`;var ne=W+`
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
<section motionone [delayChildren]="0.25" [transition]="{ staggerChildren: 0.06 }">...</section>`;export{H as RoutingExampleComponent};