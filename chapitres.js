// Contenu des chapitres. Balises : <x-def k="..">, <x-thm k="..">, <x-met>, <x-dem> (démonstration repliée).
// Dans les formules, écrire \lt et \gt au lieu de < et > (sinon le navigateur les prend pour des balises).
{
const R=String.raw;
const C=window.CHAPITRES=[];

/* ===================== 1re ANNÉE (modèle) ===================== */
C.push({id:'complexes',annee:1,fil:['MPSI / MP2I','PCSI'],titre:'Nombres complexes et trigonométrie',sous:'MPSI · Semestre 1',
sections:[
['Forme algébrique, conjugué, module',R`
<x-def k="Définition">Tout \(z\in\mathbb C\) s'écrit de façon unique \(z=a+ib\) avec \((a,b)\in\mathbb R^2\). On note \(\operatorname{Re}z=a\), \(\operatorname{Im}z=b\), le conjugué \(\bar z=a-ib\) et le module \(|z|=\sqrt{a^2+b^2}\).</x-def>
<p>Le conjugué est compatible avec les opérations : \(\overline{z+w}=\bar z+\bar w\), \(\overline{zw}=\bar z\,\bar w\). D'où la relation qui sert dans presque tous les calculs de module :</p>
$$|z|^2=z\,\bar z,\qquad \frac1z=\frac{\bar z}{|z|^2}\quad(z\neq0).$$
<x-thm k="Théorème (inégalité triangulaire)">Pour tous \(z,w\in\mathbb C\), \(\big||z|-|w|\big|\le|z+w|\le|z|+|w|\), avec égalité à droite si et seulement si \(w=0\) ou \(z=\lambda w\) avec \(\lambda\in\mathbb R_+\).</x-thm>
<x-dem>On développe \(|z+w|^2=|z|^2+|w|^2+2\operatorname{Re}(z\bar w)\). Or \(\operatorname{Re}(z\bar w)\le|z\bar w|=|z||w|\), d'où \(|z+w|^2\le(|z|+|w|)^2\). L'inégalité de gauche s'obtient en appliquant celle de droite à \(z=(z+w)+(-w)\).</x-dem>`],
['Exponentielle complexe et trigonométrie',R`
<x-def k="Définition">Pour \(\theta\in\mathbb R\), \(e^{i\theta}=\cos\theta+i\sin\theta\), et \(e^{a+ib}=e^a e^{ib}\). Tout \(z\neq0\) s'écrit \(z=re^{i\theta}\) avec \(r=|z|\) et \(\theta\) un argument de \(z\), défini modulo \(2\pi\).</x-def>
$$\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}2,\qquad \sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}\qquad\text{(Euler)}$$
$$(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta)\qquad\text{(Moivre)}$$
<x-met>Pour <i>linéariser</i> \(\cos^p\theta\sin^q\theta\), on remplace par les formules d'Euler puis on développe. Pour <i>factoriser</i> \(e^{ia}+e^{ib}\), on met en facteur l'angle moitié : \(e^{ia}+e^{ib}=2\cos\!\big(\tfrac{a-b}2\big)e^{i\frac{a+b}2}\).</x-met>`],
['Racines n-ièmes de l\'unité',R`
<x-thm k="Théorème">Soit \(n\ge1\). L'équation \(z^n=1\) possède exactement \(n\) solutions : \(\mathbb U_n=\{\omega^k,\ 0\le k\le n-1\}\) où \(\omega=e^{2i\pi/n}\). Si \(n\ge2\), \(\displaystyle\sum_{k=0}^{n-1}\omega^k=0\).</x-thm>
<x-dem>Si \(z^n=1\) alors \(|z|=1\) et \(z=e^{i\theta}\). Alors \(e^{in\theta}=1\iff\theta=\frac{2k\pi}n\), \(k\in\mathbb Z\), et deux valeurs de \(k\) donnent le même point si et seulement si elles sont congrues modulo \(n\). Pour la somme, \(\omega\neq1\) donc \(\sum_{k=0}^{n-1}\omega^k=\frac{1-\omega^n}{1-\omega}=0\).</x-dem>
<p>Pour résoudre \(z^n=a\) avec \(a=\rho e^{i\alpha}\neq0\), on prend \(z_0=\rho^{1/n}e^{i\alpha/n}\) ; les solutions sont les \(z_0\,\omega^k\).</p>`],
['Équations du second degré',R`
<x-thm k="Théorème">Soient \(a,b,c\in\mathbb C\), \(a\neq0\), \(\Delta=b^2-4ac\) et \(\delta\) tel que \(\delta^2=\Delta\). Les solutions de \(az^2+bz+c=0\) sont \(\dfrac{-b\pm\delta}{2a}\). Leur somme vaut \(-\frac ba\) et leur produit \(\frac ca\).</x-thm>
<x-met>Pour trouver \(\delta=x+iy\), on résout \(x^2-y^2=\operatorname{Re}\Delta\), \(2xy=\operatorname{Im}\Delta\), en ajoutant l'équation des modules \(x^2+y^2=|\Delta|\).</x-met>`]],
exos:[
{t:'Puissance d\'un complexe',s:1,e:R`Calculer \((1+i)^{8}\) en passant par la forme exponentielle.`,h:R`Écrire \(1+i=\sqrt2\,e^{i\pi/4}\).`,c:R`\((1+i)^8=(\sqrt2)^8e^{2i\pi}=16\).`},
{t:'Linéarisation',s:2,e:R`Linéariser \(\cos^3\theta\), puis en déduire une primitive de \(\cos^3\).`,h:R`Formule d'Euler puis binôme.`,c:R`$$\cos^3\theta=\frac{(e^{i\theta}+e^{-i\theta})^3}{8}=\frac{\cos3\theta+3\cos\theta}{4}.$$ Une primitive est \(\theta\mapsto\frac{\sin3\theta}{12}+\frac{3\sin\theta}{4}\).`},
{t:'Équation du second degré',s:2,e:R`Résoudre dans \(\mathbb C\) : \(z^2-(3+i)z+4+3i=0\).`,h:R`Calculer \(\Delta\), puis \(\delta\) avec \(x^2+y^2=|\Delta|\).`,c:R`\(\Delta=(3+i)^2-4(4+3i)=-8-6i\), \(|\Delta|=10\). Avec \(\delta=x+iy\) : \(x^2-y^2=-8\), \(x^2+y^2=10\), \(xy\lt0\), donc \(\delta=1-3i\). Solutions : \(z_1=2-i\) et \(z_2=1+2i\). Vérification : \(z_1+z_2=3+i\), \(z_1z_2=4+3i\).`},
{t:'Somme trigonométrique',s:3,e:R`Pour \(\theta\notin2\pi\mathbb Z\), calculer \(\displaystyle S_n=\sum_{k=0}^{n}\cos(k\theta)\).`,h:R`Partie réelle d'une somme géométrique, puis angle moitié.`,c:R`$$\sum_{k=0}^n e^{ik\theta}=\frac{e^{i(n+1)\theta}-1}{e^{i\theta}-1}=e^{in\theta/2}\,\frac{\sin\frac{(n+1)\theta}2}{\sin\frac\theta2},\quad\text{donc}\quad S_n=\frac{\cos\frac{n\theta}2\,\sin\frac{(n+1)\theta}2}{\sin\frac\theta2}.$$`},
{t:'Produit des racines de l\'unité',s:3,e:R`Calculer le produit des racines \(n\)-ièmes de l'unité.`,h:R`C'est \(\omega\) élevé à la somme des \(k\).`,c:R`$$\prod_{k=0}^{n-1}\omega^k=\omega^{n(n-1)/2}=e^{i\pi(n-1)}=(-1)^{n-1}.$$`}]});

/* ===================== 2e ANNÉE : ALGÈBRE ===================== */
C.push({id:'algebre-generale',annee:2,fil:['MP'],titre:'Compléments d\'algèbre générale',sous:'MP · Algèbre',
sections:[
['Groupes et ordre d\'un élément',R`
<x-thm k="Théorème (sous-groupes de ℤ)">Les sous-groupes de \((\mathbb Z,+)\) sont exactement les \(n\mathbb Z\), \(n\in\mathbb N\).</x-thm>
<x-def k="Définition">Un élément \(g\) d'un groupe \(G\) est d'ordre fini s'il existe \(k\ge1\) tel que \(g^k=e\). Son ordre est le plus petit tel \(k\) ; c'est aussi le cardinal du sous-groupe engendré \(\langle g\rangle\), et \(g^k=e\iff\operatorname{ord}(g)\mid k\).</x-def>
<x-thm k="Théorème (Lagrange, cas d'un élément)">Dans un groupe fini \(G\), l'ordre de tout élément divise \(|G|\). En particulier \(g^{|G|}=e\).</x-thm>
<p>Un groupe monogène infini est isomorphe à \(\mathbb Z\) ; un groupe cyclique d'ordre \(n\) est isomorphe à \(\mathbb Z/n\mathbb Z\).</p>`],
['L\'anneau ℤ/nℤ',R`
<x-thm k="Théorème">La classe \(\bar k\) est inversible dans \(\mathbb Z/n\mathbb Z\) si et seulement si \(k\wedge n=1\). Ainsi \(\mathbb Z/n\mathbb Z\) est un corps si et seulement si \(n\) est premier.</x-thm>
<x-dem>Si \(k\wedge n=1\), Bézout donne \(ku+nv=1\), donc \(\bar k\,\bar u=\bar 1\). Réciproquement, si \(\bar k\bar u=\bar1\), alors \(ku-1\in n\mathbb Z\), ce qui est une relation de Bézout entre \(k\) et \(n\).</x-dem>
<p>On note \(\varphi(n)\) le nombre d'inversibles de \(\mathbb Z/n\mathbb Z\) (indicatrice d'Euler). Pour \(p\) premier, \(\varphi(p^\alpha)=p^\alpha-p^{\alpha-1}\).</p>
<x-thm k="Théorème (Euler, Fermat)">Si \(a\wedge n=1\), alors \(a^{\varphi(n)}\equiv1\ [n]\). Pour \(p\) premier ne divisant pas \(a\) : \(a^{p-1}\equiv1\ [p]\).</x-thm>
<x-thm k="Théorème chinois">Si \(m\wedge n=1\), l'application \(\bar x\mapsto(\dot x,\tilde x)\) est un isomorphisme d'anneaux \(\mathbb Z/mn\mathbb Z\to\mathbb Z/m\mathbb Z\times\mathbb Z/n\mathbb Z\). Conséquence : \(\varphi(mn)=\varphi(m)\varphi(n)\).</x-thm>`],
['Idéaux et polynômes',R`
<x-def k="Définition">Un idéal d'un anneau commutatif \(A\) est un sous-groupe \(I\) de \((A,+)\) tel que \(ax\in I\) pour tous \(a\in A\), \(x\in I\).</x-def>
<x-thm k="Théorème">Les idéaux de \(\mathbb Z\) sont les \(n\mathbb Z\) et ceux de \(\mathbb K[X]\) sont les \(P\,\mathbb K[X]\) : ces anneaux sont principaux. Le PGCD de \(a\) et \(b\) est le générateur positif (ou unitaire) de \(a\mathbb Z+b\mathbb Z\).</x-thm>
<x-met>Pour résoudre un système de congruences \(x\equiv a\ [m]\), \(x\equiv b\ [n]\) avec \(m\wedge n=1\) : on écrit \(mu+nv=1\) ; alors \(x_0=bmu+anv\) convient, et les solutions sont les \(x_0+kmn\).</x-met>`]],
exos:[
{t:'Inverse modulaire',s:1,e:R`Déterminer l'inverse de \(\bar7\) dans \(\mathbb Z/26\mathbb Z\).`,h:R`Algorithme d'Euclide étendu entre 26 et 7.`,c:R`\(26=3\times7+5\), \(7=5+2\), \(5=2\times2+1\). En remontant : \(1=5-2\times2=3\times5-2\times7=3\times26-11\times7\). Donc \(-11\times7\equiv1\), et l'inverse est \(\overline{-11}=\overline{15}\). Vérification : \(7\times15=105=4\times26+1\).`},
{t:'Petit théorème de Fermat',s:1,e:R`Calculer le reste de la division de \(3^{100}\) par 7.`,h:R`\(3^6\equiv1\ [7]\).`,c:R`7 est premier et ne divise pas 3, donc \(3^6\equiv1\). Comme \(100=6\times16+4\), \(3^{100}\equiv3^4=81\equiv4\ [7]\). Le reste est 4.`},
{t:'Système de congruences',s:2,e:R`Résoudre \(x\equiv2\ [3]\) et \(x\equiv3\ [5]\).`,h:R`\(2\times3-5=1\) est une relation de Bézout.`,c:R`Avec \(3u+5v=1\), \(u=2\), \(v=-1\) : \(x_0=3\cdot3\cdot2+2\cdot5\cdot(-1)=8\). On vérifie \(8\equiv2\ [3]\), \(8\equiv3\ [5]\). Par le théorème chinois, les solutions sont les \(x=8+15k\), \(k\in\mathbb Z\).`},
{t:'Groupe d\'ordre premier',s:2,e:R`Montrer qu'un groupe d'ordre \(p\) premier est cyclique, engendré par n'importe quel élément différent du neutre.`,h:R`Lagrange.`,c:R`Soit \(g\neq e\). Son ordre divise \(p\) et n'est pas 1, donc vaut \(p\). Ainsi \(|\langle g\rangle|=p=|G|\), donc \(\langle g\rangle=G\).`}]});

C.push({id:'algebre-lineaire',annee:2,fil:['MP','PSI'],titre:'Compléments d\'algèbre linéaire',sous:'MP · PSI · Algèbre',
sections:[
['Sommes directes',R`
<x-def k="Définition">La somme \(F_1+\dots+F_p\) est directe si tout vecteur de la somme s'écrit de façon unique \(x_1+\dots+x_p\) avec \(x_i\in F_i\). Il suffit de le vérifier pour \(0\).</x-def>
<x-thm k="Théorème">En dimension finie, la somme est directe si et seulement si \(\dim(F_1+\dots+F_p)=\sum\dim F_i\). Si \(E=\bigoplus F_i\), la concaténation de bases des \(F_i\) est une base de \(E\) (base adaptée).</x-thm>`],
['Polynômes d\'endomorphismes',R`
<p>Pour \(P=\sum a_kX^k\) et \(u\in\mathcal L(E)\), on pose \(P(u)=\sum a_ku^k\). L'application \(P\mapsto P(u)\) est un morphisme d'algèbres : \((PQ)(u)=P(u)\circ Q(u)\), et donc \(P(u)\) et \(Q(u)\) commutent. Les polynômes annulateurs de \(u\) forment un idéal ; en dimension finie il est non nul, engendré par le polynôme minimal \(\pi_u\).</p>
<x-thm k="Théorème (lemme des noyaux)">Si \(P_1,\dots,P_r\) sont deux à deux premiers entre eux, alors \(\ker\big(P_1\cdots P_r\big)(u)=\bigoplus_{i=1}^r\ker P_i(u)\).</x-thm>
<x-dem>Pour deux polynômes \(P\wedge Q=1\) : Bézout donne \(AP+BQ=1\), donc \(\mathrm{id}=A(u)P(u)+B(u)Q(u)\). Si \(x\in\ker(PQ)(u)\), on écrit \(x=\underbrace{B(u)Q(u)x}_{\in\ker P(u)}+\underbrace{A(u)P(u)x}_{\in\ker Q(u)}\). Si \(x\in\ker P(u)\cap\ker Q(u)\), la même égalité donne \(x=0\). Le cas général se fait par récurrence.</x-dem>`],
['Matrices semblables, blocs, sous-espaces stables',R`
<p>Deux matrices sont semblables si elles représentent le même endomorphisme dans deux bases : \(B=P^{-1}AP\). Elles ont même rang, même trace, même déterminant, même polynôme caractéristique. La trace vérifie \(\operatorname{tr}(AB)=\operatorname{tr}(BA)\).</p>
<x-thm k="Proposition">Si \(F\) est stable par \(u\) et \(\mathcal B\) une base adaptée à \(F\), la matrice de \(u\) est triangulaire par blocs \(\begin{pmatrix}A&B\\0&D\end{pmatrix}\). Si \(E=F\oplus G\) avec \(F,G\) stables, elle est diagonale par blocs.</x-thm>
<x-met>Pour montrer \(E=F\oplus G\) en dimension finie, il suffit de vérifier \(F\cap G=\{0\}\) et \(\dim F+\dim G=\dim E\).</x-met>`]],
exos:[
{t:'Projecteurs',s:1,e:R`Soit \(p\in\mathcal L(E)\) avec \(p^2=p\). Montrer que \(E=\ker p\oplus\ker(p-\mathrm{id})\) et que \(\ker(p-\mathrm{id})=\operatorname{Im}p\).`,h:R`\(X(X-1)\) annule \(p\).`,c:R`\(X\) et \(X-1\) sont premiers entre eux et \(X(X-1)\) annule \(p\), donc par le lemme des noyaux \(E=\ker p\oplus\ker(p-\mathrm{id})\). Si \(y=p(x)\), alors \(p(y)=p^2(x)=y\) ; réciproquement si \(p(y)=y\), \(y\in\operatorname{Im}p\).`},
{t:'Trace et commutateur',s:2,e:R`Montrer qu'il n'existe pas \(A,B\in\mathcal M_n(\mathbb R)\) telles que \(AB-BA=I_n\).`,h:R`Prendre la trace.`,c:R`On aurait \(\operatorname{tr}(AB)-\operatorname{tr}(BA)=\operatorname{tr}(I_n)\), soit \(0=n\), absurde.`},
{t:'Symétries',s:2,e:R`Soit \(s\in\mathcal L(E)\) avec \(s^2=\mathrm{id}\) (\(E\) réel ou complexe). Montrer que \(E=\ker(s-\mathrm{id})\oplus\ker(s+\mathrm{id})\) et donner les projecteurs associés.`,h:R`Lemme des noyaux avec \((X-1)(X+1)\).`,c:R`\((X-1)\wedge(X+1)=1\) donne la décomposition. Explicitement \(x=\frac{x+s(x)}2+\frac{x-s(x)}2\), le premier terme étant invariant et le second changé en son opposé. Les projecteurs sont \(\frac{\mathrm{id}+s}2\) et \(\frac{\mathrm{id}-s}2\).`},
{t:'Nilpotent d\'indice maximal',s:3,e:R`Soit \(u\) nilpotent d'indice \(n=\dim E\). Montrer qu'il existe \(x\) tel que \((x,u(x),\dots,u^{n-1}(x))\) soit une base de \(E\), et écrire la matrice de \(u\) dans cette base.`,h:R`Choisir \(x\) avec \(u^{n-1}(x)\neq0\), puis appliquer \(u^{n-1}\) à une relation de liaison.`,c:R`Comme \(u^{n-1}\neq0\), il existe \(x\) avec \(u^{n-1}(x)\neq0\). Si \(\sum_{k=0}^{n-1}\lambda_ku^k(x)=0\) avec un \(\lambda_k\) non nul, soit \(j\) le plus petit indice tel que \(\lambda_j\neq0\) ; en appliquant \(u^{n-1-j}\) il reste \(\lambda_ju^{n-1}(x)=0\), contradiction. La famille est libre, de cardinal \(n\), donc une base. La matrice a des 1 juste sous la diagonale et des 0 ailleurs.`}]});

C.push({id:'reduction',annee:2,fil:['MP','PSI'],titre:'Réduction des endomorphismes',sous:'MP · PSI · Algèbre',
sections:[
['Éléments propres et polynôme caractéristique',R`
<x-def k="Définition">\(\lambda\in\mathbb K\) est valeur propre de \(u\) s'il existe \(x\neq0\) tel que \(u(x)=\lambda x\). Le sous-espace propre est \(E_\lambda(u)=\ker(u-\lambda\,\mathrm{id})\), le spectre \(\operatorname{Sp}(u)\) l'ensemble des valeurs propres.</x-def>
<x-thm k="Théorème">Des sous-espaces propres associés à des valeurs propres distinctes sont en somme directe.</x-thm>
<p>Le polynôme caractéristique \(\chi_u=\det(X\,\mathrm{id}-u)\) est unitaire de degré \(n\) : \(\chi_u=X^n-\operatorname{tr}(u)X^{n-1}+\dots+(-1)^n\det u\). Ses racines sont les valeurs propres, et pour chacune \(1\le\dim E_\lambda\le m(\lambda)\) (multiplicité).</p>`],
['Diagonalisation',R`
<x-thm k="Théorème (caractérisations)">Les assertions suivantes sont équivalentes :<br>(i) \(u\) est diagonalisable ;<br>(ii) \(\sum_{\lambda}\dim E_\lambda=n\) ;<br>(iii) \(\chi_u\) est scindé et \(\dim E_\lambda=m(\lambda)\) pour toute valeur propre ;<br>(iv) \(u\) est annulé par un polynôme scindé à racines simples.</x-thm>
<p>Condition suffisante : si \(\chi_u\) est scindé à racines simples (\(n\) valeurs propres distinctes), \(u\) est diagonalisable.</p>
<x-met>Pour diagonaliser \(A\) : calculer \(\chi_A\) et ses racines, puis une base de chaque \(\ker(A-\lambda I)\). Si les dimensions totalisent \(n\), \(P\) a ces vecteurs en colonnes et \(P^{-1}AP=D\). Alors \(A^k=PD^kP^{-1}\).</x-met>`],
['Trigonalisation et Cayley-Hamilton',R`
<x-thm k="Théorème">\(u\) est trigonalisable si et seulement si \(\chi_u\) est scindé. Toute matrice complexe est trigonalisable ; \(\operatorname{tr}A\) est la somme et \(\det A\) le produit des valeurs propres comptées avec multiplicité.</x-thm>
<x-thm k="Théorème (Cayley-Hamilton)">\(\chi_u(u)=0\). Le polynôme minimal divise donc le polynôme caractéristique.</x-thm>
<p>En MP, on étudie aussi la décomposition en sous-espaces caractéristiques \(E=\bigoplus\ker(u-\lambda\,\mathrm{id})^{m(\lambda)}\) lorsque \(\chi_u\) est scindé.</p>`]],
exos:[
{t:'Diagonaliser et calculer une puissance',s:1,e:R`Diagonaliser \(A=\begin{pmatrix}1&2\\2&1\end{pmatrix}\) et calculer \(A^n\).`,h:R`\(\chi_A=(X-1)^2-4\).`,c:R`\(\chi_A=(X-3)(X+1)\). \(E_3=\operatorname{Vect}(1,1)\), \(E_{-1}=\operatorname{Vect}(1,-1)\). Avec \(P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}\), \(P^{-1}=\frac12P\) et \(A=P\operatorname{diag}(3,-1)P^{-1}\), d'où $$A^n=\frac12\begin{pmatrix}3^n+(-1)^n&3^n-(-1)^n\\3^n-(-1)^n&3^n+(-1)^n\end{pmatrix}.$$`},
{t:'La matrice remplie de 1',s:2,e:R`Soit \(J\in\mathcal M_n(\mathbb R)\), \(n\ge2\), dont tous les coefficients valent 1. Montrer que \(J\) est diagonalisable et donner ses éléments propres.`,h:R`Calculer \(J^2\).`,c:R`\(J^2=nJ\), donc \(X(X-n)\) annule \(J\) : scindé à racines simples, \(J\) est diagonalisable et \(\operatorname{Sp}J\subset\{0,n\}\). \(\operatorname{rg}J=1\) donne \(\dim\ker J=n-1\), et \(J(1,\dots,1)^T=n(1,\dots,1)^T\) donne \(E_n=\operatorname{Vect}(1,\dots,1)\).`},
{t:'Nilpotent non nul',s:2,e:R`Montrer qu'une matrice nilpotente non nulle n'est pas diagonalisable.`,h:R`Quelles valeurs propres possibles ?`,c:R`Si \(N^k=0\), \(X^k\) annule \(N\), donc \(\operatorname{Sp}N\subset\{0\}\). Si \(N\) était diagonalisable, elle serait semblable à la matrice nulle, donc nulle.`},
{t:'Inverse par Cayley-Hamilton',s:3,e:R`Montrer que si \(A\in GL_n(\mathbb K)\), \(A^{-1}\) est un polynôme en \(A\).`,h:R`\(\chi_A(0)=(-1)^n\det A\).`,c:R`Écrivons \(\chi_A=XQ+\chi_A(0)\) avec \(\chi_A(0)=(-1)^n\det A\neq0\). Cayley-Hamilton donne \(AQ(A)=-\chi_A(0)I_n\), donc \(A^{-1}=-\dfrac{1}{\chi_A(0)}Q(A)\).`}]});

C.push({id:'euclidien',annee:2,fil:['MP','PSI'],titre:'Espaces préhilbertiens et euclidiens',sous:'MP · PSI · Algèbre',
sections:[
['Produit scalaire',R`
<x-def k="Définition">Un produit scalaire sur un \(\mathbb R\)-espace \(E\) est une forme bilinéaire symétrique définie positive. On note \(\|x\|=\sqrt{\langle x,x\rangle}\).</x-def>
<x-thm k="Théorème (Cauchy-Schwarz)">\(|\langle x,y\rangle|\le\|x\|\,\|y\|\), avec égalité si et seulement si \(x\) et \(y\) sont colinéaires.</x-thm>
<x-dem>Si \(y=0\) c'est clair. Sinon \(t\mapsto\|x+ty\|^2=\|y\|^2t^2+2t\langle x,y\rangle+\|x\|^2\) est un trinôme positif, donc de discriminant négatif : \(\langle x,y\rangle^2\le\|x\|^2\|y\|^2\). Égalité si et seulement s'il a une racine \(t_0\), c'est-à-dire \(x=-t_0y\).</x-dem>
<p>Exemples : \(\langle X,Y\rangle=X^TY\) sur \(\mathbb R^n\), \(\langle A,B\rangle=\operatorname{tr}(A^TB)\) sur \(\mathcal M_n(\mathbb R)\), \(\langle f,g\rangle=\int_a^bfg\) sur \(\mathcal C([a,b],\mathbb R)\). Le procédé de Gram-Schmidt transforme une famille libre en famille orthonormée engendrant les mêmes sous-espaces successifs.</p>`],
['Projection orthogonale',R`
<x-thm k="Théorème">Si \(F\) est de dimension finie, \(E=F\oplus F^\perp\). Si \((e_1,\dots,e_p)\) est une base orthonormée de \(F\), le projeté orthogonal est \(p_F(x)=\sum_{i=1}^p\langle e_i,x\rangle e_i\), et \(d(x,F)=\|x-p_F(x)\|\) : c'est l'unique point de \(F\) le plus proche de \(x\).</x-thm>
<x-met>Pour une distance à un hyperplan \(H=a^\perp\) : \(d(x,H)=\dfrac{|\langle a,x\rangle|}{\|a\|}\).</x-met>`],
['Isométries et théorème spectral',R`
<x-def k="Définition">\(u\) est une isométrie (automorphisme orthogonal) si \(\|u(x)\|=\|x\|\) pour tout \(x\) ; sa matrice en base orthonormée vérifie \(M^TM=I_n\), soit \(M\in O(n)\), et \(\det M=\pm1\). \(u\) est autoadjoint si \(\langle u(x),y\rangle=\langle x,u(y)\rangle\) ; sa matrice en base orthonormée est symétrique.</x-def>
<x-thm k="Théorème spectral">Un endomorphisme autoadjoint d'un espace euclidien est diagonalisable en base orthonormée. Pour \(S\in\mathcal S_n(\mathbb R)\), il existe \(P\in O(n)\) et \(D\) diagonale réelle telles que \(S=PDP^T\).</x-thm>
<p>\(S\) est positive (\(X^TSX\ge0\) pour tout \(X\)) si et seulement si \(\operatorname{Sp}S\subset\mathbb R_+\), définie positive si et seulement si \(\operatorname{Sp}S\subset\mathbb R_+^*\). Les isométries du plan sont les rotations (\(\det=1\)) et les réflexions (\(\det=-1\)).</p>`]],
exos:[
{t:'Une inégalité classique',s:1,e:R`Montrer que pour tous réels \(a_1,\dots,a_n\) : \(\big(\sum_{k=1}^na_k\big)^2\le n\sum_{k=1}^na_k^2\).`,h:R`Cauchy-Schwarz avec \((1,\dots,1)\).`,c:R`\(\sum a_k=\langle a,(1,\dots,1)\rangle\le\|a\|\sqrt n\), puis on élève au carré. Égalité si et seulement si tous les \(a_k\) sont égaux.`},
{t:'Distance à un plan',s:1,e:R`Dans \(\mathbb R^3\) euclidien usuel, calculer la distance de \(x=(1,2,3)\) au plan \(H:\ x+y+z=0\).`,h:R`\(H=a^\perp\) avec \(a=(1,1,1)\).`,c:R`\(d(x,H)=\dfrac{|1+2+3|}{\sqrt3}=\dfrac6{\sqrt3}=2\sqrt3\).`},
{t:'Gram-Schmidt sur des polynômes',s:2,e:R`Sur \(\mathbb R_1[X]\) muni de \(\langle P,Q\rangle=\int_0^1PQ\), orthonormaliser la base \((1,X)\).`,h:R`\(\langle X,1\rangle=\frac12\).`,c:R`\(\|1\|=1\), donc \(e_0=1\). Puis \(X-\langle X,1\rangle1=X-\frac12\), de norme au carré \(\int_0^1(t-\frac12)^2dt=\frac1{12}\). Donc \(e_1=2\sqrt3\,(X-\frac12)\).`},
{t:'Symétrique de carré nul',s:2,e:R`Soit \(S\in\mathcal S_n(\mathbb R)\) telle que \(S^2=0\). Montrer que \(S=0\).`,h:R`Théorème spectral, ou \(\operatorname{tr}(S^TS)\).`,c:R`\(S=PDP^T\) avec \(D\) diagonale et \(D^2=P^TS^2P=0\), donc \(D=0\) et \(S=0\). Autre preuve : \(0=\operatorname{tr}(S^2)=\operatorname{tr}(S^TS)=\sum_{i,j}s_{ij}^2\).`}]});

/* ===================== 2e ANNÉE : ANALYSE ===================== */
C.push({id:'evn',annee:2,fil:['MP','PSI'],titre:'Espaces vectoriels normés',sous:'MP · PSI · Analyse',
sections:[
['Normes',R`
<x-def k="Définition">Une norme sur \(E\) vérifie : \(N(x)=0\Rightarrow x=0\), \(N(\lambda x)=|\lambda|N(x)\), \(N(x+y)\le N(x)+N(y)\). Deux normes sont équivalentes s'il existe \(\alpha,\beta\gt0\) avec \(\alpha N_1\le N_2\le\beta N_1\).</x-def>
<p>Sur \(\mathbb K^n\) : \(\|x\|_1=\sum|x_i|\), \(\|x\|_2=\sqrt{\sum|x_i|^2}\), \(\|x\|_\infty=\max|x_i|\), avec \(\|x\|_\infty\le\|x\|_2\le\|x\|_1\le n\|x\|_\infty\).</p>
<x-thm k="Théorème">En dimension finie, toutes les normes sont équivalentes. Les notions de convergence, d'ouvert, de fermé, de continuité ne dépendent donc pas de la norme choisie.</x-thm>`],
['Topologie',R`
<p>Une partie \(U\) est ouverte si elle contient une boule centrée en chacun de ses points ; \(F\) est fermée si son complémentaire est ouvert.</p>
<x-thm k="Caractérisation séquentielle">\(F\) est fermée si et seulement si toute suite d'éléments de \(F\) convergente a sa limite dans \(F\). L'adhérence \(\bar A\) est l'ensemble des limites de suites de \(A\) ; \(A\) est dense si \(\bar A=E\).</x-thm>
<x-met>Pour montrer qu'une partie est ouverte ou fermée, on l'écrit comme image réciproque d'un ouvert ou d'un fermé par une application continue : \(\{x,\ f(x)\gt0\}\) est ouvert, \(\{x,\ f(x)=0\}\) est fermé.</x-met>`],
['Continuité et compacité',R`
<x-thm k="Théorème">Une application linéaire \(u\) est continue si et seulement s'il existe \(C\) tel que \(\|u(x)\|\le C\|x\|\) pour tout \(x\). En dimension finie, toute application linéaire est continue, ainsi que toute application polynomiale en les coordonnées (déterminant, produit matriciel).</x-thm>
<x-thm k="Théorème (bornes atteintes)">Une fonction continue à valeurs réelles sur une partie fermée bornée non vide d'un espace de dimension finie est bornée et atteint ses bornes.</x-thm>
<p>En MP, ce résultat est un cas particulier de la notion générale de compact (Bolzano-Weierstrass, image continue d'un compact, théorème de Heine) ; on y étudie aussi la connexité par arcs. En PSI, on travaille avec les fermés bornés en dimension finie.</p>`]],
exos:[
{t:'Comparaison de normes',s:1,e:R`Montrer que pour \(x\in\mathbb R^n\) : \(\|x\|_\infty\le\|x\|_2\le\sqrt n\,\|x\|_\infty\).`,h:R`Majorer chaque \(x_i^2\) par \(\|x\|_\infty^2\).`,c:R`Si \(|x_j|=\|x\|_\infty\), \(\|x\|_2^2\ge x_j^2=\|x\|_\infty^2\). Et \(\|x\|_2^2=\sum x_i^2\le n\|x\|_\infty^2\).`},
{t:'GLn est ouvert',s:1,e:R`Montrer que \(GL_n(\mathbb R)\) est un ouvert de \(\mathcal M_n(\mathbb R)\).`,h:R`Le déterminant est continu.`,c:R`\(\det\) est polynomial en les coefficients donc continu, et \(GL_n(\mathbb R)=\det^{-1}(\mathbb R^*)\) est l'image réciproque d'un ouvert.`},
{t:'GLn est dense',s:2,e:R`Montrer que \(GL_n(\mathbb C)\) est dense dans \(\mathcal M_n(\mathbb C)\).`,h:R`\(A-\frac1pI_n\) n'est pas inversible seulement si \(\frac1p\) est valeur propre.`,c:R`\(A\) a un nombre fini de valeurs propres, donc pour \(p\) assez grand \(\frac1p\notin\operatorname{Sp}A\) et \(A_p=A-\frac1pI_n\in GL_n(\mathbb C)\). Et \(A_p\to A\).`},
{t:'Une forme linéaire non continue',s:3,e:R`Sur \(\mathbb R[X]\) muni de \(N(P)=\sup_{[0,1]}|P|\), montrer que \(\varphi:P\mapsto P(2)\) n'est pas continue.`,h:R`Tester sur \(X^k\).`,c:R`\(N(X^k)=1\) mais \(\varphi(X^k)=2^k\) n'est pas borné : il n'existe pas de \(C\) avec \(|\varphi(P)|\le CN(P)\). Ceci n'est possible qu'en dimension infinie.`}]});

C.push({id:'series',annee:2,fil:['MP','PSI'],titre:'Séries numériques et familles sommables',sous:'MP · PSI · Analyse',
sections:[
['Séries à termes positifs',R`
<x-thm k="Théorème (comparaison)">Soient \(u_n,v_n\ge0\). Si \(u_n=O(v_n)\) et \(\sum v_n\) converge, alors \(\sum u_n\) converge. Si \(u_n\sim v_n\), les deux séries ont même nature.</x-thm>
<p>Références : \(\sum\frac1{n^\alpha}\) converge si et seulement si \(\alpha\gt1\) (Riemann) ; \(\sum q^n\) converge si et seulement si \(|q|\lt1\).</p>
<x-thm k="Règle de d'Alembert">Si \(\left|\frac{u_{n+1}}{u_n}\right|\to\ell\), la série converge absolument si \(\ell\lt1\) et diverge grossièrement si \(\ell\gt1\). Si \(\ell=1\), on ne peut pas conclure.</x-thm>
<x-thm k="Comparaison série-intégrale">Si \(f\) est continue, positive, décroissante sur \([1,+\infty[\), \(\sum f(n)\) et \(\int_1^{+\infty}f\) ont même nature.</x-thm>`],
['Séries alternées et convergence absolue',R`
<p>Une série absolument convergente est convergente. La réciproque est fausse.</p>
<x-thm k="Critère spécial des séries alternées">Si \((a_n)\) décroît vers 0, \(\sum(-1)^na_n\) converge, et le reste vérifie \(|R_n|\le a_{n+1}\), avec le signe de son premier terme.</x-thm>
<x-met>Pour une série de signe quelconque : tester d'abord la convergence absolue ; sinon, faire un développement asymptotique \(u_n=\frac{(-1)^n}{\sqrt n}+O\big(\frac1{n^{3/2}}\big)\) et traiter chaque morceau.</x-met>`],
['Familles sommables et produit de Cauchy',R`
<p>Une famille \((u_i)_{i\in I}\) indexée par un ensemble dénombrable est sommable si \(\sup_{J\text{ fini}}\sum_{i\in J}|u_i|\lt+\infty\). On peut alors sommer dans n'importe quel ordre et par paquets (théorème de Fubini pour les sommes doubles). Cette notion est au programme de MP ; en PSI on retient surtout le produit de Cauchy.</p>
<x-thm k="Produit de Cauchy">Si \(\sum a_n\) et \(\sum b_n\) convergent absolument, la série de terme général \(c_n=\sum_{k=0}^na_kb_{n-k}\) converge absolument et \(\sum c_n=\big(\sum a_n\big)\big(\sum b_n\big)\).</x-thm>
<p>Application : \(e^ae^b=e^{a+b}\) pour \(a,b\in\mathbb C\).</p>`]],
exos:[
{t:'Règle de d\'Alembert',s:1,e:R`Nature de \(\sum\frac{n!}{n^n}\).`,h:R`\(\frac{u_{n+1}}{u_n}=\big(\frac{n}{n+1}\big)^n\).`,c:R`\(\frac{u_{n+1}}{u_n}=\frac{(n+1)\,n^n}{(n+1)^{n+1}}=\big(1+\frac1n\big)^{-n}\to e^{-1}\lt1\) : la série converge.`},
{t:'Bertrand',s:2,e:R`Nature de \(\sum_{n\ge2}\frac1{n\ln n}\).`,h:R`Comparaison série-intégrale ; une primitive est \(\ln\ln t\).`,c:R`\(f(t)=\frac1{t\ln t}\) est positive décroissante sur \([2,+\infty[\) et \(\int_2^X f=\ln\ln X-\ln\ln2\to+\infty\). La série diverge.`},
{t:'Semi-convergence',s:2,e:R`Montrer que \(\sum\frac{(-1)^n}{\sqrt n}\) converge mais pas absolument.`,h:R`Critère spécial.`,c:R`\(\frac1{\sqrt n}\) décroît vers 0 : convergence par le critère spécial. Mais \(\sum\frac1{\sqrt n}\) est une série de Riemann divergente (\(\alpha=\frac12\)).`},
{t:'Constante d\'Euler',s:3,e:R`Soit \(H_n=\sum_{k=1}^n\frac1k\). Montrer que \(H_n-\ln n\) converge. En déduire \(H_n\sim\ln n\).`,h:R`Étudier la série télescopique \(\sum(u_{n+1}-u_n)\).`,c:R`Avec \(u_n=H_n-\ln n\) : \(u_{n+1}-u_n=\frac1{n+1}-\ln\big(1+\frac1n\big)=\Big(\frac1n-\frac1{n^2}\Big)-\Big(\frac1n-\frac1{2n^2}\Big)+O\big(\frac1{n^3}\big)=-\frac1{2n^2}+O\big(\frac1{n^3}\big)\). Cette série converge absolument, donc \((u_n)\) converge vers un réel \(\gamma\). Alors \(H_n=\ln n+\gamma+o(1)\sim\ln n\).`}]});

C.push({id:'series-fonctions',annee:2,fil:['MP','PSI'],titre:'Suites et séries de fonctions',sous:'MP · PSI · Analyse',
sections:[
['Modes de convergence',R`
<x-def k="Définition">\((f_n)\) converge simplement vers \(f\) sur \(I\) si \(f_n(x)\to f(x)\) pour tout \(x\in I\) ; uniformément si \(\|f_n-f\|_\infty=\sup_I|f_n-f|\to0\). Une série \(\sum u_n\) converge normalement si \(\sum\|u_n\|_\infty\) converge.</x-def>
<p>Normale \(\Rightarrow\) uniforme \(\Rightarrow\) simple. Pour nier la convergence uniforme, on exhibe \(x_n\) avec \(|f_n(x_n)-f(x_n)|\not\to0\).</p>`],
['Théorèmes d\'interversion',R`
<x-thm k="Continuité">Si les \(f_n\) sont continues et convergent uniformément vers \(f\) sur tout segment de \(I\), alors \(f\) est continue.</x-thm>
<x-thm k="Double limite">Si \(f_n\to f\) uniformément sur \(I\) et \(f_n(x)\to\ell_n\) quand \(x\to a\), alors \((\ell_n)\) converge et \(f(x)\to\lim\ell_n\) quand \(x\to a\).</x-thm>
<x-thm k="Intégration sur un segment">Si \(f_n\to f\) uniformément sur \([a,b]\) (fonctions continues), alors \(\int_a^bf_n\to\int_a^bf\).</x-thm>
<x-thm k="Dérivation">Si les \(f_n\) sont \(\mathcal C^1\), \(f_n\to f\) simplement et \(f_n'\to g\) uniformément sur tout segment de \(I\), alors \(f\) est \(\mathcal C^1\) et \(f'=g\).</x-thm>
<p>Les mêmes énoncés valent pour les séries, avec les sommes partielles ; on les applique le plus souvent via la convergence normale.</p>`],
['Approximation',R`
<x-thm k="Théorème de Weierstrass">Toute fonction continue sur un segment est limite uniforme de fonctions polynomiales.</x-thm>
<p>Toute fonction continue par morceaux sur un segment est aussi limite uniforme de fonctions en escalier : c'est ce qui fonde l'intégrale de première année.</p>`]],
exos:[
{t:'Les puissances',s:1,e:R`Étudier la convergence de \(f_n(x)=x^n\) sur \([0,1]\), puis sur \([0,a]\) avec \(0\lt a\lt1\).`,h:R`La limite simple est-elle continue ?`,c:R`Limite simple : 0 sur \([0,1[\), 1 en 1. Elle n'est pas continue alors que les \(f_n\) le sont : pas de convergence uniforme sur \([0,1]\). Sur \([0,a]\), \(\|f_n\|_\infty=a^n\to0\) : convergence uniforme.`},
{t:'Une bosse qui glisse',s:2,e:R`Étudier la convergence de \(f_n(x)=nxe^{-nx}\) sur \(\mathbb R_+\).`,h:R`Étudier les variations de \(f_n\).`,c:R`Pour tout \(x\ge0\), \(f_n(x)\to0\). \(f_n'(x)=ne^{-nx}(1-nx)\) s'annule en \(\frac1n\) et \(f_n(\frac1n)=e^{-1}\). Donc \(\|f_n\|_\infty=e^{-1}\not\to0\) : pas de convergence uniforme sur \(\mathbb R_+\). Sur \([a,+\infty[\), \(a\gt0\), et pour \(n\gt\frac1a\), \(\|f_n\|_\infty=nae^{-na}\to0\).`},
{t:'Continuité de ζ',s:2,e:R`Montrer que \(\zeta(x)=\sum_{n\ge1}\frac1{n^x}\) est continue sur \(]1,+\infty[\).`,h:R`Convergence normale sur \([a,+\infty[\) avec \(a\gt1\).`,c:R`Pour \(x\ge a\gt1\), \(\frac1{n^x}\le\frac1{n^a}\), terme d'une série convergente : convergence normale sur \([a,+\infty[\), donc continuité sur chacun de ces intervalles, donc sur \(]1,+\infty[\).`},
{t:'Limite de ζ en +∞',s:3,e:R`Montrer que \(\zeta(x)\to1\) quand \(x\to+\infty\).`,h:R`Théorème de la double limite sur \([2,+\infty[\).`,c:R`La convergence est normale sur \([2,+\infty[\). Le terme \(n=1\) vaut 1 et, pour \(n\ge2\), \(\frac1{n^x}\to0\). Par double limite, \(\zeta(x)\to1+0=1\).`}]});

C.push({id:'series-entieres',annee:2,fil:['MP','PSI'],titre:'Séries entières',sous:'MP · PSI · Analyse',
sections:[
['Rayon de convergence',R`
<x-thm k="Lemme d'Abel">Si \((a_nr^n)\) est bornée, alors \(\sum a_nz^n\) converge absolument pour \(|z|\lt r\).</x-thm>
<x-def k="Définition">Le rayon de convergence est \(R=\sup\{r\ge0,\ (a_nr^n)\text{ bornée}\}\). La série converge absolument pour \(|z|\lt R\) et diverge grossièrement pour \(|z|\gt R\).</x-def>
<x-met>Si \(a_n\neq0\) et \(\big|\frac{a_{n+1}}{a_n}\big|\to\ell\), alors \(R=\frac1\ell\). Si \(a_n=O(b_n)\), \(R_a\ge R_b\) ; si \(a_n\sim b_n\), \(R_a=R_b\). Les séries \(\sum a_nz^n\) et \(\sum na_nz^n\) ont même rayon.</x-met>`],
['Régularité de la somme',R`
<x-thm k="Théorème">La somme \(f(x)=\sum a_nx^n\) est \(\mathcal C^\infty\) sur \(]-R,R[\), se dérive et s'intègre terme à terme, sans changer le rayon. En particulier \(a_n=\dfrac{f^{(n)}(0)}{n!}\) : les coefficients sont uniques.</x-thm>
<p>La convergence est normale sur tout disque fermé \(|z|\le r\lt R\), ce qui donne la continuité sur le disque ouvert.</p>`],
['Développements usuels',R`
$$e^x=\sum_{n\ge0}\frac{x^n}{n!}\ (R=\infty),\qquad \frac1{1-x}=\sum_{n\ge0}x^n\ (R=1),\qquad \ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n-1}}{n}x^n\ (R=1)$$
$$\cos x=\sum_{n\ge0}\frac{(-1)^nx^{2n}}{(2n)!},\qquad \sin x=\sum_{n\ge0}\frac{(-1)^nx^{2n+1}}{(2n+1)!},\qquad (1+x)^\alpha=\sum_{n\ge0}\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n\ (R=1\text{ si }\alpha\notin\mathbb N)$$
<x-met>Pour développer une fonction : combiner les développements usuels (somme, produit de Cauchy, dérivation, intégration), ou montrer qu'elle est solution d'une équation différentielle et chercher les solutions développables.</x-met>`]],
exos:[
{t:'Somme d\'une série',s:1,e:R`Rayon et somme de \(\sum_{n\ge0}n^2x^n\).`,h:R`Dériver \(\sum x^n\) et multiplier par \(x\), deux fois.`,c:R`\(R=1\) (d'Alembert). \(\sum nx^n=x\big(\frac1{1-x}\big)'=\frac{x}{(1-x)^2}\), puis \(\sum n^2x^n=x\big(\frac{x}{(1-x)^2}\big)'=\frac{x(1+x)}{(1-x)^3}\) sur \(]-1,1[\).`},
{t:'Décomposition en éléments simples',s:1,e:R`Développer en série entière \(f(x)=\frac1{(1-x)(2-x)}\) et donner le rayon.`,h:R`\(f(x)=\frac1{1-x}-\frac1{2-x}\).`,c:R`\(\frac1{2-x}=\frac12\sum\big(\frac x2\big)^n\), donc \(f(x)=\sum_{n\ge0}\Big(1-\frac1{2^{n+1}}\Big)x^n\), avec \(R=1\).`},
{t:'Arctangente',s:2,e:R`Montrer que \(\arctan x=\sum_{n\ge0}\frac{(-1)^nx^{2n+1}}{2n+1}\) pour \(|x|\lt1\).`,h:R`Développer la dérivée.`,c:R`\(\arctan'(x)=\frac1{1+x^2}=\sum(-1)^nx^{2n}\) pour \(|x|\lt1\). On intègre terme à terme sur \([0,x]\), avec \(\arctan0=0\).`},
{t:'Solution développable',s:3,e:R`Trouver les solutions développables en série entière de \(xy''+y'-y=0\).`,h:R`Identifier le coefficient de \(x^n\).`,c:R`Avec \(y=\sum a_nx^n\) : \(xy''+y'=\sum_{n\ge1}n^2a_nx^{n-1}\). L'équation donne \((n+1)^2a_{n+1}=a_n\), donc \(a_n=\frac{a_0}{(n!)^2}\). Le rayon est infini, et les solutions sont \(y=a_0\sum_{n\ge0}\frac{x^n}{(n!)^2}\).`}]});

C.push({id:'integration',annee:2,fil:['MP','PSI'],titre:'Intégration sur un intervalle quelconque',sous:'MP · PSI · Analyse',
sections:[
['Intégrales généralisées',R`
<x-def k="Définition">Pour \(f\) continue par morceaux sur \([a,b[\), \(\int_a^bf\) converge si \(\int_a^xf\) a une limite finie quand \(x\to b\). \(f\) est intégrable si \(\int_a^b|f|\) converge ; l'intégrabilité entraîne la convergence.</x-def>
<p>Références : \(\int_1^{+\infty}\frac{dt}{t^\alpha}\) converge si et seulement si \(\alpha\gt1\) ; \(\int_0^1\frac{dt}{t^\alpha}\) si et seulement si \(\alpha\lt1\) ; \(\int_0^{+\infty}e^{-at}dt\) si et seulement si \(a\gt0\) ; \(\int_0^1\ln t\,dt=-1\).</p>`],
['Comparaison, changement de variable, intégration par parties',R`
<x-thm k="Comparaison">Pour \(f,g\) positives : si \(f=O(g)\) et \(g\) intégrable, alors \(f\) intégrable ; si \(f\sim g\), même nature.</x-thm>
<p>Changement de variable : si \(\varphi\) est une bijection \(\mathcal C^1\) strictement monotone de \(]\alpha,\beta[\) sur \(]a,b[\), \(\int_a^bf(t)dt\) et \(\int_\alpha^\beta f(\varphi(u))|\varphi'(u)|du\) sont de même nature et égales. Intégration par parties : elle est valable dès que le crochet a des limites finies aux bornes.</p>`],
['Convergence dominée',R`
<x-thm k="Théorème de convergence dominée">Si les \(f_n\) sont continues par morceaux, convergent simplement vers \(f\) continue par morceaux, et \(|f_n|\le\varphi\) avec \(\varphi\) intégrable indépendante de \(n\), alors \(\int_If_n\to\int_If\).</x-thm>
<x-thm k="Intégration terme à terme">Si \(\sum u_n\) converge simplement vers une fonction continue par morceaux et \(\sum\int_I|u_n|\lt+\infty\), alors \(\int_I\sum u_n=\sum\int_Iu_n\).</x-thm>`]],
exos:[
{t:'Une intégrale nulle',s:2,e:R`Montrer que \(t\mapsto\frac{\ln t}{1+t^2}\) est intégrable sur \(]0,+\infty[\) et que son intégrale est nulle.`,h:R`Changement de variable \(t=\frac1u\).`,c:R`En 0, \(\big|\frac{\ln t}{1+t^2}\big|\sim|\ln t|\), intégrable. En \(+\infty\), \(\frac{\ln t}{t^2}=o\big(\frac1{t^{3/2}}\big)\). Avec \(t=\frac1u\) : \(I=\int_0^{+\infty}\frac{-\ln u}{1+u^{-2}}\frac{du}{u^2}=-\int_0^{+\infty}\frac{\ln u}{1+u^2}du=-I\), donc \(I=0\).`},
{t:'Fonction Gamma',s:2,e:R`Pour \(x\gt0\), montrer que \(\Gamma(x)=\int_0^{+\infty}t^{x-1}e^{-t}dt\) converge, que \(\Gamma(x+1)=x\Gamma(x)\) et que \(\Gamma(n+1)=n!\).`,h:R`En \(+\infty\), \(t^{x-1}e^{-t}=o(1/t^2)\). Intégration par parties.`,c:R`En 0, \(t^{x-1}e^{-t}\sim t^{x-1}\), intégrable car \(1-x\lt1\). En \(+\infty\), \(t^{x+1}e^{-t}\to0\) donne \(o(1/t^2)\). Par parties, \(\Gamma(x+1)=\big[-t^xe^{-t}\big]_0^{+\infty}+x\int_0^{+\infty}t^{x-1}e^{-t}dt=x\Gamma(x)\). Comme \(\Gamma(1)=1\), récurrence : \(\Gamma(n+1)=n!\).`},
{t:'Convergence dominée',s:2,e:R`Déterminer \(\displaystyle\lim_{n\to\infty}\int_0^{+\infty}\frac{dt}{1+t^n}\).`,h:R`Dominer par 1 sur \([0,1]\) et par \(\frac1{t^2}\) sur \([1,+\infty[\) pour \(n\ge2\).`,c:R`Limite simple : 1 sur \([0,1[\), 0 sur \(]1,+\infty[\). Pour \(n\ge2\), \(\frac1{1+t^n}\le\varphi(t)\) avec \(\varphi=1\) sur \([0,1]\) et \(\frac1{t^2}\) au-delà, intégrable. Par convergence dominée, la limite vaut \(\int_0^11\,dt=1\).`},
{t:'Intégrale de Dirichlet',s:3,e:R`Montrer que \(\int_0^{+\infty}\frac{\sin t}{t}dt\) converge, mais que \(t\mapsto\frac{\sin t}t\) n'est pas intégrable.`,h:R`Parties sur \([1,X]\) ; minorer \(|\sin t|\ge\sin^2t\).`,c:R`En 0 la fonction se prolonge par 1. Sur \([1,X]\) : \(\int_1^X\frac{\sin t}t=\Big[-\frac{\cos t}t\Big]_1^X-\int_1^X\frac{\cos t}{t^2}dt\), et \(\frac{\cos t}{t^2}\) est intégrable : convergence. Puis \(\frac{|\sin t|}t\ge\frac{\sin^2t}t=\frac1{2t}-\frac{\cos2t}{2t}\) ; \(\int\frac{\cos2t}{2t}\) converge (même méthode) et \(\int\frac1{2t}\) diverge, donc pas d'intégrabilité.`}]});

C.push({id:'integrales-parametre',annee:2,fil:['MP','PSI'],titre:'Intégrales à paramètre',sous:'MP · PSI · Analyse',
sections:[
['Continuité',R`
<p>On étudie \(F(x)=\int_If(x,t)\,dt\) pour \(x\in A\).</p>
<x-thm k="Théorème">Si \(f\) est continue en \(x\), continue par morceaux en \(t\), et s'il existe \(\varphi\) intégrable sur \(I\) telle que \(|f(x,t)|\le\varphi(t)\) pour tous \(x,t\), alors \(F\) est continue sur \(A\). Il suffit de la domination sur tout segment de \(A\).</x-thm>`],
['Dérivation (formule de Leibniz)',R`
<x-thm k="Théorème">Si de plus \(\frac{\partial f}{\partial x}\) existe, est continue en \(x\), continue par morceaux en \(t\), et \(\big|\frac{\partial f}{\partial x}(x,t)\big|\le\psi(t)\) avec \(\psi\) intégrable (localement en \(x\)), alors \(F\) est \(\mathcal C^1\) et $$F'(x)=\int_I\frac{\partial f}{\partial x}(x,t)\,dt.$$</x-thm>
<x-met>Pour calculer une intégrale à paramètre : dériver sous l'intégrale, obtenir une équation différentielle simple ou une expression explicite de \(F'\), puis intégrer avec une valeur connue de \(F\).</x-met>`],
['Limites',R`
<p>Pour une limite de \(F\) en un point ou en \(+\infty\), on applique la caractérisation séquentielle et le théorème de convergence dominée à \(f(x_n,\cdot)\) pour toute suite \(x_n\to a\).</p>
<p>Exemple fondamental : \(\Gamma\) est continue et même \(\mathcal C^\infty\) sur \(]0,+\infty[\), avec \(\Gamma^{(k)}(x)=\int_0^{+\infty}(\ln t)^kt^{x-1}e^{-t}dt\).</p>`]],
exos:[
{t:'Continuité de Gamma',s:1,e:R`Montrer que \(\Gamma\) est continue sur \(]0,+\infty[\).`,h:R`Dominer sur \([a,b]\) en séparant \(t\le1\) et \(t\ge1\).`,c:R`Pour \(x\in[a,b]\subset]0,+\infty[\) : \(t^{x-1}\le t^{a-1}\) si \(t\le1\), et \(t^{x-1}\le t^{b-1}\) si \(t\ge1\). Donc \(|t^{x-1}e^{-t}|\le(t^{a-1}+t^{b-1})e^{-t}\), intégrable. Continuité sur tout segment, donc sur \(]0,+\infty[\).`},
{t:'Calcul par dérivation',s:2,e:R`Pour \(x\gt-1\), calculer \(F(x)=\int_0^1\frac{t^x-1}{\ln t}dt\).`,h:R`\(\frac{\partial}{\partial x}\frac{t^x-1}{\ln t}=t^x\).`,c:R`La dérivée partielle est \(t^x\), dominée sur \([a,+\infty[\) (\(a\gt-1\)) par \(t^a\), intégrable sur \(]0,1]\). Donc \(F'(x)=\int_0^1t^xdt=\frac1{x+1}\). Comme \(F(0)=0\), \(F(x)=\ln(1+x)\).`},
{t:'Limite en l\'infini',s:2,e:R`Montrer que \(F(x)=\int_0^{+\infty}\frac{e^{-xt}}{1+t}dt\to0\) quand \(x\to+\infty\).`,h:R`Pour \(x\ge1\), dominer par \(e^{-t}\).`,c:R`Soit \(x_n\to+\infty\), \(x_n\ge1\). \(\frac{e^{-x_nt}}{1+t}\to0\) pour \(t\gt0\) et est majoré par \(e^{-t}\), intégrable. Par convergence dominée, \(F(x_n)\to0\) ; par caractérisation séquentielle, \(F(x)\to0\).`},
{t:'Intégrale de Gauss à paramètre',s:3,e:R`Soit \(F(x)=\int_{-\infty}^{+\infty}e^{-t^2}\cos(xt)\,dt\). Sachant que \(\int_{\mathbb R}e^{-t^2}dt=\sqrt\pi\), montrer que \(F(x)=\sqrt\pi\,e^{-x^2/4}\).`,h:R`Dériver sous l'intégrale puis intégrer par parties.`,c:R`\(|{-t}e^{-t^2}\sin(xt)|\le|t|e^{-t^2}\), intégrable : \(F\) est \(\mathcal C^1\) et \(F'(x)=\int-te^{-t^2}\sin(xt)dt\). Par parties avec \(\big(\tfrac12e^{-t^2}\big)'=-te^{-t^2}\) : \(F'(x)=\Big[\tfrac12e^{-t^2}\sin(xt)\Big]_{-\infty}^{+\infty}-\frac x2\int e^{-t^2}\cos(xt)dt=-\frac x2F(x)\). Donc \(F(x)=F(0)e^{-x^2/4}=\sqrt\pi\,e^{-x^2/4}\).`}]});

/* ===================== 2e ANNÉE : PROBAS, ÉQUA DIFF, CALCUL DIFF ===================== */
C.push({id:'probabilites',annee:2,fil:['MP','PSI'],titre:'Probabilités et variables aléatoires discrètes',sous:'MP · PSI · Probabilités',
sections:[
['Espaces probabilisés',R`
<x-def k="Définition">Une probabilité sur \((\Omega,\mathcal A)\), où \(\mathcal A\) est une tribu, est une application \(P:\mathcal A\to[0,1]\) avec \(P(\Omega)=1\) et \(P\big(\bigcup A_n\big)=\sum P(A_n)\) pour des \(A_n\) deux à deux disjoints (σ-additivité).</x-def>
<p>Continuité monotone : si \((A_n)\) est croissante, \(P(\bigcup A_n)=\lim P(A_n)\) ; si elle est décroissante, \(P(\bigcap A_n)=\lim P(A_n)\).</p>
<x-thm k="Probabilités totales, Bayes">Si \((B_n)\) est un système complet d'événements, \(P(A)=\sum_nP(A\mid B_n)P(B_n)\) et \(P(B_k\mid A)=\dfrac{P(A\mid B_k)P(B_k)}{\sum_nP(A\mid B_n)P(B_n)}\).</x-thm>`],
['Variables aléatoires discrètes',R`
<p>\(X\) admet une espérance si \(\sum x\,P(X=x)\) converge absolument ; formule de transfert : \(E(f(X))=\sum f(x)P(X=x)\) sous réserve de convergence absolue. L'espérance est linéaire ; si \(X,Y\) sont indépendantes, \(E(XY)=E(X)E(Y)\) et \(V(X+Y)=V(X)+V(Y)\).</p>
<x-def k="Lois usuelles">Géométrique \(\mathcal G(p)\) : \(P(X=k)=(1-p)^{k-1}p\), \(k\ge1\), \(E=\frac1p\), \(V=\frac{1-p}{p^2}\).<br>Poisson \(\mathcal P(\lambda)\) : \(P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}\), \(E=V=\lambda\).</x-def>
<x-thm k="Inégalités">Markov : \(P(|X|\ge a)\le\frac{E(|X|)}a\). Bienaymé-Tchebychev : \(P(|X-E(X)|\ge\varepsilon)\le\frac{V(X)}{\varepsilon^2}\). Loi faible des grands nombres : pour \(X_i\) indépendantes de même loi avec variance, \(P\Big(\big|\frac{S_n}n-m\big|\ge\varepsilon\Big)\to0\).</x-thm>`],
['Fonctions génératrices',R`
<x-def k="Définition">Pour \(X\) à valeurs dans \(\mathbb N\), \(G_X(t)=E(t^X)=\sum_nP(X=n)t^n\), de rayon au moins 1. La fonction génératrice caractérise la loi.</x-def>
<x-thm k="Théorème">\(X\) admet une espérance si et seulement si \(G_X\) est dérivable en 1, et alors \(E(X)=G_X'(1)\). Si \(X\) et \(Y\) sont indépendantes, \(G_{X+Y}=G_XG_Y\).</x-thm>`]],
exos:[
{t:'Une loi sur ℕ* sans espérance',s:1,e:R`Déterminer \(c\) pour que \(P(X=n)=\frac c{n(n+1)}\), \(n\ge1\), définisse la loi d'une variable aléatoire \(X\) à valeurs dans \(\mathbb N^*\). Calculer \(P(X\ge n)\). La variable \(X\) admet-elle une espérance ?`,h:R`\(\frac1{n(n+1)}=\frac1n-\frac1{n+1}\).`,c:R`La somme \(\sum_{n\ge1}\frac1{n(n+1)}=\sum_{n\ge1}\big(\frac1n-\frac1{n+1}\big)\) télescope et vaut 1, donc \(c=1\). De même \(P(X\ge n)=\sum_{k\ge n}\big(\frac1k-\frac1{k+1}\big)=\frac1n\). Enfin \(nP(X=n)=\frac1{n+1}\) et \(\sum\frac1{n+1}\) diverge : \(X\) n'a pas d'espérance, bien qu'elle soit finie presque sûrement.`},
{t:'Espérance d\'une loi géométrique',s:2,e:R`Calculer \(G_X\) pour \(X\sim\mathcal G(p)\) et en déduire \(E(X)\).`,h:R`Série géométrique, avec \(q=1-p\).`,c:R`\(G_X(t)=\sum_{k\ge1}q^{k-1}pt^k=\dfrac{pt}{1-qt}\) pour \(|t|\lt\frac1q\). \(G_X'(t)=\dfrac{p}{(1-qt)^2}\), donc \(E(X)=G_X'(1)=\dfrac p{p^2}=\dfrac1p\).`},
{t:'Somme de lois de Poisson',s:2,e:R`Soient \(X\sim\mathcal P(\lambda)\) et \(Y\sim\mathcal P(\mu)\) indépendantes. Déterminer la loi de \(X+Y\).`,h:R`Fonctions génératrices.`,c:R`\(G_X(t)=\sum e^{-\lambda}\frac{(\lambda t)^k}{k!}=e^{\lambda(t-1)}\). Par indépendance, \(G_{X+Y}=e^{(\lambda+\mu)(t-1)}\), qui est la fonction génératrice de \(\mathcal P(\lambda+\mu)\). Comme elle caractérise la loi, \(X+Y\sim\mathcal P(\lambda+\mu)\).`},
{t:'Combien de lancers ?',s:3,e:R`On lance \(n\) fois une pièce de probabilité \(p\) inconnue d'être pile. Combien de lancers suffisent pour que la fréquence de pile soit à moins de \(0{,}01\) de \(p\) avec une probabilité d'au moins 95 % ?`,h:R`Bienaymé-Tchebychev et \(p(1-p)\le\frac14\).`,c:R`\(F_n=\frac{S_n}n\) avec \(S_n\sim\mathcal B(n,p)\) : \(E(F_n)=p\), \(V(F_n)=\frac{p(1-p)}n\le\frac1{4n}\). Donc \(P(|F_n-p|\ge0{,}01)\le\frac1{4n\times10^{-4}}\). Il suffit que \(\frac{10^4}{4n}\le0{,}05\), soit \(n\ge50\,000\).`}]});

C.push({id:'equations-differentielles',annee:2,fil:['MP','PSI'],titre:'Équations différentielles linéaires',sous:'MP · PSI · Analyse',
sections:[
['Systèmes différentiels linéaires',R`
<x-thm k="Théorème de Cauchy linéaire">Si \(A:I\to\mathcal M_n(\mathbb K)\) et \(B:I\to\mathbb K^n\) sont continues, pour tous \(t_0\in I\), \(X_0\in\mathbb K^n\), le problème \(X'=A(t)X+B(t)\), \(X(t_0)=X_0\) a une unique solution sur \(I\). L'ensemble des solutions de l'équation homogène est un espace vectoriel de dimension \(n\).</x-thm>
<p>À coefficients constants, les solutions de \(X'=AX\) sont \(t\mapsto e^{tA}X_0\) avec \(e^{M}=\sum\frac{M^k}{k!}\). Si \(A=PDP^{-1}\) est diagonalisable, on pose \(Y=P^{-1}X\) et le système devient découplé : \(y_i'=\lambda_iy_i\).</p>`],
['Équations scalaires d\'ordre 2',R`
<p>Pour \(y''+a(t)y'+b(t)y=c(t)\) avec \(a,b,c\) continues, les solutions de l'équation homogène forment un plan vectoriel. Deux solutions \(y_1,y_2\) en forment une base si et seulement si leur wronskien \(W=y_1y_2'-y_1'y_2\) ne s'annule pas.</p>
<x-met>Variation des constantes : on cherche \(y=\lambda y_1+\mu y_2\) avec \(\lambda'y_1+\mu'y_2=0\) et \(\lambda'y_1'+\mu'y_2'=c\). Si une solution \(y_1\) ne s'annule pas, on peut aussi poser \(y=zy_1\) : l'équation en \(z'\) est d'ordre 1.</x-met>`],
['Recherche de solutions particulières',R`
<p>On cherche des solutions polynomiales, de la forme \(t^r\) (équations d'Euler \(t^2y''+aty'+by=0\)), ou développables en série entière. Sur un intervalle où le coefficient de \(y''\) s'annule, on résout sur chaque sous-intervalle puis on étudie le recollement.</p>`]],
exos:[
{t:'Système à coefficients constants',s:1,e:R`Résoudre \(x'=x+2y\), \(y'=2x+y\).`,h:R`La matrice a été diagonalisée dans le chapitre Réduction.`,c:R`\(A=\begin{pmatrix}1&2\\2&1\end{pmatrix}\) a pour valeurs propres 3 et \(-1\), vecteurs propres \((1,1)\) et \((1,-1)\). Les solutions sont \(\begin{pmatrix}x\\y\end{pmatrix}=\alpha e^{3t}\begin{pmatrix}1\\1\end{pmatrix}+\beta e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}\), \(\alpha,\beta\in\mathbb R\).`},
{t:'Exponentielle d\'un bloc de Jordan',s:2,e:R`Calculer \(e^{tA}\) pour \(A=\begin{pmatrix}a&1\\0&a\end{pmatrix}\).`,h:R`\(A=aI+N\) avec \(N^2=0\), et \(aI\) commute avec \(N\).`,c:R`Comme \(aI\) et \(N\) commutent, \(e^{tA}=e^{ta}e^{tN}=e^{ta}(I+tN)=e^{ta}\begin{pmatrix}1&t\\0&1\end{pmatrix}\).`},
{t:'Équation d\'Euler',s:2,e:R`Résoudre \(t^2y''-2ty'+2y=0\) sur \(]0,+\infty[\).`,h:R`Chercher \(y=t^r\).`,c:R`\(y=t^r\) convient si et seulement si \(r(r-1)-2r+2=0\), soit \((r-1)(r-2)=0\). \(t\) et \(t^2\) sont indépendantes (wronskien \(t^2\neq0\)) et l'espace des solutions est de dimension 2 : \(y=\alpha t+\beta t^2\).`},
{t:'Variation des constantes',s:3,e:R`Résoudre \(y''+y=\frac1{\cos t}\) sur \(]-\frac\pi2,\frac\pi2[\).`,h:R`\(\lambda'\cos t+\mu'\sin t=0\), \(-\lambda'\sin t+\mu'\cos t=\frac1{\cos t}\).`,c:R`Le système donne \(\lambda'=-\tan t\), \(\mu'=1\), donc \(\lambda=\ln(\cos t)\), \(\mu=t\). Solution générale : \(y=\cos t\,\ln(\cos t)+t\sin t+\alpha\cos t+\beta\sin t\).`}]});

C.push({id:'calcul-differentiel',annee:2,fil:['MP','PSI'],titre:'Calcul différentiel',sous:'MP · PSI · Analyse',
sections:[
['Différentielle',R`
<x-def k="Définition">\(f:U\subset\mathbb R^n\to\mathbb R^p\) (\(U\) ouvert) est différentiable en \(a\) s'il existe \(df(a)\in\mathcal L(\mathbb R^n,\mathbb R^p)\) telle que \(f(a+h)=f(a)+df(a)(h)+o(h)\).</x-def>
<x-thm k="Théorème">Si les dérivées partielles existent et sont continues sur \(U\) (\(f\) de classe \(\mathcal C^1\)), \(f\) est différentiable et \(df(a)(h)=\sum_{i}\frac{\partial f}{\partial x_i}(a)h_i\). Pour \(f\) à valeurs réelles, \(df(a)(h)=\langle\nabla f(a),h\rangle\).</x-thm>
<p>L'existence des dérivées partielles seule n'entraîne même pas la continuité (voir exercice 1).</p>`],
['Règle de la chaîne',R`
<x-thm k="Théorème">\(d(g\circ f)(a)=dg(f(a))\circ df(a)\). Le long d'un arc : \((f\circ\gamma)'(t)=df(\gamma(t))(\gamma'(t))\). En coordonnées : \(\frac{\partial(g\circ f)}{\partial x_j}=\sum_k\frac{\partial g}{\partial y_k}\frac{\partial f_k}{\partial x_j}\).</x-thm>
<p>Pour \(f\) de classe \(\mathcal C^2\), le théorème de Schwarz donne \(\frac{\partial^2f}{\partial x_i\partial x_j}=\frac{\partial^2f}{\partial x_j\partial x_i}\) : la matrice hessienne est symétrique.</p>
<x-met>Équations aux dérivées partielles : un changement de variables (polaires \(x=r\cos\theta\), \(y=r\sin\theta\), ou linéaire) ramène à une équation où une seule dérivée partielle apparaît, que l'on intègre.</x-met>`],
['Extrema',R`
<x-thm k="Condition nécessaire">Si \(f\) (différentiable sur l'ouvert \(U\)) a un extremum local en \(a\), alors \(\nabla f(a)=0\) : \(a\) est un point critique.</x-thm>
<x-thm k="Condition du second ordre">Soit \(f\) de classe \(\mathcal C^2\) et \(a\) critique, de hessienne \(H\). Si \(\operatorname{Sp}H\subset\mathbb R_+^*\), minimum local strict ; si \(\operatorname{Sp}H\subset\mathbb R_-^*\), maximum local strict ; si \(H\) a une valeur propre de chaque signe, ce n'est pas un extremum (point col). En dimension 2 : \(\det H\gt0\) et \(\operatorname{tr}H\gt0\) donnent un minimum, \(\det H\lt0\) un col.</x-thm>`]],
exos:[
{t:'Dérivées partielles sans continuité',s:1,e:R`Soit \(f(x,y)=\frac{xy}{x^2+y^2}\) et \(f(0,0)=0\). Montrer que \(f\) admet des dérivées partielles en \((0,0)\) mais n'y est pas continue.`,h:R`Regarder \(f(t,0)\) puis \(f(t,t)\).`,c:R`\(f(t,0)=f(0,t)=0\), donc les deux dérivées partielles en 0 sont nulles. Mais \(f(t,t)=\frac12\not\to0\) : \(f\) n'est pas continue en 0.`},
{t:'Extremum d\'une fonction quadratique',s:1,e:R`Trouver les extrema de \(f(x,y)=x^2+xy+y^2-3x\).`,h:R`Point critique, puis hessienne.`,c:R`\(\nabla f=(2x+y-3,\ x+2y)=0\) donne \((2,-1)\). \(H=\begin{pmatrix}2&1\\1&2\end{pmatrix}\) a pour valeurs propres 1 et 3 : minimum local, \(f(2,-1)=-3\). C'est un minimum global car \(f(2+u,-1+v)=-3+u^2+uv+v^2\) et \(u^2+uv+v^2\ge0\).`},
{t:'Points critiques',s:2,e:R`Étudier les extrema de \(f(x,y)=x^3+y^3-3xy\).`,h:R`Les points critiques vérifient \(y=x^2\) et \(x=y^2\).`,c:R`\(\nabla f=(3x^2-3y,\ 3y^2-3x)=0\) donne \(x^4=x\) : points \((0,0)\) et \((1,1)\). \(H=\begin{pmatrix}6x&-3\\-3&6y\end{pmatrix}\). En \((0,0)\), \(\det H=-9\lt0\) : col. En \((1,1)\), \(\det H=27\gt0\), \(\operatorname{tr}H=12\gt0\) : minimum local, de valeur \(-1\). Ce n'est pas un minimum global car \(f(x,0)=x^3\to-\infty\).`},
{t:'Une équation aux dérivées partielles',s:3,e:R`Déterminer les \(f\) de classe \(\mathcal C^1\) sur \(U=\mathbb R_+^*\times\mathbb R\) telles que \(x\frac{\partial f}{\partial x}+y\frac{\partial f}{\partial y}=0\).`,h:R`Passer en polaires : \(g(r,\theta)=f(r\cos\theta,r\sin\theta)\).`,c:R`Avec \(\theta\in]-\frac\pi2,\frac\pi2[\) : \(r\frac{\partial g}{\partial r}=r\cos\theta\,\partial_xf+r\sin\theta\,\partial_yf=x\partial_xf+y\partial_yf=0\). Donc \(g\) ne dépend que de \(\theta\), et \(f(x,y)=h\big(\frac yx\big)\) avec \(h\) de classe \(\mathcal C^1\) sur \(\mathbb R\). Réciproquement, ces fonctions conviennent.`}]});
}
