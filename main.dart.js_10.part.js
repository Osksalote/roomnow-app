((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={a1V:function a1V(d){this.a=d},
bTy(d){var x,w,v="covered_until"
switch(d.h(0,"client_type")){case"commission":if(d.h(0,"fixed")!=null)x="Commission "+A.aN(d.h(0,"fixed"))+" per stay"
else{x=d.h(0,"pct")
x="Commission "+A.f(x==null?0:x)+"%"}break
case"subscription":x=A.aN(d.h(0,"fee"))
w=d.h(0,v)==null?"":" \xb7 paid until "+A.as(d.h(0,v))
w="Monthly "+x+w
x=w
break
default:x="No agreement accepted yet"
break}return x},
bYd(d){var x
switch(d.h(0,"status")){case"held":x="Waiting for payment"
break
case"paid":x="Paid, not here yet"
break
case"checked_in":x="Inside now"
break
case"checked_out":x="Stayed and left"
break
case"expired":x="Not paid in time"
break
default:x=J.e(d.h(0,"no_show"),!0)?"Did not come":"Cancelled"
break}return x},
NE:function NE(d){this.a=d},
afx:function afx(d){var _=this
_.d="week"
_.e="booked"
_.f="all"
_.r=""
_.w=null
_.x=d
_.c=_.a=null},
bd_:function bd_(d,e){this.a=d
this.b=e},
bcZ:function bcZ(d,e){this.a=d
this.b=e},
bcY:function bcY(d,e){this.a=d
this.b=e},
bdf:function bdf(d,e){this.a=d
this.b=e},
bdg:function bdg(d,e){this.a=d
this.b=e},
bd6:function bd6(d){this.a=d},
bd7:function bd7(d){this.a=d},
bdh:function bdh(d){this.a=d},
bde:function bde(d){this.a=d},
bd8:function bd8(d,e){this.a=d
this.b=e},
bd9:function bd9(d,e){this.a=d
this.b=e},
bd5:function bd5(d,e){this.a=d
this.b=e},
bda:function bda(d){this.a=d},
bdb:function bdb(d,e){this.a=d
this.b=e},
bd4:function bd4(d,e){this.a=d
this.b=e},
bdc:function bdc(d,e){this.a=d
this.b=e},
bd3:function bd3(d,e){this.a=d
this.b=e},
bdd:function bdd(d){this.a=d},
bd2:function bd2(d,e){this.a=d
this.b=e},
bd1:function bd1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bd0:function bd0(d,e,f){this.a=d
this.b=e
this.c=f},
m8:function m8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
EZ:function EZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aCn:function aCn(d){this.a=d},
aCo:function aCo(d){this.a=d},
aCm:function aCm(d,e,f){this.a=d
this.b=e
this.c=f},
aCl:function aCl(d,e){this.a=d
this.b=e},
Kq(d){return B.cqj(d)},
cqj(d){var x=0,w=A.o(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$Kq=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n={}
n.a=A.b([],y.t)
u=4
l=n
x=7
return A.d(A.a0Q(),$async$Kq)
case 7:l.a=f
u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:if(d.e==null){x=1
break}r=$.a3()
q=new A.ag(C.a7,r)
p=new A.ag(C.a7,r)
n.b=null
n.c="guesthouse"
x=8
return A.d(A.dS(new B.bN3(n,q,p),d,!0,null,y.y),$async$Kq)
case 8:if(f!==!0||d.e==null){x=1
break}o=A.nm(C.i.gZ(C.ec),q.a.a)
if(o==null||C.p.ai(p.a.a).length<2||n.b==null){A.bo(d,"Type the owner's phone, the name and choose the town",!0)
x=1
break}n.d=null
x=9
return A.d(A.ae(d,new B.bN4(n,o,p),null),$async$Kq)
case 9:if(!f){x=1
break}if(d.e==null||n.d==null){x=1
break}n=A.aK(new B.bN5(n),!1,null,y.z)
A.K(d,!1).ak(n)
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Kq,w)},
c94(){return new B.xR(null)},
a_q(d){return B.cqc(d)},
cqc(d){var x=0,w=A.o(y.H),v,u,t,s
var $async$a_q=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t={}
x=3
return A.d(A.abj(),$async$a_q)
case 3:s=f
if(d.e==null){x=1
break}if(s==null){A.bo(d,"No internet. Try again later.",!0)
x=1
break}u=new A.ag(C.a7,$.a3())
t.a=!1
x=4
return A.d(A.c3(null,null,!0,null,new B.bMf(t,s,u),d,null,!0,!0,y.y),$async$a_q)
case 4:if(f!==!0||d.e==null){x=1
break}t.b=0
x=5
return A.d(A.ae(d,new B.bMg(t,s,u),null),$async$a_q)
case 5:if(f)if(d.e!=null)A.bo(d,A.C("Sent to")+" "+t.b+" "+A.C("people"),!1)
case 1:return A.m(v,w)}})
return A.n($async$a_q,w)},
ahy:function ahy(d){this.a=d},
bn9:function bn9(){},
bna:function bna(){},
bmU:function bmU(){},
bnb:function bnb(d){this.a=d},
bn0:function bn0(d){this.a=d},
bmV:function bmV(){},
bmW:function bmW(d){this.a=d},
bmT:function bmT(d){this.a=d},
bmN:function bmN(){},
bmS:function bmS(d){this.a=d},
bmO:function bmO(){},
bn1:function bn1(d){this.a=d},
bn2:function bn2(d){this.a=d},
bmR:function bmR(){},
bn3:function bn3(d){this.a=d},
bmQ:function bmQ(){},
bn4:function bn4(d){this.a=d},
bmP:function bmP(){},
bn5:function bn5(d){this.a=d},
bn6:function bn6(d){this.a=d},
bn7:function bn7(d){this.a=d},
bn8:function bn8(d){this.a=d},
bmX:function bmX(d){this.a=d},
bmY:function bmY(d){this.a=d},
bmZ:function bmZ(d){this.a=d},
bn_:function bn_(d){this.a=d},
bN3:function bN3(d,e,f){this.a=d
this.b=e
this.c=f},
bN2:function bN2(d,e,f){this.a=d
this.b=e
this.c=f},
bN_:function bN_(d,e){this.a=d
this.b=e},
bMZ:function bMZ(d,e){this.a=d
this.b=e},
bN0:function bN0(d,e,f){this.a=d
this.b=e
this.c=f},
bMY:function bMY(d,e){this.a=d
this.b=e},
bN1:function bN1(d){this.a=d},
bN4:function bN4(d,e,f){this.a=d
this.b=e
this.c=f},
bN5:function bN5(d){this.a=d},
Oz:function Oz(d){this.a=d},
VF:function VF(){var _=this
_.f=_.e=_.d=null
_.r="now"
_.c=_.a=null},
bg2:function bg2(d){this.a=d},
bfW:function bfW(d,e){this.a=d
this.b=e},
bfX:function bfX(d,e){this.a=d
this.b=e},
bfY:function bfY(d){this.a=d},
bg_:function bg_(d){this.a=d},
bg0:function bg0(d,e){this.a=d
this.b=e},
bfZ:function bfZ(d,e){this.a=d
this.b=e},
bg1:function bg1(d){this.a=d},
Ww:function Ww(d){this.a=d},
ahJ:function ahJ(d){var _=this
_.d="pending"
_.e=""
_.f=d
_.c=_.a=null},
bpO:function bpO(d){this.a=d},
bpM:function bpM(d){this.a=d},
bpK:function bpK(d){this.a=d},
bpL:function bpL(d){this.a=d},
bpN:function bpN(d,e){this.a=d
this.b=e},
bpE:function bpE(d,e){this.a=d
this.b=e},
bpC:function bpC(d){this.a=d},
bpD:function bpD(d){this.a=d},
bpF:function bpF(d,e){this.a=d
this.b=e},
bpI:function bpI(d,e){this.a=d
this.b=e},
bpG:function bpG(d){this.a=d},
bpH:function bpH(d){this.a=d},
bpJ:function bpJ(d,e){this.a=d
this.b=e},
bq4:function bq4(d){this.a=d},
bpW:function bpW(d,e){this.a=d
this.b=e},
bq5:function bq5(d,e){this.a=d
this.b=e},
bq3:function bq3(d,e){this.a=d
this.b=e},
bq6:function bq6(d,e){this.a=d
this.b=e},
bq7:function bq7(d){this.a=d},
bq8:function bq8(d){this.a=d},
bpT:function bpT(){},
bpU:function bpU(d,e){this.a=d
this.b=e},
bpS:function bpS(d){this.a=d},
bpV:function bpV(d,e,f){this.a=d
this.b=e
this.c=f},
bpR:function bpR(d){this.a=d},
bpX:function bpX(d){this.a=d},
bpY:function bpY(d,e,f){this.a=d
this.b=e
this.c=f},
bpQ:function bpQ(d){this.a=d},
bpZ:function bpZ(d,e,f){this.a=d
this.b=e
this.c=f},
bpP:function bpP(d){this.a=d},
bq_:function bq_(d,e){this.a=d
this.b=e},
bq0:function bq0(d,e){this.a=d
this.b=e},
bq1:function bq1(d,e){this.a=d
this.b=e},
bq2:function bq2(d,e){this.a=d
this.b=e},
n5:function n5(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Wn:function Wn(d){this.a=d},
Wo:function Wo(d){var _=this
_.d="admin"
_.e=d
_.c=_.a=null},
bo3:function bo3(d){this.a=d},
bo9:function bo9(d,e){this.a=d
this.b=e},
bo8:function bo8(d,e){this.a=d
this.b=e},
boa:function boa(d){this.a=d},
bob:function bob(d,e){this.a=d
this.b=e},
bo7:function bo7(d,e,f){this.a=d
this.b=e
this.c=f},
bo5:function bo5(d){this.a=d},
bo6:function bo6(d,e,f){this.a=d
this.b=e
this.c=f},
bo4:function bo4(d){this.a=d},
xR:function xR(d){this.a=d},
apS:function apS(d){this.a=d},
apR:function apR(d,e){this.a=d
this.b=e},
apQ:function apQ(d,e){this.a=d
this.b=e},
apP:function apP(d,e,f){this.a=d
this.b=e
this.c=f},
ac1:function ac1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0N:function b0N(d,e){this.a=d
this.b=e},
aku:function aku(d){this.a=d},
bxd:function bxd(d){this.a=d},
bxe:function bxe(d){this.a=d},
bxc:function bxc(){},
bxf:function bxf(d){this.a=d},
bxb:function bxb(){},
bxg:function bxg(d){this.a=d},
bxa:function bxa(){},
bxh:function bxh(d){this.a=d},
h3:function h3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ub:function ub(d,e,f){this.c=d
this.d=e
this.a=f},
apV:function apV(d){this.a=d},
apW:function apW(d){this.a=d},
apU:function apU(d,e,f){this.a=d
this.b=e
this.c=f},
apT:function apT(d){this.a=d},
BQ:function BQ(d){this.a=d},
am0:function am0(d){this.d=d
this.c=this.a=null},
bCS:function bCS(d,e,f){this.a=d
this.b=e
this.c=f},
bCQ:function bCQ(d){this.a=d},
bCR:function bCR(){},
bCT:function bCT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCU:function bCU(d){this.a=d},
bCW:function bCW(d){this.a=d},
bCV:function bCV(d,e){this.a=d
this.b=e},
KJ:function KJ(d){this.a=d},
Th:function Th(d){var _=this
_.d=d
_.e="all"
_.f=""
_.c=_.a=null},
b_N:function b_N(d){this.a=d},
b_W:function b_W(d,e){this.a=d
this.b=e},
b_U:function b_U(d){this.a=d},
b_S:function b_S(d){this.a=d},
b_T:function b_T(d,e){this.a=d
this.b=e},
b_V:function b_V(d){this.a=d},
b08:function b08(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b07:function b07(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b04:function b04(d,e,f){this.a=d
this.b=e
this.c=f},
b03:function b03(d,e){this.a=d
this.b=e},
b05:function b05(d){this.a=d},
b06:function b06(d){this.a=d},
b09:function b09(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b01:function b01(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b00:function b00(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_Y:function b_Y(d,e,f){this.a=d
this.b=e
this.c=f},
b_X:function b_X(d,e){this.a=d
this.b=e},
b_Z:function b_Z(d){this.a=d},
b0_:function b0_(d){this.a=d},
b02:function b02(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_G:function b_G(d,e){this.a=d
this.b=e},
b_E:function b_E(d){this.a=d},
b_F:function b_F(d){this.a=d},
b_H:function b_H(d){this.a=d},
b_C:function b_C(d){this.a=d},
b_D:function b_D(d){this.a=d},
b_I:function b_I(d,e,f){this.a=d
this.b=e
this.c=f},
b_Q:function b_Q(d){this.a=d},
b_O:function b_O(d){this.a=d},
b_P:function b_P(d){this.a=d},
b_R:function b_R(d){this.a=d},
b_L:function b_L(d,e,f){this.a=d
this.b=e
this.c=f},
b_K:function b_K(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_J:function b_J(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_M:function b_M(d){this.a=d},
b0L:function b0L(d){this.a=d},
b0M:function b0M(d){this.a=d},
b0f:function b0f(){},
b0g:function b0g(d){this.a=d},
b0h:function b0h(d,e){this.a=d
this.b=e},
b0s:function b0s(d,e,f){this.a=d
this.b=e
this.c=f},
b0D:function b0D(d,e){this.a=d
this.b=e},
b0e:function b0e(d){this.a=d},
b0F:function b0F(d,e){this.a=d
this.b=e},
b0G:function b0G(d,e){this.a=d
this.b=e},
b0H:function b0H(d,e){this.a=d
this.b=e},
b0I:function b0I(d,e){this.a=d
this.b=e},
b0J:function b0J(d){this.a=d},
b0K:function b0K(d){this.a=d},
b0i:function b0i(d){this.a=d},
b0j:function b0j(d){this.a=d},
b0k:function b0k(d,e){this.a=d
this.b=e},
b0l:function b0l(d){this.a=d},
b0m:function b0m(d){this.a=d},
b0n:function b0n(d){this.a=d},
b0o:function b0o(d){this.a=d},
b0p:function b0p(d){this.a=d},
b0q:function b0q(d){this.a=d},
b0r:function b0r(d){this.a=d},
b0t:function b0t(d){this.a=d},
b0d:function b0d(){},
b0u:function b0u(d){this.a=d},
b0v:function b0v(d){this.a=d},
b0w:function b0w(d){this.a=d},
b0c:function b0c(){},
b0x:function b0x(d){this.a=d},
b0b:function b0b(){},
b0y:function b0y(d){this.a=d},
b0a:function b0a(d,e){this.a=d
this.b=e},
b0z:function b0z(d,e){this.a=d
this.b=e},
b0E:function b0E(d,e,f){this.a=d
this.b=e
this.c=f},
b0A:function b0A(d,e,f){this.a=d
this.b=e
this.c=f},
b0B:function b0B(d){this.a=d},
b0C:function b0C(d,e,f){this.a=d
this.b=e
this.c=f},
bMf:function bMf(d,e,f){this.a=d
this.b=e
this.c=f},
bMe:function bMe(d,e,f){this.a=d
this.b=e
this.c=f},
bMb:function bMb(d,e){this.a=d
this.b=e},
bMa:function bMa(d,e){this.a=d
this.b=e},
bMc:function bMc(d){this.a=d},
bMd:function bMd(d){this.a=d},
bMg:function bMg(d,e,f){this.a=d
this.b=e
this.c=f},
Kt(d,e,f){return B.cqA(d,e,f)},
cqA(d,e,f){var x=0,w=A.o(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$Kt=A.k(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q={}
p=$.de
p.toString
if(!J.e(e.h(0,"is_superadmin"),!0))s=J.e(e.h(0,"role"),"admin")&&!p.f
else s=!0
q.a=null
u=4
n=q
x=7
return A.d(B.a0m(e.h(0,"id")),$async$Kt)
case 7:n.a=h
u=2
x=6
break
case 4:u=3
o=t.pop()
x=6
break
case 3:x=2
break
case 6:if(d.e==null){x=1
break}x=8
return A.d(A.dS(new B.bO0(q,e,A.bP(e.h(0,"phone")),p,d,s,f),d,!0,null,y.H),$async$Kt)
case 8:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$Kt,w)},
a_8(d,e){return B.cmX(d,e)},
cmX(d,e){var x=0,w=A.o(y.H),v,u
var $async$a_8=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:u={}
x=3
return A.d(A.eP(d,"Reset password for "+A.f(e.h(0,"full_name"))+"?","Only do this after checking it is really the client (call them on their number). You will get a code to tell them; they choose their own new password.","Get code"),$async$a_8)
case 3:if(!g){x=1
break}if(d.e==null){x=1
break}u.a=null
x=4
return A.d(A.ae(d,new B.bHr(u,e),null),$async$a_8)
case 4:if(!g){x=1
break}if(d.e==null||u.a==null){x=1
break}x=5
return A.d(A.c3(null,null,!0,null,new B.bHs(u,A.bP(e.h(0,"phone"))),d,null,!0,!0,y.H),$async$a_8)
case 5:case 1:return A.m(v,w)}})
return A.n($async$a_8,w)},
aoi(d,e){return B.clA(d,e)},
clA(d,e){var x=0,w=A.o(y.H),v,u,t,s,r,q,p,o
var $async$aoi=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:p={}
o=e.h(0,"full_name")
if(o==null)o=""
u=$.a3()
t=new A.ag(new A.bh(o,C.aB,C.an),u)
o=e.h(0,"phone")
if(o==null)o=""
s=new A.ag(new A.bh(o,C.aB,C.an),u)
o=e.h(0,"role")
p.a=A.aF(o==null?"traveller":o)
x=3
return A.d(A.c3(null,null,!0,null,new B.bGw(p,t,s),d,null,!0,!0,y.y),$async$aoi)
case 3:if(g!==!0||d.e==null){x=1
break}r=C.p.ai(s.a.a)
o=r.length===0
q=o?null:A.nm(C.i.gZ(C.ec),r)
if(!o&&q==null){A.bo(d,"Type a real phone number",!0)
x=1
break}x=4
return A.d(A.ae(d,new B.bGx(p,e,t,q),"Saved"),$async$aoi)
case 4:case 1:return A.m(v,w)}})
return A.n($async$aoi,w)},
aog(d,e){var x=0,w=A.o(y.H),v,u
var $async$aog=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:u=new A.ag(C.a7,$.a3())
x=3
return A.d(A.c3(null,null,!0,null,new B.bGn(e,u),d,null,!0,!0,y.y),$async$aog)
case 3:if(g!==!0||d.e==null){x=1
break}x=4
return A.d(A.ae(d,new B.bGo(e,u),"Account deleted"),$async$aog)
case 4:case 1:return A.m(v,w)}})
return A.n($async$aog,w)},
a_k(d,e,f){var x=0,w=A.o(y.H),v,u,t,s,r,q
var $async$a_k=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:s=e==null
r=s?"":e
q=new A.ag(new A.bh(r,C.aB,C.an),$.a3())
if(s){r=D.Sa.gcW()
r=r.dj(r,new B.bJS())}else r=f
u=A.jt(r,y.N)
x=3
return A.d(A.c3(null,null,!0,null,new B.bJT(e,q,u),d,null,!0,!0,y.y),$async$a_k)
case 3:if(h!==!0||d.e==null){x=1
break}t=s?A.nm(C.i.gZ(C.ec),q.a.a):e
if(t==null){A.bo(d,"Type a real phone number",!0)
x=1
break}x=4
return A.d(A.ae(d,new B.bJU(t,u),"Team rights saved"),$async$a_k)
case 4:case 1:return A.m(v,w)}})
return A.n($async$a_k,w)},
cqk(d,e,f,g,h){var x=null
return A.c3(x,x,!0,x,new B.bNa(e,h,f,g),d,x,!0,!0,y.H)},
bO0:function bO0(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bNU:function bNU(d){this.a=d},
bNV:function bNV(d,e){this.a=d
this.b=e},
bNW:function bNW(d){this.a=d},
bNX:function bNX(d,e,f){this.a=d
this.b=e
this.c=f},
bNY:function bNY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bNZ:function bNZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bO_:function bO_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Id:function Id(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bHr:function bHr(d,e){this.a=d
this.b=e},
bHs:function bHs(d,e){this.a=d
this.b=e},
bHp:function bHp(d,e){this.a=d
this.b=e},
bHq:function bHq(d){this.a=d},
bGw:function bGw(d,e,f){this.a=d
this.b=e
this.c=f},
bGv:function bGv(d,e,f){this.a=d
this.b=e
this.c=f},
bGs:function bGs(d,e){this.a=d
this.b=e},
bGr:function bGr(d,e){this.a=d
this.b=e},
bGt:function bGt(d){this.a=d},
bGu:function bGu(d){this.a=d},
bGx:function bGx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bGn:function bGn(d,e){this.a=d
this.b=e},
bGl:function bGl(d){this.a=d},
bGm:function bGm(d){this.a=d},
bGo:function bGo(d,e){this.a=d
this.b=e},
bJS:function bJS(){},
bJT:function bJT(d,e,f){this.a=d
this.b=e
this.c=f},
bJR:function bJR(d,e,f){this.a=d
this.b=e
this.c=f},
bJO:function bJO(d,e,f){this.a=d
this.b=e
this.c=f},
bJN:function bJN(d,e,f){this.a=d
this.b=e
this.c=f},
bJP:function bJP(d){this.a=d},
bJQ:function bJQ(d){this.a=d},
bJU:function bJU(d,e){this.a=d
this.b=e},
bNa:function bNa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bN6:function bN6(d){this.a=d},
bN7:function bN7(d,e,f){this.a=d
this.b=e
this.c=f},
bN8:function bN8(d,e,f){this.a=d
this.b=e
this.c=f},
bN9:function bN9(d){this.a=d},
NH:function NH(d){this.a=d},
afy:function afy(d){var _=this
_.d="open"
_.e=d
_.c=_.a=null},
bdp:function bdp(d){this.a=d},
bdq:function bdq(d){this.a=d},
bdm:function bdm(d,e){this.a=d
this.b=e},
bdl:function bdl(d,e){this.a=d
this.b=e},
bdn:function bdn(d){this.a=d},
bdo:function bdo(d,e,f){this.a=d
this.b=e
this.c=f},
bdk:function bdk(d){this.a=d},
NJ:function NJ(d){this.a=d},
afC:function afC(d,e){var _=this
_.d=null
_.e=""
_.f=d
_.w=_.r=!1
_.x=null
_.y=e
_.c=_.a=null},
bdB:function bdB(d,e){this.a=d
this.b=e},
bdC:function bdC(d,e){this.a=d
this.b=e},
bdD:function bdD(d,e){this.a=d
this.b=e},
bdE:function bdE(d){this.a=d},
bdA:function bdA(d,e,f){this.a=d
this.b=e
this.c=f},
bdF:function bdF(d){this.a=d},
bdG:function bdG(d){this.a=d},
bdH:function bdH(d,e){this.a=d
this.b=e},
bdI:function bdI(d){this.a=d},
yA:function yA(d){this.a=d},
adh:function adh(){this.d=0
this.c=this.a=null},
b67:function b67(d){this.a=d},
b68:function b68(d){this.a=d},
b62:function b62(){},
b63:function b63(){},
b64:function b64(d){this.a=d},
b61:function b61(d){this.a=d},
b65:function b65(d){this.a=d},
b60:function b60(d){this.a=d},
b66:function b66(){},
xS:function xS(d,e){this.c=d
this.a=e},
aq_:function aq_(d){this.a=d},
apX:function apX(d){this.a=d},
apY:function apY(d){this.a=d},
apZ:function apZ(d){this.a=d},
SS:function SS(d){this.a=d},
amB:function amB(d){var _=this
_.d="open"
_.e=d
_.c=_.a=null},
bEN:function bEN(d){this.a=d},
bES:function bES(d,e){this.a=d
this.b=e},
bEO:function bEO(d){this.a=d},
bEP:function bEP(d){this.a=d},
bEQ:function bEQ(d){this.a=d},
bER:function bER(d){this.a=d},
bET:function bET(d,e){this.a=d
this.b=e},
bF2:function bF2(d,e){this.a=d
this.b=e},
bF1:function bF1(d,e){this.a=d
this.b=e},
bF3:function bF3(d){this.a=d},
bF4:function bF4(d){this.a=d},
bEY:function bEY(d){this.a=d},
bEZ:function bEZ(d,e){this.a=d
this.b=e},
bF_:function bF_(d){this.a=d},
bF0:function bF0(d,e,f){this.a=d
this.b=e
this.c=f},
bEW:function bEW(d){this.a=d},
bEU:function bEU(d){this.a=d},
bEV:function bEV(d){this.a=d},
bEX:function bEX(d,e){this.a=d
this.b=e},
OY:function OY(d){this.a=d},
W2:function W2(d){var _=this
_.d="unpaid"
_.e=!1
_.r=_.f=0
_.w=d
_.c=_.a=null},
ble:function ble(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blf:function blf(d){this.a=d},
bl6:function bl6(d,e){this.a=d
this.b=e},
bl4:function bl4(d,e){this.a=d
this.b=e},
bl5:function bl5(d){this.a=d},
bl7:function bl7(d,e){this.a=d
this.b=e},
blc:function blc(){},
bld:function bld(d,e,f){this.a=d
this.b=e
this.c=f},
bl8:function bl8(d){this.a=d},
bl9:function bl9(d){this.a=d},
bla:function bla(d,e,f){this.a=d
this.b=e
this.c=f},
blb:function blb(d,e,f){this.a=d
this.b=e
this.c=f},
bl2:function bl2(d,e,f){this.a=d
this.b=e
this.c=f},
bl0:function bl0(d){this.a=d},
bl1:function bl1(d){this.a=d},
bl3:function bl3(d,e,f){this.a=d
this.b=e
this.c=f},
blC:function blC(d){this.a=d},
bls:function bls(){},
blt:function blt(){},
blD:function blD(d){this.a=d},
blm:function blm(d){this.a=d},
bln:function bln(d){this.a=d},
blo:function blo(d){this.a=d},
blu:function blu(d){this.a=d},
blv:function blv(d){this.a=d},
blw:function blw(d,e){this.a=d
this.b=e},
blx:function blx(d,e){this.a=d
this.b=e},
bly:function bly(d){this.a=d},
blz:function blz(d){this.a=d},
blA:function blA(d,e){this.a=d
this.b=e},
blB:function blB(d,e,f){this.a=d
this.b=e
this.c=f},
blk:function blk(d){this.a=d},
blg:function blg(d){this.a=d},
blh:function blh(d){this.a=d},
bll:function bll(d,e){this.a=d
this.b=e},
blp:function blp(d){this.a=d},
blj:function blj(d){this.a=d},
blq:function blq(d){this.a=d},
bli:function bli(d){this.a=d},
blr:function blr(){},
xj:function xj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
OZ:function OZ(d){this.a=d},
ah3:function ah3(d){this.d=d
this.c=this.a=null},
blI:function blI(d){this.a=d},
blG:function blG(d,e){this.a=d
this.b=e},
blE:function blE(d){this.a=d},
blF:function blF(d){this.a=d},
blH:function blH(d,e){this.a=d
this.b=e},
blL:function blL(d){this.a=d},
blJ:function blJ(d){this.a=d},
blK:function blK(d){this.a=d},
blM:function blM(d,e){this.a=d
this.b=e},
blQ:function blQ(d){this.a=d},
blN:function blN(d){this.a=d},
blO:function blO(d){this.a=d},
blP:function blP(d,e){this.a=d
this.b=e},
Re:function Re(d){this.a=d},
akb:function akb(d){this.d=d
this.c=this.a=null},
bwP:function bwP(d){this.a=d},
bwN:function bwN(d,e,f){this.a=d
this.b=e
this.c=f},
bwK:function bwK(d){this.a=d},
bwI:function bwI(d){this.a=d},
bwJ:function bwJ(d){this.a=d},
bwL:function bwL(d,e){this.a=d
this.b=e},
bwM:function bwM(d){this.a=d},
bwO:function bwO(){},
M8:function M8(d){this.a=d},
adi:function adi(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
b6d:function b6d(d){this.a=d},
b6g:function b6g(d){this.a=d},
b6e:function b6e(d){this.a=d},
b6f:function b6f(d){this.a=d},
b6h:function b6h(d){this.a=d},
b6o:function b6o(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b6n:function b6n(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b6j:function b6j(d,e){this.a=d
this.b=e},
b6i:function b6i(d,e){this.a=d
this.b=e},
b6k:function b6k(d){this.a=d},
b6l:function b6l(d){this.a=d},
b6m:function b6m(d){this.a=d},
b6p:function b6p(d,e,f){this.a=d
this.b=e
this.c=f},
b6c:function b6c(d){this.a=d},
b6a:function b6a(d){this.a=d},
b6b:function b6b(){},
b69:function b69(){},
b6x:function b6x(){},
b6y:function b6y(d){this.a=d},
b6r:function b6r(d){this.a=d},
b6s:function b6s(){},
b6t:function b6t(d,e){this.a=d
this.b=e},
b6u:function b6u(d){this.a=d},
b6q:function b6q(d,e){this.a=d
this.b=e},
b6v:function b6v(d,e){this.a=d
this.b=e},
b6w:function b6w(d,e){this.a=d
this.b=e},
xT:function xT(d){this.a=d},
ac3:function ac3(d){this.d=d
this.c=this.a=null},
b15:function b15(d){this.a=d},
b13:function b13(d,e,f){this.a=d
this.b=e
this.c=f},
b11:function b11(d,e){this.a=d
this.b=e},
b12:function b12(d){this.a=d},
b14:function b14(d,e,f){this.a=d
this.b=e
this.c=f},
b1_:function b1_(d,e){this.a=d
this.b=e},
b10:function b10(d){this.a=d},
BE:function BE(d){this.a=d},
alw:function alw(d){this.d=d
this.c=this.a=null},
bB9:function bB9(d){this.a=d},
bB6:function bB6(){},
bB7:function bB7(d,e){this.a=d
this.b=e},
bB4:function bB4(d){this.a=d},
bB5:function bB5(d){this.a=d},
bB8:function bB8(d,e){this.a=d
this.b=e},
bB2:function bB2(){},
bB3:function bB3(d){this.a=d},
cnx(d,e){return A.dS(new B.bIL(e),d,!0,null,y.H)},
bIL:function bIL(d){this.a=d},
C0:function C0(d,e){this.c=d
this.a=e},
Tg:function Tg(d){this.d=d
this.c=this.a=null},
b_w:function b_w(d){this.a=d},
b_p:function b_p(d,e){this.a=d
this.b=e},
b_n:function b_n(d){this.a=d},
b_o:function b_o(d){this.a=d},
b_q:function b_q(d,e,f){this.a=d
this.b=e
this.c=f},
b_u:function b_u(d,e){this.a=d
this.b=e},
b_r:function b_r(d){this.a=d},
b_s:function b_s(d){this.a=d},
b_t:function b_t(d,e){this.a=d
this.b=e},
b_v:function b_v(d,e,f){this.a=d
this.b=e
this.c=f},
b_A:function b_A(d){this.a=d},
b_B:function b_B(d,e){this.a=d
this.b=e},
b_y:function b_y(d,e,f){this.a=d
this.b=e
this.c=f},
b_z:function b_z(d,e,f){this.a=d
this.b=e
this.c=f},
b_x:function b_x(d){this.a=d},
aqC(){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqC=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=y.z
x=3
return A.d(s.fo("admin_active_users",u),$async$aqC)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqC,w)},
a0j(){var x=0,w=A.o(y.h),v,u,t
var $async$a0j=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fo("admin_commission_stats",y.z),$async$a0j)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0j,w)},
aqJ(){var x=0,w=A.o(y.D),v,u,t
var $async$aqJ=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_commission_places",A.I(["p_month",null],y.N,y.z),y.R),$async$aqJ)
case 3:v=t.aC(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqJ,w)},
aqU(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqU=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_place_commission_bookings",A.I(["p_place",d,"p_month",null],y.N,y.z),y.R),$async$aqU)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqU,w)},
arh(d){var x=0,w=A.o(y.S),v,u,t,s
var $async$arh=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.a_("generate_commission_invoices",A.I(["p_month",A.aV("yyyy-MM-dd").O(d)],y.N,u),u),$async$arh)
case 3:v=s.ap(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arh,w)},
aqP(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqP=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_invoices",A.I(["p_status",d,"p_month",null],y.N,y.z),y.R),$async$aqP)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqP,w)},
aqO(){var x=0,w=A.o(y.h),v,u,t
var $async$aqO=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fo("admin_invoice_totals",y.z),$async$aqO)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqO,w)},
a0i(d){var x=0,w=A.o(y.D),v,u,t
var $async$a0i=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_commission_bookings",A.I(["p_month",A.aV("yyyy-MM-dd").O(d),"p_owner",null],y.N,y.z),y.R),$async$a0i)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0i,w)},
aqN(d,e,f){var x=0,w=A.o(y.D),v,u,t
var $async$aqN=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_guesthouse_report",A.I(["p_from",A.aV("yyyy-MM-dd").O(d),"p_to",A.aV("yyyy-MM-dd").O(e),"p_by",f],y.N,y.z),y.R),$async$aqN)
case 3:v=t.aC(h,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqN,w)},
aqM(d,e,f,g){var x=0,w=A.o(y.D),v,u,t
var $async$aqM=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_guesthouse_bookings",A.I(["p_place",d,"p_from",A.aV("yyyy-MM-dd").O(e),"p_to",A.aV("yyyy-MM-dd").O(f),"p_by",g],y.N,y.z),y.R),$async$aqM)
case 3:v=t.aC(i,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqM,w)},
aqE(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqE=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_block_history",A.I(["p_owner",d],y.N,y.z),y.R),$async$aqE)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqE,w)},
aqF(d,e){var x=0,w=A.o(y.S),v,u,t,s
var $async$aqF=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.a_("admin_block_owner",A.I(["p_owner",d,"p_reason",e],y.N,u),u),$async$aqF)
case 3:v=s.ap(g)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqF,w)},
aqD(d){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqD=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=y.h
x=3
return A.d(t.a_("admin_bank_overview",A.I(["p_place",d],y.N,u),u),$async$aqD)
case 3:v=s.a(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqD,w)},
aqX(){var x=0,w=A.o(y.h),v,u,t
var $async$aqX=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fo("admin_security_overview",y.z),$async$aqX)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqX,w)},
aqI(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqI=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_chat_leads",A.I(["p_days",d],y.N,y.z),y.R),$async$aqI)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqI,w)},
aqG(d){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqG=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=y.h
x=3
return A.d(t.a_("admin_bypass_check",A.I(["p_days",d],y.N,u),u),$async$aqG)
case 3:v=s.a(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqG,w)},
aqH(d,e){var x=0,w=A.o(y.S),v,u,t,s
var $async$aqH=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.a_("admin_charge_bypass",A.I(["p_booking",d,"p_reason",e],y.N,u),u),$async$aqH)
case 3:v=s.ap(g)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqH,w)},
aqQ(){var x=0,w=A.o(y.h),v,u,t
var $async$aqQ=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fo("admin_message_status",y.z),$async$aqQ)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqQ,w)},
bWe(d,e){var x=$.N().b
x===$&&A.a()
return x.a_("set_message_channels",A.I(["p_email",d,"p_whatsapp",e],y.N,y.z),y.H)},
bWg(d){var x=$.N().b
x===$&&A.a()
return x.a_("set_team_mfa_required",A.I(["p_from",d==null?null:A.aV("yyyy-MM-dd").O(d)],y.N,y.z),y.H)},
ase(){var x=0,w=A.o(y.h),v,u=2,t=[],s,r,q,p
var $async$ase=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s=$.N().b
s===$&&A.a()
p=y.h
x=7
return A.d(s.fo("team_mfa_status",y.z),$async$ase)
case 7:s=p.a(e)
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$ase,w)},
aqT(){var x=0,w=A.o(y.D),v,u,t
var $async$aqT=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.fo("admin_place_agreements",y.R),$async$aqT)
case 3:v=t.aC(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqT,w)},
aqL(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqL=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_guest_debts",A.I(["p_status",d],y.N,y.z),y.R),$async$aqL)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqL,w)},
a0k(){var x=0,w=A.o(y.h),v,u,t,s
var $async$a0k=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=y.z
x=3
return A.d(s.fo("admin_subscription_stats",u),$async$a0k)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0k,w)},
aqZ(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqZ=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_subscriptions",A.I(["p_filter",d],y.N,y.z),y.R),$async$aqZ)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqZ,w)},
ar0(){var x=0,w=A.o(y.D),v,u,t
var $async$ar0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_trial_requests",A.I(["p_status","requested"],y.N,y.z),y.R),$async$ar0)
case 3:v=t.aC(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar0,w)},
asd(){var x=0,w=A.o(y.D),v,u,t
var $async$asd=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.bh("subscription_payments").eT("*, profiles!subscription_payments_owner_id_fkey(full_name, phone)").bF("status","submitted").dO("created_at",!0),$async$asd)
case 3:v=t.aC(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$asd,w)},
aqS(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqS=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_payments",A.I(["p_days",d],y.N,y.z),y.R),$async$aqS)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqS,w)},
aqR(){var x=0,w=A.o(y.h),v,u,t
var $async$aqR=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fo("admin_namstay_bank",y.z),$async$aqR)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqR,w)},
ar_(){var x=0,w=A.o(y.h),v,u,t
var $async$ar_=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fo("admin_support_counts",y.z),$async$ar_)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar_,w)},
aro(d,e,f){var x=0,w=A.o(y.D),v,u,t,s,r,q
var $async$aro=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:r=$.N().b
r===$&&A.a()
u=r.bh("audit_log").eT("id,at,actor,actor_name,actor_role,tbl,action,record_id,place_id,summary,changes")
if(f!=null)u=u.bF("tbl",f)
r=C.p.ai(e)
if(r.length!==0){t=A.bb("[,()%]",!0,!1)
s=A.c4(r,t," ")
u=A.ii(u.fa(u.fe("or","("+("summary.ilike.%"+s+"%,actor_name.ilike.%"+s+"%")+")")),u.$ti.c)}q=A
x=3
return A.d((d!=null?A.ii(u.fa(u.fe("at","lt."+d.lx().ml())),u.$ti.c):u).dO("at",!1).r1(100),$async$aro)
case 3:v=q.aC(h,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aro,w)},
aqY(){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqY=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=y.z
x=3
return A.d(s.fo("admin_stats",u),$async$aqY)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqY,w)},
aqV(d,e){var x=0,w=A.o(y.D),v,u,t
var $async$aqV=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.a_("admin_places",A.I(["p_status",d,"p_search",e],y.N,y.z),y.R),$async$aqV)
case 3:v=t.aC(g,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqV,w)},
aqK(d,e,f,g){var x=0,w=A.o(y.N),v,u,t,s
var $async$aqK=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.a_("admin_create_place",A.I(["p_owner_phone",d,"p_name",e,"p_town",f,"p_kind",g],y.N,u),u),$async$aqK)
case 3:v=s.aF(i)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqK,w)},
aqW(){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqW=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.N().b
s===$&&A.a()
u=y.z
x=3
return A.d(s.fo("admin_revenue",u),$async$aqW)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqW,w)},
bWa(d,e,f){var x=$.N().b
x===$&&A.a()
return x.a_("set_admin",A.I(["p_phone",d,"p_make",e,"p_rights",f],y.N,y.z),y.H)},
arn(d){var x=0,w=A.o(y.N),v,u,t,s
var $async$arn=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.a_("helpdesk_reset_code",A.I(["p_user",d],y.N,u),u),$async$arn)
case 3:v=s.aF(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arn,w)},
a0m(d){var x=0,w=A.o(y.u),v,u,t,s
var $async$a0m=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.a_("admin_user_email",A.I(["p_user",d],y.N,u),u),$async$a0m)
case 3:v=s.bP(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0m,w)},
a0n(d){var x=0,w=A.o(y.D),v,u,t
var $async$a0n=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.N().b
u===$&&A.a()
t=A
x=3
return A.d(u.bh("profiles").eT("id, full_name, phone, phone_country, role, is_superadmin, admin_rights, created_at").bF("role",d).dO("created_at",!1).r1(500),$async$a0n)
case 3:v=t.aC(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0n,w)},
aZ3(d,e,f){var x=0,w=A.o(y.S),v,u,t,s
var $async$aZ3=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:t=$.N().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.a_("push_app_update",A.I(["p_build",d,"p_required",f,"p_note",e],y.N,u),u),$async$aZ3)
case 3:u=s.hG(h)
t=u==null?null:C.n.u(u)
v=t==null?0:t
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aZ3,w)}},D,K,I,R,M,O,H,E,S,G,F,T,U,L,P,N,V,Q
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[25]
K=c[23]
I=c[30]
R=c[36]
M=c[21]
O=c[22]
H=c[13]
E=c[26]
S=c[27]
G=c[28]
F=c[32]
T=c[29]
U=c[31]
L=c[18]
P=c[33]
N=c[34]
V=c[35]
Q=c[11]
B.a1V.prototype={
t(d){var x=null
return A.aNs(!1,x,C.h5,x,x,x,x,C.a2,x,x,x,x,x,x,x,x,x,x,!0,D.c5l,x,x,x,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,!1,x,x)}}
B.NE.prototype={
S(){return new B.afx(new A.bK())}}
B.afx.prototype={
gIE(){var x,w=new A.am(Date.now(),0,!1),v=A.ax(A.ah(w),A.an(w),A.b7(w),0,0,0,0),u=A.ax(A.ah(v),A.an(v),A.b7(v)-(A.mN(v)-1),0,0,0,0)
switch(this.d){case"today":x=new A.hP(v,v,y.T)
break
case"last_week":x=new A.hP(A.ax(A.ah(u),A.an(u),A.b7(u)-7,0,0,0,0),A.ax(A.ah(u),A.an(u),A.b7(u)-1,0,0,0,0),y.T)
break
case"month":x=new A.hP(A.ax(A.ah(v),A.an(v),1,0,0,0,0),A.ax(A.ah(v),A.an(v)+1,0,0,0,0,0),y.T)
break
case"last_month":x=new A.hP(A.ax(A.ah(v),A.an(v)-1,1,0,0,0,0),A.ax(A.ah(v),A.an(v),0,0,0,0,0),y.T)
break
case"own":x=this.w
if(x==null)x=new A.hP(v,v,y.T)
break
default:x=new A.hP(u,A.ax(A.ah(u),A.an(u),A.b7(u)+6,0,0,0,0),y.T)
break}return x},
Rp(d){return this.C(new B.bd_(this,d))},
KM(){var x=0,w=A.o(y.H),v=this,u,t,s,r,q
var $async$KM=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:r=new A.am(Date.now(),0,!1)
q=v.c
q.toString
u=A.ax(A.ah(r)-1,A.an(r),1,0,0,0,0)
t=A.ax(A.ah(r)+1,A.an(r),1,0,0,0,0)
x=2
return A.d(A.Ks(q,u,null,v.gIE(),t,null),$async$KM)
case 2:s=e
if(s!=null&&v.c!=null)v.Rp(new B.bcZ(v,s))
return A.m(null,w)}})
return A.n($async$KM,w)},
Jj(d){return this.aAu(d)},
aAu(d){var x=0,w=A.o(y.H),v=this,u,t
var $async$Jj=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=v.gIE()
t=v.c
t.toString
x=2
return A.d(A.ae(t,new B.bcY(d,u),null),$async$Jj)
case 2:return A.m(null,w)}})
return A.n($async$Jj,w)},
t(d){var x=this,w=x.gIE()
return new A.bj(new B.bdf(x,w),new B.bdg(x,w),C.bK,x.x,y.w)},
auE(d,e){var x,w,v,u,t,s,r,q,p,o,n="commission",m=null,l="paid_nad",k=!0
if(!J.e(e.h(0,"client_type"),n)){x=e.h(0,n)
if(C.n.u(A.ac(x==null?0:x))<=0){x=e.h(0,l)
x=C.n.u(A.ac(x==null?0:x))>0
k=x}}w=this.gIE()
x=y.p
v=A.b([A.aP(A.j(A.f(e.h(0,"guesthouse")),m,m,m,m,C.bM,m,m,m),1)],x)
if(J.e(e.h(0,"blocked"),!0))v.push(D.bSd)
v.push(D.afe)
v=A.ao(v,C.A,C.t,C.u,0,m)
u=e.h(0,"town")
u=A.f(u==null?"":u)
t=e.h(0,"owner_name")
u=A.j(u+" \xb7 "+A.f(t==null?"":t)+" \xb7 "+B.bTy(e),m,m,m,m,C.ax,m,m,m)
t=e.h(0,"booked")
t=C.n.u(A.ac(t==null?0:t))
s=e.h(0,"stayed")
s=C.n.u(A.ac(s==null?0:s))
r=e.h(0,"stayed_paid")
t=A.b([new B.m8(""+t,"Booked",C.bh,m),new B.m8(""+s,"Stayed",C.bh,m),new B.m8(""+C.n.u(A.ac(r==null?0:r)),"Paid in full",C.bh,m)],x)
if(k)t.push(new B.m8(A.aN(e.h(0,n)),"Commission",C.V,m))
t=A.bH(C.ac,t,C.ad,8,18)
s=e.h(0,"waiting")
s=C.n.u(A.ac(s==null?0:s))
r=e.h(0,"coming")
r=C.n.u(A.ac(r==null?0:r))
q=e.h(0,"inside")
q=C.n.u(A.ac(q==null?0:q))
p=e.h(0,"not_come")
p=C.n.u(A.ac(p==null?0:p))
o=e.h(0,"walkins")
x=A.b([v,u,C.S,t,C.aA,A.j(C.i.aK(A.b([""+s+" waiting for payment",""+r+" paid, coming",""+q+" inside now",""+p+" did not come / cancelled",""+C.n.u(A.ac(o==null?0:o))+" walk-ins"],y.s)," \xb7 "),m,m,m,m,C.d8,m,m,m)],x)
if(k)x.push(A.j("Guests paid "+A.aN(e.h(0,l))+" \xb7 to invoice "+A.aN(e.h(0,"to_invoice"))+" \xb7 invoiced "+A.aN(e.h(0,"invoiced")),m,m,m,m,C.AJ,m,m,m))
return A.aW(A.dD(!1,m,!0,new A.J(C.av,A.P(x,C.Z,C.t,C.u,0,C.y),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new B.bd1(this,d,e,w),m,m,m,m,m,m,m),C.bG,m,C.b1,m)}}
B.m8.prototype={
t(d){var x=null
return A.P(A.b([A.j(this.c,x,x,x,x,A.cK(x,x,this.e,x,x,x,x,x,x,x,x,18,x,x,C.al,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),new A.p(this.d,C.dH,x,x,x,x)],y.p),C.Z,C.t,C.a4,0,C.y)}}
B.EZ.prototype={
t(d){var x=null
return A.bz(A.bM(x,x,x,x,x,x,x,x,x,A.j(A.f(this.c.h(0,"guesthouse")),x,x,x,x,x,x,x,x),x,x),x,new A.bj(new B.aCn(this),new B.aCo(this),C.bK,x,y.w),x,x)}}
B.ahy.prototype={
t(d){return new A.bj(new B.bn9(),new B.bna(),C.bK,null,y.e)}}
B.Oz.prototype={
S(){return new B.VF()}}
B.VF.prototype={
aj(){var x=this
x.aB()
x.C8()
x.f=A.SD(C.DW,new B.bg2(x))},
m(){var x=this.f
if(x!=null)x.aQ()
this.av()},
C8(){var x=0,w=A.o(y.H),v=1,u=[],t=this,s,r,q,p
var $async$C8=A.k(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.d(B.aqC(),$async$C8)
case 6:s=e
if(t.c!=null)t.C(new B.bfW(t,s))
v=1
x=5
break
case 3:v=2
p=u.pop()
r=A.aj(p)
if(t.c!=null)t.C(new B.bfX(t,r))
x=5
break
case 2:x=1
break
case 5:return A.m(null,w)
case 1:return A.l(u.at(-1),w)}})
return A.n($async$C8,w)},
a8x(d){var x=this.d,w=null
if(x==null)x=w
else{x=x.h(0,"groups")
if(x==null)x=w
else{x=J.w(x,d)
x=x==null?null:J.w(x,this.r)}}return A.ap(x==null?0:x)},
aQ1(){var x,w=this.d
w=w==null?null:w.h(0,"online")
if(w==null)w=C.aL
x=A.aC(w,!0,y.P)
w=this.c
w.toString
A.dS(new B.bfY(x),w,!1,!0,y.H)},
t(d){var x=this,w=null,v=C.i.dz(D.M6,0,new B.bg_(x)),u=x.e==null,t=u?C.ak:C.aT,s=A.co(99),r=A.bg(E.wG,u?C.hH:C.aD,w,9),q=u?"LIVE":"Retrying",p=y.p
s=A.ao(A.b([D.abv,A.cS(w,A.ao(A.b([r,C.la,A.j(q,w,w,w,w,A.cK(w,w,u?C.V:C.aD,w,w,w,w,w,w,w,w,11,w,w,C.dg,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],p),C.A,C.t,C.a4,0,w),C.a2,w,w,new A.cx(t,w,w,s,w,w,C.aV),w,w,w,S.Ej,w,w,w)],p),C.A,C.t,C.u,0,w)
t=A.b([],p)
for(u=D.bmb.gct(),u=u.gN(u);u.p();){r=u.gF()
t.push(A.cR(w,A.j(r.b,w,w,w,w,w,w,w,w),w,new B.bg0(x,r),x.r===r.a,w,w))}u=A.b([s,C.S,A.bH(C.ac,t,C.ad,0,6),C.ai],p)
if(x.d==null&&x.e==null)u.push(C.GP)
if(x.d==null&&x.e!=null){t=x.e
t.toString
u.push(A.j(A.fv(t),w,w,w,w,C.tu,w,w,w))}t=x.d
if(t!=null){s=A.j(""+v,w,w,w,w,D.cfu,w,w,w)
r=x.r
if(r==="now")r="people active in the last 5 minutes"
else if(r==="today")r="people used the app today"
else r=r==="week"?"people used the app in the last 7 days":"accounts in total"
C.i.H(u,A.b([s,A.j(r,w,w,w,w,C.a9,w,w,w),C.ai,A.rw(new B.bg1(x)),C.aA,A.ao(A.b([A.aP(A.j("Updates every 15 seconds \xb7 "+A.ci(t.h(0,"at")),w,w,w,w,C.dH,w,w,w),1),A.b1(D.c7p,w,w,x.gaQ0(),w,w)],p),C.A,C.t,C.u,0,w)],p))}return A.aW(new A.J(C.ca,A.P(u,C.Z,C.t,C.u,0,C.y),w),w,w,w,w)}}
B.Ww.prototype={
S(){return new B.ahJ(new A.bK())}}
B.ahJ.prototype={
nB(){return this.C(new B.bpO(this))},
DC(d){return this.aJM(d)},
aJM(d){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$DC=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=A.f(d.h(0,"owner_name"))
s=A.f(d.h(0,"name"))
r=new A.ag(new A.bh("Hello "+t+", travellers can only find and book complete guesthouses. Please finish "+s+": it takes about 10 minutes and the app guides you step by step.",C.aB,C.an),$.a3())
t=u.c
t.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.bpM(r),t,null,!0,!0,y.y),$async$DC)
case 3:if(f!==!0||u.c==null){x=1
break}t=u.c
t.toString
x=4
return A.d(A.ae(t,new B.bpN(d,r),"Sent to the owner"),$async$DC)
case 4:case 1:return A.m(v,w)}})
return A.n($async$DC,w)},
Cp(d){return this.awr(d)},
awr(d){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$Cp=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:s=new A.ag(C.a7,$.a3())
r=u.c
r.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.bpE(d,s),r,null,!0,!0,y.y),$async$Cp)
case 3:if(f!==!0||u.c==null){x=1
break}t=A.nm(C.i.gZ(C.ec),s.a.a)
if(t==null){r=u.c
r.toString
A.bo(r,"Type a real phone number",!0)
x=1
break}r=u.c
r.toString
x=4
return A.d(A.ae(r,new B.bpF(d,t),"Owner changed"),$async$Cp)
case 4:if(f)u.nB()
case 1:return A.m(v,w)}})
return A.n($async$Cp,w)},
C6(d){return this.az6(d)},
az6(d){var x=0,w=A.o(y.H),v,u=this,t,s
var $async$C6=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=new A.ag(C.a7,$.a3())
s=u.c
s.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.bpI(d,t),s,null,!0,!0,y.y),$async$C6)
case 3:if(f!==!0||u.c==null){x=1
break}s=u.c
s.toString
x=4
return A.d(A.ae(s,new B.bpJ(d,t),"Guesthouse deleted"),$async$C6)
case 4:if(f)u.nB()
case 1:return A.m(v,w)}})
return A.n($async$C6,w)},
t(d){var x,w,v,u=this,t=null,s=A.bg(C.fc,t,t,t),r=y.p
s=A.ao(A.b([A.aP(A.aq(t,C.O,!1,t,!0,C.D,t,A.at(),t,t,t,t,t,t,2,A.ar(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.C("Search name, town, owner or phone"),t,t,t,t,t,t,t,t,t,!0,!0,!1,t,s,t,t,t,t,t,t,t,t,t,t,t,t),C.C,!0,t,!0,t,!1,t,C.Q,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,new B.bq4(u),t,!1,t,t,!1,t,!0,t,C.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.P,t,t,t,t),1)],r),C.A,C.t,C.u,0,t)
x=A.b([],r)
for(w=0;w<5;++w){v=D.aiv[w]
x.push(new A.J(C.fA,A.cR(t,A.j(v.b,t,t,t,t,t,t,t,t),t,new B.bq5(u,v),u.d===v.a,t,t),t))}return A.bc(A.b([s,C.ai,A.cJ(A.bc(x,t,t,t,C.bq,!1),40,t),C.ai,A.cb(D.FV,D.ZH,new B.bq6(u,d),t),C.ai,new A.bj(new B.bq7(u),new B.bq8(u),C.bK,u.f,y.w)],r),t,C.aK,t,C.R,!1)}}
B.n5.prototype={
t(d){var x=this,w=null,v=x.f
v=A.f3(w,w,w,w,w,w,w,w,w,v==null?C.bh:v,w,C.YH,C.en,w,w,w,w,w,w,w)
return A.cb(A.bg(x.c,w,w,18),A.j(x.d,w,w,w,w,w,w,w,w),x.e,v)}}
B.Wn.prototype={
S(){return new B.Wo(new A.bK())}}
B.Wo.prototype={
IC(){var x=0,w=A.o(y.H),v=this,u
var $async$IC=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(B.a_k(u,null,C.O),$async$IC)
case 2:if(v.c!=null)v.C(new B.bo3(v))
return A.m(null,w)}})
return A.n($async$IC,w)},
t(d){var x,w,v,u=this,t=null,s=$.de,r=(s==null?t:s.f)===!0
s=y.p
x=A.b([],s)
for(w=0;w<4;++w){v=D.b3p[w]
x.push(new A.J(C.fA,A.cR(t,A.j(v.b,t,t,t,t,t,t,t,t),t,new B.bo9(u,v),u.d===v.a,t,t),t))}s=A.b([A.cJ(A.bc(x,t,t,t,C.bq,!1),40,t),C.ai],s)
if(u.d==="admin"&&r)s.push(A.cW(C.ma,D.c0D,u.gaud(),t))
if(u.d==="admin"&&!r)s.push(D.c7x)
if(u.d!=="admin")s.push(D.c9c)
s.push(C.ai)
s.push(new A.bj(new B.boa(u),new B.bob(u,r),C.bK,u.e,y.w))
return A.bc(s,t,C.aK,t,C.R,!1)}}
B.xR.prototype={
t(d){var x,w,v=null,u="subscriptions",t=$.de
t=t==null?v:t.kt("helpdesk")
x=A.b([D.bVR,D.bVx,D.bVJ],y.B)
w=$.de
if((w==null?v:w.kt(u))===!0)x.push(D.bVC)
w=$.de
if((w==null?v:w.kt(u))===!0)x.push(D.bVW)
w=$.de
if((w==null?v:w.kt(u))===!0)x.push(D.bVV)
x.push(D.bW_)
if(t===!0)x.push(D.bWb)
t=$.de
if((t==null?v:t.kt("security"))===!0)x.push(D.bVX)
x.push(D.bVO)
x.push(D.bVH)
return A.uH(new A.el(new B.apS(x),v),0,x.length)}}
B.ac1.prototype={
t(d){var x=A.Ms(d)
x.toString
return A.iK(x,new B.b0N(this,x),null)}}
B.aku.prototype={
t(d){var x=null,w=y.p,v=A.b([],w),u=$.de
if((u==null?x:u.f)===!0)C.i.H(v,A.b([A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,D.ag2,x,x,x,x,x,new B.bxd(d),!1,x,x,x,x,x,D.c3H,x,D.c2D,x,C.bz,x),x,C.ak,x,x),C.S],w))
v.push(A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,C.agh,x,x,x,x,x,new B.bxe(d),!1,x,x,x,x,x,D.c6l,x,D.cax,x,C.bz,x),x,x,x,x))
v.push(C.S)
v.push(A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,C.Gh,x,x,x,x,x,new B.bxf(d),!1,x,x,x,x,x,D.c3F,x,D.c7r,x,C.bz,x),x,x,x,x))
v.push(C.S)
w=$.de
if((w==null?x:w.kt("towns"))===!0)v.push(A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,D.agp,x,x,x,x,x,new B.bxg(d),!1,x,x,x,x,x,D.c7d,x,D.c9h,x,C.bz,x),x,x,x,x))
v.push(C.S)
v.push(A.aW(A.aJ(!1,x,x,x,!0,x,x,x,!0,x,D.Gm,x,x,x,x,x,new B.bxh(d),!1,x,x,x,x,x,D.c1G,x,D.c65,x,C.bz,x),x,x,x,x))
v.push(C.S)
v.push(D.a5e)
return A.bc(v,x,C.aK,x,C.R,!1)}}
B.h3.prototype={
t(d){var x=null
return A.aW(A.dD(!1,x,!0,A.P(A.b([new A.J(D.aal,O.uW(A.j(this.c,x,x,x,x,C.a_z,x,x,x),C.h4),x),A.j(this.d,x,x,x,x,C.ax,C.aY,x,x)],y.p),C.A,C.cH,C.u,0,C.y),x,!0,x,x,x,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x),C.bG,x,x,x)}}
B.ub.prototype={
t(d){var x=null
return A.bz(A.bM(x,x,x,x,x,x,x,x,x,A.j(this.d,x,x,x,x,x,x,x,x),x,x),x,new A.bj(new B.apV(this),new B.apW(this),C.bK,x,y.w),x,x)}}
B.BQ.prototype={
S(){return new B.am0(new A.bK())}}
B.am0.prototype={
C7(d){return this.azX(d)},
azX(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$C7=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:q=d.h(0,"about")
if(q==null)q=""
t=$.a3()
s=new A.ag(new A.bh(q,C.aB,C.an),t)
q=d.h(0,"sights")
if(q==null)q=""
r=new A.ag(new A.bh(q,C.aB,C.an),t)
q=u.c
q.toString
x=3
return A.d(A.dS(new B.bCS(d,s,r),q,!0,null,y.y),$async$C7)
case 3:if(f!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.d(A.ae(q,new B.bCT(d,new B.bCR(),s,r),"Saved"),$async$C7)
case 4:if(f)u.C(new B.bCU(u))
case 1:return A.m(v,w)}})
return A.n($async$C7,w)},
t(d){var x=null
return A.bz(A.bM(x,x,x,x,x,x,x,x,x,D.c62,x,x),x,new A.bj(A.cnP(),new B.bCW(this),C.bK,this.d,y.w),x,x)}}
B.KJ.prototype={
S(){return new B.Th(new A.bK())}}
B.Th.prototype={
nB(){return this.C(new B.b_N(this))},
kP(d){return this.C(new B.b_W(this,d))},
aQu(d){var x
if(J.e(d.h(0,"paused"),!0))return D.bRF
x=d.h(0,"waiting")
if(J.dA(x==null?0:x,0)||J.e(d.h(0,"on_temp"),!0))return D.bSe
if(J.e(d.h(0,"in_trial"),!0))return D.bS9
return D.bS5},
aQw(d){var x="covered_until"
if(J.e(d.h(0,"in_trial"),!0))return"Free month until "+A.as(d.h(0,"trial_ends"))+" \xb7 first payment on "+A.as(d.h(0,x))
if(J.e(d.h(0,"paused"),!0))return"Blocked since "+A.as(d.h(0,x))+" \xb7 not paid"
if(J.e(d.h(0,"on_temp"),!0))return"Proof sent \xb7 open while we check (72 hours)"
return"Open until "+A.as(d.h(0,x))+" \xb7 next payment on "+A.as(d.h(0,x))},
yY(d){return this.aPG(d)},
aPG(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p
var $async$yY=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:p=d==null?null:C.o.j(d)
if(p==null)p=""
t=$.a3()
s=u.c
s.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.b_U(new A.ag(new A.bh(p,C.aB,C.an),t)),s,null,!0,!0,y.N),$async$yY)
case 3:r=f
if(r==null||u.c==null){x=1
break}p=A.bb("\\D",!0,!1)
q=A.dm(A.c4(r,p,""),null)
p=u.c
p.toString
x=4
return A.d(A.ae(p,new B.b_V(q),"Fee saved"),$async$yY)
case 4:if(f)u.nB()
case 1:return A.m(v,w)}})
return A.n($async$yY,w)},
Ep(d,e){return this.aRL(d,e)},
aRL(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Ep=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:o={}
n=e==null?null:C.o.j(e)
if(n==null)n=""
t=$.a3()
s=new A.ag(new A.bh(n,C.aB,C.an),t)
r=new A.ag(C.a7,t)
q=new A.ag(C.a7,t)
o.a="eft"
n=u.c
n.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.b08(o,d,s,q,r),n,null,!0,!0,y.y),$async$Ep)
case 3:if(g!==!0||u.c==null){x=1
break}n=s.a.a
t=A.bb("\\D",!0,!1)
p=A.dm(A.c4(n,t,""),null)
if(p==null||p<=0){o=u.c
o.toString
A.bo(o,"Type the amount received",!0)
x=1
break}if(C.p.ai(q.a.a).length<3){o=u.c
o.toString
A.bo(o,"Type the reference or receipt number",!0)
x=1
break}n=u.c
n.toString
x=4
return A.d(A.ae(n,new B.b09(o,d,p,r,q),"Unblocked. The owner was told."),$async$Ep)
case 4:if(g)u.nB()
case 1:return A.m(v,w)}})
return A.n($async$Ep,w)},
zb(d,e){return this.aRC(d,e)},
aRC(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$zb=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:r={}
r.a=A.ap(d.h(0,"days"))
t=new A.ag(C.a7,$.a3())
s=u.c
s.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.b01(r,e,d,t),s,null,!0,!0,y.y),$async$zb)
case 3:if(g!==!0||u.c==null){x=1
break}s=u.c
s.toString
x=4
return A.d(A.ae(s,new B.b02(r,d,e,t),"Owner told"),$async$zb)
case 4:if(g)u.nB()
case 1:return A.m(v,w)}})
return A.n($async$zb,w)},
q3(d,e){return this.ayj(d,e)},
ayj(d,e){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$q3=A.k(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:j={}
j.a=j.b=null
x=e?3:4
break
case 3:q=d.h(0,"bank_ref")
if(q==null)q=""
p=new A.ag(new A.bh(q,C.aB,C.an),$.a3())
q=s.c
q.toString
x=5
return A.d(A.c3(null,null,!0,null,new B.b_G(d,p),q,null,!0,!0,y.y),$async$q3)
case 5:if(g!==!0){x=1
break}o=C.p.ai(p.a.a)
j.a=o
if(o.length<3){j=s.c
if(j!=null)A.bo(j,"Type the bank or proof reference",!0)
x=1
break}case 4:q=!e
x=q?6:7
break
case 6:p=new A.ag(new A.bh("Payment not found. Please check and send the proof again.",C.aB,C.an),$.a3())
n=s.c
n.toString
x=8
return A.d(A.c3(null,null,!0,null,new B.b_H(p),n,null,!0,!0,y.y),$async$q3)
case 8:if(g!==!0){x=1
break}j.b=p.a.a
case 7:n=s.c
if(n==null){x=1
break}m=e?"Confirmed: owner open to the end of next month":"Saved: account stays closed"
x=11
return A.d(A.ae(n,new B.b_I(j,d,e),m),$async$q3)
case 11:x=g?9:10
break
case 9:s.nB()
x=q&&s.c!=null?12:13
break
case 12:r=null
u=15
x=18
return A.d(B.a0m(d.h(0,"owner_id")),$async$q3)
case 18:r=g
u=2
x=17
break
case 15:u=14
i=t.pop()
x=17
break
case 14:x=2
break
case 17:q=s.c
if(q==null){x=1
break}n=d.h(0,"profiles")
n=n==null?null:J.w(n,"full_name")
if(n==null)n="The owner"
m=d.h(0,"profiles")
m=m==null?null:J.w(m,"phone")
k=r
j=j.b
if(C.p.ai(j==null?"":j).length===0)j="payment not found"
else{j.toString
j=C.p.ai(j)}x=19
return A.d(B.cqk(q,n,m,k,j),$async$q3)
case 19:case 13:case 10:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$q3,w)},
a2B(d,e,f,g){var x=null,w=y.p
w=A.b([A.ao(A.b([A.bg(e,C.W,x,18),C.cv,A.j(d,x,x,x,x,C.ey,x,x,x)],w),C.A,C.t,C.u,0,x)],w)
if(g!=null)w.push(A.j(g,x,x,x,x,C.ax,x,x,x))
w.push(C.aA)
w.push(M.EX(1.45,f,8,8,180,C.ef,!0))
return new A.J(D.a9p,A.P(w,C.aa,C.t,C.u,0,C.y),x)},
a2A(d,e,f){return this.a2B(d,e,f,null)},
E8(d,e){return this.aPC(d,e)},
aPC(d,e){var x=0,w=A.o(y.H),v=this,u,t,s,r,q
var $async$E8=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:r=e.h(0,"default_pct")
r=A.f(r==null?10:r)
u=new A.ag(new A.bh(r,C.aB,C.an),$.a3())
x=2
return A.d(A.c3(null,null,!0,null,new B.b_Q(u),d,null,!0,!0,y.y),$async$E8)
case 2:t=g
r=u.a.a
s=L.u1(A.c4(r,",","."))
q=t===!0
if(q){x=3
break}else g=q
x=4
break
case 3:q=s!=null
if(q){x=5
break}else g=q
x=6
break
case 5:q=d.e!=null
if(q){x=7
break}else g=q
x=8
break
case 7:x=9
return A.d(A.ae(d,new B.b_R(s),"Saved"),$async$E8)
case 9:case 8:case 6:case 4:if(g)v.nB()
return A.m(null,w)}})
return A.n($async$E8,w)},
a8Z(d,e){var x=y.H
return A.dS(new B.b_L(this,e,d),d,!0,null,x).bo(new B.b_M(this),x)},
t(d){var x=this,w=null
x.a.toString
return A.bz(w,w,new A.bj(new B.b0L(x),new B.b0M(x),C.bK,x.d,y.Q),w,w)}}
B.Id.prototype={
t(d){var x=null,w=A.f3(x,x,x,x,x,x,x,x,x,x,x,D.bZX,C.Ec,x,x,x,x,x,x,x)
return A.cb(A.bg(this.c,x,x,18),A.j(this.d,x,x,x,x,x,x,x,x),this.e,w)}}
B.NH.prototype={
S(){return new B.afy(new A.bK())}}
B.afy.prototype={
t(d){return new A.bj(new B.bdp(this),new B.bdq(this),D.b5Z,this.e,y.g)}}
B.NJ.prototype={
S(){var x=A.b([],y.t)
return new B.afC(x,new A.ag(C.a7,$.a3()))}}
B.afC.prototype={
aj(){this.aB()
this.vj(!0)},
vj(d){return this.aIB(d)},
aHd(){return this.vj(!1)},
aIB(d){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$vj=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.C(new B.bdB(r,d))
u=4
o=r.d
n=r.e
m=r.f
x=7
return A.d(B.aro(m.length===0?null:A.bL(C.i.gaD(m).h(0,"at")),n,o),$async$vj)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.C(new B.bdC(r,q))
s.push(6)
x=5
break
case 4:u=3
k=t.pop()
p=A.aj(k)
if(r.c!=null)r.C(new B.bdD(r,p))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.C(new B.bdE(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$vj,w)},
aHc(d){var x=d.h(0,"changes"),w=this.c
w.toString
A.dS(new B.bdA(this,d,x),w,!0,null,y.H)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m="action",l="actor_role",k=A.aP(A.aq(n,C.O,!1,n,!0,C.D,n,A.at(),o.y,n,n,n,n,n,2,A.ar(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.C("Search name or guesthouse"),n,n,n,n,n,n,n,n,n,!0,!0,!1,n,A.bg(C.fc,n,n,n),n,n,n,n,n,n,n,n,n,n,n,n),C.C,!0,n,!0,n,!1,n,C.Q,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new B.bdF(o),n,!1,n,n,!1,n,!0,n,C.L,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.I,n,C.P,n,C.a_i,n,n),1),j=o.d,i=A.b([],y.b)
for(x=D.bmv.gct(),x=x.gN(x),w=y.d;x.p();){v=x.gF()
i.push(new A.eI(v.a,A.j(v.b,n,n,n,n,n,n,n,n),C.cG,n,w))}x=y.p
x=A.b([D.caG,C.S,A.ao(A.b([k,C.bs,new A.uL(i,j,n,n,new B.bdG(o),n,n,8,n,n,n,n,24,!1,!1,48,n,n,!1,n,n,n,n,C.cG,n,!0,n,n,n,!1,n,y.O)],x),C.A,C.t,C.u,0,n),C.S],x)
k=o.x
if(k!=null)x.push(A.j(A.fv(k),n,n,n,n,C.tu,n,n,n))
k=o.f
if(k.length===0&&!o.r)x.push(G.El)
for(j=k.length,i=y.f,u=0;u<k.length;k.length===j||(0,A.G)(k),++u){t=k[u]
if(J.e(t.h(0,m),"delete"))w=C.m2
else w=J.e(t.h(0,m),"insert")?D.aci:C.x6
w=A.bg(w,J.e(t.h(0,m),"delete")?C.a_:C.W,n,n)
v=t.h(0,"summary")
v=A.j(v==null?"":v,n,n,n,n,C.aH,n,n,n)
s=t.h(0,"actor_name")
s=A.f(s==null?"":s)
r=t.h(0,l)==null?"":" ("+A.f(t.h(0,l))+")"
q=t.h(0,m)
p=D.Sc.h(0,q)
q=p==null?q:p
if(J.e(t.h(0,m),"update")&&i.b(t.h(0,"changes"))){p=i.a(t.h(0,"changes")).gcW()
p=": "+p.aK(p,", ")}else p=""
x.push(new A.c1(n,n,n,C.eH,A.aJ(!1,n,!0,n,!0,n,n,n,!0,n,w,n,n,n,n,n,new B.bdH(o,t),!1,n,n,n,n,n,A.j(s+r+" \xb7 "+q+p+" \xb7 "+A.ci(t.h(0,"at")),n,n,n,n,n,n,n,n),n,v,n,n,n),n))}if(o.r)x.push(C.rD)
if(!o.r&&!o.w&&k.length!==0)x.push(A.fc(G.ZY,new B.bdI(o),n))
return A.bc(x,n,C.aK,n,C.R,!1)}}
B.yA.prototype={
S(){return new B.adh()}}
B.adh.prototype={
gUj(){return A.ax(A.ah(new A.am(Date.now(),0,!1)),A.an(new A.am(Date.now(),0,!1))-this.d,1,0,0,0,0)},
t(d){var x=null
return A.bz(A.bM(D.ail,x,x,x,x,x,x,x,x,D.c6f,x,x),x,new A.bj(new B.b67(this),new B.b68(this),C.bK,new A.dl(this.d,y.a),y.w),x,x)}}
B.xS.prototype={
t(d){var x=null,w=this.c
if(w==null)w="Agreements"
else{w=D.yO.h(0,w)
w.toString}return A.bz(A.bM(D.bds,x,x,x,x,x,x,x,x,A.j(w,x,x,x,x,x,x,x,x),x,x),x,new A.bj(B.cnE(),new B.aq_(this),C.bK,x,y.w),x,x)}}
B.SS.prototype={
S(){return new B.amB(new A.bK())}}
B.amB.prototype={
a8w(){return this.C(new B.bEN(this))},
E_(d){return this.aNL(d)},
aNL(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n
var $async$E_=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:s=A.f(d.h(0,"guest_name"))
r=A.f(d.h(0,"guesthouse"))
q=A.f(d.h(0,"booking_ref"))
p=A.aN(d.h(0,"owed"))
o=A.as(d.h(0,"due_at"))
n=new A.ag(new A.bh("Hello "+s+", you stayed at "+r+" (booking "+q+") and still owe "+p+". Please pay the guesthouse by "+o+". If it is not paid, your name goes on the NamStay unpaid list. NamStay",C.aB,C.an),$.a3())
s=u.c
s.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.bES(d,n),s,null,!0,!0,y.N),$async$E_)
case 3:t=f
if(t==null||u.c==null){x=1
break}if(t==="wa")A.no(d.h(0,"guest_phone"),n.a.a)
if(t==="sms")A.bUm(d.h(0,"guest_phone"),n.a.a)
s=u.c
s.toString
x=4
return A.d(A.ae(s,new B.bET(d,n),"Reminder recorded"),$async$E_)
case 4:if(f)u.a8w()
case 1:return A.m(v,w)}})
return A.n($async$E_,w)},
t(d){var x,w,v=this,u=null,t=y.p,s=A.ao(A.b([D.abo,D.ah8],t),C.A,C.t,C.u,0,u),r=A.b([],t)
for(x=0;x<4;++x){w=D.b1p[x]
r.push(A.cR(u,A.j(w.b,u,u,u,u,u,u,u,u),u,new B.bF2(v,w),v.d===w.a,u,u))}return A.P(A.b([s,A.bH(C.ac,r,C.ad,0,6),new A.bj(new B.bF3(v),new B.bF4(v),C.bK,v.e,y.w)],t),C.aa,C.t,C.u,0,C.y)}}
B.OY.prototype={
S(){return new B.W2(new A.bK())}}
B.W2.prototype={
Ul(d,e,f){return this.C(new B.ble(this,d,f,e))},
aJq(d){return this.Ul(d,!1,null)},
yz(d,e){return this.Ul(d,!1,e)},
Dx(){return this.C(new B.blf(this))},
ga8y(){var x=new A.am(Date.now(),0,!1)
return A.ax(A.ah(x),A.an(x)-this.r,1,0,0,0,0)},
Kk(d){return""+A.ah(d)+"-"+C.p.cN(C.o.j(A.an(d)),2,"0")},
CU(){return this.aBd()},
aBd(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$CU=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s={}
r=A.ax(A.ah(new A.am(Date.now(),0,!1)),A.an(new A.am(Date.now(),0,!1))-1,1,0,0,0,0)
q=u.c
q.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.bl6(u,r),q,null,!0,!0,y.k),$async$CU)
case 3:t=e
if(t==null||u.c==null){x=1
break}s.a=0
q=u.c
q.toString
x=4
return A.d(A.ae(q,new B.bl7(s,t),null),$async$CU)
case 4:if(e){q=u.c
if(q!=null){s=s.a
A.bo(q,s===0?"No new commission to invoice for "+u.Kk(t)+".":""+s+" invoice(s) made. The owners were told.",!1)}u.Dx()}case 1:return A.m(v,w)}})
return A.n($async$CU,w)},
DG(d){return this.aL6(d)},
aL6(d){var x=0,w=A.o(y.H),v,u=this,t,s
var $async$DG=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=3
return A.d(B.aqE(d.h(0,"owner_id")).dK(new B.blc()),$async$DG)
case 3:t=f
s=u.c
if(s==null){x=1
break}x=4
return A.d(A.dS(new B.bld(u,d,t),s,!0,null,y.H),$async$DG)
case 4:case 1:return A.m(v,w)}})
return A.n($async$DG,w)},
y0(d,e){return this.avj(d,e)},
avj(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$y0=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:s=e?"Invoice "+A.f(d.h(0,"invoice_no"))+" not paid":"Paid in full"
r=new A.ag(new A.bh(s,C.aB,C.an),$.a3())
s=u.c
s.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.bl2(e,d,r),s,null,!0,!0,y.y),$async$y0)
case 3:if(g!==!0||u.c==null){x=1
break}s=u.c
s.toString
t=e?"Blocked \u2014 outstanding payment":"Unblocked"
x=4
return A.d(A.ae(s,new B.bl3(e,d,r),t),$async$y0)
case 4:if(g)u.Dx()
case 1:return A.m(v,w)}})
return A.n($async$y0,w)},
t(d){return new A.bj(new B.blC(this),new B.blD(this),C.bK,this.w,y.Z)}}
B.xj.prototype={
t(d){var x=this,w=null
return A.aW(A.dD(!1,w,!0,new A.J(C.e8,A.P(A.b([O.uW(A.j(x.c,w,w,w,w,A.cK(w,w,x.e,w,w,w,w,w,w,w,w,20,w,w,C.al,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),C.h4),A.j(x.d,w,w,w,w,C.dH,C.aY,w,w)],y.p),C.A,C.cH,C.u,0,C.y),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.bG,w,w,w)}}
B.OZ.prototype={
S(){return new B.ah3(new A.bK())}}
B.ah3.prototype={
a9F(){return this.C(new B.blI(this))},
y5(d){return this.awq(d)},
awq(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p
var $async$y5=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.E)
for(t=["holder","bank","account","branch","type","hint","reason"],s=t.length,r=0;r<s;++r){q=t[r]
p.l(0,q,new A.ag(C.a7,$.a3()))}t=u.c
t.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.blG(d,p),t,null,!0,!0,y.y),$async$y5)
case 3:if(f!==!0||u.c==null){x=1
break}t=u.c
t.toString
x=4
return A.d(A.ae(t,new B.blH(p,d),"Saved. All admins were told; owners see it in 24 hours."),$async$y5)
case 4:if(f)u.a9F()
case 1:return A.m(v,w)}})
return A.n($async$y5,w)},
E1(d){return this.aOi(d)},
aOi(d){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$E1=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=new A.ag(C.a7,$.a3())
t=v.c
t.toString
x=5
return A.d(A.c3(null,null,!0,null,new B.blL(u),t,null,!0,!0,y.y),$async$E1)
case 5:x=f===!0?2:4
break
case 2:t=v.c
s=t!=null
if(s){x=6
break}else f=s
x=7
break
case 6:x=8
return A.d(A.ae(t,new B.blM(d,u),"Revoked"),$async$E1)
case 8:case 7:t=f
x=3
break
case 4:t=!1
case 3:if(t)v.a9F()
return A.m(null,w)}})
return A.n($async$E1,w)},
t(d){return new A.bj(B.cnD(),new B.blQ(this),C.bK,this.d,y.W)}}
B.Re.prototype={
S(){return new B.akb(new A.bK())}}
B.akb.prototype={
t(d){return new A.bj(B.cnF(),new B.bwP(this),C.bK,this.d,y.W)}}
B.M8.prototype={
S(){return new B.adi(new A.bK())}}
B.adi.prototype={
Dx(){return this.C(new B.b6d(this))},
aMO(d){return d.h(0,"fixed")!=null?A.aN(d.h(0,"fixed"))+" per booking":A.f(d.h(0,"pct"))+"% per booking"},
E9(d){return this.aPH(d)},
aPH(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$E9=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:r=new A.ag(new A.bh(A.f(d),C.aB,C.an),$.a3())
q=u.c
q.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.b6g(r),q,null,!0,!0,y.y),$async$E9)
case 3:t=f
q=r.a.a
s=L.u1(A.c4(q,",","."))
if(t!==!0||s==null||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.d(A.ae(q,new B.b6h(s),"General commission saved"),$async$E9)
case 4:if(f)u.Dx()
case 1:return A.m(v,w)}})
return A.n($async$E9,w)},
Ea(d){return this.aPJ(d)},
aPJ(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Ea=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:l={}
l.a=J.e(d.h(0,"source"),"guesthouse")&&d.h(0,"fixed")!=null
t=J.e(d.h(0,"source"),"guesthouse")&&d.h(0,"pct")!=null?A.f(d.h(0,"pct")):""
s=$.a3()
r=new A.ag(new A.bh(t,C.aB,C.an),s)
t=J.e(d.h(0,"source"),"guesthouse")&&d.h(0,"fixed")!=null?A.f(d.h(0,"fixed")):""
q=new A.ag(new A.bh(t,C.aB,C.an),s)
t=d.h(0,"note")
if(t==null)t=""
p=new A.ag(new A.bh(t,C.aB,C.an),s)
t=u.c
t.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.b6o(l,u,d,q,r,p),t,null,!0,!0,y.N),$async$Ea)
case 3:o=f
if(o==null||u.c==null){x=1
break}l.b=l.c=null
if(o==="save")if(l.a){n=A.dm(C.p.ai(q.a.a),null)
l.b=n
if(n==null){l=u.c
l.toString
v=A.bo(l,"Type the amount in N$.",!0)
x=1
break}}else{t=C.p.ai(r.a.a)
m=L.u1(A.c4(t,",","."))
l.c=m
if(m==null){l=u.c
l.toString
v=A.bo(l,"Type the percentage.",!0)
x=1
break}}t=u.c
t.toString
s=o==="clear"?"Own rate removed":"Commission saved. The owner was told."
x=4
return A.d(A.ae(t,new B.b6p(l,d,p),s),$async$Ea)
case 4:if(f)u.Dx()
case 1:return A.m(v,w)}})
return A.n($async$Ea,w)},
aL5(d){var x,w=this.c
w.toString
x=A.aK(new B.b6c(d),!1,null,y.X)
return A.K(w,!1).ak(x)},
t(d){return new A.bj(new B.b6x(),new B.b6y(this),C.bK,this.d,y.V)}}
B.xT.prototype={
S(){return new B.ac3(new A.bK())}}
B.ac3.prototype={
t(d){var x=null
return A.bz(A.bM(D.b4P,x,x,x,x,x,x,x,x,D.c6w,x,x),x,new A.bj(B.cnC(),new B.b15(this),C.bK,this.d,y.W),x,x)}}
B.BE.prototype={
S(){return new B.alw(new A.bK())}}
B.alw.prototype={
t(d){var x=null
return A.bz(A.bM(D.b8K,x,x,x,x,x,x,x,x,D.cao,x,x),x,new A.bj(B.cnO(),new B.bB9(this),C.bK,this.d,y.W),x,x)}}
B.C0.prototype={
S(){return new B.Tg(new A.bK())}}
B.Tg.prototype={
Ry(){return this.C(new B.b_w(this))},
Cf(){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$Cf=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=$.a3()
s=new A.ag(C.a7,t)
r=new A.ag(C.a7,t)
t=u.c
t.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.b_p(s,r),t,null,!0,!0,y.y),$async$Cf)
case 3:if(e!==!0||u.c==null){x=1
break}if(C.p.ai(s.a.a).length<3){t=u.c
t.toString
v=A.bo(t,"Type the reason.",!0)
x=1
break}t=u.c
t.toString
x=4
return A.d(A.ae(t,new B.b_q(u,s,r),"Authorized. You can now change the details (valid 7 days, one change)."),$async$Cf)
case 4:if(e)u.Ry()
case 1:return A.m(v,w)}})
return A.n($async$Cf,w)},
y_(d,e){return this.awp(d,e)},
awp(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$y_=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:r=H.c1a(e)
q=u.c
q.toString
x=3
return A.d(A.c3(null,null,!0,null,new B.b_u(e,r),q,null,!0,!0,y.N),$async$y_)
case 3:t=g
if(t==null||u.c==null){x=1
break}x=t!=="remove"?4:6
break
case 4:s=r.ajx()
if(s!=null){q=u.c
q.toString
v=A.bo(q,s,!0)
x=1
break}x=5
break
case 6:q=u.c
q.toString
x=7
return A.d(A.eP(q,"Remove the bank details?","Guests will not see any bank details for this guesthouse.","Remove"),$async$y_)
case 7:if(!g){x=1
break}case 5:q=u.c
if(q==null){x=1
break}x=8
return A.d(A.ae(q,new B.b_v(d,t,r),"Saved. The owner was told."),$async$y_)
case 8:if(g)u.Ry()
case 1:return A.m(v,w)}})
return A.n($async$y_,w)},
t(d){var x=A.aD(d,null,y.m).w
return A.eO(!0,A.cJ(new A.bj(new B.b_A(this),new B.b_B(this,d),C.bK,this.d,y.W),x.a.b*0.85,null),!0,!1,C.a1,!0,!0)}}
var z=a.updateTypes(["aa<u<h,@>?>()","ub(y)","aa<~>()","fZ(y)","~()","xS(y)","EZ(y)","xT(y)","BE(y)","BQ(y)","yA(y)","C0(y)","aa<B<u<h,@>>>()"])
B.bd_.prototype={
$0(){this.b.$0()
this.a.x=new A.bK()},
$S:0}
B.bcZ.prototype={
$0(){var x=this.a
x.w=this.b
x.d="own"},
$S:0}
B.bcY.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0="client_type",a1="subscription",a2="yyyy-MM-dd",a3=A.b([["Guesthouse","Town","Owner","Phone","Client type","Agreement","Booked with NamStay","Waiting for payment","Paid, coming","Inside now","Left","Stayed","Stayed and paid in full","Did not come / cancelled","Walk-ins","Money paid N$","Still owing N$","Commission earned N$","Commission expected N$","To invoice N$","Invoiced N$"]],y.K)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
t=u.h(0,"guesthouse")
s=u.h(0,"town")
r=u.h(0,"owner_name")
q=u.h(0,"owner_phone")
p=u.h(0,a0)
o=B.bTy(u)
n=u.h(0,"booked")
m=u.h(0,"waiting")
l=u.h(0,"coming")
k=u.h(0,"inside")
j=u.h(0,"left_")
i=u.h(0,"stayed")
h=u.h(0,"stayed_paid")
g=u.h(0,"not_come")
f=u.h(0,"walkins")
e=J.e(u.h(0,a0),a1)?"":u.h(0,"paid_nad")
d=J.e(u.h(0,a0),a1)?"":u.h(0,"owing_nad")
a3.push([t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,u.h(0,"commission"),u.h(0,"expected"),u.h(0,"to_invoice"),u.h(0,"invoiced")])}x=this.b
return Q.j9(H.D3(a3),"NamStay-report-"+A.aV(a2).O(x.a)+"-to-"+A.aV(a2).O(x.b)+".csv","text/csv")},
$S:1}
B.bdf.prototype={
$0(){var x=this.b
return B.aqN(x.a,x.b,this.a.e)},
$S:13}
B.bdg.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q=null,p=this.a,o=C.p.ai(p.r),n=J.d1(e,new B.bd6(p)),m=n.$ti.i("ai<z.E>"),l=A.O(new A.ai(n,new B.bd7(o.toLowerCase()),m),m.i("z.E")),k=new B.bdh(l)
o=A.C("Excel file")
n=y.p
o=A.ao(A.b([D.abn,A.cF(q,q,q,C.iT,q,q,l.length===0?q:new B.bd8(p,l),q,q,q,o,q),D.ah9],n),C.A,C.t,C.u,0,q)
m=A.b([],n)
for(x=0;x<5;++x){w=D.b2a[x]
m.push(A.cR(q,new A.p(w.b,q,q,q,q,q),q,new B.bd9(p,w),p.d===w.a,q,q))}m.push(A.cR(E.Gf,E.Zs,q,new B.bda(p),p.d==="own",q,q))
m=A.bH(C.ac,m,C.ad,4,6)
v=A.b([],n)
for(x=0;x<2;++x){u=D.b0Y[x]
v.push(A.cR(q,new A.p(u.b,q,q,q,q,q),q,new B.bdb(p,u),p.e===u.a,q,q))}v=A.bH(C.ac,v,C.ad,4,6)
t=A.b([],n)
for(x=0;x<4;++x){s=D.b_Y[x]
t.push(A.cR(q,new A.p(s.b,q,q,q,q,q),q,new B.bdc(p,s),p.f===s.a,q,q))}r=this.b
n=A.b([o,m,C.aA,v,C.aA,A.bH(C.ac,t,C.ad,4,6),A.aq(q,C.O,!1,q,!0,C.D,q,A.at(),q,q,q,q,q,q,2,A.ar(q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.C("Search guesthouse, owner or town"),q,q,q,q,q,q,q,q,q,!0,!0,!1,q,C.pz,q,q,q,q,q,q,q,q,q,q,q,q),C.C,!0,q,!0,q,!1,q,C.Q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,new B.bdd(p),q,q,q,!1,q,q,!1,q,!0,q,C.L,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.I,q,C.P,q,q,q,q),C.ai,A.j(A.as(r.a)+" \u2192 "+A.as(r.b),q,q,q,q,C.a3,q,q,q),C.aA,A.aW(new A.J(C.av,A.bH(C.ac,A.b([new B.m8(A.f(k.$1("booked")),"Booked",C.bh,q),new B.m8(A.f(k.$1("stayed")),"Stayed",C.bh,q),new B.m8(A.f(k.$1("stayed_paid")),"Paid in full",C.bh,q),new B.m8(A.aN(k.$1("commission")),"Commission earned",C.V,q),new B.m8(A.aN(k.$1("expected")),"Expected",C.aD,q),new B.m8(A.aN(k.$1("to_invoice")),"To invoice",C.a_,q)],n),C.ad,10,18),q),q,C.ak,q,q),C.S],n)
if(l.length===0)n.push(D.aaK)
for(o=l.length,x=0;x<l.length;l.length===o||(0,A.G)(l),++x)n.push(p.auE(d,l[x]))
return A.bc(n,q,C.aK,q,C.R,!1)},
$S:53}
B.bd6.prototype={
$1(d){var x=this.a
return x.f==="all"||J.e(d.h(0,"client_type"),x.f)},
$S:3}
B.bd7.prototype={
$1(d){var x=this.a
return x.length===0||C.p.n((A.f(d.h(0,"guesthouse"))+" "+A.f(d.h(0,"owner_name"))+" "+A.f(d.h(0,"town"))).toLowerCase(),x)},
$S:3}
B.bdh.prototype={
$1(d){return C.i.dz(this.a,0,new B.bde(d))},
$S:154}
B.bde.prototype={
$2(d,e){var x=e.h(0,this.a)
return d+C.n.u(A.ac(x==null?0:x))},
$S:47}
B.bd8.prototype={
$0(){return this.a.Jj(this.b)},
$S:0}
B.bd9.prototype={
$1(d){var x=this.a
return x.Rp(new B.bd5(x,this.b))},
$S:4}
B.bd5.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
B.bda.prototype={
$1(d){return this.a.KM()},
$S:4}
B.bdb.prototype={
$1(d){var x=this.a
return x.Rp(new B.bd4(x,this.b))},
$S:4}
B.bd4.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
B.bdc.prototype={
$1(d){var x=this.a
return x.C(new B.bd3(x,this.b))},
$S:4}
B.bd3.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.bdd.prototype={
$1(d){var x=this.a
return x.C(new B.bd2(x,d))},
$S:11}
B.bd2.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bd1.prototype={
$0(){var x=this,w=A.aK(new B.bd0(x.a,x.c,x.d),!1,null,y.z)
return A.K(x.b,!1).ak(w)},
$S:0}
B.bd0.prototype={
$1(d){var x=this.c
return new B.EZ(this.b,x.a,x.b,this.a.e,null)},
$S:z+6}
B.aCn.prototype={
$0(){var x=this.a
return B.aqM(x.c.h(0,"place_id"),x.d,x.e,x.f)},
$S:13}
B.aCo.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r="status",q="total_nad",p="#,##0",o="commission",n="expected",m="invoice_no",l=this.a,k=J.aH(e),j=y.p,i=A.b([A.j(A.as(l.d)+" \u2192 "+A.as(l.e)+" \xb7 "+B.bTy(l.c),s,s,s,s,C.a3,s,s,s),A.j(""+k.gv(e)+" booking(s) with NamStay",s,s,s,s,C.a9,s,s,s)],j)
if(k.gc5(e))i.push(new A.cO(C.bV,s,s,A.dj(C.iT,D.c2B,new B.aCm(l,d,e),s),s))
i.push(C.S)
if(k.gY(e))i.push(D.abb)
for(l=k.gN(e),k=y.s;l.p();){x=l.gF()
w=x.h(0,"guest")
w=A.j(A.f(w==null?"Guest":w)+" \xb7 "+A.f(x.h(0,"room")),s,s,s,s,C.a3,s,s,s)
v=B.bYd(x)
if(C.i.n(A.b(["checked_in","checked_out"],k),x.h(0,r)))u=C.V
else u=C.i.n(A.b(["held","paid"],k),x.h(0,r))?C.aD:C.a_
if(C.i.n(A.b(["checked_in","checked_out"],k),x.h(0,r)))t=C.ak
else t=C.i.n(A.b(["held","paid"],k),x.h(0,r))?C.aT:C.b4
t=A.b([A.ao(A.b([new A.cH(1,C.aU,w,s),new A.bs(v,u,t,s)],j),C.A,C.t,C.u,0,s),A.j(A.f(x.h(0,"ref"))+" \xb7 booked "+A.ci(x.h(0,"booked_at"))+" \xb7 "+A.as(x.h(0,"check_in"))+" \u2192 "+A.as(x.h(0,"check_out")),s,s,s,s,C.ax,s,s,s)],j)
if(x.h(0,"came_at")!=null){w=A.ci(x.h(0,"came_at"))
v=x.h(0,"left_at")==null?"":" \xb7 booked out "+A.ci(x.h(0,"left_at"))
t.push(A.j("Booked in "+w+v,s,s,s,s,C.d8,s,s,s))}if(x.h(0,q)==null)w=J.e(x.h(0,"paid_full"),!0)?"Paid in full":"Not fully paid"
else{w=x.h(0,"paid_nad")
v=A.aU(p)
w=v.O(A.ac(w==null?0:w))
v=x.h(0,q)
u=A.aU(p)
w="Paid "+("N$ "+w)+" of "+("N$ "+u.O(A.ac(v==null?0:v)))}t.push(A.j(w,s,s,s,s,s,s,s,s))
w=x.h(0,o)
if(C.n.u(A.ac(w==null?0:w))<=0){w=x.h(0,n)
w=C.n.u(A.ac(w==null?0:w))>0}else w=!0
if(w){w=x.h(0,o)
if(C.n.u(A.ac(w==null?0:w))>0){w=x.h(0,o)
v=A.aU(p)
w=v.O(A.ac(w==null?0:w))
v=x.h(0,m)==null?"not invoiced yet":A.f(x.h(0,m))+" ("+A.f(x.h(0,"invoice_status"))+")"
v="Commission "+("N$ "+w)+" \xb7 "+v
w=v}else{w=x.h(0,n)
v=A.aU(p)
w="Expected commission "+("N$ "+v.O(A.ac(w==null?0:w)))+", if the guest comes and pays"}x=x.h(0,o)
x=C.n.u(A.ac(x==null?0:x))>0?C.V:C.aD
t.push(A.j(w,s,s,s,s,new A.H(!0,x,s,s,s,s,s,C.al,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s))}i.push(new A.c1(s,s,s,C.b1,new A.J(C.av,A.P(t,C.Z,C.t,C.u,0,C.y),s),s))}return A.bc(i,s,C.aK,s,C.R,!1)},
$S:53}
B.aCm.prototype={
$0(){return A.ae(this.b,new B.aCl(this.a,this.c),null)},
$S:0}
B.aCl.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l="yyyy-MM-dd",k=A.b([["Reference","Guest","Room","Booked","Arrival","Departure","Booked in","Booked out","Step","Paid in full","Price N$","Paid N$","Commission N$","Expected N$","Invoice","Invoice status"]],y.K)
for(x=J.bi(this.b);x.p();){w=x.gF()
v=w.h(0,"ref")
u=w.h(0,"guest")
t=w.h(0,"room")
s=A.ci(w.h(0,"booked_at"))
r=w.h(0,"check_in")
q=w.h(0,"check_out")
p=A.ci(w.h(0,"came_at"))
o=A.ci(w.h(0,"left_at"))
n=B.bYd(w)
m=J.e(w.h(0,"paid_full"),!0)?"yes":"no"
k.push([v,u,t,s,r,q,p,o,n,m,w.h(0,"total_nad"),w.h(0,"paid_nad"),w.h(0,"commission"),w.h(0,"expected"),w.h(0,"invoice_no"),w.h(0,"invoice_status")])}x=this.a
return Q.j9(H.D3(k),"NamStay-"+A.f(x.c.h(0,"guesthouse"))+"-"+A.aV(l).O(x.d)+"-to-"+A.aV(l).O(x.e)+".csv","text/csv")},
$S:1}
B.bn9.prototype={
$0(){var x=0,w=A.o(y.A),v,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A
x=3
return A.d(B.aqY(),$async$$0)
case 3:t=e
x=4
return A.d(B.aqW(),$async$$0)
case 4:s=e
x=5
return A.d(B.a0k(),$async$$0)
case 5:v=new u.br(t,s,e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:902}
B.bna.prototype={
$3(d,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="overdue_checks",e=a0.a
if(e==null)e=A.E(y.N,y.z)
x=a0.b
if(x==null)x=A.E(y.N,y.z)
w=a0.c
if(w==null)w=A.E(y.N,y.z)
v=x.h(0,"months")
if(v==null)v=[]
u=A.aC(v,!0,y.P)
t=C.i.dz(u,1,new B.bmU())
s=new B.bnb(d)
v=y.p
r=A.b([new A.fp(A.a_t().dK(new B.bmV()),new B.bmW(d),g,y.n),D.bjZ],v)
q=w.h(0,f)
if(J.dA(q==null?0:q,0))r.push(A.aW(A.aJ(!1,g,g,g,!0,g,g,g,!0,g,C.xf,g,g,g,g,g,new B.bn1(s),!1,g,g,g,g,g,D.c8e,g,A.j(A.f(w.h(0,f))+" payment proof(s) waiting more than 72 hours",g,g,g,g,C.dm,g,g,g),g,g,g),g,C.b4,g,g))
q=$.de
if((q==null?g:q.kt("revenue"))===!0){q=x.h(0,"this_month")
q=A.j(A.aN(q==null?0:q),g,g,g,g,E.a_s,g,g,g)
p=x.h(0,"last_month")
p=A.aN(p==null?0:p)
o=x.h(0,"this_year")
o=A.aN(o==null?0:o)
n=x.h(0,"total")
r.push(A.aW(new A.J(C.oM,A.P(A.b([D.c9v,q,A.j("Last month "+p+" \xb7 This year "+o+" \xb7 Total "+A.aN(n==null?0:n),g,g,g,g,D.cfg,C.aY,g,g)],v),C.A,C.t,C.u,0,C.y),g),g,C.W,g,g))}if(u.length!==0){q=$.de
q=(q==null?g:q.kt("revenue"))===!0}else q=!1
if(q){q=A.b([],v)
for(p=A.af(u).i("d8<1>"),o=new A.d8(u,p),o=new A.ca(o,o.gv(0),p.i("ca<b_.E>")),p=p.i("b_.E");o.p();){n=o.d
if(n==null)n=p.a(n)
m=A.j(n.h(0,"month"),g,g,g,g,C.ht,g,g,g)
l=C.n.aI(A.ap(n.h(0,"amount"))/t,0.03,1)
k=new A.bd(4,4)
k=A.cS(g,g,C.a2,g,g,new A.cx(C.W,g,g,new A.cV(k,k,k,k),g,g,C.aV),g,12,g,g,g,g,g)
n=n.h(0,"amount")
j=A.aU("#,##0")
q.push(new A.J(T.oJ,A.ao(A.b([new A.di(70,g,m,g),new A.cH(1,C.aU,new A.cO(C.bV,g,g,new A.v1(l,g,C.b_,k,g),g),g),new A.di(90,g,A.j("N$ "+j.O(A.ac(n==null?0:n)),g,g,g,g,C.aH,C.fS,g,g),g)],v),C.A,C.t,C.u,0,g),g))}r.push(A.aW(new A.J(C.av,A.P(q,C.A,C.t,C.u,0,C.y),g),g,g,C.dQ,g))}r.push(C.ar)
q=e.h(0,"travellers")
q=A.f(q==null?0:q)
p=e.h(0,"owners")
p=A.f(p==null?0:p)
o=e.h(0,"staff")
o=A.f(o==null?0:o)
n=e.h(0,"places")
n=A.f(n==null?0:n)
m=e.h(0,"pending")
m=A.f(m==null?0:m)
l=e.h(0,"rooms")
l=A.f(l==null?0:l)
k=w.h(0,"paying")
k=A.f(k==null?0:k)
j=w.h(0,"in_trial")
j=A.f(j==null?0:j)
i=w.h(0,"paused")
i=A.f(i==null?0:i)
h=w.h(0,"to_check")
r.push(M.EX(1.3,A.b([new B.h3(q,"Guests",new B.bn2(d),g),new B.h3(p,"Owners",new B.bn3(d),g),new B.h3(o,"Receptionists",new B.bn4(d),g),new B.h3(n,"Guesthouses",new B.bn5(s),g),new B.h3(m,"To approve",new B.bn6(s),g),new B.h3(l,"Number of rooms",new B.bn7(s),g),new B.h3(k,"Paying owners",new B.bn8(s),g),new B.h3(j,"In free month",new B.bmX(s),g),new B.h3(i,"Paused",new B.bmY(s),g),new B.h3(A.f(h==null?0:h),"Proofs to check",new B.bmZ(s),g)],v),8,8,180,C.ef,!0))
r.push(C.b3)
r.push(D.c9n)
r.push(C.cB)
v=$.de
if((v==null?g:v.kt("places"))===!0)r.push(A.cW(D.FV,D.ZH,new B.bn_(d),g))
return A.mS(A.bc(r,g,C.aK,g,C.R,!1),new B.bn0(a1))},
$S:903}
B.bmU.prototype={
$2(d,e){return A.ap(e.h(0,"amount"))>d?A.ap(e.h(0,"amount")):d},
$S:47}
B.bnb.prototype={
$1(d){return A.Ms(this.a).Mi(d)},
$S:25}
B.bn0.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:v=u.a.$0()
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bmV.prototype={
$1(d){return A.b([],y.Y)},
$S:904}
B.bmW.prototype={
$2(d,e){var x=null,w=e.b
if(w!=null&&J.fm(w)){w=this.a
w=A.aW(A.aJ(!1,D.a9E,!0,x,!0,x,x,x,!0,x,D.afo,x,x,x,x,x,new B.bmS(w),!1,x,x,x,x,x,D.c2y,x,D.c0h,x,A.b4(D.c2K,new B.bmT(w),A.cf(C.a_,x,D.c_n,C.en,x,x,x)),x),x,C.b4,x,x)}else w=C.be
return w},
$S:905}
B.bmT.prototype={
$0(){var x=A.aK(new B.bmN(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmN.prototype={
$1(d){return C.AY},
$S:173}
B.bmS.prototype={
$0(){var x=A.aK(new B.bmO(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmO.prototype={
$1(d){return C.AY},
$S:173}
B.bn1.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bn2.prototype={
$0(){var x=A.aK(new B.bmR(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmR.prototype={
$1(d){return D.a1t},
$S:z+1}
B.bn3.prototype={
$0(){var x=A.aK(new B.bmQ(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmQ.prototype={
$1(d){return D.a1r},
$S:z+1}
B.bn4.prototype={
$0(){var x=A.aK(new B.bmP(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bmP.prototype={
$1(d){return D.a1s},
$S:z+1}
B.bn5.prototype={
$0(){return this.a.$1(1)},
$S:0}
B.bn6.prototype={
$0(){return this.a.$1(1)},
$S:0}
B.bn7.prototype={
$0(){return this.a.$1(1)},
$S:0}
B.bn8.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bmX.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bmY.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bmZ.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bn_.prototype={
$0(){return B.Kq(this.a)},
$S:0}
B.bN3.prototype={
$1(d){return new A.dn(new B.bN2(this.a,this.b,this.c),null)},
$S:12}
B.bN2.prototype={
$2(d,e){var x,w,v,u=null,t=A.aD(d,u,y.m).w,s=A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),this.b,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("081 234 5678 or +27\u2026"),u,u,u,u,u,u,u,u,"Owner's phone number",!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.cQ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u),r=A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),this.c,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Name of the guesthouse"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.tm,u,u,u,u),q=this.a,p=q.b,o=A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Town"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),n=A.b([],y.I)
for(x=J.bi(q.a),w=y.c;x.p();){v=x.gF()
n.push(new A.eI(A.ap(v.h(0,"id")),A.j(v.h(0,"name"),u,u,u,u,u,u,u,u),C.cG,u,w))}p=A.uM(o,p,!0,n,u,new B.bN_(q,e),u,y.S)
o=y.p
n=A.b([],o)
for(x=C.mR.gct(),x=x.gN(x);x.p();){w=x.gF()
n.push(A.cR(u,A.j(w.b,u,u,u,u,u,u,u,u),u,new B.bN0(q,e,w),q.c===w.a,u,u))}return new A.J(new A.ab(20,20,20,t.f.d+20),A.dw(A.P(A.b([D.c1j,C.b3,D.c0M,C.ar,s,C.ai,r,C.ai,p,C.ai,A.bH(C.ac,n,C.ad,0,8),C.eh,A.b4(D.c2v,new B.bN1(d),u)],o),C.aa,C.t,C.a4,0,C.y),u,C.C,u,u,u,C.R),u)},
$S:24}
B.bN_.prototype={
$1(d){return this.b.$1(new B.bMZ(this.a,d))},
$S:125}
B.bMZ.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.bN0.prototype={
$1(d){return this.b.$1(new B.bMY(this.a,this.c))},
$S:4}
B.bMY.prototype={
$0(){return this.a.c=this.b.a},
$S:0}
B.bN1.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bN4.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=C.p.ai(u.c.a.a)
s=u.a
r=s.b
r.toString
q=s
x=3
return A.d(B.aqK(u.b,t,r,s.c),$async$$0)
case 3:v=q.d=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bN5.prototype={
$1(d){return new K.fZ(this.a.d,1,null)},
$S:z+3}
B.bg2.prototype={
$1(d){return this.a.C8()},
$S:97}
B.bfW.prototype={
$0(){var x=this.a
x.d=this.b
x.e=null},
$S:0}
B.bfX.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.bfY.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=this.a,o=A.b([A.j("Online now ("+p.length+")",q,q,q,q,C.cK,q,q,q),C.S],y.p)
if(p.length===0)o.push(D.c1Q)
for(x=p.length,w=y.N,v=0;v<p.length;p.length===x||(0,A.G)(p),++v){u=p[v]
t=u.h(0,"name")
s=A.j(J.aI(t==null?"":t).length===0?"(no name)":u.h(0,"name"),q,q,q,q,q,q,q,q)
r=A.I(["traveller","Traveller","owner","Owner","manager","Manager","employee","Employee","team","NamStay team"],w,w).h(0,u.h(0,"group"))
o.push(A.aJ(!1,q,!0,q,!0,q,q,q,!0,q,D.afP,q,q,q,q,q,q,!1,q,q,q,q,q,A.j(r==null?"":r,q,q,q,q,q,q,q,q),q,s,q,A.j(A.ci(u.h(0,"last_seen_at")),q,q,q,q,C.ax,q,q,q),q))}return A.bc(o,q,C.vK,q,C.R,!1)},
$S:906}
B.bg_.prototype={
$2(d,e){return d+this.a.a8x(e.a[0])},
$S:907}
B.bg0.prototype={
$1(d){var x=this.a
return x.C(new B.bfZ(x,this.b))},
$S:4}
B.bfZ.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.bg1.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=e.b,m=n>600?(n-30)/4:(n-10)/2
n=y.p
x=A.b([],n)
for(w=this.a,v=0;v<4;++v){u=D.M6[v].a
t=u[3].uq(0.08)
s=new A.bd(12,12)
r=A.bg(u[2],u[3],o,o)
q=w.a8x(u[0])
p=u[3]
x.push(new A.di(m,o,A.cS(o,A.ao(A.b([r,C.ev,new A.cH(1,C.aU,A.P(A.b([A.j(""+q,o,o,o,o,new A.H(!0,p,o,o,o,o,24,C.dg,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),A.j(u[1],o,o,o,o,C.aH,o,o,o)],n),C.Z,C.t,C.u,0,C.y),o)],n),C.A,C.t,C.u,0,o),C.a2,o,o,new A.cx(t,o,o,new A.cV(s,s,s,s),o,o,C.aV),o,o,o,C.av,o,o,o),o))}return A.bH(C.ac,x,C.ad,10,10)},
$S:908}
B.bpO.prototype={
$0(){return this.a.f=new A.bK()},
$S:0}
B.bpM.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c3D,C.ai,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,300,x,4,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],w),C.Z,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b1(C.aX,x,x,new B.bpK(d),x,x),A.b4(C.fR,new B.bpL(d),x)],w),x,v,x,D.c69)},
$S:7}
B.bpK.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bpL.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bpN.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_nudge_place",A.I(["p_place",x,"p_message",w],y.N,y.z),y.H)},
$S:1}
B.bpE.prototype={
$1(d){var x=null,w=A.j("New owner of "+A.f(this.a.h(0,"name")),x,x,x,x,x,x,x,x),v=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,"New owner's phone number",!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.cQ,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b1(C.aX,x,x,new B.bpC(d),x,x),A.b4(D.caj,new B.bpD(d),x)],y.p),x,v,x,w)},
$S:7}
B.bpC.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bpD.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bpF.prototype={
$0(){var x=this.a.h(0,"id"),w=$.N().b
w===$&&A.a()
return w.a_("admin_change_owner",A.I(["p_place",x,"p_owner_phone",this.b],y.N,y.z),y.H)},
$S:1}
B.bpI.prototype={
$1(d){var x=null,w=this.a,v=y.p
w=A.P(A.b([A.j("This removes "+A.f(w.h(0,"name"))+" with all its rooms, photos, bookings and history. It cannot be undone. To stop showing it to travellers, use Hide instead.",x,x,x,x,x,x,x,x),C.ar,A.j("Type the name to confirm: "+A.f(w.h(0,"name")),x,x,x,x,C.aH,x,x,x),C.aA,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],v),C.Z,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b1(C.aX,x,x,new B.bpG(d),x,x),A.b4(D.Zq,new B.bpH(d),A.cf(C.a_,x,x,x,x,x,x))],v),x,w,x,D.c64)},
$S:7}
B.bpG.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bpH.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bpJ.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_delete_place",A.I(["p_place",x,"p_confirm_name",w],y.N,y.z),y.H)},
$S:1}
B.bq4.prototype={
$1(d){var x=this.a
return x.C(new B.bpW(x,d))},
$S:11}
B.bpW.prototype={
$0(){var x=this.a
x.e=C.p.ai(this.b)
x.f=new A.bK()},
$S:0}
B.bq5.prototype={
$1(d){var x=this.a
return x.C(new B.bq3(x,this.b))},
$S:4}
B.bq3.prototype={
$0(){var x=this.a
x.d=this.b.a
x.f=new A.bK()},
$S:0}
B.bq6.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(B.Kq(v.b),$async$$0)
case 2:v.a.nB()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bq7.prototype={
$0(){var x=this.a
return B.aqV(x.d,x.e)},
$S:13}
B.bq8.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=null,m="approved",l="status",k="owner_phone",j="owner_paused",i=y.p,h=A.b([],i),g=J.aH(e)
if(g.gY(e))h.push(E.Em)
for(g=g.gN(e),x=this.a,w=y.N,v=y._;g.p();){u=g.gF()
t=A.j(u.h(0,"name"),n,n,n,n,C.bM,n,n,n)
s=A.I(["pending","To approve","approved","Approved","hidden","Hidden","draft","Unfinished"],w,w).h(0,u.h(0,l))
if(s==null)s=u.h(0,l)
r=J.e(u.h(0,l),m)?C.V:C.aD
q=J.e(u.h(0,l),m)?C.ak:C.aT
q=A.ao(A.b([new A.cH(1,C.aU,t,n),new A.bs(s,r,q,n)],i),C.A,C.t,C.u,0,n)
r=C.mR.h(0,u.h(0,"kind"))
t=r==null?"":r
t=A.j(t+" \xb7 "+A.f(u.h(0,"town"))+" \xb7 "+A.f(u.h(0,"rooms"))+" room(s)",n,n,n,n,C.a9,n,n,n)
s=A.f(u.h(0,"owner_name"))
r=u.h(0,k)
r=A.f(r==null?"":r)
p=J.e(u.h(0,j),!0)?" \xb7 subscription paused":""
o=J.e(u.h(0,j),!0)?C.a_:C.aJ
t=A.b([q,t,A.j("Owner: "+s+" \xb7 "+r+p,n,n,n,n,new A.H(!0,o,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n)],i)
if(J.e(u.h(0,l),"draft"))t.push(new A.fp(K.L1(u.h(0,"id")),new B.bpT(),n,v))
t.push(C.S)
s=A.b([new B.n5(C.kp,"View",new B.bpU(d,u),n,n),new B.n5(C.pf,"Edit",new B.bpV(d,u,f),n,n)],i)
if(u.h(0,k)!=null)s.push(new B.n5(C.iL,"Call owner",new B.bpX(u),n,n))
if(!J.e(u.h(0,l),m))s.push(new B.n5(C.ki,"Approve",new B.bpY(d,u,f),C.V,n))
if(J.e(u.h(0,l),m)||J.e(u.h(0,l),"pending"))s.push(new B.n5(C.kq,"Hide",new B.bpZ(d,u,f),n,n))
if(J.e(u.h(0,l),"draft"))s.push(new B.n5(E.Fa,"Ask owner to finish",new B.bq_(x,u),C.W,n))
r=$.de
if(r==null)r=n
else if(!r.f)if(r.c==="admin"){r=r.r
q=C.i.n(r,"bank")
if(!q)C.i.n(r,"full")
r=q}else r=!1
else r=!0
if(r===!0)s.push(new B.n5(C.iK,"Bank details",new B.bq0(d,u),n,n))
s.push(new B.n5(C.ps,"Change owner",new B.bq1(x,u),n,n))
s.push(new B.n5(C.pc,"Delete",new B.bq2(x,u),C.a_,n))
t.push(new A.hf(C.ac,6,6,C.ad,s,n))
h.push(new A.c1(n,n,n,C.b1,new A.J(C.av,A.P(t,C.Z,C.t,C.u,0,C.y),n),n))}return A.P(h,C.aa,C.t,C.u,0,C.y)},
$S:118}
B.bpT.prototype={
$2(d,e){var x,w,v=null,u=e.b
if(u==null)u=C.be
else{x=A.co(4)
w=u.h(0,"percent")
u=new A.J(C.dP,A.ao(A.b([A.aP(A.mp(x,A.aFk(v,v,8,A.ac(w==null?0:w)/100,v),C.bG),1),C.bs,A.j(A.f(u.h(0,"percent"))+"% done",v,v,v,v,C.aH,v,v,v)],y.p),C.A,C.t,C.u,0,v),v)}return u},
$S:338}
B.bpU.prototype={
$0(){var x=A.aK(new B.bpS(this.b),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bpS.prototype={
$1(d){return new A.pL(this.a.h(0,"id"),null)},
$S:142}
B.bpV.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A.aK(new B.bpR(v.b),!1,null,y.z)
x=2
return A.d(A.K(v.a,!1).ak(u),$async$$0)
case 2:v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bpR.prototype={
$1(d){return new K.fZ(this.a.h(0,"id"),0,null)},
$S:z+3}
B.bpX.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"owner_phone"),0,null),C.c1)},
$S:0}
B.bpY.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ae(v.a,new B.bpQ(v.b),"Approved: travellers can now find it"),$async$$0)
case 2:if(e)v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bpQ.prototype={
$0(){return K.bPK(this.a.h(0,"id"),"approved")},
$S:1}
B.bpZ.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ae(v.a,new B.bpP(v.b),"Hidden from travellers"),$async$$0)
case 2:if(e)v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bpP.prototype={
$0(){return K.bPK(this.a.h(0,"id"),"hidden")},
$S:1}
B.bq_.prototype={
$0(){return this.a.DC(this.b)},
$S:0}
B.bq0.prototype={
$0(){return B.cnx(this.a,this.b)},
$S:0}
B.bq1.prototype={
$0(){return this.a.Cp(this.b)},
$S:0}
B.bq2.prototype={
$0(){return this.a.C6(this.b)},
$S:0}
B.bo3.prototype={
$0(){return this.a.e=new A.bK()},
$S:0}
B.bo9.prototype={
$1(d){var x=this.a
return x.C(new B.bo8(x,this.b))},
$S:4}
B.bo8.prototype={
$0(){var x=this.a
x.d=this.b.a
x.e=new A.bK()},
$S:0}
B.boa.prototype={
$0(){return B.a0n(this.a.d)},
$S:13}
B.bob.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r="is_superadmin",q="phone",p="phone_country",o="admin_rights",n=J.aH(e),m=n.gv(e),l=this.a,k=l.d==="admin"?"team member(s)":"people",j=y.p
k=A.b([A.j(""+m+" "+k,s,s,s,s,C.a9,s,s,s),C.aA],j)
for(n=n.gN(e),m=y.N,x=this.b;n.p();){w=n.gF()
v=w.h(0,"full_name")
v=A.f(v==null?"":v)
v=A.j(v+(J.e(w.h(0,r),!0)?" \xb7 Super admin":""),s,s,s,s,C.aH,s,s,s)
u=[]
if(w.h(0,q)!=null)u.push(w.h(0,q))
if(w.h(0,p)!=null)u.push(w.h(0,p))
u.push("joined "+A.as(w.h(0,"created_at")))
if(l.d==="admin"&&!J.e(w.h(0,r),!0)){t=w.h(0,o)
u.push("can: "+(A.aC(t==null?C.aL:t,!0,m).length===0?"only look":C.i.aK(A.aC(w.h(0,o),!0,m),", ")))}u=A.j(C.i.aK(u," \xb7 "),s,s,s,s,s,s,s,s)
t=A.b([],j)
if(w.h(0,q)!=null)t.push(A.cF(s,s,s,D.x7,s,s,new B.bo5(w),s,s,s,s,s))
if(l.d==="admin"&&x&&!J.e(w.h(0,r),!0)&&w.h(0,q)!=null)t.push(A.cF(s,s,s,E.G7,s,s,new B.bo6(d,w,f),s,s,s,"Remove from team",s))
k.push(new A.c1(s,s,s,C.b1,A.aJ(!1,s,s,s,!0,s,s,s,!0,s,s,s,s,s,s,s,new B.bo7(d,w,f),!1,s,s,s,s,s,u,s,v,s,A.ao(t,C.A,C.t,C.a4,0,s),s),s))}return A.P(k,C.aa,C.t,C.u,0,C.y)},
$S:118}
B.bo7.prototype={
$0(){return B.Kt(this.a,this.b,this.c)},
$S:0}
B.bo5.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.bo6.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.a
t=v.b
x=4
return A.d(A.eP(u,"Remove "+A.f(t.h(0,"full_name"))+" from the team?","They will no longer see the management portal.","Remove"),$async$$0)
case 4:s=e
if(s){x=2
break}else e=s
x=3
break
case 2:x=5
return A.d(A.ae(u,new B.bo4(t),"Removed from the team"),$async$$0)
case 5:case 3:if(e)v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bo4.prototype={
$0(){return B.bWa(this.a.h(0,"phone"),!1,null)},
$S:1}
B.apS.prototype={
$1(d){var x,w,v,u=null,t=this.a,s=y.p,r=A.b([A.cF(u,u,u,D.agK,u,u,new B.apR(d,t),u,u,u,"All sections",u)],s),q=A.b([],s)
for(x=0;x<t.length;++x){w=t[x]
q.push(new B.ac1(w.a,w.b,x,u))}r=A.bM(r,u,u,new A.AN(new A.J(C.b1,A.Hs(0,D.a2T,!0,C.dR,new A.c0(C.at,y.x),C.dS,C.tk,q),u),C.nh,u),u,u,u,u,u,D.c6D,u,u)
s=A.b([],s)
for(q=t.length,v=0;v<t.length;t.length===q||(0,A.G)(t),++v)s.push(t[v].c)
return A.bz(r,u,A.ww(s),u,u)},
$S:160}
B.apR.prototype={
$0(){var x=this.a
return A.dS(new B.apQ(this.b,x),x,!1,!0,y.H)},
$S:0}
B.apQ.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=null,o=y.p,n=A.b([],o)
for(x=this.a,w=this.b,v=y.U,u=0;u<x.length;++u){t=w.al(v)
t=(t==null?p:t.f).d===u?C.jX:D.a6T
s=new A.bd(14,14)
r=new A.bd(14,14)
q=x[u]
n.push(new A.zR(A.dD(!1,new A.cV(r,r,r,r),!0,A.P(A.b([A.bg(q.a,C.W,p,26),C.aA,A.j(q.b,p,p,p,p,E.a_u,C.aY,p,p)],o),C.A,C.cH,C.u,0,C.y),p,!0,p,p,p,p,p,p,p,p,p,p,p,new B.apP(d,w,u),p,p,p,p,p,p,p),C.bT,!1,0,t,p,p,p,p,!0,C.a2,C.aq,new A.cV(s,s,s,s),p))}return A.eO(!0,new A.J(D.a9D,A.aC0(1.25,n,3,8,8,p,!0),p),!0,!1,C.a1,!0,!0)},
$S:46}
B.apP.prototype={
$0(){A.K(this.a,!1).U(null)
A.Ms(this.b).Mi(this.c)},
$S:0}
B.b0N.prototype={
$2(d,e){var x=null,w=this.a,v=this.b.d===w.e,u=v?C.W:C.M,t=A.co(99),s=A.atC(v?C.W:D.a6l,1),r=v?C.M:C.W
r=A.bg(w.c,r,x,18)
return A.cS(x,A.ao(A.b([r,C.cv,A.j(w.d,x,x,x,x,A.cK(x,x,v?C.M:C.bh,x,x,x,x,x,x,x,x,13.5,x,x,C.br,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),C.A,C.t,C.a4,0,x),C.a2,x,x,new A.cx(u,x,s,t,x,x,C.aV),x,38,x,C.en,x,x,x)},
$S:909}
B.bxd.prototype={
$0(){return B.a_q(this.a)},
$S:0}
B.bxe.prototype={
$0(){var x=A.aK(new B.bxc(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bxc.prototype={
$1(d){return D.a1z},
$S:z+7}
B.bxf.prototype={
$0(){var x=A.aK(new B.bxb(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bxb.prototype={
$1(d){return D.cbg},
$S:z+8}
B.bxg.prototype={
$0(){var x=A.aK(new B.bxa(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bxa.prototype={
$1(d){return D.ci2},
$S:z+9}
B.bxh.prototype={
$0(){return A.Ms(this.a).Mi(2)},
$S:0}
B.apV.prototype={
$0(){return B.a0n(this.a.c)},
$S:13}
B.apW.prototype={
$3(d,e,f){var x,w,v,u,t,s,r=null,q="full_name",p="phone",o="phone_country",n=J.aH(e)
if(n.gY(e))return new A.cr(E.Fy,"No "+this.a.d.toLowerCase()+" yet.",r,r)
x=A.b([new A.J(D.aaj,A.j(""+n.gv(e)+" "+this.a.d.toLowerCase(),r,r,r,r,C.a9,r,r,r),r)],y.p)
for(n=n.gN(e);n.p();){w=n.gF()
v=w.h(0,q)
u=A.fU(C.ak,A.j(A.aF(v==null?"?":v).length===0?"?":A.aF(w.h(0,q))[0].toUpperCase(),r,r,r,r,C.hu,r,r,r),r)
t=w.h(0,q)
v=A.j(t==null?"":t,r,r,r,r,C.aH,r,r,r)
t=[]
if(w.h(0,p)!=null)t.push(w.h(0,p))
if(w.h(0,o)!=null)t.push(w.h(0,o))
t.push("joined "+A.as(w.h(0,"created_at")))
t=A.j(C.i.aK(t," \xb7 "),r,r,r,r,r,r,r,r)
s=w.h(0,p)==null?r:A.cF(r,r,r,D.x7,r,r,new B.apT(w),r,r,r,r,r)
x.push(new A.c1(r,r,r,C.b1,A.aJ(!1,r,r,r,!0,r,r,r,!0,r,u,r,r,r,r,r,new B.apU(d,w,f),!1,r,r,r,r,r,t,r,v,r,s,r),r))}return A.bc(x,r,C.av,r,C.R,!1)},
$S:79}
B.apU.prototype={
$0(){return B.Kt(this.a,this.b,this.c)},
$S:0}
B.apT.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.bCS.prototype={
$1(d){var x=null,w=A.aD(d,x,y.m).w,v=A.j(this.a.h(0,"name"),x,x,x,x,C.bO,x,x,x),u=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("About this town"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,600,x,4,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),t=A.C("Things to see")
return new A.J(new A.ab(20,20,20,w.f.d+20),A.P(A.b([v,C.ar,u,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.c,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Separate with ;  e.g. Museum; Dam; Market"),x,x,x,x,x,x,x,x,x,x,x,x,x,t,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,600,x,3,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),C.ar,A.b4(C.ch,new B.bCQ(d),x)],y.p),C.aa,C.t,C.a4,0,C.y),x)},
$S:130}
B.bCQ.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bCR.prototype={
$1(d){var x=C.p.ai(d)
return x.length===0?null:x},
$S:240}
B.bCT.prototype={
$0(){var x,w,v=this,u=A.ap(v.a.h(0,"id")),t=v.b,s=t.$1(v.c.a.a)
t=t.$1(v.d.a.a)
x=$.N().b
x===$&&A.a()
w=y.z
return x.bh("towns").d0(A.I(["about",s,"sights",t],w,w)).bF("id",u)},
$S:1}
B.bCU.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bCW.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r=A.b([],y.p)
for(x=J.bi(e),w=this.a;x.p();){v=x.gF()
u=A.j(v.h(0,"name"),s,s,s,s,C.a3,s,s,s)
t=v.h(0,"about")
r.push(new A.c1(s,s,s,C.b1,A.aJ(!1,s,s,s,!0,s,s,s,!0,s,s,s,s,s,s,s,new B.bCV(w,v),!1,s,s,s,s,s,A.j(J.aI(t==null?"No information yet":t),2,C.bk,s,s,s,s,s,s),s,u,s,I.iU,s),s))}return A.bc(r,s,C.av,s,C.R,!1)},
$S:53}
B.bCV.prototype={
$0(){return this.a.C7(this.b)},
$S:0}
B.b_N.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b_W.prototype={
$0(){var x=this.a
x.e=this.b
x.d=new A.bK()},
$S:0}
B.b_U.prototype={
$1(d){var x=null,w=this.a,v=A.aq(x,C.O,!0,x,!0,C.D,x,A.at(),w,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("per owner per month"),x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,"N$ ",x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.b8,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,C.jo,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b1(C.aX,x,x,new B.b_S(d),x,x),A.b4(C.ch,new B.b_T(d,w),A.cf(x,x,C.dl,x,x,x,x))],y.p),x,v,x,D.c5h)},
$S:7}
B.b_S.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.b_T.prototype={
$0(){var x=this.b.a.a
A.K(this.a,!1).U(x)
return null},
$S:0}
B.b_V.prototype={
$0(){var x,w,v=this.a,u=$.N().b
u===$&&A.a()
u=u.bh("app_settings")
v=v==null?null:C.o.j(v)
x=y.N
v=A.I(["key","subscription_fee_nad","value",v],x,y.u)
w=u.a
x=A.cY(w.b,x,x)
x.l(0,"Prefer","resolution=merge-duplicates")
return A.ii(u.Cv(v,x,C.p7,w.a),A.v(u).i("pP.T"))},
$S:1}
B.b08.prototype={
$1(d){var x=this
return new A.dn(new B.b07(x.a,x.b,x.c,x.d,x.e),null)},
$S:12}
B.b07.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=A.j("Payment received from "+A.f(u.b.h(0,"name")),t,t,t,t,t,t,t,t),r=A.aq(t,C.O,!1,t,!0,C.D,t,A.at(),u.c,t,t,t,t,t,2,A.ar(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.C("Amount"),!0,!0,!1,t,t,t,t,t,"N$ ",t,t,t,t,t,t,t,t),C.C,!0,t,!0,t,!1,t,C.Q,t,t,t,t,C.b8,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.P,t,t,t,t),q=y.p,p=A.b([],q)
for(x=u.a,w=0;w<3;++w){v=D.bhR[w]
p.push(A.cR(t,A.j(v.b,t,t,t,t,t,t,t,t),t,new B.b04(x,e,v),x.a===v.a,t,t))}p=A.bH(C.ac,p,C.ad,0,6)
x=x.a==="cash"?"Receipt number (needed)":"Bank / e-wallet reference (needed)"
x=A.dw(A.P(A.b([D.ca3,C.ai,r,C.S,p,A.aq(t,C.O,!1,t,!0,C.D,t,A.at(),u.d,t,t,t,t,t,2,A.ar(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.C("So the money can be traced in the bank later"),t,t,t,t,t,t,t,t,t,t,t,t,t,x,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.C,!0,t,!0,t,!1,t,C.Q,t,t,t,t,t,t,80,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.P,t,t,t,t),A.aq(t,C.O,!1,t,!0,C.D,t,A.at(),u.e,t,t,t,t,t,2,A.ar(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.C("Note (optional)"),!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.C,!0,t,!0,t,!1,t,C.Q,t,t,t,t,t,t,300,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.L,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.P,t,t,t,t)],q),C.Z,C.t,C.a4,0,C.y),t,C.C,t,t,t,C.R)
return A.cm(A.b([A.b1(C.aX,t,t,new B.b05(d),t,t),A.b4(D.Zn,new B.b06(d),t)],q),t,x,t,s)},
$S:29}
B.b04.prototype={
$1(d){return this.b.$1(new B.b03(this.a,this.c))},
$S:4}
B.b03.prototype={
$0(){return this.a.a=this.b.a},
$S:0}
B.b05.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b06.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b09.prototype={
$0(){var x=this,w=x.b.h(0,"owner_id"),v=x.a.a,u=x.d.a.a,t=C.p.ai(x.e.a.a),s=y.N,r=y.z
return H.Ds("admin_unblock_owner",A.I(["p_owner",w,"p_amount",x.c,"p_method",v,"p_note",u],s,r),A.I(["p_ref",t],s,r))},
$S:1}
B.b01.prototype={
$1(d){var x=this
return new A.dn(new B.b00(x.a,x.b,x.c,x.d),null)},
$S:12}
B.b00.prototype={
$2(d,e){var x,w,v,u,t=this,s=null,r=t.b,q=A.j(r?"Extend the free trial":"Say no",s,s,s,s,s,s,s,s),p=t.c,o=y.p,n=A.b([A.j("Reason: "+A.f(p.h(0,"reason")),s,s,s,s,U.a_t,s,s,s),C.ai],o)
if(r){x=A.b([],o)
for(p=A.du([7,14,30,A.ap(p.h(0,"days"))],y.S),p=A.dc(p,p.r,p.$ti.c),w=t.a,v=p.$ti.c;p.p();){u=p.d
if(u==null)u=v.a(u)
x.push(A.cR(s,A.j(A.f(u)+" days",s,s,s,s,s,s,s,s),s,new B.b_Y(w,e,u),w.a===u,s,s))}n.push(A.bH(C.ac,x,C.ad,0,6))}n.push(A.aq(s,C.O,!1,s,!0,C.D,s,A.at(),t.d,s,s,s,s,s,2,A.ar(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r?"Message to the owner (optional)":"Why not? (the owner sees it)",!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),C.C,!0,s,!0,s,!1,s,C.Q,s,s,s,s,s,s,300,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.L,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.I,s,C.P,s,s,s,s))
p=A.dw(A.P(n,C.Z,C.t,C.a4,0,C.y),s,C.C,s,s,s,C.R)
n=A.b1(C.aX,s,s,new B.b_Z(d),s,s)
return A.cm(A.b([n,A.b4(A.j(r?"Extend":"Send",s,s,s,s,s,s,s,s),new B.b0_(d),s)],o),s,p,s,q)},
$S:29}
B.b_Y.prototype={
$1(d){return this.b.$1(new B.b_X(this.a,this.c))},
$S:4}
B.b_X.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.b_Z.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b0_.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b02.prototype={
$0(){var x=this,w=x.b.h(0,"id"),v=x.a.a,u=x.d.a.a,t=$.N().b
t===$&&A.a()
return t.a_("decide_trial_extension",A.I(["p_req",w,"p_approve",x.c,"p_days",v,"p_note",u],y.N,y.z),y.H)},
$S:1}
B.b_G.prototype={
$1(d){var x=null,w=this.a.h(0,"amount_nad"),v=y.p
w=A.P(A.b([A.j("Amount: "+A.aN(w==null?0:w),x,x,x,x,C.a3,x,x,x),D.c8q,C.S,A.aq(x,C.O,!0,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Bank / proof reference (needed)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,80,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],v),C.Z,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b1(C.aX,x,x,new B.b_E(d),x,x),A.b4(F.ZP,new B.b_F(d),x)],v),x,w,x,F.th)},
$S:7}
B.b_E.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_F.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_H.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c3Q,C.S,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,3,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],w),C.A,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b1(C.aX,x,x,new B.b_C(d),x,x),A.b4(C.fR,new B.b_D(d),x)],w),x,v,x,D.c9B)},
$S:7}
B.b_C.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_D.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_I.prototype={
$0(){var x,w,v=this.b.h(0,"id"),u=this.a,t=u.b
u=u.a
x=y.N
w=y.z
return H.Ds("decide_subscription_payment",A.I(["p_payment",v,"p_approve",this.c,"p_note",t],x,w),A.I(["p_ref",u],x,w))},
$S:1}
B.b_Q.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,"%",x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.b8,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b1(C.aX,x,x,new B.b_O(d),x,x),A.b4(C.ch,new B.b_P(d),x)],y.p),x,w,x,D.c66)},
$S:7}
B.b_O.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_P.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_R.prototype={
$0(){var x=$.N().b
x===$&&A.a()
return x.a_("set_default_commission",A.I(["p_pct",this.a],y.N,y.z),y.H)},
$S:1}
B.b_L.prototype={
$1(d){return A.bXA(new B.b_K(this.a,this.b,d,this.c),!1,0.85,1)},
$S:355}
B.b_K.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=A.f(v.h(0,"name")),t=v.h(0,"phone")
return A.bc(A.b([A.j(u+" \xb7 "+A.f(t==null?"":t),w,w,w,w,C.cK,w,w,w),C.S,new H.Dn(v.h(0,"owner_id"),w),A.cb(C.xb,D.c2T,new B.b_J(x.a,x.c,x.d,v),w)],y.p),e,C.aK,w,C.R,!1)},
$S:910}
B.b_J.prototype={
$0(){var x,w=this
A.K(w.b,!1).U(null)
x=w.d
B.Kt(w.c,A.I(["id",x.h(0,"owner_id"),"full_name",x.h(0,"name"),"phone",x.h(0,"phone"),"role","owner"],y.N,y.z),w.a.gauF())},
$S:0}
B.b_M.prototype={
$1(d){return this.a.nB()},
$S:387}
B.b0L.prototype={
$0(){var x=0,w=A.o(y.F),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.a0k(),$async$$0)
case 3:s=e
x=4
return A.d(B.asd(),$async$$0)
case 4:r=e
x=5
return A.d(B.aqZ(u.a.e),$async$$0)
case 5:q=e
p=$.de
x=(p==null?null:p.kt("subscriptions"))===!0?6:8
break
case 6:x=9
return A.d(B.ar0(),$async$$0)
case 9:x=7
break
case 8:e=A.b([],y.t)
case 7:p=e
t=$.de
o=A
n=s
m=r
l=q
k=p
x=(t==null?null:t.kt("subscriptions"))===!0?10:12
break
case 10:x=13
return A.d(B.a0j(),$async$$0)
case 13:x=11
break
case 12:e=null
case 11:v=new o.WT([n,m,l,k,e])
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:911}
B.b0M.prototype={
$3(b5,b6,b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="paused",a2="to_agree",a3="overdue_checks",a4="profiles",a5="phone",a6="created_at",a7="amount_nad",a8="bank_ref",a9="on_commission",b0="due_this_month",b1="proposal",b2="extended_days",b3=b6.a,b4=b3[0]
if(b4==null)b4=A.E(y.N,y.z)
x=b3[3]
w=b3[4]
if(w==null)w=A.E(y.N,y.z)
v=$.de
u=(v==null?a0:v.kt("subscriptions"))===!0
v=this.a
t=C.p.ai(v.f)
s=v.e==="commission"?b3[2]:J.d1(b3[2],new B.b0f())
t=J.d1(s,new B.b0g(t.toLowerCase()))
r=A.O(t,t.$ti.i("z.E"))
q=A.hg(b4.h(0,"fee"))
t=b4.h(0,"expected_this_month")
p=A.ap(t==null?0:t)
t=J.cl(b3[1])
s=J.aH(x)
o=s.gv(x)
n=b4.h(0,a1)
n=A.ap(n==null?0:n)
m=w.h(0,a2)
l=t+o+n+A.ap(m==null?0:m)
t=q==null
o=t?"Monthly subscription fee: not set yet":"Monthly subscription fee: "+A.aN(q)
o=A.j(o,a0,a0,a0,a0,A.cK(a0,a0,t?C.a_:C.bh,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,C.al,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0)
n=A.j(u?"Per owner per month. Tap to change.":"Only team members with the Subscriptions right can change it",a0,a0,a0,a0,a0,a0,a0,a0)
m=u?I.iU:a0
k=y.p
m=A.b([A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.Gm,a0,a0,a0,a0,a0,u?new B.b0h(v,q):a0,!1,a0,a0,a0,a0,a0,n,a0,o,a0,m,a0)],k)
if(u){o=w.h(0,"default_pct")
C.i.H(m,A.b([C.DV,A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.G_,a0,a0,a0,a0,a0,new B.b0s(v,b5,w),!1,a0,a0,a0,a0,a0,D.c2s,a0,A.j("Commission for new owners: "+A.f(o==null?10:o)+"%",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,I.iU,a0)],k))}o=A.b([A.aW(A.P(m,C.A,C.t,C.u,0,C.y),a0,a0,a0,a0)],k)
if(l<=0){n=b4.h(0,a3)
n=J.dA(n==null?0:n,0)}else n=!0
if(n){n=A.b([C.S,new A.c8("Needs your action ("+l+")",a0,a0)],k)
m=b4.h(0,a3)
if(J.dA(m==null?0:m,0))n.push(A.aW(A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,C.xf,a0,a0,a0,a0,a0,a0,!1,a0,a0,a0,a0,a0,D.c7O,a0,A.j(A.f(b4.h(0,a3))+" proof(s) waiting more than 72 hours",a0,a0,a0,a0,C.dm,a0,a0,a0),a0,a0,a0),a0,C.b4,a0,a0))
for(b3=J.bi(b3[1]);b3.p();){m=b3.gF()
j=m.h(0,a4)
j=j==null?a0:J.w(j,"full_name")
j=A.f(j==null?"":j)
i=m.h(0,a4)
i=i==null?a0:J.w(i,a5)
j=A.j("Proof of payment \xb7 "+j+" \xb7 "+A.f(i==null?"":i),a0,a0,a0,a0,C.a3,a0,a0,a0)
i=A.ci(m.h(0,a6))
if(m.h(0,a7)==null)h=""
else{h=m.h(0,a7)
g=A.aU("#,##0")
h=" \xb7 fee "+("N$ "+g.O(A.ac(h==null?0:h)))}g=m.h(0,a8)==null?"":" \xb7 ref "+A.f(m.h(0,a8))
n.push(new A.c1(C.aT,a0,a0,C.b1,new A.J(C.av,A.P(A.b([j,A.j("Sent "+i+h+g,a0,a0,a0,a0,C.a9,a0,a0,a0),C.S,new A.hf(C.ac,8,8,C.ad,A.b([A.cb(E.FR,E.ZQ,new B.b0D(m,b5),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,C.dl,a0,a0,a0,a0,a0,a0,a0,a0)),A.b4(F.th,new B.b0F(v,m),A.cf(C.V,a0,C.jl,a0,a0,a0,a0)),A.fc(E.a_0,new B.b0G(v,m),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,C.a_,a0,C.dl,a0,a0,a0,a0,a0,a0,a0,a0))],k),a0)],k),C.Z,C.t,C.u,0,C.y),a0),a0))}for(b3=s.gN(x);b3.p();){s=b3.gF()
m=A.f(s.h(0,"name"))
j=s.h(0,a5)
m=A.j("Longer free trial \xb7 "+m+" \xb7 "+A.f(j==null?"":j)+" \xb7 asks "+A.f(s.h(0,"days"))+" days",a0,a0,a0,a0,C.a3,a0,a0,a0)
j=A.j("Trial ends "+A.as(s.h(0,"trial_ends"))+" \xb7 asked "+A.ci(s.h(0,a6)),a0,a0,a0,a0,C.a9,a0,a0,a0)
i=A.j("Reason: "+A.f(s.h(0,"reason")),a0,a0,a0,a0,a0,a0,a0,a0)
h=A.b([A.b4(D.c6Q,new B.b0H(v,s),A.cf(C.V,a0,C.jl,a0,a0,a0,a0)),A.fc(P.nl,new B.b0I(v,s),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,C.a_,a0,C.dl,a0,a0,a0,a0,a0,a0,a0,a0))],k)
if(s.h(0,a5)!=null)h.push(A.cb(N.fG,C.e_,new B.b0J(s),a0))
n.push(new A.c1(C.aT,a0,a0,C.b1,new A.J(C.av,A.P(A.b([m,j,C.b3,i,C.S,new A.hf(C.ac,8,8,C.ad,h,a0)],k),C.Z,C.t,C.u,0,C.y),a0),a0))}b3=b4.h(0,a1)
if(J.dA(b3==null?0:b3,0))n.push(A.aW(A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.afY,a0,a0,a0,a0,a0,new B.b0K(v),!1,a0,a0,a0,a0,a0,D.c3l,a0,A.j(A.f(b4.h(0,a1))+" owner(s) blocked: not paid",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,C.bz,a0),a0,C.b4,a0,a0))
b3=w.h(0,a2)
if(J.dA(b3==null?0:b3,0))n.push(A.aW(A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.afr,a0,a0,a0,a0,a0,new B.b0i(v),!1,a0,a0,a0,a0,a0,D.c9k,a0,A.j(A.f(w.h(0,a2))+" agreement(s) waiting",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,C.bz,a0),a0,C.aT,a0,a0))
C.i.H(o,n)}b3=t?"-":A.aN(p*q)
t=b4.h(0,"received_this_month")
t=A.aN(t==null?0:t)
s=b4.h(0,"to_check")
o.push(v.a2A("Money from subscriptions this month",C.dU,A.b([new B.h3(""+p,"Owners to pay this month",new B.b0j(v),a0),new B.h3(b3,"Expected",new B.b0k(v,q),a0),new B.h3(t,"Received this month",new B.b0l(v),a0),new B.h3(A.f(s==null?0:s),"Proofs to check",new B.b0m(v),a0)],k)))
b3=b4.h(0,"owners")
b3=A.f(b3==null?0:b3)
t=b4.h(0,"in_trial")
t=A.f(t==null?0:t)
s=b4.h(0,"paying")
s=A.f(s==null?0:s)
n=b4.h(0,a1)
n=A.f(n==null?0:n)
m=b4.h(0,"extended")
o.push(v.a2A("Subscription owners",G.ph,A.b([new B.h3(b3,"All owners",new B.b0n(v),a0),new B.h3(t,"In free month",new B.b0o(v),a0),new B.h3(s,"Paying",new B.b0p(v),a0),new B.h3(n,"Blocked (not paid)",new B.b0q(v),a0),new B.h3(A.f(m==null?0:m),"Free trial extended",new B.b0r(v),a0)],k)))
b3=w.h(0,"no_agreement")
b3=A.f(b3==null?0:b3)
t=w.h(0,a2)
t=A.f(t==null?0:t)
s=b4.h(0,"trial_requests")
o.push(v.a2B("Not decided yet",E.wO,A.b([new B.h3(b3,"No agreement yet",new B.b0t(b5),a0),new B.h3(t,"Agreements to accept",new B.b0u(v),a0),new B.h3(A.f(s==null?0:s),"Ask for a longer trial",new B.b0v(v),a0)],k),"No commission and no fee is charged until an agreement is accepted."))
o.push(C.ar)
b3=w.h(0,a9)
b3=A.f(b3==null?0:b3)
t=w.h(0,"commission_this_month")
o.push(A.aW(A.aJ(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.aeU,a0,a0,a0,a0,a0,new B.b0w(b5),!1,a0,a0,a0,a0,a0,D.c1M,a0,A.j("Commission owners: "+b3+" \xb7 "+A.aN(t==null?0:t)+" this month",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,C.bz,a0),a0,C.ak,a0,a0))
b3=w.h(0,a9)
b3=A.f(b3==null?0:b3)
t=w.h(0,"on_subscription")
o.push(new A.cO(C.bV,a0,a0,A.dj(E.G0,A.j("All agreements ("+b3+" commission / "+A.f(t==null?0:t)+" subscription)",a0,a0,a0,a0,a0,a0,a0,a0),new B.b0x(b5),a0),a0))
o.push(D.bXk)
b3=A.bg(C.fc,a0,a0,a0)
o.push(A.aq(a0,C.O,!1,a0,!0,C.D,a0,A.at(),a0,a0,a0,a0,a0,a0,2,A.ar(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.C("Search name or phone"),a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,!0,!1,a0,b3,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.C,!0,a0,!0,a0,!1,a0,C.Q,a0,a0,a0,a0,a0,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.b0y(v),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.L,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.I,a0,C.P,a0,a0,a0,a0))
o.push(C.S)
b3=A.b([],k)
for(f=0;f<8;++f){e=D.b1V[f]
b3.push(new A.J(C.fA,A.cR(a0,A.j(e.b,a0,a0,a0,a0,a0,a0,a0,a0),a0,new B.b0z(v,e),v.e===e.a,a0,a0),a0))}o.push(A.dw(A.ao(b3,C.A,C.t,C.u,0,a0),a0,C.C,a0,a0,a0,C.bq))
o.push(C.aA)
o.push(A.j(A.f(D.bmc.h(0,v.e))+": "+r.length,a0,a0,a0,a0,C.a9,a0,a0,a0))
if(r.length===0)o.push(D.bOF)
for(b3=r.length,f=0;f<r.length;r.length===b3||(0,A.G)(r),++f){d=r[f]
t=A.b([A.ao(A.b([new A.cH(1,C.aU,A.j(A.f(d.h(0,"name"))+" \xb7 "+A.f(d.h(0,"places"))+" place(s)",a0,a0,a0,a0,C.ey,a0,a0,a0),a0),v.aQu(d)],k),C.A,C.t,C.u,0,a0)],k)
if(d.h(0,a5)!=null)t.push(A.j(A.f(d.h(0,a5)),a0,a0,a0,a0,C.a9,a0,a0,a0))
t.push(C.b3)
t.push(A.j(v.aQw(d),a0,a0,a0,a0,V.AG,a0,a0,a0))
s=J.e(d.h(0,"agreed"),!0)?"Plan: "+H.bOp(d):"Agreement not accepted yet"
n=J.e(d.h(0,"agreed"),!0)?C.bh:C.aD
t.push(A.j(s,a0,a0,a0,a0,new A.H(!0,n,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0))
if(d.h(0,b0)!=null&&J.dA(d.h(0,b0),0)){s=d.h(0,b0)
n=A.aU("#,##0")
t.push(A.j("To pay this month: "+("N$ "+n.O(A.ac(s==null?0:s))),a0,a0,a0,a0,a0,a0,a0,a0))}if(d.h(0,b1)!=null)t.push(A.j(J.e(J.w(d.h(0,b1),"by"),"owner")?"Owner proposes: "+H.bOp(d.h(0,b1))+" (answer it)":"Waiting for the owner to accept",a0,a0,a0,a0,C.fV,a0,a0,a0))
s=d.h(0,b2)
if(J.dA(s==null?0:s,0))t.push(A.j("Free trial extended by "+A.f(d.h(0,b2))+" days",a0,a0,a0,a0,a0,a0,a0,a0))
if(J.e(d.h(0,"trial_asked"),!0))t.push(D.c1R)
t.push(C.aA)
s=A.b([],k)
if(J.e(d.h(0,a1),!0)&&u)s.push(A.cW(D.aeM,D.c4q,new B.b0A(v,d,q),A.cf(C.V,a0,D.A8,a0,a0,a0,a0)))
if(d.h(0,a5)!=null)s.push(A.cb(N.fG,C.e_,new B.b0B(d),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.A8,a0,a0,a0,a0,a0,a0,a0,a0)))
s.push(A.cb(D.aeu,D.c6c,new B.b0C(v,b5,d),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.A8,a0,a0,a0,a0,a0,a0,a0,a0)))
t.push(new A.hf(C.ac,6,6,C.ad,s,a0))
o.push(new A.c1(a0,a0,a0,C.b1,A.dD(!1,a0,!0,new A.J(C.av,A.P(t,C.Z,C.t,C.u,0,C.y),a0),a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,new B.b0E(v,b5,d),a0,a0,a0,a0,a0,a0,a0),a0))}o.push(C.S)
o.push(D.aby)
return A.bc(o,a0,C.aK,a0,C.R,!1)},
$S:912}
B.b0f.prototype={
$1(d){return!(J.e(d.h(0,"plan"),"commission")&&J.e(d.h(0,"agreed"),!0))},
$S:3}
B.b0g.prototype={
$1(d){var x=this.a
return x.length===0||C.p.n((A.f(d.h(0,"name"))+" "+A.f(d.h(0,"phone"))).toLowerCase(),x)},
$S:3}
B.b0h.prototype={
$0(){return this.a.yY(this.b)},
$S:0}
B.b0s.prototype={
$0(){return this.a.E8(this.b,this.c)},
$S:0}
B.b0D.prototype={
$0(){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a.h(0,"proof_path")
o=$.N().b
o===$&&A.a()
o=o.ay
o===$&&A.a()
x=7
return A.d(o.bh("subscription-proofs").qH(p,3600),$async$$0)
case 7:r=e
p=s.b
if(p.e==null){x=1
break}A.c3(null,null,!0,null,new B.b0e(r),p,null,!0,!0,y.z)
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.aj(m)
p=s.b
if(p.e!=null)A.bo(p,A.fv(q),!0)
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$$0,w)},
$S:1}
B.b0e.prototype={
$1(d){var x=null
return A.uJ(x,x,A.a51(A.zs(this.a,x,x,C.eK,x,!1,x,x,x)),x,x,x,x,C.i2,x,x,x)},
$S:159}
B.b0F.prototype={
$0(){return this.a.q3(this.b,!0)},
$S:0}
B.b0G.prototype={
$0(){return this.a.q3(this.b,!1)},
$S:0}
B.b0H.prototype={
$0(){return this.a.zb(this.b,!0)},
$S:0}
B.b0I.prototype={
$0(){return this.a.zb(this.b,!1)},
$S:0}
B.b0J.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.b0K.prototype={
$0(){return this.a.kP("paused")},
$S:0}
B.b0i.prototype={
$0(){return this.a.kP("to_agree")},
$S:0}
B.b0j.prototype={
$0(){return this.a.kP("due")},
$S:0}
B.b0k.prototype={
$0(){var x=this.b,w=this.a
return x==null?w.yY(x):w.kP("due")},
$S:0}
B.b0l.prototype={
$0(){return this.a.kP("paying")},
$S:0}
B.b0m.prototype={
$0(){return this.a.kP("waiting")},
$S:0}
B.b0n.prototype={
$0(){return this.a.kP("all")},
$S:0}
B.b0o.prototype={
$0(){return this.a.kP("trial")},
$S:0}
B.b0p.prototype={
$0(){return this.a.kP("paying")},
$S:0}
B.b0q.prototype={
$0(){return this.a.kP("paused")},
$S:0}
B.b0r.prototype={
$0(){return this.a.kP("extended")},
$S:0}
B.b0t.prototype={
$0(){var x=A.aK(new B.b0d(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.b0d.prototype={
$1(d){return D.a1v},
$S:z+5}
B.b0u.prototype={
$0(){return this.a.kP("to_agree")},
$S:0}
B.b0v.prototype={
$0(){return this.a.kP("all")},
$S:0}
B.b0w.prototype={
$0(){var x=A.aK(new B.b0c(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.b0c.prototype={
$1(d){return D.a78},
$S:z+10}
B.b0x.prototype={
$0(){var x=A.aK(new B.b0b(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.b0b.prototype={
$1(d){return D.a1w},
$S:z+5}
B.b0y.prototype={
$1(d){var x=this.a
return x.C(new B.b0a(x,d))},
$S:11}
B.b0a.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.b0z.prototype={
$1(d){return this.a.kP(this.b.a)},
$S:4}
B.b0E.prototype={
$0(){return this.a.a8Z(this.b,this.c)},
$S:0}
B.b0A.prototype={
$0(){return this.a.Ep(this.b,this.c)},
$S:0}
B.b0B.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.b0C.prototype={
$0(){return this.a.a8Z(this.b,this.c)},
$S:0}
B.bMf.prototype={
$1(d){return new A.dn(new B.bMe(this.a,this.b,this.c),null)},
$S:12}
B.bMe.prototype={
$2(d,e){var x=null,w=A.j(A.C("Newest version on the server")+": 0.2.0 \xb7 "+this.b,x,x,x,x,x,x,x,x),v=A.j(A.C("This phone")+": 0.2.0 \xb7 108",x,x,x,x,C.cC,x,x,x),u=A.C("What's new (optional)"),t=this.a,s=y.p
t=A.dw(A.P(A.b([w,v,C.S,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.c,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("e.g. New: shop and stock, Money by date"),x,x,x,x,x,x,x,x,u,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,300,x,3,2,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.fP(C.a1,x,new B.bMb(t,e),x,D.c2e,D.c3a,t.a)],s),C.Z,C.t,C.a4,0,C.y),x,C.C,x,x,x,C.R)
return A.cm(A.b([A.b1(C.aX,x,x,new B.bMc(d),x,x),A.b4(D.c8H,new B.bMd(d),A.cf(C.V,x,x,x,x,x,x))],s),x,t,D.aes,D.c0W)},
$S:29}
B.bMb.prototype={
$1(d){return this.b.$1(new B.bMa(this.a,d))},
$S:4}
B.bMa.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.bMc.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bMd.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bMg.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.a
s=t.a
r=t
x=3
return A.d(B.aZ3(u.b,C.p.ai(u.c.a.a),s),$async$$0)
case 3:v=r.b=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bO0.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=null,p="is_superadmin",o="role",n="created_at",m=r.b,l=m.h(0,"full_name")
l=A.j(l==null?"":l,q,q,q,q,C.bO,q,q,q)
if(J.e(m.h(0,p),!0))x="Super admin"
else{x=C.yL.h(0,m.h(0,o))
if(x==null)x=m.h(0,o)}x=[x]
w=r.c
v=w!=null
if(v)x.push(w)
u=r.a
t=u.a
if(t!=null)x.push(t)
if(m.h(0,n)!=null)x.push("joined "+A.as(m.h(0,n)))
x=A.j(C.i.aK(x," \xb7 "),q,q,q,q,C.a9,q,q,q)
t=y.p
s=A.b([],t)
if(v)s.push(new B.Id(C.iL,"Call",new B.bNU(w),q))
if(v)s.push(new B.Id(C.dT,"WhatsApp",new B.bNV(w,m),q))
if(u.a!=null)s.push(new B.Id(D.wI,"Email",new B.bNW(u),q))
l=A.b([l,x,C.eh,A.bH(C.ac,s,C.ad,8,8),C.oG],t)
x=r.d
if(x.kt("helpdesk"))u=!(J.e(m.h(0,p),!0)&&!x.f)
else u=!1
if(u)l.push(A.aJ(!1,C.a1,q,q,!0,q,q,q,!0,q,D.aeS,q,q,q,q,q,new B.bNX(d,r.e,m),!1,q,q,q,q,q,D.c5N,q,D.c8V,q,q,q))
if(x.kt("people")&&!r.f)l.push(A.aJ(!1,C.a1,q,q,!0,q,q,q,!0,q,D.afL,q,q,q,q,q,new B.bNY(d,r.e,m,r.r),!1,q,q,q,q,q,q,q,D.c8d,q,q,q))
if(x.f&&J.e(m.h(0,o),"admin")&&!J.e(m.h(0,p),!0)&&v)l.push(A.aJ(!1,C.a1,q,q,!0,q,q,q,!0,q,D.adO,q,q,q,q,q,new B.bNZ(d,r.e,w,m,r.r),!1,q,q,q,q,q,q,q,D.c7f,q,q,q))
if(x.kt("people")&&!r.f&&!J.e(m.h(0,"id"),x.a))l.push(A.aJ(!1,C.a1,q,q,!0,q,q,q,!0,q,D.afZ,q,q,q,q,q,new B.bO_(d,r.e,m,r.r),!1,q,q,q,q,q,D.caS,q,D.cau,q,q,q))
if(r.f)l.push(D.c4J)
return A.eO(!0,A.dw(A.P(l,C.aa,C.t,C.a4,0,C.y),q,C.C,C.L,q,q,C.R),!0,!1,C.a1,!0,!0)},
$S:46}
B.bNU.prototype={
$0(){return A.e8(A.cw("tel:"+this.a,0,null),C.c1)},
$S:0}
B.bNV.prototype={
$0(){return A.no(this.a,"Hello "+A.f(this.b.h(0,"full_name"))+", this is the NamStay team.")},
$S:0}
B.bNW.prototype={
$0(){return A.e8(A.cw("mailto:"+A.f(this.a.a)+"?subject="+A.i2(2,"NamStay",C.b0,!1),0,null),C.c1)},
$S:0}
B.bNX.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
x=2
return A.d(B.a_8(v.b,v.c),$async$$0)
case 2:return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bNY.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
x=2
return A.d(B.aoi(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bNZ.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
u=v.d.h(0,"admin_rights")
if(u==null)u=C.aL
x=2
return A.d(B.a_k(v.b,v.c,A.aC(u,!0,y.N)),$async$$0)
case 2:v.e.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bO_.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
x=2
return A.d(B.aog(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bHr.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(B.arn(u.b.h(0,"id")),$async$$0)
case 3:v=t.a=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bHs.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a
t.toString
x=y.p
t=A.P(A.b([A.e3(A.bRU(t,D.cfD),v,v),C.ar,D.c1E,D.c83],x),C.Z,C.t,C.a4,0,C.y)
x=A.b([],x)
w=this.b
if(w!=null)x.push(A.dj(C.ep,F.ZB,new B.bHp(u,w),v))
x.push(A.b4(R.nm,new B.bHq(d),v))
return A.cm(x,v,t,v,D.ca2)},
$S:7}
B.bHp.prototype={
$0(){return A.no(this.b,'NamStay password reset. Open NamStay \u2192 Log in \u2192 "I have a reset code from the NamStay team". Your code: '+A.f(this.a.a)+" (valid 24 hours). Then choose your new password.")},
$S:0}
B.bHq.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.bGw.prototype={
$1(d){return new A.dn(new B.bGv(this.a,this.b,this.c),null)},
$S:12}
B.bGv.prototype={
$2(d,e){var x,w=null,v=A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),this.b,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Full name"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),u=A.C("Phone (with +country code)"),t=y.p
u=A.b([v,C.ai,A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),this.c,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("+264811234567"),w,w,w,w,w,w,w,w,u,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,C.cQ,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w),C.ai],t)
v=this.a
x=v.a
if(x!=="admin")u.push(A.uM(A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Type"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),x,!1,D.bc1,w,new B.bGs(v,e),w,y.N))
v=A.P(u,C.A,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b1(C.aX,w,w,new B.bGt(d),w,w),A.b4(C.ch,new B.bGu(d),w)],t),w,v,w,D.c6R)},
$S:29}
B.bGs.prototype={
$1(d){return this.b.$1(new B.bGr(this.a,d))},
$S:31}
B.bGr.prototype={
$0(){var x=this.b
if(x==null)x=this.a.a
return this.a.a=x},
$S:0}
B.bGt.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bGu.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bGx.prototype={
$0(){var x=this,w=x.b.h(0,"id"),v=C.p.ai(x.c.a.a),u=x.a.a,t=$.N().b
t===$&&A.a()
return t.a_("admin_update_user",A.I(["p_user",w,"p_name",v,"p_phone",x.d,"p_role",u],y.N,y.z),y.H)},
$S:1}
B.bGn.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c37,C.ar,A.j("Type the name to confirm: "+A.f(this.a.h(0,"full_name")),x,x,x,x,C.aH,x,x,x),C.aA,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],w),C.Z,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b1(C.aX,x,x,new B.bGl(d),x,x),A.b4(D.Zq,new B.bGm(d),A.cf(C.a_,x,x,x,x,x,x))],w),x,v,x,D.c6h)},
$S:7}
B.bGl.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bGm.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bGo.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_delete_user",A.I(["p_user",x,"p_confirm_name",w],y.N,y.z),y.H)},
$S:1}
B.bJS.prototype={
$1(d){return d!=="full"&&d!=="bank"&&d!=="namstay_bank"},
$S:18}
B.bJT.prototype={
$1(d){return new A.dn(new B.bJR(this.a,this.b,this.c),null)},
$S:12}
B.bJR.prototype={
$2(d,e){var x,w,v,u=null,t=this.a==null,s=A.j(t?"Add a team member":"Team rights",u,u,u,u,u,u,u,u),r=y.p,q=A.b([],r)
if(t)C.i.H(q,A.b([D.c0V,C.S,A.aq(u,C.O,!1,u,!0,C.D,u,A.at(),this.b,u,u,u,u,u,2,A.ar(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.C("Their phone number"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.C,!0,u,!0,u,!1,u,C.Q,u,u,u,u,C.cQ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.L,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.P,u,u,u,u),C.ai],r))
q.push(D.c4z)
for(t=D.Sa.gct(),t=t.gN(t),x=this.c;t.p();){w=t.gF()
v=x.n(0,w.a)
q.push(A.auz(C.a1,new B.bJO(e,x,w),A.j(w.b,u,u,u,u,u,u,u,u),v))}t=A.dw(A.P(q,C.Z,C.t,C.a4,0,C.y),u,C.C,u,u,u,C.R)
return A.cm(A.b([A.b1(C.aX,u,u,new B.bJP(d),u,u),A.b4(C.ch,new B.bJQ(d),u)],r),u,t,u,s)},
$S:29}
B.bJO.prototype={
$1(d){return this.a.$1(new B.bJN(d,this.b,this.c))},
$S:67}
B.bJN.prototype={
$0(){var x=this.b,w=this.c.a
return this.a===!0?x.G(0,w):x.K(0,w)},
$S:0}
B.bJP.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bJQ.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bJU.prototype={
$0(){var x=this.b
x=A.O(x,A.v(x).c)
return B.bWa(this.a,!0,x)},
$S:1}
B.bNa.prototype={
$1(d){var x,w,v=this,u=null,t=v.a,s=v.b,r=y.p,q=A.P(A.b([A.j(t+" stays blocked until a payment is confirmed.",u,u,u,u,C.aH,u,u,u),C.ai,D.c3n,C.ai,A.j("Reason given: "+s,u,u,u,u,C.a9,u,u,u)],r),C.Z,C.t,C.a4,0,C.y)
r=A.b([],r)
x=v.c
w=x!=null
if(w)r.push(A.dj(C.iP,C.e_,new B.bN6(x),u))
if(w)r.push(A.dj(C.ep,C.i3,new B.bN7(x,t,s),u))
x=v.d
if(x!=null)r.push(A.dj(D.ags,D.c0w,new B.bN8(x,t,s),u))
r.push(A.b4(C.nn,new B.bN9(d),u))
return A.cm(r,u,q,u,D.c3K)},
$S:7}
B.bN6.prototype={
$0(){return A.e8(A.cw("tel:"+this.a,0,null),C.c1)},
$S:0}
B.bN7.prototype={
$0(){return A.no(this.a,"Hello "+this.b+", this is the NamStay team. We could not confirm your subscription payment: "+this.c+". Please pay and upload a clear proof in NamStay (More \u2192 Subscription).")},
$S:0}
B.bN8.prototype={
$0(){return A.e8(A.cw("mailto:"+this.a+"?subject="+A.i2(2,"NamStay subscription payment",C.b0,!1)+"&body="+A.i2(2,"Hello "+this.b+",\n\nWe could not confirm your NamStay subscription payment: "+this.c+".\n\nPlease pay and upload a clear proof in NamStay (More \u2192 Subscription).\n\nThe NamStay team",C.b0,!1),0,null),C.c1)},
$S:0}
B.bN9.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.bdp.prototype={
$0(){var x=0,w=A.o(y.i),v,u=this,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=A
x=3
return A.d(B.ar_(),$async$$0)
case 3:s=e
x=4
return A.d(A.a0l(u.a.d),$async$$0)
case 4:v=new t.a_(s,e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:198}
B.bdq.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="open",i="answered",h="phone",g=e.a
if(g==null)g=A.E(y.N,y.z)
x=y.p
w=A.b([],x)
v=g.h(0,j)
v=A.f(v==null?0:v)
u=g.h(0,i)
u=A.f(u==null?0:u)
t=g.h(0,"closed")
v=[new A.a_(j,"Waiting for us ("+v+")"),new A.a_(i,"Answered ("+u+")"),new A.a_("closed","Closed ("+A.f(t==null?0:t)+")"),C.kZ]
u=v.length
t=this.a
s=0
for(;s<u;++s){r=v[s]
w.push(new A.J(C.fA,A.cR(k,A.j(r.b,k,k,k,k,k,k,k,k),k,new B.bdm(t,r),t.d===r.a,k,k),k))}x=A.b([A.cJ(A.bc(w,k,k,k,C.bq,!1),40,k),C.S,D.c7j,C.S],x)
w=e.b
v=J.aH(w)
if(v.gY(w))x.push(D.aaH)
for(w=v.gN(w),v=y.s;w.p();){u=w.gF()
t=J.e(u.h(0,"status"),j)?C.aT:k
q=A.j(A.f(u.h(0,"name"))+" \xb7 "+A.f(u.h(0,"subject")),k,k,k,k,C.a3,k,k,k)
p=u.h(0,"role")
o=C.yL.h(0,p)
p=[o==null?A.f(p):o]
if(u.h(0,h)!=null)p.push(u.h(0,h))
if(u.h(0,"place")!=null)p.push(u.h(0,"place"))
p=C.i.aK(p," \xb7 ")
o=J.e(u.h(0,"last_from_team"),!0)?"Us":"Client"
n=u.h(0,"last_body")
n=A.f(n==null?"":n)
m=A.ci(u.h(0,"updated_at"))
l=u.h(0,"agent")==null?"":" \xb7 agent "+A.f(u.h(0,"agent"))
l=A.j(C.i.aK(A.b([p,o+": "+n,"Updated "+m+l],v),"\n"),4,C.bk,k,k,k,k,k,k)
p=u.h(0,h)==null?k:A.cF(k,k,k,D.x7,k,k,new B.bdn(u),k,k,k,k,k)
x.push(new A.c1(t,k,k,C.b1,A.aJ(!1,k,k,k,!0,k,k,k,!0,!0,k,k,k,k,k,k,new B.bdo(d,u,f),!1,k,k,k,k,k,l,k,q,k,p,k),k))}return A.bc(x,k,C.aK,k,C.R,!1)},
$S:914}
B.bdm.prototype={
$1(d){var x=this.a
return x.C(new B.bdl(x,this.b))},
$S:4}
B.bdl.prototype={
$0(){var x=this.a
x.d=this.b.a
x.e=new A.bK()},
$S:0}
B.bdn.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.bdo.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A.aK(new B.bdk(v.b),!1,null,y.z)
x=2
return A.d(A.K(v.a,!1).ak(u),$async$$0)
case 2:v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bdk.prototype={
$1(d){var x=this.a
return new A.on(x.h(0,"id"),x,null)},
$S:107}
B.bdB.prototype={
$0(){var x=this.a
x.r=!0
if(this.b){C.i.aa(x.f)
x.w=!1}},
$S:0}
B.bdC.prototype={
$0(){var x=this.a,w=this.b
C.i.H(x.f,w)
x.w=J.cl(w)<100
x.x=null},
$S:0}
B.bdD.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.bdE.prototype={
$0(){return this.a.r=!1},
$S:0}
B.bdA.prototype={
$1(d){var x,w,v,u,t,s=null,r="actor_role",q=this.b,p=q.h(0,"summary")
p=A.j(p==null?"":p,s,s,s,s,C.cK,s,s,s)
x=q.h(0,"actor_name")
x=A.f(x==null?"":x)
w=q.h(0,r)==null?"":" ("+A.f(q.h(0,r))+")"
v=q.h(0,"action")
u=D.Sc.h(0,v)
v=u==null?v:u
v=A.b([p,A.j(x+w+" \xb7 "+v+" \xb7 "+A.ci(q.h(0,"at")),s,s,s,s,C.a9,s,s,s),C.ar],y.p)
p=this.c
if(p==null)v.push(D.c1k)
else if(J.e(q.h(0,"action"),"update"))for(q=y.f.a(p).gct(),q=q.gN(q),p=y.o;q.p();){x=q.gF()
w=A.f(x.a)
x=x.b
u=J.aH(x)
t=u.h(x,"from")
if(t==null)t="(empty)"
else t=typeof t=="string"?t:C.bo.o3(t,s)
x=u.h(x,"to")
if(x==null)x="(empty)"
else x=typeof x=="string"?x:C.bo.o3(x,s)
x=A.b([new A.fQ(w+": ",s,s,C.bJ,s,s,s,s,s,s,C.a3),new A.fQ(t,s,s,C.bJ,s,s,s,s,s,s,D.ce1),D.cbK,new A.fQ(x,s,s,C.bJ,s,s,s,s,s,s,C.nu)],p)
v.push(new A.J(C.eH,A.c0o(new A.fQ(s,x,s,C.bJ,s,s,s,s,s,s,s),s,s),s))}else v.push(A.bRU(A.c1y(p,s,"  "),D.cdg))
return A.eO(!0,new A.J(C.L,A.dw(A.P(v,C.aa,C.t,C.a4,0,C.y),s,C.C,s,s,s,C.R),s),!0,!1,C.a1,!0,!0)},
$S:46}
B.bdF.prototype={
$1(d){var x=this.a
x.e=d
x.vj(!0)},
$S:11}
B.bdG.prototype={
$1(d){var x=this.a
x.d=d
x.vj(!0)},
$S:31}
B.bdH.prototype={
$0(){return this.a.aHc(this.b)},
$S:0}
B.bdI.prototype={
$0(){return this.a.aHd()},
$S:0}
B.b67.prototype={
$0(){return B.a0i(this.a.gUj())},
$S:13}
B.b68.prototype={
$3(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="#,##0",e="client_owes",d="booking_status",a0=J.cz(a4),a1=a0.dz(a4,0,new B.b62()),a2=A.E(y.N,y.D)
for(x=a0.gN(a4);x.p();){w=x.gF()
J.fe(a2.c1(A.f(w.h(0,"guesthouse")),new B.b63()),w)}x=this.a
w=A.cF(g,g,g,G.iS,g,g,new B.b64(x),g,g,g,g,g)
v=A.aP(A.j(""+A.ah(x.gUj())+"-"+C.p.cN(C.o.j(A.an(x.gUj())),2,"0"),g,g,g,g,C.bM,C.aY,g,g),1)
u=y.p
x=A.b([A.ao(A.b([w,v,A.cF(g,g,g,C.bz,g,g,x.d===0?g:new B.b65(x),g,g,g,g,g)],u),C.A,C.t,C.u,0,g),A.j(""+a0.gv(a4)+" booking(s) \xb7 commission "+A.aN(a1),g,g,g,g,C.bM,g,g,g)],u)
if(a0.gY(a4))x.push(D.ab1)
for(a0=new A.dO(a2,a2.$ti.i("dO<1,2>")).gN(0),w=y.s;a0.p();){t=a0.d
v=t.a
s=t.b
r=J.cz(s)
q=r.dz(s,0,new B.b66())
p=A.aU(f)
v=A.b([new A.c8(v+" \xb7 "+("N$ "+p.O(A.ac(q==null?0:q))),g,g)],u)
for(s=r.gN(s);s.p();){r=s.gF()
q=r.h(0,e)
q=J.dA(q==null?0:q,0)?C.aT:g
p=A.j(A.f(r.h(0,"client"))+" \xb7 "+A.f(r.h(0,"room")),g,g,g,g,C.a3,g,g,g)
o=A.f(r.h(0,"ref"))
n=A.as(r.h(0,"check_in"))
m=A.as(r.h(0,"check_out"))
if(J.e(r.h(0,d),"checked_in"))l="inside now"
else l=J.e(r.h(0,d),"checked_out")?"left":"paid, not arrived"
k=r.h(0,"total_nad")
j=A.aU(f)
k=j.O(A.ac(k==null?0:k))
j=r.h(0,"paid_nad")
i=A.aU(f)
j=i.O(A.ac(j==null?0:j))
i=r.h(0,e)
if(J.dA(i==null?0:i,0)){i=r.h(0,e)
h=A.aU(f)
i=" \xb7 CLIENT STILL OWES THE GUESTHOUSE "+("N$ "+h.O(A.ac(i==null?0:i)))}else i=""
h=r.h(0,"invoice_no")
o=A.j(C.i.aK(A.b([o+" \xb7 "+n+" \u2192 "+m+" \xb7 "+l,"Stay "+("N$ "+k)+" \xb7 client paid "+("N$ "+j)+i,"Invoice: "+A.f(h==null?"-":h)+" ("+A.f(r.h(0,"invoice_status"))+")"],w),"\n"),g,g,g,g,g,g,g,g)
r=r.h(0,"commission")
n=A.aU(f)
v.push(new A.c1(q,g,g,C.eH,A.aJ(!1,g,g,g,!0,g,g,g,!0,!0,g,g,g,g,g,g,g,!1,g,g,g,g,g,o,g,p,g,A.j("N$ "+n.O(A.ac(r==null?0:r)),g,g,g,g,C.hu,g,g,g),g),g))}C.i.H(x,v)}return A.bc(x,g,C.aK,g,C.R,!1)},
$S:53}
B.b62.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.ap(x==null?0:x)},
$S:47}
B.b63.prototype={
$0(){return A.b([],y.t)},
$S:343}
B.b64.prototype={
$0(){var x=this.a
return x.C(new B.b61(x))},
$S:0}
B.b61.prototype={
$0(){return this.a.d++},
$S:0}
B.b65.prototype={
$0(){var x=this.a
return x.C(new B.b60(x))},
$S:0}
B.b60.prototype={
$0(){return this.a.d--},
$S:0}
B.b66.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.ap(x==null?0:x)},
$S:47}
B.aq_.prototype={
$3(a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="agreed_at",e="waiting_for",d=this.a,a0=d.c,a1=a0==null
if(a1)x=a3
else{d=J.d1(a3,new B.apX(d))
x=A.O(d,d.$ti.i("z.E"))}d=y.p
w=A.b([],d)
for(v=D.yO.gcW(),v=v.gN(v),a1=!a1,u=J.cz(x);v.p();){t=v.gF()
if(!a1||a0===t){s=A.b([new A.c8(A.f(D.yO.h(0,t))+" ("+u.dj(x,new B.apY(t)).gv(0)+")",g,g)],d)
for(r=u.dj(x,new B.apZ(t)),q=J.bi(r.a),r=new A.hF(q,r.b),p=t==="none",o=t==="subscription",t=t==="commission";r.p();){n=q.gF()
if(t)m=F.kr
else m=o?C.pv:E.wO
m=A.bg(m,p?C.aD:C.W,g,g)
l=A.f(n.h(0,"guesthouse"))
k=n.h(0,"town")
l=A.j(l+" \xb7 "+A.f(k==null?"":k),g,g,g,g,C.aH,g,g,g)
k=A.f(n.h(0,"owner_name"))
j=n.h(0,"owner_phone")
j=A.f(j==null?"":j)
i=n.h(0,"rate")!=null?" \xb7 "+A.f(n.h(0,"rate")):""
h=n.h(0,f)!=null?" \xb7 since "+A.as(n.h(0,f)):""
n=n.h(0,e)!=null?" \xb7 waiting for "+A.f(n.h(0,e))+" to accept":""
s.push(A.aJ(!1,C.a1,!0,g,!0,g,g,g,!0,g,m,g,g,g,g,g,g,!1,g,g,g,g,g,A.j(k+" \xb7 "+j+i+h+n,g,g,g,g,g,g,g,g),g,l,g,g,g))}C.i.H(w,s)}}return A.bc(w,g,C.aK,g,C.R,!1)},
$S:53}
B.apX.prototype={
$1(d){return J.e(d.h(0,"plan"),this.a.c)},
$S:3}
B.apY.prototype={
$1(d){return J.e(d.h(0,"plan"),this.a)},
$S:3}
B.apZ.prototype={
$1(d){return J.e(d.h(0,"plan"),this.a)},
$S:3}
B.bEN.prototype={
$0(){return this.a.e=new A.bK()},
$S:0}
B.bES.prototype={
$1(d){var x=null,w="guest_phone",v=this.a,u=A.j("Remind "+A.f(v.h(0,"guest_name")),x,x,x,x,x,x,x,x),t=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,C.fd,C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,6,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),s=A.b([A.b1(C.aX,x,x,new B.bEO(d),x,x)],y.p)
if(v.h(0,w)!=null)s.push(A.b1(C.i3,x,x,new B.bEP(d),x,x))
if(v.h(0,w)!=null)s.push(A.b1(D.c4U,x,x,new B.bEQ(d),x,x))
s.push(A.b4(A.j(J.e(v.h(0,"has_app"),!0)?"Send in the app":"Save reminder",x,x,x,x,x,x,x,x),new B.bER(d),x))
return A.cm(s,x,t,x,u)},
$S:7}
B.bEO.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.bEP.prototype={
$0(){A.K(this.a,!1).U("wa")
return null},
$S:0}
B.bEQ.prototype={
$0(){A.K(this.a,!1).U("sms")
return null},
$S:0}
B.bER.prototype={
$0(){A.K(this.a,!1).U("app")
return null},
$S:0}
B.bET.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_remind_guest",A.I(["p_debt",x,"p_text",w],y.N,y.z),y.H)},
$S:1}
B.bF2.prototype={
$1(d){var x=this.a
return x.C(new B.bF1(x,this.b))},
$S:4}
B.bF1.prototype={
$0(){var x=this.a
x.d=this.b.a
x.e=new A.bK()},
$S:0}
B.bF3.prototype={
$0(){return B.aqL(this.a.d)},
$S:13}
B.bF4.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p="status",o="listed",n="open",m="days_left",l=null,k="guest_phone",j="guest_email",i=y.p,h=A.b([],i),g=J.aH(e)
if(g.gY(e))h.push(D.aaL)
for(g=g.gN(e),x=this.a;g.p();){w=g.gF()
if(J.e(w.h(0,p),o))v=C.b4
else{if(J.e(w.h(0,p),n)){v=w.h(0,m)
v=J.Df(v==null?30:v,5)}else v=!1
v=v?C.aT:l}u=A.f(w.h(0,"guest_name"))
t=w.h(0,"owed")
s=A.aU("#,##0")
u=A.j(u+" \xb7 owes "+("N$ "+s.O(A.ac(t==null?0:t))),l,l,l,l,C.ey,l,l,l)
t=w.h(0,k)
t=A.f(t==null?"no phone":t)
s=w.h(0,j)!=null?" \xb7 "+A.f(w.h(0,j)):""
r=J.e(w.h(0,"has_app"),!0)?" \xb7 has NamStay":""
r=A.j(t+s+r,l,l,l,l,l,l,l,l)
s=A.j(A.f(w.h(0,"guesthouse"))+" \xb7 "+A.f(w.h(0,"room"))+" \xb7 "+A.f(w.h(0,"booking_ref"))+" \xb7 "+A.as(w.h(0,"check_in"))+" \u2192 "+A.as(w.h(0,"check_out")),l,l,l,l,C.ax,l,l,l)
if(J.e(w.h(0,p),n))t="Pay by "+A.as(w.h(0,"due_at"))+" ("+A.f(w.h(0,m))+" day(s) left) \xb7 "+A.f(w.h(0,"reminders"))+" reminder(s)"
else t=J.e(w.h(0,p),o)?"ON THE UNPAID LIST":w.h(0,p)
q=J.e(w.h(0,p),o)?C.a_:C.bh
u=A.b([u,r,s,A.j(t,l,l,l,l,new A.H(!0,q,l,l,l,l,l,C.br,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)],i)
if(J.e(w.h(0,p),n)||J.e(w.h(0,p),o)){t=A.b([],i)
if(w.h(0,k)!=null)t.push(A.dj(N.fG,C.e_,new B.bEY(w),l))
t.push(A.dj(D.afc,E.Zp,new B.bEZ(x,w),l))
if(w.h(0,"guesthouse_phone")!=null)t.push(A.dj(D.adW,D.c8t,new B.bF_(w),l))
t.push(A.b1(D.ZO,l,l,new B.bF0(x,d,w),l,l))
u.push(new A.hf(C.ac,4,0,C.ad,t,l))}h.push(new A.c1(v,l,l,C.b1,new A.J(C.av,A.P(u,C.Z,C.t,C.u,0,C.y),l),l))}return A.P(h,C.aa,C.t,C.u,0,C.y)},
$S:118}
B.bEY.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"guest_phone"),0,null),C.c1)},
$S:0}
B.bEZ.prototype={
$0(){return this.a.E_(this.b)},
$S:0}
B.bF_.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"guesthouse_phone"),0,null),C.c1)},
$S:0}
B.bF0.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=new A.ag(C.a7,$.a3())
t=v.b
x=4
return A.d(A.c3(null,null,!0,null,new B.bEW(u),t,null,!0,!0,y.y),$async$$0)
case 4:s=e===!0
if(s){x=2
break}else e=s
x=3
break
case 2:s=t.e!=null
if(s){x=5
break}else e=s
x=6
break
case 5:x=7
return A.d(A.ae(t,new B.bEX(v.c,u),"Cancelled"),$async$$0)
case 7:case 6:case 3:if(e)v.a.a8w()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bEW.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Why? (e.g. the guesthouse made a mistake)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b1(C.aX,x,x,new B.bEU(d),x,x),A.b4(D.ZO,new B.bEV(d),x)],y.p),x,w,x,D.c60)},
$S:7}
B.bEU.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bEV.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bEX.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("cancel_guest_debt",A.I(["p_debt",x,"p_reason",w],y.N,y.z),y.H)},
$S:1}
B.ble.prototype={
$0(){var x,w=this,v=w.a
v.f=w.b
x=w.c
if(x!=null)v.d=x
v.e=w.d
v.w=new A.bK()},
$S:0}
B.blf.prototype={
$0(){return this.a.w=new A.bK()},
$S:0}
B.bl6.prototype={
$1(d){var x=null,w=this.b,v=this.a
return A.c_X(A.b([A.c_Y(A.j("Last month ("+v.Kk(w)+")",x,x,x,x,x,x,x,x),new B.bl4(d,w)),A.c_Y(A.j("This month so far ("+v.Kk(new A.am(Date.now(),0,!1))+")",x,x,x,x,x,x,x,x),new B.bl5(d)),D.bOI],y.p),D.c4H)},
$S:329}
B.bl4.prototype={
$0(){A.K(this.a,!1).U(this.b)
return null},
$S:0}
B.bl5.prototype={
$0(){var x=A.ax(A.ah(new A.am(Date.now(),0,!1)),A.an(new A.am(Date.now(),0,!1)),1,0,0,0,0)
A.K(this.a,!1).U(x)
return null},
$S:0}
B.bl7.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(B.arh(u.b),$async$$0)
case 3:v=t.a=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.blc.prototype={
$1(d){return A.b([],y.t)},
$S:106}
B.bld.prototype={
$1(d){var x,w,v,u,t,s,r=null,q="owner_phone",p="action",o="block",n=this.b,m=n.h(0,"owner_name")
m=A.j(m==null?"":m,r,r,r,r,C.dp,r,r,r)
x=n.h(0,"guesthouses")
x=A.f(x==null?"":x)
w=n.h(0,q)
x=A.j(x+" \xb7 "+A.f(w==null?"":w),r,r,r,r,C.a9,r,r,r)
w=y.p
v=A.b([],w)
if(n.h(0,q)!=null)v.push(A.cb(C.iP,C.e_,new B.bl8(n),r))
if(n.h(0,q)!=null)v.push(A.cb(C.ep,C.i3,new B.bl9(n),r))
u=this.a
if(!J.e(n.h(0,"blocked"),!0))v.push(A.cW(D.agG,D.cah,new B.bla(u,d,n),A.cf(C.a_,r,r,r,r,r,r)))
else v.push(A.cW(D.aer,D.Zn,new B.blb(u,d,n),A.cf(C.V,r,r,r,r,r,r)))
n=A.b([m,x,C.ai,A.bH(C.ac,v,C.ad,8,8),D.bXv],w)
m=this.c
x=J.aH(m)
if(x.gY(m))n.push(D.c9o)
for(m=x.gN(m);m.p();){x=m.gF()
w=J.e(x.h(0,p),o)?G.m1:G.pj
w=A.bg(w,J.e(x.h(0,p),o)?C.a_:C.V,r,r)
v=J.e(x.h(0,p),o)?"Blocked":"Unblocked"
u=x.h(0,"admin_name")
v=A.j(v+" by "+A.f(u==null?"-":u),r,r,r,r,r,r,r,r)
u=A.ci(x.h(0,"at"))
t=A.f(x.h(0,"reason"))
x=x.h(0,"outstanding")
if(x==null)x=0
s=A.aU("#,##0")
n.push(A.aJ(!1,C.a1,!0,r,!0,r,r,r,!0,r,w,r,r,r,r,r,r,!1,r,r,r,r,r,A.j(u+" \xb7 "+t+" \xb7 outstanding "+("N$ "+s.O(A.ac(x))),r,r,r,r,r,r,r,r),r,v,r,r,r))}return A.eO(!0,A.dw(A.P(n,C.aa,C.t,C.a4,0,C.y),r,C.C,C.L,r,r,C.R),!0,!1,C.a1,!0,!0)},
$S:46}
B.bl8.prototype={
$0(){return A.e8(A.cw("tel:"+this.a.h(0,"owner_phone"),0,null),C.c1)},
$S:0}
B.bl9.prototype={
$0(){var x=this.a
return A.no(x.h(0,"owner_phone"),"Hello "+A.f(x.h(0,"owner_name"))+", this is NamStay Billing. Invoice "+A.f(x.h(0,"invoice_no"))+" of N$ "+A.f(x.h(0,"balance"))+" is still open. Please pay and upload the proof in the app.")},
$S:0}
B.bla.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.b,!1).U(null)
x=2
return A.d(v.a.y0(v.c,!0),$async$$0)
case 2:return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.blb.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.b,!1).U(null)
x=2
return A.d(v.a.y0(v.c,!1),$async$$0)
case 2:return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bl2.prototype={
$1(d){var x="owner_name",w=null,v=this.a,u=this.b,t=A.j(v?"Block "+A.f(u.h(0,x))+"?":"Unblock "+A.f(u.h(0,x))+"?",w,w,w,w,w,w,w,w),s=y.p,r=A.b([],s)
if(v)C.i.H(r,A.b([A.j("Outstanding: "+A.aN(u.h(0,"balance"))+" on this invoice.",w,w,w,w,C.dm,w,w,w),D.c6e],s))
else r.push(D.c2J)
r.push(C.S)
r.push(A.aq(w,C.O,!1,w,!0,C.D,w,A.at(),this.c,w,w,w,w,w,2,A.ar(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.C("Reason (saved in the history)"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.C,!0,w,!0,w,!1,w,C.Q,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.L,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.P,w,w,w,w))
u=A.P(r,C.Z,C.t,C.a4,0,C.y)
r=A.b1(C.aX,w,w,new B.bl0(d),w,w)
return A.cm(A.b([r,A.b4(A.j(v?"Block":"Unblock",w,w,w,w,w,w,w,w),new B.bl1(d),w)],s),w,u,w,t)},
$S:7}
B.bl0.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bl1.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bl3.prototype={
$0(){var x,w="owner_id",v=this.b,u=this.c
if(this.a)v=B.aqF(v.h(0,w),u.a.a)
else{v=v.h(0,w)
u=u.a.a
x=$.N().b
x===$&&A.a()
u=x.a_("admin_lift_block",A.I(["p_owner",v,"p_reason",u],y.N,y.z),y.H)
v=u}return v},
$S:1}
B.blC.prototype={
$0(){var x=0,w=A.o(y.C),v,u=this,t,s,r,q,p,o
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.aqO(),$async$$0)
case 3:t=e
s=u.a
x=s.f===0?4:6
break
case 4:x=7
return A.d(B.aqP(s.d),$async$$0)
case 7:x=5
break
case 6:e=A.b([],y.t)
case 5:r=e
case 8:switch(s.f){case 1:x=10
break
case 2:x=11
break
case 3:x=12
break
case 5:x=13
break
default:x=14
break}break
case 10:x=15
return A.d(B.a0i(s.ga8y()),$async$$0)
case 15:s=e
x=9
break
case 11:x=16
return A.d(B.aqI(30).dK(new B.bls()),$async$$0)
case 16:s=e
x=9
break
case 12:x=17
return A.d(B.aqS(90).dK(new B.blt()),$async$$0)
case 17:s=e
x=9
break
case 13:s=y.G
q=A
p=A
o=A
x=18
return A.d(B.aqG(60),$async$$0)
case 18:s=q.O(new p.dt(o.b([e],y.q),s),s.i("z.E"))
x=9
break
case 14:s=A.b([],y.t)
x=9
break
case 9:v=new A.br(t,r,s)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:367}
B.bls.prototype={
$1(d){return A.b([],y.t)},
$S:106}
B.blt.prototype={
$1(d){return A.b([],y.t)},
$S:106}
B.blD.prototype={
$3(b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2="overdue",a3="owner_name",a4="invoice_no",a5="amount_nad",a6="#,##0",a7="status",a8="created_at",a9="guesthouse",b0="flagged",b1="said_stayed_outside",b2=b4.a
if(b2==null)return D.aaz
x=y.p
w=A.ao(A.b([D.abq,A.nM("How NamStay Billing works","1. Owners on commission get an invoice on the 1st of each month for the bookings made through NamStay.\n2. They pay into the NamStay bank account and upload the proof with its reference.\n3. Check the money in the bank, then confirm it with the bank reference. The invoice becomes Paid.\n4. If an invoice stays unpaid, open it and block the owner (by hand only). Unblock when paid.\n\nTap a box at the top to see those invoices.")],x),C.A,C.t,C.u,0,a1)
v=b2.h(0,"invoiced")
v=A.aN(v==null?0:v)
u=this.a
t=b2.h(0,"paid")
t=A.aN(t==null?0:t)
s=b2.h(0,"outstanding")
s=A.aN(s==null?0:s)
r=b2.h(0,a2)
r=A.aN(r==null?0:r)
q=b2.h(0,"overdue_count")
q=A.f(q==null?0:q)
p=b2.h(0,"blocked")
v=M.EX(1.6,A.b([new B.xj(v,"Invoiced (all time)",C.bh,new B.blm(u),a1),new B.xj(t,"Paid",C.V,new B.bln(u),a1),new B.xj(s,"Outstanding",C.aD,new B.blo(u),a1),new B.xj(r,"Overdue ("+q+")",C.a_,new B.blu(u),a1),new B.xj(A.f(p==null?0:p),"Blocked \u2014 outstanding payment",C.a_,new B.blv(u),a1)],x),8,8,190,C.ef,!0)
t=A.b([],x)
for(o=0;o<7;++o){n=D.b0k[o]
t.push(A.cR(a1,A.j(n.b,a1,a1,a1,a1,a1,a1,a1,a1),a1,new B.blw(u,n),u.f===n.a,a1,a1))}t.push(A.cb(F.x9,D.c7i,u.gaBc(),a1))
w=A.b([w,v,C.S,A.bH(C.ac,t,C.ad,8,8),C.S],x)
v=u.f
if(v===0){v=A.b([],x)
for(o=0;o<4;++o){m=D.b02[o]
v.push(A.cR(a1,A.j(m.b,a1,a1,a1,a1,a1,a1,a1,a1),a1,new B.blx(u,m),u.d===m.a,a1,a1))}if(u.e)v.push(D.a5F)
x=A.b([A.bH(C.ac,v,C.ad,0,6),C.S],x)
v=b4.b
t=J.cz(v)
if(!t.dj(v,new B.bly(u)).gN(0).p())x.push(D.aay)
for(v=t.dj(v,new B.blz(u)),t=J.bi(v.a),v=new A.hF(t,v.b),s=y.s;v.p();){r=t.gF()
q=J.e(r.h(0,a2),!0)?C.b4:a1
p=r.h(0,"guesthouses")
p=A.f(p==null?r.h(0,a3):p)
l=r.h(0,a4)
p=A.j(p+" \xb7 "+A.f(l==null?"":l),a1,a1,a1,a1,C.a3,a1,a1,a1)
l=A.f(r.h(0,a3))
k=C.p.a7(A.aF(r.h(0,"period")),0,7)
j=A.f(r.h(0,"bookings"))
i=r.h(0,a5)
h=A.aU(a6)
i=h.O(A.ac(i==null?0:i))
h=r.h(0,"paid_nad")
g=A.aU(a6)
h=g.O(A.ac(h==null?0:h))
g=r.h(0,"balance")
f=A.aU(a6)
g=f.O(A.ac(g==null?0:g))
f=A.as(r.h(0,"due_date"))
e=J.e(r.h(0,a2),!0)?" \xb7 OVERDUE":""
d=J.e(r.h(0,"blocked"),!0)?" \xb7 BLOCKED":""
d=A.j(C.i.aK(A.b([l+" \xb7 "+k+" \xb7 "+j+" booking(s)","Owed "+("N$ "+i)+" \xb7 paid "+("N$ "+h)+" \xb7 balance "+("N$ "+g),"Due "+f+e+d],s),"\n"),a1,a1,a1,a1,a1,a1,a1,a1)
switch(r.h(0,a7)){case"paid":l=C.zf
break
case"partly_paid":l=D.bRW
break
case"void":l=D.bS2
break
default:l=D.bSa
break}x.push(new A.c1(q,a1,a1,C.b1,A.aJ(!1,a1,a1,a1,!0,a1,a1,a1,!0,!0,a1,a1,a1,a1,a1,a1,new B.blA(u,r),!1,a1,a1,a1,a1,a1,d,a1,p,a1,l,a1),a1))}C.i.H(w,x)}else if(v===3){x=A.b([D.c1W],x)
v=b4.c
u=J.aH(v)
if(u.gY(v))x.push(D.aax)
for(v=u.gN(v);v.p();){u=v.gF()
t=A.f(u.h(0,a3))
s=u.h(0,a5)
if(s==null)s=0
r=A.aU(a6)
t=A.j(t+" \xb7 "+("N$ "+r.O(A.ac(s))),a1,a1,a1,a1,C.a3,a1,a1,a1)
s=u.h(0,"bank_ref")
s=A.f(s==null?"\u2014 none \u2014":s)
r=u.h(0,"method")!=null?" \xb7 "+A.f(u.h(0,"method")):""
if(J.e(u.h(0,a7),"approved")){q=u.h(0,"decided_by")
q="Confirmed by "+A.f(q==null?"-":q)+" "+A.ci(u.h(0,"decided_at"))}else q=J.e(u.h(0,a7),"rejected")?"Not confirmed":"Waiting to be checked"
p=u.h(0,a4)!=null?" \xb7 "+A.f(u.h(0,a4)):""
x.push(new A.c1(a1,a1,a1,C.b1,A.aJ(!1,a1,a1,a1,!0,a1,a1,a1,!0,!0,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,A.j("Ref: "+s+r+"\n"+q+p,a1,a1,a1,a1,a1,a1,a1,a1),a1,t,a1,A.j(A.as(u.h(0,a8)),a1,a1,a1,a1,C.d8,a1,a1,a1),a1),a1))}C.i.H(w,x)}else if(v===6)C.i.H(w,A.b([D.cjp],x))
else if(v===5){v=A.b([A.ao(A.b([D.abr,D.aho],x),C.A,C.t,C.u,0,a1)],x)
t=b4.c
s=J.aH(t)
if(s.gY(t))v.push(D.aaM)
if(s.gc5(t)){x=A.b([],x)
r=J.w(s.gZ(t),"places")
if(r==null)r=C.aL
q=y.P
r=A.aC(r,!0,q)
p=r.length
o=0
for(;o<p;++o){a0=r[o]
l=A.j(A.f(a0.h(0,a9))+" \xb7 "+A.f(a0.h(0,a3)),a1,a1,a1,a1,a1,a1,a1,a1)
k=A.j(A.f(a0.h(0,"app_bookings"))+" app bookings \xb7 "+A.f(a0.h(0,"walkins"))+" walk-ins ("+A.f(a0.h(0,"walkin_share"))+"%)",a1,a1,a1,a1,a1,a1,a1,a1)
j=a0.h(0,b0)
x.push(A.aJ(!1,C.a1,!0,a1,!0,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,k,a1,l,a1,J.dA(j==null?0:j,0)?new A.bs(A.f(a0.h(0,b0))+" to check",C.a_,C.b4,a1):a1,a1))}x.push(D.bXA)
r=J.w(s.gZ(t),b0)
if(r==null)r=C.aL
if(A.aC(r,!0,y.z).length===0)x.push(D.c5T)
t=J.w(s.gZ(t),b0)
t=A.aC(t==null?C.aL:t,!0,q)
s=t.length
o=0
for(;o<s;++o){m=t[o]
r=J.e(m.h(0,"charged"),!0)?a1:C.aT
q=A.j(A.f(m.h(0,a9))+" \xb7 "+A.f(m.h(0,"guest"))+" \xb7 "+A.f(m.h(0,"ref")),a1,a1,a1,a1,C.a3,a1,a1,a1)
p=A.as(m.h(0,a8))
l=m.h(0,"total_nad")
if(l==null)l=0
k=A.aU(a6)
p=A.j("Booked "+p+" \xb7 stay "+("N$ "+k.O(A.ac(l)))+"\nWhy: "+A.f(m.h(0,"reasons")),a1,a1,a1,a1,a1,a1,a1,a1)
x.push(new A.c1(r,a1,a1,a1,A.aJ(!1,a1,a1,a1,!0,a1,a1,a1,!0,!0,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,p,a1,q,a1,J.e(m.h(0,"charged"),!0)?D.bS0:A.b1(D.caH,a1,a1,new B.blB(u,m,b3),a1,a1),a1),a1))}C.i.H(v,x)}C.i.H(w,v)}else if(v===4)C.i.H(w,A.b([D.bM1],x))
else if(v===2){x=A.b([D.c6u],x)
v=b4.c
u=J.aH(v)
if(u.gY(v))x.push(D.ab_)
for(v=u.gN(v);v.p();){u=v.gF()
t=u.h(0,b1)
t=J.dA(t==null?0:t,0)?C.b4:a1
s=A.j(A.f(u.h(0,a9))+" \xb7 "+A.f(u.h(0,a3)),a1,a1,a1,a1,C.a3,a1,a1,a1)
r=A.j(A.f(u.h(0,"chats"))+" chats \xb7 "+A.f(u.h(0,"booked"))+" booked here \xb7 "+A.f(u.h(0,"said_not_staying"))+" said not staying \xb7 "+A.f(u.h(0,"no_answer"))+" no answer \xb7 "+A.f(u.h(0,"no_booking_anywhere"))+" booked nowhere",a1,a1,a1,a1,a1,a1,a1,a1)
q=u.h(0,b1)
x.push(new A.c1(t,a1,a1,a1,A.aJ(!1,a1,a1,a1,!0,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,r,a1,s,a1,J.dA(q==null?0:q,0)?new A.bs(A.f(u.h(0,b1))+" stayed without booking",C.a_,C.b4,a1):a1,a1),a1))}C.i.H(w,x)}else{v=A.cF(a1,a1,a1,G.iS,a1,a1,new B.blp(u),a1,a1,a1,a1,a1)
t=A.aP(A.j("Bookings through NamStay \xb7 "+u.Kk(u.ga8y()),a1,a1,a1,a1,C.a3,C.aY,a1,a1),1)
s=b4.c
r=J.aH(s)
x=A.b([A.ao(A.b([v,t,A.cF(a1,a1,a1,C.bz,a1,a1,u.r===0?a1:new B.blq(u),a1,a1,a1,a1,a1)],x),C.A,C.t,C.u,0,a1),A.j(""+r.gv(s)+" booking(s) \xb7 commission "+A.aN(r.dz(s,0,new B.blr())),a1,a1,a1,a1,C.aH,a1,a1,a1)],x)
for(v=r.gN(s);v.p();){u=v.gF()
t=A.j(A.f(u.h(0,a9))+" \xb7 "+A.f(u.h(0,"room"))+" \xb7 "+A.f(u.h(0,"client")),a1,a1,a1,a1,a1,a1,a1,a1)
s=A.f(u.h(0,"ref"))
r=A.as(u.h(0,"booked_at"))
q=A.as(u.h(0,"check_in"))
p=A.as(u.h(0,"check_out"))
l=A.f(u.h(0,a3))
k=u.h(0,a4)
s=A.j(s+" \xb7 booked "+r+" \xb7 "+q+" \u2192 "+p+" \xb7 owner "+l+" \xb7 invoice "+A.f(k==null?"-":k)+" ("+A.f(u.h(0,"invoice_status"))+")",a1,a1,a1,a1,a1,a1,a1,a1)
u=u.h(0,"commission")
r=A.aU(a6)
x.push(A.aJ(!1,C.a1,!0,a1,!0,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,s,a1,t,a1,A.j("N$ "+r.O(A.ac(u==null?0:u)),a1,a1,a1,a1,C.a3,a1,a1,a1),a1))}C.i.H(w,x)}return A.bc(w,a1,C.aK,a1,C.R,!1)},
$S:368}
B.blm.prototype={
$0(){return this.a.yz(0,"all")},
$S:0}
B.bln.prototype={
$0(){return this.a.yz(0,"paid")},
$S:0}
B.blo.prototype={
$0(){return this.a.yz(0,"unpaid")},
$S:0}
B.blu.prototype={
$0(){return this.a.yz(0,"overdue")},
$S:0}
B.blv.prototype={
$0(){return this.a.Ul(0,!0,"all")},
$S:0}
B.blw.prototype={
$1(d){var x=this.a
return x.yz(this.b.a,x.d)},
$S:4}
B.blx.prototype={
$1(d){return this.a.yz(0,this.b.a)},
$S:4}
B.bly.prototype={
$1(d){return!this.a.e||J.e(d.h(0,"blocked"),!0)},
$S:3}
B.blz.prototype={
$1(d){return!this.a.e||J.e(d.h(0,"blocked"),!0)},
$S:3}
B.blA.prototype={
$0(){return this.a.DG(this.b)},
$S:0}
B.blB.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.b
t=A.f(u.h(0,"reasons"))
s=new A.ag(new A.bh("Guest "+t+" before the booking",C.aB,C.an),$.a3())
t=v.c
x=4
return A.d(A.c3(null,null,!0,null,new B.blk(s),t,null,!0,!0,y.y),$async$$0)
case 4:r=e===!0
if(r){x=2
break}else e=r
x=3
break
case 2:r=t.e!=null
if(r){x=5
break}else e=r
x=6
break
case 5:x=7
return A.d(A.ae(t,new B.bll(u,s),"Commission added. The owner was told."),$async$$0)
case 7:case 6:case 3:if(e)v.a.aJq(5)
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.blk.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reason (the owner sees it)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b1(C.aX,x,x,new B.blg(d),x,x),A.b4(D.c3r,new B.blh(d),x)],y.p),x,w,x,D.c76)},
$S:7}
B.blg.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.blh.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bll.prototype={
$0(){return B.aqH(this.a.h(0,"booking_id"),this.b.a.a)},
$S:104}
B.blp.prototype={
$0(){var x=this.a
return x.C(new B.blj(x))},
$S:0}
B.blj.prototype={
$0(){var x=this.a;++x.r
x.w=new A.bK()},
$S:0}
B.blq.prototype={
$0(){var x=this.a
return x.C(new B.bli(x))},
$S:0}
B.bli.prototype={
$0(){var x=this.a;--x.r
x.w=new A.bK()},
$S:0}
B.blr.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.ap(x==null?0:x)},
$S:47}
B.blI.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.blG.prototype={
$1(d){var x=null,w="\u2022",v=this.a,u=A.j(v?"Stop showing NamStay bank details":"New NamStay bank details",x,x,x,x,x,x,x,x),t=y.p,s=A.b([D.c4W],t)
if(!v){v=this.b
C.i.H(s,A.b([A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"holder"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Account holder"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"bank"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Bank"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"account"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Account number"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.b8,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"branch"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Branch / code"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"type"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Account type"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),v.h(0,"hint"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reference owners must use (e.g. invoice number)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],t))}s.push(A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b.h(0,"reason"),x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reason (needed)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x))
v=A.dw(A.P(s,C.A,C.t,C.a4,0,C.y),x,C.C,x,x,x,C.R)
return A.cm(A.b([A.b1(C.aX,x,x,new B.blE(d),x,x),A.b4(C.ch,new B.blF(d),x)],t),x,v,x,u)},
$S:7}
B.blE.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.blF.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.blH.prototype={
$0(){var x,w=this.a,v=w.h(0,"holder").a.a,u=w.h(0,"bank").a.a,t=w.h(0,"account").a.a,s=w.h(0,"branch").a.a,r=w.h(0,"type").a.a,q=w.h(0,"hint").a.a
w=w.h(0,"reason").a.a
x=$.N().b
x===$&&A.a()
return x.a_("propose_namstay_bank",A.I(["p_holder",v,"p_bank",u,"p_account",t,"p_branch",s,"p_type",r,"p_reference_hint",q,"p_reason",w,"p_remove",this.b],y.N,y.z),y.H)},
$S:1}
B.blL.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Why? (all admins see it)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b1(C.aX,x,x,new B.blJ(d),x,x),A.b4(D.ZK,new B.blK(d),A.cf(C.a_,x,x,x,x,x,x))],y.p),x,w,x,D.c5V)},
$S:7}
B.blJ.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.blK.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.blM.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("revoke_namstay_bank",A.I(["p_id",x,"p_reason",w],y.N,y.z),y.H)},
$S:1}
B.blQ.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="state",i="waiting",h="active_from"
if(e==null)return D.aaG
x=y.h.a(e.h(0,"current"))
w=e.h(0,"history")
if(w==null)w=C.aL
v=A.aC(w,!0,y.P)
w=y.p
u=A.b([A.ao(A.b([D.abp,D.ahb],w),C.A,C.t,C.u,0,k)],w)
t=x==null
if(t)u.push(D.c6v)
else{s=A.cY(x,y.N,y.z)
s.l(0,"reference",x.h(0,"reference_hint"))
u.push(A.aW(new A.J(C.av,A.aop(s,k,!1),k),k,k,k,k))}if(J.e(e.h(0,"can_change"),!0)){s=this.a
w=A.b([A.cW(I.iU,D.c9e,new B.blN(s),k)],w)
if(!t)w.push(A.b1(D.c2a,k,k,new B.blO(s),k,k))
u.push(A.bH(C.ac,w,C.ad,0,8))}u.push(D.bXd)
for(w=v.length,t=this.a,r=0;r<w;++r){q=v[r]
if(J.e(q.h(0,j),i))s=C.aT
else s=J.e(q.h(0,j),"revoked")?C.e6:k
p=A.j(J.e(q.h(0,"removal"),!0)?"Stop showing bank details":A.f(q.h(0,"bank"))+" \xb7 "+A.f(q.h(0,"account_no"))+" \xb7 "+A.f(q.h(0,"holder")),k,k,k,k,k,k,k,k)
o=A.f(q.h(0,"proposed_by"))
n=A.ci(q.h(0,"proposed_at"))
m=A.f(q.h(0,"reason"))
if(J.e(q.h(0,j),"revoked"))l="REVOKED by "+A.f(q.h(0,"revoked_by"))+": "+A.f(q.h(0,"revoke_reason"))
else l=J.e(q.h(0,j),i)?"Shown to owners from "+A.ci(q.h(0,h)):"Shown from "+A.ci(q.h(0,h))
l=A.j("By "+o+" "+n+" \xb7 "+m+"\n"+l,k,k,k,k,k,k,k,k)
u.push(new A.c1(s,k,k,k,A.aJ(!1,k,k,k,!0,k,k,k,!0,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,l,k,p,k,J.e(q.h(0,j),i)?A.b1(D.ZK,k,k,new B.blP(t,q),k,k):k,k),k))}return A.P(u,C.aa,C.t,C.u,0,C.y)},
$S:156}
B.blN.prototype={
$0(){return this.a.y5(!1)},
$S:0}
B.blO.prototype={
$0(){return this.a.y5(!0)},
$S:0}
B.blP.prototype={
$0(){return this.a.E1(this.b)},
$S:0}
B.bwP.prototype={
$3(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="email_enabled",f="whatsapp_enabled",e="name",d="failures",a0="admin",a1="suspicious",a2="notifications"
if(a4==null)return D.En
x=a4.h(0,"locked")
if(x==null)x=C.aL
w=y.P
v=A.aC(x,!0,w)
x=a4.h(0,"failing")
u=A.aC(x==null?C.aL:x,!0,w)
x=a4.h(0,"events")
t=A.aC(x==null?C.aL:x,!0,w)
x=A.b([],y.p)
if(!J.e(a4.h(0,g),!0)||!J.e(a4.h(0,f),!0)){w=J.e(a4.h(0,g),!0)?"on":"off"
s=J.e(a4.h(0,f),!0)?"on":"off"
x.push(A.aW(A.aJ(!1,h,h,h,!0,h,h,h,!0,h,D.ae_,h,h,h,h,h,h,!1,h,h,h,h,h,A.j("Email: "+w+" \xb7 WhatsApp: "+s+". Warnings go in the app to the account owner and to the security team. Email/WhatsApp need a sending service (see the notes from your developer).",h,h,h,h,h,h,h,h),h,D.c1y,h,h,h),h,C.aT,h,h))}w=v.length
x.push(new A.c8("Locked now ("+w+")",h,h))
if(w===0)x.push(D.c5i)
for(s=this.a,r=0;r<w;++r){q=v[r]
p=A.j(A.f(q.h(0,e))+" \xb7 "+A.f(q.h(0,"role")),h,h,h,h,C.a3,h,h,h)
o=q.h(0,"phone")
x.push(new A.c1(C.b4,h,h,h,A.aJ(!1,h,h,h,!0,h,h,h,!0,h,h,h,h,h,h,h,h,!1,h,h,h,h,h,A.j(A.f(o==null?"":o)+" \xb7 "+A.f(q.h(0,d))+" wrong passwords \xb7 locked "+A.ci(q.h(0,"locked_at"))+" until "+A.ci(q.h(0,"locked_until")),h,h,h,h,h,h,h,h),h,p,h,A.b1(D.Zr,h,h,new B.bwN(s,a3,q),h,h),h),h))}w=u.length
x.push(new A.c8("Repeated wrong passwords, last 7 days ("+w+")",h,h))
for(r=0;r<w;++r){n=u[r]
s=J.e(n.h(0,a0),!0)?D.F3:C.pk
s=A.bg(s,J.e(n.h(0,a0),!0)?C.a_:C.aJ,h,h)
p=A.f(n.h(0,e))
o=A.f(n.h(0,"role"))
m=J.e(n.h(0,a0),!0)?" \xb7 TEAM ACCOUNT":""
m=A.j(p+" \xb7 "+o+m,h,h,h,h,h,h,h,h)
x.push(A.aJ(!1,C.a1,!0,h,!0,h,h,h,!0,h,s,h,h,h,h,h,h,!1,h,h,h,h,h,A.j(A.f(n.h(0,d))+" wrong \xb7 last "+A.ci(n.h(0,"last"))+" \xb7 from "+A.f(n.h(0,"ips"))+" place(s)",h,h,h,h,h,h,h,h),h,m,h,h,h))}w=t.length
x.push(new A.c8("Security events ("+w+")",h,h))
for(s=y.j,p=y.N,r=0;r<w;++r){l=t[r]
o=J.e(l.h(0,a1),!0)?D.adB:C.x3
o=A.bg(o,J.e(l.h(0,a1),!0)?C.a_:C.W,h,h)
m=l.h(0,e)
m=A.f(m==null?"-":m)
k=A.f(l.h(0,"kind"))
j=J.e(l.h(0,a1),!0)?" \xb7 suspicious":""
j=A.j(m+" \xb7 "+k+j,h,h,h,h,h,h,h,h)
k=A.ci(l.h(0,"at"))
m=l.h(0,"detail")
m=A.f(m==null?"":m)
i=J.fm(s.a(l.h(0,a2)))?"":"\n"+J.hJ(s.a(l.h(0,a2)),new B.bwO(),p).aK(0," \xb7 ")
x.push(A.aJ(!1,C.a1,!0,h,!0,h,h,h,!0,h,o,h,h,h,h,h,h,!1,h,h,h,h,h,A.j(k+" \xb7 "+m+i,h,h,h,h,h,h,h,h),h,j,h,h,h))}return A.bc(x,h,C.aK,h,C.R,!1)},
$S:114}
B.bwN.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=new A.ag(C.a7,$.a3())
t=v.b
x=4
return A.d(A.c3(null,null,!0,null,new B.bwK(u),t,null,!0,!0,y.y),$async$$0)
case 4:s=e===!0
if(s){x=2
break}else e=s
x=3
break
case 2:s=t.e!=null
if(s){x=5
break}else e=s
x=6
break
case 5:x=7
return A.d(A.ae(t,new B.bwL(v.c,u),"Unlocked"),$async$$0)
case 7:case 6:case 3:if(e){t=v.a
t.C(new B.bwM(t))}return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bwK.prototype={
$1(d){var x=null,w=A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reason (e.g. called the owner, it was them)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)
return A.cm(A.b([A.b1(C.aX,x,x,new B.bwI(d),x,x),A.b4(D.Zr,new B.bwJ(d),x)],y.p),x,w,x,D.c0X)},
$S:7}
B.bwI.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bwJ.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bwL.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.N().b
v===$&&A.a()
return v.a_("admin_unlock_account",A.I(["p_user",x,"p_reason",w],y.N,y.z),y.H)},
$S:1}
B.bwM.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bwO.prototype={
$1(d){var x=J.aH(d),w=A.f(x.h(d,"channel")),v=D.bmq.h(0,x.h(d,"status"))
return w+": "+A.f(v==null?x.h(d,"status"):v)},
$S:42}
B.b6d.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b6g.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("%"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,"%",x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,C.AB,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),D.c6g],w),C.A,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b1(C.aX,x,x,new B.b6e(d),x,x),A.b4(C.ch,new B.b6f(d),x)],w),x,v,x,D.c9H)},
$S:7}
B.b6e.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b6f.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b6h.prototype={
$0(){var x=$.N().b
x===$&&A.a()
return x.a_("set_default_commission",A.I(["p_pct",this.a],y.N,y.z),y.H)},
$S:1}
B.b6o.prototype={
$1(d){var x=this
return new A.dn(new B.b6n(x.a,x.b,x.c,x.d,x.e,x.f),null)},
$S:12}
B.b6n.prototype={
$2(d,e){var x=this,w="guesthouse",v=null,u=x.c,t=A.j("Commission \xb7 "+A.f(u.h(0,w)),v,v,v,v,v,v,v,v),s=x.a,r=y.y,q=y.p
r=A.b([A.j("Now: "+x.b.aMO(u)+" ("+A.f(D.Si.h(0,u.h(0,"source")))+")",v,v,v,v,C.aH,v,v,v),C.S,A.pY(!1,new B.b6j(s,e),D.b4C,A.du([s.a],r),!0,r)],q)
if(s.a)r.push(A.aq(v,C.O,!1,v,!0,C.D,v,A.at(),x.d,v,v,v,v,v,2,A.ar(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.C("N$ for each booking made through NamStay"),!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.C,!0,v,!0,v,!1,v,C.Q,v,v,v,v,C.b8,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.I,v,C.P,v,v,v,v))
else r.push(A.aq(v,C.O,!1,v,!0,C.D,v,A.at(),x.e,v,v,v,v,v,2,A.ar(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.C("% of each booking made through NamStay"),!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,"%",v),C.C,!0,v,!0,v,!1,v,C.Q,v,v,v,v,C.AB,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.I,v,C.P,v,v,v,v))
r.push(A.aq(v,C.O,!1,v,!0,C.D,v,A.at(),x.f,v,v,v,v,v,2,A.ar(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.C("Note (e.g. agreed on the phone with the owner)"),!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.C,!0,v,!0,v,!1,v,C.Q,v,v,v,v,v,v,200,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.L,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.I,v,C.P,v,v,v,v))
r.push(D.c3Z)
s=A.dw(A.P(r,C.Z,C.t,C.a4,0,C.y),v,C.C,v,v,v,C.R)
q=A.b([],q)
if(J.e(u.h(0,"source"),w))q.push(A.b1(D.c11,v,v,new B.b6k(d),v,v))
q.push(A.b1(C.aX,v,v,new B.b6l(d),v,v))
q.push(A.b4(C.ch,new B.b6m(d),v))
return A.cm(q,v,s,v,t)},
$S:29}
B.b6j.prototype={
$1(d){return this.b.$1(new B.b6i(this.a,d))},
$S:920}
B.b6i.prototype={
$0(){var x=this.b
return this.a.a=x.gZ(x)},
$S:0}
B.b6k.prototype={
$0(){A.K(this.a,!1).U("clear")
return null},
$S:0}
B.b6l.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.b6m.prototype={
$0(){A.K(this.a,!1).U("save")
return null},
$S:0}
B.b6p.prototype={
$0(){var x,w,v=this.b.h(0,"place_id"),u=this.a,t=u.c
u=u.b
x=this.c.a.a
w=$.N().b
w===$&&A.a()
return w.a_("admin_set_place_commission",A.I(["p_place",v,"p_pct",t,"p_fixed",u,"p_note",x],y.N,y.z),y.H)},
$S:1}
B.b6c.prototype={
$1(d){var x=null,w=this.a
return A.bz(A.bM(D.bam,x,x,x,x,x,x,x,x,A.j("Owed to NamStay \xb7 "+A.f(w.h(0,"guesthouse")),x,x,x,x,x,x,x,x),x,x),x,new A.bj(new B.b6a(w),new B.b6b(),C.bK,x,y.w),x,x)},
$S:160}
B.b6a.prototype={
$0(){return B.aqU(this.a.h(0,"place_id"))},
$S:13}
B.b6b.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=J.aH(e)
if(o.gY(e))o=D.aaW
else{x=A.b([A.j(""+o.gv(e)+" booking(s) \xb7 commission "+A.aN(o.dz(e,0,new B.b69())),p,p,p,p,C.a3,p,p,p)],y.p)
for(o=o.gN(e);o.p();){w=o.gF()
v=A.j(A.f(w.h(0,"client"))+" \xb7 "+A.f(w.h(0,"room"))+" \xb7 "+A.f(w.h(0,"ref")),p,p,p,p,p,p,p,p)
u=A.as(w.h(0,"booked_at"))
t=A.as(w.h(0,"check_in"))
s=A.as(w.h(0,"check_out"))
r=w.h(0,"total_nad")
q=A.aU("#,##0")
r=q.O(A.ac(r==null?0:r))
q=w.h(0,"invoice_no")
u=A.j("booked "+u+" \xb7 "+t+" \u2192 "+s+" \xb7 stay "+("N$ "+r)+" \xb7 "+A.f(q==null?"":q)+" "+A.f(w.h(0,"invoice_status")),p,p,p,p,p,p,p,p)
w=w.h(0,"commission")
t=A.aU("#,##0")
x.push(A.aJ(!1,C.a1,!0,p,!0,p,p,p,!0,p,p,p,p,p,p,p,p,!1,p,p,p,p,p,u,p,v,p,A.j("N$ "+t.O(A.ac(w==null?0:w)),p,p,p,p,C.a3,p,p,p),p))}o=A.bc(x,p,C.av,p,C.R,!1)}return o},
$S:79}
B.b69.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.ap(x==null?0:x)},
$S:47}
B.b6x.prototype={
$0(){var x=0,w=A.o(y.v),v,u,t
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A
x=3
return A.d(B.aqJ(),$async$$0)
case 3:t=e
x=4
return A.d(B.a0j(),$async$$0)
case 4:v=new u.a_(t,e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:371}
B.b6y.prototype={
$3(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="guesthouse",e="#,##0",d=a1.b
d=d==null?g:d.h(0,"default_pct")
x=L.u1(A.f(d==null?10:d))
if(x==null)x=10
d=this.a
w=J.d1(a1.a,new B.b6r(d))
v=A.O(w,w.$ti.i("z.E"))
u=C.i.dz(v,0,new B.b6s())
w=y.p
t=A.ao(A.b([D.abs,D.ahn],w),C.A,C.t,C.u,0,g)
s=A.aW(A.aJ(!1,g,g,g,!0,g,g,g,!0,g,D.G_,g,g,g,g,g,new B.b6t(d,x),!1,g,g,g,g,g,D.c3T,g,A.j("General rate: "+A.f(x)+"% per booking",g,g,g,g,g,g,g,g),g,g,g),g,g,g,g)
r=A.j(""+v.length+" guesthouse(s) \xb7 commission this month "+A.aN(u),g,g,g,g,C.aH,g,g,g)
q=A.bg(C.fc,g,g,g)
q=A.b([t,s,r,A.aq(g,C.O,!1,g,!0,C.D,g,A.at(),g,g,g,g,g,g,2,A.ar(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.C("Find a guesthouse, owner or town"),g,g,g,g,g,g,g,g,g,!0,!0,!1,g,q,g,g,g,g,g,g,g,g,g,g,g,g),C.C,!0,g,!0,g,!1,g,C.Q,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,new B.b6u(d),g,g,g,!1,g,g,!1,g,!0,g,C.L,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.I,g,C.P,g,g,g,g),C.S],w)
if(v.length===0)q.push(D.ab8)
for(t=v.length,p=0;p<v.length;v.length===t||(0,A.G)(v),++p){o=v[p]
s=J.e(o.h(0,"blocked"),!0)?C.b4:g
r=A.f(o.h(0,f))
n=o.h(0,"town")
r=A.j(r+" \xb7 "+A.f(n==null?"":n),g,g,g,g,C.ey,g,g,g)
n=A.f(o.h(0,"owner_name"))
m=o.h(0,"owner_phone")
n=A.j(n+" \xb7 "+A.f(m==null?"":m),g,g,g,g,C.a9,g,g,g)
if(o.h(0,"fixed")!=null){m=o.h(0,"fixed")
l=A.aU(e)
m="N$ "+l.O(A.ac(m==null?0:m))+" per booking"}else m=A.f(o.h(0,"pct"))+"% per booking"
l=D.Si.h(0,o.h(0,"source"))
k=o.h(0,"note")!=null?" \xb7 "+A.f(o.h(0,"note")):""
j=J.e(o.h(0,"source"),f)?C.W:C.bh
m=A.j(m+" \xb7 "+A.f(l)+k,g,g,g,g,new A.H(!0,j,g,g,g,g,g,C.br,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)
l=A.f(o.h(0,"bookings_month"))
k=o.h(0,"commission_month")
j=A.aU(e)
k=j.O(A.ac(k==null?0:k))
j=o.h(0,"not_invoiced")
i=A.aU(e)
j=i.O(A.ac(j==null?0:j))
i=o.h(0,"outstanding")
h=A.aU(e)
i=h.O(A.ac(i==null?0:i))
h=J.e(o.h(0,"blocked"),!0)?" \xb7 BLOCKED":""
q.push(new A.c1(s,g,g,C.b1,new A.J(C.av,A.P(A.b([r,n,C.b3,m,A.j("This month: "+l+" booking(s), "+("N$ "+k)+" \xb7 not invoiced yet "+("N$ "+j)+" \xb7 owner owes "+("N$ "+i)+h,g,g,g,g,g,g,g,g),new A.hf(C.ac,6,0,C.ad,A.b([A.dj(I.iU,D.c1K,new B.b6v(d,o),g),A.dj(F.x9,D.cb2,new B.b6w(d,o),g)],w),g)],w),C.Z,C.t,C.u,0,C.y),g),g))}return A.bc(q,g,C.aK,g,C.R,!1)},
$S:922}
B.b6r.prototype={
$1(d){var x=this.a
return x.e.length===0||C.p.n((A.f(d.h(0,"guesthouse"))+" "+A.f(d.h(0,"owner_name"))+" "+A.f(d.h(0,"town"))).toLowerCase(),x.e)},
$S:3}
B.b6s.prototype={
$2(d,e){var x=e.h(0,"commission_month")
return d+A.ap(x==null?0:x)},
$S:47}
B.b6t.prototype={
$0(){return this.a.E9(this.b)},
$S:0}
B.b6u.prototype={
$1(d){var x=this.a
return x.C(new B.b6q(x,d))},
$S:11}
B.b6q.prototype={
$0(){return this.a.e=C.p.ai(this.b).toLowerCase()},
$S:0}
B.b6v.prototype={
$0(){return this.a.Ea(this.b)},
$S:0}
B.b6w.prototype={
$0(){return this.a.aL5(this.b)},
$S:0}
B.b15.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="status"
if(e==null)return D.En
x=e.h(0,"outbox")
if(x==null)x=C.aL
w=A.aC(x,!0,y.P)
x=$.de
v=(x==null?m:x.f)===!0
x=A.aW(A.aJ(!1,m,m,m,!0,m,m,m,!0,m,D.aen,m,m,m,m,m,m,!1,m,m,m,m,m,m,m,A.j(A.f(e.h(0,"push_people"))+" people get phone alerts ("+A.f(e.h(0,"push_devices"))+" devices)",m,m,m,m,m,m,m,m),m,m,m),m,m,m,m)
u=J.e(e.h(0,"email_enabled"),!0)
u=A.fP(m,m,v?new B.b13(this.a,d,e):m,m,D.c7L,D.c25,u)
t=J.e(e.h(0,"whatsapp_enabled"),!0)
s=y.p
t=A.b([u,A.fP(m,m,v?new B.b14(this.a,d,e):m,m,D.c3c,D.c4D,t)],s)
if(!v)t.push(D.bOJ)
x=A.b([C.zc,x,A.aW(A.P(t,C.A,C.t,C.u,0,C.y),m,m,m,m),D.bXs],s)
u=w.length
if(u===0)x.push(D.c2o)
for(r=0;r<u;++r){q=w[r]
t=A.bg(J.e(q.h(0,"channel"),"email")?D.wI:C.dT,C.W,m,m)
s=q.h(0,"subject")
s=A.j(A.f(s==null?"":s),1,C.bk,m,m,m,m,m,m)
p=A.ci(q.h(0,"at"))
o=A.f(q.h(0,"to"))
n=q.h(0,"error")!=null?"\n"+A.f(q.h(0,"error")):""
n=A.j(p+" \xb7 to "+o+n,m,m,m,m,m,m,m,m)
o=D.S5.h(0,q.h(0,l))
p=o==null?m:o.a
if(p==null)p=A.f(q.h(0,l))
o=D.S5.h(0,q.h(0,l))
o=o==null?m:o.b
if(o==null)o=C.bh
x.push(A.aJ(!1,C.a1,!0,m,!0,m,m,m,!0,m,t,m,m,m,m,m,m,!1,m,m,m,m,m,n,m,s,m,A.j(p,m,m,m,m,new A.H(!0,o,m,m,m,m,m,C.al,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m))}return A.bc(x,m,C.aK,m,C.R,!1)},
$S:114}
B.b13.prototype={
$1(d){return this.ald(d)},
ald(d){var x=0,w=A.o(y.H),v=this,u
var $async$$1=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ae(v.b,new B.b11(d,v.c),"Saved"),$async$$1)
case 2:if(f){u=v.a
u.C(new B.b12(u))}return A.m(null,w)}})
return A.n($async$$1,w)},
$S:55}
B.b11.prototype={
$0(){return B.bWe(this.a,J.e(this.b.h(0,"whatsapp_enabled"),!0))},
$S:1}
B.b12.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b14.prototype={
$1(d){return this.alc(d)},
alc(d){var x=0,w=A.o(y.H),v=this,u
var $async$$1=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ae(v.b,new B.b1_(v.c,d),"Saved"),$async$$1)
case 2:if(f){u=v.a
u.C(new B.b10(u))}return A.m(null,w)}})
return A.n($async$$1,w)},
$S:55}
B.b1_.prototype={
$0(){return B.bWe(J.e(this.a.h(0,"email_enabled"),!0),this.b)},
$S:1}
B.b10.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bB9.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="has_two_step"
if(e==null)return D.aaY
x=e.h(0,"team")
if(x==null)x=C.aL
w=A.aC(x,!0,y.P)
v=new A.ai(w,new B.bB6(),A.af(w).i("ai<1>")).gv(0)
u=A.bP(e.h(0,"required_from"))
x=u==null
t=x?C.aT:C.ak
s=x?C.x5:C.pu
s=A.bg(s,x?C.aD:C.V,m,m)
r=A.j(x?"Not required yet":"Required from "+A.as(u),m,m,m,m,C.a3,m,m,m)
q=y.p
t=A.b([A.aW(A.aJ(!1,m,m,m,!0,m,m,m,!0,m,s,m,m,m,m,m,m,!1,m,m,m,m,m,A.j(v===0?"Everyone in the team has two-step login.":""+v+" team member(s) still without two-step login.",m,m,m,m,m,m,m,m),m,r,m,m,m),m,t,m,m)],q)
s=$.de
if((s==null?m:s.f)===!0){s=this.a
q=A.b([A.cW(C.iR,D.c2I,new B.bB7(s,d),m)],q)
if(!x)q.push(A.b1(D.c3I,m,m,new B.bB8(s,d),m,m))
t.push(A.bH(C.ac,q,C.ad,0,8))}t.push(D.bXo)
for(x=w.length,p=0;p<w.length;w.length===x||(0,A.G)(w),++p){o=w[p]
s=J.e(o.h(0,l),!0)?C.pu:D.acI
s=A.bg(s,J.e(o.h(0,l),!0)?C.V:C.a_,m,m)
r=A.f(o.h(0,"name"))
r=A.j(r+(J.e(o.h(0,"superadmin"),!0)?" (super admin)":""),m,m,m,m,m,m,m,m)
q=J.e(o.h(0,l),!0)?"On":"Not yet"
n=J.e(o.h(0,l),!0)?C.V:C.a_
t.push(A.aJ(!1,C.a1,!0,m,!0,m,m,m,!0,m,s,m,m,m,m,m,m,!1,m,m,m,m,m,m,m,r,m,A.j(q,m,m,m,m,new A.H(!0,n,m,m,m,m,m,C.al,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m))}return A.bc(t,m,C.aK,m,C.R,!1)},
$S:114}
B.bB6.prototype={
$1(d){return!J.e(d.h(0,"has_two_step"),!0)},
$S:3}
B.bB7.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
s=new A.am(Date.now(),0,!1).df(6048e8)
x=3
return A.d(A.u4(t,new A.am(Date.now(),0,!1),null,s,new A.am(Date.now(),0,!1).df(31536e9)),$async$$0)
case 3:r=e
if(r==null||t.e==null){x=1
break}x=4
return A.d(A.ae(t,new B.bB4(r),"Saved. The team was told."),$async$$0)
case 4:if(e){t=u.a
t.C(new B.bB5(t))}case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bB4.prototype={
$0(){return B.bWg(this.a)},
$S:1}
B.bB5.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bB8.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ae(v.b,new B.bB2(),"No longer required"),$async$$0)
case 2:if(e){u=v.a
u.C(new B.bB3(u))}return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bB2.prototype={
$0(){return B.bWg(null)},
$S:1}
B.bB3.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.bIL.prototype={
$1(d){return new B.C0(this.a,null)},
$S:z+11}
B.b_w.prototype={
$0(){return this.a.d=new A.bK()},
$S:0}
B.b_p.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c0r,A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.a,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Reason"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x),A.aq(x,C.O,!1,x,!0,C.D,x,A.at(),this.b,x,x,x,x,x,2,A.ar(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.C("Request / email reference"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.C,!0,x,!0,x,!1,x,C.Q,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.L,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.P,x,x,x,x)],w),C.A,C.t,C.a4,0,C.y)
return A.cm(A.b([A.b1(C.aX,x,x,new B.b_n(d),x,x),A.b4(D.ca7,new B.b_o(d),x)],w),x,v,x,D.c4X)},
$S:7}
B.b_n.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_o.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_q.prototype={
$0(){var x,w=this.a.a.c.h(0,"id"),v=this.b.a.a,u=C.p.ai(this.c.a.a)
if(u.length===0)u=null
x=$.N().b
x===$&&A.a()
return x.a_("admin_authorize_bank_change",A.I(["p_place",w,"p_reason",v,"p_request_ref",u],y.N,y.z),y.H)},
$S:1}
B.b_u.prototype={
$1(d){var x=null,w=this.a,v=w==null,u=A.j(v?"Add bank details":"Change bank details",x,x,x,x,x,x,x,x),t=A.dw(A.P(this.b.agy(),C.A,C.t,C.a4,0,C.y),x,C.C,x,x,x,C.R),s=A.b([],y.p)
if(!v)s.push(A.b1(D.c3L,x,x,new B.b_r(d),x,A.l7(x,x,x,x,x,x,x,x,x,C.a_,x,x,x,x,x,x,x,x,x,x)))
s.push(A.b1(C.aX,x,x,new B.b_s(d),x,x))
s.push(A.b4(C.ch,new B.b_t(d,w),x))
return A.cm(s,x,t,x,u)},
$S:7}
B.b_r.prototype={
$0(){A.K(this.a,!1).U("remove")
return null},
$S:0}
B.b_s.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.b_t.prototype={
$0(){var x=this.b==null?"add":"edit"
A.K(this.a,!1).U(x)
return null},
$S:0}
B.b_v.prototype={
$0(){var x,w=this.a.h(0,"id"),v=this.c,u=v.a.a.a,t=v.b.a.a,s=v.c.a.a,r=v.d.a.a,q=v.e.a.a
v=v.f.a.a
x=$.N().b
x===$&&A.a()
return x.a_("admin_change_bank",A.I(["p_authorization",w,"p_action",this.b,"p_holder",u,"p_bank",t,"p_account",s,"p_branch",r,"p_type",q,"p_reference",v],y.N,y.z),y.H)},
$S:1}
B.b_A.prototype={
$0(){return B.aqD(this.a.a.c.h(0,"id"))},
$S:59}
B.b_B.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="authorized_at",j="reason",i="request_ref",h="account_last4_before",g="account_last4_after"
if(e==null)return D.aaZ
x=y.h
w=x.a(e.h(0,"details"))
v=x.a(e.h(0,"authorization"))
x=e.h(0,"history")
if(x==null)x=C.aL
u=A.aC(x,!0,y.P)
x=this.a
t=y.p
s=A.b([A.j("Bank details \xb7 "+A.f(x.a.c.h(0,"name")),l,l,l,l,C.dp,l,l,l),C.S],t)
r=w==null
if(r)s.push(D.c4j)
else s.push(A.aW(new A.J(C.av,A.aop(w,l,!1),l),l,l,l,l))
s.push(C.S)
if(v==null)s.push(A.cb(D.afE,D.c8w,x.gavb(),l))
else{q=A.ci(v.h(0,k))
p=v.h(0,"authorized_by_name")
q=A.j("Authorized "+q+" by "+A.f(p==null?"":p),l,l,l,l,C.a3,l,l,l)
p=A.f(v.h(0,j))
o=v.h(0,i)!=null?" \xb7 ref "+A.f(v.h(0,i)):""
o=A.j("Reason: "+p+o,l,l,l,l,l,l,l,l)
s.push(A.aW(new A.J(C.av,A.P(A.b([q,o,C.S,A.bH(C.ac,A.b([A.cW(I.iU,A.j(r?"Step 2: Add":"Step 2: Edit or remove",l,l,l,l,l,l,l,l),new B.b_y(x,v,w),l),A.b1(D.c2m,l,l,new B.b_z(x,this.b,v),l,l)],t),C.ad,0,8)],t),C.Z,C.t,C.u,0,C.y),l),l,C.aT,l,l))}s.push(D.bXp)
x=u.length
if(x===0)s.push(E.Zl)
for(n=0;n<x;++n){m=u[n]
t=D.bml.h(0,m.h(0,"action"))
t=A.f(t==null?m.h(0,"action"):t)
r=m.h(0,"admin_name")
t=A.j(t+" \xb7 "+A.f(r==null?"-":r),l,l,l,l,l,l,l,l)
r=[A.ci(m.h(0,"changed_at"))]
if(m.h(0,k)!=null)r.push("authorized "+A.ci(m.h(0,k)))
if(m.h(0,j)!=null)r.push(m.h(0,j))
if(m.h(0,i)!=null)r.push("ref "+A.f(m.h(0,i)))
if(m.h(0,h)!=null||m.h(0,g)!=null){q=m.h(0,h)
q=A.f(q==null?"-":q)
p=m.h(0,g)
r.push("account "+q+" \u2192 "+A.f(p==null?"-":p))}s.push(A.aJ(!1,C.a1,!0,l,!0,l,l,l,!0,l,l,l,l,l,l,l,l,!1,l,l,l,l,l,A.j(C.i.aK(r," \xb7 "),l,l,l,l,l,l,l,l),l,t,l,l,l))}return A.bc(s,l,C.L,l,C.R,!1)},
$S:114}
B.b_y.prototype={
$0(){return this.a.y_(this.b,this.c)},
$S:0}
B.b_z.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ae(v.b,new B.b_x(v.c),"Authorization cancelled"),$async$$0)
case 2:if(e)v.a.Ry()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.b_x.prototype={
$0(){var x=this.a.h(0,"id"),w=$.N().b
w===$&&A.a()
return w.a_("admin_cancel_bank_authorization",A.I(["p_authorization",x],y.N,y.z),y.H)},
$S:1};(function installTearOffs(){var x=a._instance_0u,w=a._static_0
x(B.VF.prototype,"gaQ0","aQ1",4)
x(B.Wo.prototype,"gaud","IC",2)
x(B.Th.prototype,"gauF","nB",4)
x(B.W2.prototype,"gaBc","CU",2)
x(B.Tg.prototype,"gavb","Cf",2)
w(B,"cnF","aqX",0)
w(B,"cnC","aqQ",0)
w(B,"cnO","ase",0)
w(B,"cnE","aqT",12)
w(B,"cnD","aqR",0)})();(function inheritance(){var x=a.inheritMany
x(A.a5,[B.a1V,B.m8,B.EZ,B.ahy,B.n5,B.xR,B.ac1,B.aku,B.h3,B.ub,B.Id,B.xS,B.xj])
x(A.W,[B.NE,B.Oz,B.Ww,B.Wn,B.BQ,B.KJ,B.NH,B.NJ,B.yA,B.SS,B.OY,B.OZ,B.Re,B.M8,B.xT,B.BE,B.C0])
x(A.Y,[B.afx,B.VF,B.ahJ,B.Wo,B.am0,B.Th,B.afy,B.afC,B.adh,B.amB,B.W2,B.ah3,B.akb,B.adi,B.ac3,B.alw,B.Tg])
x(A.jh,[B.bd_,B.bcZ,B.bcY,B.bdf,B.bd8,B.bd5,B.bd4,B.bd3,B.bd2,B.bd1,B.aCn,B.aCm,B.aCl,B.bn9,B.bn0,B.bmT,B.bmS,B.bn1,B.bn2,B.bn3,B.bn4,B.bn5,B.bn6,B.bn7,B.bn8,B.bmX,B.bmY,B.bmZ,B.bn_,B.bMZ,B.bMY,B.bN1,B.bN4,B.bfW,B.bfX,B.bfZ,B.bpO,B.bpK,B.bpL,B.bpN,B.bpC,B.bpD,B.bpF,B.bpG,B.bpH,B.bpJ,B.bpW,B.bq3,B.bq6,B.bq7,B.bpU,B.bpV,B.bpX,B.bpY,B.bpQ,B.bpZ,B.bpP,B.bq_,B.bq0,B.bq1,B.bq2,B.bo3,B.bo8,B.boa,B.bo7,B.bo5,B.bo6,B.bo4,B.apR,B.apP,B.bxd,B.bxe,B.bxf,B.bxg,B.bxh,B.apV,B.apU,B.apT,B.bCQ,B.bCT,B.bCU,B.bCV,B.b_N,B.b_W,B.b_S,B.b_T,B.b_V,B.b03,B.b05,B.b06,B.b09,B.b_X,B.b_Z,B.b0_,B.b02,B.b_E,B.b_F,B.b_C,B.b_D,B.b_I,B.b_O,B.b_P,B.b_R,B.b_J,B.b0L,B.b0h,B.b0s,B.b0D,B.b0F,B.b0G,B.b0H,B.b0I,B.b0J,B.b0K,B.b0i,B.b0j,B.b0k,B.b0l,B.b0m,B.b0n,B.b0o,B.b0p,B.b0q,B.b0r,B.b0t,B.b0u,B.b0v,B.b0w,B.b0x,B.b0a,B.b0E,B.b0A,B.b0B,B.b0C,B.bMa,B.bMc,B.bMd,B.bMg,B.bNU,B.bNV,B.bNW,B.bNX,B.bNY,B.bNZ,B.bO_,B.bHr,B.bHp,B.bHq,B.bGr,B.bGt,B.bGu,B.bGx,B.bGl,B.bGm,B.bGo,B.bJN,B.bJP,B.bJQ,B.bJU,B.bN6,B.bN7,B.bN8,B.bN9,B.bdp,B.bdl,B.bdn,B.bdo,B.bdB,B.bdC,B.bdD,B.bdE,B.bdH,B.bdI,B.b67,B.b63,B.b64,B.b61,B.b65,B.b60,B.bEN,B.bEO,B.bEP,B.bEQ,B.bER,B.bET,B.bF1,B.bF3,B.bEY,B.bEZ,B.bF_,B.bF0,B.bEU,B.bEV,B.bEX,B.ble,B.blf,B.bl4,B.bl5,B.bl7,B.bl8,B.bl9,B.bla,B.blb,B.bl0,B.bl1,B.bl3,B.blC,B.blm,B.bln,B.blo,B.blu,B.blv,B.blA,B.blB,B.blg,B.blh,B.bll,B.blp,B.blj,B.blq,B.bli,B.blI,B.blE,B.blF,B.blH,B.blJ,B.blK,B.blM,B.blN,B.blO,B.blP,B.bwN,B.bwI,B.bwJ,B.bwL,B.bwM,B.b6d,B.b6e,B.b6f,B.b6h,B.b6i,B.b6k,B.b6l,B.b6m,B.b6p,B.b6a,B.b6x,B.b6t,B.b6q,B.b6v,B.b6w,B.b11,B.b12,B.b1_,B.b10,B.bB7,B.bB4,B.bB5,B.bB8,B.bB2,B.bB3,B.b_w,B.b_n,B.b_o,B.b_q,B.b_r,B.b_s,B.b_t,B.b_v,B.b_A,B.b_y,B.b_z,B.b_x])
x(A.h7,[B.bdg,B.bd6,B.bd7,B.bdh,B.bd9,B.bda,B.bdb,B.bdc,B.bdd,B.bd0,B.aCo,B.bna,B.bnb,B.bmV,B.bmN,B.bmO,B.bmR,B.bmQ,B.bmP,B.bN3,B.bN_,B.bN0,B.bN5,B.bg2,B.bfY,B.bg0,B.bpM,B.bpE,B.bpI,B.bq4,B.bq5,B.bq8,B.bpS,B.bpR,B.bo9,B.bob,B.apS,B.apQ,B.bxc,B.bxb,B.bxa,B.apW,B.bCS,B.bCR,B.bCW,B.b_U,B.b08,B.b04,B.b01,B.b_Y,B.b_G,B.b_H,B.b_Q,B.b_L,B.b_M,B.b0M,B.b0f,B.b0g,B.b0e,B.b0d,B.b0c,B.b0b,B.b0y,B.b0z,B.bMf,B.bMb,B.bO0,B.bHs,B.bGw,B.bGs,B.bGn,B.bJS,B.bJT,B.bJO,B.bNa,B.bdq,B.bdm,B.bdk,B.bdA,B.bdF,B.bdG,B.b68,B.aq_,B.apX,B.apY,B.apZ,B.bES,B.bF2,B.bF4,B.bEW,B.bl6,B.blc,B.bld,B.bl2,B.bls,B.blt,B.blD,B.blw,B.blx,B.bly,B.blz,B.blk,B.blG,B.blL,B.blQ,B.bwP,B.bwK,B.bwO,B.b6g,B.b6o,B.b6j,B.b6c,B.b6b,B.b6y,B.b6r,B.b6u,B.b15,B.b13,B.b14,B.bB9,B.bB6,B.bIL,B.b_p,B.b_u,B.b_B])
x(A.k5,[B.bde,B.bmU,B.bmW,B.bN2,B.bg_,B.bg1,B.bpT,B.b0N,B.b07,B.b00,B.b_K,B.bMe,B.bGv,B.bJR,B.b62,B.b66,B.blr,B.b6n,B.b69,B.b6s])})()
A.kx(b.typeUniverse,JSON.parse('{"a1V":{"a5":[],"i":[]},"NE":{"W":[],"i":[]},"EZ":{"a5":[],"i":[]},"afx":{"Y":["NE"]},"m8":{"a5":[],"i":[]},"Oz":{"W":[],"i":[]},"Ww":{"W":[],"i":[]},"Wn":{"W":[],"i":[]},"ub":{"a5":[],"i":[]},"BQ":{"W":[],"i":[]},"KJ":{"W":[],"i":[]},"ahy":{"a5":[],"i":[]},"VF":{"Y":["Oz"]},"ahJ":{"Y":["Ww"]},"n5":{"a5":[],"i":[]},"Wo":{"Y":["Wn"]},"xR":{"a5":[],"i":[]},"ac1":{"a5":[],"i":[]},"aku":{"a5":[],"i":[]},"h3":{"a5":[],"i":[]},"am0":{"Y":["BQ"]},"Th":{"Y":["KJ"]},"Id":{"a5":[],"i":[]},"NH":{"W":[],"i":[]},"NJ":{"W":[],"i":[]},"afy":{"Y":["NH"]},"afC":{"Y":["NJ"]},"yA":{"W":[],"i":[]},"xS":{"a5":[],"i":[]},"SS":{"W":[],"i":[]},"adh":{"Y":["yA"]},"amB":{"Y":["SS"]},"OY":{"W":[],"i":[]},"OZ":{"W":[],"i":[]},"Re":{"W":[],"i":[]},"M8":{"W":[],"i":[]},"W2":{"Y":["OY"]},"xj":{"a5":[],"i":[]},"ah3":{"Y":["OZ"]},"akb":{"Y":["Re"]},"adi":{"Y":["M8"]},"xT":{"W":[],"i":[]},"BE":{"W":[],"i":[]},"ac3":{"Y":["xT"]},"alw":{"Y":["BE"]},"C0":{"W":[],"i":[]},"Tg":{"Y":["C0"]}}'))
var y=(function rtii(){var x=A.a9
return{M:x("e2<L>"),l:x("c<h,h>"),k:x("am"),T:x("hP<am>"),O:x("uL<h?>"),r:x("eI<h>"),c:x("eI<x>"),d:x("eI<h?>"),n:x("fp<B<@>>"),_:x("fp<u<h,@>?>"),R:x("z<@>"),I:x("F<eI<x>>"),b:x("F<eI<h?>>"),Y:x("F<hS>"),o:x("F<hU>"),K:x("F<B<a2?>>"),t:x("F<u<h,@>>"),L:x("F<+(h,h)>"),B:x("F<+(a1,h,i)>"),s:x("F<h>"),p:x("F<i>"),q:x("F<u<h,@>?>"),D:x("B<u<h,@>>"),j:x("B<@>"),w:x("bj<B<u<h,@>>>"),V:x("bj<+(B<u<h,@>>,u<h,@>?)>"),g:x("bj<+(u<h,@>?,B<u<h,@>>)>"),Z:x("bj<+(u<h,@>?,B<u<h,@>>,B<u<h,@>>)>"),e:x("bj<+(u<h,@>?,u<h,@>?,u<h,@>?)>"),Q:x("bj<+(u<h,@>?,B<u<h,@>>,B<u<h,@>>,B<u<h,@>>,u<h,@>?)>"),W:x("bj<u<h,@>?>"),P:x("u<h,@>"),f:x("u<@,@>"),m:x("iB"),v:x("+(B<u<h,@>>,u<h,@>?)"),i:x("+(u<h,@>?,B<u<h,@>>)"),C:x("+(u<h,@>?,B<u<h,@>>,B<u<h,@>>)"),A:x("+(u<h,@>?,u<h,@>?,u<h,@>?)"),F:x("+(u<h,@>?,B<u<h,@>>,B<u<h,@>>,B<u<h,@>>,u<h,@>?)"),N:x("h"),E:x("ag"),a:x("dl<x>"),G:x("dt<u<h,@>>"),x:x("c0<X?>"),U:x("JR"),y:x("L"),z:x("@"),S:x("x"),h:x("u<h,@>?"),X:x("a2?"),u:x("h?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.a1r=new B.ub("owner","Owners",null)
D.a1s=new B.ub("staff","Receptionists",null)
D.a1t=new B.ub("traveller","Guests",null)
D.a1v=new B.xS("none",null)
D.a1w=new B.xS(null,null)
D.a1z=new B.xT(null)
D.a2T=new A.cx(null,null,null,null,null,null,C.aV)
D.ag4=new A.a6(C.pm,null,C.aJ,null,null)
D.c2x=new A.p("Privacy",null,null,null,null,null)
D.ch2=new A.qc("The NamStay team sees NamStay's own income and basic account details. Owners' income and guests' bookings stay private to each guesthouse.",null,null,null,null,null,null,null,null,null,null)
D.ai9=new A.kV(D.ag4,D.c2x,D.ch2,null,null,null,null,null,null,null,!0,null,null,null,!1,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.a5e=new A.c1(null,null,null,null,D.ai9,null)
D.c5l=new A.p("Only blocked owners",null,null,null,null,null)
D.a5F=new B.a1V(null)
D.a6l=new A.X(1,0.8352941176470589,0.8549019607843137,0.8392156862745098,C.N)
D.a6T=new A.X(1,0.9450980392156862,0.9529411764705882,0.9450980392156862,C.N)
D.a78=new B.yA(null)
D.a9p=new A.ab(0,14,0,0)
D.a9D=new A.ab(12,0,12,12)
D.a9E=new A.ab(12,0,6,0)
D.aaj=new A.ab(4,0,4,8)
D.aal=new A.ab(6,0,6,0)
D.aax=new A.cr(C.dU,"No payments in the last 90 days.",null,null)
D.aay=new A.cr(C.eo,"No invoices here.",null,null)
D.aaz=new A.cr(C.eb,"You need the Subscriptions & commission right for NamStay Billing.",null,null)
D.aaG=new A.cr(C.eb,"Only NamStay admins can see this.",null,null)
D.aaH=new A.cr(C.hQ,"No help requests here.",null,null)
D.F7=new A.a1(57508,"MaterialIcons",!1)
D.aaK=new A.cr(D.F7,"No guesthouses here.",null,null)
D.aaL=new A.cr(E.Fe,"Nobody here.",null,null)
D.aaM=new A.cr(C.fc,"Nothing to check.",null,null)
D.En=new A.cr(C.eb,"You need the Security right.",null,null)
D.aaW=new A.cr(C.eo,"No bookings through NamStay yet.",null,null)
D.aaY=new A.cr(C.eb,"Only the NamStay team can see this (after the database update).",null,null)
D.aaZ=new A.cr(C.eb,"You need the Bank details right.",null,null)
D.ab_=new A.cr(C.pa,"No chats yet.",null,null)
D.ab1=new A.cr(F.kr,"No commission this month. Commission starts after a guesthouse accepts a commission agreement.",null,null)
D.ab8=new A.cr(C.dy,"No commission guesthouses yet.",null,null)
D.abb=new A.cr(C.kk,"No NamStay bookings in this period.",null,null)
D.c35=new A.p("Report per guesthouse",C.cK,null,null,null,null)
D.abn=new A.cH(1,C.aU,D.c35,null)
D.c3h=new A.p("Guests who left without paying",C.bM,null,null,null,null)
D.abo=new A.cH(1,C.aU,D.c3h,null)
D.c0O=new A.p("NamStay bank account (owners pay here)",C.bM,null,null,null,null)
D.abp=new A.cH(1,C.aU,D.c0O,null)
D.c4s=new A.p("NamStay Billing: money owners owe NamStay",C.cK,null,null,null,null)
D.abq=new A.cH(1,C.aU,D.c4s,null)
D.c8K=new A.p("Walk-ins of guests who first found the guesthouse in NamStay (last 60 days)",C.a3,null,null,null,null)
D.abr=new A.cH(1,C.aU,D.c8K,null)
D.cam=new A.p("Commission guesthouses",C.cK,null,null,null,null)
D.abs=new A.cH(1,C.aU,D.cam,null)
D.c6N=new A.p("People using NamStay",C.ei,null,null,null,null)
D.abv=new A.cH(1,C.aU,D.c6N,null)
D.c1I=new A.p("How subscriptions work",C.aH,null,null,null,null)
D.c9V=new A.p("The month the account opens is free. The next month is used and paid on its last day. Not paid = blocked on the 1st. Proof sent = open 72 hours while you check. Confirmed = open to the end of the next month. Owners on a commission agreement are on the Commission list and are never blocked automatically.",C.a9,null,null,null,null)
D.aAU=x([D.c9V,C.S],y.p)
D.aby=new A.EL(null,D.c1I,null,D.aAU,C.a1,null,null,null,null)
D.aci=new A.a1(57424,"MaterialIcons",!1)
D.F3=new A.a1(57442,"MaterialIcons",!1)
D.wI=new A.a1(57898,"MaterialIcons",!1)
D.acI=new A.a1(58075,"MaterialIcons",!1)
D.adB=new A.a1(59083,"MaterialIcons",!1)
D.adO=new A.a6(D.F3,null,C.W,null,null)
D.x7=new A.a6(C.iL,null,C.W,null,null)
D.adW=new A.a6(C.dy,18,null,null,null)
D.ae_=new A.a6(C.wS,null,C.aD,null,null)
D.FV=new A.a6(E.wD,null,null,null,null)
D.aen=new A.a6(C.m4,null,C.W,null,null)
D.aer=new A.a6(G.pj,null,null,null,null)
D.aes=new A.a6(C.kn,40,C.V,null,null)
D.acz=new A.a1(57791,"MaterialIcons",!1)
D.aeu=new A.a6(D.acz,18,null,null,null)
D.G_=new A.a6(F.kr,null,C.W,null,null)
D.aeM=new A.a6(G.pj,18,null,null,null)
D.adL=new A.a1(984374,"MaterialIcons",!1)
D.aeS=new A.a6(D.adL,null,C.W,null,null)
D.aeU=new A.a6(F.kr,null,C.V,null,null)
D.afc=new A.a6(C.km,18,null,null,null)
D.afe=new A.a6(C.iM,null,C.aJ,null,null)
D.afo=new A.a6(C.pl,null,C.a_,null,null)
D.afr=new A.a6(E.FO,null,C.aD,null,null)
D.afE=new A.a6(C.pu,null,null,null,null)
D.afL=new A.a6(C.pf,null,C.W,null,null)
D.afP=new A.a6(E.wG,12,C.hH,null,null)
D.afY=new A.a6(C.eb,null,C.a_,null,null)
D.afZ=new A.a6(C.pc,null,C.a_,null,null)
D.ag2=new A.a6(C.kn,null,C.V,null,null)
D.agp=new A.a6(C.wU,null,C.W,null,null)
D.Gm=new A.a6(C.FD,null,C.W,null,null)
D.ags=new A.a6(D.wI,null,null,null,null)
D.agG=new A.a6(G.m1,null,null,null,null)
D.acn=new A.a1(57487,"MaterialIcons",!1)
D.agK=new A.a6(D.acn,null,null,null,null)
D.ah8=new A.hw("Unpaid guests","When a guest leaves and the guesthouse portal shows money still owed, the guest is told at once to pay within 30 days. NamStay reminds them on day 7, 20 and 28 (you can also call, WhatsApp or SMS them here). After 30 days they go on the unpaid list: every guesthouse is warned when that phone number books. When the guesthouse records the payment, the guest comes off the list automatically.",null)
D.ah9=new A.hw("Report per guesthouse","Booked: guests who booked with NamStay in this period.\nStayed: reception booked the guest in.\nPaid: the stay is paid in full.\nCommission earned: the guest stayed and the guesthouse received the money.\nExpected: what you will earn if the guests who booked come and pay.\nTo invoice: earned, not on an invoice yet. An invoice is made when the guest has left.\n\nMonthly clients pay the agreed amount and no commission. Their money and guest names are private, so you see only numbers.",null)
D.ahb=new A.hw("NamStay bank account",'The account where owners pay NamStay. Only the super admin and admins with the "NamStay bank details" right can change it. Every admin is told of a change, and owners see it only after 24 hours. If a change looks wrong, any admin can revoke it in those 24 hours.',null)
D.ahn=new A.hw("Commission guesthouses","Guesthouses that pay NamStay a commission for each booking made in the app, instead of a monthly fee. They are never blocked automatically: only by hand in NamStay Billing when an invoice is not paid. Each guesthouse can have its own rate; if not, the general rate is used.",null)
D.aho=new A.hw("Bypass check","A walk-in is flagged when its phone number belongs to a NamStay guest who, in the 30 days before, looked at that guesthouse, chatted with it, or made an app booking that was not paid. It may be a guest who came through NamStay but was recorded as a walk-in. Check it (call the owner or the guest), then you can add the commission. The owner is told and can answer in the help desk.",null)
D.ahf=new A.hw("Commission",'Only guesthouses that ACCEPTED a commission agreement pay commission, and only on bookings made through NamStay after the agreement. Commission is due when the client paid, or stayed even without paying everything (then "client still owes" shows). Guesthouses on a monthly subscription, or without an agreement, pay no commission.',null)
D.ail=x([D.ahf],y.p)
D.bTG=new A.a_("pending","To approve")
D.bUl=new A.a_("approved","Approved")
D.bUK=new A.a_("hidden","Hidden")
D.bUt=new A.a_("draft","Unfinished")
D.aiv=x([D.bTG,D.bUl,D.bUK,D.bUt,C.kZ],y.L)
D.bWx=new A.eg(["traveller","Travellers",C.wV,C.h8])
D.bWk=new A.eg(["owner","Owners",C.dy,C.W])
D.bWF=new A.eg(["manager","Managers",G.Ft,F.vc])
D.bWr=new A.eg(["employee","Employees",C.fE,C.op])
D.M6=x([D.bWx,D.bWk,D.bWF,D.bWr],A.a9("F<+(h,h,a1,X)>"))
D.bTg=new A.a_("all","All clients")
D.bUq=new A.a_("commission","Commission")
D.bV7=new A.a_("subscription","Monthly")
D.bU6=new A.a_("none","No agreement")
D.b_Y=x([D.bTg,D.bUq,D.bV7,D.bU6],y.L)
D.bTm=new A.a_("unpaid","Not paid")
D.bUZ=new A.a_("overdue","Overdue")
D.Xq=new A.a_("paid","Paid")
D.b02=x([D.bTm,D.bUZ,D.Xq,C.kZ],y.L)
D.bTb=new A.a_(0,"Invoices")
D.bUc=new A.a_(1,"Bookings via NamStay")
D.bTi=new A.a_(2,"Chats")
D.bU3=new A.a_(3,"Payments & references")
D.bTL=new A.a_(4,"NamStay bank")
D.bU9=new A.a_(5,"Bypass check")
D.bTW=new A.a_(6,"Unpaid guests")
D.b0k=x([D.bTb,D.bUc,D.bTi,D.bU3,D.bTL,D.bU9,D.bTW],A.a9("F<+(x,h)>"))
D.bUb=new A.a_("booked","By booking day")
D.bTU=new A.a_("arrival","By arrival day")
D.b0Y=x([D.bUb,D.bTU],y.L)
D.bTY=new A.a_("open","To pay")
D.bTH=new A.a_("listed","On the unpaid list")
D.b1p=x([D.bTY,D.bTH,D.Xq,C.kZ],y.L)
D.bTK=new A.a_("due","To pay this month")
D.bTS=new A.a_("waiting","Proof to check")
D.bV0=new A.a_("paused","Blocked")
D.bTp=new A.a_("trial","Free month")
D.bV1=new A.a_("paying","Paying")
D.bUF=new A.a_("to_agree","Agreement waiting")
D.bVl=new A.a_("extended","Trial extended")
D.b1V=x([C.kZ,D.bTK,D.bTS,D.bV0,D.bTp,D.bV1,D.bUF,D.bVl],y.L)
D.bVa=new A.a_("today","Today")
D.bVp=new A.a_("last_week","Last week")
D.bUU=new A.a_("last_month","Last month")
D.b2a=x([D.bVa,E.Xk,D.bVp,E.zr,D.bUU],y.L)
D.bVe=new A.a_("admin","NamStay team")
D.bV_=new A.a_("owner","Owners")
D.bV6=new A.a_("staff","Receptionists")
D.bVb=new A.a_("traveller","Guests")
D.b3p=x([D.bVe,D.bV_,D.bV6,D.bVb],y.L)
D.c1i=new A.p("% of booking",null,null,null,null,null)
D.a3z=new A.e2(!1,null,D.c1i,y.M)
D.c7H=new A.p("N$ per booking",null,null,null,null,null)
D.a3B=new A.e2(!0,null,D.c7H,y.M)
D.b4C=x([D.a3z,D.a3B],A.a9("F<e2<L>>"))
D.ah7=new A.hw("Alerts, email and WhatsApp",'Phone alerts pop up even when NamStay is closed, for everyone who turns them on. Email and WhatsApp send copies of important alerts (security, invoices, payments, new bookings). They work after the email and WhatsApp accounts are connected; until then messages show "Not set up" and nothing is pretended.',null)
D.b4P=x([D.ah7],y.p)
D.bjY=new A.cc("support_tickets",null,null)
D.b5Z=x([D.bjY],A.a9("F<cc>"))
D.ahj=new A.hw("Two-step login for the team","Team accounts can see money, bank details and people. With two-step login, a stolen password is not enough. Choose a date: from that day, team functions only work for team members who use two-step login. Give everyone time to turn it on first (Me \u2192 Two-step login).",null)
D.b8K=x([D.ahj],y.p)
D.ahl=new A.hw("Owed to NamStay",'Every booking made through NamStay at this guesthouse, and the commission on each. "Not invoiced yet" will go on the next monthly invoice.',null)
D.bam=x([D.ahl],y.p)
D.c5R=new A.p("Traveller",null,null,null,null,null)
D.a8A=new A.eI("traveller",D.c5R,C.cG,null,y.r)
D.c8G=new A.p("Owner",null,null,null,null,null)
D.a8z=new A.eI("owner",D.c8G,C.cG,null,y.r)
D.c5O=new A.p("Receptionist",null,null,null,null,null)
D.a8B=new A.eI("staff",D.c5O,C.cG,null,y.r)
D.bc1=x([D.a8A,D.a8z,D.a8B],A.a9("F<eI<h>>"))
D.ahd=new A.hw("Agreements","Each owner chooses one agreement with NamStay: a monthly subscription, or commission per booking made through NamStay. Until one side proposes and the other accepts, there is NO commission and no fee yet (free month).",null)
D.bds=x([D.ahd],y.p)
D.bhR=x([E.Xp,E.Xm,E.Xo],y.L)
D.bjZ=new B.Oz(null)
D.bNg={now:0,today:1,week:2,total:3}
D.bmb=new A.c(D.bNg,["Online now","Today","7 days","All accounts"],y.l)
D.bMd={all:0,trial:1,extended:2,commission:3,subscription:4,to_agree:5,paying:6,paused:7,due:8,waiting:9}
D.bmc=new A.c(D.bMd,["All subscription owners (and not decided yet)","In free month","Free trial extended","On commission","On monthly subscription","Agreement waiting","Paying","Blocked (not paid)","To pay this month","Proof sent, to check"],y.l)
D.bN1={submitted:0,authorized:1,added:2,edited:3,removed:4,authorization_cancelled:5}
D.bml=new A.c(D.bN1,["Submitted by the guesthouse","Change authorized","Added by NamStay Billing","Changed by NamStay Billing","Removed by NamStay Billing","Authorization cancelled"],y.l)
D.bMT={sent:0,queued:1,not_configured:2,no_address:3,failed:4}
D.bmq=new A.c(D.bMT,["sent","waiting to send","NOT SENT: not set up yet","not sent: no address","FAILED"],y.l)
D.bmv=new A.cI([null,"Everything","places","Guesthouses","rooms","Rooms","profiles","Accounts","place_staff","Receptionists","shifts","Shifts","bookings","Bookings","owner_subscriptions","Subscriptions","subscription_payments","Subscription payments","support_tickets","Help requests","app_settings","Settings","towns","Towns"],A.a9("cI<h?,h>"))
D.bMw={sent:0,queued:1,sending:2,failed:3,not_configured:4}
D.bV2=new A.a_("Sent",C.V)
D.bUo=new A.a_("Waiting",C.aD)
D.bTo=new A.a_("Sending",C.aD)
D.bUi=new A.a_("Failed",C.a_)
D.bTu=new A.a_("Not set up",C.a_)
D.S5=new A.c(D.bMw,[D.bV2,D.bUo,D.bTo,D.bUi,D.bTu],A.a9("c<h,+(h,X)>"))
D.bN2={full:0,places:1,subscriptions:2,bank:3,namstay_bank:4,security:5,people:6,helpdesk:7,revenue:8,towns:9}
D.Sa=new A.c(D.bN2,["FULL RIGHTS: all the work below except bank details (cannot delete admins or change team rights; can reset an admin's password)","Guesthouses (register, edit, approve, delete)","NamStay Billing: subscriptions, commission invoices, block / unblock","Bank details of guesthouses (authorize and change) \u2014 not included in full rights","NamStay's own bank details (where owners pay) \u2014 not included in full rights","Security (locked accounts, failed logins, unlock)","People (edit and delete accounts)","Help desk (password reset codes)","NamStay income","Town information"],y.l)
D.bNm={insert:0,update:1,delete:2}
D.Sc=new A.c(D.bNm,["added","changed","deleted"],y.l)
D.bMe={subscription:0,commission:1,none:2}
D.yO=new A.c(D.bMe,["Monthly subscription","Commission","No agreement yet"],y.l)
D.bMf={guesthouse:0,owner:1,general:2}
D.Si=new A.c(D.bMf,["own rate","owner agreement","general rate"],y.l)
D.bM1=new B.OZ(null)
D.c3N=new A.p("Nobody here.",C.a9,null,null,null,null)
D.bOF=new A.J(C.aK,D.c3N,null)
D.aaa=new A.ab(24,8,24,0)
D.c2t=new A.p("Invoices are also made automatically on the 1st of each month for the month before. Bookings already on an invoice are never charged twice.",C.ax,null,null,null,null)
D.bOI=new A.J(D.aaa,D.c2t,null)
D.c2Q=new A.p("Only the super admin can switch these.",C.a9,null,null,null,null)
D.bOJ=new A.J(C.cU,D.c2Q,null)
D.bRF=new A.bs("Blocked",C.a_,C.b4,null)
D.bRW=new A.bs("Part paid",C.aD,C.aT,null)
D.bS0=new A.bs("Commission added",C.V,C.ak,null)
D.bS2=new A.bs("Void",C.aJ,C.e6,null)
D.bS5=new A.bs("Active",C.V,C.ak,null)
D.bS9=new A.bs("Free month",C.V,C.ak,null)
D.bSa=new A.bs("Not paid",C.a_,C.b4,null)
D.bSd=new A.bs("Closed",C.a_,C.b4,null)
D.bSe=new A.bs("Open 72 h \xb7 checking",C.aD,C.aT,null)
D.clH=new B.Ww(null)
D.bVx=new A.br(C.dy,"Guesthouses",D.clH)
D.ac5=new B.NE(null)
D.bVC=new A.br(D.F7,"Reports",D.ac5)
D.adl=new A.a1(58751,"MaterialIcons",!1)
D.clV=new B.aku(null)
D.bVH=new A.br(D.adl,"Settings",D.clV)
D.a1q=new B.KJ(null)
D.bVJ=new A.br(C.pv,"Subscriptions",D.a1q)
D.ac7=new B.NJ(null)
D.bVO=new A.br(P.iN,"History",D.ac7)
D.clE=new B.ahy(null)
D.bVR=new A.br(C.Fi,"Overview",D.clE)
D.bM_=new B.OY(null)
D.bVV=new A.br(C.dU,"NamStay Billing",D.bM_)
D.a79=new B.M8(null)
D.bVW=new A.br(F.kr,"Commission",D.a79)
D.bXI=new B.Re(null)
D.bVX=new A.br(C.x3,"Security",D.bXI)
D.clF=new B.Wn(null)
D.bW_=new A.br(G.wY,"People",D.clF)
D.ac6=new B.NH(null)
D.bWb=new A.br(C.hQ,"Help desk",D.ac6)
D.bXd=new A.c8("Changes (kept forever)",null,null)
D.bXk=new A.c8("Owners on monthly subscription",null,null)
D.bXo=new A.c8("Team",null,null)
D.bXp=new A.c8("Protected history",null,null)
D.bXs=new A.c8("Last messages",null,null)
D.bXv=new A.c8("Block / unblock history",null,null)
D.bXA=new A.c8("To check",null,null)
D.A8=new A.M(0,38)
D.bZX=new A.M(0,42)
D.c_n=new A.M(70,36)
D.cf1=new A.H(!0,C.a_,null,null,null,null,15,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c0h=new A.p("Turn on two-step login",D.cf1,null,null,null,null)
D.c0r=new A.p("Only after you checked the request is really from the owner (official email and a call back to the registered number). Authorizing does not change anything yet.",C.d8,null,null,null,null)
D.c0w=new A.p("Email",null,null,null,null,null)
D.c0D=new A.p("Add a team member",null,null,null,null,null)
D.c0M=new A.p("The owner must already have a NamStay account (Create account in the app). Then fill in the place for them.",C.cC,null,null,null,null)
D.Zn=new A.p("Unblock",null,null,null,null,null)
D.c0V=new A.p("The person must first create a NamStay account (Create account). Then type their number here.",C.a9,null,null,null,null)
D.c0W=new A.p("Push the update to everyone",null,null,null,null,null)
D.c0X=new A.p("Unlock this account?",null,null,null,null,null)
D.c11=new A.p("Remove own rate",null,null,null,null,null)
D.c1j=new A.p("Register a guesthouse for an owner",C.bO,null,null,null,null)
D.c1k=new A.p("Private business record: only what happened is kept (no amounts, guest names or texts).",C.a9,null,null,null,null)
D.Zq=new A.p("Delete for good",null,null,null,null,null)
D.c1y=new A.p("Email and WhatsApp warnings are not set up yet",null,null,null,null,null)
D.Zr=new A.p("Unlock",null,null,null,null,null)
D.c1E=new A.p("Tell the client:",C.a3,null,null,null,null)
D.c1G=new A.p("Set in the Subscriptions tab (tap the fee at the top)",null,null,null,null,null)
D.c1K=new A.p("Set rate",null,null,null,null,null)
D.c1M=new A.p("They are on a separate list (Commission tab) and are never blocked automatically. Tap for this month's commission.",null,null,null,null,null)
D.c1Q=new A.p("Nobody in the last 5 minutes.",null,null,null,null,null)
D.c1R=new A.p("Asks for a longer trial",F.AF,null,null,null,null)
D.c1W=new A.p("Every payment to NamStay, with the bank or proof reference used to trace it. A payment cannot be confirmed without a reference.",C.ax,null,null,null,null)
D.c25=new A.p("Email copies",null,null,null,null,null)
D.c2a=new A.p("Stop showing",null,null,null,null,null)
D.c2e=new A.p("Older versions cannot continue until they update. Use it for important fixes.",null,null,null,null,null)
D.c2m=new A.p("Cancel authorization",null,null,null,null,null)
D.c2o=new A.p("No email or WhatsApp messages yet.",C.a9,null,null,null,null)
D.c2s=new A.p("Proposed to every new owner (recommended plan). Tap to change.",null,null,null,null,null)
D.c2v=new A.p("Create and fill in the details",null,null,null,null,null)
D.c2y=new A.p("Protects money, bank details and people.",null,null,null,null,null)
D.c2B=new A.p("Excel file",null,null,null,null,null)
D.c2D=new A.p("Push the update to everyone",C.a3,null,null,null,null)
D.c2I=new A.p("Choose the date",null,null,null,null,null)
D.c2J=new A.p("Unblock when the outstanding amount is paid, or for an approved exception.",C.d8,null,null,null,null)
D.c2K=new A.p("Set up",null,null,null,null,null)
D.c2T=new A.p("Call, help desk, edit",null,null,null,null,null)
D.c37=new A.p("This removes the person, their guesthouses (if any), rooms, bookings and history. It cannot be undone.",null,null,null,null,null)
D.c3a=new A.p("Required update",C.aH,null,null,null,null)
D.c3c=new A.p("Needs the WhatsApp Business (Cloud API) account and an approved message template.",null,null,null,null,null)
D.c3l=new A.p('Tap to see them. When the money arrives, press "Payment received: unblock".',null,null,null,null,null)
D.c3n=new A.p("Please do this today:\n1. Call (or email) the client.\n2. Explain why the payment was not confirmed (for example: money not in the account, wrong amount, unclear proof, wrong reference).\n3. Tell them how to fix it: pay or pay the difference, then upload a clear new proof in NamStay (More \u2192 Subscription). Their account opens again for 72 hours while you check it.",null,null,null,null,null)
D.c3r=new A.p("Add",null,null,null,null,null)
D.c3D=new A.p("The owner gets an alert with this short reason, their percentage and what is missing. After that they get a reminder every 24 hours (they can switch it off).",C.a9,null,null,null,null)
D.c3F=new A.p("Who has it, and from when it is required",null,null,null,null,null)
D.c3H=new A.p("Every owner, staff member and guest gets an alert: tap to update. You can make it required.",null,null,null,null,null)
D.c3I=new A.p("Stop requiring",null,null,null,null,null)
D.c3K=new A.p("Next step: contact the client",null,null,null,null,null)
D.c3L=new A.p("Remove all",null,null,null,null,null)
D.c3Q=new A.p("Write the reason. The owner sees it, and the account stays closed.",C.a9,null,null,null,null)
D.c3T=new A.p("For every guesthouse without its own rate. Tap to change.",null,null,null,null,null)
D.c3Z=new A.p("Applies to bookings paid from now on. Bookings already paid keep their commission. The owner is told.",C.ax,null,null,null,null)
D.c4j=new A.p("No bank details yet.",C.a9,null,null,null,null)
D.c4q=new A.p("Payment received: unblock",null,null,null,null,null)
D.c4z=new A.p("What can they do?",C.a3,null,null,null,null)
D.c4D=new A.p("WhatsApp copies",null,null,null,null,null)
D.c4H=new A.p("Make commission invoices for",null,null,null,null,null)
D.c4J=new A.p("This account is protected.",C.a9,null,null,null,null)
D.c4U=new A.p("SMS",null,null,null,null,null)
D.c4W=new A.p("Every NamStay admin is told now. Owners see the change only after 24 hours, and any admin can revoke it before then.",C.d8,null,null,null,null)
D.c4X=new A.p("Authorize a change",null,null,null,null,null)
D.c5h=new A.p("Monthly subscription fee",null,null,null,null,null)
D.c5i=new A.p("No locked accounts.",C.a9,null,null,null,null)
D.c5N=new A.p("Gives a 6-digit code to tell the client by phone",null,null,null,null,null)
D.c5T=new A.p("No flagged walk-ins.",C.a9,null,null,null,null)
D.ZH=new A.p("Register a guesthouse for an owner",null,null,null,null,null)
D.c5V=new A.p("Revoke this change?",null,null,null,null,null)
D.c60=new A.p("Cancel this debt?",null,null,null,null,null)
D.c62=new A.p("Town information",null,null,null,null,null)
D.c64=new A.p("Delete guesthouse for good?",null,null,null,null,null)
D.c65=new A.p("Monthly subscription fee",C.a3,null,null,null,null)
D.c66=new A.p("Commission for new owners",null,null,null,null,null)
D.c69=new A.p("Ask the owner to finish",null,null,null,null,null)
D.c6c=new A.p("Agreement & details",null,null,null,null,null)
D.c6e=new A.p("Travellers will not be able to book this owner's places. Nothing is deleted: bookings, invoices and payments stay.",C.d8,null,null,null,null)
D.c6f=new A.p("Commission this month",null,null,null,null,null)
D.c6g=new A.p("Used by every commission guesthouse that has no rate of its own. A rate set on one guesthouse always wins.",C.d8,null,null,null,null)
D.c6h=new A.p("Delete this account for good?",null,null,null,null,null)
D.c6l=new A.p("Phone alerts when the app is closed; email and WhatsApp copies",null,null,null,null,null)
D.c6u=new A.p("Guests who chatted with commission guesthouses in the last 30 days. Only numbers, no messages. Many chats with no booking, or guests saying they stayed there without a booking, can mean bookings outside the app.",C.ax,null,null,null,null)
D.c6v=new A.p("No bank account shown to owners yet.",C.a9,null,null,null,null)
D.c6w=new A.p("Alerts, email and WhatsApp",null,null,null,null,null)
D.c6D=new A.p("NamStay management",C.dp,null,null,null,null)
D.ZK=new A.p("Revoke",null,null,null,null,null)
D.c6Q=new A.p("Extend",null,null,null,null,null)
D.c6R=new A.p("Edit account",null,null,null,null,null)
D.c76=new A.p("Add commission to this booking?",null,null,null,null,null)
D.c7d=new A.p('"About this town" and things to see, shown to travellers',null,null,null,null,null)
D.c7f=new A.p("Change team rights",null,null,null,null,null)
D.c7i=new A.p("Make invoices",null,null,null,null,null)
D.c7j=new A.p("Some clients are not used to technology: if in doubt, call them.",C.ax,null,null,null,null)
D.c7p=new A.p("Who is online",null,null,null,null,null)
D.c7r=new A.p("Two-step login for the team",C.a3,null,null,null,null)
D.c7x=new A.p("Only the super admin can add or remove team members.",C.a9,null,null,null,null)
D.c7L=new A.p('Needs an email service (Resend) connected to the Edge Function "notify".',null,null,null,null,null)
D.c7O=new A.p("Those owners are blocked. Check the payment today, then confirm or call the client.",null,null,null,null,null)
D.ZO=new A.p("Cancel debt",null,null,null,null,null)
D.c83=new A.p('1. Open NamStay \u2192 Log in \u2192 "I have a reset code from the NamStay team".\n2. Type your phone number and this code.\n3. Choose a new password (only you know it).\nThe code works once and expires in 24 hours.',null,null,null,null,null)
D.c8d=new A.p("Edit name, phone or type",null,null,null,null,null)
D.c8e=new A.p("Those owners are blocked now. Check the payments today.",null,null,null,null,null)
D.c8q=new A.p("Check your bank statement. Type the reference you see there (or on the proof), so the money can be traced later. The same reference cannot be used twice.",C.a9,null,null,null,null)
D.c8t=new A.p("Call guesthouse",null,null,null,null,null)
D.c8w=new A.p("Step 1: Authorize a change",null,null,null,null,null)
D.c8H=new A.p("Send to everyone",null,null,null,null,null)
D.c8V=new A.p("Reset password (help desk)",null,null,null,null,null)
D.c9c=new A.p("Tap a person to call, help with the password, edit or delete.",C.a9,null,null,null,null)
D.c9e=new A.p("Add / change",null,null,null,null,null)
D.c9h=new A.p("Town information",C.a3,null,null,null,null)
D.c9k=new A.p("An owner proposed terms, or has not accepted yet. Tap to see them.",null,null,null,null,null)
D.c9n=new A.p("Tap a number to see the details.",C.ax,C.aY,null,null,null)
D.c9o=new A.p("Never blocked.",C.a9,null,null,null,null)
D.c9v=new A.p("NamStay income this month",E.AE,null,null,null,null)
D.c9B=new A.p("Payment not confirmed",null,null,null,null,null)
D.c9H=new A.p("General commission (all guesthouses)",null,null,null,null,null)
D.ca2=new A.p("Reset code",null,null,null,null,null)
D.ca3=new A.p("Only when you saw the money (bank, e-wallet or cash). The account opens at once until the end of next month, and an invoice is made.",C.a9,null,null,null,null)
D.ca7=new A.p("Authorize",null,null,null,null,null)
D.cah=new A.p("Block (unpaid)",null,null,null,null,null)
D.caj=new A.p("Change owner",null,null,null,null,null)
D.cao=new A.p("Two-step login for the team",null,null,null,null,null)
D.cau=new A.p("Delete account",C.tu,null,null,null,null)
D.cax=new A.p("Alerts, email and WhatsApp",C.a3,null,null,null,null)
D.caG=new A.p("Every change in NamStay: who did it and when. Kept for 6 months. Only the NamStay team sees this.",C.ax,null,null,null,null)
D.caH=new A.p("Add commission",null,null,null,null,null)
D.caS=new A.p("Also deletes their guesthouses and history",null,null,null,null,null)
D.cb2=new A.p("What is owed",null,null,null,null,null)
D.cbg=new B.BE(null)
D.cbK=new A.fQ("  \u2192  ",null,null,C.bJ,null,null,null,null,null,null,null)
D.cdg=new A.H(!0,null,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ce1=new A.H(!0,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.nq,null,null,null,null,null,null,null,null)
D.cfg=new A.H(!0,C.bx,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfu=new A.H(!0,C.W,null,null,null,null,34,C.dg,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfD=new A.H(!0,C.W,null,null,null,null,36,C.al,null,8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ci2=new B.BQ(null)
D.cjp=new B.SS(null)})()};
(a=>{a["LxcpLpbR+bbHH2UPIp/rgC2Ukb0="]=a.current})($__dart_deferred_initializers__);