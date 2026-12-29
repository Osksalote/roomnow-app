((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Lm:function Lm(d,e,f,g,h,i){var _=this
_.d=d
_.f=e
_.r=f
_.Q=g
_.a=h
_.$ti=i},asV:function asV(d){this.a=d},Ik:function Ik(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.a=h
_.$ti=i},Il:function Il(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.$ti=i},Tr:function Tr(d,e){var _=this
_.d=d
_.c=_.a=null
_.$ti=e},b2f:function b2f(d){this.a=d},b2e:function b2e(d,e){this.a=d
this.b=e},b2d:function b2d(d,e){this.a=d
this.b=e},b2c:function b2c(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cfJ(d){return J.aI(d)},
ck2(){var x,w=A.cY(D.bmH,y.C,y.o)
switch(A.bC().a){case 2:x=D.RT
break
case 4:x=D.RT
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
bWt(d){var x=d.al(y.O)
if(x==null)x=null
else x=x.f.a
return x==null?0:x},
aKg:function aKg(d,e){this.a=d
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
Jv:function Jv(d,e,f,g){var _=this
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
brK:function brK(d){this.a=d},
brL:function brL(d){this.a=d},
brM:function brM(d){this.a=d},
brN:function brN(d){this.a=d},
brO:function brO(d){this.a=d},
brP:function brP(d){this.a=d},
brQ:function brQ(){},
brR:function brR(d){this.a=d},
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
Ln:function Ln(d,e,f){this.f=d
this.b=e
this.a=f},
bOp(d){if(d==null)return"-"
if(J.e(d.h(0,"plan"),"subscription"))return"Monthly subscription "+(d.h(0,"fee")==null?"":A.aN(d.h(0,"fee")))
if(d.h(0,"fixed")!=null)return"Commission: "+A.aN(d.h(0,"fixed"))+" per paid stay booked through NamStay"
return"Commission: "+A.f(d.h(0,"pct"))+"% of the money received for each stay booked through NamStay. No stay or no money: no commission"},
bLX(d,e,f){return B.cqa(d,e,f)},
cqa(d,e,f){var x=0,w=A.o(y.y),v,u,t,s,r,q,p,o
var $async$bLX=A.k(function(g,h){if(g===1)return A.l(h,w)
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
return A.d(A.dS(new B.bM7(p,t,s,r,q),d,!0,null,y.y),$async$bLX)
case 3:if(h!==!0||d.e==null){v=!1
x=1
break}p.c=p.d=p.e=null
if(p.a==="commission")if(p.b){o=t.a.a
p.e=H.u1(A.c4(o,",","."))}else{o=s.a.a
u=A.bb("\\D",!0,!1)
p.d=A.dm(A.c4(o,u,""),null)}else{o=r.a.a
u=A.bb("\\D",!0,!1)
p.c=A.dm(A.c4(o,u,""),null)}v=A.ae(d,new B.bM8(p,f,q),"Proposal sent")
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$bLX,w)},
bM7:function bM7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bM6:function bM6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bM1:function bM1(d,e){this.a=d
this.b=e},
bM0:function bM0(d,e){this.a=d
this.b=e},
bM2:function bM2(d,e){this.a=d
this.b=e},
bM_:function bM_(d,e){this.a=d
this.b=e},
bM3:function bM3(d,e){this.a=d
this.b=e},
bLZ:function bLZ(d){this.a=d},
bM4:function bM4(d,e){this.a=d
this.b=e},
bLY:function bLY(d){this.a=d},
bM5:function bM5(d){this.a=d},
bM8:function bM8(d,e,f){this.a=d
this.b=e
this.c=f},
Dn:function Dn(d,e){this.c=d
this.a=e},
ac2:function ac2(d){var _=this
_.d=d
_.e=0
_.c=_.a=null},
b0O:function b0O(d){this.a=d},
b0Y:function b0Y(d,e){this.a=d
this.b=e},
b0Z:function b0Z(d,e){this.a=d
this.b=e},
b0T:function b0T(d,e){this.a=d
this.b=e},
b0S:function b0S(d){this.a=d},
b0U:function b0U(d,e){this.a=d
this.b=e},
b0R:function b0R(d){this.a=d},
b0V:function b0V(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b0W:function b0W(d){this.a=d},
b0Q:function b0Q(d){this.a=d},
b0X:function b0X(d){this.a=d},
b0P:function b0P(d){this.a=d},
c1a(d){var x=$.a3()
x=new B.b2s(new A.ag(C.a7,x),new A.ag(C.a7,x),new A.ag(C.a7,x),new A.ag(C.a7,x),new A.ag(C.a7,x),new A.ag(C.a7,x))
x.atL(d)
return x},
b2s:function b2s(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b2x:function b2x(){},
b2t:function b2t(d){this.a=d},
b2w:function b2w(d){this.a=d},
b2v:function b2v(d){this.a=d},
b2u:function b2u(d,e){this.a=d
this.b=e},
D3(d){var x=new A.az(d,new B.bJH(new B.bJG()),A.af(d).i("az<1,h>")).aK(0,"\r\n"),w=A.b([239,187,191],y.t)
C.i.H(w,C.cr.c0(x))
return new Uint8Array(A.bt(w))},
bJG:function bJG(){},
bJH:function bJH(d){this.a=d},
bW1(d,e){var x=$.N().b
x===$&&A.a()
return x.a_("answer_agreement",A.I(["p_owner",d,"p_accept",e],y.N,y.z),y.H)},
ard(d,e){var x=0,w=A.o(y.h),v,u,t,s,r
var $async$ard=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=A.aV("yyyy-MM-dd").O(e)
t=y.z
r=y.h
x=3
return A.d(s.a_("commission_statement",A.I(["p_owner",d,"p_month",u],y.N,t),t),$async$ard)
case 3:v=r.a(g)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ard,w)},
Ds(d,e,f){return B.c9g(d,e,f)},
c9g(d,e,f){var x=0,w=A.o(y.z),v,u=2,t=[],s,r,q,p,o,n
var $async$Ds=A.k(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=$.N().b
q===$&&A.a()
p=y.z
s=A.cY(e,y.N,p)
J.apb(s,f)
x=7
return A.d(q.a_(d,s,p),$async$Ds)
case 7:p=h
v=p
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
r=A.aj(n)
if(!C.p.n(J.aI(r),"PGRST202"))throw n
s=$.N().b
s===$&&A.a()
x=8
return A.d(s.a_(d,e,y.z),$async$Ds)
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
B.Lm.prototype={
t(d){var x=this
return new B.Gy(x.d,null,new B.asV(x),D.bO7,B.c3H(),x.f,x.r,null,x.Q,null,x.$ti.i("Gy<1>"))}}
B.Ik.prototype={
t(d){var x=this,w=null
return A.e_(!1,C.aq,!0,w,new A.dC(new A.aE(0,1/0,0,x.r),new B.Il(x.c,B.bWt(d),x.d,x.f,w,x.$ti.i("Il<1>")),w),C.a2,w,4,w,w,w,w,w,C.bT)}}
B.Il.prototype={
S(){return new B.Tr(A.wb(0,null,null),this.$ti.i("Tr<1>"))}}
B.Tr.prototype={
aN(d){this.b1(d)
if(this.a.d!==d.d)$.db.p4$.push(new B.b2f(this))},
m(){this.d.m()
this.av()},
t(d){var x=null,w=B.bWt(d),v=J.cl(this.a.f)
return new A.eT(new A.Bn(new B.b2e(this,w),v,!0,!0,!0,0,A.bNo(),x),C.a1,C.R,!1,this.d,x,x,x,!0,x,0,x,x,v,C.fQ,C.C,x,x,C.D,C.bW,x)}}
B.aKg.prototype={
J(){return"OptionsViewOpenDirection."+this.b}}
B.Gy.prototype={
S(){var x=this.$ti
return new B.Jv(new A.a6R("_RawAutocompleteState"),new A.jk(x.i("jk<1>")),new A.cN(0,$.a3(),y.e),x.i("Jv<1>"))},
b2s(d){return this.x.$1(d)}}
B.Jv.prototype={
gVB(){var x=this,w=x.a.y,v=x.r
if(v==null){w=new A.ag(C.a7,$.a3())
w.a8(x.ga8K())
x.r=w}else w=v
return w},
gnC(){var x=this,w=x.a.d,v=x.w
if(v==null){w=A.jl(!0,null,!0,!0,null,null,!1)
w.a8(x.gaKa())
x.w=w}else w=v
return w},
gau5(){var x,w,v,u=this,t=u.x
if(t===$){x=y.k
w=y.j
v=A.I([D.cja,new B.ks(new B.brK(u),u.gaHs(),new A.c7(A.b([],x),w),y.J),D.cic,new B.ks(new B.brL(u),u.gaHo(),new A.c7(A.b([],x),w),y.X),D.cj8,new B.ks(new B.brM(u),u.gaHk(),new A.c7(A.b([],x),w),y.i),D.cib,new B.ks(new B.brN(u),u.gaHm(),new A.c7(A.b([],x),w),y.R),D.cjf,new B.ks(new B.brO(u),u.gaHq(),new A.c7(A.b([],x),w),y.S),D.ciu,new B.ks(new B.brP(u),u.gaHu(),new A.c7(A.b([],x),w),y.E),C.tA,new A.dY(u.gaHg(),new A.c7(A.b([],x),w),y.W)],y.n,y.g)
u.x!==$&&A.aR()
u.x=v
t=v}return t},
aKb(){var x=this,w=x.gnC().gbL(),v=x.e
v===$&&A.a()
if(w!==v){x.e=x.gnC().gbL()
x.tj()}},
tj(){var x,w=this
if(w.gnC().gbL()&&J.i9(w.y))w.d.Ia()
else{x=w.d
if(x.gOm())x.iT()}},
auL(d){var x,w,v=this.c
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
A.q_(w,x,C.bn,C.io).dK(new B.brQ())},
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
return A.d(o.i("aa<z<1>>").b(p)?p:A.fG(p,o.i("z<1>")),$async$Kz)
case 3:n=e
if(u.c==null){x=1
break}if(q!==u.at||r){x=1
break}r=J.aH(n)
if(J.fm(u.y)!==r.gY(n))u.auL(r.gc5(n))
u.y=n
u.vM(u.as.a)
m=u.z
if(m!=null&&s!==u.a.r.$1(m))u.z=null
u.tj()
case 1:return A.m(v,w)}})
return A.n($async$Kz,w)},
aK8(){var x=this
if(x.d.gOm())x.aaN(J.qC(x.y,x.as.a))},
aaN(d){var x,w,v=this
if(J.e(d,v.z))return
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
aHt(d){var x=this.as.a
this.tj()
this.vM(x-1)},
aHp(d){var x=this.as.a
this.tj()
this.vM(x+1)},
aHl(d){this.tj()
this.vM(0)},
aHn(d){var x=J.cl(this.y)
this.tj()
this.vM(x-1)},
aHr(d){var x=this.as.a
this.tj()
this.vM(x+4)},
aHv(d){var x=this.as.a
this.tj()
this.vM(x-4)},
aHh(d){var x=this.d
if(x.gOm()){x.iT()
return null}else{x=this.c
x.toString
return A.oO(x,d,y.Z)}},
avV(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.b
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
v=v?C.BJ:C.cL
return A.BS(m,new A.cO(C.hB,m,m,new A.dC(l,new A.cO(v,m,m,A.HF(new B.Ln(this.as,new A.r0(!0,new A.el(new B.brR(this),m),m),m),m,C.Q,m,m),m),m),m),m,n,!0)},
aj(){var x,w=this
w.aB()
x=A.c0q(w.a.z)
w.r=x
x.a8(w.ga8K())
w.e=w.gnC().gbL()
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
w.av()},
t(d){var x,w=this,v=null,u=w.a.c.$4(d,w.gVB(),w.gnC(),w.gaK7())
if(u==null)u=D.c_y
x=B.ck2()
return A.bZJ(A.HF(A.H7(A.u8(w.gau5(),u),v,x),v,C.Q,v,v),w.d,w.gavU())}}
B.ks.prototype={
oa(d){return this.f.$0()},
vX(d){return this.f.$0()}}
B.uo.prototype={}
B.um.prototype={}
B.uk.prototype={}
B.ul.prototype={}
B.un.prototype={}
B.up.prototype={}
B.Ln.prototype={}
B.Dn.prototype={
S(){return new B.ac2(new A.bK())}}
B.ac2.prototype={
Rq(){return this.C(new B.b0O(this))},
t(d){var x=this,w=new A.am(Date.now(),0,!1)
return new A.bj(new B.b0Y(x,A.ax(A.ah(w),A.an(w)-x.e,1,0,0,0,0)),new B.b0Z(x,x.a.c!=null),C.bK,x.d,y.K)}}
B.b2s.prototype={
atL(d){var x,w=this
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
ajx(){var x,w
if(C.p.ai(this.a.a.a).length<2)return"Type the account holder's name."
if(C.p.ai(this.b.a.a).length<2)return"Type the bank name."
x=A.bb("^[0-9 -]{5,30}$",!0,!1)
w=C.p.ai(this.c.a.a)
if(!x.b.test(w))return"The account number must be 5 to 30 digits."
return null},
agy(){var x=this,w=null
return A.b([A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.a,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Account holder's name"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,80,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.b,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Bank (e.g. Bank Windhoek, FNB, Standard Bank, Nedbank)"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.c,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Account number"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,C.b8,w,30,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.d,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Branch name or code (if needed)"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),new B.Lm(new B.b2v(x),new B.b2w(x),new B.b2x(),new A.bh(x.e.a.a,C.aB,C.an),w,y.F),A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),x.f,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Extra payment reference (optional)"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,80,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w)],y.p)}}
var z=a.updateTypes(["~()","aa<~>()","~(a2?)","~(uo)","~(um)","~(uk)","~(ul)","~(un)","~(up)","a2?(iO)","i(y,+(M,cs,M))","h(a2?)"])
B.asV.prototype={
$3(d,e,f){return new B.Ik(B.c3H(),e,f,200,null,this.a.$ti.i("Ik<1>"))},
$S(){return this.a.$ti.i("Ik<1>(y,~(1),z<1>)")}}
B.b2f.prototype={
$1(d){var x,w,v=this.a
if(v.c==null)return
x=v.a
x=J.qC(x.f,x.d)
w=$.aw.P$.x.h(0,new A.pf(x,y.m))
if(w==null){x=v.d
if(v.a.d===0)v=0
else{v=C.i.ghD(x.f).Q
v.toString}x.fA(v)}else A.a9p(w,0.5,C.t1,C.c5,C.ba)},
$S:8}
B.b2e.prototype={
$2(d,e){var x=null,w=this.a,v=J.qC(w.a.f,e)
return A.bw(x,!0,x,A.dD(!1,x,!0,new A.el(new B.b2c(w,this.b,e,v),x),x,!0,x,x,x,x,new A.pf(v,y.m),x,x,x,x,x,x,new B.b2d(w,v),x,x,x,x,x,x,x),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,C.ae,x)},
$S:895}
B.b2d.prototype={
$0(){this.a.a.e.$1(this.b)},
$S:0}
B.b2c.prototype={
$1(d){var x=this,w=null,v=x.b===x.c?A.T(d).CW:w
return A.cS(w,A.j(x.a.a.c.$1(x.d),w,w,w,w,w,w,w,w),C.a2,v,w,w,w,w,w,C.aK,w,w,w)},
$S:896}
B.brK.prototype={
$0(){var x=this.a
return x.gnC().gbL()&&J.i9(x.y)},
$S:39}
B.brL.prototype={
$0(){var x=this.a
return x.gnC().gbL()&&J.i9(x.y)},
$S:39}
B.brM.prototype={
$0(){var x=this.a
return x.gnC().gbL()&&J.i9(x.y)},
$S:39}
B.brN.prototype={
$0(){var x=this.a
return x.gnC().gbL()&&J.i9(x.y)},
$S:39}
B.brO.prototype={
$0(){var x=this.a
return x.gnC().gbL()&&J.i9(x.y)},
$S:39}
B.brP.prototype={
$0(){var x=this.a
return x.gnC().gbL()&&J.i9(x.y)},
$S:39}
B.brQ.prototype={
$2(d,e){A.dq(new A.c9(d,e,"widgets library",A.bI("while sending semantics announcement"),null,null,!1))},
$S:17}
B.brR.prototype={
$1(d){var x=this.a,w=x.a,v=x.y
return w.e.$3(d,x.gaPc(),v)},
$S:20}
B.bM7.prototype={
$1(d){var x=this
return new A.dn(new B.bM6(x.a,x.b,x.c,x.d,x.e),null)},
$S:12}
B.bM6.prototype={
$2(d,e){var x,w,v=this,u=null,t=A.aD(d,u,y.w).w,s=v.a,r=s.a,q=r==="commission"?C.ak:u,p=y.N
q=A.aW(A.vU(u,u,r,new B.bM1(s,e),u,D.c2R,D.c5w,"commission",p),u,q,u,u)
x=r==="subscription"?C.ak:u
w=y.p
x=A.b([D.c5Z,C.S,q,A.aW(A.vU(u,u,r,new B.bM2(s,e),u,D.c6y,D.c5Y,"subscription",p),u,x,u,u),C.S],w)
if(s.a==="commission"){r=s.b
r=A.bH(C.ac,A.b([A.cR(u,D.c8D,u,new B.bM3(s,e),r,u,u),A.cR(u,D.c0o,u,new B.bM4(s,e),!r,u,u)],w),C.ad,0,6)
C.i.H(x,A.b([r,s.b?A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),v.b,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Commission"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,"%",u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.b8,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u):A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),v.c,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Per booking"),!0,!0,!1,u,u,u,u,u,"N$ ",u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.b8,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u)],w))}else x.push(A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),v.d,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Per month"),!0,!0,!1,u,u,u,u,u,"N$ ",u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.b8,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u))
x.push(A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),v.e,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Message (optional)"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,u,u,200,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u))
x.push(D.c5f)
x.push(C.S)
x.push(A.b4(D.c8f,new B.bM5(d),u))
return new A.J(new A.ab(20,20,20,t.f.d+20),A.dw(A.P(x,C.aa,C.t,C.a4,0,C.y),u,C.C,u,u,u,C.R),u)},
$S:24}
B.bM1.prototype={
$1(d){return this.b.$1(new B.bM0(this.a,d))},
$S:31}
B.bM0.prototype={
$0(){var x=this.b
x.toString
return this.a.a=x},
$S:0}
B.bM2.prototype={
$1(d){return this.b.$1(new B.bM_(this.a,d))},
$S:31}
B.bM_.prototype={
$0(){var x=this.b
x.toString
return this.a.a=x},
$S:0}
B.bM3.prototype={
$1(d){return this.b.$1(new B.bLZ(this.a))},
$S:4}
B.bLZ.prototype={
$0(){return this.a.b=!0},
$S:0}
B.bM4.prototype={
$1(d){return this.b.$1(new B.bLY(this.a))},
$S:4}
B.bLY.prototype={
$0(){return this.a.b=!1},
$S:0}
B.bM5.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bM8.prototype={
$0(){var x,w,v=this.a,u=v.a,t=v.e,s=v.d
v=v.c
x=this.c.a.a
w=$.N().b
w===$&&A.a()
return w.a_("propose_agreement",A.I(["p_owner",this.b,"p_plan",u,"p_pct",t,"p_fixed",s,"p_fee",v,"p_note",x],y.N,y.z),y.H)},
$S:1}
B.b0O.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b0Y.prototype={
$0(){return B.ard(this.a.a.c,this.b)},
$S:59}
B.b0Z.prototype={
$3(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="agreed_at",f="subscription"
if(e==null)return C.be
x=y.Y.a(e.h(0,"proposal"))
w=x==null
v=!w
if(v){u=i.b
if(!(u&&J.e(x.h(0,"by"),"owner"))){u=!u&&J.e(x.h(0,"by"),"namstay")
t=u}else t=!0}else t=!1
u=e.h(0,"bookings")
if(u==null)u=C.aL
s=A.aC(u,!0,y.P)
u=y.p
r=A.b([D.c0c,C.b3,A.j(e.h(0,g)==null?"Not agreed yet":B.bOp(e),h,h,h,h,C.ns,h,h,h)],u)
if(e.h(0,g)!=null)r.push(A.j("Agreed "+A.as(e.h(0,g)),h,h,h,h,C.ax,h,h,h))
if(v){if(J.e(x.h(0,"by"),"namstay"))v="NamStay"
else{v=x.h(0,"by_name")
if(v==null)v="The owner"}v=A.b([C.k2,A.j(A.f(v)+" proposes:",h,h,h,h,C.aH,h,h,h),A.j(B.bOp(x),h,h,h,h,C.hu,h,h,h)],u)
if(x.h(0,"note")!=null)v.push(A.j(x.h(0,"note"),h,h,h,h,C.a9,h,h,h))
v.push(C.aA)
if(t){q=i.a
v.push(A.bH(C.ac,A.b([A.b4(E.no,new B.b0T(q,d),A.cf(C.V,h,h,h,h,h,h)),A.fc(D.c24,new B.b0U(q,d),h)],u),C.ad,0,8))}else v.push(A.j(i.b?"Waiting for the owner to accept.":"Waiting for NamStay to accept.",h,h,h,h,F.AF,h,h,h))
C.i.H(r,v)}r.push(C.aA)
v=i.a
r.push(A.cb(D.af0,A.j(w?"Propose an agreement":"Propose something else",h,h,h,h,h,h,h,h),new B.b0V(v,d,x,e),h))
r=A.aW(new A.J(C.ca,A.P(r,C.Z,C.t,C.u,0,C.y),h),h,h,h,h)
q=A.cF(h,h,h,E.iS,h,h,new B.b0W(v),h,h,h,h,h)
w=J.e(e.h(0,"plan"),f)?"Fee":"Commission"
w=A.aP(A.j(w+" for "+A.f(e.h(0,"month")),h,h,h,h,C.a3,C.aY,h,h),1)
w=A.ao(A.b([q,w,A.cF(h,h,h,C.bz,h,h,v.e===0?h:new B.b0X(v),h,h,h,h,h)],u),C.A,C.t,C.u,0,h)
v=e.h(0,"due")
v=A.j("To pay: "+A.aN(v==null?0:v),h,h,h,h,D.cd9,h,h,h)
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
if(J.e(e.h(0,"plan"),f))m=""
else{m=n.h(0,"commission")
l=A.aU("#,##0")
m="N$ "+l.O(A.ac(m==null?0:m))}w.push(A.aJ(!1,C.a1,!0,h,!0,h,h,h,!0,h,h,h,h,h,h,h,h,!1,h,h,h,h,h,p,h,v,h,A.j(m,h,h,h,h,C.a3,h,h,h),h))}return A.P(A.b([r,A.aW(new A.J(C.ca,A.P(w,C.Z,C.t,C.u,0,C.y),h),h,h,h,h)],u),C.aa,C.t,C.u,0,C.y)},
$S:363}
B.b0T.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.d(A.ae(v.b,new B.b0S(u),"Agreed"),$async$$0)
case 2:if(e)u.Rq()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.b0S.prototype={
$0(){return B.bW1(this.a.a.c,!0)},
$S:1}
B.b0U.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.d(A.ae(v.b,new B.b0R(u),null),$async$$0)
case 2:if(e)u.Rq()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.b0R.prototype={
$0(){return B.bW1(this.a.a.c,!1)},
$S:1}
B.b0V.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.a.c
s=v.c
if(s==null)s=v.d
x=2
return A.d(B.bLX(v.b,s,t),$async$$0)
case 2:if(e)u.Rq()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.b0W.prototype={
$0(){var x=this.a
return x.C(new B.b0Q(x))},
$S:0}
B.b0Q.prototype={
$0(){var x=this.a;++x.e
x.d=new A.bK()},
$S:0}
B.b0X.prototype={
$0(){var x=this.a
return x.C(new B.b0P(x))},
$S:0}
B.b0P.prototype={
$0(){var x=this.a;--x.e
x.d=new A.bK()},
$S:0}
B.b2x.prototype={
$1(d){return new A.ai(D.b6I,new B.b2t(d),y.U)},
$S:898}
B.b2t.prototype={
$1(d){return C.p.n(d.toLowerCase(),this.a.a.toLowerCase())},
$S:18}
B.b2w.prototype={
$1(d){this.a.e.sbO(d)
return d},
$S:11}
B.b2v.prototype={
$4(d,e,f,g){var x=null
e.a8(new B.b2u(this.a,e))
return A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),e,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Account type (if needed)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,f,C.Q,x,x,x,x,x,x,30,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)},
$S:899}
B.b2u.prototype={
$0(){var x=this.b.a.a
this.a.e.sbO(x)
return x},
$S:0}
B.bJG.prototype={
$1(d){var x,w=J.aI(d==null?"":d)
if(C.p.n(w,",")||C.p.n(w,'"')||C.p.n(w,"\n"))x='"'+A.c4(w,'"','""')+'"'
else x=w
return x},
$S:223}
B.bJH.prototype={
$1(d){return J.hJ(d,this.a,y.N).aK(0,",")},
$S:900};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u,u=a._instance_2u
x(B,"c3H","cfJ",11)
var t
w(t=B.Jv.prototype,"gaKa","aKb",0)
w(t,"ga8K","Kz",1)
w(t,"gaK7","aK8",0)
v(t,"gaPc","aaN",2)
v(t,"gaHs","aHt",3)
v(t,"gaHo","aHp",4)
v(t,"gaHk","aHl",5)
v(t,"gaHm","aHn",6)
v(t,"gaHq","aHr",7)
v(t,"gaHu","aHv",8)
v(t,"gaHg","aHh",9)
u(t,"gavU","avV",10)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.a5,[B.Lm,B.Ik])
x(A.h7,[B.asV,B.b2f,B.b2c,B.brR,B.bM7,B.bM1,B.bM2,B.bM3,B.bM4,B.b0Z,B.b2x,B.b2t,B.b2w,B.b2v,B.bJG,B.bJH])
x(A.W,[B.Il,B.Gy,B.Dn])
x(A.Y,[B.Tr,B.Jv,B.ac2])
x(A.k5,[B.b2e,B.brQ,B.bM6])
x(A.jh,[B.b2d,B.brK,B.brL,B.brM,B.brN,B.brO,B.brP,B.bM0,B.bM_,B.bLZ,B.bLY,B.bM5,B.bM8,B.b0O,B.b0Y,B.b0T,B.b0S,B.b0U,B.b0R,B.b0V,B.b0W,B.b0Q,B.b0X,B.b0P,B.b2u])
w(B.aKg,A.II)
w(B.ks,A.dY)
x(A.cg,[B.uo,B.um,B.uk,B.ul,B.un,B.up])
w(B.Ln,A.kc)
w(B.b2s,A.a2)})()
A.kx(b.typeUniverse,JSON.parse('{"Ik":{"a5":[],"i":[]},"Il":{"W":[],"i":[]},"Lm":{"a5":[],"i":[]},"Tr":{"Y":["Il<1>"]},"Gy":{"W":[],"i":[]},"uo":{"cg":[]},"um":{"cg":[]},"uk":{"cg":[]},"ul":{"cg":[]},"un":{"cg":[]},"up":{"cg":[]},"Ln":{"kc":["cN<x>"],"bQ":[],"bv":[],"i":[],"kc.T":"cN<x>"},"Jv":{"Y":["Gy<1>"]},"ks":{"dY":["1"],"cB":["1"],"cB.T":"1"},"Dn":{"W":[],"i":[]},"ac2":{"Y":["Dn"]}}'))
var y=(function rtii(){var x=A.a9
return{O:x("Ln"),F:x("Lm<h>"),W:x("dY<iO>"),g:x("dY<cg>"),Z:x("iO"),r:x("cI<ws,cg>"),m:x("pf<Y<W>>"),o:x("cg"),p:x("F<i>"),t:x("F<x>"),k:x("F<~(cB<cg>)>"),K:x("bj<u<h,@>?>"),P:x("u<h,@>"),w:x("iB"),j:x("c7<~(cB<cg>)>"),C:x("ws"),N:x("h"),n:x("j2"),e:x("cN<x>"),U:x("ai<h>"),a:x("Ia"),i:x("ks<uk>"),R:x("ks<ul>"),X:x("ks<um>"),S:x("ks<un>"),J:x("ks<uo>"),E:x("ks<up>"),y:x("L"),z:x("@"),h:x("u<h,@>?"),Y:x("u<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Fe=new A.a1(57690,"MaterialIcons",!1)
D.Fy=new A.a1(58504,"MaterialIcons",!1)
D.Em=new A.cr(C.fF,"Nothing here.",null,null)
D.wD=new A.a1(57420,"MaterialIcons",!1)
D.Fa=new A.a1(57656,"MaterialIcons",!1)
D.wG=new A.a1(57699,"MaterialIcons",!1)
D.wO=new A.a1(58149,"MaterialIcons",!1)
D.Fs=new A.a1(58245,"MaterialIcons",!0)
D.FR=new A.a6(G.FA,18,null,null,null)
D.G0=new A.a6(D.Fs,18,null,null,null)
D.FO=new A.a1(984766,"MaterialIcons",!1)
D.af0=new A.a6(D.FO,null,null,null,null)
D.G7=new A.a6(E.Fz,null,C.a_,null,null)
D.Gf=new A.a6(E.pb,16,null,null,null)
D.Xo=new A.a_("cash","Cash")
D.Xp=new A.a_("eft","EFT")
D.Xm=new A.a_("ewallet","E-wallet")
D.Xk=new A.a_("week","This week")
D.zr=new A.a_("month","This month")
D.b6I=x(["Cheque / current","Savings","Business","Transmission"],A.a9("F<h>"))
D.Ci=new B.uk()
D.Cj=new B.ul()
D.RT=new A.cI([C.zW,D.Ci,C.zX,D.Cj],y.r)
D.ro=new A.cI([C.bZv,D.Ci,C.bZw,D.Cj],y.r)
D.a3P=new B.uo()
D.a3N=new B.um()
D.a3Q=new B.up()
D.a3O=new B.un()
D.bmH=new A.cI([C.jj,D.a3P,C.jk,D.a3N,C.l7,D.a3Q,C.l8,D.a3O],y.r)
D.bO7=new B.aKg(1,"down")
D.c_y=new A.di(1/0,0,null,null)
D.c0c=new A.p("Agreement with NamStay",C.bM,null,null,null,null)
D.c0o=new A.p("Fixed amount per booking",null,null,null,null,null)
D.Zl=new A.p("Nothing yet.",C.a9,null,null,null,null)
D.Zp=new A.p("Remind",null,null,null,null,null)
D.Zs=new A.p("Choose dates",null,null,null,null,null)
D.c24=new A.p("Decline",null,null,null,null,null)
D.c2R=new A.p("Pay only when NamStay brings a guest: a part of each booking made through the app. No guests from NamStay = nothing to pay. Walk-in guests are free.",null,null,null,null,null)
D.c5f=new A.p("The other side must accept before it applies.",C.ax,null,null,null,null)
D.c5w=new A.p("Commission (recommended)",C.a3,null,null,null,null)
D.c5Y=new A.p("Monthly subscription",C.a3,null,null,null,null)
D.c5Z=new A.p("Agreement with NamStay",C.dp,null,null,null,null)
D.c6y=new A.p("The same agreed amount every month, however many guests come.",null,null,null,null,null)
D.c8f=new A.p("Send proposal",null,null,null,null,null)
D.ZQ=new A.p("See proof",null,null,null,null,null)
D.c8D=new A.p("Percentage of the booking",null,null,null,null,null)
D.AE=new A.H(!0,C.bx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_0=new A.p("Not received",null,null,null,null,null)
D.cd9=new A.H(!0,C.W,null,null,null,null,22,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_s=new A.H(!0,C.M,null,null,null,null,32,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_u=new A.H(!0,null,null,null,null,null,12.5,C.br,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cib=A.bD("ul")
D.cic=A.bD("um")
D.ciu=A.bD("up")
D.cj8=A.bD("uk")
D.cja=A.bD("uo")
D.cjf=A.bD("un")})()};
(a=>{a["lMOphJHPA9JZIKAziMcZzMnFZCY="]=a.current})($__dart_deferred_initializers__);