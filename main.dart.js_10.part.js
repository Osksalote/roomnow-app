((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={a29:function a29(d){this.a=d},
bUG(d){var x,w,v="covered_until"
switch(d.h(0,"client_type")){case"commission":if(d.h(0,"fixed")!=null)x="Commission "+A.aE(d.h(0,"fixed"))+" per stay"
else{x=d.h(0,"pct")
x="Commission "+A.f(x==null?0:x)+"%"}break
case"subscription":x=A.aE(d.h(0,"fee"))
w=d.h(0,v)==null?"":" \xb7 paid until "+A.as(d.h(0,v))
w="Monthly "+x+w
x=w
break
default:x="No agreement accepted yet"
break}return x},
bZl(d){var x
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
NT:function NT(d){this.a=d},
afN:function afN(d){var _=this
_.d="week"
_.e="booked"
_.f="all"
_.r=""
_.w=null
_.x=d
_.c=_.a=null},
bdA:function bdA(d,e){this.a=d
this.b=e},
bdz:function bdz(d,e){this.a=d
this.b=e},
bdy:function bdy(d,e){this.a=d
this.b=e},
bdQ:function bdQ(d,e){this.a=d
this.b=e},
bdR:function bdR(d,e){this.a=d
this.b=e},
bdH:function bdH(d){this.a=d},
bdI:function bdI(d){this.a=d},
bdS:function bdS(d){this.a=d},
bdP:function bdP(d){this.a=d},
bdJ:function bdJ(d,e){this.a=d
this.b=e},
bdK:function bdK(d,e){this.a=d
this.b=e},
bdG:function bdG(d,e){this.a=d
this.b=e},
bdL:function bdL(d){this.a=d},
bdM:function bdM(d,e){this.a=d
this.b=e},
bdF:function bdF(d,e){this.a=d
this.b=e},
bdN:function bdN(d,e){this.a=d
this.b=e},
bdE:function bdE(d,e){this.a=d
this.b=e},
bdO:function bdO(d){this.a=d},
bdD:function bdD(d,e){this.a=d
this.b=e},
bdC:function bdC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdB:function bdB(d,e,f){this.a=d
this.b=e
this.c=f},
mb:function mb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Fa:function Fa(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aCM:function aCM(d){this.a=d},
aCN:function aCN(d){this.a=d},
aCL:function aCL(d,e,f){this.a=d
this.b=e
this.c=f},
aCK:function aCK(d,e){this.a=d
this.b=e},
KE(d){return B.crD(d)},
crD(d){var x=0,w=A.o(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$KE=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n={}
n.a=A.b([],y.t)
u=4
l=n
x=7
return A.d(A.a14(),$async$KE)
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
q=new A.ad(C.a7,r)
p=new A.ad(C.a7,r)
n.b=null
n.c="guesthouse"
x=8
return A.d(A.dI(new B.bO6(n,q,p),d,!0,null,y.y),$async$KE)
case 8:if(f!==!0||d.e==null){x=1
break}o=A.nq(C.i.ga_(C.ed),q.a.a)
if(o==null||C.p.ab(p.a.a).length<2||n.b==null){A.bi(d,"Type the owner's phone, the name and choose the town",!0)
x=1
break}n.d=null
x=9
return A.d(A.ag(d,new B.bO7(n,o,p),null),$async$KE)
case 9:if(!f){x=1
break}if(d.e==null||n.d==null){x=1
break}n=A.aL(new B.bO8(n),!1,null,y.z)
A.K(d,!1).ak(n)
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$KE,w)},
caf(){return new B.xZ(null)},
a_G(d){return B.crw(d)},
crw(d){var x=0,w=A.o(y.H),v,u,t,s
var $async$a_G=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t={}
x=3
return A.d(A.abz(),$async$a_G)
case 3:s=f
if(d.e==null){x=1
break}if(s==null){A.bi(d,"No internet. Try again later.",!0)
x=1
break}u=new A.ad(C.a7,$.a3())
t.a=!1
x=4
return A.d(A.bY(null,null,!0,null,new B.bNh(t,s,u),d,null,!0,!0,y.y),$async$a_G)
case 4:if(f!==!0||d.e==null){x=1
break}t.b=0
x=5
return A.d(A.ag(d,new B.bNi(t,s,u),null),$async$a_G)
case 5:if(f)if(d.e!=null)A.bi(d,A.z("Sent to")+" "+t.b+" "+A.z("people"),!1)
case 1:return A.m(v,w)}})
return A.n($async$a_G,w)},
ahO:function ahO(d){this.a=d},
bnK:function bnK(){},
bnL:function bnL(){},
bnu:function bnu(){},
bnM:function bnM(d){this.a=d},
bnB:function bnB(d){this.a=d},
bnv:function bnv(){},
bnw:function bnw(d){this.a=d},
bnt:function bnt(d){this.a=d},
bnn:function bnn(){},
bns:function bns(d){this.a=d},
bno:function bno(){},
bnC:function bnC(d){this.a=d},
bnD:function bnD(d){this.a=d},
bnr:function bnr(){},
bnE:function bnE(d){this.a=d},
bnq:function bnq(){},
bnF:function bnF(d){this.a=d},
bnp:function bnp(){},
bnG:function bnG(d){this.a=d},
bnH:function bnH(d){this.a=d},
bnI:function bnI(d){this.a=d},
bnJ:function bnJ(d){this.a=d},
bnx:function bnx(d){this.a=d},
bny:function bny(d){this.a=d},
bnz:function bnz(d){this.a=d},
bnA:function bnA(d){this.a=d},
bO6:function bO6(d,e,f){this.a=d
this.b=e
this.c=f},
bO5:function bO5(d,e,f){this.a=d
this.b=e
this.c=f},
bO2:function bO2(d,e){this.a=d
this.b=e},
bO1:function bO1(d,e){this.a=d
this.b=e},
bO3:function bO3(d,e,f){this.a=d
this.b=e
this.c=f},
bO0:function bO0(d,e){this.a=d
this.b=e},
bO4:function bO4(d){this.a=d},
bO7:function bO7(d,e,f){this.a=d
this.b=e
this.c=f},
bO8:function bO8(d){this.a=d},
OO:function OO(d){this.a=d},
VT:function VT(){var _=this
_.f=_.e=_.d=null
_.r="now"
_.c=_.a=null},
bgD:function bgD(d){this.a=d},
bgw:function bgw(d,e){this.a=d
this.b=e},
bgx:function bgx(d,e){this.a=d
this.b=e},
bgy:function bgy(d){this.a=d},
bgA:function bgA(d){this.a=d},
bgB:function bgB(d,e){this.a=d
this.b=e},
bgz:function bgz(d,e){this.a=d
this.b=e},
bgC:function bgC(d){this.a=d},
WK:function WK(d){this.a=d},
ahZ:function ahZ(d){var _=this
_.d="pending"
_.e=""
_.f=d
_.c=_.a=null},
bqo:function bqo(d){this.a=d},
bqm:function bqm(d){this.a=d},
bqk:function bqk(d){this.a=d},
bql:function bql(d){this.a=d},
bqn:function bqn(d,e){this.a=d
this.b=e},
bqe:function bqe(d,e){this.a=d
this.b=e},
bqc:function bqc(d){this.a=d},
bqd:function bqd(d){this.a=d},
bqf:function bqf(d,e){this.a=d
this.b=e},
bqi:function bqi(d,e){this.a=d
this.b=e},
bqg:function bqg(d){this.a=d},
bqh:function bqh(d){this.a=d},
bqj:function bqj(d,e){this.a=d
this.b=e},
bqF:function bqF(d){this.a=d},
bqw:function bqw(d,e){this.a=d
this.b=e},
bqG:function bqG(d,e){this.a=d
this.b=e},
bqE:function bqE(d,e){this.a=d
this.b=e},
bqH:function bqH(d,e){this.a=d
this.b=e},
bqI:function bqI(d){this.a=d},
bqJ:function bqJ(d){this.a=d},
bqt:function bqt(){},
bqu:function bqu(d,e){this.a=d
this.b=e},
bqs:function bqs(d){this.a=d},
bqv:function bqv(d,e,f){this.a=d
this.b=e
this.c=f},
bqr:function bqr(d){this.a=d},
bqx:function bqx(d){this.a=d},
bqy:function bqy(d,e,f){this.a=d
this.b=e
this.c=f},
bqq:function bqq(d){this.a=d},
bqz:function bqz(d,e,f){this.a=d
this.b=e
this.c=f},
bqp:function bqp(d){this.a=d},
bqA:function bqA(d,e){this.a=d
this.b=e},
bqB:function bqB(d,e){this.a=d
this.b=e},
bqC:function bqC(d,e){this.a=d
this.b=e},
bqD:function bqD(d,e){this.a=d
this.b=e},
n9:function n9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
WB:function WB(d){this.a=d},
WC:function WC(d){var _=this
_.d="admin"
_.e=d
_.c=_.a=null},
boE:function boE(d){this.a=d},
boK:function boK(d,e){this.a=d
this.b=e},
boJ:function boJ(d,e){this.a=d
this.b=e},
boL:function boL(d){this.a=d},
boM:function boM(d,e){this.a=d
this.b=e},
boI:function boI(d,e,f){this.a=d
this.b=e
this.c=f},
boG:function boG(d){this.a=d},
boH:function boH(d,e,f){this.a=d
this.b=e
this.c=f},
boF:function boF(d){this.a=d},
xZ:function xZ(d){this.a=d},
aq6:function aq6(d){this.a=d},
aq5:function aq5(d,e){this.a=d
this.b=e},
aq4:function aq4(d,e){this.a=d
this.b=e},
aq3:function aq3(d,e,f){this.a=d
this.b=e
this.c=f},
ach:function ach(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b1h:function b1h(d,e){this.a=d
this.b=e},
akK:function akK(d){this.a=d},
bxX:function bxX(d){this.a=d},
bxY:function bxY(d){this.a=d},
bxW:function bxW(){},
bxZ:function bxZ(d){this.a=d},
bxV:function bxV(){},
by_:function by_(d){this.a=d},
bxU:function bxU(){},
by0:function by0(d){this.a=d},
h3:function h3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
uj:function uj(d,e,f){this.c=d
this.d=e
this.a=f},
aq9:function aq9(d){this.a=d},
aqa:function aqa(d){this.a=d},
aq8:function aq8(d,e,f){this.a=d
this.b=e
this.c=f},
aq7:function aq7(d){this.a=d},
C1:function C1(d){this.a=d},
amg:function amg(d){this.d=d
this.c=this.a=null},
bDB:function bDB(d,e,f){this.a=d
this.b=e
this.c=f},
bDz:function bDz(d){this.a=d},
bDA:function bDA(){},
bDC:function bDC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bDD:function bDD(d){this.a=d},
bDF:function bDF(d){this.a=d},
bDE:function bDE(d,e){this.a=d
this.b=e},
KX:function KX(d){this.a=d},
Tw:function Tw(d){var _=this
_.d=d
_.e="all"
_.f=""
_.c=_.a=null},
b0h:function b0h(d){this.a=d},
b0q:function b0q(d,e){this.a=d
this.b=e},
b0o:function b0o(d){this.a=d},
b0m:function b0m(d){this.a=d},
b0n:function b0n(d,e){this.a=d
this.b=e},
b0p:function b0p(d){this.a=d},
b0D:function b0D(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b0C:function b0C(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b0z:function b0z(d,e,f){this.a=d
this.b=e
this.c=f},
b0y:function b0y(d,e){this.a=d
this.b=e},
b0A:function b0A(d){this.a=d},
b0B:function b0B(d){this.a=d},
b0E:function b0E(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b0w:function b0w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b0v:function b0v(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b0s:function b0s(d,e,f){this.a=d
this.b=e
this.c=f},
b0r:function b0r(d,e){this.a=d
this.b=e},
b0t:function b0t(d){this.a=d},
b0u:function b0u(d){this.a=d},
b0x:function b0x(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b0a:function b0a(d,e){this.a=d
this.b=e},
b08:function b08(d){this.a=d},
b09:function b09(d){this.a=d},
b0b:function b0b(d){this.a=d},
b06:function b06(d){this.a=d},
b07:function b07(d){this.a=d},
b0c:function b0c(d,e,f){this.a=d
this.b=e
this.c=f},
b0k:function b0k(d){this.a=d},
b0i:function b0i(d){this.a=d},
b0j:function b0j(d){this.a=d},
b0l:function b0l(d){this.a=d},
b0f:function b0f(d,e,f){this.a=d
this.b=e
this.c=f},
b0e:function b0e(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b0d:function b0d(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b0g:function b0g(d){this.a=d},
b1f:function b1f(d){this.a=d},
b1g:function b1g(d){this.a=d},
b0K:function b0K(){},
b0L:function b0L(d){this.a=d},
b0M:function b0M(d,e){this.a=d
this.b=e},
b0X:function b0X(d,e,f){this.a=d
this.b=e
this.c=f},
b17:function b17(d,e){this.a=d
this.b=e},
b0J:function b0J(d){this.a=d},
b19:function b19(d,e){this.a=d
this.b=e},
b1a:function b1a(d,e){this.a=d
this.b=e},
b1b:function b1b(d,e){this.a=d
this.b=e},
b1c:function b1c(d,e){this.a=d
this.b=e},
b1d:function b1d(d){this.a=d},
b1e:function b1e(d){this.a=d},
b0N:function b0N(d){this.a=d},
b0O:function b0O(d){this.a=d},
b0P:function b0P(d,e){this.a=d
this.b=e},
b0Q:function b0Q(d){this.a=d},
b0R:function b0R(d){this.a=d},
b0S:function b0S(d){this.a=d},
b0T:function b0T(d){this.a=d},
b0U:function b0U(d){this.a=d},
b0V:function b0V(d){this.a=d},
b0W:function b0W(d){this.a=d},
b0Y:function b0Y(d){this.a=d},
b0I:function b0I(){},
b0Z:function b0Z(d){this.a=d},
b1_:function b1_(d){this.a=d},
b10:function b10(d){this.a=d},
b0H:function b0H(){},
b11:function b11(d){this.a=d},
b0G:function b0G(){},
b12:function b12(d){this.a=d},
b0F:function b0F(d,e){this.a=d
this.b=e},
b13:function b13(d,e){this.a=d
this.b=e},
b18:function b18(d,e,f){this.a=d
this.b=e
this.c=f},
b14:function b14(d,e,f){this.a=d
this.b=e
this.c=f},
b15:function b15(d){this.a=d},
b16:function b16(d,e,f){this.a=d
this.b=e
this.c=f},
bNh:function bNh(d,e,f){this.a=d
this.b=e
this.c=f},
bNg:function bNg(d,e,f){this.a=d
this.b=e
this.c=f},
bNd:function bNd(d,e){this.a=d
this.b=e},
bNc:function bNc(d,e){this.a=d
this.b=e},
bNe:function bNe(d){this.a=d},
bNf:function bNf(d){this.a=d},
bNi:function bNi(d,e,f){this.a=d
this.b=e
this.c=f},
KH(d,e,f){return B.crV(d,e,f)},
crV(d,e,f){var x=0,w=A.o(y.H),v,u=2,t=[],s,r,q,p,o,n
var $async$KH=A.k(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:q={}
p=$.cW
p.toString
if(!J.e(e.h(0,"is_superadmin"),!0))s=J.e(e.h(0,"role"),"admin")&&!p.f
else s=!0
q.a=null
u=4
n=q
x=7
return A.d(B.a0C(e.h(0,"id")),$async$KH)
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
return A.d(A.dI(new B.bP4(q,e,A.bN(e.h(0,"phone")),p,d,s,f),d,!0,null,y.H),$async$KH)
case 8:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$KH,w)},
a_m(d,e){return B.coc(d,e)},
coc(d,e){var x=0,w=A.o(y.H),v,u
var $async$a_m=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:u={}
x=3
return A.d(A.eY(d,"Reset password for "+A.f(e.h(0,"full_name"))+"?","Only do this after checking it is really the client (call them on their number). You will get a code to tell them; they choose their own new password.","Get code"),$async$a_m)
case 3:if(!g){x=1
break}if(d.e==null){x=1
break}u.a=null
x=4
return A.d(A.ag(d,new B.bIa(u,e),null),$async$a_m)
case 4:if(!g){x=1
break}if(d.e==null||u.a==null){x=1
break}x=5
return A.d(A.bY(null,null,!0,null,new B.bIb(u,A.bN(e.h(0,"phone"))),d,null,!0,!0,y.H),$async$a_m)
case 5:case 1:return A.m(v,w)}})
return A.n($async$a_m,w)},
aoy(d,e){return B.cmQ(d,e)},
cmQ(d,e){var x=0,w=A.o(y.H),v,u,t,s,r,q,p,o
var $async$aoy=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:p={}
o=e.h(0,"full_name")
if(o==null)o=""
u=$.a3()
t=new A.ad(new A.bh(o,C.aD,C.aq),u)
o=e.h(0,"phone")
if(o==null)o=""
s=new A.ad(new A.bh(o,C.aD,C.aq),u)
o=e.h(0,"role")
p.a=A.aG(o==null?"traveller":o)
x=3
return A.d(A.bY(null,null,!0,null,new B.bHf(p,t,s),d,null,!0,!0,y.y),$async$aoy)
case 3:if(g!==!0||d.e==null){x=1
break}r=C.p.ab(s.a.a)
o=r.length===0
q=o?null:A.nq(C.i.ga_(C.ed),r)
if(!o&&q==null){A.bi(d,"Type a real phone number",!0)
x=1
break}x=4
return A.d(A.ag(d,new B.bHg(p,e,t,q),"Saved"),$async$aoy)
case 4:case 1:return A.m(v,w)}})
return A.n($async$aoy,w)},
aow(d,e){var x=0,w=A.o(y.H),v,u
var $async$aow=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:u=new A.ad(C.a7,$.a3())
x=3
return A.d(A.bY(null,null,!0,null,new B.bH6(e,u),d,null,!0,!0,y.y),$async$aow)
case 3:if(g!==!0||d.e==null){x=1
break}x=4
return A.d(A.ag(d,new B.bH7(e,u),"Account deleted"),$async$aow)
case 4:case 1:return A.m(v,w)}})
return A.n($async$aow,w)},
a_A(d,e,f){var x=0,w=A.o(y.H),v,u,t,s,r,q
var $async$a_A=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:s=e==null
r=s?"":e
q=new A.ad(new A.bh(r,C.aD,C.aq),$.a3())
if(s){r=D.Sh.gcQ()
r=r.dj(r,new B.bKQ())}else r=f
u=A.iZ(r,y.N)
x=3
return A.d(A.bY(null,null,!0,null,new B.bKR(e,q,u),d,null,!0,!0,y.y),$async$a_A)
case 3:if(h!==!0||d.e==null){x=1
break}t=s?A.nq(C.i.ga_(C.ed),q.a.a):e
if(t==null){A.bi(d,"Type a real phone number",!0)
x=1
break}x=4
return A.d(A.ag(d,new B.bKS(t,u),"Team rights saved"),$async$a_A)
case 4:case 1:return A.m(v,w)}})
return A.n($async$a_A,w)},
crE(d,e,f,g,h){var x=null
return A.bY(x,x,!0,x,new B.bOd(e,h,f,g),d,x,!0,!0,y.H)},
bP4:function bP4(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bOY:function bOY(d){this.a=d},
bOZ:function bOZ(d,e){this.a=d
this.b=e},
bP_:function bP_(d){this.a=d},
bP0:function bP0(d,e,f){this.a=d
this.b=e
this.c=f},
bP1:function bP1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bP2:function bP2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bP3:function bP3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ip:function Ip(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bIa:function bIa(d,e){this.a=d
this.b=e},
bIb:function bIb(d,e){this.a=d
this.b=e},
bI8:function bI8(d,e){this.a=d
this.b=e},
bI9:function bI9(d){this.a=d},
bHf:function bHf(d,e,f){this.a=d
this.b=e
this.c=f},
bHe:function bHe(d,e,f){this.a=d
this.b=e
this.c=f},
bHb:function bHb(d,e){this.a=d
this.b=e},
bHa:function bHa(d,e){this.a=d
this.b=e},
bHc:function bHc(d){this.a=d},
bHd:function bHd(d){this.a=d},
bHg:function bHg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bH6:function bH6(d,e){this.a=d
this.b=e},
bH4:function bH4(d){this.a=d},
bH5:function bH5(d){this.a=d},
bH7:function bH7(d,e){this.a=d
this.b=e},
bKQ:function bKQ(){},
bKR:function bKR(d,e,f){this.a=d
this.b=e
this.c=f},
bKP:function bKP(d,e,f){this.a=d
this.b=e
this.c=f},
bKM:function bKM(d,e,f){this.a=d
this.b=e
this.c=f},
bKL:function bKL(d,e,f){this.a=d
this.b=e
this.c=f},
bKN:function bKN(d){this.a=d},
bKO:function bKO(d){this.a=d},
bKS:function bKS(d,e){this.a=d
this.b=e},
bOd:function bOd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bO9:function bO9(d){this.a=d},
bOa:function bOa(d,e,f){this.a=d
this.b=e
this.c=f},
bOb:function bOb(d,e,f){this.a=d
this.b=e
this.c=f},
bOc:function bOc(d){this.a=d},
NW:function NW(d){this.a=d},
afO:function afO(d){var _=this
_.d="open"
_.e=d
_.c=_.a=null},
be_:function be_(d){this.a=d},
be0:function be0(d){this.a=d},
bdX:function bdX(d,e){this.a=d
this.b=e},
bdW:function bdW(d,e){this.a=d
this.b=e},
bdY:function bdY(d){this.a=d},
bdZ:function bdZ(d,e,f){this.a=d
this.b=e
this.c=f},
bdV:function bdV(d){this.a=d},
NY:function NY(d){this.a=d},
afS:function afS(d,e){var _=this
_.d=null
_.e=""
_.f=d
_.w=_.r=!1
_.x=null
_.y=e
_.c=_.a=null},
beb:function beb(d,e){this.a=d
this.b=e},
bec:function bec(d,e){this.a=d
this.b=e},
bed:function bed(d,e){this.a=d
this.b=e},
bee:function bee(d){this.a=d},
bea:function bea(d,e,f){this.a=d
this.b=e
this.c=f},
bef:function bef(d){this.a=d},
beg:function beg(d){this.a=d},
beh:function beh(d,e){this.a=d
this.b=e},
bei:function bei(d){this.a=d},
yL:function yL(d){this.a=d},
adx:function adx(){this.d=0
this.c=this.a=null},
b6G:function b6G(d){this.a=d},
b6H:function b6H(d){this.a=d},
b6B:function b6B(){},
b6C:function b6C(){},
b6D:function b6D(d){this.a=d},
b6A:function b6A(d){this.a=d},
b6E:function b6E(d){this.a=d},
b6z:function b6z(d){this.a=d},
b6F:function b6F(){},
y_:function y_(d,e){this.c=d
this.a=e},
aqe:function aqe(d){this.a=d},
aqb:function aqb(d){this.a=d},
aqc:function aqc(d){this.a=d},
aqd:function aqd(d){this.a=d},
T6:function T6(d){this.a=d},
amR:function amR(d){var _=this
_.d="open"
_.e=d
_.c=_.a=null},
bFw:function bFw(d){this.a=d},
bFB:function bFB(d,e){this.a=d
this.b=e},
bFx:function bFx(d){this.a=d},
bFy:function bFy(d){this.a=d},
bFz:function bFz(d){this.a=d},
bFA:function bFA(d){this.a=d},
bFC:function bFC(d,e){this.a=d
this.b=e},
bFM:function bFM(d,e){this.a=d
this.b=e},
bFL:function bFL(d,e){this.a=d
this.b=e},
bFN:function bFN(d){this.a=d},
bFO:function bFO(d){this.a=d},
bFH:function bFH(d){this.a=d},
bFI:function bFI(d,e){this.a=d
this.b=e},
bFJ:function bFJ(d){this.a=d},
bFK:function bFK(d,e,f){this.a=d
this.b=e
this.c=f},
bFF:function bFF(d){this.a=d},
bFD:function bFD(d){this.a=d},
bFE:function bFE(d){this.a=d},
bFG:function bFG(d,e){this.a=d
this.b=e},
Pc:function Pc(d){this.a=d},
Wg:function Wg(d){var _=this
_.d="unpaid"
_.e=!1
_.r=_.f=0
_.w=d
_.c=_.a=null},
blP:function blP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blQ:function blQ(d){this.a=d},
blH:function blH(d,e){this.a=d
this.b=e},
blF:function blF(d,e){this.a=d
this.b=e},
blG:function blG(d){this.a=d},
blI:function blI(d,e){this.a=d
this.b=e},
blN:function blN(){},
blO:function blO(d,e,f){this.a=d
this.b=e
this.c=f},
blJ:function blJ(d){this.a=d},
blK:function blK(d){this.a=d},
blL:function blL(d,e,f){this.a=d
this.b=e
this.c=f},
blM:function blM(d,e,f){this.a=d
this.b=e
this.c=f},
blD:function blD(d,e,f){this.a=d
this.b=e
this.c=f},
blB:function blB(d){this.a=d},
blC:function blC(d){this.a=d},
blE:function blE(d,e,f){this.a=d
this.b=e
this.c=f},
bmc:function bmc(d){this.a=d},
bm2:function bm2(){},
bm3:function bm3(){},
bmd:function bmd(d){this.a=d},
blX:function blX(d){this.a=d},
blY:function blY(d){this.a=d},
blZ:function blZ(d){this.a=d},
bm4:function bm4(d){this.a=d},
bm5:function bm5(d){this.a=d},
bm6:function bm6(d,e){this.a=d
this.b=e},
bm7:function bm7(d,e){this.a=d
this.b=e},
bm8:function bm8(d){this.a=d},
bm9:function bm9(d){this.a=d},
bma:function bma(d,e){this.a=d
this.b=e},
bmb:function bmb(d,e,f){this.a=d
this.b=e
this.c=f},
blV:function blV(d){this.a=d},
blR:function blR(d){this.a=d},
blS:function blS(d){this.a=d},
blW:function blW(d,e){this.a=d
this.b=e},
bm_:function bm_(d){this.a=d},
blU:function blU(d){this.a=d},
bm0:function bm0(d){this.a=d},
blT:function blT(d){this.a=d},
bm1:function bm1(){},
xp:function xp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Pd:function Pd(d){this.a=d},
ahj:function ahj(d){this.d=d
this.c=this.a=null},
bmi:function bmi(d){this.a=d},
bmg:function bmg(d,e){this.a=d
this.b=e},
bme:function bme(d){this.a=d},
bmf:function bmf(d){this.a=d},
bmh:function bmh(d,e){this.a=d
this.b=e},
bml:function bml(d){this.a=d},
bmj:function bmj(d){this.a=d},
bmk:function bmk(d){this.a=d},
bmm:function bmm(d,e){this.a=d
this.b=e},
bmq:function bmq(d){this.a=d},
bmn:function bmn(d){this.a=d},
bmo:function bmo(d){this.a=d},
bmp:function bmp(d,e){this.a=d
this.b=e},
Rt:function Rt(d){this.a=d},
akr:function akr(d){this.d=d
this.c=this.a=null},
bxy:function bxy(d){this.a=d},
bxw:function bxw(d,e,f){this.a=d
this.b=e
this.c=f},
bxt:function bxt(d){this.a=d},
bxr:function bxr(d){this.a=d},
bxs:function bxs(d){this.a=d},
bxu:function bxu(d,e){this.a=d
this.b=e},
bxv:function bxv(d){this.a=d},
bxx:function bxx(){},
Mn:function Mn(d){this.a=d},
ady:function ady(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
b6M:function b6M(d){this.a=d},
b6P:function b6P(d){this.a=d},
b6N:function b6N(d){this.a=d},
b6O:function b6O(d){this.a=d},
b6Q:function b6Q(d){this.a=d},
b6X:function b6X(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b6W:function b6W(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b6S:function b6S(d,e){this.a=d
this.b=e},
b6R:function b6R(d,e){this.a=d
this.b=e},
b6T:function b6T(d){this.a=d},
b6U:function b6U(d){this.a=d},
b6V:function b6V(d){this.a=d},
b6Y:function b6Y(d,e,f){this.a=d
this.b=e
this.c=f},
b6L:function b6L(d){this.a=d},
b6J:function b6J(d){this.a=d},
b6K:function b6K(){},
b6I:function b6I(){},
b75:function b75(){},
b76:function b76(d){this.a=d},
b7_:function b7_(d){this.a=d},
b70:function b70(){},
b71:function b71(d,e){this.a=d
this.b=e},
b72:function b72(d){this.a=d},
b6Z:function b6Z(d,e){this.a=d
this.b=e},
b73:function b73(d,e){this.a=d
this.b=e},
b74:function b74(d,e){this.a=d
this.b=e},
y0:function y0(d){this.a=d},
acj:function acj(d){this.d=d
this.c=this.a=null},
b1A:function b1A(d){this.a=d},
b1y:function b1y(d,e,f){this.a=d
this.b=e
this.c=f},
b1w:function b1w(d,e){this.a=d
this.b=e},
b1x:function b1x(d){this.a=d},
b1z:function b1z(d,e,f){this.a=d
this.b=e
this.c=f},
b1u:function b1u(d,e){this.a=d
this.b=e},
b1v:function b1v(d){this.a=d},
BQ:function BQ(d){this.a=d},
alM:function alM(d){this.d=d
this.c=this.a=null},
bBT:function bBT(d){this.a=d},
bBQ:function bBQ(){},
bBR:function bBR(d,e){this.a=d
this.b=e},
bBO:function bBO(d){this.a=d},
bBP:function bBP(d){this.a=d},
bBS:function bBS(d,e){this.a=d
this.b=e},
bBM:function bBM(){},
bBN:function bBN(d){this.a=d},
coO(d,e){return A.dI(new B.bJD(e),d,!0,null,y.H)},
bJD:function bJD(d){this.a=d},
Cc:function Cc(d,e){this.c=d
this.a=e},
Tv:function Tv(d){this.d=d
this.c=this.a=null},
b00:function b00(d){this.a=d},
b_U:function b_U(d,e){this.a=d
this.b=e},
b_S:function b_S(d){this.a=d},
b_T:function b_T(d){this.a=d},
b_V:function b_V(d,e,f){this.a=d
this.b=e
this.c=f},
b_Z:function b_Z(d,e){this.a=d
this.b=e},
b_W:function b_W(d){this.a=d},
b_X:function b_X(d){this.a=d},
b_Y:function b_Y(d,e){this.a=d
this.b=e},
b0_:function b0_(d,e,f){this.a=d
this.b=e
this.c=f},
b04:function b04(d){this.a=d},
b05:function b05(d,e){this.a=d
this.b=e},
b02:function b02(d,e,f){this.a=d
this.b=e
this.c=f},
b03:function b03(d,e,f){this.a=d
this.b=e
this.c=f},
b01:function b01(d){this.a=d},
aqV(){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqV=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.M().b
s===$&&A.a()
u=y.z
x=3
return A.d(s.fn("admin_active_users",u),$async$aqV)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqV,w)},
a0z(){var x=0,w=A.o(y.h),v,u,t
var $async$a0z=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fn("admin_commission_stats",y.z),$async$a0z)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0z,w)},
ar1(){var x=0,w=A.o(y.D),v,u,t
var $async$ar1=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_commission_places",A.I(["p_month",null],y.N,y.z),y.R),$async$ar1)
case 3:v=t.aB(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar1,w)},
arc(d){var x=0,w=A.o(y.D),v,u,t
var $async$arc=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_place_commission_bookings",A.I(["p_place",d,"p_month",null],y.N,y.z),y.R),$async$arc)
case 3:v=t.aB(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arc,w)},
arC(d){var x=0,w=A.o(y.S),v,u,t,s
var $async$arC=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.M().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.Z("generate_commission_invoices",A.I(["p_month",A.aQ("yyyy-MM-dd").N(d)],y.N,u),u),$async$arC)
case 3:v=s.aI(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arC,w)},
ar7(d){var x=0,w=A.o(y.D),v,u,t
var $async$ar7=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_invoices",A.I(["p_status",d,"p_month",null],y.N,y.z),y.R),$async$ar7)
case 3:v=t.aB(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar7,w)},
ar6(){var x=0,w=A.o(y.h),v,u,t
var $async$ar6=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fn("admin_invoice_totals",y.z),$async$ar6)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar6,w)},
a0y(d){var x=0,w=A.o(y.D),v,u,t
var $async$a0y=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_commission_bookings",A.I(["p_month",A.aQ("yyyy-MM-dd").N(d),"p_owner",null],y.N,y.z),y.R),$async$a0y)
case 3:v=t.aB(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0y,w)},
ar5(d,e,f){var x=0,w=A.o(y.D),v,u,t
var $async$ar5=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_guesthouse_report",A.I(["p_from",A.aQ("yyyy-MM-dd").N(d),"p_to",A.aQ("yyyy-MM-dd").N(e),"p_by",f],y.N,y.z),y.R),$async$ar5)
case 3:v=t.aB(h,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar5,w)},
ar4(d,e,f,g){var x=0,w=A.o(y.D),v,u,t
var $async$ar4=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_guesthouse_bookings",A.I(["p_place",d,"p_from",A.aQ("yyyy-MM-dd").N(e),"p_to",A.aQ("yyyy-MM-dd").N(f),"p_by",g],y.N,y.z),y.R),$async$ar4)
case 3:v=t.aB(i,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar4,w)},
aqX(d){var x=0,w=A.o(y.D),v,u,t
var $async$aqX=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_block_history",A.I(["p_owner",d],y.N,y.z),y.R),$async$aqX)
case 3:v=t.aB(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqX,w)},
aqY(d,e){var x=0,w=A.o(y.S),v,u,t,s
var $async$aqY=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:t=$.M().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.Z("admin_block_owner",A.I(["p_owner",d,"p_reason",e],y.N,u),u),$async$aqY)
case 3:v=s.aI(g)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqY,w)},
aqW(d){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqW=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.M().b
t===$&&A.a()
u=y.z
s=y.h
x=3
return A.d(t.Z("admin_bank_overview",A.I(["p_place",d],y.N,u),u),$async$aqW)
case 3:v=s.a(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqW,w)},
arf(){var x=0,w=A.o(y.h),v,u,t
var $async$arf=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fn("admin_security_overview",y.z),$async$arf)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arf,w)},
ar0(d){var x=0,w=A.o(y.D),v,u,t
var $async$ar0=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_chat_leads",A.I(["p_days",d],y.N,y.z),y.R),$async$ar0)
case 3:v=t.aB(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar0,w)},
aqZ(d){var x=0,w=A.o(y.h),v,u,t,s
var $async$aqZ=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.M().b
t===$&&A.a()
u=y.z
s=y.h
x=3
return A.d(t.Z("admin_bypass_check",A.I(["p_days",d],y.N,u),u),$async$aqZ)
case 3:v=s.a(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aqZ,w)},
ar_(d,e){var x=0,w=A.o(y.S),v,u,t,s
var $async$ar_=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:t=$.M().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.Z("admin_charge_bypass",A.I(["p_booking",d,"p_reason",e],y.N,u),u),$async$ar_)
case 3:v=s.aI(g)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar_,w)},
ar8(){var x=0,w=A.o(y.h),v,u,t
var $async$ar8=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fn("admin_message_status",y.z),$async$ar8)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar8,w)},
bXl(d,e){var x=$.M().b
x===$&&A.a()
return x.Z("set_message_channels",A.I(["p_email",d,"p_whatsapp",e],y.N,y.z),y.H)},
bXn(d){var x=$.M().b
x===$&&A.a()
return x.Z("set_team_mfa_required",A.I(["p_from",d==null?null:A.aQ("yyyy-MM-dd").N(d)],y.N,y.z),y.H)},
asD(){var x=0,w=A.o(y.h),v,u=2,t=[],s,r,q,p
var $async$asD=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s=$.M().b
s===$&&A.a()
p=y.h
x=7
return A.d(s.fn("team_mfa_status",y.z),$async$asD)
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
return A.n($async$asD,w)},
arb(){var x=0,w=A.o(y.D),v,u,t
var $async$arb=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.fn("admin_place_agreements",y.R),$async$arb)
case 3:v=t.aB(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arb,w)},
ar3(d){var x=0,w=A.o(y.D),v,u,t
var $async$ar3=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_guest_debts",A.I(["p_status",d],y.N,y.z),y.R),$async$ar3)
case 3:v=t.aB(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar3,w)},
a0A(){var x=0,w=A.o(y.h),v,u,t,s
var $async$a0A=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.M().b
s===$&&A.a()
u=y.z
x=3
return A.d(s.fn("admin_subscription_stats",u),$async$a0A)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0A,w)},
arh(d){var x=0,w=A.o(y.D),v,u,t
var $async$arh=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_subscriptions",A.I(["p_filter",d],y.N,y.z),y.R),$async$arh)
case 3:v=t.aB(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arh,w)},
arj(){var x=0,w=A.o(y.D),v,u,t
var $async$arj=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_trial_requests",A.I(["p_status","requested"],y.N,y.z),y.R),$async$arj)
case 3:v=t.aB(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arj,w)},
asC(){var x=0,w=A.o(y.D),v,u,t
var $async$asC=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.bf("subscription_payments").eI("*, profiles!subscription_payments_owner_id_fkey(full_name, phone)").bF("status","submitted").dO("created_at",!0),$async$asC)
case 3:v=t.aB(e,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$asC,w)},
ara(d){var x=0,w=A.o(y.D),v,u,t
var $async$ara=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_payments",A.I(["p_days",d],y.N,y.z),y.R),$async$ara)
case 3:v=t.aB(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ara,w)},
ar9(){var x=0,w=A.o(y.h),v,u,t
var $async$ar9=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fn("admin_namstay_bank",y.z),$async$ar9)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar9,w)},
ari(){var x=0,w=A.o(y.h),v,u,t
var $async$ari=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=y.h
x=3
return A.d(u.fn("admin_support_counts",y.z),$async$ari)
case 3:v=t.a(e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ari,w)},
arJ(d,e,f){var x=0,w=A.o(y.D),v,u,t,s,r,q
var $async$arJ=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:r=$.M().b
r===$&&A.a()
u=r.bf("audit_log").eI("id,at,actor,actor_name,actor_role,tbl,action,record_id,place_id,summary,changes")
if(f!=null)u=u.bF("tbl",f)
r=C.p.ab(e)
if(r.length!==0){t=A.bK("[,()%]",!0,!1)
s=A.dm(r,t," ")
u=A.il(u.fa(u.fe("or","("+("summary.ilike.%"+s+"%,actor_name.ilike.%"+s+"%")+")")),u.$ti.c)}q=A
x=3
return A.d((d!=null?A.il(u.fa(u.fe("at","lt."+d.lx().mk())),u.$ti.c):u).dO("at",!1).r1(100),$async$arJ)
case 3:v=q.aB(h,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arJ,w)},
arg(){var x=0,w=A.o(y.h),v,u,t,s
var $async$arg=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.M().b
s===$&&A.a()
u=y.z
x=3
return A.d(s.fn("admin_stats",u),$async$arg)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arg,w)},
ard(d,e){var x=0,w=A.o(y.D),v,u,t
var $async$ard=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.Z("admin_places",A.I(["p_status",d,"p_search",e],y.N,y.z),y.R),$async$ard)
case 3:v=t.aB(g,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ard,w)},
ar2(d,e,f,g){var x=0,w=A.o(y.N),v,u,t,s
var $async$ar2=A.k(function(h,i){if(h===1)return A.l(i,w)
for(;;)switch(x){case 0:t=$.M().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.Z("admin_create_place",A.I(["p_owner_phone",d,"p_name",e,"p_town",f,"p_kind",g],y.N,u),u),$async$ar2)
case 3:v=s.aG(i)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ar2,w)},
are(){var x=0,w=A.o(y.h),v,u,t,s
var $async$are=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s=$.M().b
s===$&&A.a()
u=y.z
x=3
return A.d(s.fn("admin_revenue",u),$async$are)
case 3:t=e
v=t==null?null:A.cX(y.f.a(t),y.N,u)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$are,w)},
bXh(d,e,f){var x=$.M().b
x===$&&A.a()
return x.Z("set_admin",A.I(["p_phone",d,"p_make",e,"p_rights",f],y.N,y.z),y.H)},
arI(d){var x=0,w=A.o(y.N),v,u,t,s
var $async$arI=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.M().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.Z("helpdesk_reset_code",A.I(["p_user",d],y.N,u),u),$async$arI)
case 3:v=s.aG(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$arI,w)},
a0C(d){var x=0,w=A.o(y.u),v,u,t,s
var $async$a0C=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=$.M().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.Z("admin_user_email",A.I(["p_user",d],y.N,u),u),$async$a0C)
case 3:v=s.bN(f)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0C,w)},
a0D(d){var x=0,w=A.o(y.D),v,u,t
var $async$a0D=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=$.M().b
u===$&&A.a()
t=A
x=3
return A.d(u.bf("profiles").eI("id, full_name, phone, phone_country, role, is_superadmin, admin_rights, created_at").bF("role",d).dO("created_at",!1).r1(500),$async$a0D)
case 3:v=t.aB(f,!0,y.P)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$a0D,w)},
aZy(d,e,f){var x=0,w=A.o(y.S),v,u,t,s
var $async$aZy=A.k(function(g,h){if(g===1)return A.l(h,w)
for(;;)switch(x){case 0:t=$.M().b
t===$&&A.a()
u=y.z
s=A
x=3
return A.d(t.Z("push_app_update",A.I(["p_build",d,"p_required",f,"p_note",e],y.N,u),u),$async$aZy)
case 3:u=s.i3(h)
t=u==null?null:C.n.u(u)
v=t==null?0:t
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$aZy,w)}},D,K,I,R,M,O,H,E,S,G,F,T,U,L,P,N,V,Q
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
B.a29.prototype={
t(d){var x=null
return A.aNR(!1,x,C.h5,x,x,x,x,C.a2,x,x,x,x,x,x,x,x,x,x,!0,D.c5n,x,x,x,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,!1,x,x)}}
B.NT.prototype={
S(){return new B.afN(new A.bL())}}
B.afN.prototype={
gIG(){var x,w=new A.am(Date.now(),0,!1),v=A.aw(A.aj(w),A.an(w),A.b7(w),0,0,0,0),u=A.aw(A.aj(v),A.an(v),A.b7(v)-(A.mQ(v)-1),0,0,0,0)
switch(this.d){case"today":x=new A.hO(v,v,y.T)
break
case"last_week":x=new A.hO(A.aw(A.aj(u),A.an(u),A.b7(u)-7,0,0,0,0),A.aw(A.aj(u),A.an(u),A.b7(u)-1,0,0,0,0),y.T)
break
case"month":x=new A.hO(A.aw(A.aj(v),A.an(v),1,0,0,0,0),A.aw(A.aj(v),A.an(v)+1,0,0,0,0,0),y.T)
break
case"last_month":x=new A.hO(A.aw(A.aj(v),A.an(v)-1,1,0,0,0,0),A.aw(A.aj(v),A.an(v),0,0,0,0,0),y.T)
break
case"own":x=this.w
if(x==null)x=new A.hO(v,v,y.T)
break
default:x=new A.hO(u,A.aw(A.aj(u),A.an(u),A.b7(u)+6,0,0,0,0),y.T)
break}return x},
Rq(d){return this.C(new B.bdA(this,d))},
KN(){var x=0,w=A.o(y.H),v=this,u,t,s,r,q
var $async$KN=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:r=new A.am(Date.now(),0,!1)
q=v.c
q.toString
u=A.aw(A.aj(r)-1,A.an(r),1,0,0,0,0)
t=A.aw(A.aj(r)+1,A.an(r),1,0,0,0,0)
x=2
return A.d(A.KG(q,u,null,v.gIG(),t,null),$async$KN)
case 2:s=e
if(s!=null&&v.c!=null)v.Rq(new B.bdz(v,s))
return A.m(null,w)}})
return A.n($async$KN,w)},
Jl(d){return this.aAC(d)},
aAC(d){var x=0,w=A.o(y.H),v=this,u,t
var $async$Jl=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=v.gIG()
t=v.c
t.toString
x=2
return A.d(A.ag(t,new B.bdy(d,u),null),$async$Jl)
case 2:return A.m(null,w)}})
return A.n($async$Jl,w)},
t(d){var x=this,w=x.gIG()
return new A.bj(new B.bdQ(x,w),new B.bdR(x,w),C.bK,x.x,y.w)},
auM(d,e){var x,w,v,u,t,s,r,q,p,o,n="commission",m=null,l="paid_nad",k=!0
if(!J.e(e.h(0,"client_type"),n)){x=e.h(0,n)
if(C.n.u(A.ac(x==null?0:x))<=0){x=e.h(0,l)
x=C.n.u(A.ac(x==null?0:x))>0
k=x}}w=this.gIG()
x=y.p
v=A.b([A.aR(A.j(A.f(e.h(0,"guesthouse")),m,m,m,m,C.bM,m,m,m),1)],x)
if(J.e(e.h(0,"blocked"),!0))v.push(D.bSn)
v.push(D.afl)
v=A.ao(v,C.B,C.t,C.u,0,m)
u=e.h(0,"town")
u=A.f(u==null?"":u)
t=e.h(0,"owner_name")
u=A.j(u+" \xb7 "+A.f(t==null?"":t)+" \xb7 "+B.bUG(e),m,m,m,m,C.at,m,m,m)
t=e.h(0,"booked")
t=C.n.u(A.ac(t==null?0:t))
s=e.h(0,"stayed")
s=C.n.u(A.ac(s==null?0:s))
r=e.h(0,"stayed_paid")
t=A.b([new B.mb(""+t,"Booked",C.bh,m),new B.mb(""+s,"Stayed",C.bh,m),new B.mb(""+C.n.u(A.ac(r==null?0:r)),"Paid in full",C.bh,m)],x)
if(k)t.push(new B.mb(A.aE(e.h(0,n)),"Commission",C.U,m))
t=A.bx(C.ab,t,C.ad,8,18)
s=e.h(0,"waiting")
s=C.n.u(A.ac(s==null?0:s))
r=e.h(0,"coming")
r=C.n.u(A.ac(r==null?0:r))
q=e.h(0,"inside")
q=C.n.u(A.ac(q==null?0:q))
p=e.h(0,"not_come")
p=C.n.u(A.ac(p==null?0:p))
o=e.h(0,"walkins")
x=A.b([v,u,C.S,t,C.aB,A.j(C.i.aK(A.b([""+s+" waiting for payment",""+r+" paid, coming",""+q+" inside now",""+p+" did not come / cancelled",""+C.n.u(A.ac(o==null?0:o))+" walk-ins"],y.s)," \xb7 "),m,m,m,m,C.da,m,m,m)],x)
if(k)x.push(A.j("Guests paid "+A.aE(e.h(0,l))+" \xb7 to invoice "+A.aE(e.h(0,"to_invoice"))+" \xb7 invoiced "+A.aE(e.h(0,"invoiced")),m,m,m,m,C.AL,m,m,m))
return A.aW(A.dC(!1,m,!0,new A.J(C.aw,A.P(x,C.X,C.t,C.u,0,C.y),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new B.bdC(this,d,e,w),m,m,m,m,m,m,m),C.bG,m,C.b2,m)}}
B.mb.prototype={
t(d){var x=null
return A.P(A.b([A.j(this.c,x,x,x,x,A.cF(x,x,this.e,x,x,x,x,x,x,x,x,18,x,x,C.al,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),new A.p(this.d,C.dI,x,x,x,x)],y.p),C.X,C.t,C.a4,0,C.y)}}
B.Fa.prototype={
t(d){var x=null
return A.bA(A.bO(x,x,x,x,x,x,x,x,x,A.j(A.f(this.c.h(0,"guesthouse")),x,x,x,x,x,x,x,x),x,x),x,new A.bj(new B.aCM(this),new B.aCN(this),C.bK,x,y.w),x,x)}}
B.ahO.prototype={
t(d){return new A.bj(new B.bnK(),new B.bnL(),C.bK,null,y.e)}}
B.OO.prototype={
S(){return new B.VT()}}
B.VT.prototype={
aj(){var x=this
x.aA()
x.C8()
x.f=A.SS(C.E_,new B.bgD(x))},
m(){var x=this.f
if(x!=null)x.aQ()
this.av()},
C8(){var x=0,w=A.o(y.H),v=1,u=[],t=this,s,r,q,p
var $async$C8=A.k(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.d(B.aqV(),$async$C8)
case 6:s=e
if(t.c!=null)t.C(new B.bgw(t,s))
v=1
x=5
break
case 3:v=2
p=u.pop()
r=A.ah(p)
if(t.c!=null)t.C(new B.bgx(t,r))
x=5
break
case 2:x=1
break
case 5:return A.m(null,w)
case 1:return A.l(u.at(-1),w)}})
return A.n($async$C8,w)},
a8y(d){var x=this.d,w=null
if(x==null)x=w
else{x=x.h(0,"groups")
if(x==null)x=w
else{x=J.v(x,d)
x=x==null?null:J.v(x,this.r)}}return A.aI(x==null?0:x)},
aQ9(){var x,w=this.d
w=w==null?null:w.h(0,"online")
if(w==null)w=C.aL
x=A.aB(w,!0,y.P)
w=this.c
w.toString
A.dI(new B.bgy(x),w,!1,!0,y.H)},
t(d){var x=this,w=null,v=C.i.dz(D.Mc,0,new B.bgA(x)),u=x.e==null,t=u?C.ak:C.aT,s=A.cn(99),r=A.bg(E.wJ,u?C.hI:C.ax,w,9),q=u?"LIVE":"Retrying",p=y.p
s=A.ao(A.b([D.abA,A.cR(w,A.ao(A.b([r,C.lb,A.j(q,w,w,w,w,A.cF(w,w,u?C.U:C.ax,w,w,w,w,w,w,w,w,11,w,w,C.dj,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],p),C.B,C.t,C.a4,0,w),C.a2,w,w,new A.cw(t,w,w,s,w,w,C.aV),w,w,w,S.Eo,w,w,w)],p),C.B,C.t,C.u,0,w)
t=A.b([],p)
for(u=D.bml.gct(),u=u.gO(u);u.p();){r=u.gF()
t.push(A.cL(w,A.j(r.b,w,w,w,w,w,w,w,w),w,new B.bgB(x,r),x.r===r.a,w,w))}u=A.b([s,C.S,A.bx(C.ab,t,C.ad,0,6),C.ai],p)
if(x.d==null&&x.e==null)u.push(C.GV)
if(x.d==null&&x.e!=null){t=x.e
t.toString
u.push(A.j(A.fe(t),w,w,w,w,C.tv,w,w,w))}t=x.d
if(t!=null){s=A.j(""+v,w,w,w,w,D.cfJ,w,w,w)
r=x.r
if(r==="now")r="people active in the last 5 minutes"
else if(r==="today")r="people used the app today"
else r=r==="week"?"people used the app in the last 7 days":"accounts in total"
C.i.H(u,A.b([s,A.j(r,w,w,w,w,C.a9,w,w,w),C.ai,A.rA(new B.bgC(x)),C.aB,A.ao(A.b([A.aR(A.j("Updates every 15 seconds \xb7 "+A.ci(t.h(0,"at")),w,w,w,w,C.dI,w,w,w),1),A.b0(D.c7r,w,w,x.gaQ8(),w,w)],p),C.B,C.t,C.u,0,w)],p))}return A.aW(new A.J(C.ca,A.P(u,C.X,C.t,C.u,0,C.y),w),w,w,w,w)}}
B.WK.prototype={
S(){return new B.ahZ(new A.bL())}}
B.ahZ.prototype={
nC(){return this.C(new B.bqo(this))},
DC(d){return this.aJU(d)},
aJU(d){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$DC=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=A.f(d.h(0,"owner_name"))
s=A.f(d.h(0,"name"))
r=new A.ad(new A.bh("Hello "+t+", travellers can only find and book complete guesthouses. Please finish "+s+": it takes about 10 minutes and the app guides you step by step.",C.aD,C.aq),$.a3())
t=u.c
t.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.bqm(r),t,null,!0,!0,y.y),$async$DC)
case 3:if(f!==!0||u.c==null){x=1
break}t=u.c
t.toString
x=4
return A.d(A.ag(t,new B.bqn(d,r),"Sent to the owner"),$async$DC)
case 4:case 1:return A.m(v,w)}})
return A.n($async$DC,w)},
Cp(d){return this.awz(d)},
awz(d){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$Cp=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:s=new A.ad(C.a7,$.a3())
r=u.c
r.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.bqe(d,s),r,null,!0,!0,y.y),$async$Cp)
case 3:if(f!==!0||u.c==null){x=1
break}t=A.nq(C.i.ga_(C.ed),s.a.a)
if(t==null){r=u.c
r.toString
A.bi(r,"Type a real phone number",!0)
x=1
break}r=u.c
r.toString
x=4
return A.d(A.ag(r,new B.bqf(d,t),"Owner changed"),$async$Cp)
case 4:if(f)u.nC()
case 1:return A.m(v,w)}})
return A.n($async$Cp,w)},
C6(d){return this.aze(d)},
aze(d){var x=0,w=A.o(y.H),v,u=this,t,s
var $async$C6=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:t=new A.ad(C.a7,$.a3())
s=u.c
s.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.bqi(d,t),s,null,!0,!0,y.y),$async$C6)
case 3:if(f!==!0||u.c==null){x=1
break}s=u.c
s.toString
x=4
return A.d(A.ag(s,new B.bqj(d,t),"Guesthouse deleted"),$async$C6)
case 4:if(f)u.nC()
case 1:return A.m(v,w)}})
return A.n($async$C6,w)},
t(d){var x,w,v,u=this,t=null,s=A.bg(C.fc,t,t,t),r=y.p
s=A.ao(A.b([A.aR(A.ap(t,C.N,!1,t,!0,C.D,t,A.ar(),t,t,t,t,t,t,2,A.aq(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.z("Search name, town, owner or phone"),t,t,t,t,t,t,t,t,t,!0,!0,!1,t,s,t,t,t,t,t,t,t,t,t,t,t,t),C.A,!0,t,!0,t,!1,t,C.P,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,new B.bqF(u),t,!1,t,t,!1,t,!0,t,C.J,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.O,t,t,t,t),1)],r),C.B,C.t,C.u,0,t)
x=A.b([],r)
for(w=0;w<5;++w){v=D.aiC[w]
x.push(new A.J(C.fB,A.cL(t,A.j(v.b,t,t,t,t,t,t,t,t),t,new B.bqG(u,v),u.d===v.a,t,t),t))}return A.bb(A.b([s,C.ai,A.cJ(A.bb(x,t,t,t,C.bq,!1),40,t),C.ai,A.ca(D.G0,D.ZP,new B.bqH(u,d),t),C.ai,new A.bj(new B.bqI(u),new B.bqJ(u),C.bK,u.f,y.w)],r),t,C.aK,t,C.R,!1)}}
B.n9.prototype={
t(d){var x=this,w=null,v=x.f
v=A.f3(w,w,w,w,w,w,w,w,w,v==null?C.bh:v,w,C.YP,C.eo,w,w,w,w,w,w,w)
return A.ca(A.bg(x.c,w,w,18),A.j(x.d,w,w,w,w,w,w,w,w),x.e,v)}}
B.WB.prototype={
S(){return new B.WC(new A.bL())}}
B.WC.prototype={
IE(){var x=0,w=A.o(y.H),v=this,u
var $async$IE=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.d(B.a_A(u,null,C.N),$async$IE)
case 2:if(v.c!=null)v.C(new B.boE(v))
return A.m(null,w)}})
return A.n($async$IE,w)},
t(d){var x,w,v,u=this,t=null,s=$.cW,r=(s==null?t:s.f)===!0
s=y.p
x=A.b([],s)
for(w=0;w<4;++w){v=D.bjB[w]
x.push(new A.J(C.fB,A.cL(t,A.j(v.b,t,t,t,t,t,t,t,t),t,new B.boK(u,v),u.d===v.a,t,t),t))}s=A.b([A.cJ(A.bb(x,t,t,t,C.bq,!1),40,t),C.ai],s)
if(u.d==="admin"&&r)s.push(A.cV(C.mc,D.c0M,u.gaul(),t))
if(u.d==="admin"&&!r)s.push(D.c7y)
if(u.d!=="admin")s.push(D.c9j)
s.push(C.ai)
s.push(new A.bj(new B.boL(u),new B.boM(u,r),C.bK,u.e,y.w))
return A.bb(s,t,C.aK,t,C.R,!1)}}
B.xZ.prototype={
t(d){var x,w,v=null,u="subscriptions",t=$.cW
t=t==null?v:t.kt("helpdesk")
x=A.b([D.bW1,D.bVH,D.bVT],y.B)
w=$.cW
if((w==null?v:w.kt(u))===!0)x.push(D.bVM)
w=$.cW
if((w==null?v:w.kt(u))===!0)x.push(D.bW5)
w=$.cW
if((w==null?v:w.kt(u))===!0)x.push(D.bVU)
x.push(D.bW9)
if(t===!0)x.push(D.bWl)
t=$.cW
if((t==null?v:t.kt("security"))===!0)x.push(D.bW6)
x.push(D.bVZ)
x.push(D.bVR)
return A.uP(new A.ej(new B.aq6(x),v),0,x.length)}}
B.ach.prototype={
t(d){var x=A.MH(d)
x.toString
return A.iN(x,new B.b1h(this,x),null)}}
B.akK.prototype={
t(d){var x=null,w=y.p,v=A.b([],w),u=$.cW
if((u==null?x:u.f)===!0)C.i.H(v,A.b([A.aW(A.aK(!1,x,x,x,!0,x,x,x,!0,x,D.ag9,x,x,x,x,x,new B.bxX(d),!1,x,x,x,x,x,D.c3O,x,D.c2M,x,C.bz,x),x,C.ak,x,x),C.S],w))
v.push(A.aW(A.aK(!1,x,x,x,!0,x,x,x,!0,x,C.ago,x,x,x,x,x,new B.bxY(d),!1,x,x,x,x,x,D.c6m,x,D.caJ,x,C.bz,x),x,x,x,x))
v.push(C.S)
v.push(A.aW(A.aK(!1,x,x,x,!0,x,x,x,!0,x,C.Gn,x,x,x,x,x,new B.bxZ(d),!1,x,x,x,x,x,D.c3M,x,D.c7t,x,C.bz,x),x,x,x,x))
v.push(C.S)
w=$.cW
if((w==null?x:w.kt("towns"))===!0)v.push(A.aW(A.aK(!1,x,x,x,!0,x,x,x,!0,x,D.agw,x,x,x,x,x,new B.by_(d),!1,x,x,x,x,x,D.c7f,x,D.c9p,x,C.bz,x),x,x,x,x))
v.push(C.S)
v.push(A.aW(A.aK(!1,x,x,x,!0,x,x,x,!0,x,D.Gs,x,x,x,x,x,new B.by0(d),!1,x,x,x,x,x,D.c1N,x,D.c63,x,C.bz,x),x,x,x,x))
v.push(C.S)
v.push(D.a5g)
return A.bb(v,x,C.aK,x,C.R,!1)}}
B.h3.prototype={
t(d){var x=null
return A.aW(A.dC(!1,x,!0,A.P(A.b([new A.J(D.aas,O.v3(A.j(this.c,x,x,x,x,C.a_H,x,x,x),C.h4),x),A.j(this.d,x,x,x,x,C.at,C.aY,x,x)],y.p),C.B,C.cH,C.u,0,C.y),x,!0,x,x,x,x,x,x,x,x,x,x,x,this.e,x,x,x,x,x,x,x),C.bG,x,x,x)}}
B.uj.prototype={
t(d){var x=null
return A.bA(A.bO(x,x,x,x,x,x,x,x,x,A.j(this.d,x,x,x,x,x,x,x,x),x,x),x,new A.bj(new B.aq9(this),new B.aqa(this),C.bK,x,y.w),x,x)}}
B.C1.prototype={
S(){return new B.amg(new A.bL())}}
B.amg.prototype={
C7(d){return this.aA4(d)},
aA4(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$C7=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:q=d.h(0,"about")
if(q==null)q=""
t=$.a3()
s=new A.ad(new A.bh(q,C.aD,C.aq),t)
q=d.h(0,"sights")
if(q==null)q=""
r=new A.ad(new A.bh(q,C.aD,C.aq),t)
q=u.c
q.toString
x=3
return A.d(A.dI(new B.bDB(d,s,r),q,!0,null,y.y),$async$C7)
case 3:if(f!==!0||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.d(A.ag(q,new B.bDC(d,new B.bDA(),s,r),"Saved"),$async$C7)
case 4:if(f)u.C(new B.bDD(u))
case 1:return A.m(v,w)}})
return A.n($async$C7,w)},
t(d){var x=null
return A.bA(A.bO(x,x,x,x,x,x,x,x,x,D.c60,x,x),x,new A.bj(A.cp5(),new B.bDF(this),C.bK,this.d,y.w),x,x)}}
B.KX.prototype={
S(){return new B.Tw(new A.bL())}}
B.Tw.prototype={
nC(){return this.C(new B.b0h(this))},
kP(d){return this.C(new B.b0q(this,d))},
aQC(d){var x
if(J.e(d.h(0,"paused"),!0))return D.bRP
x=d.h(0,"waiting")
if(J.dz(x==null?0:x,0)||J.e(d.h(0,"on_temp"),!0))return D.bSo
if(J.e(d.h(0,"in_trial"),!0))return D.bSi
return D.bSf},
aQE(d){var x="covered_until"
if(J.e(d.h(0,"in_trial"),!0))return"Free month until "+A.as(d.h(0,"trial_ends"))+" \xb7 first payment on "+A.as(d.h(0,x))
if(J.e(d.h(0,"paused"),!0))return"Blocked since "+A.as(d.h(0,x))+" \xb7 not paid"
if(J.e(d.h(0,"on_temp"),!0))return"Proof sent \xb7 open while we check (72 hours)"
return"Open until "+A.as(d.h(0,x))+" \xb7 next payment on "+A.as(d.h(0,x))},
yZ(d){return this.aPO(d)},
aPO(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p
var $async$yZ=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:p=d==null?null:C.o.j(d)
if(p==null)p=""
t=$.a3()
s=u.c
s.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.b0o(new A.ad(new A.bh(p,C.aD,C.aq),t)),s,null,!0,!0,y.N),$async$yZ)
case 3:r=f
if(r==null||u.c==null){x=1
break}q=A.ei(r)
p=u.c
p.toString
x=4
return A.d(A.ag(p,new B.b0p(q),"Fee saved"),$async$yZ)
case 4:if(f)u.nC()
case 1:return A.m(v,w)}})
return A.n($async$yZ,w)},
Ep(d,e){return this.aRT(d,e)},
aRT(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n
var $async$Ep=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:o={}
n=e==null?null:C.o.j(e)
if(n==null)n=""
t=$.a3()
s=new A.ad(new A.bh(n,C.aD,C.aq),t)
r=new A.ad(C.a7,t)
q=new A.ad(C.a7,t)
o.a="eft"
n=u.c
n.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.b0D(o,d,s,q,r),n,null,!0,!0,y.y),$async$Ep)
case 3:if(g!==!0||u.c==null){x=1
break}p=A.ei(s.a.a)
if(p==null||p<=0){o=u.c
o.toString
A.bi(o,"Type the amount received",!0)
x=1
break}if(C.p.ab(q.a.a).length<3){o=u.c
o.toString
A.bi(o,"Type the reference or receipt number",!0)
x=1
break}n=u.c
n.toString
x=4
return A.d(A.ag(n,new B.b0E(o,d,p,r,q),"Unblocked. The owner was told."),$async$Ep)
case 4:if(g)u.nC()
case 1:return A.m(v,w)}})
return A.n($async$Ep,w)},
zc(d,e){return this.aRK(d,e)},
aRK(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$zc=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:r={}
r.a=A.aI(d.h(0,"days"))
t=new A.ad(C.a7,$.a3())
s=u.c
s.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.b0w(r,e,d,t),s,null,!0,!0,y.y),$async$zc)
case 3:if(g!==!0||u.c==null){x=1
break}s=u.c
s.toString
x=4
return A.d(A.ag(s,new B.b0x(r,d,e,t),"Owner told"),$async$zc)
case 4:if(g)u.nC()
case 1:return A.m(v,w)}})
return A.n($async$zc,w)},
q3(d,e){return this.ayr(d,e)},
ayr(d,e){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$q3=A.k(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:j={}
j.a=j.b=null
x=e?3:4
break
case 3:q=d.h(0,"bank_ref")
if(q==null)q=""
p=new A.ad(new A.bh(q,C.aD,C.aq),$.a3())
q=s.c
q.toString
x=5
return A.d(A.bY(null,null,!0,null,new B.b0a(d,p),q,null,!0,!0,y.y),$async$q3)
case 5:if(g!==!0){x=1
break}o=C.p.ab(p.a.a)
j.a=o
if(o.length<3){j=s.c
if(j!=null)A.bi(j,"Type the bank or proof reference",!0)
x=1
break}case 4:q=!e
x=q?6:7
break
case 6:p=new A.ad(new A.bh("Payment not found. Please check and send the proof again.",C.aD,C.aq),$.a3())
n=s.c
n.toString
x=8
return A.d(A.bY(null,null,!0,null,new B.b0b(p),n,null,!0,!0,y.y),$async$q3)
case 8:if(g!==!0){x=1
break}j.b=p.a.a
case 7:n=s.c
if(n==null){x=1
break}m=e?"Confirmed: owner open to the end of next month":"Saved: account stays closed"
x=11
return A.d(A.ag(n,new B.b0c(j,d,e),m),$async$q3)
case 11:x=g?9:10
break
case 9:s.nC()
x=q&&s.c!=null?12:13
break
case 12:r=null
u=15
x=18
return A.d(B.a0C(d.h(0,"owner_id")),$async$q3)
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
n=n==null?null:J.v(n,"full_name")
if(n==null)n="The owner"
m=d.h(0,"profiles")
m=m==null?null:J.v(m,"phone")
k=r
j=j.b
if(C.p.ab(j==null?"":j).length===0)j="payment not found"
else{j.toString
j=C.p.ab(j)}x=19
return A.d(B.crE(q,n,m,k,j),$async$q3)
case 19:case 13:case 10:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$q3,w)},
a2D(d,e,f,g){var x=null,w=y.p
w=A.b([A.ao(A.b([A.bg(e,C.W,x,18),C.cv,A.j(d,x,x,x,x,C.ez,x,x,x)],w),C.B,C.t,C.u,0,x)],w)
if(g!=null)w.push(A.j(g,x,x,x,x,C.at,x,x,x))
w.push(C.aB)
w.push(M.F8(1.45,f,8,8,180,C.eg,!0))
return new A.J(D.a9w,A.P(w,C.aa,C.t,C.u,0,C.y),x)},
a2C(d,e,f){return this.a2D(d,e,f,null)},
E8(d,e){return this.aPK(d,e)},
aPK(d,e){var x=0,w=A.o(y.H),v=this,u,t,s,r,q
var $async$E8=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:r=e.h(0,"default_pct")
r=A.f(r==null?10:r)
u=new A.ad(new A.bh(r,C.aD,C.aq),$.a3())
x=2
return A.d(A.bY(null,null,!0,null,new B.b0k(u),d,null,!0,!0,y.y),$async$E8)
case 2:t=g
r=u.a.a
s=L.u9(A.dm(r,",","."))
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
return A.d(A.ag(d,new B.b0l(s),"Saved"),$async$E8)
case 9:case 8:case 6:case 4:if(g)v.nC()
return A.m(null,w)}})
return A.n($async$E8,w)},
a9_(d,e){var x=y.H
return A.dI(new B.b0f(this,e,d),d,!0,null,x).bo(new B.b0g(this),x)},
t(d){var x=this,w=null
x.a.toString
return A.bA(w,w,new A.bj(new B.b1f(x),new B.b1g(x),C.bK,x.d,y.Q),w,w)}}
B.Ip.prototype={
t(d){var x=null,w=A.f3(x,x,x,x,x,x,x,x,x,x,x,D.c_6,C.Eh,x,x,x,x,x,x,x)
return A.ca(A.bg(this.c,x,x,18),A.j(this.d,x,x,x,x,x,x,x,x),this.e,w)}}
B.NW.prototype={
S(){return new B.afO(new A.bL())}}
B.afO.prototype={
t(d){return new A.bj(new B.be_(this),new B.be0(this),D.b69,this.e,y.g)}}
B.NY.prototype={
S(){var x=A.b([],y.t)
return new B.afS(x,new A.ad(C.a7,$.a3()))}}
B.afS.prototype={
aj(){this.aA()
this.vl(!0)},
vl(d){return this.aIJ(d)},
aHl(){return this.vl(!1)},
aIJ(d){var x=0,w=A.o(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$vl=A.k(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.r){x=1
break}r.C(new B.beb(r,d))
u=4
o=r.d
n=r.e
m=r.f
x=7
return A.d(B.arJ(m.length===0?null:A.bM(C.i.gaD(m).h(0,"at")),n,o),$async$vl)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.C(new B.bec(r,q))
s.push(6)
x=5
break
case 4:u=3
k=t.pop()
p=A.ah(k)
if(r.c!=null)r.C(new B.bed(r,p))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.C(new B.bee(r))
x=s.pop()
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$vl,w)},
aHk(d){var x=d.h(0,"changes"),w=this.c
w.toString
A.dI(new B.bea(this,d,x),w,!0,null,y.H)},
t(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m="action",l="actor_role",k=A.aR(A.ap(n,C.N,!1,n,!0,C.D,n,A.ar(),o.y,n,n,n,n,n,2,A.aq(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.z("Search name or guesthouse"),n,n,n,n,n,n,n,n,n,!0,!0,!1,n,A.bg(C.fc,n,n,n),n,n,n,n,n,n,n,n,n,n,n,n),C.A,!0,n,!0,n,!1,n,C.P,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,new B.bef(o),n,!1,n,n,!1,n,!0,n,C.J,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.I,n,C.O,n,C.a_q,n,n),1),j=o.d,i=A.b([],y.b)
for(x=D.bmE.gct(),x=x.gO(x),w=y.d;x.p();){v=x.gF()
i.push(new A.eK(v.a,A.j(v.b,n,n,n,n,n,n,n,n),C.cG,n,w))}x=y.p
x=A.b([D.cau,C.S,A.ao(A.b([k,C.bs,new A.uT(i,j,n,n,new B.beg(o),n,n,8,n,n,n,n,24,!1,!1,48,n,n,!1,n,n,n,n,C.cG,n,!0,n,n,n,!1,n,y.O)],x),C.B,C.t,C.u,0,n),C.S],x)
k=o.x
if(k!=null)x.push(A.j(A.fe(k),n,n,n,n,C.tv,n,n,n))
k=o.f
if(k.length===0&&!o.r)x.push(G.Eq)
for(j=k.length,i=y.f,u=0;u<k.length;k.length===j||(0,A.G)(k),++u){t=k[u]
if(J.e(t.h(0,m),"delete"))w=C.m4
else w=J.e(t.h(0,m),"insert")?D.acp:C.x8
w=A.bg(w,J.e(t.h(0,m),"delete")?C.a_:C.W,n,n)
v=t.h(0,"summary")
v=A.j(v==null?"":v,n,n,n,n,C.aH,n,n,n)
s=t.h(0,"actor_name")
s=A.f(s==null?"":s)
r=t.h(0,l)==null?"":" ("+A.f(t.h(0,l))+")"
q=t.h(0,m)
p=D.Sj.h(0,q)
q=p==null?q:p
if(J.e(t.h(0,m),"update")&&i.b(t.h(0,"changes"))){p=i.a(t.h(0,"changes")).gcQ()
p=": "+p.aK(p,", ")}else p=""
x.push(new A.c2(n,n,n,C.eI,A.aK(!1,n,!0,n,!0,n,n,n,!0,n,w,n,n,n,n,n,new B.beh(o,t),!1,n,n,n,n,n,A.j(s+r+" \xb7 "+q+p+" \xb7 "+A.ci(t.h(0,"at")),n,n,n,n,n,n,n,n),n,v,n,n,n),n))}if(o.r)x.push(C.rE)
if(!o.r&&!o.w&&k.length!==0)x.push(A.fc(G.a_5,new B.bei(o),n))
return A.bb(x,n,C.aK,n,C.R,!1)}}
B.yL.prototype={
S(){return new B.adx()}}
B.adx.prototype={
gUl(){return A.aw(A.aj(new A.am(Date.now(),0,!1)),A.an(new A.am(Date.now(),0,!1))-this.d,1,0,0,0,0)},
t(d){var x=null
return A.bA(A.bO(D.b9E,x,x,x,x,x,x,x,x,D.c6g,x,x),x,new A.bj(new B.b6G(this),new B.b6H(this),C.bK,new A.dk(this.d,y.a),y.w),x,x)}}
B.y_.prototype={
t(d){var x=null,w=this.c
if(w==null)w="Agreements"
else{w=D.yQ.h(0,w)
w.toString}return A.bA(A.bO(D.b28,x,x,x,x,x,x,x,x,A.j(w,x,x,x,x,x,x,x,x),x,x),x,new A.bj(B.coV(),new B.aqe(this),C.bK,x,y.w),x,x)}}
B.T6.prototype={
S(){return new B.amR(new A.bL())}}
B.amR.prototype={
a8x(){return this.C(new B.bFw(this))},
E_(d){return this.aNT(d)},
aNT(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n
var $async$E_=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:s=A.f(d.h(0,"guest_name"))
r=A.f(d.h(0,"guesthouse"))
q=A.f(d.h(0,"booking_ref"))
p=A.aE(d.h(0,"owed"))
o=A.as(d.h(0,"due_at"))
n=new A.ad(new A.bh("Hello "+s+", you stayed at "+r+" (booking "+q+") and still owe "+p+". Please pay the guesthouse by "+o+". If it is not paid, your name goes on the NamCheckin unpaid list. NamCheckin",C.aD,C.aq),$.a3())
s=u.c
s.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.bFB(d,n),s,null,!0,!0,y.N),$async$E_)
case 3:t=f
if(t==null||u.c==null){x=1
break}if(t==="wa")A.ns(d.h(0,"guest_phone"),n.a.a)
if(t==="sms")A.bVu(d.h(0,"guest_phone"),n.a.a)
s=u.c
s.toString
x=4
return A.d(A.ag(s,new B.bFC(d,n),"Reminder recorded"),$async$E_)
case 4:if(f)u.a8x()
case 1:return A.m(v,w)}})
return A.n($async$E_,w)},
t(d){var x,w,v=this,u=null,t=y.p,s=A.ao(A.b([D.abv,D.aht],t),C.B,C.t,C.u,0,u),r=A.b([],t)
for(x=0;x<4;++x){w=D.b1A[x]
r.push(A.cL(u,A.j(w.b,u,u,u,u,u,u,u,u),u,new B.bFM(v,w),v.d===w.a,u,u))}return A.P(A.b([s,A.bx(C.ab,r,C.ad,0,6),new A.bj(new B.bFN(v),new B.bFO(v),C.bK,v.e,y.w)],t),C.aa,C.t,C.u,0,C.y)}}
B.Pc.prototype={
S(){return new B.Wg(new A.bL())}}
B.Wg.prototype={
Un(d,e,f){return this.C(new B.blP(this,d,f,e))},
aJy(d){return this.Un(d,!1,null)},
yA(d,e){return this.Un(d,!1,e)},
Dx(){return this.C(new B.blQ(this))},
ga8z(){var x=new A.am(Date.now(),0,!1)
return A.aw(A.aj(x),A.an(x)-this.r,1,0,0,0,0)},
Km(d){return""+A.aj(d)+"-"+C.p.cJ(C.o.j(A.an(d)),2,"0")},
CU(){return this.aBl()},
aBl(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$CU=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:s={}
r=A.aw(A.aj(new A.am(Date.now(),0,!1)),A.an(new A.am(Date.now(),0,!1))-1,1,0,0,0,0)
q=u.c
q.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.blH(u,r),q,null,!0,!0,y.k),$async$CU)
case 3:t=e
if(t==null||u.c==null){x=1
break}s.a=0
q=u.c
q.toString
x=4
return A.d(A.ag(q,new B.blI(s,t),null),$async$CU)
case 4:if(e){q=u.c
if(q!=null){s=s.a
A.bi(q,s===0?"No new commission to invoice for "+u.Km(t)+".":""+s+" invoice(s) made. The owners were told.",!1)}u.Dx()}case 1:return A.m(v,w)}})
return A.n($async$CU,w)},
DH(d){return this.aLe(d)},
aLe(d){var x=0,w=A.o(y.H),v,u=this,t,s
var $async$DH=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=3
return A.d(B.aqX(d.h(0,"owner_id")).dD(new B.blN()),$async$DH)
case 3:t=f
s=u.c
if(s==null){x=1
break}x=4
return A.d(A.dI(new B.blO(u,d,t),s,!0,null,y.H),$async$DH)
case 4:case 1:return A.m(v,w)}})
return A.n($async$DH,w)},
y3(d,e){return this.avr(d,e)},
avr(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$y3=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:s=e?"Invoice "+A.f(d.h(0,"invoice_no"))+" not paid":"Paid in full"
r=new A.ad(new A.bh(s,C.aD,C.aq),$.a3())
s=u.c
s.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.blD(e,d,r),s,null,!0,!0,y.y),$async$y3)
case 3:if(g!==!0||u.c==null){x=1
break}s=u.c
s.toString
t=e?"Blocked \u2014 outstanding payment":"Unblocked"
x=4
return A.d(A.ag(s,new B.blE(e,d,r),t),$async$y3)
case 4:if(g)u.Dx()
case 1:return A.m(v,w)}})
return A.n($async$y3,w)},
t(d){return new A.bj(new B.bmc(this),new B.bmd(this),C.bK,this.w,y.Z)}}
B.xp.prototype={
t(d){var x=this,w=null
return A.aW(A.dC(!1,w,!0,new A.J(C.e9,A.P(A.b([O.v3(A.j(x.c,w,w,w,w,A.cF(w,w,x.e,w,w,w,w,w,w,w,w,20,w,w,C.al,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),C.h4),A.j(x.d,w,w,w,w,C.dI,C.aY,w,w)],y.p),C.B,C.cH,C.u,0,C.y),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,x.f,w,w,w,w,w,w,w),C.bG,w,w,w)}}
B.Pd.prototype={
S(){return new B.ahj(new A.bL())}}
B.ahj.prototype={
a9G(){return this.C(new B.bmi(this))},
y6(d){return this.awy(d)},
awy(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p
var $async$y6=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:p=A.E(y.N,y.E)
for(t=["holder","bank","account","branch","type","hint","reason"],s=t.length,r=0;r<s;++r){q=t[r]
p.l(0,q,new A.ad(C.a7,$.a3()))}t=u.c
t.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.bmg(d,p),t,null,!0,!0,y.y),$async$y6)
case 3:if(f!==!0||u.c==null){x=1
break}t=u.c
t.toString
x=4
return A.d(A.ag(t,new B.bmh(p,d),"Saved. All admins were told; owners see it in 24 hours."),$async$y6)
case 4:if(f)u.a9G()
case 1:return A.m(v,w)}})
return A.n($async$y6,w)},
E1(d){return this.aOq(d)},
aOq(d){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$E1=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:u=new A.ad(C.a7,$.a3())
t=v.c
t.toString
x=5
return A.d(A.bY(null,null,!0,null,new B.bml(u),t,null,!0,!0,y.y),$async$E1)
case 5:x=f===!0?2:4
break
case 2:t=v.c
s=t!=null
if(s){x=6
break}else f=s
x=7
break
case 6:x=8
return A.d(A.ag(t,new B.bmm(d,u),"Revoked"),$async$E1)
case 8:case 7:t=f
x=3
break
case 4:t=!1
case 3:if(t)v.a9G()
return A.m(null,w)}})
return A.n($async$E1,w)},
t(d){return new A.bj(B.coU(),new B.bmq(this),C.bK,this.d,y.W)}}
B.Rt.prototype={
S(){return new B.akr(new A.bL())}}
B.akr.prototype={
t(d){return new A.bj(B.coW(),new B.bxy(this),C.bK,this.d,y.W)}}
B.Mn.prototype={
S(){return new B.ady(new A.bL())}}
B.ady.prototype={
Dx(){return this.C(new B.b6M(this))},
aMW(d){return d.h(0,"fixed")!=null?A.aE(d.h(0,"fixed"))+" per booking":A.f(d.h(0,"pct"))+"% per booking"},
E9(d){return this.aPP(d)},
aPP(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$E9=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:r=new A.ad(new A.bh(A.f(d),C.aD,C.aq),$.a3())
q=u.c
q.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.b6P(r),q,null,!0,!0,y.y),$async$E9)
case 3:t=f
q=r.a.a
s=L.u9(A.dm(q,",","."))
if(t!==!0||s==null||u.c==null){x=1
break}q=u.c
q.toString
x=4
return A.d(A.ag(q,new B.b6Q(s),"General commission saved"),$async$E9)
case 4:if(f)u.Dx()
case 1:return A.m(v,w)}})
return A.n($async$E9,w)},
Ea(d){return this.aPR(d)},
aPR(d){var x=0,w=A.o(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Ea=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:l={}
l.a=J.e(d.h(0,"source"),"guesthouse")&&d.h(0,"fixed")!=null
t=J.e(d.h(0,"source"),"guesthouse")&&d.h(0,"pct")!=null?A.f(d.h(0,"pct")):""
s=$.a3()
r=new A.ad(new A.bh(t,C.aD,C.aq),s)
t=J.e(d.h(0,"source"),"guesthouse")&&d.h(0,"fixed")!=null?A.f(d.h(0,"fixed")):""
q=new A.ad(new A.bh(t,C.aD,C.aq),s)
t=d.h(0,"note")
if(t==null)t=""
p=new A.ad(new A.bh(t,C.aD,C.aq),s)
t=u.c
t.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.b6X(l,u,d,q,r,p),t,null,!0,!0,y.N),$async$Ea)
case 3:o=f
if(o==null||u.c==null){x=1
break}l.b=l.c=null
if(o==="save")if(l.a){n=A.j1(C.p.ab(q.a.a),null)
l.b=n
if(n==null){l=u.c
l.toString
v=A.bi(l,"Type the amount in N$.",!0)
x=1
break}}else{t=C.p.ab(r.a.a)
m=L.u9(A.dm(t,",","."))
l.c=m
if(m==null){l=u.c
l.toString
v=A.bi(l,"Type the percentage.",!0)
x=1
break}}t=u.c
t.toString
s=o==="clear"?"Own rate removed":"Commission saved. The owner was told."
x=4
return A.d(A.ag(t,new B.b6Y(l,d,p),s),$async$Ea)
case 4:if(f)u.Dx()
case 1:return A.m(v,w)}})
return A.n($async$Ea,w)},
aLd(d){var x,w=this.c
w.toString
x=A.aL(new B.b6L(d),!1,null,y.X)
return A.K(w,!1).ak(x)},
t(d){return new A.bj(new B.b75(),new B.b76(this),C.bK,this.d,y.V)}}
B.y0.prototype={
S(){return new B.acj(new A.bL())}}
B.acj.prototype={
t(d){var x=null
return A.bA(A.bO(D.bff,x,x,x,x,x,x,x,x,D.c6z,x,x),x,new A.bj(B.coT(),new B.b1A(this),C.bK,this.d,y.W),x,x)}}
B.BQ.prototype={
S(){return new B.alM(new A.bL())}}
B.alM.prototype={
t(d){var x=null
return A.bA(A.bO(D.b8U,x,x,x,x,x,x,x,x,D.caz,x,x),x,new A.bj(B.cp4(),new B.bBT(this),C.bK,this.d,y.W),x,x)}}
B.Cc.prototype={
S(){return new B.Tv(new A.bL())}}
B.Tv.prototype={
Rz(){return this.C(new B.b00(this))},
Cf(){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$Cf=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=$.a3()
s=new A.ad(C.a7,t)
r=new A.ad(C.a7,t)
t=u.c
t.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.b_U(s,r),t,null,!0,!0,y.y),$async$Cf)
case 3:if(e!==!0||u.c==null){x=1
break}if(C.p.ab(s.a.a).length<3){t=u.c
t.toString
v=A.bi(t,"Type the reason.",!0)
x=1
break}t=u.c
t.toString
x=4
return A.d(A.ag(t,new B.b_V(u,s,r),"Authorized. You can now change the details (valid 7 days, one change)."),$async$Cf)
case 4:if(e)u.Rz()
case 1:return A.m(v,w)}})
return A.n($async$Cf,w)},
y0(d,e){return this.awx(d,e)},
awx(d,e){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$y0=A.k(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:r=H.c2i(e)
q=u.c
q.toString
x=3
return A.d(A.bY(null,null,!0,null,new B.b_Z(e,r),q,null,!0,!0,y.N),$async$y0)
case 3:t=g
if(t==null||u.c==null){x=1
break}x=t!=="remove"?4:6
break
case 4:s=r.ajy()
if(s!=null){q=u.c
q.toString
v=A.bi(q,s,!0)
x=1
break}x=5
break
case 6:q=u.c
q.toString
x=7
return A.d(A.eY(q,"Remove the bank details?","Guests will not see any bank details for this guesthouse.","Remove"),$async$y0)
case 7:if(!g){x=1
break}case 5:q=u.c
if(q==null){x=1
break}x=8
return A.d(A.ag(q,new B.b0_(d,t,r),"Saved. The owner was told."),$async$y0)
case 8:if(g)u.Rz()
case 1:return A.m(v,w)}})
return A.n($async$y0,w)},
t(d){var x=A.aC(d,null,y.m).w
return A.eG(!0,A.cJ(new A.bj(new B.b04(this),new B.b05(this,d),C.bK,this.d,y.W),x.a.b*0.85,null),!0,!1,C.a1,!0,!0)}}
var z=a.updateTypes(["aa<u<h,@>?>()","uj(y)","aa<~>()","fZ(y)","~()","y_(y)","Fa(y)","y0(y)","BQ(y)","C1(y)","yL(y)","Cc(y)","aa<C<u<h,@>>>()"])
B.bdA.prototype={
$0(){this.b.$0()
this.a.x=new A.bL()},
$S:0}
B.bdz.prototype={
$0(){var x=this.a
x.w=this.b
x.d="own"},
$S:0}
B.bdy.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0="client_type",a1="subscription",a2="yyyy-MM-dd",a3=A.b([["Guesthouse","Town","Owner","Phone","Client type","Agreement","Booked with NamCheckin","Waiting for payment","Paid, coming","Inside now","Left","Stayed","Stayed and paid in full","Did not come / cancelled","Walk-ins","Money paid N$","Still owing N$","Commission earned N$","Commission expected N$","To invoice N$","Invoiced N$"]],y.K)
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.G)(x),++v){u=x[v]
t=u.h(0,"guesthouse")
s=u.h(0,"town")
r=u.h(0,"owner_name")
q=u.h(0,"owner_phone")
p=u.h(0,a0)
o=B.bUG(u)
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
return Q.jf(H.Df(a3),"NamCheckin-report-"+A.aQ(a2).N(x.a)+"-to-"+A.aQ(a2).N(x.b)+".csv","text/csv")},
$S:1}
B.bdQ.prototype={
$0(){var x=this.b
return B.ar5(x.a,x.b,this.a.e)},
$S:13}
B.bdR.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q=null,p=this.a,o=C.p.ab(p.r),n=J.d1(e,new B.bdH(p)),m=n.$ti.i("ai<A.E>"),l=A.O(new A.ai(n,new B.bdI(o.toLowerCase()),m),m.i("A.E")),k=new B.bdS(l)
o=A.z("Excel file")
n=y.p
o=A.ao(A.b([D.abu,A.cE(q,q,q,C.iU,q,q,l.length===0?q:new B.bdJ(p,l),q,q,q,o,q),D.ahh],n),C.B,C.t,C.u,0,q)
m=A.b([],n)
for(x=0;x<5;++x){w=D.b2m[x]
m.push(A.cL(q,new A.p(w.b,q,q,q,q,q),q,new B.bdK(p,w),p.d===w.a,q,q))}m.push(A.cL(E.Gl,E.ZA,q,new B.bdL(p),p.d==="own",q,q))
m=A.bx(C.ab,m,C.ad,4,6)
v=A.b([],n)
for(x=0;x<2;++x){u=D.b17[x]
v.push(A.cL(q,new A.p(u.b,q,q,q,q,q),q,new B.bdM(p,u),p.e===u.a,q,q))}v=A.bx(C.ab,v,C.ad,4,6)
t=A.b([],n)
for(x=0;x<4;++x){s=D.b07[x]
t.push(A.cL(q,new A.p(s.b,q,q,q,q,q),q,new B.bdN(p,s),p.f===s.a,q,q))}r=this.b
n=A.b([o,m,C.aB,v,C.aB,A.bx(C.ab,t,C.ad,4,6),A.ap(q,C.N,!1,q,!0,C.D,q,A.ar(),q,q,q,q,q,q,2,A.aq(q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.z("Search guesthouse, owner or town"),q,q,q,q,q,q,q,q,q,!0,!0,!1,q,C.pA,q,q,q,q,q,q,q,q,q,q,q,q),C.A,!0,q,!0,q,!1,q,C.P,q,q,q,q,q,q,q,q,q,1,q,q,!1,"\u2022",q,new B.bdO(p),q,q,q,!1,q,q,!1,q,!0,q,C.J,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.I,q,C.O,q,q,q,q),C.ai,A.j(A.as(r.a)+" \u2192 "+A.as(r.b),q,q,q,q,C.a3,q,q,q),C.aB,A.aW(new A.J(C.aw,A.bx(C.ab,A.b([new B.mb(A.f(k.$1("booked")),"Booked",C.bh,q),new B.mb(A.f(k.$1("stayed")),"Stayed",C.bh,q),new B.mb(A.f(k.$1("stayed_paid")),"Paid in full",C.bh,q),new B.mb(A.aE(k.$1("commission")),"Commission earned",C.U,q),new B.mb(A.aE(k.$1("expected")),"Expected",C.ax,q),new B.mb(A.aE(k.$1("to_invoice")),"To invoice",C.a_,q)],n),C.ad,10,18),q),q,C.ak,q,q),C.S],n)
if(l.length===0)n.push(D.aaP)
for(o=l.length,x=0;x<l.length;l.length===o||(0,A.G)(l),++x)n.push(p.auM(d,l[x]))
return A.bb(n,q,C.aK,q,C.R,!1)},
$S:52}
B.bdH.prototype={
$1(d){var x=this.a
return x.f==="all"||J.e(d.h(0,"client_type"),x.f)},
$S:3}
B.bdI.prototype={
$1(d){var x=this.a
return x.length===0||C.p.n((A.f(d.h(0,"guesthouse"))+" "+A.f(d.h(0,"owner_name"))+" "+A.f(d.h(0,"town"))).toLowerCase(),x)},
$S:3}
B.bdS.prototype={
$1(d){return C.i.dz(this.a,0,new B.bdP(d))},
$S:124}
B.bdP.prototype={
$2(d,e){var x=e.h(0,this.a)
return d+C.n.u(A.ac(x==null?0:x))},
$S:47}
B.bdJ.prototype={
$0(){return this.a.Jl(this.b)},
$S:0}
B.bdK.prototype={
$1(d){var x=this.a
return x.Rq(new B.bdG(x,this.b))},
$S:4}
B.bdG.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
B.bdL.prototype={
$1(d){return this.a.KN()},
$S:4}
B.bdM.prototype={
$1(d){var x=this.a
return x.Rq(new B.bdF(x,this.b))},
$S:4}
B.bdF.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
B.bdN.prototype={
$1(d){var x=this.a
return x.C(new B.bdE(x,this.b))},
$S:4}
B.bdE.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
B.bdO.prototype={
$1(d){var x=this.a
return x.C(new B.bdD(x,d))},
$S:11}
B.bdD.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.bdC.prototype={
$0(){var x=this,w=A.aL(new B.bdB(x.a,x.c,x.d),!1,null,y.z)
return A.K(x.b,!1).ak(w)},
$S:0}
B.bdB.prototype={
$1(d){var x=this.c
return new B.Fa(this.b,x.a,x.b,this.a.e,null)},
$S:z+6}
B.aCM.prototype={
$0(){var x=this.a
return B.ar4(x.c.h(0,"place_id"),x.d,x.e,x.f)},
$S:13}
B.aCN.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r="status",q="total_nad",p="#,##0",o="commission",n="expected",m="invoice_no",l=this.a,k=J.aJ(e),j=y.p,i=A.b([A.j(A.as(l.d)+" \u2192 "+A.as(l.e)+" \xb7 "+B.bUG(l.c),s,s,s,s,C.a3,s,s,s),A.j(""+k.gv(e)+" booking(s) with NamCheckin",s,s,s,s,C.a9,s,s,s)],j)
if(k.gc5(e))i.push(new A.cO(C.bV,s,s,A.dj(C.iU,D.c2K,new B.aCL(l,d,e),s),s))
i.push(C.S)
if(k.gY(e))i.push(D.abi)
for(l=k.gO(e),k=y.s;l.p();){x=l.gF()
w=x.h(0,"guest")
w=A.j(A.f(w==null?"Guest":w)+" \xb7 "+A.f(x.h(0,"room")),s,s,s,s,C.a3,s,s,s)
v=B.bZl(x)
if(C.i.n(A.b(["checked_in","checked_out"],k),x.h(0,r)))u=C.U
else u=C.i.n(A.b(["held","paid"],k),x.h(0,r))?C.ax:C.a_
if(C.i.n(A.b(["checked_in","checked_out"],k),x.h(0,r)))t=C.ak
else t=C.i.n(A.b(["held","paid"],k),x.h(0,r))?C.aT:C.b4
t=A.b([A.ao(A.b([new A.cH(1,C.aU,w,s),new A.br(v,u,t,s)],j),C.B,C.t,C.u,0,s),A.j(A.f(x.h(0,"ref"))+" \xb7 booked "+A.ci(x.h(0,"booked_at"))+" \xb7 "+A.as(x.h(0,"check_in"))+" \u2192 "+A.as(x.h(0,"check_out")),s,s,s,s,C.at,s,s,s)],j)
if(x.h(0,"came_at")!=null){w=A.ci(x.h(0,"came_at"))
v=x.h(0,"left_at")==null?"":" \xb7 booked out "+A.ci(x.h(0,"left_at"))
t.push(A.j("Booked in "+w+v,s,s,s,s,C.da,s,s,s))}if(x.h(0,q)==null)w=J.e(x.h(0,"paid_full"),!0)?"Paid in full":"Not fully paid"
else{w=x.h(0,"paid_nad")
v=A.aO(p)
w=v.N(A.ac(w==null?0:w))
v=x.h(0,q)
u=A.aO(p)
w="Paid "+("N$ "+w)+" of "+("N$ "+u.N(A.ac(v==null?0:v)))}t.push(A.j(w,s,s,s,s,s,s,s,s))
w=x.h(0,o)
if(C.n.u(A.ac(w==null?0:w))<=0){w=x.h(0,n)
w=C.n.u(A.ac(w==null?0:w))>0}else w=!0
if(w){w=x.h(0,o)
if(C.n.u(A.ac(w==null?0:w))>0){w=x.h(0,o)
v=A.aO(p)
w=v.N(A.ac(w==null?0:w))
v=x.h(0,m)==null?"not invoiced yet":A.f(x.h(0,m))+" ("+A.f(x.h(0,"invoice_status"))+")"
v="Commission "+("N$ "+w)+" \xb7 "+v
w=v}else{w=x.h(0,n)
v=A.aO(p)
w="Expected commission "+("N$ "+v.N(A.ac(w==null?0:w)))+", if the guest comes and pays"}x=x.h(0,o)
x=C.n.u(A.ac(x==null?0:x))>0?C.U:C.ax
t.push(A.j(w,s,s,s,s,new A.H(!0,x,s,s,s,s,s,C.al,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s))}i.push(new A.c2(s,s,s,C.b2,new A.J(C.aw,A.P(t,C.X,C.t,C.u,0,C.y),s),s))}return A.bb(i,s,C.aK,s,C.R,!1)},
$S:52}
B.aCL.prototype={
$0(){return A.ag(this.b,new B.aCK(this.a,this.c),null)},
$S:0}
B.aCK.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l="yyyy-MM-dd",k=A.b([["Reference","Guest","Room","Booked","Arrival","Departure","Booked in","Booked out","Step","Paid in full","Price N$","Paid N$","Commission N$","Expected N$","Invoice","Invoice status"]],y.K)
for(x=J.bf(this.b);x.p();){w=x.gF()
v=w.h(0,"ref")
u=w.h(0,"guest")
t=w.h(0,"room")
s=A.ci(w.h(0,"booked_at"))
r=w.h(0,"check_in")
q=w.h(0,"check_out")
p=A.ci(w.h(0,"came_at"))
o=A.ci(w.h(0,"left_at"))
n=B.bZl(w)
m=J.e(w.h(0,"paid_full"),!0)?"yes":"no"
k.push([v,u,t,s,r,q,p,o,n,m,w.h(0,"total_nad"),w.h(0,"paid_nad"),w.h(0,"commission"),w.h(0,"expected"),w.h(0,"invoice_no"),w.h(0,"invoice_status")])}x=this.a
return Q.jf(H.Df(k),"NamCheckin-"+A.f(x.c.h(0,"guesthouse"))+"-"+A.aQ(l).N(x.d)+"-to-"+A.aQ(l).N(x.e)+".csv","text/csv")},
$S:1}
B.bnK.prototype={
$0(){var x=0,w=A.o(y.A),v,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A
x=3
return A.d(B.arg(),$async$$0)
case 3:t=e
x=4
return A.d(B.are(),$async$$0)
case 4:s=e
x=5
return A.d(B.a0A(),$async$$0)
case 5:v=new u.bq(t,s,e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:903}
B.bnL.prototype={
$3(d,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="overdue_checks",e=a0.a
if(e==null)e=A.E(y.N,y.z)
x=a0.b
if(x==null)x=A.E(y.N,y.z)
w=a0.c
if(w==null)w=A.E(y.N,y.z)
v=x.h(0,"months")
if(v==null)v=[]
u=A.aB(v,!0,y.P)
t=C.i.dz(u,1,new B.bnu())
s=new B.bnM(d)
v=y.p
r=A.b([new A.fq(A.a_J().dD(new B.bnv()),new B.bnw(d),g,y.n),D.bk7],v)
q=w.h(0,f)
if(J.dz(q==null?0:q,0))r.push(A.aW(A.aK(!1,g,g,g,!0,g,g,g,!0,g,C.xh,g,g,g,g,g,new B.bnC(s),!1,g,g,g,g,g,D.c8m,g,A.j(A.f(w.h(0,f))+" payment proof(s) waiting more than 72 hours",g,g,g,g,C.dq,g,g,g),g,g,g),g,C.b4,g,g))
q=$.cW
if((q==null?g:q.kt("revenue"))===!0){q=x.h(0,"this_month")
q=A.j(A.aE(q==null?0:q),g,g,g,g,E.a_A,g,g,g)
p=x.h(0,"last_month")
p=A.aE(p==null?0:p)
o=x.h(0,"this_year")
o=A.aE(o==null?0:o)
n=x.h(0,"total")
r.push(A.aW(new A.J(C.oM,A.P(A.b([D.c2h,q,A.j("Last month "+p+" \xb7 This year "+o+" \xb7 Total "+A.aE(n==null?0:n),g,g,g,g,D.cfv,C.aY,g,g)],v),C.B,C.t,C.u,0,C.y),g),g,C.W,g,g))}if(u.length!==0){q=$.cW
q=(q==null?g:q.kt("revenue"))===!0}else q=!1
if(q){q=A.b([],v)
for(p=A.ae(u).i("d8<1>"),o=new A.d8(u,p),o=new A.c9(o,o.gv(0),p.i("c9<b_.E>")),p=p.i("b_.E");o.p();){n=o.d
if(n==null)n=p.a(n)
m=A.j(n.h(0,"month"),g,g,g,g,C.hu,g,g,g)
l=C.n.aI(A.aI(n.h(0,"amount"))/t,0.03,1)
k=new A.bc(4,4)
k=A.cR(g,g,C.a2,g,g,new A.cw(C.W,g,g,new A.cU(k,k,k,k),g,g,C.aV),g,12,g,g,g,g,g)
n=n.h(0,"amount")
j=A.aO("#,##0")
q.push(new A.J(T.oJ,A.ao(A.b([new A.dh(70,g,m,g),new A.cH(1,C.aU,new A.cO(C.bV,g,g,new A.v9(l,g,C.b0,k,g),g),g),new A.dh(90,g,A.j("N$ "+j.N(A.ac(n==null?0:n)),g,g,g,g,C.aH,C.fT,g,g),g)],v),C.B,C.t,C.u,0,g),g))}r.push(A.aW(new A.J(C.aw,A.P(q,C.B,C.t,C.u,0,C.y),g),g,g,C.dQ,g))}r.push(C.ar)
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
r.push(M.F8(1.3,A.b([new B.h3(q,"Guests",new B.bnD(d),g),new B.h3(p,"Owners",new B.bnE(d),g),new B.h3(o,"Receptionists",new B.bnF(d),g),new B.h3(n,"Guesthouses",new B.bnG(s),g),new B.h3(m,"To approve",new B.bnH(s),g),new B.h3(l,"Number of rooms",new B.bnI(s),g),new B.h3(k,"Paying owners",new B.bnJ(s),g),new B.h3(j,"In free month",new B.bnx(s),g),new B.h3(i,"Paused",new B.bny(s),g),new B.h3(A.f(h==null?0:h),"Proofs to check",new B.bnz(s),g)],v),8,8,180,C.eg,!0))
r.push(C.b_)
r.push(D.c9v)
r.push(C.cB)
v=$.cW
if((v==null?g:v.kt("places"))===!0)r.push(A.cV(D.G0,D.ZP,new B.bnA(d),g))
return A.mV(A.bb(r,g,C.aK,g,C.R,!1),new B.bnB(a1))},
$S:904}
B.bnu.prototype={
$2(d,e){return A.aI(e.h(0,"amount"))>d?A.aI(e.h(0,"amount")):d},
$S:47}
B.bnM.prototype={
$1(d){return A.MH(this.a).Mj(d)},
$S:24}
B.bnB.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:v=u.a.$0()
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bnv.prototype={
$1(d){return A.b([],y.Y)},
$S:905}
B.bnw.prototype={
$2(d,e){var x=null,w=e.b
if(w!=null&&J.fn(w)){w=this.a
w=A.aW(A.aK(!1,D.a9L,!0,x,!0,x,x,x,!0,x,D.afv,x,x,x,x,x,new B.bns(w),!1,x,x,x,x,x,D.c2I,x,D.c0p,x,A.b1(D.c2S,new B.bnt(w),A.cb(C.a_,x,D.c_x,C.eo,x,x,x)),x),x,C.b4,x,x)}else w=C.be
return w},
$S:906}
B.bnt.prototype={
$0(){var x=A.aL(new B.bnn(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bnn.prototype={
$1(d){return C.B_},
$S:202}
B.bns.prototype={
$0(){var x=A.aL(new B.bno(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bno.prototype={
$1(d){return C.B_},
$S:202}
B.bnC.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bnD.prototype={
$0(){var x=A.aL(new B.bnr(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bnr.prototype={
$1(d){return D.a1A},
$S:z+1}
B.bnE.prototype={
$0(){var x=A.aL(new B.bnq(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bnq.prototype={
$1(d){return D.a1y},
$S:z+1}
B.bnF.prototype={
$0(){var x=A.aL(new B.bnp(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bnp.prototype={
$1(d){return D.a1z},
$S:z+1}
B.bnG.prototype={
$0(){return this.a.$1(1)},
$S:0}
B.bnH.prototype={
$0(){return this.a.$1(1)},
$S:0}
B.bnI.prototype={
$0(){return this.a.$1(1)},
$S:0}
B.bnJ.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bnx.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bny.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bnz.prototype={
$0(){return this.a.$1(2)},
$S:0}
B.bnA.prototype={
$0(){return B.KE(this.a)},
$S:0}
B.bO6.prototype={
$1(d){return new A.di(new B.bO5(this.a,this.b,this.c),null)},
$S:12}
B.bO5.prototype={
$2(d,e){var x,w,v,u=null,t=A.aC(d,u,y.m).w,s=A.ap(u,C.N,!1,u,!0,C.D,u,A.ar(),this.b,u,u,u,u,u,2,A.aq(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.z("081 234 5678 or +27\u2026"),u,u,u,u,u,u,u,u,"Owner's phone number",!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.A,!0,u,!0,u,!1,u,C.P,u,u,u,u,u,C.cQ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.J,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.O,u,u,u,u),r=A.ap(u,C.N,!1,u,!0,C.D,u,A.ar(),this.c,u,u,u,u,u,2,A.aq(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.z("Name of the guesthouse"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.A,!0,u,!0,u,!1,u,C.P,u,u,u,u,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.J,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.tn,u,u,u,u),q=this.a,p=q.b,o=A.aq(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.z("Town"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),n=A.b([],y.I)
for(x=J.bf(q.a),w=y.c;x.p();){v=x.gF()
n.push(new A.eK(A.aI(v.h(0,"id")),A.j(v.h(0,"name"),u,u,u,u,u,u,u,u),C.cG,u,w))}p=A.uU(o,p,!0,n,u,new B.bO2(q,e),u,y.S)
o=y.p
n=A.b([],o)
for(x=C.mT.gct(),x=x.gO(x);x.p();){w=x.gF()
n.push(A.cL(u,A.j(w.b,u,u,u,u,u,u,u,u),u,new B.bO3(q,e,w),q.c===w.a,u,u))}return new A.J(new A.ab(20,20,20,t.f.d+20),A.du(A.P(A.b([D.c1s,C.b_,D.c45,C.ar,s,C.ai,r,C.ai,p,C.ai,A.bx(C.ab,n,C.ad,0,8),C.dZ,A.b1(D.c2E,new B.bO4(d),u)],o),C.aa,C.t,C.a4,0,C.y),u,C.A,u,u,u,C.R),u)},
$S:23}
B.bO2.prototype={
$1(d){return this.b.$1(new B.bO1(this.a,d))},
$S:131}
B.bO1.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.bO3.prototype={
$1(d){return this.b.$1(new B.bO0(this.a,this.c))},
$S:4}
B.bO0.prototype={
$0(){return this.a.c=this.b.a},
$S:0}
B.bO4.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bO7.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t,s,r,q
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=C.p.ab(u.c.a.a)
s=u.a
r=s.b
r.toString
q=s
x=3
return A.d(B.ar2(u.b,t,r,s.c),$async$$0)
case 3:v=q.d=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bO8.prototype={
$1(d){return new K.fZ(this.a.d,1,null)},
$S:z+3}
B.bgD.prototype={
$1(d){return this.a.C8()},
$S:90}
B.bgw.prototype={
$0(){var x=this.a
x.d=this.b
x.e=null},
$S:0}
B.bgx.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.bgy.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=this.a,o=A.b([A.j("Online now ("+p.length+")",q,q,q,q,C.cK,q,q,q),C.S],y.p)
if(p.length===0)o.push(D.c1X)
for(x=p.length,w=y.N,v=0;v<p.length;p.length===x||(0,A.G)(p),++v){u=p[v]
t=u.h(0,"name")
s=A.j(J.aF(t==null?"":t).length===0?"(no name)":u.h(0,"name"),q,q,q,q,q,q,q,q)
r=A.I(["traveller","Traveller","owner","Owner","manager","Manager","employee","Employee","team","NamCheckin team"],w,w).h(0,u.h(0,"group"))
o.push(A.aK(!1,q,!0,q,!0,q,q,q,!0,q,D.afW,q,q,q,q,q,q,!1,q,q,q,q,q,A.j(r==null?"":r,q,q,q,q,q,q,q,q),q,s,q,A.j(A.ci(u.h(0,"last_seen_at")),q,q,q,q,C.at,q,q,q),q))}return A.bb(o,q,C.vN,q,C.R,!1)},
$S:907}
B.bgA.prototype={
$2(d,e){return d+this.a.a8y(e.a[0])},
$S:908}
B.bgB.prototype={
$1(d){var x=this.a
return x.C(new B.bgz(x,this.b))},
$S:4}
B.bgz.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.bgC.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=e.b,m=n>600?(n-30)/4:(n-10)/2
n=y.p
x=A.b([],n)
for(w=this.a,v=0;v<4;++v){u=D.Mc[v].a
t=u[3].us(0.08)
s=new A.bc(12,12)
r=A.bg(u[2],u[3],o,o)
q=w.a8y(u[0])
p=u[3]
x.push(new A.dh(m,o,A.cR(o,A.ao(A.b([r,C.ew,new A.cH(1,C.aU,A.P(A.b([A.j(""+q,o,o,o,o,new A.H(!0,p,o,o,o,o,24,C.dj,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),A.j(u[1],o,o,o,o,C.aH,o,o,o)],n),C.X,C.t,C.u,0,C.y),o)],n),C.B,C.t,C.u,0,o),C.a2,o,o,new A.cw(t,o,o,new A.cU(s,s,s,s),o,o,C.aV),o,o,o,C.aw,o,o,o),o))}return A.bx(C.ab,x,C.ad,10,10)},
$S:909}
B.bqo.prototype={
$0(){return this.a.f=new A.bL()},
$S:0}
B.bqm.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c3K,C.ai,A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.a,x,x,x,x,x,2,C.fd,C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,300,x,4,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)],w),C.X,C.t,C.a4,0,C.y)
return A.cg(A.b([A.b0(C.aX,x,x,new B.bqk(d),x,x),A.b1(C.fS,new B.bql(d),x)],w),x,v,x,D.c68)},
$S:7}
B.bqk.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bql.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bqn.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.M().b
v===$&&A.a()
return v.Z("admin_nudge_place",A.I(["p_place",x,"p_message",w],y.N,y.z),y.H)},
$S:1}
B.bqe.prototype={
$1(d){var x=null,w=A.j("New owner of "+A.f(this.a.h(0,"name")),x,x,x,x,x,x,x,x),v=A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.b,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,"New owner's phone number",!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,C.cQ,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)
return A.cg(A.b([A.b0(C.aX,x,x,new B.bqc(d),x,x),A.b1(D.cat,new B.bqd(d),x)],y.p),x,v,x,w)},
$S:7}
B.bqc.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bqd.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bqf.prototype={
$0(){var x=this.a.h(0,"id"),w=$.M().b
w===$&&A.a()
return w.Z("admin_change_owner",A.I(["p_place",x,"p_owner_phone",this.b],y.N,y.z),y.H)},
$S:1}
B.bqi.prototype={
$1(d){var x=null,w=this.a,v=y.p
w=A.P(A.b([A.j("This removes "+A.f(w.h(0,"name"))+" with all its rooms, photos, bookings and history. It cannot be undone. To stop showing it to travellers, use Hide instead.",x,x,x,x,x,x,x,x),C.ar,A.j("Type the name to confirm: "+A.f(w.h(0,"name")),x,x,x,x,C.aH,x,x,x),C.aB,A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.b,x,x,x,x,x,2,C.fd,C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)],v),C.X,C.t,C.a4,0,C.y)
return A.cg(A.b([A.b0(C.aX,x,x,new B.bqg(d),x,x),A.b1(D.Zy,new B.bqh(d),A.cb(C.a_,x,x,x,x,x,x))],v),x,w,x,D.c62)},
$S:7}
B.bqg.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bqh.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bqj.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.M().b
v===$&&A.a()
return v.Z("admin_delete_place",A.I(["p_place",x,"p_confirm_name",w],y.N,y.z),y.H)},
$S:1}
B.bqF.prototype={
$1(d){var x=this.a
return x.C(new B.bqw(x,d))},
$S:11}
B.bqw.prototype={
$0(){var x=this.a
x.e=C.p.ab(this.b)
x.f=new A.bL()},
$S:0}
B.bqG.prototype={
$1(d){var x=this.a
return x.C(new B.bqE(x,this.b))},
$S:4}
B.bqE.prototype={
$0(){var x=this.a
x.d=this.b.a
x.f=new A.bL()},
$S:0}
B.bqH.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(B.KE(v.b),$async$$0)
case 2:v.a.nC()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bqI.prototype={
$0(){var x=this.a
return B.ard(x.d,x.e)},
$S:13}
B.bqJ.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=null,m="approved",l="status",k="owner_phone",j="owner_paused",i=y.p,h=A.b([],i),g=J.aJ(e)
if(g.gY(e))h.push(E.Er)
for(g=g.gO(e),x=this.a,w=y.N,v=y._;g.p();){u=g.gF()
t=A.j(u.h(0,"name"),n,n,n,n,C.bM,n,n,n)
s=A.I(["pending","To approve","approved","Approved","hidden","Hidden","draft","Unfinished"],w,w).h(0,u.h(0,l))
if(s==null)s=u.h(0,l)
r=J.e(u.h(0,l),m)?C.U:C.ax
q=J.e(u.h(0,l),m)?C.ak:C.aT
q=A.ao(A.b([new A.cH(1,C.aU,t,n),new A.br(s,r,q,n)],i),C.B,C.t,C.u,0,n)
r=C.mT.h(0,u.h(0,"kind"))
t=r==null?"":r
t=A.j(t+" \xb7 "+A.f(u.h(0,"town"))+" \xb7 "+A.f(u.h(0,"rooms"))+" room(s)",n,n,n,n,C.a9,n,n,n)
s=A.f(u.h(0,"owner_name"))
r=u.h(0,k)
r=A.f(r==null?"":r)
p=J.e(u.h(0,j),!0)?" \xb7 subscription paused":""
o=J.e(u.h(0,j),!0)?C.a_:C.aJ
t=A.b([q,t,A.j("Owner: "+s+" \xb7 "+r+p,n,n,n,n,new A.H(!0,o,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n)],i)
if(J.e(u.h(0,l),"draft"))t.push(new A.fq(K.Lf(u.h(0,"id")),new B.bqt(),n,v))
t.push(C.S)
s=A.b([new B.n9(C.kq,"View",new B.bqu(d,u),n,n),new B.n9(C.pf,"Edit",new B.bqv(d,u,f),n,n)],i)
if(u.h(0,k)!=null)s.push(new B.n9(C.iN,"Call owner",new B.bqx(u),n,n))
if(!J.e(u.h(0,l),m))s.push(new B.n9(C.kj,"Approve",new B.bqy(d,u,f),C.U,n))
if(J.e(u.h(0,l),m)||J.e(u.h(0,l),"pending"))s.push(new B.n9(C.kr,"Hide",new B.bqz(d,u,f),n,n))
if(J.e(u.h(0,l),"draft"))s.push(new B.n9(E.Ff,"Ask owner to finish",new B.bqA(x,u),C.W,n))
r=$.cW
if(r==null)r=n
else if(!r.f)if(r.c==="admin"){r=r.r
q=C.i.n(r,"bank")
if(!q)C.i.n(r,"full")
r=q}else r=!1
else r=!0
if(r===!0)s.push(new B.n9(C.iM,"Bank details",new B.bqB(d,u),n,n))
s.push(new B.n9(C.pt,"Change owner",new B.bqC(x,u),n,n))
s.push(new B.n9(C.pc,"Delete",new B.bqD(x,u),C.a_,n))
t.push(new A.hf(C.ab,6,6,C.ad,s,n))
h.push(new A.c2(n,n,n,C.b2,new A.J(C.aw,A.P(t,C.X,C.t,C.u,0,C.y),n),n))}return A.P(h,C.aa,C.t,C.u,0,C.y)},
$S:117}
B.bqt.prototype={
$2(d,e){var x,w,v=null,u=e.b
if(u==null)u=C.be
else{x=A.cn(4)
w=u.h(0,"percent")
u=new A.J(C.dh,A.ao(A.b([A.aR(A.ms(x,A.aFJ(v,v,8,A.ac(w==null?0:w)/100,v),C.bG),1),C.bs,A.j(A.f(u.h(0,"percent"))+"% done",v,v,v,v,C.aH,v,v,v)],y.p),C.B,C.t,C.u,0,v),v)}return u},
$S:339}
B.bqu.prototype={
$0(){var x=A.aL(new B.bqs(this.b),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bqs.prototype={
$1(d){return new A.pP(this.a.h(0,"id"),null)},
$S:155}
B.bqv.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A.aL(new B.bqr(v.b),!1,null,y.z)
x=2
return A.d(A.K(v.a,!1).ak(u),$async$$0)
case 2:v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bqr.prototype={
$1(d){return new K.fZ(this.a.h(0,"id"),0,null)},
$S:z+3}
B.bqx.prototype={
$0(){return A.e8(A.cv("tel:"+this.a.h(0,"owner_phone"),0,null),C.c1)},
$S:0}
B.bqy.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ag(v.a,new B.bqq(v.b),"Approved: travellers can now find it"),$async$$0)
case 2:if(e)v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bqq.prototype={
$0(){return K.bQR(this.a.h(0,"id"),"approved")},
$S:1}
B.bqz.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ag(v.a,new B.bqp(v.b),"Hidden from travellers"),$async$$0)
case 2:if(e)v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bqp.prototype={
$0(){return K.bQR(this.a.h(0,"id"),"hidden")},
$S:1}
B.bqA.prototype={
$0(){return this.a.DC(this.b)},
$S:0}
B.bqB.prototype={
$0(){return B.coO(this.a,this.b)},
$S:0}
B.bqC.prototype={
$0(){return this.a.Cp(this.b)},
$S:0}
B.bqD.prototype={
$0(){return this.a.C6(this.b)},
$S:0}
B.boE.prototype={
$0(){return this.a.e=new A.bL()},
$S:0}
B.boK.prototype={
$1(d){var x=this.a
return x.C(new B.boJ(x,this.b))},
$S:4}
B.boJ.prototype={
$0(){var x=this.a
x.d=this.b.a
x.e=new A.bL()},
$S:0}
B.boL.prototype={
$0(){return B.a0D(this.a.d)},
$S:13}
B.boM.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r="is_superadmin",q="phone",p="phone_country",o="admin_rights",n=J.aJ(e),m=n.gv(e),l=this.a,k=l.d==="admin"?"team member(s)":"people",j=y.p
k=A.b([A.j(""+m+" "+k,s,s,s,s,C.a9,s,s,s),C.aB],j)
for(n=n.gO(e),m=y.N,x=this.b;n.p();){w=n.gF()
v=w.h(0,"full_name")
v=A.f(v==null?"":v)
v=A.j(v+(J.e(w.h(0,r),!0)?" \xb7 Super admin":""),s,s,s,s,C.aH,s,s,s)
u=[]
if(w.h(0,q)!=null)u.push(w.h(0,q))
if(w.h(0,p)!=null)u.push(w.h(0,p))
u.push("joined "+A.as(w.h(0,"created_at")))
if(l.d==="admin"&&!J.e(w.h(0,r),!0)){t=w.h(0,o)
u.push("can: "+(A.aB(t==null?C.aL:t,!0,m).length===0?"only look":C.i.aK(A.aB(w.h(0,o),!0,m),", ")))}u=A.j(C.i.aK(u," \xb7 "),s,s,s,s,s,s,s,s)
t=A.b([],j)
if(w.h(0,q)!=null)t.push(A.cE(s,s,s,D.x9,s,s,new B.boG(w),s,s,s,s,s))
if(l.d==="admin"&&x&&!J.e(w.h(0,r),!0)&&w.h(0,q)!=null)t.push(A.cE(s,s,s,E.Gd,s,s,new B.boH(d,w,f),s,s,s,"Remove from team",s))
k.push(new A.c2(s,s,s,C.b2,A.aK(!1,s,s,s,!0,s,s,s,!0,s,s,s,s,s,s,s,new B.boI(d,w,f),!1,s,s,s,s,s,u,s,v,s,A.ao(t,C.B,C.t,C.a4,0,s),s),s))}return A.P(k,C.aa,C.t,C.u,0,C.y)},
$S:117}
B.boI.prototype={
$0(){return B.KH(this.a,this.b,this.c)},
$S:0}
B.boG.prototype={
$0(){return A.e8(A.cv("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.boH.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.a
t=v.b
x=4
return A.d(A.eY(u,"Remove "+A.f(t.h(0,"full_name"))+" from the team?","They will no longer see the management portal.","Remove"),$async$$0)
case 4:s=e
if(s){x=2
break}else e=s
x=3
break
case 2:x=5
return A.d(A.ag(u,new B.boF(t),"Removed from the team"),$async$$0)
case 5:case 3:if(e)v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.boF.prototype={
$0(){return B.bXh(this.a.h(0,"phone"),!1,null)},
$S:1}
B.aq6.prototype={
$1(d){var x,w,v,u=null,t=this.a,s=y.p,r=A.b([A.cE(u,u,u,D.agR,u,u,new B.aq5(d,t),u,u,u,"All sections",u)],s),q=A.b([],s)
for(x=0;x<t.length;++x){w=t[x]
q.push(new B.ach(w.a,w.b,x,u))}r=A.bO(r,u,u,new A.AY(new A.J(C.b2,A.HE(0,D.a3_,!0,C.dR,new A.c1(C.au,y.x),C.dS,C.tl,q),u),C.nj,u),u,u,u,u,u,D.c2H,u,u)
s=A.b([],s)
for(q=t.length,v=0;v<t.length;t.length===q||(0,A.G)(t),++v)s.push(t[v].c)
return A.bA(r,u,A.wC(s),u,u)},
$S:147}
B.aq5.prototype={
$0(){var x=this.a
return A.dI(new B.aq4(this.b,x),x,!1,!0,y.H)},
$S:0}
B.aq4.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=null,o=y.p,n=A.b([],o)
for(x=this.a,w=this.b,v=y.U,u=0;u<x.length;++u){t=w.al(v)
t=(t==null?p:t.f).d===u?C.jY:D.a7_
s=new A.bc(14,14)
r=new A.bc(14,14)
q=x[u]
n.push(new A.A1(A.dC(!1,new A.cU(r,r,r,r),!0,A.P(A.b([A.bg(q.a,C.W,p,26),C.aB,A.j(q.b,p,p,p,p,E.a_C,C.aY,p,p)],o),C.B,C.cH,C.u,0,C.y),p,!0,p,p,p,p,p,p,p,p,p,p,p,new B.aq3(d,w,u),p,p,p,p,p,p,p),C.bT,!1,0,t,p,p,p,p,!0,C.a2,C.ap,new A.cU(s,s,s,s),p))}return A.eG(!0,new A.J(D.a9K,A.aCp(1.25,n,3,8,8,p,!0),p),!0,!1,C.a1,!0,!0)},
$S:42}
B.aq3.prototype={
$0(){A.K(this.a,!1).U(null)
A.MH(this.b).Mj(this.c)},
$S:0}
B.b1h.prototype={
$2(d,e){var x=null,w=this.a,v=this.b.d===w.e,u=v?C.W:C.M,t=A.cn(99),s=A.au0(v?C.W:D.a6s,1),r=v?C.M:C.W
r=A.bg(w.c,r,x,18)
return A.cR(x,A.ao(A.b([r,C.cv,A.j(w.d,x,x,x,x,A.cF(x,x,v?C.M:C.bh,x,x,x,x,x,x,x,x,13.5,x,x,C.br,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),C.B,C.t,C.a4,0,x),C.a2,x,x,new A.cw(u,x,s,t,x,x,C.aV),x,38,x,C.eo,x,x,x)},
$S:910}
B.bxX.prototype={
$0(){return B.a_G(this.a)},
$S:0}
B.bxY.prototype={
$0(){var x=A.aL(new B.bxW(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bxW.prototype={
$1(d){return D.a1G},
$S:z+7}
B.bxZ.prototype={
$0(){var x=A.aL(new B.bxV(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bxV.prototype={
$1(d){return D.cbv},
$S:z+8}
B.by_.prototype={
$0(){var x=A.aL(new B.bxU(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.bxU.prototype={
$1(d){return D.cih},
$S:z+9}
B.by0.prototype={
$0(){return A.MH(this.a).Mj(2)},
$S:0}
B.aq9.prototype={
$0(){return B.a0D(this.a.c)},
$S:13}
B.aqa.prototype={
$3(d,e,f){var x,w,v,u,t,s,r=null,q="full_name",p="phone",o="phone_country",n=J.aJ(e)
if(n.gY(e))return new A.cq(E.FE,"No "+this.a.d.toLowerCase()+" yet.",r,r)
x=A.b([new A.J(D.aaq,A.j(""+n.gv(e)+" "+this.a.d.toLowerCase(),r,r,r,r,C.a9,r,r,r),r)],y.p)
for(n=n.gO(e);n.p();){w=n.gF()
v=w.h(0,q)
u=A.fU(C.ak,A.j(A.aG(v==null?"?":v).length===0?"?":A.aG(w.h(0,q))[0].toUpperCase(),r,r,r,r,C.hv,r,r,r),r)
t=w.h(0,q)
v=A.j(t==null?"":t,r,r,r,r,C.aH,r,r,r)
t=[]
if(w.h(0,p)!=null)t.push(w.h(0,p))
if(w.h(0,o)!=null)t.push(w.h(0,o))
t.push("joined "+A.as(w.h(0,"created_at")))
t=A.j(C.i.aK(t," \xb7 "),r,r,r,r,r,r,r,r)
s=w.h(0,p)==null?r:A.cE(r,r,r,D.x9,r,r,new B.aq7(w),r,r,r,r,r)
x.push(new A.c2(r,r,r,C.b2,A.aK(!1,r,r,r,!0,r,r,r,!0,r,u,r,r,r,r,r,new B.aq8(d,w,f),!1,r,r,r,r,r,t,r,v,r,s,r),r))}return A.bb(x,r,C.aw,r,C.R,!1)},
$S:80}
B.aq8.prototype={
$0(){return B.KH(this.a,this.b,this.c)},
$S:0}
B.aq7.prototype={
$0(){return A.e8(A.cv("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.bDB.prototype={
$1(d){var x=null,w=A.aC(d,x,y.m).w,v=A.j(this.a.h(0,"name"),x,x,x,x,C.bO,x,x,x),u=A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.b,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("About this town"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,600,x,4,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),t=A.z("Things to see")
return new A.J(new A.ab(20,20,20,w.f.d+20),A.P(A.b([v,C.ar,u,A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.c,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Separate with ;  e.g. Museum; Dam; Market"),x,x,x,x,x,x,x,x,x,x,x,x,x,t,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,600,x,3,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),C.ar,A.b1(C.ce,new B.bDz(d),x)],y.p),C.aa,C.t,C.a4,0,C.y),x)},
$S:146}
B.bDz.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bDA.prototype={
$1(d){var x=C.p.ab(d)
return x.length===0?null:x},
$S:334}
B.bDC.prototype={
$0(){var x,w,v=this,u=A.aI(v.a.h(0,"id")),t=v.b,s=t.$1(v.c.a.a)
t=t.$1(v.d.a.a)
x=$.M().b
x===$&&A.a()
w=y.z
return x.bf("towns").d0(A.I(["about",s,"sights",t],w,w)).bF("id",u)},
$S:1}
B.bDD.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.bDF.prototype={
$3(d,e,f){var x,w,v,u,t,s=null,r=A.b([],y.p)
for(x=J.bf(e),w=this.a;x.p();){v=x.gF()
u=A.j(v.h(0,"name"),s,s,s,s,C.a3,s,s,s)
t=v.h(0,"about")
r.push(new A.c2(s,s,s,C.b2,A.aK(!1,s,s,s,!0,s,s,s,!0,s,s,s,s,s,s,s,new B.bDE(w,v),!1,s,s,s,s,s,A.j(J.aF(t==null?"No information yet":t),2,C.bk,s,s,s,s,s,s),s,u,s,I.iV,s),s))}return A.bb(r,s,C.aw,s,C.R,!1)},
$S:52}
B.bDE.prototype={
$0(){return this.a.C7(this.b)},
$S:0}
B.b0h.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.b0q.prototype={
$0(){var x=this.a
x.e=this.b
x.d=new A.bL()},
$S:0}
B.b0o.prototype={
$1(d){var x=null,w=this.a,v=A.ap(x,C.N,!0,x,!0,C.D,x,A.ar(),w,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("per owner per month"),x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,"N$ ",x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,C.b7,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,C.jp,!0,C.I,x,C.O,x,x,x,x)
return A.cg(A.b([A.b0(C.aX,x,x,new B.b0m(d),x,x),A.b1(C.ce,new B.b0n(d,w),A.cb(x,x,C.d4,x,x,x,x))],y.p),x,v,x,D.c5j)},
$S:7}
B.b0m.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.b0n.prototype={
$0(){var x=this.b.a.a
A.K(this.a,!1).U(x)
return null},
$S:0}
B.b0p.prototype={
$0(){var x,w,v=this.a,u=$.M().b
u===$&&A.a()
u=u.bf("app_settings")
v=v==null?null:C.o.j(v)
x=y.N
v=A.I(["key","subscription_fee_nad","value",v],x,y.u)
w=u.a
x=A.cY(w.b,x,x)
x.l(0,"Prefer","resolution=merge-duplicates")
return A.il(u.Cv(v,x,C.p7,w.a),A.w(u).i("pT.T"))},
$S:1}
B.b0D.prototype={
$1(d){var x=this
return new A.di(new B.b0C(x.a,x.b,x.c,x.d,x.e),null)},
$S:12}
B.b0C.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=A.j("Payment received from "+A.f(u.b.h(0,"name")),t,t,t,t,t,t,t,t),r=A.ap(t,C.N,!1,t,!0,C.D,t,A.ar(),u.c,t,t,t,t,t,2,A.aq(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.z("Amount"),!0,!0,!1,t,t,t,t,t,"N$ ",t,t,t,t,t,t,t,t),C.A,!0,t,!0,t,!1,t,C.P,t,t,t,t,t,C.b7,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.J,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.O,t,t,t,t),q=y.p,p=A.b([],q)
for(x=u.a,w=0;w<3;++w){v=D.bi_[w]
p.push(A.cL(t,A.j(v.b,t,t,t,t,t,t,t,t),t,new B.b0z(x,e,v),x.a===v.a,t,t))}p=A.bx(C.ab,p,C.ad,0,6)
x=x.a==="cash"?"Receipt number (needed)":"Bank / e-wallet reference (needed)"
x=A.du(A.P(A.b([D.cab,C.ai,r,C.S,p,A.ap(t,C.N,!1,t,!0,C.D,t,A.ar(),u.d,t,t,t,t,t,2,A.aq(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.z("So the money can be traced in the bank later"),t,t,t,t,t,t,t,t,t,t,t,t,t,x,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.A,!0,t,!0,t,!1,t,C.P,t,t,t,t,t,t,t,80,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.J,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.O,t,t,t,t),A.ap(t,C.N,!1,t,!0,C.D,t,A.ar(),u.e,t,t,t,t,t,2,A.aq(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,A.z("Note (optional)"),!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t),C.A,!0,t,!0,t,!1,t,C.P,t,t,t,t,t,t,t,300,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,C.J,t,t,t,t,t,t,t,t,t,t,t,t,!0,C.I,t,C.O,t,t,t,t)],q),C.X,C.t,C.a4,0,C.y),t,C.A,t,t,t,C.R)
return A.cg(A.b([A.b0(C.aX,t,t,new B.b0A(d),t,t),A.b1(D.Zv,new B.b0B(d),t)],q),t,x,t,s)},
$S:26}
B.b0z.prototype={
$1(d){return this.b.$1(new B.b0y(this.a,this.c))},
$S:4}
B.b0y.prototype={
$0(){return this.a.a=this.b.a},
$S:0}
B.b0A.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b0B.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b0E.prototype={
$0(){var x=this,w=x.b.h(0,"owner_id"),v=x.a.a,u=x.d.a.a,t=C.p.ab(x.e.a.a),s=y.N,r=y.z
return H.DF("admin_unblock_owner",A.I(["p_owner",w,"p_amount",x.c,"p_method",v,"p_note",u],s,r),A.I(["p_ref",t],s,r))},
$S:1}
B.b0w.prototype={
$1(d){var x=this
return new A.di(new B.b0v(x.a,x.b,x.c,x.d),null)},
$S:12}
B.b0v.prototype={
$2(d,e){var x,w,v,u,t=this,s=null,r=t.b,q=A.j(r?"Extend the free trial":"Say no",s,s,s,s,s,s,s,s),p=t.c,o=y.p,n=A.b([A.j("Reason: "+A.f(p.h(0,"reason")),s,s,s,s,U.a_B,s,s,s),C.ai],o)
if(r){x=A.b([],o)
for(p=A.dt([7,14,30,A.aI(p.h(0,"days"))],y.S),p=A.dc(p,p.r,p.$ti.c),w=t.a,v=p.$ti.c;p.p();){u=p.d
if(u==null)u=v.a(u)
x.push(A.cL(s,A.j(A.f(u)+" days",s,s,s,s,s,s,s,s),s,new B.b0s(w,e,u),w.a===u,s,s))}n.push(A.bx(C.ab,x,C.ad,0,6))}n.push(A.ap(s,C.N,!1,s,!0,C.D,s,A.ar(),t.d,s,s,s,s,s,2,A.aq(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r?"Message to the owner (optional)":"Why not? (the owner sees it)",!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s),C.A,!0,s,!0,s,!1,s,C.P,s,s,s,s,s,s,s,300,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,C.J,s,s,s,s,s,s,s,s,s,s,s,s,!0,C.I,s,C.O,s,s,s,s))
p=A.du(A.P(n,C.X,C.t,C.a4,0,C.y),s,C.A,s,s,s,C.R)
n=A.b0(C.aX,s,s,new B.b0t(d),s,s)
return A.cg(A.b([n,A.b1(A.j(r?"Extend":"Send",s,s,s,s,s,s,s,s),new B.b0u(d),s)],o),s,p,s,q)},
$S:26}
B.b0s.prototype={
$1(d){return this.b.$1(new B.b0r(this.a,this.c))},
$S:4}
B.b0r.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.b0t.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b0u.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b0x.prototype={
$0(){var x=this,w=x.b.h(0,"id"),v=x.a.a,u=x.d.a.a,t=$.M().b
t===$&&A.a()
return t.Z("decide_trial_extension",A.I(["p_req",w,"p_approve",x.c,"p_days",v,"p_note",u],y.N,y.z),y.H)},
$S:1}
B.b0a.prototype={
$1(d){var x=null,w=this.a.h(0,"amount_nad"),v=y.p
w=A.P(A.b([A.j("Amount: "+A.aE(w==null?0:w),x,x,x,x,C.a3,x,x,x),D.c8y,C.S,A.ap(x,C.N,!0,x,!0,C.D,x,A.ar(),this.b,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Bank / proof reference (needed)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,80,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)],v),C.X,C.t,C.a4,0,C.y)
return A.cg(A.b([A.b0(C.aX,x,x,new B.b08(d),x,x),A.b1(F.ZX,new B.b09(d),x)],v),x,w,x,F.ti)},
$S:7}
B.b08.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b09.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b0b.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c3X,C.S,A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.a,x,x,x,x,x,2,C.fd,C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,3,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)],w),C.B,C.t,C.a4,0,C.y)
return A.cg(A.b([A.b0(C.aX,x,x,new B.b06(d),x,x),A.b1(C.fS,new B.b07(d),x)],w),x,v,x,D.c9H)},
$S:7}
B.b06.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b07.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b0c.prototype={
$0(){var x,w,v=this.b.h(0,"id"),u=this.a,t=u.b
u=u.a
x=y.N
w=y.z
return H.DF("decide_subscription_payment",A.I(["p_payment",v,"p_approve",this.c,"p_note",t],x,w),A.I(["p_ref",u],x,w))},
$S:1}
B.b0k.prototype={
$1(d){var x=null,w=A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.a,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,"%",x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,C.b7,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)
return A.cg(A.b([A.b0(C.aX,x,x,new B.b0i(d),x,x),A.b1(C.ce,new B.b0j(d),x)],y.p),x,w,x,D.c64)},
$S:7}
B.b0i.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b0j.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b0l.prototype={
$0(){var x=$.M().b
x===$&&A.a()
return x.Z("set_default_commission",A.I(["p_pct",this.a],y.N,y.z),y.H)},
$S:1}
B.b0f.prototype={
$1(d){return A.bYI(new B.b0e(this.a,this.b,d,this.c),!1,0.85,1)},
$S:356}
B.b0e.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=A.f(v.h(0,"name")),t=v.h(0,"phone")
return A.bb(A.b([A.j(u+" \xb7 "+A.f(t==null?"":t),w,w,w,w,C.cK,w,w,w),C.S,new H.DA(v.h(0,"owner_id"),w),A.ca(C.xd,D.c3_,new B.b0d(x.a,x.c,x.d,v),w)],y.p),e,C.aK,w,C.R,!1)},
$S:911}
B.b0d.prototype={
$0(){var x,w=this
A.K(w.b,!1).U(null)
x=w.d
B.KH(w.c,A.I(["id",x.h(0,"owner_id"),"full_name",x.h(0,"name"),"phone",x.h(0,"phone"),"role","owner"],y.N,y.z),w.a.gauN())},
$S:0}
B.b0g.prototype={
$1(d){return this.a.nC()},
$S:384}
B.b1f.prototype={
$0(){var x=0,w=A.o(y.F),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.a0A(),$async$$0)
case 3:s=e
x=4
return A.d(B.asC(),$async$$0)
case 4:r=e
x=5
return A.d(B.arh(u.a.e),$async$$0)
case 5:q=e
p=$.cW
x=(p==null?null:p.kt("subscriptions"))===!0?6:8
break
case 6:x=9
return A.d(B.arj(),$async$$0)
case 9:x=7
break
case 8:e=A.b([],y.t)
case 7:p=e
t=$.cW
o=A
n=s
m=r
l=q
k=p
x=(t==null?null:t.kt("subscriptions"))===!0?10:12
break
case 10:x=13
return A.d(B.a0z(),$async$$0)
case 13:x=11
break
case 12:e=null
case 11:v=new o.X6([n,m,l,k,e])
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:912}
B.b1g.prototype={
$3(b5,b6,b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="paused",a2="to_agree",a3="overdue_checks",a4="profiles",a5="phone",a6="created_at",a7="amount_nad",a8="bank_ref",a9="on_commission",b0="due_this_month",b1="proposal",b2="extended_days",b3=b6.a,b4=b3[0]
if(b4==null)b4=A.E(y.N,y.z)
x=b3[3]
w=b3[4]
if(w==null)w=A.E(y.N,y.z)
v=$.cW
u=(v==null?a0:v.kt("subscriptions"))===!0
v=this.a
t=C.p.ab(v.f)
s=v.e==="commission"?b3[2]:J.d1(b3[2],new B.b0K())
t=J.d1(s,new B.b0L(t.toLowerCase()))
r=A.O(t,t.$ti.i("A.E"))
q=A.hg(b4.h(0,"fee"))
t=b4.h(0,"expected_this_month")
p=A.aI(t==null?0:t)
t=J.cl(b3[1])
s=J.aJ(x)
o=s.gv(x)
n=b4.h(0,a1)
n=A.aI(n==null?0:n)
m=w.h(0,a2)
l=t+o+n+A.aI(m==null?0:m)
t=q==null
o=t?"Monthly subscription fee: not set yet":"Monthly subscription fee: "+A.aE(q)
o=A.j(o,a0,a0,a0,a0,A.cF(a0,a0,t?C.a_:C.bh,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,C.al,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0)
n=A.j(u?"Per owner per month. Tap to change.":"Only team members with the Subscriptions right can change it",a0,a0,a0,a0,a0,a0,a0,a0)
m=u?I.iV:a0
k=y.p
m=A.b([A.aK(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.Gs,a0,a0,a0,a0,a0,u?new B.b0M(v,q):a0,!1,a0,a0,a0,a0,a0,n,a0,o,a0,m,a0)],k)
if(u){o=w.h(0,"default_pct")
C.i.H(m,A.b([C.DZ,A.aK(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.G5,a0,a0,a0,a0,a0,new B.b0X(v,b5,w),!1,a0,a0,a0,a0,a0,D.c2B,a0,A.j("Commission for new owners: "+A.f(o==null?10:o)+"%",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,I.iV,a0)],k))}o=A.b([A.aW(A.P(m,C.B,C.t,C.u,0,C.y),a0,a0,a0,a0)],k)
if(l<=0){n=b4.h(0,a3)
n=J.dz(n==null?0:n,0)}else n=!0
if(n){n=A.b([C.S,new A.c7("Needs your action ("+l+")",a0,a0)],k)
m=b4.h(0,a3)
if(J.dz(m==null?0:m,0))n.push(A.aW(A.aK(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,C.xh,a0,a0,a0,a0,a0,a0,!1,a0,a0,a0,a0,a0,D.c7T,a0,A.j(A.f(b4.h(0,a3))+" proof(s) waiting more than 72 hours",a0,a0,a0,a0,C.dq,a0,a0,a0),a0,a0,a0),a0,C.b4,a0,a0))
for(b3=J.bf(b3[1]);b3.p();){m=b3.gF()
j=m.h(0,a4)
j=j==null?a0:J.v(j,"full_name")
j=A.f(j==null?"":j)
i=m.h(0,a4)
i=i==null?a0:J.v(i,a5)
j=A.j("Proof of payment \xb7 "+j+" \xb7 "+A.f(i==null?"":i),a0,a0,a0,a0,C.a3,a0,a0,a0)
i=A.ci(m.h(0,a6))
if(m.h(0,a7)==null)h=""
else{h=m.h(0,a7)
g=A.aO("#,##0")
h=" \xb7 fee "+("N$ "+g.N(A.ac(h==null?0:h)))}g=m.h(0,a8)==null?"":" \xb7 ref "+A.f(m.h(0,a8))
n.push(new A.c2(C.aT,a0,a0,C.b2,new A.J(C.aw,A.P(A.b([j,A.j("Sent "+i+h+g,a0,a0,a0,a0,C.a9,a0,a0,a0),C.S,new A.hf(C.ab,8,8,C.ad,A.b([A.ca(E.FX,E.ZY,new B.b17(m,b5),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,C.d4,a0,a0,a0,a0,a0,a0,a0,a0)),A.b1(F.ti,new B.b19(v,m),A.cb(C.U,a0,C.jm,a0,a0,a0,a0)),A.fc(E.a_8,new B.b1a(v,m),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,C.a_,a0,C.d4,a0,a0,a0,a0,a0,a0,a0,a0))],k),a0)],k),C.X,C.t,C.u,0,C.y),a0),a0))}for(b3=s.gO(x);b3.p();){s=b3.gF()
m=A.f(s.h(0,"name"))
j=s.h(0,a5)
m=A.j("Longer free trial \xb7 "+m+" \xb7 "+A.f(j==null?"":j)+" \xb7 asks "+A.f(s.h(0,"days"))+" days",a0,a0,a0,a0,C.a3,a0,a0,a0)
j=A.j("Trial ends "+A.as(s.h(0,"trial_ends"))+" \xb7 asked "+A.ci(s.h(0,a6)),a0,a0,a0,a0,C.a9,a0,a0,a0)
i=A.j("Reason: "+A.f(s.h(0,"reason")),a0,a0,a0,a0,a0,a0,a0,a0)
h=A.b([A.b1(D.c6P,new B.b1b(v,s),A.cb(C.U,a0,C.jm,a0,a0,a0,a0)),A.fc(P.nn,new B.b1c(v,s),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,C.a_,a0,C.d4,a0,a0,a0,a0,a0,a0,a0,a0))],k)
if(s.h(0,a5)!=null)h.push(A.ca(N.fH,C.e0,new B.b1d(s),a0))
n.push(new A.c2(C.aT,a0,a0,C.b2,new A.J(C.aw,A.P(A.b([m,j,C.b_,i,C.S,new A.hf(C.ab,8,8,C.ad,h,a0)],k),C.X,C.t,C.u,0,C.y),a0),a0))}b3=b4.h(0,a1)
if(J.dz(b3==null?0:b3,0))n.push(A.aW(A.aK(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.ag4,a0,a0,a0,a0,a0,new B.b1e(v),!1,a0,a0,a0,a0,a0,D.c3s,a0,A.j(A.f(b4.h(0,a1))+" owner(s) blocked: not paid",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,C.bz,a0),a0,C.b4,a0,a0))
b3=w.h(0,a2)
if(J.dz(b3==null?0:b3,0))n.push(A.aW(A.aK(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.afy,a0,a0,a0,a0,a0,new B.b0N(v),!1,a0,a0,a0,a0,a0,D.c9s,a0,A.j(A.f(w.h(0,a2))+" agreement(s) waiting",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,C.bz,a0),a0,C.aT,a0,a0))
C.i.H(o,n)}b3=t?"-":A.aE(p*q)
t=b4.h(0,"received_this_month")
t=A.aE(t==null?0:t)
s=b4.h(0,"to_check")
o.push(v.a2C("Money from subscriptions this month",C.dU,A.b([new B.h3(""+p,"Owners to pay this month",new B.b0O(v),a0),new B.h3(b3,"Expected",new B.b0P(v,q),a0),new B.h3(t,"Received this month",new B.b0Q(v),a0),new B.h3(A.f(s==null?0:s),"Proofs to check",new B.b0R(v),a0)],k)))
b3=b4.h(0,"owners")
b3=A.f(b3==null?0:b3)
t=b4.h(0,"in_trial")
t=A.f(t==null?0:t)
s=b4.h(0,"paying")
s=A.f(s==null?0:s)
n=b4.h(0,a1)
n=A.f(n==null?0:n)
m=b4.h(0,"extended")
o.push(v.a2C("Subscription owners",G.ph,A.b([new B.h3(b3,"All owners",new B.b0S(v),a0),new B.h3(t,"In free month",new B.b0T(v),a0),new B.h3(s,"Paying",new B.b0U(v),a0),new B.h3(n,"Blocked (not paid)",new B.b0V(v),a0),new B.h3(A.f(m==null?0:m),"Free trial extended",new B.b0W(v),a0)],k)))
b3=w.h(0,"no_agreement")
b3=A.f(b3==null?0:b3)
t=w.h(0,a2)
t=A.f(t==null?0:t)
s=b4.h(0,"trial_requests")
o.push(v.a2D("Not decided yet",E.wR,A.b([new B.h3(b3,"No agreement yet",new B.b0Y(b5),a0),new B.h3(t,"Agreements to accept",new B.b0Z(v),a0),new B.h3(A.f(s==null?0:s),"Ask for a longer trial",new B.b1_(v),a0)],k),"No commission and no fee is charged until an agreement is accepted."))
o.push(C.ar)
b3=w.h(0,a9)
b3=A.f(b3==null?0:b3)
t=w.h(0,"commission_this_month")
o.push(A.aW(A.aK(!1,a0,a0,a0,!0,a0,a0,a0,!0,a0,D.af0,a0,a0,a0,a0,a0,new B.b10(b5),!1,a0,a0,a0,a0,a0,D.c1T,a0,A.j("Commission owners: "+b3+" \xb7 "+A.aE(t==null?0:t)+" this month",a0,a0,a0,a0,C.a3,a0,a0,a0),a0,C.bz,a0),a0,C.ak,a0,a0))
b3=w.h(0,a9)
b3=A.f(b3==null?0:b3)
t=w.h(0,"on_subscription")
o.push(new A.cO(C.bV,a0,a0,A.dj(E.G6,A.j("All agreements ("+b3+" commission / "+A.f(t==null?0:t)+" subscription)",a0,a0,a0,a0,a0,a0,a0,a0),new B.b11(b5),a0),a0))
o.push(D.bXu)
b3=A.bg(C.fc,a0,a0,a0)
o.push(A.ap(a0,C.N,!1,a0,!0,C.D,a0,A.ar(),a0,a0,a0,a0,a0,a0,2,A.aq(a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,A.z("Search name or phone"),a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,!0,!1,a0,b3,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),C.A,!0,a0,!0,a0,!1,a0,C.P,a0,a0,a0,a0,a0,a0,a0,a0,a0,1,a0,a0,!1,"\u2022",a0,new B.b12(v),a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,C.J,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,C.I,a0,C.O,a0,a0,a0,a0))
o.push(C.S)
b3=A.b([],k)
for(f=0;f<8;++f){e=D.b25[f]
b3.push(new A.J(C.fB,A.cL(a0,A.j(e.b,a0,a0,a0,a0,a0,a0,a0,a0),a0,new B.b13(v,e),v.e===e.a,a0,a0),a0))}o.push(A.du(A.ao(b3,C.B,C.t,C.u,0,a0),a0,C.A,a0,a0,a0,C.bq))
o.push(C.aB)
o.push(A.j(A.f(D.bmm.h(0,v.e))+": "+r.length,a0,a0,a0,a0,C.a9,a0,a0,a0))
if(r.length===0)o.push(D.bOS)
for(b3=r.length,f=0;f<r.length;r.length===b3||(0,A.G)(r),++f){d=r[f]
t=A.b([A.ao(A.b([new A.cH(1,C.aU,A.j(A.f(d.h(0,"name"))+" \xb7 "+A.f(d.h(0,"places"))+" place(s)",a0,a0,a0,a0,C.ez,a0,a0,a0),a0),v.aQC(d)],k),C.B,C.t,C.u,0,a0)],k)
if(d.h(0,a5)!=null)t.push(A.j(A.f(d.h(0,a5)),a0,a0,a0,a0,C.a9,a0,a0,a0))
t.push(C.b_)
t.push(A.j(v.aQE(d),a0,a0,a0,a0,V.AI,a0,a0,a0))
s=J.e(d.h(0,"agreed"),!0)?"Plan: "+H.bPu(d):"Agreement not accepted yet"
n=J.e(d.h(0,"agreed"),!0)?C.bh:C.ax
t.push(A.j(s,a0,a0,a0,a0,new A.H(!0,n,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0))
if(d.h(0,b0)!=null&&J.dz(d.h(0,b0),0)){s=d.h(0,b0)
n=A.aO("#,##0")
t.push(A.j("To pay this month: "+("N$ "+n.N(A.ac(s==null?0:s))),a0,a0,a0,a0,a0,a0,a0,a0))}if(d.h(0,b1)!=null)t.push(A.j(J.e(J.v(d.h(0,b1),"by"),"owner")?"Owner proposes: "+H.bPu(d.h(0,b1))+" (answer it)":"Waiting for the owner to accept",a0,a0,a0,a0,C.fn,a0,a0,a0))
s=d.h(0,b2)
if(J.dz(s==null?0:s,0))t.push(A.j("Free trial extended by "+A.f(d.h(0,b2))+" days",a0,a0,a0,a0,a0,a0,a0,a0))
if(J.e(d.h(0,"trial_asked"),!0))t.push(D.c1Z)
t.push(C.aB)
s=A.b([],k)
if(J.e(d.h(0,a1),!0)&&u)s.push(A.cV(D.aeT,D.c4u,new B.b14(v,d,q),A.cb(C.U,a0,D.Aa,a0,a0,a0,a0)))
if(d.h(0,a5)!=null)s.push(A.ca(N.fH,C.e0,new B.b15(d),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.Aa,a0,a0,a0,a0,a0,a0,a0,a0)))
s.push(A.ca(D.aeB,D.c6b,new B.b16(v,b5,d),A.f3(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.Aa,a0,a0,a0,a0,a0,a0,a0,a0)))
t.push(new A.hf(C.ab,6,6,C.ad,s,a0))
o.push(new A.c2(a0,a0,a0,C.b2,A.dC(!1,a0,!0,new A.J(C.aw,A.P(t,C.X,C.t,C.u,0,C.y),a0),a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,new B.b18(v,b5,d),a0,a0,a0,a0,a0,a0,a0),a0))}o.push(C.S)
o.push(D.abF)
return A.bb(o,a0,C.aK,a0,C.R,!1)},
$S:913}
B.b0K.prototype={
$1(d){return!(J.e(d.h(0,"plan"),"commission")&&J.e(d.h(0,"agreed"),!0))},
$S:3}
B.b0L.prototype={
$1(d){var x=this.a
return x.length===0||C.p.n((A.f(d.h(0,"name"))+" "+A.f(d.h(0,"phone"))).toLowerCase(),x)},
$S:3}
B.b0M.prototype={
$0(){return this.a.yZ(this.b)},
$S:0}
B.b0X.prototype={
$0(){return this.a.E8(this.b,this.c)},
$S:0}
B.b17.prototype={
$0(){var x=0,w=A.o(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$$0=A.k(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.a.h(0,"proof_path")
o=$.M().b
o===$&&A.a()
o=o.ay
o===$&&A.a()
x=7
return A.d(o.bf("subscription-proofs").qH(p,3600),$async$$0)
case 7:r=e
p=s.b
if(p.e==null){x=1
break}A.bY(null,null,!0,null,new B.b0J(r),p,null,!0,!0,y.z)
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.ah(m)
p=s.b
if(p.e!=null)A.bi(p,A.fe(q),!0)
x=6
break
case 3:x=2
break
case 6:case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$$0,w)},
$S:1}
B.b0J.prototype={
$1(d){var x=null
return A.uR(x,x,A.a5g(A.zD(this.a,x,x,C.eK,x,!1,x,x,x)),x,x,x,x,C.i3,x,x,x)},
$S:154}
B.b19.prototype={
$0(){return this.a.q3(this.b,!0)},
$S:0}
B.b1a.prototype={
$0(){return this.a.q3(this.b,!1)},
$S:0}
B.b1b.prototype={
$0(){return this.a.zc(this.b,!0)},
$S:0}
B.b1c.prototype={
$0(){return this.a.zc(this.b,!1)},
$S:0}
B.b1d.prototype={
$0(){return A.e8(A.cv("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.b1e.prototype={
$0(){return this.a.kP("paused")},
$S:0}
B.b0N.prototype={
$0(){return this.a.kP("to_agree")},
$S:0}
B.b0O.prototype={
$0(){return this.a.kP("due")},
$S:0}
B.b0P.prototype={
$0(){var x=this.b,w=this.a
return x==null?w.yZ(x):w.kP("due")},
$S:0}
B.b0Q.prototype={
$0(){return this.a.kP("paying")},
$S:0}
B.b0R.prototype={
$0(){return this.a.kP("waiting")},
$S:0}
B.b0S.prototype={
$0(){return this.a.kP("all")},
$S:0}
B.b0T.prototype={
$0(){return this.a.kP("trial")},
$S:0}
B.b0U.prototype={
$0(){return this.a.kP("paying")},
$S:0}
B.b0V.prototype={
$0(){return this.a.kP("paused")},
$S:0}
B.b0W.prototype={
$0(){return this.a.kP("extended")},
$S:0}
B.b0Y.prototype={
$0(){var x=A.aL(new B.b0I(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.b0I.prototype={
$1(d){return D.a1C},
$S:z+5}
B.b0Z.prototype={
$0(){return this.a.kP("to_agree")},
$S:0}
B.b1_.prototype={
$0(){return this.a.kP("all")},
$S:0}
B.b10.prototype={
$0(){var x=A.aL(new B.b0H(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.b0H.prototype={
$1(d){return D.a7f},
$S:z+10}
B.b11.prototype={
$0(){var x=A.aL(new B.b0G(),!1,null,y.z)
return A.K(this.a,!1).ak(x)},
$S:0}
B.b0G.prototype={
$1(d){return D.a1D},
$S:z+5}
B.b12.prototype={
$1(d){var x=this.a
return x.C(new B.b0F(x,d))},
$S:11}
B.b0F.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.b13.prototype={
$1(d){return this.a.kP(this.b.a)},
$S:4}
B.b18.prototype={
$0(){return this.a.a9_(this.b,this.c)},
$S:0}
B.b14.prototype={
$0(){return this.a.Ep(this.b,this.c)},
$S:0}
B.b15.prototype={
$0(){return A.e8(A.cv("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.b16.prototype={
$0(){return this.a.a9_(this.b,this.c)},
$S:0}
B.bNh.prototype={
$1(d){return new A.di(new B.bNg(this.a,this.b,this.c),null)},
$S:12}
B.bNg.prototype={
$2(d,e){var x=null,w=A.j(A.z("Newest version on the server")+": 0.2.0 \xb7 "+this.b,x,x,x,x,x,x,x,x),v=A.j(A.z("This phone")+": 0.2.0 \xb7 111",x,x,x,x,C.cC,x,x,x),u=A.z("What's new (optional)"),t=this.a,s=y.p
t=A.du(A.P(A.b([w,v,C.S,A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.c,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("e.g. New: shop and stock, Money by date"),x,x,x,x,x,x,x,x,u,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,300,x,3,2,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),A.fP(C.a1,x,new B.bNd(t,e),x,D.c2k,D.c3g,t.a)],s),C.X,C.t,C.a4,0,C.y),x,C.A,x,x,x,C.R)
return A.cg(A.b([A.b0(C.aX,x,x,new B.bNe(d),x,x),A.b1(D.c8P,new B.bNf(d),A.cb(C.U,x,x,x,x,x,x))],s),x,t,D.aez,D.c12)},
$S:26}
B.bNd.prototype={
$1(d){return this.b.$1(new B.bNc(this.a,d))},
$S:4}
B.bNc.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.bNe.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bNf.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bNi.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.a
s=t.a
r=t
x=3
return A.d(B.aZy(u.b,C.p.ab(u.c.a.a),s),$async$$0)
case 3:v=r.b=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bP4.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=null,p="is_superadmin",o="role",n="created_at",m=r.b,l=m.h(0,"full_name")
l=A.j(l==null?"":l,q,q,q,q,C.bO,q,q,q)
if(J.e(m.h(0,p),!0))x="Super admin"
else{x=C.yN.h(0,m.h(0,o))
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
if(v)s.push(new B.Ip(C.iN,"Call",new B.bOY(w),q))
if(v)s.push(new B.Ip(C.dT,"WhatsApp",new B.bOZ(w,m),q))
if(u.a!=null)s.push(new B.Ip(D.wL,"Email",new B.bP_(u),q))
l=A.b([l,x,C.dZ,A.bx(C.ab,s,C.ad,8,8),C.oG],t)
x=r.d
if(x.kt("helpdesk"))u=!(J.e(m.h(0,p),!0)&&!x.f)
else u=!1
if(u)l.push(A.aK(!1,C.a1,q,q,!0,q,q,q,!0,q,D.aeZ,q,q,q,q,q,new B.bP0(d,r.e,m),!1,q,q,q,q,q,D.c5M,q,D.c91,q,q,q))
if(x.kt("people")&&!r.f)l.push(A.aK(!1,C.a1,q,q,!0,q,q,q,!0,q,D.afS,q,q,q,q,q,new B.bP1(d,r.e,m,r.r),!1,q,q,q,q,q,q,q,D.c8l,q,q,q))
if(x.f&&J.e(m.h(0,o),"admin")&&!J.e(m.h(0,p),!0)&&v)l.push(A.aK(!1,C.a1,q,q,!0,q,q,q,!0,q,D.adV,q,q,q,q,q,new B.bP2(d,r.e,w,m,r.r),!1,q,q,q,q,q,q,q,D.c7i,q,q,q))
if(x.kt("people")&&!r.f&&!J.e(m.h(0,"id"),x.a))l.push(A.aK(!1,C.a1,q,q,!0,q,q,q,!0,q,D.ag5,q,q,q,q,q,new B.bP3(d,r.e,m,r.r),!1,q,q,q,q,q,D.cb5,q,D.caG,q,q,q))
if(r.f)l.push(D.c4M)
return A.eG(!0,A.du(A.P(l,C.aa,C.t,C.a4,0,C.y),q,C.A,C.J,q,q,C.R),!0,!1,C.a1,!0,!0)},
$S:42}
B.bOY.prototype={
$0(){return A.e8(A.cv("tel:"+this.a,0,null),C.c1)},
$S:0}
B.bOZ.prototype={
$0(){return A.ns(this.a,"Hello "+A.f(this.b.h(0,"full_name"))+", this is the NamCheckin team.")},
$S:0}
B.bP_.prototype={
$0(){return A.e8(A.cv("mailto:"+A.f(this.a.a)+"?subject="+A.i2(2,"NamCheckin",C.b1,!1),0,null),C.c1)},
$S:0}
B.bP0.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
x=2
return A.d(B.a_m(v.b,v.c),$async$$0)
case 2:return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bP1.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
x=2
return A.d(B.aoy(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bP2.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
u=v.d.h(0,"admin_rights")
if(u==null)u=C.aL
x=2
return A.d(B.a_A(v.b,v.c,A.aB(u,!0,y.N)),$async$$0)
case 2:v.e.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bP3.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.a,!1).U(null)
x=2
return A.d(B.aow(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bIa.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(B.arI(u.b.h(0,"id")),$async$$0)
case 3:v=t.a=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bIb.prototype={
$1(d){var x,w,v=null,u=this.a,t=u.a
t.toString
x=y.p
t=A.P(A.b([A.e3(A.bT1(t,D.cfS),v,v),C.ar,D.c1M,D.c44],x),C.X,C.t,C.a4,0,C.y)
x=A.b([],x)
w=this.b
if(w!=null)x.push(A.dj(C.eq,F.ZJ,new B.bI8(u,w),v))
x.push(A.b1(R.no,new B.bI9(d),v))
return A.cg(x,v,t,v,D.caa)},
$S:7}
B.bI8.prototype={
$0(){return A.ns(this.b,'NamCheckin password reset. Open NamCheckin \u2192 Log in \u2192 "I have a reset code from the NamCheckin team". Your code: '+A.f(this.a.a)+" (valid 24 hours). Then choose your new password.")},
$S:0}
B.bI9.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.bHf.prototype={
$1(d){return new A.di(new B.bHe(this.a,this.b,this.c),null)},
$S:12}
B.bHe.prototype={
$2(d,e){var x,w=null,v=A.ap(w,C.N,!1,w,!0,C.D,w,A.ar(),this.b,w,w,w,w,w,2,A.aq(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.z("Full name"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.A,!0,w,!0,w,!1,w,C.P,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.J,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.O,w,w,w,w),u=A.z("Phone (with +country code)"),t=y.p
u=A.b([v,C.ai,A.ap(w,C.N,!1,w,!0,C.D,w,A.ar(),this.c,w,w,w,w,w,2,A.aq(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.z("+264811234567"),w,w,w,w,w,w,w,w,u,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.A,!0,w,!0,w,!1,w,C.P,w,w,w,w,w,C.cQ,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.J,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.O,w,w,w,w),C.ai],t)
v=this.a
x=v.a
if(x!=="admin")u.push(A.uU(A.aq(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.z("Type"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),x,!1,D.bca,w,new B.bHb(v,e),w,y.N))
v=A.P(u,C.B,C.t,C.a4,0,C.y)
return A.cg(A.b([A.b0(C.aX,w,w,new B.bHc(d),w,w),A.b1(C.ce,new B.bHd(d),w)],t),w,v,w,D.c6Q)},
$S:26}
B.bHb.prototype={
$1(d){return this.b.$1(new B.bHa(this.a,d))},
$S:31}
B.bHa.prototype={
$0(){var x=this.b
if(x==null)x=this.a.a
return this.a.a=x},
$S:0}
B.bHc.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bHd.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bHg.prototype={
$0(){var x=this,w=x.b.h(0,"id"),v=C.p.ab(x.c.a.a),u=x.a.a,t=$.M().b
t===$&&A.a()
return t.Z("admin_update_user",A.I(["p_user",w,"p_name",v,"p_phone",x.d,"p_role",u],y.N,y.z),y.H)},
$S:1}
B.bH6.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c3d,C.ar,A.j("Type the name to confirm: "+A.f(this.a.h(0,"full_name")),x,x,x,x,C.aH,x,x,x),C.aB,A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.b,x,x,x,x,x,2,C.fd,C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)],w),C.X,C.t,C.a4,0,C.y)
return A.cg(A.b([A.b0(C.aX,x,x,new B.bH4(d),x,x),A.b1(D.Zy,new B.bH5(d),A.cb(C.a_,x,x,x,x,x,x))],w),x,v,x,D.c6i)},
$S:7}
B.bH4.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bH5.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bH7.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.M().b
v===$&&A.a()
return v.Z("admin_delete_user",A.I(["p_user",x,"p_confirm_name",w],y.N,y.z),y.H)},
$S:1}
B.bKQ.prototype={
$1(d){return d!=="full"&&d!=="bank"&&d!=="namstay_bank"},
$S:18}
B.bKR.prototype={
$1(d){return new A.di(new B.bKP(this.a,this.b,this.c),null)},
$S:12}
B.bKP.prototype={
$2(d,e){var x,w,v,u=null,t=this.a==null,s=A.j(t?"Add a team member":"Team rights",u,u,u,u,u,u,u,u),r=y.p,q=A.b([],r)
if(t)C.i.H(q,A.b([D.c7h,C.S,A.ap(u,C.N,!1,u,!0,C.D,u,A.ar(),this.b,u,u,u,u,u,2,A.aq(u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,A.z("Their phone number"),!0,!0,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u),C.A,!0,u,!0,u,!1,u,C.P,u,u,u,u,u,C.cQ,u,u,u,1,u,u,!1,"\u2022",u,u,u,u,u,!1,u,u,!1,u,!0,u,C.J,u,u,u,u,u,u,u,u,u,u,u,u,!0,C.I,u,C.O,u,u,u,u),C.ai],r))
q.push(D.c4B)
for(t=D.Sh.gct(),t=t.gO(t),x=this.c;t.p();){w=t.gF()
v=x.n(0,w.a)
q.push(A.auY(C.a1,new B.bKM(e,x,w),A.j(w.b,u,u,u,u,u,u,u,u),v))}t=A.du(A.P(q,C.X,C.t,C.a4,0,C.y),u,C.A,u,u,u,C.R)
return A.cg(A.b([A.b0(C.aX,u,u,new B.bKN(d),u,u),A.b1(C.ce,new B.bKO(d),u)],r),u,t,u,s)},
$S:26}
B.bKM.prototype={
$1(d){return this.a.$1(new B.bKL(d,this.b,this.c))},
$S:69}
B.bKL.prototype={
$0(){var x=this.b,w=this.c.a
return this.a===!0?x.G(0,w):x.K(0,w)},
$S:0}
B.bKN.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bKO.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bKS.prototype={
$0(){var x=this.b
x=A.O(x,A.w(x).c)
return B.bXh(this.a,!0,x)},
$S:1}
B.bOd.prototype={
$1(d){var x,w,v=this,u=null,t=v.a,s=v.b,r=y.p,q=A.P(A.b([A.j(t+" stays blocked until a payment is confirmed.",u,u,u,u,C.aH,u,u,u),C.ai,D.c8f,C.ai,A.j("Reason given: "+s,u,u,u,u,C.a9,u,u,u)],r),C.X,C.t,C.a4,0,C.y)
r=A.b([],r)
x=v.c
w=x!=null
if(w)r.push(A.dj(C.iQ,C.e0,new B.bO9(x),u))
if(w)r.push(A.dj(C.eq,C.i4,new B.bOa(x,t,s),u))
x=v.d
if(x!=null)r.push(A.dj(D.agz,D.c0C,new B.bOb(x,t,s),u))
r.push(A.b1(C.lf,new B.bOc(d),u))
return A.cg(r,u,q,u,D.c3R)},
$S:7}
B.bO9.prototype={
$0(){return A.e8(A.cv("tel:"+this.a,0,null),C.c1)},
$S:0}
B.bOa.prototype={
$0(){return A.ns(this.a,"Hello "+this.b+", this is the NamCheckin team. We could not confirm your subscription payment: "+this.c+". Please pay and upload a clear proof in NamCheckin (More \u2192 Subscription).")},
$S:0}
B.bOb.prototype={
$0(){return A.e8(A.cv("mailto:"+this.a+"?subject="+A.i2(2,"NamCheckin subscription payment",C.b1,!1)+"&body="+A.i2(2,"Hello "+this.b+",\n\nWe could not confirm your NamCheckin subscription payment: "+this.c+".\n\nPlease pay and upload a clear proof in NamCheckin (More \u2192 Subscription).\n\nThe NamCheckin team",C.b1,!1),0,null),C.c1)},
$S:0}
B.bOc.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.be_.prototype={
$0(){var x=0,w=A.o(y.i),v,u=this,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=A
x=3
return A.d(B.ari(),$async$$0)
case 3:s=e
x=4
return A.d(A.a0B(u.a.d),$async$$0)
case 4:v=new t.a_(s,e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:166}
B.be0.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="open",i="answered",h="phone",g=e.a
if(g==null)g=A.E(y.N,y.z)
x=y.p
w=A.b([],x)
v=g.h(0,j)
v=A.f(v==null?0:v)
u=g.h(0,i)
u=A.f(u==null?0:u)
t=g.h(0,"closed")
v=[new A.a_(j,"Waiting for us ("+v+")"),new A.a_(i,"Answered ("+u+")"),new A.a_("closed","Closed ("+A.f(t==null?0:t)+")"),C.l_]
u=v.length
t=this.a
s=0
for(;s<u;++s){r=v[s]
w.push(new A.J(C.fB,A.cL(k,A.j(r.b,k,k,k,k,k,k,k,k),k,new B.bdX(t,r),t.d===r.a,k,k),k))}x=A.b([A.cJ(A.bb(w,k,k,k,C.bq,!1),40,k),C.S,D.c7n,C.S],x)
w=e.b
v=J.aJ(w)
if(v.gY(w))x.push(D.aaM)
for(w=v.gO(w),v=y.s;w.p();){u=w.gF()
t=J.e(u.h(0,"status"),j)?C.aT:k
q=A.j(A.f(u.h(0,"name"))+" \xb7 "+A.f(u.h(0,"subject")),k,k,k,k,C.a3,k,k,k)
p=u.h(0,"role")
o=C.yN.h(0,p)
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
p=u.h(0,h)==null?k:A.cE(k,k,k,D.x9,k,k,new B.bdY(u),k,k,k,k,k)
x.push(new A.c2(t,k,k,C.b2,A.aK(!1,k,k,k,!0,k,k,k,!0,!0,k,k,k,k,k,k,new B.bdZ(d,u,f),!1,k,k,k,k,k,l,k,q,k,p,k),k))}return A.bb(x,k,C.aK,k,C.R,!1)},
$S:915}
B.bdX.prototype={
$1(d){var x=this.a
return x.C(new B.bdW(x,this.b))},
$S:4}
B.bdW.prototype={
$0(){var x=this.a
x.d=this.b.a
x.e=new A.bL()},
$S:0}
B.bdY.prototype={
$0(){return A.e8(A.cv("tel:"+this.a.h(0,"phone"),0,null),C.c1)},
$S:0}
B.bdZ.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A.aL(new B.bdV(v.b),!1,null,y.z)
x=2
return A.d(A.K(v.a,!1).ak(u),$async$$0)
case 2:v.c.$0()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bdV.prototype={
$1(d){var x=this.a
return new A.or(x.h(0,"id"),x,null)},
$S:110}
B.beb.prototype={
$0(){var x=this.a
x.r=!0
if(this.b){C.i.a9(x.f)
x.w=!1}},
$S:0}
B.bec.prototype={
$0(){var x=this.a,w=this.b
C.i.H(x.f,w)
x.w=J.cl(w)<100
x.x=null},
$S:0}
B.bed.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.bee.prototype={
$0(){return this.a.r=!1},
$S:0}
B.bea.prototype={
$1(d){var x,w,v,u,t,s=null,r="actor_role",q=this.b,p=q.h(0,"summary")
p=A.j(p==null?"":p,s,s,s,s,C.cK,s,s,s)
x=q.h(0,"actor_name")
x=A.f(x==null?"":x)
w=q.h(0,r)==null?"":" ("+A.f(q.h(0,r))+")"
v=q.h(0,"action")
u=D.Sj.h(0,v)
v=u==null?v:u
v=A.b([p,A.j(x+w+" \xb7 "+v+" \xb7 "+A.ci(q.h(0,"at")),s,s,s,s,C.a9,s,s,s),C.ar],y.p)
p=this.c
if(p==null)v.push(D.c1t)
else if(J.e(q.h(0,"action"),"update"))for(q=y.f.a(p).gct(),q=q.gO(q),p=y.o;q.p();){x=q.gF()
w=A.f(x.a)
x=x.b
u=J.aJ(x)
t=u.h(x,"from")
if(t==null)t="(empty)"
else t=typeof t=="string"?t:C.bo.o4(t,s)
x=u.h(x,"to")
if(x==null)x="(empty)"
else x=typeof x=="string"?x:C.bo.o4(x,s)
x=A.b([new A.fQ(w+": ",s,s,C.bJ,s,s,s,s,s,s,C.a3),new A.fQ(t,s,s,C.bJ,s,s,s,s,s,s,D.ceg),D.cbZ,new A.fQ(x,s,s,C.bJ,s,s,s,s,s,s,C.li)],p)
v.push(new A.J(C.eI,A.c1w(new A.fQ(s,x,s,C.bJ,s,s,s,s,s,s,s),s,s),s))}else v.push(A.bT1(A.c2G(p,s,"  "),D.cdv))
return A.eG(!0,new A.J(C.J,A.du(A.P(v,C.aa,C.t,C.a4,0,C.y),s,C.A,s,s,s,C.R),s),!0,!1,C.a1,!0,!0)},
$S:42}
B.bef.prototype={
$1(d){var x=this.a
x.e=d
x.vl(!0)},
$S:11}
B.beg.prototype={
$1(d){var x=this.a
x.d=d
x.vl(!0)},
$S:31}
B.beh.prototype={
$0(){return this.a.aHk(this.b)},
$S:0}
B.bei.prototype={
$0(){return this.a.aHl()},
$S:0}
B.b6G.prototype={
$0(){return B.a0y(this.a.gUl())},
$S:13}
B.b6H.prototype={
$3(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="#,##0",e="client_owes",d="booking_status",a0=J.cy(a4),a1=a0.dz(a4,0,new B.b6B()),a2=A.E(y.N,y.D)
for(x=a0.gO(a4);x.p();){w=x.gF()
J.ff(a2.c1(A.f(w.h(0,"guesthouse")),new B.b6C()),w)}x=this.a
w=A.cE(g,g,g,G.iT,g,g,new B.b6D(x),g,g,g,g,g)
v=A.aR(A.j(""+A.aj(x.gUl())+"-"+C.p.cJ(C.o.j(A.an(x.gUl())),2,"0"),g,g,g,g,C.bM,C.aY,g,g),1)
u=y.p
x=A.b([A.ao(A.b([w,v,A.cE(g,g,g,C.bz,g,g,x.d===0?g:new B.b6E(x),g,g,g,g,g)],u),C.B,C.t,C.u,0,g),A.j(""+a0.gv(a4)+" booking(s) \xb7 commission "+A.aE(a1),g,g,g,g,C.bM,g,g,g)],u)
if(a0.gY(a4))x.push(D.ab8)
for(a0=new A.dP(a2,a2.$ti.i("dP<1,2>")).gO(0),w=y.s;a0.p();){t=a0.d
v=t.a
s=t.b
r=J.cy(s)
q=r.dz(s,0,new B.b6F())
p=A.aO(f)
v=A.b([new A.c7(v+" \xb7 "+("N$ "+p.N(A.ac(q==null?0:q))),g,g)],u)
for(s=r.gO(s);s.p();){r=s.gF()
q=r.h(0,e)
q=J.dz(q==null?0:q,0)?C.aT:g
p=A.j(A.f(r.h(0,"client"))+" \xb7 "+A.f(r.h(0,"room")),g,g,g,g,C.a3,g,g,g)
o=A.f(r.h(0,"ref"))
n=A.as(r.h(0,"check_in"))
m=A.as(r.h(0,"check_out"))
if(J.e(r.h(0,d),"checked_in"))l="inside now"
else l=J.e(r.h(0,d),"checked_out")?"left":"paid, not arrived"
k=r.h(0,"total_nad")
j=A.aO(f)
k=j.N(A.ac(k==null?0:k))
j=r.h(0,"paid_nad")
i=A.aO(f)
j=i.N(A.ac(j==null?0:j))
i=r.h(0,e)
if(J.dz(i==null?0:i,0)){i=r.h(0,e)
h=A.aO(f)
i=" \xb7 CLIENT STILL OWES THE GUESTHOUSE "+("N$ "+h.N(A.ac(i==null?0:i)))}else i=""
h=r.h(0,"invoice_no")
o=A.j(C.i.aK(A.b([o+" \xb7 "+n+" \u2192 "+m+" \xb7 "+l,"Stay "+("N$ "+k)+" \xb7 client paid "+("N$ "+j)+i,"Invoice: "+A.f(h==null?"-":h)+" ("+A.f(r.h(0,"invoice_status"))+")"],w),"\n"),g,g,g,g,g,g,g,g)
r=r.h(0,"commission")
n=A.aO(f)
v.push(new A.c2(q,g,g,C.eI,A.aK(!1,g,g,g,!0,g,g,g,!0,!0,g,g,g,g,g,g,g,!1,g,g,g,g,g,o,g,p,g,A.j("N$ "+n.N(A.ac(r==null?0:r)),g,g,g,g,C.hv,g,g,g),g),g))}C.i.H(x,v)}return A.bb(x,g,C.aK,g,C.R,!1)},
$S:52}
B.b6B.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.aI(x==null?0:x)},
$S:47}
B.b6C.prototype={
$0(){return A.b([],y.t)},
$S:345}
B.b6D.prototype={
$0(){var x=this.a
return x.C(new B.b6A(x))},
$S:0}
B.b6A.prototype={
$0(){return this.a.d++},
$S:0}
B.b6E.prototype={
$0(){var x=this.a
return x.C(new B.b6z(x))},
$S:0}
B.b6z.prototype={
$0(){return this.a.d--},
$S:0}
B.b6F.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.aI(x==null?0:x)},
$S:47}
B.aqe.prototype={
$3(a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="agreed_at",e="waiting_for",d=this.a,a0=d.c,a1=a0==null
if(a1)x=a3
else{d=J.d1(a3,new B.aqb(d))
x=A.O(d,d.$ti.i("A.E"))}d=y.p
w=A.b([],d)
for(v=D.yQ.gcQ(),v=v.gO(v),a1=!a1,u=J.cy(x);v.p();){t=v.gF()
if(!a1||a0===t){s=A.b([new A.c7(A.f(D.yQ.h(0,t))+" ("+u.dj(x,new B.aqc(t)).gv(0)+")",g,g)],d)
for(r=u.dj(x,new B.aqd(t)),q=J.bf(r.a),r=new A.hF(q,r.b),p=t==="none",o=t==="subscription",t=t==="commission";r.p();){n=q.gF()
if(t)m=F.ks
else m=o?C.pw:E.wR
m=A.bg(m,p?C.ax:C.W,g,g)
l=A.f(n.h(0,"guesthouse"))
k=n.h(0,"town")
l=A.j(l+" \xb7 "+A.f(k==null?"":k),g,g,g,g,C.aH,g,g,g)
k=A.f(n.h(0,"owner_name"))
j=n.h(0,"owner_phone")
j=A.f(j==null?"":j)
i=n.h(0,"rate")!=null?" \xb7 "+A.f(n.h(0,"rate")):""
h=n.h(0,f)!=null?" \xb7 since "+A.as(n.h(0,f)):""
n=n.h(0,e)!=null?" \xb7 waiting for "+A.f(n.h(0,e))+" to accept":""
s.push(A.aK(!1,C.a1,!0,g,!0,g,g,g,!0,g,m,g,g,g,g,g,g,!1,g,g,g,g,g,A.j(k+" \xb7 "+j+i+h+n,g,g,g,g,g,g,g,g),g,l,g,g,g))}C.i.H(w,s)}}return A.bb(w,g,C.aK,g,C.R,!1)},
$S:52}
B.aqb.prototype={
$1(d){return J.e(d.h(0,"plan"),this.a.c)},
$S:3}
B.aqc.prototype={
$1(d){return J.e(d.h(0,"plan"),this.a)},
$S:3}
B.aqd.prototype={
$1(d){return J.e(d.h(0,"plan"),this.a)},
$S:3}
B.bFw.prototype={
$0(){return this.a.e=new A.bL()},
$S:0}
B.bFB.prototype={
$1(d){var x=null,w="guest_phone",v=this.a,u=A.j("Remind "+A.f(v.h(0,"guest_name")),x,x,x,x,x,x,x,x),t=A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.b,x,x,x,x,x,2,C.fd,C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,6,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),s=A.b([A.b0(C.aX,x,x,new B.bFx(d),x,x)],y.p)
if(v.h(0,w)!=null)s.push(A.b0(C.i4,x,x,new B.bFy(d),x,x))
if(v.h(0,w)!=null)s.push(A.b0(D.c4Y,x,x,new B.bFz(d),x,x))
s.push(A.b1(A.j(J.e(v.h(0,"has_app"),!0)?"Send in the app":"Save reminder",x,x,x,x,x,x,x,x),new B.bFA(d),x))
return A.cg(s,x,t,x,u)},
$S:7}
B.bFx.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.bFy.prototype={
$0(){A.K(this.a,!1).U("wa")
return null},
$S:0}
B.bFz.prototype={
$0(){A.K(this.a,!1).U("sms")
return null},
$S:0}
B.bFA.prototype={
$0(){A.K(this.a,!1).U("app")
return null},
$S:0}
B.bFC.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.M().b
v===$&&A.a()
return v.Z("admin_remind_guest",A.I(["p_debt",x,"p_text",w],y.N,y.z),y.H)},
$S:1}
B.bFM.prototype={
$1(d){var x=this.a
return x.C(new B.bFL(x,this.b))},
$S:4}
B.bFL.prototype={
$0(){var x=this.a
x.d=this.b.a
x.e=new A.bL()},
$S:0}
B.bFN.prototype={
$0(){return B.ar3(this.a.d)},
$S:13}
B.bFO.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p="status",o="listed",n="open",m="days_left",l=null,k="guest_phone",j="guest_email",i=y.p,h=A.b([],i),g=J.aJ(e)
if(g.gY(e))h.push(D.aaQ)
for(g=g.gO(e),x=this.a;g.p();){w=g.gF()
if(J.e(w.h(0,p),o))v=C.b4
else{if(J.e(w.h(0,p),n)){v=w.h(0,m)
v=J.Ds(v==null?30:v,5)}else v=!1
v=v?C.aT:l}u=A.f(w.h(0,"guest_name"))
t=w.h(0,"owed")
s=A.aO("#,##0")
u=A.j(u+" \xb7 owes "+("N$ "+s.N(A.ac(t==null?0:t))),l,l,l,l,C.ez,l,l,l)
t=w.h(0,k)
t=A.f(t==null?"no phone":t)
s=w.h(0,j)!=null?" \xb7 "+A.f(w.h(0,j)):""
r=J.e(w.h(0,"has_app"),!0)?" \xb7 has NamCheckin":""
r=A.j(t+s+r,l,l,l,l,l,l,l,l)
s=A.j(A.f(w.h(0,"guesthouse"))+" \xb7 "+A.f(w.h(0,"room"))+" \xb7 "+A.f(w.h(0,"booking_ref"))+" \xb7 "+A.as(w.h(0,"check_in"))+" \u2192 "+A.as(w.h(0,"check_out")),l,l,l,l,C.at,l,l,l)
if(J.e(w.h(0,p),n))t="Pay by "+A.as(w.h(0,"due_at"))+" ("+A.f(w.h(0,m))+" day(s) left) \xb7 "+A.f(w.h(0,"reminders"))+" reminder(s)"
else t=J.e(w.h(0,p),o)?"ON THE UNPAID LIST":w.h(0,p)
q=J.e(w.h(0,p),o)?C.a_:C.bh
u=A.b([u,r,s,A.j(t,l,l,l,l,new A.H(!0,q,l,l,l,l,l,C.br,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l)],i)
if(J.e(w.h(0,p),n)||J.e(w.h(0,p),o)){t=A.b([],i)
if(w.h(0,k)!=null)t.push(A.dj(N.fH,C.e0,new B.bFH(w),l))
t.push(A.dj(D.afj,E.Zx,new B.bFI(x,w),l))
if(w.h(0,"guesthouse_phone")!=null)t.push(A.dj(D.ae2,D.c8C,new B.bFJ(w),l))
t.push(A.b0(D.ZW,l,l,new B.bFK(x,d,w),l,l))
u.push(new A.hf(C.ab,4,0,C.ad,t,l))}h.push(new A.c2(v,l,l,C.b2,new A.J(C.aw,A.P(u,C.X,C.t,C.u,0,C.y),l),l))}return A.P(h,C.aa,C.t,C.u,0,C.y)},
$S:117}
B.bFH.prototype={
$0(){return A.e8(A.cv("tel:"+this.a.h(0,"guest_phone"),0,null),C.c1)},
$S:0}
B.bFI.prototype={
$0(){return this.a.E_(this.b)},
$S:0}
B.bFJ.prototype={
$0(){return A.e8(A.cv("tel:"+this.a.h(0,"guesthouse_phone"),0,null),C.c1)},
$S:0}
B.bFK.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=new A.ad(C.a7,$.a3())
t=v.b
x=4
return A.d(A.bY(null,null,!0,null,new B.bFF(u),t,null,!0,!0,y.y),$async$$0)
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
return A.d(A.ag(t,new B.bFG(v.c,u),"Cancelled"),$async$$0)
case 7:case 6:case 3:if(e)v.a.a8x()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bFF.prototype={
$1(d){var x=null,w=A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.a,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Why? (e.g. the guesthouse made a mistake)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)
return A.cg(A.b([A.b0(C.aX,x,x,new B.bFD(d),x,x),A.b1(D.ZW,new B.bFE(d),x)],y.p),x,w,x,D.c5Z)},
$S:7}
B.bFD.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bFE.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bFG.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.M().b
v===$&&A.a()
return v.Z("cancel_guest_debt",A.I(["p_debt",x,"p_reason",w],y.N,y.z),y.H)},
$S:1}
B.blP.prototype={
$0(){var x,w=this,v=w.a
v.f=w.b
x=w.c
if(x!=null)v.d=x
v.e=w.d
v.w=new A.bL()},
$S:0}
B.blQ.prototype={
$0(){return this.a.w=new A.bL()},
$S:0}
B.blH.prototype={
$1(d){var x=null,w=this.b,v=this.a
return A.c14(A.b([A.c15(A.j("Last month ("+v.Km(w)+")",x,x,x,x,x,x,x,x),new B.blF(d,w)),A.c15(A.j("This month so far ("+v.Km(new A.am(Date.now(),0,!1))+")",x,x,x,x,x,x,x,x),new B.blG(d)),D.bOV],y.p),D.c4L)},
$S:330}
B.blF.prototype={
$0(){A.K(this.a,!1).U(this.b)
return null},
$S:0}
B.blG.prototype={
$0(){var x=A.aw(A.aj(new A.am(Date.now(),0,!1)),A.an(new A.am(Date.now(),0,!1)),1,0,0,0,0)
A.K(this.a,!1).U(x)
return null},
$S:0}
B.blI.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.d(B.arC(u.b),$async$$0)
case 3:v=t.a=e
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.blN.prototype={
$1(d){return A.b([],y.t)},
$S:120}
B.blO.prototype={
$1(d){var x,w,v,u,t,s,r=null,q="owner_phone",p="action",o="block",n=this.b,m=n.h(0,"owner_name")
m=A.j(m==null?"":m,r,r,r,r,C.dr,r,r,r)
x=n.h(0,"guesthouses")
x=A.f(x==null?"":x)
w=n.h(0,q)
x=A.j(x+" \xb7 "+A.f(w==null?"":w),r,r,r,r,C.a9,r,r,r)
w=y.p
v=A.b([],w)
if(n.h(0,q)!=null)v.push(A.ca(C.iQ,C.e0,new B.blJ(n),r))
if(n.h(0,q)!=null)v.push(A.ca(C.eq,C.i4,new B.blK(n),r))
u=this.a
if(!J.e(n.h(0,"blocked"),!0))v.push(A.cV(D.agN,D.car,new B.blL(u,d,n),A.cb(C.a_,r,r,r,r,r,r)))
else v.push(A.cV(D.aey,D.Zv,new B.blM(u,d,n),A.cb(C.U,r,r,r,r,r,r)))
n=A.b([m,x,C.ai,A.bx(C.ab,v,C.ad,8,8),D.bXF],w)
m=this.c
x=J.aJ(m)
if(x.gY(m))n.push(D.c9w)
for(m=x.gO(m);m.p();){x=m.gF()
w=J.e(x.h(0,p),o)?G.m3:G.pj
w=A.bg(w,J.e(x.h(0,p),o)?C.a_:C.U,r,r)
v=J.e(x.h(0,p),o)?"Blocked":"Unblocked"
u=x.h(0,"admin_name")
v=A.j(v+" by "+A.f(u==null?"-":u),r,r,r,r,r,r,r,r)
u=A.ci(x.h(0,"at"))
t=A.f(x.h(0,"reason"))
x=x.h(0,"outstanding")
if(x==null)x=0
s=A.aO("#,##0")
n.push(A.aK(!1,C.a1,!0,r,!0,r,r,r,!0,r,w,r,r,r,r,r,r,!1,r,r,r,r,r,A.j(u+" \xb7 "+t+" \xb7 outstanding "+("N$ "+s.N(A.ac(x))),r,r,r,r,r,r,r,r),r,v,r,r,r))}return A.eG(!0,A.du(A.P(n,C.aa,C.t,C.a4,0,C.y),r,C.A,C.J,r,r,C.R),!0,!1,C.a1,!0,!0)},
$S:42}
B.blJ.prototype={
$0(){return A.e8(A.cv("tel:"+this.a.h(0,"owner_phone"),0,null),C.c1)},
$S:0}
B.blK.prototype={
$0(){var x=this.a
return A.ns(x.h(0,"owner_phone"),"Hello "+A.f(x.h(0,"owner_name"))+", this is NamCheckin Billing. Invoice "+A.f(x.h(0,"invoice_no"))+" of N$ "+A.f(x.h(0,"balance"))+" is still open. Please pay and upload the proof in the app.")},
$S:0}
B.blL.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.b,!1).U(null)
x=2
return A.d(v.a.y3(v.c,!0),$async$$0)
case 2:return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.blM.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:A.K(v.b,!1).U(null)
x=2
return A.d(v.a.y3(v.c,!1),$async$$0)
case 2:return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.blD.prototype={
$1(d){var x="owner_name",w=null,v=this.a,u=this.b,t=A.j(v?"Block "+A.f(u.h(0,x))+"?":"Unblock "+A.f(u.h(0,x))+"?",w,w,w,w,w,w,w,w),s=y.p,r=A.b([],s)
if(v)C.i.H(r,A.b([A.j("Outstanding: "+A.aE(u.h(0,"balance"))+" on this invoice.",w,w,w,w,C.dq,w,w,w),D.c6f],s))
else r.push(D.c2R)
r.push(C.S)
r.push(A.ap(w,C.N,!1,w,!0,C.D,w,A.ar(),this.c,w,w,w,w,w,2,A.aq(w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.z("Reason (saved in the history)"),!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.A,!0,w,!0,w,!1,w,C.P,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.J,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.I,w,C.O,w,w,w,w))
u=A.P(r,C.X,C.t,C.a4,0,C.y)
r=A.b0(C.aX,w,w,new B.blB(d),w,w)
return A.cg(A.b([r,A.b1(A.j(v?"Block":"Unblock",w,w,w,w,w,w,w,w),new B.blC(d),w)],s),w,u,w,t)},
$S:7}
B.blB.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.blC.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.blE.prototype={
$0(){var x,w="owner_id",v=this.b,u=this.c
if(this.a)v=B.aqY(v.h(0,w),u.a.a)
else{v=v.h(0,w)
u=u.a.a
x=$.M().b
x===$&&A.a()
u=x.Z("admin_lift_block",A.I(["p_owner",v,"p_reason",u],y.N,y.z),y.H)
v=u}return v},
$S:1}
B.bmc.prototype={
$0(){var x=0,w=A.o(y.C),v,u=this,t,s,r,q,p,o
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=3
return A.d(B.ar6(),$async$$0)
case 3:t=e
s=u.a
x=s.f===0?4:6
break
case 4:x=7
return A.d(B.ar7(s.d),$async$$0)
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
return A.d(B.a0y(s.ga8z()),$async$$0)
case 15:s=e
x=9
break
case 11:x=16
return A.d(B.ar0(30).dD(new B.bm2()),$async$$0)
case 16:s=e
x=9
break
case 12:x=17
return A.d(B.ara(90).dD(new B.bm3()),$async$$0)
case 17:s=e
x=9
break
case 13:s=y.G
q=A
p=A
o=A
x=18
return A.d(B.aqZ(60),$async$$0)
case 18:s=q.O(new p.ds(o.b([e],y.q),s),s.i("A.E"))
x=9
break
case 14:s=A.b([],y.t)
x=9
break
case 9:v=new A.bq(t,r,s)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:368}
B.bm2.prototype={
$1(d){return A.b([],y.t)},
$S:120}
B.bm3.prototype={
$1(d){return A.b([],y.t)},
$S:120}
B.bmd.prototype={
$3(b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2="overdue",a3="owner_name",a4="invoice_no",a5="amount_nad",a6="#,##0",a7="status",a8="created_at",a9="guesthouse",b0="flagged",b1="said_stayed_outside",b2=b4.a
if(b2==null)return D.ab1
x=y.p
w=A.ao(A.b([D.abz,A.nQ("How NamCheckin Billing works","1. Owners on commission get an invoice on the 1st of each month for the bookings made through NamCheckin.\n2. They pay into the NamCheckin bank account and upload the proof with its reference.\n3. Check the money in the bank, then confirm it with the bank reference. The invoice becomes Paid.\n4. If an invoice stays unpaid, open it and block the owner (by hand only). Unblock when paid.\n\nTap a box at the top to see those invoices.")],x),C.B,C.t,C.u,0,a1)
v=b2.h(0,"invoiced")
v=A.aE(v==null?0:v)
u=this.a
t=b2.h(0,"paid")
t=A.aE(t==null?0:t)
s=b2.h(0,"outstanding")
s=A.aE(s==null?0:s)
r=b2.h(0,a2)
r=A.aE(r==null?0:r)
q=b2.h(0,"overdue_count")
q=A.f(q==null?0:q)
p=b2.h(0,"blocked")
v=M.F8(1.6,A.b([new B.xp(v,"Invoiced (all time)",C.bh,new B.blX(u),a1),new B.xp(t,"Paid",C.U,new B.blY(u),a1),new B.xp(s,"Outstanding",C.ax,new B.blZ(u),a1),new B.xp(r,"Overdue ("+q+")",C.a_,new B.bm4(u),a1),new B.xp(A.f(p==null?0:p),"Blocked \u2014 outstanding payment",C.a_,new B.bm5(u),a1)],x),8,8,190,C.eg,!0)
t=A.b([],x)
for(o=0;o<7;++o){n=D.biT[o]
t.push(A.cL(a1,A.j(n.b,a1,a1,a1,a1,a1,a1,a1,a1),a1,new B.bm6(u,n),u.f===n.a,a1,a1))}t.push(A.ca(F.xb,D.c7m,u.gaBk(),a1))
w=A.b([w,v,C.S,A.bx(C.ab,t,C.ad,8,8),C.S],x)
v=u.f
if(v===0){v=A.b([],x)
for(o=0;o<4;++o){m=D.b0c[o]
v.push(A.cL(a1,A.j(m.b,a1,a1,a1,a1,a1,a1,a1,a1),a1,new B.bm7(u,m),u.d===m.a,a1,a1))}if(u.e)v.push(D.a5M)
x=A.b([A.bx(C.ab,v,C.ad,0,6),C.S],x)
v=b4.b
t=J.cy(v)
if(!t.dj(v,new B.bm8(u)).gO(0).p())x.push(D.aaF)
for(v=t.dj(v,new B.bm9(u)),t=J.bf(v.a),v=new A.hF(t,v.b),s=y.s;v.p();){r=t.gF()
q=J.e(r.h(0,a2),!0)?C.b4:a1
p=r.h(0,"guesthouses")
p=A.f(p==null?r.h(0,a3):p)
l=r.h(0,a4)
p=A.j(p+" \xb7 "+A.f(l==null?"":l),a1,a1,a1,a1,C.a3,a1,a1,a1)
l=A.f(r.h(0,a3))
k=C.p.a6(A.aG(r.h(0,"period")),0,7)
j=A.f(r.h(0,"bookings"))
i=r.h(0,a5)
h=A.aO(a6)
i=h.N(A.ac(i==null?0:i))
h=r.h(0,"paid_nad")
g=A.aO(a6)
h=g.N(A.ac(h==null?0:h))
g=r.h(0,"balance")
f=A.aO(a6)
g=f.N(A.ac(g==null?0:g))
f=A.as(r.h(0,"due_date"))
e=J.e(r.h(0,a2),!0)?" \xb7 OVERDUE":""
d=J.e(r.h(0,"blocked"),!0)?" \xb7 BLOCKED":""
d=A.j(C.i.aK(A.b([l+" \xb7 "+k+" \xb7 "+j+" booking(s)","Owed "+("N$ "+i)+" \xb7 paid "+("N$ "+h)+" \xb7 balance "+("N$ "+g),"Due "+f+e+d],s),"\n"),a1,a1,a1,a1,a1,a1,a1,a1)
switch(r.h(0,a7)){case"paid":l=C.zh
break
case"partly_paid":l=C.WA
break
case"void":l=D.bSc
break
default:l=D.bSj
break}x.push(new A.c2(q,a1,a1,C.b2,A.aK(!1,a1,a1,a1,!0,a1,a1,a1,!0,!0,a1,a1,a1,a1,a1,a1,new B.bma(u,r),!1,a1,a1,a1,a1,a1,d,a1,p,a1,l,a1),a1))}C.i.H(w,x)}else if(v===3){x=A.b([D.c10],x)
v=b4.c
u=J.aJ(v)
if(u.gY(v))x.push(D.aaE)
for(v=u.gO(v);v.p();){u=v.gF()
t=A.f(u.h(0,a3))
s=u.h(0,a5)
if(s==null)s=0
r=A.aO(a6)
t=A.j(t+" \xb7 "+("N$ "+r.N(A.ac(s))),a1,a1,a1,a1,C.a3,a1,a1,a1)
s=u.h(0,"bank_ref")
s=A.f(s==null?"\u2014 none \u2014":s)
r=u.h(0,"method")!=null?" \xb7 "+A.f(u.h(0,"method")):""
if(J.e(u.h(0,a7),"approved")){q=u.h(0,"decided_by")
q="Confirmed by "+A.f(q==null?"-":q)+" "+A.ci(u.h(0,"decided_at"))}else q=J.e(u.h(0,a7),"rejected")?"Not confirmed":"Waiting to be checked"
p=u.h(0,a4)!=null?" \xb7 "+A.f(u.h(0,a4)):""
x.push(new A.c2(a1,a1,a1,C.b2,A.aK(!1,a1,a1,a1,!0,a1,a1,a1,!0,!0,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,A.j("Ref: "+s+r+"\n"+q+p,a1,a1,a1,a1,a1,a1,a1,a1),a1,t,a1,A.j(A.as(u.h(0,a8)),a1,a1,a1,a1,C.da,a1,a1,a1),a1),a1))}C.i.H(w,x)}else if(v===6)C.i.H(w,A.b([D.cjE],x))
else if(v===5){v=A.b([A.ao(A.b([D.abx,D.ahs],x),C.B,C.t,C.u,0,a1)],x)
t=b4.c
s=J.aJ(t)
if(s.gY(t))v.push(D.aaR)
if(s.gc5(t)){x=A.b([],x)
r=J.v(s.ga_(t),"places")
if(r==null)r=C.aL
q=y.P
r=A.aB(r,!0,q)
p=r.length
o=0
for(;o<p;++o){a0=r[o]
l=A.j(A.f(a0.h(0,a9))+" \xb7 "+A.f(a0.h(0,a3)),a1,a1,a1,a1,a1,a1,a1,a1)
k=A.j(A.f(a0.h(0,"app_bookings"))+" app bookings \xb7 "+A.f(a0.h(0,"walkins"))+" walk-ins ("+A.f(a0.h(0,"walkin_share"))+"%)",a1,a1,a1,a1,a1,a1,a1,a1)
j=a0.h(0,b0)
x.push(A.aK(!1,C.a1,!0,a1,!0,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,k,a1,l,a1,J.dz(j==null?0:j,0)?new A.br(A.f(a0.h(0,b0))+" to check",C.a_,C.b4,a1):a1,a1))}x.push(D.bXK)
r=J.v(s.ga_(t),b0)
if(r==null)r=C.aL
if(A.aB(r,!0,y.z).length===0)x.push(D.c5S)
t=J.v(s.ga_(t),b0)
t=A.aB(t==null?C.aL:t,!0,q)
s=t.length
o=0
for(;o<s;++o){m=t[o]
r=J.e(m.h(0,"charged"),!0)?a1:C.aT
q=A.j(A.f(m.h(0,a9))+" \xb7 "+A.f(m.h(0,"guest"))+" \xb7 "+A.f(m.h(0,"ref")),a1,a1,a1,a1,C.a3,a1,a1,a1)
p=A.as(m.h(0,a8))
l=m.h(0,"total_nad")
if(l==null)l=0
k=A.aO(a6)
p=A.j("Booked "+p+" \xb7 stay "+("N$ "+k.N(A.ac(l)))+"\nWhy: "+A.f(m.h(0,"reasons")),a1,a1,a1,a1,a1,a1,a1,a1)
x.push(new A.c2(r,a1,a1,a1,A.aK(!1,a1,a1,a1,!0,a1,a1,a1,!0,!0,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,p,a1,q,a1,J.e(m.h(0,"charged"),!0)?D.bS9:A.b0(D.caU,a1,a1,new B.bmb(u,m,b3),a1,a1),a1),a1))}C.i.H(v,x)}C.i.H(w,v)}else if(v===4)C.i.H(w,A.b([D.bMa],x))
else if(v===2){x=A.b([D.c6x],x)
v=b4.c
u=J.aJ(v)
if(u.gY(v))x.push(D.ab5)
for(v=u.gO(v);v.p();){u=v.gF()
t=u.h(0,b1)
t=J.dz(t==null?0:t,0)?C.b4:a1
s=A.j(A.f(u.h(0,a9))+" \xb7 "+A.f(u.h(0,a3)),a1,a1,a1,a1,C.a3,a1,a1,a1)
r=A.j(A.f(u.h(0,"chats"))+" chats \xb7 "+A.f(u.h(0,"booked"))+" booked here \xb7 "+A.f(u.h(0,"said_not_staying"))+" said not staying \xb7 "+A.f(u.h(0,"no_answer"))+" no answer \xb7 "+A.f(u.h(0,"no_booking_anywhere"))+" booked nowhere",a1,a1,a1,a1,a1,a1,a1,a1)
q=u.h(0,b1)
x.push(new A.c2(t,a1,a1,a1,A.aK(!1,a1,a1,a1,!0,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,r,a1,s,a1,J.dz(q==null?0:q,0)?new A.br(A.f(u.h(0,b1))+" stayed without booking",C.a_,C.b4,a1):a1,a1),a1))}C.i.H(w,x)}else{v=A.cE(a1,a1,a1,G.iT,a1,a1,new B.bm_(u),a1,a1,a1,a1,a1)
t=A.aR(A.j("Bookings through NamCheckin \xb7 "+u.Km(u.ga8z()),a1,a1,a1,a1,C.a3,C.aY,a1,a1),1)
s=b4.c
r=J.aJ(s)
x=A.b([A.ao(A.b([v,t,A.cE(a1,a1,a1,C.bz,a1,a1,u.r===0?a1:new B.bm0(u),a1,a1,a1,a1,a1)],x),C.B,C.t,C.u,0,a1),A.j(""+r.gv(s)+" booking(s) \xb7 commission "+A.aE(r.dz(s,0,new B.bm1())),a1,a1,a1,a1,C.aH,a1,a1,a1)],x)
for(v=r.gO(s);v.p();){u=v.gF()
t=A.j(A.f(u.h(0,a9))+" \xb7 "+A.f(u.h(0,"room"))+" \xb7 "+A.f(u.h(0,"client")),a1,a1,a1,a1,a1,a1,a1,a1)
s=A.f(u.h(0,"ref"))
r=A.as(u.h(0,"booked_at"))
q=A.as(u.h(0,"check_in"))
p=A.as(u.h(0,"check_out"))
l=A.f(u.h(0,a3))
k=u.h(0,a4)
s=A.j(s+" \xb7 booked "+r+" \xb7 "+q+" \u2192 "+p+" \xb7 owner "+l+" \xb7 invoice "+A.f(k==null?"-":k)+" ("+A.f(u.h(0,"invoice_status"))+")",a1,a1,a1,a1,a1,a1,a1,a1)
u=u.h(0,"commission")
r=A.aO(a6)
x.push(A.aK(!1,C.a1,!0,a1,!0,a1,a1,a1,!0,a1,a1,a1,a1,a1,a1,a1,a1,!1,a1,a1,a1,a1,a1,s,a1,t,a1,A.j("N$ "+r.N(A.ac(u==null?0:u)),a1,a1,a1,a1,C.a3,a1,a1,a1),a1))}C.i.H(w,x)}return A.bb(w,a1,C.aK,a1,C.R,!1)},
$S:369}
B.blX.prototype={
$0(){return this.a.yA(0,"all")},
$S:0}
B.blY.prototype={
$0(){return this.a.yA(0,"paid")},
$S:0}
B.blZ.prototype={
$0(){return this.a.yA(0,"unpaid")},
$S:0}
B.bm4.prototype={
$0(){return this.a.yA(0,"overdue")},
$S:0}
B.bm5.prototype={
$0(){return this.a.Un(0,!0,"all")},
$S:0}
B.bm6.prototype={
$1(d){var x=this.a
return x.yA(this.b.a,x.d)},
$S:4}
B.bm7.prototype={
$1(d){return this.a.yA(0,this.b.a)},
$S:4}
B.bm8.prototype={
$1(d){return!this.a.e||J.e(d.h(0,"blocked"),!0)},
$S:3}
B.bm9.prototype={
$1(d){return!this.a.e||J.e(d.h(0,"blocked"),!0)},
$S:3}
B.bma.prototype={
$0(){return this.a.DH(this.b)},
$S:0}
B.bmb.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=v.b
t=A.f(u.h(0,"reasons"))
s=new A.ad(new A.bh("Guest "+t+" before the booking",C.aD,C.aq),$.a3())
t=v.c
x=4
return A.d(A.bY(null,null,!0,null,new B.blV(s),t,null,!0,!0,y.y),$async$$0)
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
return A.d(A.ag(t,new B.blW(u,s),"Commission added. The owner was told."),$async$$0)
case 7:case 6:case 3:if(e)v.a.aJy(5)
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.blV.prototype={
$1(d){var x=null,w=A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.a,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Reason (the owner sees it)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)
return A.cg(A.b([A.b0(C.aX,x,x,new B.blR(d),x,x),A.b1(D.c3y,new B.blS(d),x)],y.p),x,w,x,D.c75)},
$S:7}
B.blR.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.blS.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.blW.prototype={
$0(){return B.ar_(this.a.h(0,"booking_id"),this.b.a.a)},
$S:139}
B.bm_.prototype={
$0(){var x=this.a
return x.C(new B.blU(x))},
$S:0}
B.blU.prototype={
$0(){var x=this.a;++x.r
x.w=new A.bL()},
$S:0}
B.bm0.prototype={
$0(){var x=this.a
return x.C(new B.blT(x))},
$S:0}
B.blT.prototype={
$0(){var x=this.a;--x.r
x.w=new A.bL()},
$S:0}
B.bm1.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.aI(x==null?0:x)},
$S:47}
B.bmi.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.bmg.prototype={
$1(d){var x=null,w="\u2022",v=this.a,u=A.j(v?"Stop showing NamCheckin bank details":"New NamCheckin bank details",x,x,x,x,x,x,x,x),t=y.p,s=A.b([D.caN],t)
if(!v){v=this.b
C.i.H(s,A.b([A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),v.h(0,"holder"),x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Account holder"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),v.h(0,"bank"),x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Bank"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),v.h(0,"account"),x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Account number"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,C.b7,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),v.h(0,"branch"),x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Branch / code"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),v.h(0,"type"),x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Account type"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),v.h(0,"hint"),x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Reference owners must use (e.g. invoice number)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)],t))}s.push(A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.b.h(0,"reason"),x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Reason (needed)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,w,x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x))
v=A.du(A.P(s,C.B,C.t,C.a4,0,C.y),x,C.A,x,x,x,C.R)
return A.cg(A.b([A.b0(C.aX,x,x,new B.bme(d),x,x),A.b1(C.ce,new B.bmf(d),x)],t),x,v,x,u)},
$S:7}
B.bme.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bmf.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bmh.prototype={
$0(){var x,w=this.a,v=w.h(0,"holder").a.a,u=w.h(0,"bank").a.a,t=w.h(0,"account").a.a,s=w.h(0,"branch").a.a,r=w.h(0,"type").a.a,q=w.h(0,"hint").a.a
w=w.h(0,"reason").a.a
x=$.M().b
x===$&&A.a()
return x.Z("propose_namstay_bank",A.I(["p_holder",v,"p_bank",u,"p_account",t,"p_branch",s,"p_type",r,"p_reference_hint",q,"p_reason",w,"p_remove",this.b],y.N,y.z),y.H)},
$S:1}
B.bml.prototype={
$1(d){var x=null,w=A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.a,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Why? (all admins see it)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)
return A.cg(A.b([A.b0(C.aX,x,x,new B.bmj(d),x,x),A.b1(D.ZS,new B.bmk(d),A.cb(C.a_,x,x,x,x,x,x))],y.p),x,w,x,D.c5U)},
$S:7}
B.bmj.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bmk.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bmm.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.M().b
v===$&&A.a()
return v.Z("revoke_namstay_bank",A.I(["p_id",x,"p_reason",w],y.N,y.z),y.H)},
$S:1}
B.bmq.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="state",i="waiting",h="active_from"
if(e==null)return D.abb
x=y.h.a(e.h(0,"current"))
w=e.h(0,"history")
if(w==null)w=C.aL
v=A.aB(w,!0,y.P)
w=y.p
u=A.b([A.ao(A.b([D.abw,D.ahe],w),C.B,C.t,C.u,0,k)],w)
t=x==null
if(t)u.push(D.c6y)
else{s=A.cY(x,y.N,y.z)
s.l(0,"reference",x.h(0,"reference_hint"))
u.push(A.aW(new A.J(C.aw,A.aoE(s,k,!1),k),k,k,k,k))}if(J.e(e.h(0,"can_change"),!0)){s=this.a
w=A.b([A.cV(I.iV,D.c9l,new B.bmn(s),k)],w)
if(!t)w.push(A.b0(D.c2i,k,k,new B.bmo(s),k,k))
u.push(A.bx(C.ab,w,C.ad,0,8))}u.push(D.bXn)
for(w=v.length,t=this.a,r=0;r<w;++r){q=v[r]
if(J.e(q.h(0,j),i))s=C.aT
else s=J.e(q.h(0,j),"revoked")?C.e7:k
p=A.j(J.e(q.h(0,"removal"),!0)?"Stop showing bank details":A.f(q.h(0,"bank"))+" \xb7 "+A.f(q.h(0,"account_no"))+" \xb7 "+A.f(q.h(0,"holder")),k,k,k,k,k,k,k,k)
o=A.f(q.h(0,"proposed_by"))
n=A.ci(q.h(0,"proposed_at"))
m=A.f(q.h(0,"reason"))
if(J.e(q.h(0,j),"revoked"))l="REVOKED by "+A.f(q.h(0,"revoked_by"))+": "+A.f(q.h(0,"revoke_reason"))
else l=J.e(q.h(0,j),i)?"Shown to owners from "+A.ci(q.h(0,h)):"Shown from "+A.ci(q.h(0,h))
l=A.j("By "+o+" "+n+" \xb7 "+m+"\n"+l,k,k,k,k,k,k,k,k)
u.push(new A.c2(s,k,k,k,A.aK(!1,k,k,k,!0,k,k,k,!0,!0,k,k,k,k,k,k,k,!1,k,k,k,k,k,l,k,p,k,J.e(q.h(0,j),i)?A.b0(D.ZS,k,k,new B.bmp(t,q),k,k):k,k),k))}return A.P(u,C.aa,C.t,C.u,0,C.y)},
$S:156}
B.bmn.prototype={
$0(){return this.a.y6(!1)},
$S:0}
B.bmo.prototype={
$0(){return this.a.y6(!0)},
$S:0}
B.bmp.prototype={
$0(){return this.a.E1(this.b)},
$S:0}
B.bxy.prototype={
$3(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g="email_enabled",f="whatsapp_enabled",e="name",d="failures",a0="admin",a1="suspicious",a2="notifications"
if(a4==null)return D.Es
x=a4.h(0,"locked")
if(x==null)x=C.aL
w=y.P
v=A.aB(x,!0,w)
x=a4.h(0,"failing")
u=A.aB(x==null?C.aL:x,!0,w)
x=a4.h(0,"events")
t=A.aB(x==null?C.aL:x,!0,w)
x=A.b([],y.p)
if(!J.e(a4.h(0,g),!0)||!J.e(a4.h(0,f),!0)){w=J.e(a4.h(0,g),!0)?"on":"off"
s=J.e(a4.h(0,f),!0)?"on":"off"
x.push(A.aW(A.aK(!1,h,h,h,!0,h,h,h,!0,h,D.ae6,h,h,h,h,h,h,!1,h,h,h,h,h,A.j("Email: "+w+" \xb7 WhatsApp: "+s+". Warnings go in the app to the account owner and to the security team. Email/WhatsApp need a sending service (see the notes from your developer).",h,h,h,h,h,h,h,h),h,D.c1H,h,h,h),h,C.aT,h,h))}w=v.length
x.push(new A.c7("Locked now ("+w+")",h,h))
if(w===0)x.push(D.c5k)
for(s=this.a,r=0;r<w;++r){q=v[r]
p=A.j(A.f(q.h(0,e))+" \xb7 "+A.f(q.h(0,"role")),h,h,h,h,C.a3,h,h,h)
o=q.h(0,"phone")
x.push(new A.c2(C.b4,h,h,h,A.aK(!1,h,h,h,!0,h,h,h,!0,h,h,h,h,h,h,h,h,!1,h,h,h,h,h,A.j(A.f(o==null?"":o)+" \xb7 "+A.f(q.h(0,d))+" wrong passwords \xb7 locked "+A.ci(q.h(0,"locked_at"))+" until "+A.ci(q.h(0,"locked_until")),h,h,h,h,h,h,h,h),h,p,h,A.b0(D.Zz,h,h,new B.bxw(s,a3,q),h,h),h),h))}w=u.length
x.push(new A.c7("Repeated wrong passwords, last 7 days ("+w+")",h,h))
for(r=0;r<w;++r){n=u[r]
s=J.e(n.h(0,a0),!0)?D.F8:C.pl
s=A.bg(s,J.e(n.h(0,a0),!0)?C.a_:C.aJ,h,h)
p=A.f(n.h(0,e))
o=A.f(n.h(0,"role"))
m=J.e(n.h(0,a0),!0)?" \xb7 TEAM ACCOUNT":""
m=A.j(p+" \xb7 "+o+m,h,h,h,h,h,h,h,h)
x.push(A.aK(!1,C.a1,!0,h,!0,h,h,h,!0,h,s,h,h,h,h,h,h,!1,h,h,h,h,h,A.j(A.f(n.h(0,d))+" wrong \xb7 last "+A.ci(n.h(0,"last"))+" \xb7 from "+A.f(n.h(0,"ips"))+" place(s)",h,h,h,h,h,h,h,h),h,m,h,h,h))}w=t.length
x.push(new A.c7("Security events ("+w+")",h,h))
for(s=y.j,p=y.N,r=0;r<w;++r){l=t[r]
o=J.e(l.h(0,a1),!0)?D.adI:C.x5
o=A.bg(o,J.e(l.h(0,a1),!0)?C.a_:C.W,h,h)
m=l.h(0,e)
m=A.f(m==null?"-":m)
k=A.f(l.h(0,"kind"))
j=J.e(l.h(0,a1),!0)?" \xb7 suspicious":""
j=A.j(m+" \xb7 "+k+j,h,h,h,h,h,h,h,h)
k=A.ci(l.h(0,"at"))
m=l.h(0,"detail")
m=A.f(m==null?"":m)
i=J.fn(s.a(l.h(0,a2)))?"":"\n"+J.hI(s.a(l.h(0,a2)),new B.bxx(),p).aK(0," \xb7 ")
x.push(A.aK(!1,C.a1,!0,h,!0,h,h,h,!0,h,o,h,h,h,h,h,h,!1,h,h,h,h,h,A.j(k+" \xb7 "+m+i,h,h,h,h,h,h,h,h),h,j,h,h,h))}return A.bb(x,h,C.aK,h,C.R,!1)},
$S:104}
B.bxw.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u,t,s
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=new A.ad(C.a7,$.a3())
t=v.b
x=4
return A.d(A.bY(null,null,!0,null,new B.bxt(u),t,null,!0,!0,y.y),$async$$0)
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
return A.d(A.ag(t,new B.bxu(v.c,u),"Unlocked"),$async$$0)
case 7:case 6:case 3:if(e){t=v.a
t.C(new B.bxv(t))}return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bxt.prototype={
$1(d){var x=null,w=A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.a,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Reason (e.g. called the owner, it was them)"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)
return A.cg(A.b([A.b0(C.aX,x,x,new B.bxr(d),x,x),A.b1(D.Zz,new B.bxs(d),x)],y.p),x,w,x,D.c14)},
$S:7}
B.bxr.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.bxs.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.bxu.prototype={
$0(){var x=this.a.h(0,"id"),w=this.b.a.a,v=$.M().b
v===$&&A.a()
return v.Z("admin_unlock_account",A.I(["p_user",x,"p_reason",w],y.N,y.z),y.H)},
$S:1}
B.bxv.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.bxx.prototype={
$1(d){var x=J.aJ(d),w=A.f(x.h(d,"channel")),v=D.bmz.h(0,x.h(d,"status"))
return w+": "+A.f(v==null?x.h(d,"status"):v)},
$S:45}
B.b6M.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.b6P.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.a,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("%"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,"%",x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,C.AD,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),D.c6h],w),C.B,C.t,C.a4,0,C.y)
return A.cg(A.b([A.b0(C.aX,x,x,new B.b6N(d),x,x),A.b1(C.ce,new B.b6O(d),x)],w),x,v,x,D.c9O)},
$S:7}
B.b6N.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b6O.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b6Q.prototype={
$0(){var x=$.M().b
x===$&&A.a()
return x.Z("set_default_commission",A.I(["p_pct",this.a],y.N,y.z),y.H)},
$S:1}
B.b6X.prototype={
$1(d){var x=this
return new A.di(new B.b6W(x.a,x.b,x.c,x.d,x.e,x.f),null)},
$S:12}
B.b6W.prototype={
$2(d,e){var x=this,w="guesthouse",v=null,u=x.c,t=A.j("Commission \xb7 "+A.f(u.h(0,w)),v,v,v,v,v,v,v,v),s=x.a,r=y.y,q=y.p
r=A.b([A.j("Now: "+x.b.aMW(u)+" ("+A.f(D.Sp.h(0,u.h(0,"source")))+")",v,v,v,v,C.aH,v,v,v),C.S,A.q1(!1,new B.b6S(s,e),D.b4O,A.dt([s.a],r),!0,r)],q)
if(s.a)r.push(A.ap(v,C.N,!1,v,!0,C.D,v,A.ar(),x.d,v,v,v,v,v,2,A.aq(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.z("N$ for each booking made through NamCheckin"),!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.A,!0,v,!0,v,!1,v,C.P,v,v,v,v,v,C.b7,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.J,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.I,v,C.O,v,v,v,v))
else r.push(A.ap(v,C.N,!1,v,!0,C.D,v,A.ar(),x.e,v,v,v,v,v,2,A.aq(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.z("% of each booking made through NamCheckin"),!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,"%",v),C.A,!0,v,!0,v,!1,v,C.P,v,v,v,v,v,C.AD,v,v,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.J,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.I,v,C.O,v,v,v,v))
r.push(A.ap(v,C.N,!1,v,!0,C.D,v,A.ar(),x.f,v,v,v,v,v,2,A.aq(v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,A.z("Note (e.g. agreed on the phone with the owner)"),!0,!0,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v),C.A,!0,v,!0,v,!1,v,C.P,v,v,v,v,v,v,v,200,v,1,v,v,!1,"\u2022",v,v,v,v,v,!1,v,v,!1,v,!0,v,C.J,v,v,v,v,v,v,v,v,v,v,v,v,!0,C.I,v,C.O,v,v,v,v))
r.push(D.c43)
s=A.du(A.P(r,C.X,C.t,C.a4,0,C.y),v,C.A,v,v,v,C.R)
q=A.b([],q)
if(J.e(u.h(0,"source"),w))q.push(A.b0(D.c1b,v,v,new B.b6T(d),v,v))
q.push(A.b0(C.aX,v,v,new B.b6U(d),v,v))
q.push(A.b1(C.ce,new B.b6V(d),v))
return A.cg(q,v,s,v,t)},
$S:26}
B.b6S.prototype={
$1(d){return this.b.$1(new B.b6R(this.a,d))},
$S:921}
B.b6R.prototype={
$0(){var x=this.b
return this.a.a=x.ga_(x)},
$S:0}
B.b6T.prototype={
$0(){A.K(this.a,!1).U("clear")
return null},
$S:0}
B.b6U.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.b6V.prototype={
$0(){A.K(this.a,!1).U("save")
return null},
$S:0}
B.b6Y.prototype={
$0(){var x,w,v=this.b.h(0,"place_id"),u=this.a,t=u.c
u=u.b
x=this.c.a.a
w=$.M().b
w===$&&A.a()
return w.Z("admin_set_place_commission",A.I(["p_place",v,"p_pct",t,"p_fixed",u,"p_note",x],y.N,y.z),y.H)},
$S:1}
B.b6L.prototype={
$1(d){var x=null,w=this.a
return A.bA(A.bO(D.bdn,x,x,x,x,x,x,x,x,A.j("Owed to NamCheckin \xb7 "+A.f(w.h(0,"guesthouse")),x,x,x,x,x,x,x,x),x,x),x,new A.bj(new B.b6J(w),new B.b6K(),C.bK,x,y.w),x,x)},
$S:147}
B.b6J.prototype={
$0(){return B.arc(this.a.h(0,"place_id"))},
$S:13}
B.b6K.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=J.aJ(e)
if(o.gY(e))o=D.ab6
else{x=A.b([A.j(""+o.gv(e)+" booking(s) \xb7 commission "+A.aE(o.dz(e,0,new B.b6I())),p,p,p,p,C.a3,p,p,p)],y.p)
for(o=o.gO(e);o.p();){w=o.gF()
v=A.j(A.f(w.h(0,"client"))+" \xb7 "+A.f(w.h(0,"room"))+" \xb7 "+A.f(w.h(0,"ref")),p,p,p,p,p,p,p,p)
u=A.as(w.h(0,"booked_at"))
t=A.as(w.h(0,"check_in"))
s=A.as(w.h(0,"check_out"))
r=w.h(0,"total_nad")
q=A.aO("#,##0")
r=q.N(A.ac(r==null?0:r))
q=w.h(0,"invoice_no")
u=A.j("booked "+u+" \xb7 "+t+" \u2192 "+s+" \xb7 stay "+("N$ "+r)+" \xb7 "+A.f(q==null?"":q)+" "+A.f(w.h(0,"invoice_status")),p,p,p,p,p,p,p,p)
w=w.h(0,"commission")
t=A.aO("#,##0")
x.push(A.aK(!1,C.a1,!0,p,!0,p,p,p,!0,p,p,p,p,p,p,p,p,!1,p,p,p,p,p,u,p,v,p,A.j("N$ "+t.N(A.ac(w==null?0:w)),p,p,p,p,C.a3,p,p,p),p))}o=A.bb(x,p,C.aw,p,C.R,!1)}return o},
$S:80}
B.b6I.prototype={
$2(d,e){var x=e.h(0,"commission")
return d+A.aI(x==null?0:x)},
$S:47}
B.b75.prototype={
$0(){var x=0,w=A.o(y.v),v,u,t
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:u=A
x=3
return A.d(B.ar1(),$async$$0)
case 3:t=e
x=4
return A.d(B.a0z(),$async$$0)
case 4:v=new u.a_(t,e)
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:372}
B.b76.prototype={
$3(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="guesthouse",e="#,##0",d=a1.b
d=d==null?g:d.h(0,"default_pct")
x=L.u9(A.f(d==null?10:d))
if(x==null)x=10
d=this.a
w=J.d1(a1.a,new B.b7_(d))
v=A.O(w,w.$ti.i("A.E"))
u=C.i.dz(v,0,new B.b70())
w=y.p
t=A.ao(A.b([D.aby,D.ahn],w),C.B,C.t,C.u,0,g)
s=A.aW(A.aK(!1,g,g,g,!0,g,g,g,!0,g,D.G5,g,g,g,g,g,new B.b71(d,x),!1,g,g,g,g,g,D.c3Z,g,A.j("General rate: "+A.f(x)+"% per booking",g,g,g,g,g,g,g,g),g,g,g),g,g,g,g)
r=A.j(""+v.length+" guesthouse(s) \xb7 commission this month "+A.aE(u),g,g,g,g,C.aH,g,g,g)
q=A.bg(C.fc,g,g,g)
q=A.b([t,s,r,A.ap(g,C.N,!1,g,!0,C.D,g,A.ar(),g,g,g,g,g,g,2,A.aq(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.z("Find a guesthouse, owner or town"),g,g,g,g,g,g,g,g,g,!0,!0,!1,g,q,g,g,g,g,g,g,g,g,g,g,g,g),C.A,!0,g,!0,g,!1,g,C.P,g,g,g,g,g,g,g,g,g,1,g,g,!1,"\u2022",g,new B.b72(d),g,g,g,!1,g,g,!1,g,!0,g,C.J,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.I,g,C.O,g,g,g,g),C.S],w)
if(v.length===0)q.push(D.abf)
for(t=v.length,p=0;p<v.length;v.length===t||(0,A.G)(v),++p){o=v[p]
s=J.e(o.h(0,"blocked"),!0)?C.b4:g
r=A.f(o.h(0,f))
n=o.h(0,"town")
r=A.j(r+" \xb7 "+A.f(n==null?"":n),g,g,g,g,C.ez,g,g,g)
n=A.f(o.h(0,"owner_name"))
m=o.h(0,"owner_phone")
n=A.j(n+" \xb7 "+A.f(m==null?"":m),g,g,g,g,C.a9,g,g,g)
if(o.h(0,"fixed")!=null){m=o.h(0,"fixed")
l=A.aO(e)
m="N$ "+l.N(A.ac(m==null?0:m))+" per booking"}else m=A.f(o.h(0,"pct"))+"% per booking"
l=D.Sp.h(0,o.h(0,"source"))
k=o.h(0,"note")!=null?" \xb7 "+A.f(o.h(0,"note")):""
j=J.e(o.h(0,"source"),f)?C.W:C.bh
m=A.j(m+" \xb7 "+A.f(l)+k,g,g,g,g,new A.H(!0,j,g,g,g,g,g,C.br,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g)
l=A.f(o.h(0,"bookings_month"))
k=o.h(0,"commission_month")
j=A.aO(e)
k=j.N(A.ac(k==null?0:k))
j=o.h(0,"not_invoiced")
i=A.aO(e)
j=i.N(A.ac(j==null?0:j))
i=o.h(0,"outstanding")
h=A.aO(e)
i=h.N(A.ac(i==null?0:i))
h=J.e(o.h(0,"blocked"),!0)?" \xb7 BLOCKED":""
q.push(new A.c2(s,g,g,C.b2,new A.J(C.aw,A.P(A.b([r,n,C.b_,m,A.j("This month: "+l+" booking(s), "+("N$ "+k)+" \xb7 not invoiced yet "+("N$ "+j)+" \xb7 owner owes "+("N$ "+i)+h,g,g,g,g,g,g,g,g),new A.hf(C.ab,6,0,C.ad,A.b([A.dj(I.iV,D.c1R,new B.b73(d,o),g),A.dj(F.xb,D.cbh,new B.b74(d,o),g)],w),g)],w),C.X,C.t,C.u,0,C.y),g),g))}return A.bb(q,g,C.aK,g,C.R,!1)},
$S:923}
B.b7_.prototype={
$1(d){var x=this.a
return x.e.length===0||C.p.n((A.f(d.h(0,"guesthouse"))+" "+A.f(d.h(0,"owner_name"))+" "+A.f(d.h(0,"town"))).toLowerCase(),x.e)},
$S:3}
B.b70.prototype={
$2(d,e){var x=e.h(0,"commission_month")
return d+A.aI(x==null?0:x)},
$S:47}
B.b71.prototype={
$0(){return this.a.E9(this.b)},
$S:0}
B.b72.prototype={
$1(d){var x=this.a
return x.C(new B.b6Z(x,d))},
$S:11}
B.b6Z.prototype={
$0(){return this.a.e=C.p.ab(this.b).toLowerCase()},
$S:0}
B.b73.prototype={
$0(){return this.a.Ea(this.b)},
$S:0}
B.b74.prototype={
$0(){return this.a.aLd(this.b)},
$S:0}
B.b1A.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="status"
if(e==null)return D.Es
x=e.h(0,"outbox")
if(x==null)x=C.aL
w=A.aB(x,!0,y.P)
x=$.cW
v=(x==null?m:x.f)===!0
x=A.aW(A.aK(!1,m,m,m,!0,m,m,m,!0,m,D.aeu,m,m,m,m,m,m,!1,m,m,m,m,m,m,m,A.j(A.f(e.h(0,"push_people"))+" people get phone alerts ("+A.f(e.h(0,"push_devices"))+" devices)",m,m,m,m,m,m,m,m),m,m,m),m,m,m,m)
u=J.e(e.h(0,"email_enabled"),!0)
u=A.fP(m,m,v?new B.b1y(this.a,d,e):m,m,D.c7Q,D.c2c,u)
t=J.e(e.h(0,"whatsapp_enabled"),!0)
s=y.p
t=A.b([u,A.fP(m,m,v?new B.b1z(this.a,d,e):m,m,D.c3h,D.c4G,t)],s)
if(!v)t.push(D.bOW)
x=A.b([C.ze,x,A.aW(A.P(t,C.B,C.t,C.u,0,C.y),m,m,m,m),D.bXC],s)
u=w.length
if(u===0)x.push(D.c2x)
for(r=0;r<u;++r){q=w[r]
t=A.bg(J.e(q.h(0,"channel"),"email")?D.wL:C.dT,C.W,m,m)
s=q.h(0,"subject")
s=A.j(A.f(s==null?"":s),1,C.bk,m,m,m,m,m,m)
p=A.ci(q.h(0,"at"))
o=A.f(q.h(0,"to"))
n=q.h(0,"error")!=null?"\n"+A.f(q.h(0,"error")):""
n=A.j(p+" \xb7 to "+o+n,m,m,m,m,m,m,m,m)
o=D.Sc.h(0,q.h(0,l))
p=o==null?m:o.a
if(p==null)p=A.f(q.h(0,l))
o=D.Sc.h(0,q.h(0,l))
o=o==null?m:o.b
if(o==null)o=C.bh
x.push(A.aK(!1,C.a1,!0,m,!0,m,m,m,!0,m,t,m,m,m,m,m,m,!1,m,m,m,m,m,n,m,s,m,A.j(p,m,m,m,m,new A.H(!0,o,m,m,m,m,m,C.al,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m))}return A.bb(x,m,C.aK,m,C.R,!1)},
$S:104}
B.b1y.prototype={
$1(d){return this.alj(d)},
alj(d){var x=0,w=A.o(y.H),v=this,u
var $async$$1=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ag(v.b,new B.b1w(d,v.c),"Saved"),$async$$1)
case 2:if(f){u=v.a
u.C(new B.b1x(u))}return A.m(null,w)}})
return A.n($async$$1,w)},
$S:59}
B.b1w.prototype={
$0(){return B.bXl(this.a,J.e(this.b.h(0,"whatsapp_enabled"),!0))},
$S:1}
B.b1x.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.b1z.prototype={
$1(d){return this.ali(d)},
ali(d){var x=0,w=A.o(y.H),v=this,u
var $async$$1=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ag(v.b,new B.b1u(v.c,d),"Saved"),$async$$1)
case 2:if(f){u=v.a
u.C(new B.b1v(u))}return A.m(null,w)}})
return A.n($async$$1,w)},
$S:59}
B.b1u.prototype={
$0(){return B.bXl(J.e(this.a.h(0,"email_enabled"),!0),this.b)},
$S:1}
B.b1v.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.bBT.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="has_two_step"
if(e==null)return D.ab3
x=e.h(0,"team")
if(x==null)x=C.aL
w=A.aB(x,!0,y.P)
v=new A.ai(w,new B.bBQ(),A.ae(w).i("ai<1>")).gv(0)
u=A.bN(e.h(0,"required_from"))
x=u==null
t=x?C.aT:C.ak
s=x?C.x7:C.pv
s=A.bg(s,x?C.ax:C.U,m,m)
r=A.j(x?"Not required yet":"Required from "+A.as(u),m,m,m,m,C.a3,m,m,m)
q=y.p
t=A.b([A.aW(A.aK(!1,m,m,m,!0,m,m,m,!0,m,s,m,m,m,m,m,m,!1,m,m,m,m,m,A.j(v===0?"Everyone in the team has two-step login.":""+v+" team member(s) still without two-step login.",m,m,m,m,m,m,m,m),m,r,m,m,m),m,t,m,m)],q)
s=$.cW
if((s==null?m:s.f)===!0){s=this.a
q=A.b([A.cV(C.iS,D.c2Q,new B.bBR(s,d),m)],q)
if(!x)q.push(A.b0(D.c3P,m,m,new B.bBS(s,d),m,m))
t.push(A.bx(C.ab,q,C.ad,0,8))}t.push(D.bXy)
for(x=w.length,p=0;p<w.length;w.length===x||(0,A.G)(w),++p){o=w[p]
s=J.e(o.h(0,l),!0)?C.pv:D.acP
s=A.bg(s,J.e(o.h(0,l),!0)?C.U:C.a_,m,m)
r=A.f(o.h(0,"name"))
r=A.j(r+(J.e(o.h(0,"superadmin"),!0)?" (super admin)":""),m,m,m,m,m,m,m,m)
q=J.e(o.h(0,l),!0)?"On":"Not yet"
n=J.e(o.h(0,l),!0)?C.U:C.a_
t.push(A.aK(!1,C.a1,!0,m,!0,m,m,m,!0,m,s,m,m,m,m,m,m,!1,m,m,m,m,m,m,m,r,m,A.j(q,m,m,m,m,new A.H(!0,n,m,m,m,m,m,C.al,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),m))}return A.bb(t,m,C.aK,m,C.R,!1)},
$S:104}
B.bBQ.prototype={
$1(d){return!J.e(d.h(0,"has_two_step"),!0)},
$S:3}
B.bBR.prototype={
$0(){var x=0,w=A.o(y.H),v,u=this,t,s,r
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:t=u.b
s=new A.am(Date.now(),0,!1).df(6048e8)
x=3
return A.d(A.uc(t,new A.am(Date.now(),0,!1),null,s,new A.am(Date.now(),0,!1).df(31536e9)),$async$$0)
case 3:r=e
if(r==null||t.e==null){x=1
break}x=4
return A.d(A.ag(t,new B.bBO(r),"Saved. The team was told."),$async$$0)
case 4:if(e){t=u.a
t.C(new B.bBP(t))}case 1:return A.m(v,w)}})
return A.n($async$$0,w)},
$S:1}
B.bBO.prototype={
$0(){return B.bXn(this.a)},
$S:1}
B.bBP.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.bBS.prototype={
$0(){var x=0,w=A.o(y.H),v=this,u
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ag(v.b,new B.bBM(),"No longer required"),$async$$0)
case 2:if(e){u=v.a
u.C(new B.bBN(u))}return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.bBM.prototype={
$0(){return B.bXn(null)},
$S:1}
B.bBN.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.bJD.prototype={
$1(d){return new B.Cc(this.a,null)},
$S:z+11}
B.b00.prototype={
$0(){return this.a.d=new A.bL()},
$S:0}
B.b_U.prototype={
$1(d){var x=null,w=y.p,v=A.P(A.b([D.c0x,A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.a,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Reason"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x),A.ap(x,C.N,!1,x,!0,C.D,x,A.ar(),this.b,x,x,x,x,x,2,A.aq(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,A.z("Request / email reference"),!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x),C.A,!0,x,!0,x,!1,x,C.P,x,x,x,x,x,x,x,x,x,1,x,x,!1,"\u2022",x,x,x,x,x,!1,x,x,!1,x,!0,x,C.J,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.I,x,C.O,x,x,x,x)],w),C.B,C.t,C.a4,0,C.y)
return A.cg(A.b([A.b0(C.aX,x,x,new B.b_S(d),x,x),A.b1(D.caf,new B.b_T(d),x)],w),x,v,x,D.c5_)},
$S:7}
B.b_S.prototype={
$0(){A.K(this.a,!1).U(!1)
return null},
$S:0}
B.b_T.prototype={
$0(){A.K(this.a,!1).U(!0)
return null},
$S:0}
B.b_V.prototype={
$0(){var x,w=this.a.a.c.h(0,"id"),v=this.b.a.a,u=C.p.ab(this.c.a.a)
if(u.length===0)u=null
x=$.M().b
x===$&&A.a()
return x.Z("admin_authorize_bank_change",A.I(["p_place",w,"p_reason",v,"p_request_ref",u],y.N,y.z),y.H)},
$S:1}
B.b_Z.prototype={
$1(d){var x=null,w=this.a,v=w==null,u=A.j(v?"Add bank details":"Change bank details",x,x,x,x,x,x,x,x),t=A.du(A.P(this.b.agz(),C.B,C.t,C.a4,0,C.y),x,C.A,x,x,x,C.R),s=A.b([],y.p)
if(!v)s.push(A.b0(D.c3S,x,x,new B.b_W(d),x,A.la(x,x,x,x,x,x,x,x,x,C.a_,x,x,x,x,x,x,x,x,x,x)))
s.push(A.b0(C.aX,x,x,new B.b_X(d),x,x))
s.push(A.b1(C.ce,new B.b_Y(d,w),x))
return A.cg(s,x,t,x,u)},
$S:7}
B.b_W.prototype={
$0(){A.K(this.a,!1).U("remove")
return null},
$S:0}
B.b_X.prototype={
$0(){A.K(this.a,!1).U(null)
return null},
$S:0}
B.b_Y.prototype={
$0(){var x=this.b==null?"add":"edit"
A.K(this.a,!1).U(x)
return null},
$S:0}
B.b0_.prototype={
$0(){var x,w=this.a.h(0,"id"),v=this.c,u=v.a.a.a,t=v.b.a.a,s=v.c.a.a,r=v.d.a.a,q=v.e.a.a
v=v.f.a.a
x=$.M().b
x===$&&A.a()
return x.Z("admin_change_bank",A.I(["p_authorization",w,"p_action",this.b,"p_holder",u,"p_bank",t,"p_account",s,"p_branch",r,"p_type",q,"p_reference",v],y.N,y.z),y.H)},
$S:1}
B.b04.prototype={
$0(){return B.aqW(this.a.a.c.h(0,"id"))},
$S:63}
B.b05.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="authorized_at",j="reason",i="request_ref",h="account_last4_before",g="account_last4_after"
if(e==null)return D.ab4
x=y.h
w=x.a(e.h(0,"details"))
v=x.a(e.h(0,"authorization"))
x=e.h(0,"history")
if(x==null)x=C.aL
u=A.aB(x,!0,y.P)
x=this.a
t=y.p
s=A.b([A.j("Bank details \xb7 "+A.f(x.a.c.h(0,"name")),l,l,l,l,C.dr,l,l,l),C.S],t)
r=w==null
if(r)s.push(D.c4p)
else s.push(A.aW(new A.J(C.aw,A.aoE(w,l,!1),l),l,l,l,l))
s.push(C.S)
if(v==null)s.push(A.ca(D.afL,D.c8F,x.gavk(),l))
else{q=A.ci(v.h(0,k))
p=v.h(0,"authorized_by_name")
q=A.j("Authorized "+q+" by "+A.f(p==null?"":p),l,l,l,l,C.a3,l,l,l)
p=A.f(v.h(0,j))
o=v.h(0,i)!=null?" \xb7 ref "+A.f(v.h(0,i)):""
o=A.j("Reason: "+p+o,l,l,l,l,l,l,l,l)
s.push(A.aW(new A.J(C.aw,A.P(A.b([q,o,C.S,A.bx(C.ab,A.b([A.cV(I.iV,A.j(r?"Step 2: Add":"Step 2: Edit or remove",l,l,l,l,l,l,l,l),new B.b02(x,v,w),l),A.b0(D.c2v,l,l,new B.b03(x,this.b,v),l,l)],t),C.ad,0,8)],t),C.X,C.t,C.u,0,C.y),l),l,C.aT,l,l))}s.push(D.bXz)
x=u.length
if(x===0)s.push(E.Zt)
for(n=0;n<x;++n){m=u[n]
t=D.bmu.h(0,m.h(0,"action"))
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
r.push("account "+q+" \u2192 "+A.f(p==null?"-":p))}s.push(A.aK(!1,C.a1,!0,l,!0,l,l,l,!0,l,l,l,l,l,l,l,l,!1,l,l,l,l,l,A.j(C.i.aK(r," \xb7 "),l,l,l,l,l,l,l,l),l,t,l,l,l))}return A.bb(s,l,C.J,l,C.R,!1)},
$S:104}
B.b02.prototype={
$0(){return this.a.y0(this.b,this.c)},
$S:0}
B.b03.prototype={
$0(){var x=0,w=A.o(y.H),v=this
var $async$$0=A.k(function(d,e){if(d===1)return A.l(e,w)
for(;;)switch(x){case 0:x=2
return A.d(A.ag(v.b,new B.b01(v.c),"Authorization cancelled"),$async$$0)
case 2:if(e)v.a.Rz()
return A.m(null,w)}})
return A.n($async$$0,w)},
$S:1}
B.b01.prototype={
$0(){var x=this.a.h(0,"id"),w=$.M().b
w===$&&A.a()
return w.Z("admin_cancel_bank_authorization",A.I(["p_authorization",x],y.N,y.z),y.H)},
$S:1};(function installTearOffs(){var x=a._instance_0u,w=a._static_0
x(B.VT.prototype,"gaQ8","aQ9",4)
x(B.WC.prototype,"gaul","IE",2)
x(B.Tw.prototype,"gauN","nC",4)
x(B.Wg.prototype,"gaBk","CU",2)
x(B.Tv.prototype,"gavk","Cf",2)
w(B,"coW","arf",0)
w(B,"coT","ar8",0)
w(B,"cp4","asD",0)
w(B,"coV","arb",12)
w(B,"coU","ar9",0)})();(function inheritance(){var x=a.inheritMany
x(A.a5,[B.a29,B.mb,B.Fa,B.ahO,B.n9,B.xZ,B.ach,B.akK,B.h3,B.uj,B.Ip,B.y_,B.xp])
x(A.W,[B.NT,B.OO,B.WK,B.WB,B.C1,B.KX,B.NW,B.NY,B.yL,B.T6,B.Pc,B.Pd,B.Rt,B.Mn,B.y0,B.BQ,B.Cc])
x(A.Y,[B.afN,B.VT,B.ahZ,B.WC,B.amg,B.Tw,B.afO,B.afS,B.adx,B.amR,B.Wg,B.ahj,B.akr,B.ady,B.acj,B.alM,B.Tv])
x(A.jl,[B.bdA,B.bdz,B.bdy,B.bdQ,B.bdJ,B.bdG,B.bdF,B.bdE,B.bdD,B.bdC,B.aCM,B.aCL,B.aCK,B.bnK,B.bnB,B.bnt,B.bns,B.bnC,B.bnD,B.bnE,B.bnF,B.bnG,B.bnH,B.bnI,B.bnJ,B.bnx,B.bny,B.bnz,B.bnA,B.bO1,B.bO0,B.bO4,B.bO7,B.bgw,B.bgx,B.bgz,B.bqo,B.bqk,B.bql,B.bqn,B.bqc,B.bqd,B.bqf,B.bqg,B.bqh,B.bqj,B.bqw,B.bqE,B.bqH,B.bqI,B.bqu,B.bqv,B.bqx,B.bqy,B.bqq,B.bqz,B.bqp,B.bqA,B.bqB,B.bqC,B.bqD,B.boE,B.boJ,B.boL,B.boI,B.boG,B.boH,B.boF,B.aq5,B.aq3,B.bxX,B.bxY,B.bxZ,B.by_,B.by0,B.aq9,B.aq8,B.aq7,B.bDz,B.bDC,B.bDD,B.bDE,B.b0h,B.b0q,B.b0m,B.b0n,B.b0p,B.b0y,B.b0A,B.b0B,B.b0E,B.b0r,B.b0t,B.b0u,B.b0x,B.b08,B.b09,B.b06,B.b07,B.b0c,B.b0i,B.b0j,B.b0l,B.b0d,B.b1f,B.b0M,B.b0X,B.b17,B.b19,B.b1a,B.b1b,B.b1c,B.b1d,B.b1e,B.b0N,B.b0O,B.b0P,B.b0Q,B.b0R,B.b0S,B.b0T,B.b0U,B.b0V,B.b0W,B.b0Y,B.b0Z,B.b1_,B.b10,B.b11,B.b0F,B.b18,B.b14,B.b15,B.b16,B.bNc,B.bNe,B.bNf,B.bNi,B.bOY,B.bOZ,B.bP_,B.bP0,B.bP1,B.bP2,B.bP3,B.bIa,B.bI8,B.bI9,B.bHa,B.bHc,B.bHd,B.bHg,B.bH4,B.bH5,B.bH7,B.bKL,B.bKN,B.bKO,B.bKS,B.bO9,B.bOa,B.bOb,B.bOc,B.be_,B.bdW,B.bdY,B.bdZ,B.beb,B.bec,B.bed,B.bee,B.beh,B.bei,B.b6G,B.b6C,B.b6D,B.b6A,B.b6E,B.b6z,B.bFw,B.bFx,B.bFy,B.bFz,B.bFA,B.bFC,B.bFL,B.bFN,B.bFH,B.bFI,B.bFJ,B.bFK,B.bFD,B.bFE,B.bFG,B.blP,B.blQ,B.blF,B.blG,B.blI,B.blJ,B.blK,B.blL,B.blM,B.blB,B.blC,B.blE,B.bmc,B.blX,B.blY,B.blZ,B.bm4,B.bm5,B.bma,B.bmb,B.blR,B.blS,B.blW,B.bm_,B.blU,B.bm0,B.blT,B.bmi,B.bme,B.bmf,B.bmh,B.bmj,B.bmk,B.bmm,B.bmn,B.bmo,B.bmp,B.bxw,B.bxr,B.bxs,B.bxu,B.bxv,B.b6M,B.b6N,B.b6O,B.b6Q,B.b6R,B.b6T,B.b6U,B.b6V,B.b6Y,B.b6J,B.b75,B.b71,B.b6Z,B.b73,B.b74,B.b1w,B.b1x,B.b1u,B.b1v,B.bBR,B.bBO,B.bBP,B.bBS,B.bBM,B.bBN,B.b00,B.b_S,B.b_T,B.b_V,B.b_W,B.b_X,B.b_Y,B.b0_,B.b04,B.b02,B.b03,B.b01])
x(A.h7,[B.bdR,B.bdH,B.bdI,B.bdS,B.bdK,B.bdL,B.bdM,B.bdN,B.bdO,B.bdB,B.aCN,B.bnL,B.bnM,B.bnv,B.bnn,B.bno,B.bnr,B.bnq,B.bnp,B.bO6,B.bO2,B.bO3,B.bO8,B.bgD,B.bgy,B.bgB,B.bqm,B.bqe,B.bqi,B.bqF,B.bqG,B.bqJ,B.bqs,B.bqr,B.boK,B.boM,B.aq6,B.aq4,B.bxW,B.bxV,B.bxU,B.aqa,B.bDB,B.bDA,B.bDF,B.b0o,B.b0D,B.b0z,B.b0w,B.b0s,B.b0a,B.b0b,B.b0k,B.b0f,B.b0g,B.b1g,B.b0K,B.b0L,B.b0J,B.b0I,B.b0H,B.b0G,B.b12,B.b13,B.bNh,B.bNd,B.bP4,B.bIb,B.bHf,B.bHb,B.bH6,B.bKQ,B.bKR,B.bKM,B.bOd,B.be0,B.bdX,B.bdV,B.bea,B.bef,B.beg,B.b6H,B.aqe,B.aqb,B.aqc,B.aqd,B.bFB,B.bFM,B.bFO,B.bFF,B.blH,B.blN,B.blO,B.blD,B.bm2,B.bm3,B.bmd,B.bm6,B.bm7,B.bm8,B.bm9,B.blV,B.bmg,B.bml,B.bmq,B.bxy,B.bxt,B.bxx,B.b6P,B.b6X,B.b6S,B.b6L,B.b6K,B.b76,B.b7_,B.b72,B.b1A,B.b1y,B.b1z,B.bBT,B.bBQ,B.bJD,B.b_U,B.b_Z,B.b05])
x(A.k7,[B.bdP,B.bnu,B.bnw,B.bO5,B.bgA,B.bgC,B.bqt,B.b1h,B.b0C,B.b0v,B.b0e,B.bNg,B.bHe,B.bKP,B.b6B,B.b6F,B.bm1,B.b6W,B.b6I,B.b70])})()
A.kz(b.typeUniverse,JSON.parse('{"a29":{"a5":[],"i":[]},"NT":{"W":[],"i":[]},"Fa":{"a5":[],"i":[]},"afN":{"Y":["NT"]},"mb":{"a5":[],"i":[]},"OO":{"W":[],"i":[]},"WK":{"W":[],"i":[]},"WB":{"W":[],"i":[]},"uj":{"a5":[],"i":[]},"C1":{"W":[],"i":[]},"KX":{"W":[],"i":[]},"ahO":{"a5":[],"i":[]},"VT":{"Y":["OO"]},"ahZ":{"Y":["WK"]},"n9":{"a5":[],"i":[]},"WC":{"Y":["WB"]},"xZ":{"a5":[],"i":[]},"ach":{"a5":[],"i":[]},"akK":{"a5":[],"i":[]},"h3":{"a5":[],"i":[]},"amg":{"Y":["C1"]},"Tw":{"Y":["KX"]},"Ip":{"a5":[],"i":[]},"NW":{"W":[],"i":[]},"NY":{"W":[],"i":[]},"afO":{"Y":["NW"]},"afS":{"Y":["NY"]},"yL":{"W":[],"i":[]},"y_":{"a5":[],"i":[]},"T6":{"W":[],"i":[]},"adx":{"Y":["yL"]},"amR":{"Y":["T6"]},"Pc":{"W":[],"i":[]},"Pd":{"W":[],"i":[]},"Rt":{"W":[],"i":[]},"Mn":{"W":[],"i":[]},"Wg":{"Y":["Pc"]},"xp":{"a5":[],"i":[]},"ahj":{"Y":["Pd"]},"akr":{"Y":["Rt"]},"ady":{"Y":["Mn"]},"y0":{"W":[],"i":[]},"BQ":{"W":[],"i":[]},"acj":{"Y":["y0"]},"alM":{"Y":["BQ"]},"Cc":{"W":[],"i":[]},"Tv":{"Y":["Cc"]}}'))
var y=(function rtii(){var x=A.a9
return{M:x("e2<L>"),l:x("c<h,h>"),k:x("am"),T:x("hO<am>"),O:x("uT<h?>"),r:x("eK<h>"),c:x("eK<x>"),d:x("eK<h?>"),n:x("fq<C<@>>"),_:x("fq<u<h,@>?>"),R:x("A<@>"),I:x("F<eK<x>>"),b:x("F<eK<h?>>"),Y:x("F<hR>"),o:x("F<hT>"),K:x("F<C<a2?>>"),t:x("F<u<h,@>>"),L:x("F<+(h,h)>"),B:x("F<+(a1,h,i)>"),s:x("F<h>"),p:x("F<i>"),q:x("F<u<h,@>?>"),D:x("C<u<h,@>>"),j:x("C<@>"),w:x("bj<C<u<h,@>>>"),V:x("bj<+(C<u<h,@>>,u<h,@>?)>"),g:x("bj<+(u<h,@>?,C<u<h,@>>)>"),Z:x("bj<+(u<h,@>?,C<u<h,@>>,C<u<h,@>>)>"),e:x("bj<+(u<h,@>?,u<h,@>?,u<h,@>?)>"),Q:x("bj<+(u<h,@>?,C<u<h,@>>,C<u<h,@>>,C<u<h,@>>,u<h,@>?)>"),W:x("bj<u<h,@>?>"),P:x("u<h,@>"),f:x("u<@,@>"),m:x("iE"),v:x("+(C<u<h,@>>,u<h,@>?)"),i:x("+(u<h,@>?,C<u<h,@>>)"),C:x("+(u<h,@>?,C<u<h,@>>,C<u<h,@>>)"),A:x("+(u<h,@>?,u<h,@>?,u<h,@>?)"),F:x("+(u<h,@>?,C<u<h,@>>,C<u<h,@>>,C<u<h,@>>,u<h,@>?)"),N:x("h"),E:x("ad"),a:x("dk<x>"),G:x("ds<u<h,@>>"),x:x("c1<X?>"),U:x("K3"),y:x("L"),z:x("@"),S:x("x"),h:x("u<h,@>?"),X:x("a2?"),u:x("h?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.a1y=new B.uj("owner","Owners",null)
D.a1z=new B.uj("staff","Receptionists",null)
D.a1A=new B.uj("traveller","Guests",null)
D.a1C=new B.y_("none",null)
D.a1D=new B.y_(null,null)
D.a1G=new B.y0(null)
D.a3_=new A.cw(null,null,null,null,null,null,C.aV)
D.agb=new A.a6(C.pn,null,C.aJ,null,null)
D.c2G=new A.p("Privacy",null,null,null,null,null)
D.chg=new A.n1("The NamCheckin team sees NamCheckin's own income and basic account details. Owners' income and guests' bookings stay private to each guesthouse.",null,null,null,null,null,null,null,null,null,null)
D.aig=new A.kX(D.agb,D.c2G,D.chg,null,null,null,null,null,null,null,!0,null,null,null,!1,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.a5g=new A.c2(null,null,null,null,D.aig,null)
D.c5n=new A.p("Only blocked owners",null,null,null,null,null)
D.a5M=new B.a29(null)
D.a6s=new A.X(1,0.8352941176470589,0.8549019607843137,0.8392156862745098,C.Q)
D.a7_=new A.X(1,0.9450980392156862,0.9529411764705882,0.9450980392156862,C.Q)
D.a7f=new B.yL(null)
D.a9w=new A.ab(0,14,0,0)
D.a9K=new A.ab(12,0,12,12)
D.a9L=new A.ab(12,0,6,0)
D.aaq=new A.ab(4,0,4,8)
D.aas=new A.ab(6,0,6,0)
D.aaE=new A.cq(C.dU,"No payments in the last 90 days.",null,null)
D.aaF=new A.cq(C.ep,"No invoices here.",null,null)
D.aaM=new A.cq(C.hR,"No help requests here.",null,null)
D.Fc=new A.a1(57508,"MaterialIcons",!1)
D.aaP=new A.cq(D.Fc,"No guesthouses here.",null,null)
D.aaQ=new A.cq(E.Fj,"Nobody here.",null,null)
D.aaR=new A.cq(C.fc,"Nothing to check.",null,null)
D.Es=new A.cq(C.ec,"You need the Security right.",null,null)
D.ab1=new A.cq(C.ec,"You need the Subscriptions & commission right for NamCheckin Billing.",null,null)
D.ab3=new A.cq(C.ec,"Only the NamCheckin team can see this (after the database update).",null,null)
D.ab4=new A.cq(C.ec,"You need the Bank details right.",null,null)
D.ab5=new A.cq(C.pa,"No chats yet.",null,null)
D.ab6=new A.cq(C.ep,"No bookings through NamCheckin yet.",null,null)
D.ab8=new A.cq(F.ks,"No commission this month. Commission starts after a guesthouse accepts a commission agreement.",null,null)
D.abb=new A.cq(C.ec,"Only NamCheckin admins can see this.",null,null)
D.abf=new A.cq(C.dA,"No commission guesthouses yet.",null,null)
D.abi=new A.cq(C.kl,"No NamCheckin bookings in this period.",null,null)
D.c3a=new A.p("Report per guesthouse",C.cK,null,null,null,null)
D.abu=new A.cH(1,C.aU,D.c3a,null)
D.c3o=new A.p("Guests who left without paying",C.bM,null,null,null,null)
D.abv=new A.cH(1,C.aU,D.c3o,null)
D.c18=new A.p("NamCheckin bank account (owners pay here)",C.bM,null,null,null,null)
D.abw=new A.cH(1,C.aU,D.c18,null)
D.c3Q=new A.p("Walk-ins of guests who first found the guesthouse in NamCheckin (last 60 days)",C.a3,null,null,null,null)
D.abx=new A.cH(1,C.aU,D.c3Q,null)
D.cax=new A.p("Commission guesthouses",C.cK,null,null,null,null)
D.aby=new A.cH(1,C.aU,D.cax,null)
D.c5F=new A.p("NamCheckin Billing: money owners owe NamCheckin",C.cK,null,null,null,null)
D.abz=new A.cH(1,C.aU,D.c5F,null)
D.ca1=new A.p("People using NamCheckin",C.ei,null,null,null,null)
D.abA=new A.cH(1,C.aU,D.ca1,null)
D.c1P=new A.p("How subscriptions work",C.aH,null,null,null,null)
D.ca0=new A.p("The month the account opens is free. The next month is used and paid on its last day. Not paid = blocked on the 1st. Proof sent = open 72 hours while you check. Confirmed = open to the end of the next month. Owners on a commission agreement are on the Commission list and are never blocked automatically.",C.a9,null,null,null,null)
D.aB0=x([D.ca0,C.S],y.p)
D.abF=new A.EX(null,D.c1P,null,D.aB0,C.a1,null,null,null,null)
D.acp=new A.a1(57424,"MaterialIcons",!1)
D.F8=new A.a1(57442,"MaterialIcons",!1)
D.wL=new A.a1(57898,"MaterialIcons",!1)
D.acP=new A.a1(58075,"MaterialIcons",!1)
D.adI=new A.a1(59083,"MaterialIcons",!1)
D.adV=new A.a6(D.F8,null,C.W,null,null)
D.x9=new A.a6(C.iN,null,C.W,null,null)
D.ae2=new A.a6(C.dA,18,null,null,null)
D.ae6=new A.a6(C.wV,null,C.ax,null,null)
D.G0=new A.a6(E.wG,null,null,null,null)
D.aeu=new A.a6(C.m6,null,C.W,null,null)
D.aey=new A.a6(G.pj,null,null,null,null)
D.aez=new A.a6(C.ko,40,C.U,null,null)
D.acG=new A.a1(57791,"MaterialIcons",!1)
D.aeB=new A.a6(D.acG,18,null,null,null)
D.G5=new A.a6(F.ks,null,C.W,null,null)
D.aeT=new A.a6(G.pj,18,null,null,null)
D.adS=new A.a1(984374,"MaterialIcons",!1)
D.aeZ=new A.a6(D.adS,null,C.W,null,null)
D.af0=new A.a6(F.ks,null,C.U,null,null)
D.afj=new A.a6(C.kn,18,null,null,null)
D.afl=new A.a6(C.iO,null,C.aJ,null,null)
D.afv=new A.a6(C.pm,null,C.a_,null,null)
D.afy=new A.a6(E.FU,null,C.ax,null,null)
D.afL=new A.a6(C.pv,null,null,null,null)
D.afS=new A.a6(C.pf,null,C.W,null,null)
D.afW=new A.a6(E.wJ,12,C.hI,null,null)
D.ag4=new A.a6(C.ec,null,C.a_,null,null)
D.ag5=new A.a6(C.pc,null,C.a_,null,null)
D.ag9=new A.a6(C.ko,null,C.U,null,null)
D.agw=new A.a6(C.wX,null,C.W,null,null)
D.Gs=new A.a6(C.FJ,null,C.W,null,null)
D.agz=new A.a6(D.wL,null,null,null,null)
D.agN=new A.a6(G.m3,null,null,null,null)
D.acu=new A.a1(57487,"MaterialIcons",!1)
D.agR=new A.a6(D.acu,null,null,null,null)
D.ahe=new A.hx("NamCheckin bank account",'The account where owners pay NamCheckin. Only the super admin and admins with the "NamCheckin bank details" right can change it. Every admin is told of a change, and owners see it only after 24 hours. If a change looks wrong, any admin can revoke it in those 24 hours.',null)
D.ahh=new A.hx("Report per guesthouse","Booked: guests who booked with NamCheckin in this period.\nStayed: reception booked the guest in.\nPaid: the stay is paid in full.\nCommission earned: the guest stayed and the guesthouse received the money.\nExpected: what you will earn if the guests who booked come and pay.\nTo invoice: earned, not on an invoice yet. An invoice is made when the guest has left.\n\nMonthly clients pay the agreed amount and no commission. Their money and guest names are private, so you see only numbers.",null)
D.ahn=new A.hx("Commission guesthouses","Guesthouses that pay NamCheckin a commission for each booking made in the app, instead of a monthly fee. They are never blocked automatically: only by hand in NamCheckin Billing when an invoice is not paid. Each guesthouse can have its own rate; if not, the general rate is used.",null)
D.ahs=new A.hx("Bypass check","A walk-in is flagged when its phone number belongs to a NamCheckin guest who, in the 30 days before, looked at that guesthouse, chatted with it, or made an app booking that was not paid. It may be a guest who came through NamCheckin but was recorded as a walk-in. Check it (call the owner or the guest), then you can add the commission. The owner is told and can answer in the help desk.",null)
D.aht=new A.hx("Unpaid guests","When a guest leaves and the guesthouse portal shows money still owed, the guest is told at once to pay within 30 days. NamCheckin reminds them on day 7, 20 and 28 (you can also call, WhatsApp or SMS them here). After 30 days they go on the unpaid list: every guesthouse is warned when that phone number books. When the guesthouse records the payment, the guest comes off the list automatically.",null)
D.bTP=new A.a_("pending","To approve")
D.bUv=new A.a_("approved","Approved")
D.bUT=new A.a_("hidden","Hidden")
D.bUD=new A.a_("draft","Unfinished")
D.aiC=x([D.bTP,D.bUv,D.bUT,D.bUD,C.l_],y.L)
D.bWI=new A.eg(["traveller","Travellers",C.wY,C.h8])
D.bWt=new A.eg(["owner","Owners",C.dA,C.W])
D.bWP=new A.eg(["manager","Managers",G.Fz,F.ve])
D.bWA=new A.eg(["employee","Employees",C.fF,C.op])
D.Mc=x([D.bWI,D.bWt,D.bWP,D.bWA],A.a9("F<+(h,h,a1,X)>"))
D.bTq=new A.a_("all","All clients")
D.bUA=new A.a_("commission","Commission")
D.bVh=new A.a_("subscription","Monthly")
D.bUg=new A.a_("none","No agreement")
D.b07=x([D.bTq,D.bUA,D.bVh,D.bUg],y.L)
D.bTw=new A.a_("unpaid","Not paid")
D.bV8=new A.a_("overdue","Overdue")
D.Xy=new A.a_("paid","Paid")
D.b0c=x([D.bTw,D.bV8,D.Xy,C.l_],y.L)
D.bUl=new A.a_("booked","By booking day")
D.bU3=new A.a_("arrival","By arrival day")
D.b17=x([D.bUl,D.bU3],y.L)
D.bU7=new A.a_("open","To pay")
D.bTQ=new A.a_("listed","On the unpaid list")
D.b1A=x([D.bU7,D.bTQ,D.Xy,C.l_],y.L)
D.bTT=new A.a_("due","To pay this month")
D.bU1=new A.a_("waiting","Proof to check")
D.bVa=new A.a_("paused","Blocked")
D.bTz=new A.a_("trial","Free month")
D.bVb=new A.a_("paying","Paying")
D.bUP=new A.a_("to_agree","Agreement waiting")
D.bVu=new A.a_("extended","Trial extended")
D.b25=x([C.l_,D.bTT,D.bU1,D.bVa,D.bTz,D.bVb,D.bUP,D.bVu],y.L)
D.ahv=new A.hx("Agreements","Each owner chooses one agreement with NamCheckin: a monthly subscription, or commission per booking made through NamCheckin. Until one side proposes and the other accepts, there is NO commission and no fee yet (free month).",null)
D.b28=x([D.ahv],y.p)
D.bVk=new A.a_("today","Today")
D.bVz=new A.a_("last_week","Last week")
D.bV2=new A.a_("last_month","Last month")
D.b2m=x([D.bVk,E.Xs,D.bVz,E.zt,D.bV2],y.L)
D.c1r=new A.p("% of booking",null,null,null,null,null)
D.a3G=new A.e2(!1,null,D.c1r,y.M)
D.c7M=new A.p("N$ per booking",null,null,null,null,null)
D.a3I=new A.e2(!0,null,D.c7M,y.M)
D.b4O=x([D.a3G,D.a3I],A.a9("F<e2<L>>"))
D.bk6=new A.cc("support_tickets",null,null)
D.b69=x([D.bk6],A.a9("F<cc>"))
D.ahp=new A.hx("Two-step login for the team","Team accounts can see money, bank details and people. With two-step login, a stolen password is not enough. Choose a date: from that day, team functions only work for team members who use two-step login. Give everyone time to turn it on first (Me \u2192 Two-step login).",null)
D.b8U=x([D.ahp],y.p)
D.ahu=new A.hx("Commission",'Only guesthouses that ACCEPTED a commission agreement pay commission, and only on bookings made through NamCheckin after the agreement. Commission is due when the client paid, or stayed even without paying everything (then "client still owes" shows). Guesthouses on a monthly subscription, or without an agreement, pay no commission.',null)
D.b9E=x([D.ahu],y.p)
D.c5Q=new A.p("Traveller",null,null,null,null,null)
D.a8I=new A.eK("traveller",D.c5Q,C.cG,null,y.r)
D.c8O=new A.p("Owner",null,null,null,null,null)
D.a8H=new A.eK("owner",D.c8O,C.cG,null,y.r)
D.c5N=new A.p("Receptionist",null,null,null,null,null)
D.a8J=new A.eK("staff",D.c5N,C.cG,null,y.r)
D.bca=x([D.a8I,D.a8H,D.a8J],A.a9("F<eK<h>>"))
D.aho=new A.hx("Owed to NamCheckin",'Every booking made through NamCheckin at this guesthouse, and the commission on each. "Not invoiced yet" will go on the next monthly invoice.',null)
D.bdn=x([D.aho],y.p)
D.ahk=new A.hx("Alerts, email and WhatsApp",'Phone alerts pop up even when NamCheckin is closed, for everyone who turns them on. Email and WhatsApp send copies of important alerts (security, invoices, payments, new bookings). They work after the email and WhatsApp accounts are connected; until then messages show "Not set up" and nothing is pretended.',null)
D.bff=x([D.ahk],y.p)
D.bi_=x([E.Xx,E.Xu,E.Xw],y.L)
D.bTl=new A.a_(0,"Invoices")
D.bU_=new A.a_(1,"Bookings via NamCheckin")
D.bTs=new A.a_(2,"Chats")
D.bUd=new A.a_(3,"Payments & references")
D.bUs=new A.a_(4,"NamCheckin bank")
D.bUj=new A.a_(5,"Bypass check")
D.bU5=new A.a_(6,"Unpaid guests")
D.biT=x([D.bTl,D.bU_,D.bTs,D.bUd,D.bUs,D.bUj,D.bU5],A.a9("F<+(x,h)>"))
D.bV6=new A.a_("admin","NamCheckin team")
D.bV9=new A.a_("owner","Owners")
D.bVg=new A.a_("staff","Receptionists")
D.bVl=new A.a_("traveller","Guests")
D.bjB=x([D.bV6,D.bV9,D.bVg,D.bVl],y.L)
D.bk7=new B.OO(null)
D.bNq={now:0,today:1,week:2,total:3}
D.bml=new A.c(D.bNq,["Online now","Today","7 days","All accounts"],y.l)
D.bMm={all:0,trial:1,extended:2,commission:3,subscription:4,to_agree:5,paying:6,paused:7,due:8,waiting:9}
D.bmm=new A.c(D.bMm,["All subscription owners (and not decided yet)","In free month","Free trial extended","On commission","On monthly subscription","Agreement waiting","Paying","Blocked (not paid)","To pay this month","Proof sent, to check"],y.l)
D.bNb={submitted:0,authorized:1,added:2,edited:3,removed:4,authorization_cancelled:5}
D.bmu=new A.c(D.bNb,["Submitted by the guesthouse","Change authorized","Added by NamCheckin Billing","Changed by NamCheckin Billing","Removed by NamCheckin Billing","Authorization cancelled"],y.l)
D.bN1={sent:0,queued:1,not_configured:2,no_address:3,failed:4}
D.bmz=new A.c(D.bN1,["sent","waiting to send","NOT SENT: not set up yet","not sent: no address","FAILED"],y.l)
D.bmE=new A.cI([null,"Everything","places","Guesthouses","rooms","Rooms","profiles","Accounts","place_staff","Receptionists","shifts","Shifts","bookings","Bookings","owner_subscriptions","Subscriptions","subscription_payments","Subscription payments","support_tickets","Help requests","app_settings","Settings","towns","Towns"],A.a9("cI<h?,h>"))
D.bMF={sent:0,queued:1,sending:2,failed:3,not_configured:4}
D.bVc=new A.a_("Sent",C.U)
D.bUy=new A.a_("Waiting",C.ax)
D.bTy=new A.a_("Sending",C.ax)
D.bUr=new A.a_("Failed",C.a_)
D.bTE=new A.a_("Not set up",C.a_)
D.Sc=new A.c(D.bMF,[D.bVc,D.bUy,D.bTy,D.bUr,D.bTE],A.a9("c<h,+(h,X)>"))
D.bNc={full:0,places:1,subscriptions:2,bank:3,namstay_bank:4,security:5,people:6,helpdesk:7,revenue:8,towns:9}
D.Sh=new A.c(D.bNc,["FULL RIGHTS: all the work below except bank details (cannot delete admins or change team rights; can reset an admin's password)","Guesthouses (register, edit, approve, delete)","NamCheckin Billing: subscriptions, commission invoices, block / unblock","Bank details of guesthouses (authorize and change) \u2014 not included in full rights","NamCheckin's own bank details (where owners pay) \u2014 not included in full rights","Security (locked accounts, failed logins, unlock)","People (edit and delete accounts)","Help desk (password reset codes)","NamCheckin income","Town information"],y.l)
D.bNw={insert:0,update:1,delete:2}
D.Sj=new A.c(D.bNw,["added","changed","deleted"],y.l)
D.bMn={subscription:0,commission:1,none:2}
D.yQ=new A.c(D.bMn,["Monthly subscription","Commission","No agreement yet"],y.l)
D.bMo={guesthouse:0,owner:1,general:2}
D.Sp=new A.c(D.bMo,["own rate","owner agreement","general rate"],y.l)
D.bMa=new B.Pd(null)
D.c3U=new A.p("Nobody here.",C.a9,null,null,null,null)
D.bOS=new A.J(C.aK,D.c3U,null)
D.aah=new A.ab(24,8,24,0)
D.c2C=new A.p("Invoices are also made automatically on the 1st of each month for the month before. Bookings already on an invoice are never charged twice.",C.at,null,null,null,null)
D.bOV=new A.J(D.aah,D.c2C,null)
D.c2Y=new A.p("Only the super admin can switch these.",C.a9,null,null,null,null)
D.bOW=new A.J(C.cU,D.c2Y,null)
D.bRP=new A.br("Blocked",C.a_,C.b4,null)
D.bS9=new A.br("Commission added",C.U,C.ak,null)
D.bSc=new A.br("Void",C.aJ,C.e7,null)
D.bSf=new A.br("Active",C.U,C.ak,null)
D.bSi=new A.br("Free month",C.U,C.ak,null)
D.bSj=new A.br("Not paid",C.a_,C.b4,null)
D.bSn=new A.br("Closed",C.a_,C.b4,null)
D.bSo=new A.br("Open 72 h \xb7 checking",C.ax,C.aT,null)
D.clX=new B.WK(null)
D.bVH=new A.bq(C.dA,"Guesthouses",D.clX)
D.acc=new B.NT(null)
D.bVM=new A.bq(D.Fc,"Reports",D.acc)
D.ads=new A.a1(58751,"MaterialIcons",!1)
D.cma=new B.akK(null)
D.bVR=new A.bq(D.ads,"Settings",D.cma)
D.a1x=new B.KX(null)
D.bVT=new A.bq(C.pw,"Subscriptions",D.a1x)
D.bM8=new B.Pc(null)
D.bVU=new A.bq(C.dU,"NamCheckin Billing",D.bM8)
D.ace=new B.NY(null)
D.bVZ=new A.bq(P.hi,"History",D.ace)
D.clU=new B.ahO(null)
D.bW1=new A.bq(C.Fn,"Overview",D.clU)
D.a7g=new B.Mn(null)
D.bW5=new A.bq(F.ks,"Commission",D.a7g)
D.bXS=new B.Rt(null)
D.bW6=new A.bq(C.x5,"Security",D.bXS)
D.clV=new B.WB(null)
D.bW9=new A.bq(C.pk,"People",D.clV)
D.acd=new B.NW(null)
D.bWl=new A.bq(C.hR,"Help desk",D.acd)
D.bXn=new A.c7("Changes (kept forever)",null,null)
D.bXu=new A.c7("Owners on monthly subscription",null,null)
D.bXy=new A.c7("Team",null,null)
D.bXz=new A.c7("Protected history",null,null)
D.bXC=new A.c7("Last messages",null,null)
D.bXF=new A.c7("Block / unblock history",null,null)
D.bXK=new A.c7("To check",null,null)
D.Aa=new A.N(0,38)
D.c_6=new A.N(0,42)
D.c_x=new A.N(70,36)
D.cfg=new A.H(!0,C.a_,null,null,null,null,15,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.c0p=new A.p("Turn on two-step login",D.cfg,null,null,null,null)
D.c0x=new A.p("Only after you checked the request is really from the owner (official email and a call back to the registered number). Authorizing does not change anything yet.",C.da,null,null,null,null)
D.c0C=new A.p("Email",null,null,null,null,null)
D.c0M=new A.p("Add a team member",null,null,null,null,null)
D.Zv=new A.p("Unblock",null,null,null,null,null)
D.c10=new A.p("Every payment to NamCheckin, with the bank or proof reference used to trace it. A payment cannot be confirmed without a reference.",C.at,null,null,null,null)
D.c12=new A.p("Push the update to everyone",null,null,null,null,null)
D.c14=new A.p("Unlock this account?",null,null,null,null,null)
D.c1b=new A.p("Remove own rate",null,null,null,null,null)
D.c1s=new A.p("Register a guesthouse for an owner",C.bO,null,null,null,null)
D.c1t=new A.p("Private business record: only what happened is kept (no amounts, guest names or texts).",C.a9,null,null,null,null)
D.Zy=new A.p("Delete for good",null,null,null,null,null)
D.c1H=new A.p("Email and WhatsApp warnings are not set up yet",null,null,null,null,null)
D.Zz=new A.p("Unlock",null,null,null,null,null)
D.c1M=new A.p("Tell the client:",C.a3,null,null,null,null)
D.c1N=new A.p("Set in the Subscriptions tab (tap the fee at the top)",null,null,null,null,null)
D.c1R=new A.p("Set rate",null,null,null,null,null)
D.c1T=new A.p("They are on a separate list (Commission tab) and are never blocked automatically. Tap for this month's commission.",null,null,null,null,null)
D.c1X=new A.p("Nobody in the last 5 minutes.",null,null,null,null,null)
D.c1Z=new A.p("Asks for a longer trial",E.a_u,null,null,null,null)
D.c2c=new A.p("Email copies",null,null,null,null,null)
D.c2h=new A.p("NamCheckin income this month",E.AG,null,null,null,null)
D.c2i=new A.p("Stop showing",null,null,null,null,null)
D.c2k=new A.p("Older versions cannot continue until they update. Use it for important fixes.",null,null,null,null,null)
D.c2v=new A.p("Cancel authorization",null,null,null,null,null)
D.c2x=new A.p("No email or WhatsApp messages yet.",C.a9,null,null,null,null)
D.c2B=new A.p("Proposed to every new owner (recommended plan). Tap to change.",null,null,null,null,null)
D.c2E=new A.p("Create and fill in the details",null,null,null,null,null)
D.c2H=new A.p("NamCheckin management",C.dr,null,null,null,null)
D.c2I=new A.p("Protects money, bank details and people.",null,null,null,null,null)
D.c2K=new A.p("Excel file",null,null,null,null,null)
D.c2M=new A.p("Push the update to everyone",C.a3,null,null,null,null)
D.c2Q=new A.p("Choose the date",null,null,null,null,null)
D.c2R=new A.p("Unblock when the outstanding amount is paid, or for an approved exception.",C.da,null,null,null,null)
D.c2S=new A.p("Set up",null,null,null,null,null)
D.c3_=new A.p("Call, help desk, edit",null,null,null,null,null)
D.c3d=new A.p("This removes the person, their guesthouses (if any), rooms, bookings and history. It cannot be undone.",null,null,null,null,null)
D.c3g=new A.p("Required update",C.aH,null,null,null,null)
D.c3h=new A.p("Needs the WhatsApp Business (Cloud API) account and an approved message template.",null,null,null,null,null)
D.c3s=new A.p('Tap to see them. When the money arrives, press "Payment received: unblock".',null,null,null,null,null)
D.c3y=new A.p("Add",null,null,null,null,null)
D.c3K=new A.p("The owner gets an alert with this short reason, their percentage and what is missing. After that they get a reminder every 24 hours (they can switch it off).",C.a9,null,null,null,null)
D.c3M=new A.p("Who has it, and from when it is required",null,null,null,null,null)
D.c3O=new A.p("Every owner, staff member and guest gets an alert: tap to update. You can make it required.",null,null,null,null,null)
D.c3P=new A.p("Stop requiring",null,null,null,null,null)
D.c3R=new A.p("Next step: contact the client",null,null,null,null,null)
D.c3S=new A.p("Remove all",null,null,null,null,null)
D.c3X=new A.p("Write the reason. The owner sees it, and the account stays closed.",C.a9,null,null,null,null)
D.c3Z=new A.p("For every guesthouse without its own rate. Tap to change.",null,null,null,null,null)
D.c43=new A.p("Applies to bookings paid from now on. Bookings already paid keep their commission. The owner is told.",C.at,null,null,null,null)
D.c44=new A.p('1. Open NamCheckin \u2192 Log in \u2192 "I have a reset code from the NamCheckin team".\n2. Type your phone number and this code.\n3. Choose a new password (only you know it).\nThe code works once and expires in 24 hours.',null,null,null,null,null)
D.c45=new A.p("The owner must already have a NamCheckin account (Create account in the app). Then fill in the place for them.",C.cC,null,null,null,null)
D.c4p=new A.p("No bank details yet.",C.a9,null,null,null,null)
D.c4u=new A.p("Payment received: unblock",null,null,null,null,null)
D.c4B=new A.p("What can they do?",C.a3,null,null,null,null)
D.c4G=new A.p("WhatsApp copies",null,null,null,null,null)
D.c4L=new A.p("Make commission invoices for",null,null,null,null,null)
D.c4M=new A.p("This account is protected.",C.a9,null,null,null,null)
D.c4Y=new A.p("SMS",null,null,null,null,null)
D.c5_=new A.p("Authorize a change",null,null,null,null,null)
D.c5j=new A.p("Monthly subscription fee",null,null,null,null,null)
D.c5k=new A.p("No locked accounts.",C.a9,null,null,null,null)
D.c5M=new A.p("Gives a 6-digit code to tell the client by phone",null,null,null,null,null)
D.c5S=new A.p("No flagged walk-ins.",C.a9,null,null,null,null)
D.ZP=new A.p("Register a guesthouse for an owner",null,null,null,null,null)
D.c5U=new A.p("Revoke this change?",null,null,null,null,null)
D.c5Z=new A.p("Cancel this debt?",null,null,null,null,null)
D.c60=new A.p("Town information",null,null,null,null,null)
D.c62=new A.p("Delete guesthouse for good?",null,null,null,null,null)
D.c63=new A.p("Monthly subscription fee",C.a3,null,null,null,null)
D.c64=new A.p("Commission for new owners",null,null,null,null,null)
D.c68=new A.p("Ask the owner to finish",null,null,null,null,null)
D.c6b=new A.p("Agreement & details",null,null,null,null,null)
D.c6f=new A.p("Travellers will not be able to book this owner's places. Nothing is deleted: bookings, invoices and payments stay.",C.da,null,null,null,null)
D.c6g=new A.p("Commission this month",null,null,null,null,null)
D.c6h=new A.p("Used by every commission guesthouse that has no rate of its own. A rate set on one guesthouse always wins.",C.da,null,null,null,null)
D.c6i=new A.p("Delete this account for good?",null,null,null,null,null)
D.c6m=new A.p("Phone alerts when the app is closed; email and WhatsApp copies",null,null,null,null,null)
D.c6x=new A.p("Guests who chatted with commission guesthouses in the last 30 days. Only numbers, no messages. Many chats with no booking, or guests saying they stayed there without a booking, can mean bookings outside the app.",C.at,null,null,null,null)
D.c6y=new A.p("No bank account shown to owners yet.",C.a9,null,null,null,null)
D.c6z=new A.p("Alerts, email and WhatsApp",null,null,null,null,null)
D.ZS=new A.p("Revoke",null,null,null,null,null)
D.c6P=new A.p("Extend",null,null,null,null,null)
D.c6Q=new A.p("Edit account",null,null,null,null,null)
D.c75=new A.p("Add commission to this booking?",null,null,null,null,null)
D.c7f=new A.p('"About this town" and things to see, shown to travellers',null,null,null,null,null)
D.c7h=new A.p("The person must first create a NamCheckin account (Create account). Then type their number here.",C.a9,null,null,null,null)
D.c7i=new A.p("Change team rights",null,null,null,null,null)
D.c7m=new A.p("Make invoices",null,null,null,null,null)
D.c7n=new A.p("Some clients are not used to technology: if in doubt, call them.",C.at,null,null,null,null)
D.c7r=new A.p("Who is online",null,null,null,null,null)
D.c7t=new A.p("Two-step login for the team",C.a3,null,null,null,null)
D.c7y=new A.p("Only the super admin can add or remove team members.",C.a9,null,null,null,null)
D.c7Q=new A.p('Needs an email service (Resend) connected to the Edge Function "notify".',null,null,null,null,null)
D.c7T=new A.p("Those owners are blocked. Check the payment today, then confirm or call the client.",null,null,null,null,null)
D.ZW=new A.p("Cancel debt",null,null,null,null,null)
D.c8f=new A.p("Please do this today:\n1. Call (or email) the client.\n2. Explain why the payment was not confirmed (for example: money not in the account, wrong amount, unclear proof, wrong reference).\n3. Tell them how to fix it: pay or pay the difference, then upload a clear new proof in NamCheckin (More \u2192 Subscription). Their account opens again for 72 hours while you check it.",null,null,null,null,null)
D.c8l=new A.p("Edit name, phone or type",null,null,null,null,null)
D.c8m=new A.p("Those owners are blocked now. Check the payments today.",null,null,null,null,null)
D.c8y=new A.p("Check your bank statement. Type the reference you see there (or on the proof), so the money can be traced later. The same reference cannot be used twice.",C.a9,null,null,null,null)
D.c8C=new A.p("Call guesthouse",null,null,null,null,null)
D.c8F=new A.p("Step 1: Authorize a change",null,null,null,null,null)
D.c8P=new A.p("Send to everyone",null,null,null,null,null)
D.c91=new A.p("Reset password (help desk)",null,null,null,null,null)
D.c9j=new A.p("Tap a person to call, help with the password, edit or delete.",C.a9,null,null,null,null)
D.c9l=new A.p("Add / change",null,null,null,null,null)
D.c9p=new A.p("Town information",C.a3,null,null,null,null)
D.c9s=new A.p("An owner proposed terms, or has not accepted yet. Tap to see them.",null,null,null,null,null)
D.c9v=new A.p("Tap a number to see the details.",C.at,C.aY,null,null,null)
D.c9w=new A.p("Never blocked.",C.a9,null,null,null,null)
D.c9H=new A.p("Payment not confirmed",null,null,null,null,null)
D.c9O=new A.p("General commission (all guesthouses)",null,null,null,null,null)
D.caa=new A.p("Reset code",null,null,null,null,null)
D.cab=new A.p("Only when you saw the money (bank, e-wallet or cash). The account opens at once until the end of next month, and an invoice is made.",C.a9,null,null,null,null)
D.caf=new A.p("Authorize",null,null,null,null,null)
D.car=new A.p("Block (unpaid)",null,null,null,null,null)
D.cat=new A.p("Change owner",null,null,null,null,null)
D.cau=new A.p("Every change in NamCheckin: who did it and when. Kept for 6 months. Only the NamCheckin team sees this.",C.at,null,null,null,null)
D.caz=new A.p("Two-step login for the team",null,null,null,null,null)
D.caG=new A.p("Delete account",C.tv,null,null,null,null)
D.caJ=new A.p("Alerts, email and WhatsApp",C.a3,null,null,null,null)
D.caN=new A.p("Every NamCheckin admin is told now. Owners see the change only after 24 hours, and any admin can revoke it before then.",C.da,null,null,null,null)
D.caU=new A.p("Add commission",null,null,null,null,null)
D.cb5=new A.p("Also deletes their guesthouses and history",null,null,null,null,null)
D.cbh=new A.p("What is owed",null,null,null,null,null)
D.cbv=new B.BQ(null)
D.cbZ=new A.fQ("  \u2192  ",null,null,C.bJ,null,null,null,null,null,null,null)
D.cdv=new A.H(!0,null,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ceg=new A.H(!0,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.nr,null,null,null,null,null,null,null,null)
D.cfv=new A.H(!0,C.bx,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfJ=new A.H(!0,C.W,null,null,null,null,34,C.dj,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfS=new A.H(!0,C.W,null,null,null,null,36,C.al,null,8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cih=new B.C1(null)
D.cjE=new B.T6(null)})()};
(a=>{a["fjjsF2TTOcixiCBadGx5GpSW7Tw="]=a.current})($__dart_deferred_initializers__);