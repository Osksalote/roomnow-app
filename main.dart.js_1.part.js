((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,F,D={
ap5(d){var x=0,w=A.o(y.o),v,u,t,s,r,q,p,o,n,m,l
var $async$ap5=A.k(function(e,f){if(e===1)return A.l(f,w)
for(;;)switch(x){case 0:l=d.h(0,"places")
if(l==null){l=y.b
l=A.E(l,l)}u=A.cX(y.B.a(l),y.w,y.b)
x=3
return A.d(E.a0Q(A.bN(u.h(0,"logo_path"))),$async$ap5)
case 3:t=f
s=F.o.aL(A.bM(d.h(0,"check_out")).cv(A.bM(d.h(0,"check_in"))).a,864e8)
r=A.mk(d)
q=A.xA(d)
l=d.h(0,"total_nad")
p=A.aI(l==null?0:l)
o=s===0?p:p/s
l=u.h(0,"vat_number")
n=F.p.ab(J.aF(l==null?"":l))
m=B.uS("Invoice "+A.f(d.h(0,"ref")))
l=B.aL8(!1,G.oN,null,C.i_,null,null)
m.qt(new B.rM(l,new D.bPr(u,n,t,q,r,d,s,o,p)))
v=m.fG()
x=1
break
case 1:return A.m(v,w)}})
return A.n($async$ap5,w)},
bPr:function bPr(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bPq:function bPq(){}},E,B,C,G
J=c[1]
A=c[0]
F=c[2]
D=a.updateHolder(c[10],D)
E=c[12]
B=c[19]
C=c[40]
G=c[39]
var z=a.updateTypes(["p2(ix)"])
D.bPr.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n=this,m="legal_name",l=null,k="name",j="guest_phone",i="guest_country",h="#,##0.00",g="invoice_note",f=n.a,e=f.h(0,m)
if(e==null)e=f.h(0,k)
x=y.u
e=A.b([B.bw(J.aF(e==null?"":e),B.dx(l,l,l,l,l,l,l,l,l,C.b5,l,l,18,l,C.bb,l,!0,l,l,l,l),l,l)],x)
if(f.h(0,m)!=null){w=f.h(0,k)
e.push(B.bw(J.aF(w==null?"":w),l,l,l))}w=f.h(0,"address")
v=f.h(0,"towns")
w=[w,v==null?l:J.v(v,k),"Namibia"]
e.push(B.bw(new A.ai(w,new D.bPq(),A.ae(w).i("ai<1>")).aK(0,", "),l,l,l))
if(f.h(0,"phone")!=null)e.push(B.bw("Tel "+A.f(f.h(0,"phone")),l,l,l))
w=n.b
v=w.length!==0
if(v)e.push(B.bw("VAT no. "+w,l,l,l))
e=A.b([E.azF(E.yK(e,C.hJ))],x)
w=n.c
if(w!=null)e.push(new B.O7(B.c_z(w),C.Ca,90,90))
e=E.aS9(e,C.hJ)
w=n.d
u=n.e
if(w>=u)t=v?"TAX INVOICE / RECEIPT":"INVOICE / RECEIPT"
else t=v?"TAX INVOICE":"INVOICE"
t=B.bw(t,B.dx(l,B.Gj("#0E6A6C"),l,l,l,l,l,l,l,C.b5,l,l,16,l,C.bb,l,!0,l,l,l,l),l,l)
s=n.f
r=B.bw("Invoice no. "+A.f(s.h(0,"ref")),l,l,l)
q=s.h(0,"confirmed_at")
q=B.bw("Date "+B.mf(q==null?s.h(0,"created_at"):q),l,l,l)
p=s.h(0,"guest_name")
p=A.f(p==null?"":p)
o=s.h(0,j)==null?"":"  \xb7  "+A.f(s.h(0,j))
o=A.b([e,new B.dR(l,24,l),t,new B.dR(l,8,l),r,q,new B.dR(l,12,l),B.bw("Bill to: "+p+o,l,l,l)],x)
if(s.h(0,i)!=null)o.push(B.bw("Country: "+A.f(s.h(0,i)),l,l,l))
o.push(new B.dR(l,18,l))
e=s.h(0,"rooms")
e=e==null?l:J.v(e,k)
t=n.x
s=A.b([[A.f(e==null?"Room":e)+" \xb7 "+B.mf(s.h(0,"check_in"))+" to "+B.mf(s.h(0,"check_out")),""+n.r,"N$ "+A.aO(h).N(n.w),"N$ "+A.aO(h).N(t)]],y.r)
if(u!==t)s.push(["Orders, services and other rooms","","","N$ "+A.aO(h).N(u-t)])
e=B.dx(l,l,l,l,l,l,l,l,l,C.b5,l,l,l,l,C.bb,l,!0,l,l,l,l)
o.push(B.tt(C.a_d,A.I([1,C.eC,2,C.eC,3,C.eC],y.e,y.k),l,s,1,e,["Description","Nights","Rate","Amount"]))
o.push(new B.dR(l,12,l))
x=A.b([],x)
if(v)F.i.H(x,E.c4F(u,11))
e=v?"Total incl. VAT "+("N$ "+A.aO(h).N(u)):"Total "+("N$ "+A.aO(h).N(u))
x.push(B.bw(e,B.dx(l,l,l,l,l,l,l,l,l,C.b5,l,l,13,l,C.bb,l,!0,l,l,l,l),l,l))
x.push(B.bw("Paid "+("N$ "+A.aO(h).N(w)),l,l,l))
if(u>w)x.push(B.bw("Still to pay "+("N$ "+A.aO(h).N(u-w)),B.dx(l,l,l,l,l,l,l,l,l,C.b5,l,l,l,l,C.bb,l,!0,l,l,l,l),l,l))
o.push(new B.uk(C.eC,l,l,E.yK(x,C.Dy)))
o.push(E.bT9())
e=f.h(0,g)
if(J.aF(e==null?"":e).length!==0)o.push(B.bw(J.aF(f.h(0,g)),l,l,l))
o.push(new B.dR(l,6,l))
o.push(B.bw("Made with NamCheckin",G.AP,l,l))
return E.yK(o,C.hJ)},
$S:z+0}
D.bPq.prototype={
$1(d){return d!=null},
$S:61};(function inheritance(){var x=a.inheritMany
x(A.h7,[D.bPr,D.bPq])})()
var y={k:A.a9("ul"),r:A.a9("F<C<@>>"),u:A.a9("F<dn>"),B:A.a9("u<@,@>"),w:A.a9("h"),o:A.a9("ef"),b:A.a9("@"),e:A.a9("x")}};
(a=>{a["qEYTwugikoydwHq4mzUDq3pbD3M="]=a.current})($__dart_deferred_initializers__);