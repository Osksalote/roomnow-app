((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Lk:function Lk(d,e,f,g,h,i){var _=this
_.d=d
_.f=e
_.r=f
_.Q=g
_.a=h
_.$ti=i},asN:function asN(d){this.a=d},Ij:function Ij(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h
_.$ti=i},Ik:function Ik(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},Tp:function Tp(d,e){var _=this
_.d=d
_.c=_.a=null
_.$ti=e},b26:function b26(d){this.a=d},b25:function b25(d,e){this.a=d
this.b=e},b24:function b24(d,e){this.a=d
this.b=e},b23:function b23(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cfu(d){return J.aI(d)},
cjO(){var x,w=A.d3(D.bmG,y.C,y.o)
switch(A.bC().a){case 2:x=D.RS
break
case 4:x=D.RS
break
case 0:x=D.ro
break
case 3:x=D.ro
break
case 5:x=D.ro
break
case 1:x=D.ro
break
default:x=null}w.H(0,x)
return w},
bWg(d){var x=d.al(y.O)
if(x==null)x=null
else x=x.f.a
return x==null?0:x},
aK8:function aK8(d,e){this.a=d
this.b=e},
Gy:function Gy(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m
_.$ti=n},
Ju:function Ju(d,e,f,g){var _=this
_.d=d
_.e=$
_.f=!1
_.w=_.r=null
_.x=$
_.y=e
_.Q=_.z=null
_.as=f
_.at=0
_.c=_.a=null
_.$ti=g},
brz:function brz(d){this.a=d},
brA:function brA(d){this.a=d},
brB:function brB(d){this.a=d},
brC:function brC(d){this.a=d},
brD:function brD(d){this.a=d},
brE:function brE(d){this.a=d},
brF:function brF(){},
brG:function brG(d){this.a=d},
ks:function ks(d,e,f,g){var _=this
_.f=d
_.c=e
_.a=f
_.b=null
_.$ti=g},
uo:function uo(){},
um:function um(){},
uk:function uk(){},
ul:function ul(){},
un:function un(){},
up:function up(){},
Ll:function Ll(d,e,f){this.f=d
this.b=e
this.a=f},
bO9(d){if(d==null)return"-"
if(J.d(d.h(0,"plan"),"subscription"))return"Monthly subscription "+(d.h(0,"fee")==null?"":A.aN(d.h(0,"fee")))
if(d.h(0,"fixed")!=null)return"Commission: "+A.aN(d.h(0,"fixed"))+" per paid stay booked through NamStay"
return"Commission: "+A.f(d.h(0,"pct"))+"% of the money received for each stay booked through NamStay. No stay or no money: no commission"},
bLJ(d,e,f){return B.cpR(d,e,f)},
cpR(d,e,f){var x=0,w=A.o(y.y),v,u,t,s,r,q,p,o
var $async$bLJ=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:p={}
o=e.h(0,"plan")
p.a=A.aF(o==null?"commission":o)
o=e.h(0,"fixed")
p.b=o==null
o=e.h(0,"pct")
o=A.f(o==null?10:o)
u=$.a3()
t=new A.ag(new A.bh(o,C.aB,C.an),u)
o=e.h(0,"fixed")
o=o==null?null:J.aI(o)
if(o==null)o=""
s=new A.ag(new A.bh(o,C.aB,C.an),u)
o=e.h(0,"fee")
if(o==null)o=e.h(0,"monthly_fee")
o=o==null?null:J.aI(o)
if(o==null)o=""
r=new A.ag(new A.bh(o,C.aB,C.an),u)
q=new A.ag(C.a7,u)
x=3
return A.e(A.dS(new B.bLU(p,t,s,r,q),d,!0,null,y.y),$async$bLJ)
case 3:if(h!==!0||d.e==null){v=!1
x=1
break}p.c=p.d=p.e=null
if(p.a==="commission")if(p.b){o=t.a.a
p.e=H.u1(A.c4(o,",","."))}else{o=s.a.a
u=A.bb("\\D",!0,!1)
p.d=A.dm(A.c4(o,u,""),null)}else{o=r.a.a
u=A.bb("\\D",!0,!1)
p.c=A.dm(A.c4(o,u,""),null)}v=A.ae(d,new B.bLV(p,f,q),"Proposal sent")
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$bLJ,w)},
bLU:function bLU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bLT:function bLT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bLO:function bLO(d,e){this.a=d
this.b=e},
bLN:function bLN(d,e){this.a=d
this.b=e},
bLP:function bLP(d,e){this.a=d
this.b=e},
bLM:function bLM(d,e){this.a=d
this.b=e},
bLQ:function bLQ(d,e){this.a=d
this.b=e},
bLL:function bLL(d){this.a=d},
bLR:function bLR(d,e){this.a=d
this.b=e},
bLK:function bLK(d){this.a=d},
bLS:function bLS(d){this.a=d},
bLV:function bLV(d,e,f){this.a=d
this.b=e
this.c=f},
Dn:function Dn(d,e){this.c=d
this.a=e},
abZ:function abZ(d){var _=this
_.d=d
_.e=0
_.c=_.a=null},
b0F:function b0F(d){this.a=d},
b0P:function b0P(d,e){this.a=d
this.b=e},
b0Q:function b0Q(d,e){this.a=d
this.b=e},
b0K:function b0K(d,e){this.a=d
this.b=e},
b0J:function b0J(d){this.a=d},
b0L:function b0L(d,e){this.a=d
this.b=e},
b0I:function b0I(d){this.a=d},
b0M:function b0M(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b0N:function b0N(d){this.a=d},
b0H:function b0H(d){this.a=d},
b0O:function b0O(d){this.a=d},
b0G:function b0G(d){this.a=d},
c0X(d){var x=$.a3()
x=new B.b2j(new A.ag(C.a7,x),new A.ag(C.a7,x),new A.ag(C.a7,x),new A.ag(C.a7,x),new A.ag(C.a7,x),new A.ag(C.a7,x))
x.atK(d)
return x},
b2j:function b2j(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b2o:function b2o(){},
b2k:function b2k(d){this.a=d},
b2n:function b2n(d){this.a=d},
b2m:function b2m(d){this.a=d},
b2l:function b2l(d,e){this.a=d
this.b=e},
D2(d){var x=new A.az(d,new B.bJx(new B.bJw()),A.af(d).i("az<1,h>")).aK(0,"\r\n"),w=A.b([239,187,191],y.t)
C.i.H(w,C.cr.c0(x))
return new Uint8Array(A.bt(w))},
bJw:function bJw(){},
bJx:function bJx(d){this.a=d},
bVP(d,e){var x=$.N().b
x===$&&A.a()
return x.a_("answer_agreement",A.I(["p_owner",d,"p_accept",e],y.N,y.z),y.H)},
ar6(d,e){var x=0,w=A.o(y.h),v,u,t,s,r
var $async$ar6=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=A.aV("yyyy-MM-dd").O(e)
t=y.z
r=y.h
x=3
return A.e(s.a_("commission_statement",A.I(["p_owner",d,"p_month",u],y.N,t),t),$async$ar6)
case 3:v=r.a(g)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar6,w)},
Ds(d,e,f){return B.c91(d,e,f)},
c91(d,e,f){var x=0,w=A.o(y.z),v,u=2,t=[],s,r,q,p,o,n
var $async$Ds=A.k(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.N().b
q===$&&A.a()
p=y.z
s=A.d3(e,y.N,p)
J.bP7(s,f)
x=7
return A.e(q.a_(d,s,p),$async$Ds)
case 7:p=h
v=p
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.ak(n)
if(!C.p.n(J.aI(r),"PGRST202"))throw n
s=$.N().b
s===$&&A.a()
x=8
return A.e(s.a_(d,e,y.z),$async$Ds)
case 8:v=h
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Ds,w)}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[13],B)
D=c[26]
E=c[28]
F=c[32]
G=c[31]
H=c[18]
B.Lk.prototype={
t(d){var x=this
return new B.Gy(x.d,null,new B.asN(x),D.bO1,B.c3t(),x.f,x.r,null,x.Q,null,x.$ti.i("Gy<1>"))}}
B.Ij.prototype={
t(d){var x=this,w=null
return A.e_(!1,C.aq,!0,w,new A.dC(new A.aE(0,1/0,0,x.r),new B.Ik(x.c,B.bWg(d),x.d,x.f,w,x.$ti.i("Ik<1>")),w),C.a2,w,4,w,w,w,w,w,C.bT)}}
B.Ik.prototype={
S(){return new B.Tp(A.wb(0,null,null),this.$ti.i("Tp<1>"))}}
B.Tp.prototype={
aN(d){this.b1(d)
if(this.a.d!==d.d)$.db.p4$.push(new B.b26(this))},
m(){this.d.m()
this.au()},
t(d){var x=null,w=B.bWg(d),v=J.cl(this.a.f)
return new A.eT(new A.Bm(new B.b25(this,w),v,!0,!0,!0,0,A.bN8(),x),C.a1,C.R,!1,this.d,x,x,x,!0,x,0,x,x,v,C.fQ,C.C,x,x,C.D,C.bW,x)}}
B.aK8.prototype={
J(){return"OptionsViewOpenDirection."+this.b}}
B.Gy.prototype={
S(){var x=this.$ti
return new B.Ju(new A.a6N("_RawAutocompleteState"),new A.jk(x.i("jk<1>")),new A.cN(0,$.a3(),y.e),x.i("Ju<1>"))},
b2s(d){return this.x.$1(d)}}
B.Ju.prototype={
gVB(){var x=this,w=x.a.y,v=x.r
if(v==null){w=new A.ag(C.a7,$.a3())
w.a8(x.ga8K())
x.r=w}else w=v
return w},
gnA(){var x=this,w=x.a.d,v=x.w
if(v==null){w=A.jl(!0,null,!0,!0,null,null,!1)
w.a8(x.gaK9())
x.w=w}else w=v
return w},
gau4(){var x,w,v,u=this,t=u.x
if(t===$){x=y.k
w=y.j
v=A.I([D.cj1,new B.ks(new B.brz(u),u.gaHr(),new A.c7(A.b([],x),w),y.J),D.ci3,new B.ks(new B.brA(u),u.gaHn(),new A.c7(A.b([],x),w),y.X),D.cj_,new B.ks(new B.brB(u),u.gaHj(),new A.c7(A.b([],x),w),y.i),D.ci2,new B.ks(new B.brC(u),u.gaHl(),new A.c7(A.b([],x),w),y.R),D.cj6,new B.ks(new B.brD(u),u.gaHp(),new A.c7(A.b([],x),w),y.S),D.cil,new B.ks(new B.brE(u),u.gaHt(),new A.c7(A.b([],x),w),y.E),C.tA,new A.dY(u.gaHf(),new A.c7(A.b([],x),w),y.W)],y.n,y.g)
u.x!==$&&A.aR()
u.x=v
t=v}return t},
aKa(){var x=this,w=x.gnA().gbL(),v=x.e
v===$&&A.a()
if(w!==v){x.e=x.gnA().gbL()
x.tj()}},
tj(){var x,w=this
if(w.gnA().gbL()&&J.i8(w.y))w.d.Ia()
else{x=w.d
if(x.gOm())x.iT()}},
auK(d){var x,w,v=this.c
v.toString
v=A.c_(v,C.jv)
v=v==null?null:v.CW
if(v!==!0)return
v=this.c
v.toString
A.cj(v,C.nA,y.a).toString
x=d?"Search results found":"No results found"
v=this.c
v.toString
w=A.iI(v)
w.toString
A.q_(w,x,C.bn,C.io).dK(new B.brF())},
Kz(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$Kz=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:if(u.f){x=1
break}t=u.gVB().a
s=t.a
r=s===u.Q
if(!r)++u.at
u.Q=s
q=u.at
p=u.a.b2s(t)
o=u.$ti
x=3
return A.e(o.i("aa<z<1>>").b(p)?p:A.fG(p,o.i("z<1>")),$async$Kz)
case 3:n=e
if(u.c==null){x=1
break}if(q!==u.at||r){x=1
break}r=J.aH(n)
if(J.fm(u.y)!==r.gY(n))u.auK(r.gc5(n))
u.y=n
u.vM(u.as.a)
m=u.z
if(m!=null&&s!==u.a.r.$1(m))u.z=null
u.tj()
case 1:return A.m(v,w)}})
return A.n($async$Kz,w)},
aK7(){var x=this
if(x.d.gOm())x.aaN(J.qC(x.y,x.as.a))},
aaN(d){var x,w,v=this
if(J.d(d,v.z))return
v.f=!0
v.z=d
x=v.a.r.$1(d)
v.gVB().i4(new A.bh(x,A.qe(C.a6,x.length),C.an))
v.Q=x
v.a.w.$1(d)
w=v.d
if(w.gOm())w.iT()
v.f=!1},
vM(d){var x=J.fm(this.y)?0:C.o.aI(d,0,J.cl(this.y)-1)
this.as.sq(x)},
aHs(d){var x=this.as.a
this.tj()
this.vM(x-1)},
aHo(d){var x=this.as.a
this.tj()
this.vM(x+1)},
aHk(d){this.tj()
this.vM(0)},
aHm(d){var x=J.cl(this.y)
this.tj()
this.vM(x-1)},
aHq(d){var x=this.as.a
this.tj()
this.vM(x+4)},
aHu(d){var x=this.as.a
this.tj()
this.vM(x-4)},
aHg(d){var x=this.d
if(x.gOm()){x.iT()
return null}else{x=this.c
x.toString
return A.oO(x,d,y.Z)}},
avU(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.b
if(l.N3()===0)return C.be
x=e.a
w=new A.cs(new Float64Array(16))
w.c3(l)
w.iQ(w)
v=y.w
u=e.c
t=A.fX(w,A.aD(d,C.eA,v).w.r.w4(A.aD(d,C.nL,v).w.f.w4(new A.V(0,0,0+u.a,0+u.b))))
s=t.b
r=-s
u=t.d
q=u-x.b
switch(this.a.f.a){case 0:v=!0
break
case 1:v=!1
break
case 2:v=r>q
break
default:v=m}p=v?r:q
o=Math.max(p,48)
s=v?s:u-o
n=new A.cs(new Float64Array(16))
n.c3(l)
n.dB(0,s,0,1)
l=A.lq(new A.M(x.a,o))
v=v?C.BI:C.cL
return A.BR(m,new A.cO(C.hB,m,m,new A.dC(l,new A.cO(v,m,m,A.HF(new B.Ll(this.as,new A.r0(!0,new A.el(new B.brG(this),m),m),m),m,C.Q,m,m),m),m),m),m,n,!0)},
aj(){var x,w=this
w.aB()
x=A.c0c(w.a.z)
w.r=x
x.a8(w.ga8K())
w.e=w.gnA().gbL()
w.a.toString},
aN(d){this.b1(d)
this.a.toString},
m(){var x,w=this
w.a.toString
x=w.r
if(x!=null){x.ac$=$.a3()
x.W$=0}x=w.w
if(x!=null)x.m()
x=w.as
x.ac$=$.a3()
x.W$=0
w.au()},
t(d){var x,w=this,v=null,u=w.a.c.$4(d,w.gVB(),w.gnA(),w.gaK6())
if(u==null)u=D.c_s
x=B.cjO()
return A.bZv(A.HF(A.H7(A.u8(w.gau4(),u),v,x),v,C.Q,v,v),w.d,w.gavT())}}
B.ks.prototype={
o9(d){return this.f.$0()},
vX(d){return this.f.$0()}}
B.uo.prototype={}
B.um.prototype={}
B.uk.prototype={}
B.ul.prototype={}
B.un.prototype={}
B.up.prototype={}
B.Ll.prototype={}
B.Dn.prototype={
S(){return new B.abZ(new A.bK())}}
B.abZ.prototype={
Rq(){return this.C(new B.b0F(this))},
t(d){var x=this,w=new A.am(Date.now(),0,!1)
return new A.bj(new B.b0P(x,A.ax(A.ah(w),A.an(w)-x.e,1,0,0,0,0)),new B.b0Q(x,x.a.c!=null),C.bK,x.d,y.K)}}
B.b2j.prototype={
atK(d){var x,w=this
if(d==null)return
x=d.h(0,"holder")
if(x==null)x=""
w.a.sbO(x)
x=d.h(0,"bank")
if(x==null)x=""
w.b.sbO(x)
x=d.h(0,"account_no")
if(x==null)x=""
w.c.sbO(x)
x=d.h(0,"branch")
if(x==null)x=""
w.d.sbO(x)
x=d.h(0,"account_type")
if(x==null)x=""
w.e.sbO(x)
x=d.h(0,"reference")
if(x==null)x=""
w.f.sbO(x)},
ajw(){var x,w
if(C.p.ai(this.a.a.a).length<2)return"Type the account holder's name."
if(C.p.ai(this.b.a.a).length<2)return"Type the bank name."
x=A.bb("^[0-9 -]{5,30}$",!0,!1)
w=C.p.ai(this.c.a.a)
if(!x.b.test(w))return"The account number must be 5 to 30 digits."
return null},
agx(){var x=this,w=null
return A.b([A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.a,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Account holder's name"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,80,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.b,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Bank (e.g. Bank Windhoek, FNB, Standard Bank, Nedbank)"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.c,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Account number"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,C.b8,w,30,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.d,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Branch name or code (if needed)"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),new B.Lk(new B.b2m(x),new B.b2n(x),new B.b2o(),new A.bh(x.e.a.a,C.aB,C.an),w,y.F),A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.f,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Extra payment reference (optional)"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,80,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w)],y.p)}}
var z=a.updateTypes(["~()","aa<~>()","~(a2?)","~(uo)","~(um)","~(uk)","~(ul)","~(un)","~(up)","a2?(iO)","i(y,+(M,cs,M))","h(a2?)"])
B.asN.prototype={
$3(d,e,f){return new B.Ij(B.c3t(),e,f,200,null,this.a.$ti.i("Ij<1>"))},
$S(){return this.a.$ti.i("Ij<1>(y,~(1),z<1>)")}}
B.b26.prototype={
$1(d){var x,w,v=this.a
if(v.c==null)return
x=v.a
x=J.qC(x.f,x.d)
w=$.aw.P$.x.h(0,new A.pf(x,y.m))
if(w==null){x=v.d
if(v.a.d===0)v=0
else{v=C.i.ghD(x.f).Q
v.toString}x.fA(v)}else A.a9l(w,0.5,C.t1,C.c5,C.ba)},
$S:8}
B.b25.prototype={
$2(d,e){var x=null,w=this.a,v=J.qC(w.a.f,e)
return A.bw(x,!0,x,A.dD(!1,x,!0,new A.el(new B.b23(w,this.b,e,v),x),x,!0,x,x,x,x,new A.pf(v,y.m),x,x,x,x,x,x,new B.b24(w,v),x,x,x,x,x,x,x),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,C.ae,x)},
$S:895}
B.b24.prototype={
$0(){this.a.a.e.$1(this.b)},
$S:0}
B.b23.prototype={
$1(d){var x=this,w=null,v=x.b===x.c?A.T(d).CW:w
return A.cS(w,A.j(x.a.a.c.$1(x.d),w,w,w,w,w,w,w,w),C.a2,v,w,w,w,w,w,C.aK,w,w,w)},
$S:896}
B.brz.prototype={
$0(){var x=this.a
return x.gnA().gbL()&&J.i8(x.y)},
$S:40}
B.brA.prototype={
$0(){var x=this.a
return x.gnA().gbL()&&J.i8(x.y)},
$S:40}
B.brB.prototype={
$0(){var x=this.a
return x.gnA().gbL()&&J.i8(x.y)},
$S:40}
B.brC.prototype={
$0(){var x=this.a
return x.gnA().gbL()&&J.i8(x.y)},
$S:40}
B.brD.prototype={
$0(){var x=this.a
return x.gnA().gbL()&&J.i8(x.y)},
$S:40}
B.brE.prototype={
$0(){var x=this.a
return x.gnA().gbL()&&J.i8(x.y)},
$S:40}
B.brF.prototype={
$2(d,e){A.dq(new A.c9(d,e,"widgets library",A.bI("while sending semantics announcement"),null,null,!1))},
$S:17}
B.brG.prototype={
$1(d){var x=this.a,w=x.a,v=x.y
return w.e.$3(d,x.gaPb(),v)},
$S:20}
B.bLU.prototype={
$1(d){var x=this
return new A.dn(new B.bLT(x.a,x.b,x.c,x.d,x.e),null)},
$S:12}
B.bLT.prototype={
$2(d,e){var x,w,v=this,u=null,t=A.aD(d,u,y.w).w,s=v.a,r=s.a,q=r==="commission"?C.ak:u,p=y.N
q=A.aW(A.vU(u,u,r,new B.bLO(s,e),u,D.c2L,D.c5q,"commission",p),u,q,u,u)
x=r==="subscription"?C.ak:u
w=y.p
x=A.b([D.c5S,C.S,q,A.aW(A.vU(u,u,r,new B.bLP(s,e),u,D.c6r,D.c5R,"subscription",p),u,x,u,u),C.S],w)
if(s.a==="commission"){r=s.b
r=A.bH(C.ac,A.b([A.cR(u,D.c8v,u,new B.bLQ(s,e),r,u,u),A.cR(u,D.c0i,u,new B.bLR(s,e),!r,u,u)],w),C.ad,0,6)
C.i.H(x,A.b([r,s.b?A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),v.b,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Commission"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,"%",u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.b8,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u):A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),v.c,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Per booking"),!0,!0,!1,u,u,u,u,u,"N$ ",u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.b8,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u)],w))}else x.push(A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),v.d,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Per month"),!0,!0,!1,u,u,u,u,u,"N$ ",u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.b8,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u))
x.push(A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),v.e,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Message (optional)"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,u,u,200,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u))
x.push(D.c59)
x.push(C.S)
x.push(A.b3(D.c87,new B.bLS(d),u))
return new A.J(new A.ab(20,20,20,t.f.d+20),A.dw(A.P(x,C.aa,C.t,C.a4,0,C.y),u,C.C,u,u,u,C.R),u)},
$S:23}
B.bLO.prototype={
$1(d){return this.b.$1(new B.bLN(this.a,d))},
$S:31}
B.bLN.prototype={
$0(){var x=this.b
x.toString
return this.a.a=x},
$S:0}
B.bLP.prototype={
$1(d){return this.b.$1(new B.bLM(this.a,d))},
$S:31}
B.bLM.prototype={
$0(){var x=this.b
x.toString
return this.a.a=x},
$S:0}
B.bLQ.prototype={
$1(d){return this.b.$1(new B.bLL(this.a))},
$S:4}
B.bLL.prototype={
$0(){return this.a.b=!0},
$S:0}
B.bLR.prototype={
$1(d){return this.b.$1(new B.bLK(this.a))},
$S:4}
B.bLK.prototype={
$0(){return this.a.b=!1},
$S:0}
B.bLS.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bLV.prototype={
$0(){var x,w,v=this.a,u=v.a,t=v.e,s=v.d
v=v.c
x=this.c.a.a
w=$.N().b
w===$&&A.a()
return w.a_("propose_agreement",A.I(["p_owner",this.b,"p_plan",u,"p_pct",t,"p_fixed",s,"p_fee",v,"p_note",x],y.N,y.z),y.H)},
$S:1}
B.b0F.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b0P.prototype={
$0(){return B.ar6(this.a.a.c,this.b)},
$S:62}
B.b0Q.prototype={
$3(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="agreed_at",f="subscription"
if(e==null)return C.be
x=y.Y.a(e.h(0,"proposal"))
w=x==null
v=!w
if(v){u=i.b
if(!(u&&J.d(x.h(0,"by"),"owner"))){u=!u&&J.d(x.h(0,"by"),"namstay")
t=u}else t=!0}else t=!1
u=e.h(0,"bookings")
if(u==null)u=C.aL
s=A.aC(u,!0,y.P)
u=y.p
r=A.b([D.c06,C.b3,A.j(e.h(0,g)==null?"Not agreed yet":B.bO9(e),h,h,h,h,C.ns,h,h,h)],u)
if(e.h(0,g)!=null)r.push(A.j("Agreed "+A.as(e.h(0,g)),h,h,h,h,C.ax,h,h,h))
if(v){if(J.d(x.h(0,"by"),"namstay"))v="NamStay"
else{v=x.h(0,"by_name")
if(v==null)v="The owner"}v=A.b([C.k2,A.j(A.f(v)+" proposes:",h,h,h,h,C.aJ,h,h,h),A.j(B.bO9(x),h,h,h,h,C.hu,h,h,h)],u)
if(x.h(0,"note")!=null)v.push(A.j(x.h(0,"note"),h,h,h,h,C.a9,h,h,h))
v.push(C.aA)
if(t){q=i.a
v.push(A.bH(C.ac,A.b([A.b3(E.no,new B.b0K(q,d),A.cf(C.V,h,h,h,h,h,h)),A.fc(D.c1Z,new B.b0L(q,d),h)],u),C.ad,0,8))}else v.push(A.j(i.b?"Waiting for the owner to accept.":"Waiting for NamStay to accept.",h,h,h,h,F.AE,h,h,h))
C.i.H(r,v)}r.push(C.aA)
v=i.a
r.push(A.cb(D.aeZ,A.j(w?"Propose an agreement":"Propose something else",h,h,h,h,h,h,h,h),new B.b0M(v,d,x,e),h))
r=A.aW(new A.J(C.cd,A.P(r,C.Z,C.t,C.u,0,C.y),h),h,h,h,h)
q=A.cF(h,h,h,E.iS,h,h,new B.b0N(v),h,h,h,h,h)
w=J.d(e.h(0,"plan"),f)?"Fee":"Commission"
w=A.aP(A.j(w+" for "+A.f(e.h(0,"month")),h,h,h,h,C.a3,C.aY,h,h),1)
w=A.ao(A.b([q,w,A.cF(h,h,h,C.bz,h,h,v.e===0?h:new B.b0O(v),h,h,h,h,h)],u),C.A,C.t,C.u,0,h)
v=e.h(0,"due")
v=A.j("To pay: "+A.aN(v==null?0:v),h,h,h,h,D.cd0,h,h,h)
q=s.length
p=e.h(0,"walkins")
w=A.b([w,v,A.j(""+q+" booking(s) through NamStay \xb7 "+A.f(p==null?0:p)+" walk-in(s) (no commission)",h,h,h,h,C.a9,h,h,h)],u)
for(o=0;o<q;++o){n=s[o]
v=A.j(A.f(n.h(0,"guest"))+" \xb7 "+A.f(n.h(0,"place")),h,h,h,h,h,h,h,h)
p=A.f(n.h(0,"ref"))
m=A.as(n.h(0,"check_in"))
l=A.as(n.h(0,"check_out"))
k=n.h(0,"total")
j=A.aU("#,##0")
p=A.j(p+" \xb7 "+m+" \u2192 "+l+" \xb7 booking "+("N$ "+j.O(A.ac(k==null?0:k))),h,h,h,h,h,h,h,h)
if(J.d(e.h(0,"plan"),f))m=""
else{m=n.h(0,"commission")
l=A.aU("#,##0")
m="N$ "+l.O(A.ac(m==null?0:m))}w.push(A.aJ(!1,C.a1,!0,h,!0,h,h,h,!0,h,h,h,h,h,h,h,h,!1,h,h,h,h,h,p,h,v,h,A.j(m,h,h,h,h,C.a3,h,h,h),h))}return A.P(A.b([r,A.aW(new A.J(C.cd,A.P(w,C.Z,C.t,C.u,0,C.y),h),h,h,h,h)],u),C.aa,C.t,C.u,0,C.y)},
$S:361}
B.b0K.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.e(A.ae(v.b,new B.b0J(u),"Agreed"),$async$$0)
case 2:if(e)u.Rq()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.b0J.prototype={
$0(){return B.bVP(this.a.a.c,!0)},
$S:1}
B.b0L.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.e(A.ae(v.b,new B.b0I(u),null),$async$$0)
case 2:if(e)u.Rq()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.b0I.prototype={
$0(){return B.bVP(this.a.a.c,!1)},
$S:1}
B.b0M.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a.c
s=v.c
if(s==null)s=v.d
x=2
return A.e(B.bLJ(v.b,s,t),$async$$0)
case 2:if(e)u.Rq()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.b0N.prototype={
$0(){var x=this.a
return x.C(new B.b0H(x))},
$S:0}
B.b0H.prototype={
$0(){var x=this.a;++x.e
x.d=new A.bK()},
$S:0}
B.b0O.prototype={
$0(){var x=this.a
return x.C(new B.b0G(x))},
$S:0}
B.b0G.prototype={
$0(){var x=this.a;--x.e
x.d=new A.bK()},
$S:0}
B.b2o.prototype={
$1(d){return new A.ai(D.b6G,new B.b2k(d),y.U)},
$S:898}
B.b2k.prototype={
$1(d){return C.p.n(d.toLowerCase(),this.a.a.toLowerCase())},
$S:18}
B.b2n.prototype={
$1(d){this.a.e.sbO(d)
return d},
$S:11}
B.b2m.prototype={
$4(d,e,f,g){var x=null
e.a8(new B.b2l(this.a,e))
return A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),e,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Account type (if needed)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,f,C.Q,x,x,x,x,x,x,30,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)},
$S:899}
B.b2l.prototype={
$0(){var x=this.b.a.a
this.a.e.sbO(x)
return x},
$S:0}
B.bJw.prototype={
$1(d){var x,w=J.aI(d==null?"":d)
if(C.p.n(w,",")||C.p.n(w,'"')||C.p.n(w,"\n"))x='"'+A.c4(w,'"','""')+'"'
else x=w
return x},
$S:169}
B.bJx.prototype={
$1(d){return J.hJ(d,this.a,y.N).aK(0,",")},
$S:900};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u,u=a._instance_2u
x(B,"c3t","cfu",11)
var t
w(t=B.Ju.prototype,"gaK9","aKa",0)
w(t,"ga8K","Kz",1)
w(t,"gaK6","aK7",0)
v(t,"gaPb","aaN",2)
v(t,"gaHr","aHs",3)
v(t,"gaHn","aHo",4)
v(t,"gaHj","aHk",5)
v(t,"gaHl","aHm",6)
v(t,"gaHp","aHq",7)
v(t,"gaHt","aHu",8)
v(t,"gaHf","aHg",9)
u(t,"gavT","avU",10)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.a5,[B.Lk,B.Ij])
x(A.h7,[B.asN,B.b26,B.b23,B.brG,B.bLU,B.bLO,B.bLP,B.bLQ,B.bLR,B.b0Q,B.b2o,B.b2k,B.b2n,B.b2m,B.bJw,B.bJx])
x(A.W,[B.Ik,B.Gy,B.Dn])
x(A.Y,[B.Tp,B.Ju,B.abZ])
x(A.k5,[B.b25,B.brF,B.bLT])
x(A.jh,[B.b24,B.brz,B.brA,B.brB,B.brC,B.brD,B.brE,B.bLN,B.bLM,B.bLL,B.bLK,B.bLS,B.bLV,B.b0F,B.b0P,B.b0K,B.b0J,B.b0L,B.b0I,B.b0M,B.b0N,B.b0H,B.b0O,B.b0G,B.b2l])
w(B.aK8,A.IH)
w(B.ks,A.dY)
x(A.cg,[B.uo,B.um,B.uk,B.ul,B.un,B.up])
w(B.Ll,A.kc)
w(B.b2j,A.a2)})()
A.kx(b.typeUniverse,JSON.parse('{"Ij":{"a5":[],"i":[]},"Ik":{"W":[],"i":[]},"Lk":{"a5":[],"i":[]},"Tp":{"Y":["Ik<1>"]},"Gy":{"W":[],"i":[]},"uo":{"cg":[]},"um":{"cg":[]},"uk":{"cg":[]},"ul":{"cg":[]},"un":{"cg":[]},"up":{"cg":[]},"Ll":{"kc":["cN<x>"],"bQ":[],"bv":[],"i":[],"kc.T":"cN<x>"},"Ju":{"Y":["Gy<1>"]},"ks":{"dY":["1"],"cA":["1"],"cA.T":"1"},"Dn":{"W":[],"i":[]},"abZ":{"Y":["Dn"]}}'))
var y=(function rtii(){var x=A.a9
return{O:x("Ll"),F:x("Lk<h>"),W:x("dY<iO>"),g:x("dY<cg>"),Z:x("iO"),r:x("cI<ws,cg>"),m:x("pf<Y<W>>"),o:x("cg"),p:x("F<i>"),t:x("F<x>"),k:x("F<~(cA<cg>)>"),K:x("bj<u<h,@>?>"),P:x("u<h,@>"),w:x("iB"),j:x("c7<~(cA<cg>)>"),C:x("ws"),N:x("h"),n:x("j2"),e:x("cN<x>"),U:x("ai<h>"),a:x("I9"),i:x("ks<uk>"),R:x("ks<ul>"),X:x("ks<um>"),S:x("ks<un>"),J:x("ks<uo>"),E:x("ks<up>"),y:x("L"),z:x("@"),h:x("u<h,@>?"),Y:x("u<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Fd=new A.a1(57690,"MaterialIcons",!1)
D.Fx=new A.a1(58504,"MaterialIcons",!1)
D.El=new A.cr(C.fF,"Nothing here.",null,null)
D.wC=new A.a1(57420,"MaterialIcons",!1)
D.F9=new A.a1(57656,"MaterialIcons",!1)
D.wF=new A.a1(57699,"MaterialIcons",!1)
D.wN=new A.a1(58149,"MaterialIcons",!1)
D.Fr=new A.a1(58245,"MaterialIcons",!0)
D.FQ=new A.a6(G.Fz,18,null,null,null)
D.G_=new A.a6(D.Fr,18,null,null,null)
D.FN=new A.a1(984766,"MaterialIcons",!1)
D.aeZ=new A.a6(D.FN,null,null,null,null)
D.G6=new A.a6(E.Fy,null,C.a_,null,null)
D.Ge=new A.a6(E.pb,16,null,null,null)
D.Xn=new A.a_("cash","Cash")
D.Xo=new A.a_("eft","EFT")
D.Xl=new A.a_("ewallet","E-wallet")
D.Xj=new A.a_("week","This week")
D.zq=new A.a_("month","This month")
D.b6G=x(["Cheque / current","Savings","Business","Transmission"],A.a9("F<h>"))
D.Ch=new B.uk()
D.Ci=new B.ul()
D.RS=new A.cI([C.zV,D.Ch,C.zW,D.Ci],y.r)
D.ro=new A.cI([C.bZp,D.Ch,C.bZq,D.Ci],y.r)
D.a3N=new B.uo()
D.a3L=new B.um()
D.a3O=new B.up()
D.a3M=new B.un()
D.bmG=new A.cI([C.jj,D.a3N,C.jk,D.a3L,C.l7,D.a3O,C.l8,D.a3M],y.r)
D.bO1=new B.aK8(1,"down")
D.c_s=new A.di(1/0,0,null,null)
D.c06=new A.p("Agreement with NamStay",C.bM,null,null,null,null)
D.c0i=new A.p("Fixed amount per booking",null,null,null,null,null)
D.Zk=new A.p("Nothing yet.",C.a9,null,null,null,null)
D.Zo=new A.p("Remind",null,null,null,null,null)
D.Zr=new A.p("Choose dates",null,null,null,null,null)
D.c1Z=new A.p("Decline",null,null,null,null,null)
D.c2L=new A.p("Pay only when NamStay brings a guest: a part of each booking made through the app. No guests from NamStay = nothing to pay. Walk-in guests are free.",null,null,null,null,null)
D.c59=new A.p("The other side must accept before it applies.",C.ax,null,null,null,null)
D.c5q=new A.p("Commission (recommended)",C.a3,null,null,null,null)
D.c5R=new A.p("Monthly subscription",C.a3,null,null,null,null)
D.c5S=new A.p("Agreement with NamStay",C.dp,null,null,null,null)
D.c6r=new A.p("The same agreed amount every month, however many guests come.",null,null,null,null,null)
D.c87=new A.p("Send proposal",null,null,null,null,null)
D.ZP=new A.p("See proof",null,null,null,null,null)
D.c8v=new A.p("Percentage of the booking",null,null,null,null,null)
D.AD=new A.H(!0,C.bx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a__=new A.p("Not received",null,null,null,null,null)
D.cd0=new A.H(!0,C.W,null,null,null,null,22,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_r=new A.H(!0,C.M,null,null,null,null,32,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_t=new A.H(!0,null,null,null,null,null,12.5,C.br,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ci2=A.bD("ul")
D.ci3=A.bD("um")
D.cil=A.bD("up")
D.cj_=A.bD("uk")
D.cj1=A.bD("uo")
D.cj6=A.bD("un")})()};
(a=>{a["/TyhFsnwTi2/S8KRCix01CwTX9w="]=a.current})($__dart_deferred_initializers__);