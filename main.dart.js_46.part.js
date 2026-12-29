((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,H,I,K,L,M,N,C={
ccY(d,e){return new C.rc(d,e,null)},
cch(d){return new C.uT(d,null)},
rc:function rc(d,e,f){this.c=d
this.d=e
this.a=f},
aC1:function aC1(d){this.a=d},
aC5:function aC5(d){this.a=d},
aC6:function aC6(d){this.a=d},
aC4:function aC4(d){this.a=d},
aC2:function aC2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aC3:function aC3(d,e){this.a=d
this.b=e},
tN:function tN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
uT:function uT(d,e){this.c=d
this.a=e},
azN:function azN(d){this.a=d},
azO:function azO(d){this.a=d},
arO(d){var w=0,v=A.o(x.h),u,t,s,r
var $async$arO=A.k(function(e,f){if(e===1)return A.l(f,v)
for(;;)switch(w){case 0:s=$.N().b
s===$&&A.a()
t=x.z
r=x.h
w=3
return A.d(s.a_("place_feedback",A.I(["p_place",d],x.N,t),t),$async$arO)
case 3:u=r.a(f)
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$arO,v)},
a0C(d){var w=0,v=A.o(x.h),u,t,s,r
var $async$a0C=A.k(function(e,f){if(e===1)return A.l(f,v)
for(;;)switch(w){case 0:s=$.N().b
s===$&&A.a()
t=x.z
r=x.h
w=3
return A.d(s.a_("place_coach",A.I(["p_place",d],x.N,t),t),$async$a0C)
case 3:u=r.a(f)
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$a0C,v)},
L4(d,e){return C.c9u(d,e)},
c9u(a1,a2){var w=0,v=A.o(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$L4=A.k(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=$.N()
f=g.b
f===$&&A.a()
l=f.bh("guest_requests").eT("*, bookings(guest_name, guest_phone, rooms(name))").bF("place_id",a1)
if(a2)l=l.Oa("status",["open","working"])
f=x.P
d=A
w=3
return A.d((!a2?A.ii(l.fa(l.fe("created_at","gte."+new A.am(Date.now(),0,!1).df(-2592e9).lx().ml())),l.$ti.c):l).dO("created_at",!1).r1(300),$async$L4)
case 3:r=d.aC(a4,!0,f)
w=J.bPn(r,new C.as_())?4:5
break
case 4:t=7
k=x.z
q=A.E(k,f)
d=j=x.N
a0=A
w=10
return A.d(g.b.a_("request_rooms",A.I(["p_place",a1],j,k),x.R),$async$L4)
case 10:d,f=a0.aC(a4,!0,f),g=f.length,i=0
case 11:if(!(i<g)){w=13
break}p=f[i]
J.c5(q,J.w(p,"request_id"),p)
case 12:++i
w=11
break
case 13:o=q
for(q=r,g=q.length,i=0;i<q.length;q.length===g||(0,A.G)(q),++i){n=q[i]
m=J.w(o,J.w(n,"id"))
if(J.w(n,"bookings")==null&&m!=null)J.c5(n,"bookings",A.I(["guest_name",m.h(0,"guest_name"),"rooms",A.I(["name",m.h(0,"room")],j,k)],j,k))}t=2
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
return A.n($async$L4,v)},
as_:function as_(){},
cl_(){return A.oH("repairs","")},
mr:function mr(d,e,f){this.c=d
this.d=e
this.a=f},
avD:function avD(d){this.a=d},
avE:function avE(d){this.a=d},
avq:function avq(d){this.a=d},
avr:function avr(){},
avs:function avs(){},
avv:function avv(){},
avw:function avw(){},
avx:function avx(){},
avy:function avy(){},
avz:function avz(d){this.a=d},
avA:function avA(){},
avB:function avB(){},
avF:function avF(d){this.a=d},
avC:function avC(d){this.a=d},
avt:function avt(){},
avu:function avu(d,e){this.a=d
this.b=e},
avp:function avp(d){this.a=d}},D,G,F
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
C.rc.prototype={
au4(d,e){var w,v,u=this,t=null,s={},r=e.toLowerCase()
s.a=null
if(B.p.n(r,"not visible")||B.p.n(r,"approval"))s.a=new E.fZ(u.c,5,t)
else if(B.p.n(r,"room(s) have no photo"))s.a=new E.fZ(u.c,3,t)
else if(B.p.n(r,"photo"))s.a=new E.fZ(u.c,4,t)
else if(B.p.n(r,"description"))s.a=new E.fZ(u.c,1,t)
else if(B.p.n(r,"price")||B.p.n(r,"offers"))s.a=new E.fZ(u.c,3,t)
else if(B.p.n(r,"share")||B.p.n(r,"few travellers")){A.bUl(d,u.d,y.b+u.c)
return}else{w=B.p.n(r,"request")||B.p.n(r,"problems took")
v=u.c
if(w)s.a=new C.mr(v,!1,t)
else s.a=new C.uT(v,t)}s=A.aK(new C.aC1(s),!1,t,x.z)
A.K(d,!1).ak(s)},
t(d){var w=null
return A.bz(A.bM(A.b([D.ahg],x.p),w,w,w,w,w,w,w,w,D.c6T,w,w),w,new A.bj(new C.aC5(this),new C.aC6(this),B.bK,w,x.W),w,w)}}
C.tN.prototype={
t(d){var w=null,v=A.b([I.uW(A.j(this.c,w,w,w,w,D.ceB,w,w,w),B.h4),A.j(this.d,2,w,w,w,B.d8,w,w,w)],x.p),u=this.e
if(u.length!==0)v.push(A.j(u,1,w,w,w,B.dH,w,w,w))
return A.aW(new A.J(B.e8,A.P(v,B.Z,B.cH,B.u,0,B.y),w),w,w,w,w)}}
C.uT.prototype={
E4(d,e){var w=null,v=A.cJ(A.j(d,w,w,w,w,w,w,w,w),w,130),u=e==null,t=u?w:B.n.aA(A.ac(e))
return new A.J(K.oJ,A.ao(A.b([v,new A.tk(t,18,w,w),B.bs,A.j(u?"-":A.f(e),w,w,w,w,B.a3,w,w,w)],x.p),B.A,B.t,B.u,0,w),w)},
t(d){var w=null
return A.bz(A.bM(A.b([D.ahc],x.p),w,w,w,w,w,w,w,w,D.c0q,w,w),w,new A.bj(new C.azN(this),new C.azO(this),A.b([new A.cc("notifications","user_id",A.ek())],x.k),w,x.W),w,w)}}
C.mr.prototype={
t(d){return new A.bj(new C.avD(this),new C.avE(this),A.b([new A.cc("guest_requests","place_id",this.c)],x.k),null,x.w)}}
var z=a.updateTypes(["l0()","aa<@>()"])
C.aC1.prototype={
$1(d){var w=this.a.a
w.toString
return w},
$S:20}
C.aC5.prototype={
$0(){return C.a0C(this.a.c)},
$S:59}
C.aC6.prototype={
$3(a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="recommended",a0=" in the last 7 days",a1="avg_price",a2="town_avg_price"
if(a4==null)return G.vQ
w=a4.h(0,"tips")
if(w==null)w=B.aL
v=A.aC(w,!0,x.N)
u=a4.h(0,"occupancy_30")
if(u==null)u=0
t=a4.h(0,"town_occupancy_30")
w=J.e(a4.h(0,d),!0)?B.D4:B.ak
s=J.e(a4.h(0,d),!0)?B.m8:D.acD
s=A.bg(s,J.e(a4.h(0,d),!0)?B.Dh:B.W,e,32)
r=A.j(J.e(a4.h(0,d),!0)?"You are on the Recommended list":"Not on the Recommended list yet",e,e,e,e,B.a3,e,e,e)
w=A.aW(A.aJ(!1,e,e,e,!0,e,e,e,!0,e,s,e,e,e,e,e,e,!1,e,e,e,e,e,A.j(J.e(a4.h(0,d),!0)?"Keep rooms clean and answer guests fast to stay there.":"You need "+A.f(a4.h(0,"need_for_recommended"))+" more good rating(s) (4 or 5 stars).",e,e,e,e,e,e,e,e),e,r,e,e,e),e,w,e,e)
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
m=a4.h(0,a1)==null?"-":A.aN(a4.h(0,a1))
l=a4.h(0,a2)==null?"":"town average "+A.aN(a4.h(0,a2))
k=a4.h(0,"overall")==null?"-":A.f(a4.h(0,"overall"))+"\u2605"
j=a4.h(0,"ratings")
j=A.f(j==null?0:j)
i=a4.h(0,"service")==null?"-":A.f(a4.h(0,"service"))+"\u2605"
h=x.p
h=A.b([w,D.bXt,H.EX(1.35,A.b([new C.tN(s,"travellers looked at your place",r+a0,e),new C.tN(q,"bookings",p+a0,e),new C.tN(o+"%","rooms full",n,e),new C.tN(m,"your average price",l,e),new C.tN(k,"private guest rating",j+" rating(s)",e),new C.tN(i,"service rate","only you see this",e)],h),8,8,170,B.ef,!0),D.bX9],h)
for(w=this.a,g=0;g<v.length;g=f){f=g+1
h.push(new A.c1(e,e,e,B.b1,A.aJ(!1,e,e,e,!0,e,e,e,!0,e,A.fU(B.W,A.j(""+f,e,e,e,e,D.cev,e,e,e),14),e,e,e,e,e,new C.aC2(w,a3,v,g),!1,e,e,e,e,e,e,e,A.j(v[g],e,e,e,e,e,e,e,e),e,B.bz,e),e))}h.push(B.S)
h.push(A.cb(B.xd,D.c5q,new C.aC3(w,a3),e))
h.push(B.S)
h.push(D.c4G)
return A.mS(A.bc(h,e,B.aK,e,B.R,!1),new C.aC4(a5))},
$S:156}
C.aC4.prototype={
$0(){var w=0,v=A.o(x.H),u,t=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,v)
for(;;)switch(w){case 0:u=t.a.$0()
w=1
break
case 1:return A.m(u,v)}})
return A.n($async$$0,v)},
$S:1}
C.aC2.prototype={
$0(){var w=this
return w.a.au4(w.b,w.c[w.d])},
$S:0}
C.aC3.prototype={
$0(){var w=this.a
return A.bUl(this.b,w.d,y.b+w.c)},
$S:0}
C.azN.prototype={
$0(){return C.arO(this.a.c)},
$S:59}
C.azO.prototype={
$3(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="overall",i="clean",h="service",g="comfort",f="value",e="avg_fix_minutes",d="disliked"
if(a1==null)return G.vQ
w=a1.h(0,"items")
if(w==null)w=B.aL
v=A.aC(w,!0,x.P)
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
o=A.aW(new A.J(B.ca,A.P(A.b([w,B.S,t,s,r,q,u,B.k2,A.j("Complaints (last 90 days): "+p+o,k,k,k,k,k,k,k,k)],n),B.Z,B.t,B.u,0,B.y),k),k,k,k,k)
p=v.length
o=A.b([D.bWV,B.ai,o,new A.c8("What guests said ("+p+")",k,k)],n)
if(p===0)o.push(D.c8R)
for(w=x.s,m=0;m<p;++m){l=v[m]
u=l.h(0,j)
u=J.Df(u==null?5:u,2)?B.b4:k
t=A.hg(l.h(0,j))
s=l.h(0,"guest")
s=A.f(s==null?"Guest":s)
t=A.b([A.ao(A.b([new A.tk(t,18,k,k),B.bs,new A.cH(1,B.aU,A.j(s+(l.h(0,"room")==null?"":" \xb7 "+A.f(l.h(0,"room"))),k,k,k,k,B.a3,k,k,k),k),A.j(A.as(l.h(0,"at")),k,k,k,k,B.ax,k,k,k)],n),B.A,B.t,B.u,0,k)],n)
if(l.h(0,"liked")!=null)B.i.H(t,A.b([B.aA,A.ao(A.b([D.agE,B.cv,new A.cH(1,B.aU,A.j(l.h(0,"liked"),k,k,k,k,k,k,k,k),k)],n),B.Z,B.t,B.u,0,k)],n))
if(l.h(0,d)!=null)B.i.H(t,A.b([B.aA,A.ao(A.b([D.ag_,B.cv,new A.cH(1,B.aU,A.j(l.h(0,d),k,k,k,k,L.AG,k,k,k),k)],n),B.Z,B.t,B.u,0,k)],n))
if(l.h(0,i)!=null||l.h(0,h)!=null){s=A.b([],w)
if(l.h(0,i)!=null)s.push("clean "+A.f(l.h(0,i)))
if(l.h(0,h)!=null)s.push("service "+A.f(l.h(0,h)))
if(l.h(0,g)!=null)s.push("comfort "+A.f(l.h(0,g)))
if(l.h(0,f)!=null)s.push("value "+A.f(l.h(0,f)))
t.push(new A.J(B.dP,A.j(B.i.aK(s," \xb7 "),k,k,k,k,B.ax,k,k,k),k))}o.push(new A.c1(u,k,k,B.b1,new A.J(B.av,A.P(t,B.Z,B.t,B.u,0,B.y),k),k))}return A.bc(o,k,B.aK,k,B.R,!1)},
$S:114}
C.as_.prototype={
$1(d){return d.h(0,"bookings")==null},
$S:3}
C.avD.prototype={
$0(){return C.L4(this.a.c,!1)},
$S:13}
C.avE.prototype={
$3(a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="Guest orders",d="Complaints & requests",a0="To attend",a1="Being fixed",a2=this.a,a3=J.d1(a6,new C.avq(a2)),a4=A.O(a3,a3.$ti.i("z.E"))
a3=A.af(a4).i("ai<1>")
w=a3.i("z.E")
v=A.O(new A.ai(a4,new C.avr(),a3),w)
B.i.e9(v,new C.avs())
u=A.O(new A.ai(a4,new C.avv(),a3),w)
B.i.e9(u,new C.avw())
t=A.O(new A.ai(a4,new C.avx(),a3),w)
B.i.e9(t,new C.avy())
s=new A.ai(u,A.cqI(),A.af(u).i("ai<1>")).gv(0)
w=Date.now()
r=A.aV("yyyy-MM-dd").O(new A.am(w,0,!1))
w=A.af(t)
q=new A.ai(t,new C.avz(r),w.i("ai<1>")).gv(0)
p=x.t
o=p.i("ai<z.E>")
n=A.O(new A.ai(new A.dt(new A.az(t,F.cqH(),w.i("az<1,x?>")),p),new C.avA(),o),o.i("z.E"))
m=n.length===0?f:B.n.aA(B.i.ik(n,new C.avB())/n.length)
l=new C.avF(a7)
w=a2.d
p=A.j(w?e:d,f,f,f,f,f,f,f,f)
o=w?e:d
k=B.yN.h(0,w?"orders":"requests")
k.toString
j=x.p
k=A.b([A.nM(o,k)],j)
o=w?"New":a0
i=v.length
h=w?"Being prepared":a1
h=A.b([new A.bs(o+" "+i,B.aD,B.aT,f),new A.bs(h+" "+u.length,B.V,B.ak,f)],j)
if(w)h.push(new A.bs("Today "+A.aN(new A.ai(a4,new C.avC(r),a3).dz(0,0,new C.avt())),B.V,B.ak,f))
if(s>0)h.push(new A.bs("Late "+s,B.a_,B.b4,f))
h.push(new A.bs("Done today "+q,B.V,B.ak,f))
if(m!=null)h.push(new A.bs("Average fix "+A.bLg(m),B.aJ,B.e6,f))
a3=A.bH(B.ac,h,B.ad,4,6)
o=w?"New":a0
o=A.lZ(o+" ("+v.length+")")
i=w?"Preparing":a1
i=A.lZ(i+" ("+u.length+")")
h=w?"Delivered":"Attended"
p=A.bM(k,f,f,new A.AN(A.P(A.b([new A.J(B.en,a3,f),A.Hs(f,f,!1,f,f,f,f,A.b([o,i,A.lZ(h+" ("+t.length+")")],j))],j),B.A,B.t,B.u,0,B.y),D.c_u,f),f,f,f,f,f,p,f,f)
h=A.b([],j)
if(!w)h.push(A.aW(new A.J(B.av,A.P(A.b([D.c2C,A.dj(D.m9,D.c0x,new C.avu(a2,a5),f)],j),B.Z,B.t,B.u,0,B.y),f),f,B.ak,D.a9G,f))
if(v.length===0)h.push(new A.cr(B.ko,w?"No new orders.":"Nothing to attend. Well done!",f,f))
for(a2=v.length,g=0;g<v.length;v.length===a2||(0,A.G)(v),++g)h.push(new A.J(B.en,new F.B0(v[g],a7,f),f))
a2=A.bc(h,f,B.a1,f,B.R,!1)
a3=l.$2(u,w?"No orders being prepared.":"Nothing being fixed right now.")
return A.uH(A.bz(p,f,A.ww(A.b([a2,a3,l.$2(t,w?"No orders delivered in the last 30 days.":"Nothing attended in the last 30 days.")],j)),f,f),0,3)},
$S:987}
C.avq.prototype={
$1(d){return this.a.d?J.e(d.h(0,"kind"),"order"):!J.e(d.h(0,"kind"),"order")},
$S:3}
C.avr.prototype={
$1(d){return J.e(d.h(0,"status"),"open")},
$S:3}
C.avs.prototype={
$2(d,e){var w="created_at"
return J.h5(d.h(0,w),e.h(0,w))},
$S:50}
C.avv.prototype={
$1(d){return J.e(d.h(0,"status"),"working")},
$S:3}
C.avw.prototype={
$2(d,e){var w=A.xE(e)?1:0
return w-(A.xE(d)?1:0)},
$S:50}
C.avx.prototype={
$1(d){return J.e(d.h(0,"status"),"done")||J.e(d.h(0,"status"),"cancelled")},
$S:3}
C.avy.prototype={
$2(d,e){var w,v="updated_at",u=e.h(0,"done_at")
if(u==null)u=e.h(0,v)
w=d.h(0,"done_at")
return J.h5(u,w==null?d.h(0,v):w)},
$S:50}
C.avz.prototype={
$1(d){var w
if(d.h(0,"done_at")!=null){w=A.bL(d.h(0,"done_at")).eR()
w=A.aV("yyyy-MM-dd").O(w)===this.a}else w=!1
return w},
$S:3}
C.avA.prototype={
$1(d){return d>=0},
$S:90}
C.avB.prototype={
$2(d,e){return d+e},
$S:213}
C.avF.prototype={
$2(d,e){var w,v,u,t,s=null
if(d.length===0)w=new A.cr(B.ko,e,s,s)
else{w=A.b([],x.p)
for(v=d.length,u=this.a,t=0;t<d.length;d.length===v||(0,A.G)(d),++t)w.push(new F.B0(d[t],u,s))
w=A.bc(w,s,B.av,s,B.R,!1)}return w},
$S:988}
C.avC.prototype={
$1(d){var w=A.bL(d.h(0,"created_at")).eR()
return A.aV("yyyy-MM-dd").O(w)===this.a&&!J.e(d.h(0,"status"),"cancelled")},
$S:3}
C.avt.prototype={
$2(d,e){var w=e.h(0,"total_nad")
return d+A.ap(w==null?0:w)},
$S:47}
C.avu.prototype={
$0(){return A.Kp(this.b,C.cqG(),new C.avp(this.a),x.z)},
$S:0}
C.avp.prototype={
$0(){A.ky("repairs")
return M.cg9(this.a.c)},
$S:z+0};(function installTearOffs(){var w=a._static_0
w(C,"cqG","cl_",1)})();(function inheritance(){var w=a.inheritMany
w(A.a5,[C.rc,C.tN,C.uT,C.mr])
w(A.h7,[C.aC1,C.aC6,C.azO,C.as_,C.avE,C.avq,C.avr,C.avv,C.avx,C.avz,C.avA,C.avC])
w(A.jh,[C.aC5,C.aC4,C.aC2,C.aC3,C.azN,C.avD,C.avu,C.avp])
w(A.k5,[C.avs,C.avw,C.avy,C.avB,C.avF,C.avt])})()
A.kx(b.typeUniverse,JSON.parse('{"rc":{"a5":[],"i":[]},"uT":{"a5":[],"i":[]},"tN":{"a5":[],"i":[]},"mr":{"a5":[],"i":[]}}'))
var y={b:"https://osksalote.github.io/roomnow-app/?place="}
var x=(function rtii(){var w=A.a9
return{R:w("z<@>"),k:w("F<cc>"),s:w("F<h>"),p:w("F<i>"),D:w("B<u<h,@>>"),w:w("bj<B<u<h,@>>>"),W:w("bj<u<h,@>?>"),P:w("u<h,@>"),N:w("h"),t:w("dt<x>"),z:w("@"),h:w("u<h,@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a9G=new A.ab(12,12,12,0)
D.acD=new A.a1(57900,"MaterialIcons",!1)
D.m9=new A.a6(N.kl,null,null,null,null)
D.adt=new A.a1(58969,"MaterialIcons",!1)
D.ag_=new A.a6(D.adt,16,B.a_,null,null)
D.adu=new A.a1(58972,"MaterialIcons",!1)
D.agE=new A.a6(D.adu,16,B.V,null,null)
D.ahc=new A.hw("Guest feedback","What guests said after their stay. Only you see it, not other guests.",null)
D.ahg=new A.hw("Grow my business","How many people looked at your place and booked, compared with the town. Tips to get more guests.",null)
D.c0R=new A.p("Only you, your manager and the guest see this. Not the public, not other guesthouses.",B.a_q,null,null,null,null)
D.abu=new A.cH(1,B.aU,D.c0R,null)
D.bjT=w([B.G2,B.cv,D.abu],x.p)
D.bWV=new A.ob(B.bq,B.t,B.u,B.A,null,B.y,null,0,D.bjT,null)
D.bX9=new A.c8("What to do now",null,null)
D.bXt=new A.c8("Last 30 days",null,null)
D.c_u=new A.M(1/0,96)
D.c0q=new A.p("Guest feedback (private)",null,null,null,null,null)
D.c0x=new A.p("Open the Repairs list",null,null,null,null,null)
D.c2C=new A.p("What guests report during their stay: things not working and damage. Orders are on their own list. Answer fast and tell the guest how long it will take. Repairs also go on the Repairs list, where you choose who fixes them and record the cost.",B.ht,null,null,null,null)
D.c4G=new A.p("Fair for everyone: NamStay changes the order of guesthouses every day, and places with fewer recent bookings are shown first. Good private ratings put you on the Recommended list. Your numbers are private: only you and your manager see them.",B.ax,null,null,null,null)
D.c5q=new A.p("Share my NamStay link",null,null,null,null,null)
D.c6T=new A.p("Grow my business",null,null,null,null,null)
D.c8R=new A.p("No feedback yet. Guests are asked for it when they check out.",B.a9,null,null,null,null)
D.cev=new A.H(!0,B.M,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ceB=new A.H(!0,B.W,null,null,null,null,24,B.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["FECV/wvjQnh9q9zDYWJ1sE+gBtY="]=a.current})($__dart_deferred_initializers__);