((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,K,L,M,N,C={
cc8(d,e){return new C.rb(d,e,null)},
cbs(d){return new C.uT(d,null)},
rb:function rb(d,e,f){this.c=d
this.d=e
this.a=f},
aBM:function aBM(d){this.a=d},
aBQ:function aBQ(d){this.a=d},
aBR:function aBR(d){this.a=d},
aBP:function aBP(d){this.a=d},
aBN:function aBN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBO:function aBO(d,e){this.a=d
this.b=e},
tM:function tM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
uT:function uT(d,e){this.c=d
this.a=e},
azx:function azx(d){this.a=d},
azy:function azy(d){this.a=d},
cka(){return A.oG("repairs","")},
mq:function mq(d,e,f){this.c=d
this.d=e
this.a=f},
avn:function avn(d){this.a=d},
avo:function avo(d){this.a=d},
ava:function ava(d){this.a=d},
avb:function avb(){},
avc:function avc(){},
avf:function avf(){},
avg:function avg(){},
avh:function avh(){},
avi:function avi(){},
avj:function avj(d){this.a=d},
avk:function avk(){},
avl:function avl(){},
avp:function avp(d){this.a=d},
avm:function avm(d){this.a=d},
avd:function avd(){},
ave:function ave(d,e){this.a=d
this.b=e},
av9:function av9(d){this.a=d},
arB(d){var w=0,v=A.o(x.h),u,t,s,r
var $async$arB=A.k(function(e,f){if(e===1)return A.l(f,v)
for(;;)switch(w){case 0:s=$.N().b
s===$&&A.a()
t=x.z
r=x.h
w=3
return A.e(s.a2("place_feedback",A.J(["p_place",d],x.N,t),t),$async$arB)
case 3:u=r.a(f)
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$arB,v)},
a0w(d){var w=0,v=A.o(x.h),u,t,s,r
var $async$a0w=A.k(function(e,f){if(e===1)return A.l(f,v)
for(;;)switch(w){case 0:s=$.N().b
s===$&&A.a()
t=x.z
r=x.h
w=3
return A.e(s.a2("place_coach",A.J(["p_place",d],x.N,t),t),$async$a0w)
case 3:u=r.a(f)
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$a0w,v)},
a0z(d,e){var w=0,v=A.o(x.D),u,t,s,r
var $async$a0z=A.k(function(f,g){if(f===1)return A.l(g,v)
for(;;)switch(w){case 0:s=$.N().b
s===$&&A.a()
t=s.bh("guest_requests").eT("*, bookings(guest_name, guest_phone, rooms(name))").bF("place_id",d)
if(e)t=t.O7("status",["open","working"])
r=A
w=3
return A.e((!e?A.ig(t.fa(t.fe("created_at","gte."+new A.am(Date.now(),0,!1).df(-2592e9).lx().mk())),t.$ti.c):t).dO("created_at",!1).r0(300),$async$a0z)
case 3:u=r.aD(g,!0,x.P)
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$a0z,v)}},D,G,F
J=c[1]
A=c[0]
B=c[2]
E=c[22]
H=c[20]
I=c[21]
K=c[28]
L=c[34]
M=c[14]
N=c[46]
C=a.updateHolder(c[6],C)
D=c[44]
G=c[48]
F=c[15]
C.rb.prototype={
au_(d,e){var w,v,u=this,t=null,s={},r=e.toLowerCase()
s.a=null
if(B.p.n(r,"not visible")||B.p.n(r,"approval"))s.a=new E.fZ(u.c,5,t)
else if(B.p.n(r,"room(s) have no photo"))s.a=new E.fZ(u.c,3,t)
else if(B.p.n(r,"photo"))s.a=new E.fZ(u.c,4,t)
else if(B.p.n(r,"description"))s.a=new E.fZ(u.c,1,t)
else if(B.p.n(r,"price")||B.p.n(r,"offers"))s.a=new E.fZ(u.c,3,t)
else if(B.p.n(r,"share")||B.p.n(r,"few travellers")){A.bTz(d,u.d,y.b+u.c)
return}else{w=B.p.n(r,"request")||B.p.n(r,"problems took")
v=u.c
if(w)s.a=new C.mq(v,!1,t)
else s.a=new C.uT(v,t)}s=A.aL(new C.aBM(s),!1,t,x.z)
A.K(d,!1).al(s)},
t(d){var w=null
return A.bA(A.bN(A.b([D.ah1],x.p),w,w,w,w,w,w,w,w,D.c6l,w,w),w,new A.bk(new C.aBQ(this),new C.aBR(this),B.bS,w,x.W),w,w)}}
C.tM.prototype={
t(d){var w=null,v=A.b([I.uW(A.j(this.c,w,w,w,w,D.ce0,w,w,w),B.h4),A.j(this.d,2,w,w,w,B.dG,w,w,w)],x.p),u=this.e
if(u.length!==0)v.push(A.j(u,1,w,w,w,B.e0,w,w,w))
return A.aW(new A.I(B.e8,A.P(v,B.a_,B.cH,B.u,0,B.y),w),w,w,w,w)}}
C.uT.prototype={
E3(d,e){var w=null,v=A.cI(A.j(d,w,w,w,w,w,w,w,w),w,130),u=e==null,t=u?w:B.o.aA(A.ah(e))
return new A.I(K.oK,A.an(A.b([v,new A.tj(t,18,w,w),B.br,A.j(u?"-":A.f(e),w,w,w,w,B.a4,w,w,w)],x.p),B.B,B.t,B.u,0,w),w)},
t(d){var w=null
return A.bA(A.bN(A.b([D.agY],x.p),w,w,w,w,w,w,w,w,D.c_W,w,w),w,new A.bk(new C.azx(this),new C.azy(this),A.b([new A.cc("notifications","user_id",A.ek())],x.k),w,x.W),w,w)}}
C.mq.prototype={
t(d){return new A.bk(new C.avn(this),new C.avo(this),A.b([new A.cc("guest_requests","place_id",this.c)],x.k),null,x.w)}}
var z=a.updateTypes(["l0()","aa<@>()"])
C.aBM.prototype={
$1(d){var w=this.a.a
w.toString
return w},
$S:20}
C.aBQ.prototype={
$0(){return C.a0w(this.a.c)},
$S:59}
C.aBR.prototype={
$3(a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="recommended",a0=" in the last 7 days",a1="avg_price",a2="town_avg_price"
if(a4==null)return G.vO
w=a4.h(0,"tips")
if(w==null)w=B.aK
v=A.aD(w,!0,x.N)
u=a4.h(0,"occupancy_30")
if(u==null)u=0
t=a4.h(0,"town_occupancy_30")
w=J.d(a4.h(0,d),!0)?B.D1:B.ak
s=J.d(a4.h(0,d),!0)?B.m6:D.acq
s=A.bg(s,J.d(a4.h(0,d),!0)?B.De:B.W,e,32)
r=A.j(J.d(a4.h(0,d),!0)?"You are on the Recommended list":"Not on the Recommended list yet",e,e,e,e,B.a4,e,e,e)
w=A.aW(A.aJ(!1,e,e,e,!0,e,e,e,!0,e,s,e,e,e,e,e,e,!1,e,e,e,e,e,A.j(J.d(a4.h(0,d),!0)?"Keep rooms clean and answer guests fast to stay there.":"You need "+A.f(a4.h(0,"need_for_recommended"))+" more good rating(s) (4 or 5 stars).",e,e,e,e,e,e,e,e),e,r,e,e,e),e,w,e,e)
s=a4.h(0,"views_30")
s=A.f(s==null?0:s)
r=a4.h(0,"views_7")
r=A.f(r==null?0:r)
q=a4.h(0,"bookings_30")
q=A.f(q==null?0:q)
p=a4.h(0,"bookings_7")
p=A.f(p==null?0:p)
o=A.f(u)
n=t==null?"":"town average "+A.f(t)+"%"
m=a4.h(0,a1)==null?"-":A.aV(a4.h(0,a1))
l=a4.h(0,a2)==null?"":"town average "+A.aV(a4.h(0,a2))
k=a4.h(0,"overall")==null?"-":A.f(a4.h(0,"overall"))+"\u2605"
j=a4.h(0,"ratings")
j=A.f(j==null?0:j)
i=a4.h(0,"service")==null?"-":A.f(a4.h(0,"service"))+"\u2605"
h=x.p
h=A.b([w,D.bWY,H.EU(1.35,A.b([new C.tM(s,"travellers looked at your place",r+a0,e),new C.tM(q,"bookings",p+a0,e),new C.tM(o+"%","rooms full",n,e),new C.tM(m,"your average price",l,e),new C.tM(k,"private guest rating",j+" rating(s)",e),new C.tM(i,"service rate","only you see this",e)],h),8,8,170,B.ef,!0),D.bWE],h)
for(w=this.a,g=0;g<v.length;g=f){f=g+1
h.push(new A.c4(e,e,e,B.b3,A.aJ(!1,e,e,e,!0,e,e,e,!0,e,A.fU(B.W,A.j(""+f,e,e,e,e,D.cdV,e,e,e),14),e,e,e,e,e,new C.aBN(w,a3,v,g),!1,e,e,e,e,e,e,e,A.j(v[g],e,e,e,e,e,e,e,e),e,B.bz,e),e))}h.push(B.T)
h.push(A.ca(B.xb,D.c4U,new C.aBO(w,a3),e))
h.push(B.T)
h.push(D.c49)
return A.mQ(A.be(h,e,B.aN,e,B.R,!1),new C.aBP(a5))},
$S:153}
C.aBP.prototype={
$0(){var w=0,v=A.o(x.H),u,t=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,v)
for(;;)switch(w){case 0:u=t.a.$0()
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$$0,v)},
$S:1}
C.aBN.prototype={
$0(){var w=this
return w.a.au_(w.b,w.c[w.d])},
$S:0}
C.aBO.prototype={
$0(){var w=this.a
return A.bTz(this.b,w.d,y.b+w.c)},
$S:0}
C.azx.prototype={
$0(){return C.arB(this.a.c)},
$S:59}
C.azy.prototype={
$3(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="overall",i="clean",h="service",g="comfort",f="value",e="avg_fix_minutes",d="disliked"
if(a1==null)return G.vO
w=a1.h(0,"items")
if(w==null)w=B.aK
v=A.aD(w,!0,x.P)
w=a1.h(0,"count")
w=A.f(w==null?0:w)
u=a1.h(0,"happy_pct")
w=A.j(w+" rating(s) \xb7 "+A.f(u==null?"-":u)+"% happy guests",k,k,k,k,B.bN,k,k,k)
u=this.a
t=u.E3("Overall",a1.h(0,j))
s=u.E3("Clean",a1.h(0,i))
r=u.E3("Service rate",a1.h(0,h))
q=u.E3("Comfort",a1.h(0,g))
u=u.E3("Value for money",a1.h(0,f))
p=a1.h(0,"complaints_90")
p=A.f(p==null?0:p)
o=a1.h(0,e)==null?"":" \xb7 fixed in "+A.f(a1.h(0,e))+" min on average"
n=x.p
o=A.aW(new A.I(B.cd,A.P(A.b([w,B.T,t,s,r,q,u,B.k0,A.j("Complaints (last 90 days): "+p+o,k,k,k,k,k,k,k,k)],n),B.a_,B.t,B.u,0,B.y),k),k,k,k,k)
p=v.length
o=A.b([D.bWp,B.ai,o,new A.c7("What guests said ("+p+")",k,k)],n)
if(p===0)o.push(D.c8h)
for(w=x.s,m=0;m<p;++m){l=v[m]
u=l.h(0,j)
u=J.Dc(u==null?5:u,2)?B.b6:k
t=A.hg(l.h(0,j))
s=l.h(0,"guest")
s=A.f(s==null?"Guest":s)
t=A.b([A.an(A.b([new A.tj(t,18,k,k),B.br,new A.cN(1,B.aW,A.j(s+(l.h(0,"room")==null?"":" \xb7 "+A.f(l.h(0,"room"))),k,k,k,k,B.a4,k,k,k),k),A.j(A.aw(l.h(0,"at")),k,k,k,k,B.aA,k,k,k)],n),B.B,B.t,B.u,0,k)],n)
if(l.h(0,"liked")!=null)B.i.H(t,A.b([B.aE,A.an(A.b([D.agq,B.cv,new A.cN(1,B.aW,A.j(l.h(0,"liked"),k,k,k,k,k,k,k,k),k)],n),B.a_,B.t,B.u,0,k)],n))
if(l.h(0,d)!=null)B.i.H(t,A.b([B.aE,A.an(A.b([D.afM,B.cv,new A.cN(1,B.aW,A.j(l.h(0,d),k,k,k,k,L.AE,k,k,k),k)],n),B.a_,B.t,B.u,0,k)],n))
if(l.h(0,i)!=null||l.h(0,h)!=null){s=A.b([],w)
if(l.h(0,i)!=null)s.push("clean "+A.f(l.h(0,i)))
if(l.h(0,h)!=null)s.push("service "+A.f(l.h(0,h)))
if(l.h(0,g)!=null)s.push("comfort "+A.f(l.h(0,g)))
if(l.h(0,f)!=null)s.push("value "+A.f(l.h(0,f)))
t.push(new A.I(B.dO,A.j(B.i.aK(s," \xb7 "),k,k,k,k,B.aA,k,k,k),k))}o.push(new A.c4(u,k,k,B.b3,new A.I(B.ax,A.P(t,B.a_,B.t,B.u,0,B.y),k),k))}return A.be(o,k,B.aN,k,B.R,!1)},
$S:112}
C.avn.prototype={
$0(){return C.a0z(this.a.c,!1)},
$S:13}
C.avo.prototype={
$3(a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="Guest orders",d="Complaints & requests",a0="To attend",a1="Being fixed",a2=this.a,a3=J.d_(a6,new C.ava(a2)),a4=A.O(a3,a3.$ti.i("A.E"))
a3=A.ad(a4).i("aj<1>")
w=a3.i("A.E")
v=A.O(new A.aj(a4,new C.avb(),a3),w)
B.i.e9(v,new C.avc())
u=A.O(new A.aj(a4,new C.avf(),a3),w)
B.i.e9(u,new C.avg())
t=A.O(new A.aj(a4,new C.avh(),a3),w)
B.i.e9(t,new C.avi())
s=new A.aj(u,A.cpO(),A.ad(u).i("aj<1>")).gu(0)
w=Date.now()
r=A.aZ("yyyy-MM-dd").O(new A.am(w,0,!1))
w=A.ad(t)
q=new A.aj(t,new C.avj(r),w.i("aj<1>")).gu(0)
p=x.t
o=p.i("aj<A.E>")
n=A.O(new A.aj(new A.dt(new A.ay(t,F.cpN(),w.i("ay<1,x?>")),p),new C.avk(),o),o.i("A.E"))
m=n.length===0?f:B.o.aA(B.i.ik(n,new C.avl())/n.length)
l=new C.avp(a7)
w=a2.d
p=A.j(w?e:d,f,f,f,f,f,f,f,f)
o=w?e:d
k=B.yL.h(0,w?"orders":"requests")
k.toString
j=x.p
k=A.b([A.nK(o,k)],j)
o=w?"New":a0
i=v.length
h=w?"Being prepared":a1
h=A.b([new A.bw(o+" "+i,B.aD,B.aT,f),new A.bw(h+" "+u.length,B.V,B.ak,f)],j)
if(w)h.push(new A.bw("Today "+A.aV(new A.aj(a4,new C.avm(r),a3).dD(0,0,new C.avd())),B.V,B.ak,f))
if(s>0)h.push(new A.bw("Late "+s,B.a0,B.b6,f))
h.push(new A.bw("Done today "+q,B.V,B.ak,f))
if(m!=null)h.push(new A.bw("Average fix "+A.bKz(m),B.aJ,B.e6,f))
a3=A.bP(B.ac,h,B.ah,4,6)
o=w?"New":a0
o=A.lZ(o+" ("+v.length+")")
i=w?"Preparing":a1
i=A.lZ(i+" ("+u.length+")")
h=w?"Delivered":"Attended"
p=A.bN(k,f,f,new A.AK(A.P(A.b([new A.I(B.en,a3,f),A.Ho(f,f,!1,f,f,f,f,A.b([o,i,A.lZ(h+" ("+t.length+")")],j))],j),B.B,B.t,B.u,0,B.y),D.c__,f),f,f,f,f,f,p,f,f)
h=A.b([],j)
if(!w)h.push(A.aW(new A.I(B.ax,A.P(A.b([D.c27,A.dj(D.m7,D.c02,new C.ave(a2,a5),f)],j),B.a_,B.t,B.u,0,B.y),f),f,B.ak,D.a9x,f))
if(v.length===0)h.push(new A.cw(B.km,w?"No new orders.":"Nothing to attend. Well done!",f,f))
for(a2=v.length,g=0;g<v.length;v.length===a2||(0,A.G)(v),++g)h.push(new A.I(B.en,new F.AY(v[g],a7,f),f))
a2=A.be(h,f,B.a1,f,B.R,!1)
a3=l.$2(u,w?"No orders being prepared.":"Nothing being fixed right now.")
return A.uH(A.bA(p,f,A.ww(A.b([a2,a3,l.$2(t,w?"No orders delivered in the last 30 days.":"Nothing attended in the last 30 days.")],j)),f,f),0,3)},
$S:985}
C.ava.prototype={
$1(d){return this.a.d?J.d(d.h(0,"kind"),"order"):!J.d(d.h(0,"kind"),"order")},
$S:3}
C.avb.prototype={
$1(d){return J.d(d.h(0,"status"),"open")},
$S:3}
C.avc.prototype={
$2(d,e){var w="created_at"
return J.h5(d.h(0,w),e.h(0,w))},
$S:47}
C.avf.prototype={
$1(d){return J.d(d.h(0,"status"),"working")},
$S:3}
C.avg.prototype={
$2(d,e){var w=A.xC(e)?1:0
return w-(A.xC(d)?1:0)},
$S:47}
C.avh.prototype={
$1(d){return J.d(d.h(0,"status"),"done")||J.d(d.h(0,"status"),"cancelled")},
$S:3}
C.avi.prototype={
$2(d,e){var w,v="updated_at",u=e.h(0,"done_at")
if(u==null)u=e.h(0,v)
w=d.h(0,"done_at")
return J.h5(u,w==null?d.h(0,v):w)},
$S:47}
C.avj.prototype={
$1(d){var w
if(d.h(0,"done_at")!=null){w=A.bI(d.h(0,"done_at")).eR()
w=A.aZ("yyyy-MM-dd").O(w)===this.a}else w=!1
return w},
$S:3}
C.avk.prototype={
$1(d){return d>=0},
$S:84}
C.avl.prototype={
$2(d,e){return d+e},
$S:194}
C.avp.prototype={
$2(d,e){var w,v,u,t,s=null
if(d.length===0)w=new A.cw(B.km,e,s,s)
else{w=A.b([],x.p)
for(v=d.length,u=this.a,t=0;t<d.length;d.length===v||(0,A.G)(d),++t)w.push(new F.AY(d[t],u,s))
w=A.be(w,s,B.ax,s,B.R,!1)}return w},
$S:986}
C.avm.prototype={
$1(d){var w=A.bI(d.h(0,"created_at")).eR()
return A.aZ("yyyy-MM-dd").O(w)===this.a&&!J.d(d.h(0,"status"),"cancelled")},
$S:3}
C.avd.prototype={
$2(d,e){var w=e.h(0,"total_nad")
return d+A.av(w==null?0:w)},
$S:48}
C.ave.prototype={
$0(){return A.Kk(this.b,C.cpM(),new C.av9(this.a),x.z)},
$S:0}
C.av9.prototype={
$0(){A.kx("repairs")
return M.cfk(this.a.c)},
$S:z+0};(function installTearOffs(){var w=a._static_0
w(C,"cpM","cka",1)})();(function inheritance(){var w=a.inheritMany
w(A.a5,[C.rb,C.tM,C.uT,C.mq])
w(A.h7,[C.aBM,C.aBR,C.azy,C.avo,C.ava,C.avb,C.avf,C.avh,C.avj,C.avk,C.avm])
w(A.jf,[C.aBQ,C.aBP,C.aBN,C.aBO,C.azx,C.avn,C.ave,C.av9])
w(A.k4,[C.avc,C.avg,C.avi,C.avl,C.avp,C.avd])})()
A.kw(b.typeUniverse,JSON.parse('{"rb":{"a5":[],"i":[]},"uT":{"a5":[],"i":[]},"tM":{"a5":[],"i":[]},"mq":{"a5":[],"i":[]}}'))
var y={b:"https://osksalote.github.io/roomnow-app/?place="}
var x=(function rtii(){var w=A.a9
return{k:w("F<cc>"),s:w("F<h>"),p:w("F<i>"),D:w("B<u<h,@>>"),w:w("bk<B<u<h,@>>>"),W:w("bk<u<h,@>?>"),P:w("u<h,@>"),N:w("h"),t:w("dt<x>"),z:w("@"),h:w("u<h,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a9x=new A.ab(12,12,12,0)
D.acq=new A.a0(57900,"MaterialIcons",!1)
D.m7=new A.a6(N.kj,null,null,null,null)
D.adg=new A.a0(58969,"MaterialIcons",!1)
D.afM=new A.a6(D.adg,16,B.a0,null,null)
D.adh=new A.a0(58972,"MaterialIcons",!1)
D.agq=new A.a6(D.adh,16,B.V,null,null)
D.agY=new A.hQ("Guest feedback","What guests said after their stay. Only you see it, not other guests.",null)
D.ah1=new A.hQ("Grow my business","How many people looked at your place and booked, compared with the town. Tips to get more guests.",null)
D.c0l=new A.p("Only you, your manager and the guest see this. Not the public, not other guesthouses.",B.a_h,null,null,null,null)
D.abi=new A.cN(1,B.aW,D.c0l,null)
D.bjB=w([B.FY,B.cv,D.abi],x.p)
D.bWp=new A.oa(B.bp,B.t,B.u,B.B,null,B.y,null,0,D.bjB,null)
D.bWE=new A.c7("What to do now",null,null)
D.bWY=new A.c7("Last 30 days",null,null)
D.c__=new A.M(1/0,96)
D.c_W=new A.p("Guest feedback (private)",null,null,null,null,null)
D.c02=new A.p("Open the Repairs list",null,null,null,null,null)
D.c27=new A.p("What guests report during their stay: things not working and damage. Orders are on their own list. Answer fast and tell the guest how long it will take. Repairs also go on the Repairs list, where you choose who fixes them and record the cost.",B.ht,null,null,null,null)
D.c49=new A.p("Fair for everyone: NamStay changes the order of guesthouses every day, and places with fewer recent bookings are shown first. Good private ratings put you on the Recommended list. Your numbers are private: only you and your manager see them.",B.aA,null,null,null,null)
D.c4U=new A.p("Share my NamStay link",null,null,null,null,null)
D.c6l=new A.p("Grow my business",null,null,null,null,null)
D.c8h=new A.p("No feedback yet. Guests are asked for it when they check out.",B.a9,null,null,null,null)
D.cdV=new A.H(!0,B.M,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ce0=new A.H(!0,B.W,null,null,null,null,24,B.am,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["6CAv4bccokHECEha9yqlw9y7WA4="]=a.current})($__dart_deferred_initializers__);