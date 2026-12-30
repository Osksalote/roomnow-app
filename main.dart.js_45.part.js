((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,K,L,M,N,C={
ced(d,e){return new C.rg(d,e,null)},
cdx(d){return new C.v0(d,null)},
rg:function rg(d,e,f){this.c=d
this.d=e
this.a=f},
aCq:function aCq(d){this.a=d},
aCu:function aCu(d){this.a=d},
aCv:function aCv(d){this.a=d},
aCt:function aCt(d){this.a=d},
aCr:function aCr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aCs:function aCs(d,e){this.a=d
this.b=e},
tT:function tT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
v0:function v0(d,e){this.c=d
this.a=e},
aAb:function aAb(d){this.a=d},
aAc:function aAc(d){this.a=d},
as8(d){var w=0,v=A.o(x.h),u,t,s,r
var $async$as8=A.k(function(e,f){if(e===1)return A.l(f,v)
for(;;)switch(w){case 0:s=$.M().b
s===$&&A.a()
t=x.z
r=x.h
w=3
return A.d(s.Z("place_feedback",A.I(["p_place",d],x.N,t),t),$async$as8)
case 3:u=r.a(f)
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$as8,v)},
a0R(d){var w=0,v=A.o(x.h),u,t,s,r
var $async$a0R=A.k(function(e,f){if(e===1)return A.l(f,v)
for(;;)switch(w){case 0:s=$.M().b
s===$&&A.a()
t=x.z
r=x.h
w=3
return A.d(s.Z("place_coach",A.I(["p_place",d],x.N,t),t),$async$a0R)
case 3:u=r.a(f)
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$a0R,v)},
Li(d,e){return C.caG(d,e)},
caG(a1,a2){var w=0,v=A.o(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Li=A.k(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=$.M()
f=g.b
f===$&&A.a()
l=f.bf("guest_requests").eI("*, bookings(guest_name, guest_phone, rooms(name))").bF("place_id",a1)
if(a2)l=l.Ob("status",["open","working"])
f=x.P
d=A
w=3
return A.d((!a2?A.il(l.fa(l.fe("created_at","gte."+new A.am(Date.now(),0,!1).df(-2592e9).lx().mk())),l.$ti.c):l).dO("created_at",!1).r1(300),$async$Li)
case 3:r=d.aB(a4,!0,f)
w=J.bQu(r,new C.ask())?4:5
break
case 4:t=7
k=x.z
q=A.E(k,f)
d=j=x.N
a0=A
w=10
return A.d(g.b.Z("request_rooms",A.I(["p_place",a1],j,k),x.R),$async$Li)
case 10:d,f=a0.aB(a4,!0,f),g=f.length,i=0
case 11:if(!(i<g)){w=13
break}p=f[i]
J.c4(q,J.v(p,"request_id"),p)
case 12:++i
w=11
break
case 13:o=q
for(q=r,g=q.length,i=0;i<q.length;q.length===g||(0,A.G)(q),++i){n=q[i]
m=J.v(o,J.v(n,"id"))
if(J.v(n,"bookings")==null&&m!=null)J.c4(n,"bookings",A.I(["guest_name",m.h(0,"guest_name"),"rooms",A.I(["name",m.h(0,"room")],j,k)],j,k))}t=2
w=9
break
case 7:t=6
e=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:u=r
w=1
break
case 1:return A.m(u,v)
case 2:return A.l(s.at(-1),v)}})
return A.n($async$Li,v)},
ask:function ask(){},
cmf(){return A.oL("repairs","")},
mu:function mu(d,e,f){this.c=d
this.d=e
this.a=f},
aw1:function aw1(d){this.a=d},
aw2:function aw2(d){this.a=d},
avP:function avP(d){this.a=d},
avQ:function avQ(){},
avR:function avR(){},
avU:function avU(){},
avV:function avV(){},
avW:function avW(){},
avX:function avX(){},
avY:function avY(d){this.a=d},
avZ:function avZ(){},
aw_:function aw_(){},
aw3:function aw3(d){this.a=d},
aw0:function aw0(d){this.a=d},
avS:function avS(){},
avT:function avT(d,e){this.a=d
this.b=e},
avO:function avO(d){this.a=d}},D,G,F
J=c[1]
A=c[0]
B=c[2]
E=c[23]
H=c[21]
I=c[22]
K=c[29]
L=c[35]
M=c[14]
N=c[47]
C=a.updateHolder(c[6],C)
D=c[45]
G=c[49]
F=c[15]
C.rg.prototype={
auc(d,e){var w,v,u=this,t=null,s={},r=e.toLowerCase()
s.a=null
if(B.p.n(r,"not visible")||B.p.n(r,"approval"))s.a=new E.fZ(u.c,5,t)
else if(B.p.n(r,"room(s) have no photo"))s.a=new E.fZ(u.c,3,t)
else if(B.p.n(r,"photo"))s.a=new E.fZ(u.c,4,t)
else if(B.p.n(r,"description"))s.a=new E.fZ(u.c,1,t)
else if(B.p.n(r,"price")||B.p.n(r,"offers"))s.a=new E.fZ(u.c,3,t)
else if(B.p.n(r,"share")||B.p.n(r,"few travellers")){A.bVt(d,u.d,y.b+u.c)
return}else{w=B.p.n(r,"request")||B.p.n(r,"problems took")
v=u.c
if(w)s.a=new C.mu(v,!1,t)
else s.a=new C.v0(v,t)}s=A.aL(new C.aCq(s),!1,t,x.z)
A.K(d,!1).ak(s)},
t(d){var w=null
return A.bA(A.bO(A.b([D.ahj],x.p),w,w,w,w,w,w,w,w,D.c6S,w,w),w,new A.bj(new C.aCu(this),new C.aCv(this),B.bK,w,x.W),w,w)}}
C.tT.prototype={
t(d){var w=null,v=A.b([I.v3(A.j(this.c,w,w,w,w,D.ceQ,w,w,w),B.h4),A.j(this.d,2,w,w,w,B.da,w,w,w)],x.p),u=this.e
if(u.length!==0)v.push(A.j(u,1,w,w,w,B.dI,w,w,w))
return A.aW(new A.J(B.e9,A.P(v,B.X,B.cH,B.u,0,B.y),w),w,w,w,w)}}
C.v0.prototype={
E4(d,e){var w=null,v=A.cJ(A.j(d,w,w,w,w,w,w,w,w),w,130),u=e==null,t=u?w:B.n.aC(A.ac(e))
return new A.J(K.oJ,A.ao(A.b([v,new A.tq(t,18,w,w),B.bs,A.j(u?"-":A.f(e),w,w,w,w,B.a3,w,w,w)],x.p),B.B,B.t,B.u,0,w),w)},
t(d){var w=null
return A.bA(A.bO(A.b([D.ahg],x.p),w,w,w,w,w,w,w,w,D.c0w,w,w),w,new A.bj(new C.aAb(this),new C.aAc(this),A.b([new A.cc("notifications","user_id",A.dJ())],x.k),w,x.W),w,w)}}
C.mu.prototype={
t(d){return new A.bj(new C.aw1(this),new C.aw2(this),A.b([new A.cc("guest_requests","place_id",this.c)],x.k),null,x.w)}}
var z=a.updateTypes(["l2()","aa<@>()"])
C.aCq.prototype={
$1(d){var w=this.a.a
w.toString
return w},
$S:19}
C.aCu.prototype={
$0(){return C.a0R(this.a.c)},
$S:63}
C.aCv.prototype={
$3(a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="recommended",a0=" in the last 7 days",a1="avg_price",a2="town_avg_price"
if(a4==null)return G.vT
w=a4.h(0,"tips")
if(w==null)w=B.aL
v=A.aB(w,!0,x.N)
u=a4.h(0,"occupancy_30")
if(u==null)u=0
t=a4.h(0,"town_occupancy_30")
w=J.e(a4.h(0,d),!0)?B.D6:B.ak
s=J.e(a4.h(0,d),!0)?B.ma:D.acK
s=A.bg(s,J.e(a4.h(0,d),!0)?B.Dj:B.W,e,32)
r=A.j(J.e(a4.h(0,d),!0)?"You are on the Recommended list":"Not on the Recommended list yet",e,e,e,e,B.a3,e,e,e)
w=A.aW(A.aK(!1,e,e,e,!0,e,e,e,!0,e,s,e,e,e,e,e,e,!1,e,e,e,e,e,A.j(J.e(a4.h(0,d),!0)?"Keep rooms clean and answer guests fast to stay there.":"You need "+A.f(a4.h(0,"need_for_recommended"))+" more good rating(s) (4 or 5 stars).",e,e,e,e,e,e,e,e),e,r,e,e,e),e,w,e,e)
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
m=a4.h(0,a1)==null?"-":A.aE(a4.h(0,a1))
l=a4.h(0,a2)==null?"":"town average "+A.aE(a4.h(0,a2))
k=a4.h(0,"overall")==null?"-":A.f(a4.h(0,"overall"))+"\u2605"
j=a4.h(0,"ratings")
j=A.f(j==null?0:j)
i=a4.h(0,"service")==null?"-":A.f(a4.h(0,"service"))+"\u2605"
h=x.p
h=A.b([w,D.bXD,H.F8(1.35,A.b([new C.tT(s,"travellers looked at your place",r+a0,e),new C.tT(q,"bookings",p+a0,e),new C.tT(o+"%","rooms full",n,e),new C.tT(m,"your average price",l,e),new C.tT(k,"private guest rating",j+" rating(s)",e),new C.tT(i,"service rate","only you see this",e)],h),8,8,170,B.eg,!0),D.bXj],h)
for(w=this.a,g=0;g<v.length;g=f){f=g+1
h.push(new A.c2(e,e,e,B.b2,A.aK(!1,e,e,e,!0,e,e,e,!0,e,A.fU(B.W,A.j(""+f,e,e,e,e,D.ceK,e,e,e),14),e,e,e,e,e,new C.aCr(w,a3,v,g),!1,e,e,e,e,e,e,e,A.j(v[g],e,e,e,e,e,e,e,e),e,B.bz,e),e))}h.push(B.S)
h.push(A.ca(B.xf,D.c6v,new C.aCs(w,a3),e))
h.push(B.S)
h.push(D.c4w)
return A.mV(A.bb(h,e,B.aK,e,B.R,!1),new C.aCt(a5))},
$S:156}
C.aCt.prototype={
$0(){var w=0,v=A.o(x.H),u,t=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,v)
for(;;)switch(w){case 0:u=t.a.$0()
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$$0,v)},
$S:1}
C.aCr.prototype={
$0(){var w=this
return w.a.auc(w.b,w.c[w.d])},
$S:0}
C.aCs.prototype={
$0(){var w=this.a
return A.bVt(this.b,w.d,y.b+w.c)},
$S:0}
C.aAb.prototype={
$0(){return C.as8(this.a.c)},
$S:63}
C.aAc.prototype={
$3(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="overall",i="clean",h="service",g="comfort",f="value",e="avg_fix_minutes",d="disliked"
if(a1==null)return G.vT
w=a1.h(0,"items")
if(w==null)w=B.aL
v=A.aB(w,!0,x.P)
w=a1.h(0,"count")
w=A.f(w==null?0:w)
u=a1.h(0,"happy_pct")
w=A.j(w+" rating(s) \xb7 "+A.f(u==null?"-":u)+"% happy guests",k,k,k,k,B.bM,k,k,k)
u=this.a
t=u.E4("Overall",a1.h(0,j))
s=u.E4("Clean",a1.h(0,i))
r=u.E4("Service rate",a1.h(0,h))
q=u.E4("Comfort",a1.h(0,g))
u=u.E4("Value for money",a1.h(0,f))
p=a1.h(0,"complaints_90")
p=A.f(p==null?0:p)
o=a1.h(0,e)==null?"":" \xb7 fixed in "+A.f(a1.h(0,e))+" min on average"
n=x.p
o=A.aW(new A.J(B.ca,A.P(A.b([w,B.S,t,s,r,q,u,B.k3,A.j("Complaints (last 90 days): "+p+o,k,k,k,k,k,k,k,k)],n),B.X,B.t,B.u,0,B.y),k),k,k,k,k)
p=v.length
o=A.b([D.bX4,B.ai,o,new A.c7("What guests said ("+p+")",k,k)],n)
if(p===0)o.push(D.c8Y)
for(w=x.s,m=0;m<p;++m){l=v[m]
u=l.h(0,j)
u=J.Ds(u==null?5:u,2)?B.b4:k
t=A.hg(l.h(0,j))
s=l.h(0,"guest")
s=A.f(s==null?"Guest":s)
t=A.b([A.ao(A.b([new A.tq(t,18,k,k),B.bs,new A.cH(1,B.aU,A.j(s+(l.h(0,"room")==null?"":" \xb7 "+A.f(l.h(0,"room"))),k,k,k,k,B.a3,k,k,k),k),A.j(A.as(l.h(0,"at")),k,k,k,k,B.at,k,k,k)],n),B.B,B.t,B.u,0,k)],n)
if(l.h(0,"liked")!=null)B.i.H(t,A.b([B.aB,A.ao(A.b([D.agL,B.cv,new A.cH(1,B.aU,A.j(l.h(0,"liked"),k,k,k,k,k,k,k,k),k)],n),B.X,B.t,B.u,0,k)],n))
if(l.h(0,d)!=null)B.i.H(t,A.b([B.aB,A.ao(A.b([D.ag6,B.cv,new A.cH(1,B.aU,A.j(l.h(0,d),k,k,k,k,L.AI,k,k,k),k)],n),B.X,B.t,B.u,0,k)],n))
if(l.h(0,i)!=null||l.h(0,h)!=null){s=A.b([],w)
if(l.h(0,i)!=null)s.push("clean "+A.f(l.h(0,i)))
if(l.h(0,h)!=null)s.push("service "+A.f(l.h(0,h)))
if(l.h(0,g)!=null)s.push("comfort "+A.f(l.h(0,g)))
if(l.h(0,f)!=null)s.push("value "+A.f(l.h(0,f)))
t.push(new A.J(B.dh,A.j(B.i.aK(s," \xb7 "),k,k,k,k,B.at,k,k,k),k))}o.push(new A.c2(u,k,k,B.b2,new A.J(B.aw,A.P(t,B.X,B.t,B.u,0,B.y),k),k))}return A.bb(o,k,B.aK,k,B.R,!1)},
$S:104}
C.ask.prototype={
$1(d){return d.h(0,"bookings")==null},
$S:3}
C.aw1.prototype={
$0(){return C.Li(this.a.c,!1)},
$S:13}
C.aw2.prototype={
$3(a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="Guest orders",d="Complaints & requests",a0="To attend",a1="Being fixed",a2=this.a,a3=J.d1(a6,new C.avP(a2)),a4=A.O(a3,a3.$ti.i("A.E"))
a3=A.ae(a4).i("ai<1>")
w=a3.i("A.E")
v=A.O(new A.ai(a4,new C.avQ(),a3),w)
B.i.e9(v,new C.avR())
u=A.O(new A.ai(a4,new C.avU(),a3),w)
B.i.e9(u,new C.avV())
t=A.O(new A.ai(a4,new C.avW(),a3),w)
B.i.e9(t,new C.avX())
s=new A.ai(u,A.cs2(),A.ae(u).i("ai<1>")).gv(0)
w=Date.now()
r=A.aQ("yyyy-MM-dd").N(new A.am(w,0,!1))
w=A.ae(t)
q=new A.ai(t,new C.avY(r),w.i("ai<1>")).gv(0)
p=x.t
o=p.i("ai<A.E>")
n=A.O(new A.ai(new A.ds(new A.ax(t,F.cs1(),w.i("ax<1,x?>")),p),new C.avZ(),o),o.i("A.E"))
m=n.length===0?f:B.n.aC(B.i.il(n,new C.aw_())/n.length)
l=new C.aw3(a7)
w=a2.d
p=A.j(w?e:d,f,f,f,f,f,f,f,f)
o=w?e:d
k=B.yP.h(0,w?"orders":"requests")
k.toString
j=x.p
k=A.b([A.nQ(o,k)],j)
o=w?"New":a0
i=v.length
h=w?"Being prepared":a1
h=A.b([new A.br(o+" "+i,B.ax,B.aT,f),new A.br(h+" "+u.length,B.U,B.ak,f)],j)
if(w)h.push(new A.br("Today "+A.aE(new A.ai(a4,new C.aw0(r),a3).dz(0,0,new C.avS())),B.U,B.ak,f))
if(s>0)h.push(new A.br("Late "+s,B.a_,B.b4,f))
h.push(new A.br("Done today "+q,B.U,B.ak,f))
if(m!=null)h.push(new A.br("Average fix "+A.bMh(m),B.aJ,B.e7,f))
a3=A.bx(B.ab,h,B.ad,4,6)
o=w?"New":a0
o=A.m1(o+" ("+v.length+")")
i=w?"Preparing":a1
i=A.m1(i+" ("+u.length+")")
h=w?"Delivered":"Attended"
p=A.bO(k,f,f,new A.AY(A.P(A.b([new A.J(B.eo,a3,f),A.HE(f,f,!1,f,f,f,f,A.b([o,i,A.m1(h+" ("+t.length+")")],j))],j),B.B,B.t,B.u,0,B.y),D.c_E,f),f,f,f,f,f,p,f,f)
h=A.b([],j)
if(!w)h.push(A.aW(new A.J(B.aw,A.P(A.b([D.c2L,A.dj(D.mb,D.c0D,new C.avT(a2,a5),f)],j),B.X,B.t,B.u,0,B.y),f),f,B.ak,D.a9N,f))
if(v.length===0)h.push(new A.cq(B.kp,w?"No new orders.":"Nothing to attend. Well done!",f,f))
for(a2=v.length,g=0;g<v.length;v.length===a2||(0,A.G)(v),++g)h.push(new A.J(B.eo,new F.Bb(v[g],a7,f),f))
a2=A.bb(h,f,B.a1,f,B.R,!1)
a3=l.$2(u,w?"No orders being prepared.":"Nothing being fixed right now.")
return A.uP(A.bA(p,f,A.wC(A.b([a2,a3,l.$2(t,w?"No orders delivered in the last 30 days.":"Nothing attended in the last 30 days.")],j)),f,f),0,3)},
$S:992}
C.avP.prototype={
$1(d){return this.a.d?J.e(d.h(0,"kind"),"order"):!J.e(d.h(0,"kind"),"order")},
$S:3}
C.avQ.prototype={
$1(d){return J.e(d.h(0,"status"),"open")},
$S:3}
C.avR.prototype={
$2(d,e){var w="created_at"
return J.h5(d.h(0,w),e.h(0,w))},
$S:51}
C.avU.prototype={
$1(d){return J.e(d.h(0,"status"),"working")},
$S:3}
C.avV.prototype={
$2(d,e){var w=A.xM(e)?1:0
return w-(A.xM(d)?1:0)},
$S:51}
C.avW.prototype={
$1(d){return J.e(d.h(0,"status"),"done")||J.e(d.h(0,"status"),"cancelled")},
$S:3}
C.avX.prototype={
$2(d,e){var w,v="updated_at",u=e.h(0,"done_at")
if(u==null)u=e.h(0,v)
w=d.h(0,"done_at")
return J.h5(u,w==null?d.h(0,v):w)},
$S:51}
C.avY.prototype={
$1(d){var w
if(d.h(0,"done_at")!=null){w=A.bM(d.h(0,"done_at")).eU()
w=A.aQ("yyyy-MM-dd").N(w)===this.a}else w=!1
return w},
$S:3}
C.avZ.prototype={
$1(d){return d>=0},
$S:79}
C.aw_.prototype={
$2(d,e){return d+e},
$S:208}
C.aw3.prototype={
$2(d,e){var w,v,u,t,s=null
if(d.length===0)w=new A.cq(B.kp,e,s,s)
else{w=A.b([],x.p)
for(v=d.length,u=this.a,t=0;t<d.length;d.length===v||(0,A.G)(d),++t)w.push(new F.Bb(d[t],u,s))
w=A.bb(w,s,B.aw,s,B.R,!1)}return w},
$S:993}
C.aw0.prototype={
$1(d){var w=A.bM(d.h(0,"created_at")).eU()
return A.aQ("yyyy-MM-dd").N(w)===this.a&&!J.e(d.h(0,"status"),"cancelled")},
$S:3}
C.avS.prototype={
$2(d,e){var w=e.h(0,"total_nad")
return d+A.aI(w==null?0:w)},
$S:47}
C.avT.prototype={
$0(){return A.KD(this.b,C.cs0(),new C.avO(this.a),x.z)},
$S:0}
C.avO.prototype={
$0(){A.kA("repairs")
return M.chp(this.a.c)},
$S:z+0};(function installTearOffs(){var w=a._static_0
w(C,"cs0","cmf",1)})();(function inheritance(){var w=a.inheritMany
w(A.a5,[C.rg,C.tT,C.v0,C.mu])
w(A.h7,[C.aCq,C.aCv,C.aAc,C.ask,C.aw2,C.avP,C.avQ,C.avU,C.avW,C.avY,C.avZ,C.aw0])
w(A.jl,[C.aCu,C.aCt,C.aCr,C.aCs,C.aAb,C.aw1,C.avT,C.avO])
w(A.k7,[C.avR,C.avV,C.avX,C.aw_,C.aw3,C.avS])})()
A.kz(b.typeUniverse,JSON.parse('{"rg":{"a5":[],"i":[]},"v0":{"a5":[],"i":[]},"tT":{"a5":[],"i":[]},"mu":{"a5":[],"i":[]}}'))
var y={b:"https://osksalote.github.io/roomnow-app/?place="}
var x=(function rtii(){var w=A.a9
return{R:w("A<@>"),k:w("F<cc>"),s:w("F<h>"),p:w("F<i>"),D:w("C<u<h,@>>"),w:w("bj<C<u<h,@>>>"),W:w("bj<u<h,@>?>"),P:w("u<h,@>"),N:w("h"),t:w("ds<x>"),z:w("@"),h:w("u<h,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a9N=new A.ab(12,12,12,0)
D.acK=new A.a1(57900,"MaterialIcons",!1)
D.mb=new A.a6(N.km,null,null,null,null)
D.adA=new A.a1(58969,"MaterialIcons",!1)
D.ag6=new A.a6(D.adA,16,B.a_,null,null)
D.adB=new A.a1(58972,"MaterialIcons",!1)
D.agL=new A.a6(D.adB,16,B.U,null,null)
D.ahg=new A.hx("Guest feedback","What guests said after their stay. Only you see it, not other guests.",null)
D.ahj=new A.hx("Grow my business","How many people looked at your place and booked, compared with the town. Tips to get more guests.",null)
D.c0Y=new A.p("Only you, your manager and the guest see this. Not the public, not other guesthouses.",B.a_y,null,null,null,null)
D.abC=new A.cH(1,B.aU,D.c0Y,null)
D.bk1=w([B.G8,B.cv,D.abC],x.p)
D.bX4=new A.of(B.bq,B.t,B.u,B.B,null,B.y,null,0,D.bk1,null)
D.bXj=new A.c7("What to do now",null,null)
D.bXD=new A.c7("Last 30 days",null,null)
D.c_E=new A.N(1/0,96)
D.c0w=new A.p("Guest feedback (private)",null,null,null,null,null)
D.c0D=new A.p("Open the Repairs list",null,null,null,null,null)
D.c2L=new A.p("What guests report during their stay: things not working and damage. Orders are on their own list. Answer fast and tell the guest how long it will take. Repairs also go on the Repairs list, where you choose who fixes them and record the cost.",B.hu,null,null,null,null)
D.c4w=new A.p("Fair for everyone: NamCheckin changes the order of guesthouses every day, and places with fewer recent bookings are shown first. Good private ratings put you on the Recommended list. Your numbers are private: only you and your manager see them.",B.at,null,null,null,null)
D.c6v=new A.p("Share my NamCheckin link",null,null,null,null,null)
D.c6S=new A.p("Grow my business",null,null,null,null,null)
D.c8Y=new A.p("No feedback yet. Guests are asked for it when they check out.",B.a9,null,null,null,null)
D.ceK=new A.H(!0,B.M,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ceQ=new A.H(!0,B.W,null,null,null,null,24,B.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["erk63RW7rzve6i4lhIyZG9VZsCs="]=a.current})($__dart_deferred_initializers__);