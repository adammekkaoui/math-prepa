/* Cours MP détaillés (rédaction originale) */
{const R=String.raw;const C=window.CHAPITRES;
const setSections=(id,extra,sections)=>{const c=C.find(x=>x.id===id);if(c){c.sections=sections;Object.assign(c,extra)}else console.warn("chapitre absent",id)};
const newChap=c=>{if(!C.find(x=>x.id===c.id))C.push(c)};
/* ===================== COURS MP DÉTAILLÉS : ALGÈBRE ===================== */
setSections('algebre-generale',{titre:'Structures algébriques usuelles'},[
['Groupes et sous-groupes',R`
<x-def k="Définition">Un groupe est un ensemble \(G\) muni d'une loi interne associative, admettant un neutre \(e\), et dans lequel tout élément \(x\) a un symétrique \(x^{-1}\). Une partie \(H\) est un sous-groupe si \(e\in H\) et si \(xy^{-1}\in H\) pour tous \(x,y\in H\).</x-def>
<p>L'intersection d'une famille de sous-groupes est un sous-groupe. Le sous-groupe engendré par une partie \(A\), noté \(\langle A\rangle\), est le plus petit sous-groupe contenant \(A\) : c'est l'intersection de tous les sous-groupes qui contiennent \(A\), et c'est aussi l'ensemble des produits finis d'éléments de \(A\) et de leurs inverses.</p>
<x-def k="Morphisme">\(f:G\to G'\) est un morphisme de groupes si \(f(xy)=f(x)f(y)\). Alors \(f(e)=e'\), \(f(x^{-1})=f(x)^{-1}\), l'image directe ou réciproque d'un sous-groupe est un sous-groupe, et \(f\) est injectif si et seulement si \(\ker f=\{e\}\).</x-def>
<x-thm k="Théorème (sous-groupes de ℤ)">Les sous-groupes de \((\mathbb Z,+)\) sont exactement les \(n\mathbb Z\), \(n\in\mathbb N\).</x-thm>
<x-dem>Soit \(H\ne\{0\}\) un sous-groupe et \(n\) le plus petit élément strictement positif de \(H\). On a \(n\mathbb Z\subset H\). Pour \(a\in H\), la division euclidienne \(a=nq+r\), \(0\le r\lt n\), donne \(r=a-nq\in H\), donc \(r=0\) par minimalité de \(n\).</x-dem>`],
['Groupes monogènes, ordre d\'un élément',R`
<x-def k="Définition">Un groupe est monogène s'il est engendré par un seul élément, et cyclique s'il est de plus fini. L'ordre d'un élément \(x\) est le cardinal de \(\langle x\rangle\).</x-def>
<x-thm k="Théorème">Soit \(x\in G\). Le morphisme \(\varphi:k\mapsto x^k\) de \(\mathbb Z\) dans \(G\) a pour noyau un sous-groupe \(d\mathbb Z\). Si \(d=0\), \(x\) est d'ordre infini et \(\langle x\rangle\simeq\mathbb Z\). Sinon \(x\) est d'ordre \(d\), \(\langle x\rangle=\{e,x,\dots,x^{d-1}\}\simeq\mathbb Z/d\mathbb Z\), et $$x^k=e\iff d\mid k.$$</x-thm>
<x-thm k="Théorème de Lagrange">Si \(G\) est fini et \(H\) un sous-groupe de \(G\), alors \(|H|\) divise \(|G|\). En particulier l'ordre de tout élément divise \(|G|\), et \(x^{|G|}=e\).</x-thm>
<x-dem>Les classes \(xH=\{xh:h\in H\}\) ont toutes \(|H|\) éléments (\(h\mapsto xh\) est bijective) et forment une partition de \(G\) : deux classes sont égales ou disjointes. Si elles sont \(m\), on a \(|G|=m|H|\).</x-dem>
<x-thm k="Classification des groupes monogènes">Tout groupe monogène infini est isomorphe à \(\mathbb Z\) ; tout groupe cyclique d'ordre \(n\) est isomorphe à \(\mathbb Z/n\mathbb Z\) et à \(\mathbb U_n\). Les générateurs de \(\mathbb Z/n\mathbb Z\) sont les \(\bar k\) avec \(k\wedge n=1\).</x-thm>`],
['Anneaux et idéaux',R`
<x-def k="Définition">Un anneau \((A,+,\times)\) est un groupe abélien pour \(+\), muni d'une seconde loi associative, distributive sur \(+\), avec un neutre \(1\). Il est intègre s'il est commutatif, non nul, et sans diviseur de zéro. Un corps est un anneau commutatif non nul où tout élément non nul est inversible.</x-def>
<x-def k="Idéal">Dans un anneau commutatif \(A\), un idéal \(I\) est un sous-groupe additif tel que \(ax\in I\) pour tous \(a\in A\), \(x\in I\). Le noyau d'un morphisme d'anneaux est un idéal. L'idéal engendré par \(x\) est \(xA\).</x-def>
<p>Un idéal qui contient 1 (ou un inversible) est l'anneau entier. Dans \(\mathbb Z\), les idéaux sont les \(n\mathbb Z\) : on dit que \(\mathbb Z\) est <i>principal</i>. On relit alors l'arithmétique : \(a\mathbb Z+b\mathbb Z=(a\wedge b)\mathbb Z\) (Bézout) et \(a\mathbb Z\cap b\mathbb Z=(a\vee b)\mathbb Z\).</p>`],
['L\'anneau ℤ/nℤ',R`
<x-thm k="Théorème">\(\bar k\) est inversible dans \(\mathbb Z/n\mathbb Z\) si et seulement si \(k\wedge n=1\). Par conséquent \(\mathbb Z/n\mathbb Z\) est un corps si et seulement si \(n\) est premier, et c'est alors aussi le seul cas où il est intègre.</x-thm>
<x-thm k="Théorème chinois">Si \(m\wedge n=1\), l'application \(\bar x\mapsto(\dot x,\tilde x)\) est un isomorphisme d'anneaux de \(\mathbb Z/mn\mathbb Z\) sur \(\mathbb Z/m\mathbb Z\times\mathbb Z/n\mathbb Z\).</x-thm>
<x-dem>C'est un morphisme bien défini. Si \(x\equiv0\) modulo \(m\) et \(n\), alors \(mn\mid x\) car \(m\wedge n=1\) : il est injectif, et les deux ensembles ont \(mn\) éléments.</x-dem>
<x-met>Pour résoudre \(x\equiv a\ [m]\), \(x\equiv b\ [n]\) avec \(mu+nv=1\) : \(x_0=bmu+anv\) convient, et les solutions sont \(x_0+mn\mathbb Z\).</x-met>
<x-def k="Indicatrice d'Euler">\(\varphi(n)\) est le nombre d'inversibles de \(\mathbb Z/n\mathbb Z\). Le théorème chinois donne \(\varphi(mn)=\varphi(m)\varphi(n)\) si \(m\wedge n=1\), et \(\varphi(p^k)=p^k-p^{k-1}\), d'où $$\varphi(n)=n\prod_{p\mid n}\Big(1-\frac1p\Big).$$</x-def>
<x-thm k="Théorème d'Euler">Si \(a\wedge n=1\), alors \(a^{\varphi(n)}\equiv1\ [n]\). (Lagrange dans le groupe des inversibles, d'ordre \(\varphi(n)\).) Pour \(n=p\) premier, c'est le petit théorème de Fermat.</x-thm>`],
['Arithmétique de 𝕂[X]',R`
<x-thm k="Théorème">\(\mathbb K[X]\) est principal : tout idéal non nul est de la forme \(P\,\mathbb K[X]\) pour un unique \(P\) unitaire.</x-thm>
<x-dem>Prendre \(P\) unitaire de degré minimal dans l'idéal \(I\) ; la division euclidienne de \(A\in I\) par \(P\) a un reste dans \(I\) de degré \(\lt\deg P\), donc nul.</x-dem>
<p>On en déduit le PGCD unitaire, Bézout (\(A\wedge B=1\iff AU+BV=1\)), le lemme de Gauss, et la décomposition unique de tout polynôme en produit d'un scalaire et d'irréductibles unitaires. Sur \(\mathbb C\) les irréductibles sont de degré 1 ; sur \(\mathbb R\), de degré 1 ou 2 à discriminant négatif.</p>
<x-met>Deux polynômes de \(\mathbb C[X]\) sont premiers entre eux si et seulement s'ils n'ont aucune racine commune.</x-met>`],
['Algèbres',R`
<x-def k="Définition">Une \(\mathbb K\)-algèbre est un ensemble muni d'une structure d'espace vectoriel et d'anneau, compatibles : \(\lambda(ab)=(\lambda a)b=a(\lambda b)\). Exemples : \(\mathbb K[X]\), \(\mathcal M_n(\mathbb K)\), \(\mathcal L(E)\), \(\mathbb K^{\mathbb N}\).</x-def>
<p>Pour \(a\) dans une algèbre \(\mathcal A\), l'application \(P\mapsto P(a)\) est un morphisme d'algèbres de \(\mathbb K[X]\) dans \(\mathcal A\). Son image \(\mathbb K[a]\) est la plus petite sous-algèbre contenant \(a\), et elle est commutative. Son noyau est un idéal : l'idéal des polynômes annulateurs de \(a\), qui sert de point de départ à la réduction.</p>`]]);

setSections('algebre-lineaire',{},[
['Somme directe de plusieurs sous-espaces',R`
<x-def k="Définition">Les sous-espaces \(F_1,\dots,F_p\) sont en somme directe si l'application \((x_1,\dots,x_p)\mapsto x_1+\dots+x_p\) de \(F_1\times\dots\times F_p\) dans \(F_1+\dots+F_p\) est injective, c'est-à-dire si \(x_1+\dots+x_p=0\) avec \(x_i\in F_i\) impose \(x_i=0\) pour tout \(i\).</x-def>
<x-thm k="Caractérisations en dimension finie">Les assertions suivantes sont équivalentes :<br>(i) la somme \(\sum F_i\) est directe ;<br>(ii) \(\dim\sum F_i=\sum\dim F_i\) ;<br>(iii) la concaténation de bases des \(F_i\) est une base de \(\sum F_i\) (base adaptée).</x-thm>
<x-met>Pour plus de deux sous-espaces, vérifier \(F_i\cap F_j=\{0\}\) deux à deux ne suffit pas : trois droites distinctes d'un plan ont des intersections deux à deux nulles mais ne sont pas en somme directe. Le bon critère est \(F_k\cap(F_1+\dots+F_{k-1})=\{0\}\) pour tout \(k\).</x-met>`],
['Construire une application linéaire',R`
<x-thm k="Théorème">Si \(E=\bigoplus_{i=1}^pE_i\) et si \(u_i\in\mathcal L(E_i,F)\) pour chaque \(i\), il existe une unique \(u\in\mathcal L(E,F)\) dont la restriction à chaque \(E_i\) est \(u_i\).</x-thm>
<p>Cas particulier : une application linéaire est déterminée par l'image d'une base, et ces images peuvent être choisies librement. Les projecteurs \(p_i\) associés à une décomposition \(E=\bigoplus E_i\) vérifient \(\sum p_i=\mathrm{id}\) et \(p_ip_j=\delta_{ij}p_i\).</p>`],
['Calcul par blocs',R`
<p>Une décomposition \(E=E_1\oplus E_2\) et une base adaptée découpent la matrice de \(u\) en quatre blocs. Le produit par blocs se calcule comme un produit ordinaire, à condition que les tailles soient compatibles et que l'on respecte l'ordre des facteurs.</p>
<x-thm k="Sous-espaces stables">\(E_1\) est stable par \(u\) si et seulement si, dans une base adaptée, la matrice de \(u\) est triangulaire par blocs \(\begin{pmatrix}A&B\\0&D\end{pmatrix}\). Les deux espaces sont stables si et seulement si elle est diagonale par blocs.</x-thm>
<x-thm k="Déterminant par blocs">\(\det\begin{pmatrix}A&B\\0&D\end{pmatrix}=\det A\cdot\det D\) pour \(A\) et \(D\) carrées.</x-thm>
<x-dem>Si \(A\) n'est pas inversible, les premières colonnes sont liées et le déterminant est nul. Sinon $$\begin{pmatrix}A&B\\0&D\end{pmatrix}=\begin{pmatrix}A&0\\0&I\end{pmatrix}\begin{pmatrix}I&A^{-1}B\\0&D\end{pmatrix},$$ et on développe chaque facteur suivant les lignes ou colonnes de l'identité.</x-dem>
<x-met>Attention : en général \(\det\begin{pmatrix}A&B\\C&D\end{pmatrix}\ne\det A\det D-\det B\det C\).</x-met>`],
['Trace, rang et matrices équivalentes',R`
<x-thm k="Propriétés de la trace">\(\operatorname{tr}(AB)=\operatorname{tr}(BA)\). Donc deux matrices semblables ont même trace, ce qui permet de définir la trace d'un endomorphisme. La trace d'un projecteur est égale à son rang.</x-thm>
<x-thm k="Caractérisation du rang">\(A\in\mathcal M_{n,p}(\mathbb K)\) est de rang \(r\) si et seulement si elle est équivalente à \(J_r=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}\). Deux matrices de même taille sont équivalentes si et seulement si elles ont le même rang. Le rang est aussi la taille maximale d'une matrice carrée inversible extraite.</x-thm>
<x-def k="Hyperplans">Un hyperplan est le noyau d'une forme linéaire non nulle. Deux formes définissent le même hyperplan si et seulement si elles sont proportionnelles. En dimension \(n\), l'intersection de \(m\) hyperplans est de dimension au moins \(n-m\).</x-def>`],
['Polynômes d\'endomorphismes',R`
<p>Pour \(u\in\mathcal L(E)\) et \(P=\sum a_kX^k\), on pose \(P(u)=\sum a_ku^k\) (avec \(u^0=\mathrm{id}\)). Alors \((PQ)(u)=P(u)\circ Q(u)=Q(u)\circ P(u)\) : deux polynômes en \(u\) commutent, et \(\ker P(u)\), \(\operatorname{Im}P(u)\) sont stables par \(u\).</p>
<x-def k="Polynôme minimal">En dimension finie, \(\mathcal L(E)\) est de dimension \(n^2\), donc \(\mathrm{id},u,\dots,u^{n^2}\) sont liés : \(u\) a un polynôme annulateur non nul. L'idéal des annulateurs est engendré par un unique polynôme unitaire \(\pi_u\), le polynôme minimal. Les annulateurs de \(u\) sont exactement les multiples de \(\pi_u\), et \(\dim\mathbb K[u]=\deg\pi_u\).</x-def>
<x-thm k="Valeurs propres et annulateurs">Si \(P(u)=0\), toute valeur propre de \(u\) est racine de \(P\). Les racines de \(\pi_u\) sont exactement les valeurs propres de \(u\).</x-thm>
<x-dem>Si \(u(x)=\lambda x\) avec \(x\ne0\), alors \(P(u)(x)=P(\lambda)x\), donc \(P(\lambda)=0\). Réciproquement si \(\pi_u(\lambda)=0\), écrivons \(\pi_u=(X-\lambda)Q\) ; \(Q(u)\ne0\) par minimalité, et pour \(y=Q(u)(x)\ne0\) on a \((u-\lambda\mathrm{id})(y)=0\).</x-dem>`],
['Lemme des noyaux',R`
<x-thm k="Lemme de décomposition des noyaux">Si \(P_1,\dots,P_k\) sont deux à deux premiers entre eux et \(P=P_1\cdots P_k\), alors $$\ker P(u)=\bigoplus_{i=1}^k\ker P_i(u).$$ Les projecteurs associés sont des polynômes en \(u\).</x-thm>
<x-dem>Pour deux facteurs : écrivons \(P_1U+P_2V=1\). Pour \(x\in\ker P(u)\), \(x=P_1U(u)(x)+P_2V(u)(x)\), où \(P_2(u)\big(P_1U(u)(x)\big)=U(u)P(u)(x)=0\) : le premier terme est dans \(\ker P_2(u)\), le second dans \(\ker P_1(u)\). Si \(x\in\ker P_1(u)\cap\ker P_2(u)\), la même identité donne \(x=0\). Le cas général s'obtient par récurrence, car \(P_k\) est premier avec \(P_1\cdots P_{k-1}\).</x-dem>
<x-met>Application type : si \(u^2=u\), alors \(X(X-1)\) annule \(u\) et \(E=\ker u\oplus\ker(u-\mathrm{id})\) ; si \(u^2=\mathrm{id}\) (et \(\operatorname{car}\mathbb K\ne2\)), \(E=\ker(u-\mathrm{id})\oplus\ker(u+\mathrm{id})\).</x-met>`]]);

setSections('reduction',{},[
['Éléments propres',R`
<x-def k="Définition">\(\lambda\in\mathbb K\) est valeur propre de \(u\in\mathcal L(E)\) s'il existe \(x\ne0\) tel que \(u(x)=\lambda x\) ; \(x\) est alors un vecteur propre. Le sous-espace propre est \(E_\lambda(u)=\ker(u-\lambda\mathrm{id})\) et le spectre \(\operatorname{Sp}(u)\) l'ensemble des valeurs propres.</x-def>
<x-thm k="Théorème">Des sous-espaces propres associés à des valeurs propres deux à deux distinctes sont en somme directe. En particulier une famille de vecteurs propres associés à des valeurs propres distinctes est libre, et en dimension \(n\) il y a au plus \(n\) valeurs propres.</x-thm>
<x-dem>Par récurrence sur le nombre \(p\) de valeurs propres. Si \(\sum_{i=1}^px_i=0\) avec \(x_i\in E_{\lambda_i}\), on applique \(u-\lambda_p\mathrm{id}\) : \(\sum_{i\lt p}(\lambda_i-\lambda_p)x_i=0\), donc \(x_i=0\) pour \(i\lt p\) par hypothèse de récurrence, puis \(x_p=0\).</x-dem>
<x-thm k="Endomorphismes qui commutent">Si \(uv=vu\), tout sous-espace propre de \(u\) (et plus généralement \(\ker P(u)\) et \(\operatorname{Im}P(u)\)) est stable par \(v\).</x-thm>`],
['Polynôme caractéristique',R`
<x-def k="Définition">Pour \(A\in\mathcal M_n(\mathbb K)\), \(\chi_A=\det(XI_n-A)\). C'est un polynôme unitaire de degré \(n\) : $$\chi_A=X^n-\operatorname{tr}(A)X^{n-1}+\dots+(-1)^n\det A.$$ Deux matrices semblables ont même polynôme caractéristique, d'où la définition de \(\chi_u\).</x-def>
<p>Les valeurs propres sont les racines de \(\chi_u\). La multiplicité algébrique \(m(\lambda)\) est la multiplicité de \(\lambda\) comme racine ; la multiplicité géométrique est \(\dim E_\lambda\).</p>
<x-thm k="Théorème">\(1\le\dim E_\lambda(u)\le m(\lambda)\).</x-thm>
<x-dem>Dans une base qui commence par une base de \(E_\lambda\) (dimension \(d\)), la matrice de \(u\) est \(\begin{pmatrix}\lambda I_d&B\\0&D\end{pmatrix}\), donc \(\chi_u=(X-\lambda)^d\chi_D\) et \(d\le m(\lambda)\).</x-dem>
<p>Si \(F\) est stable par \(u\), le polynôme caractéristique de la restriction \(u_F\) divise \(\chi_u\) ; de même pour le polynôme minimal.</p>
<x-thm k="Théorème de Cayley-Hamilton">\(\chi_u(u)=0\). Donc \(\pi_u\) divise \(\chi_u\), et \(\deg\pi_u\le n\).</x-thm>
<x-dem>Soit \(x\ne0\) et \(k\) le plus grand entier tel que \((x,u(x),\dots,u^{k-1}(x))\) soit libre. Le sous-espace \(F\) qu'elle engendre est stable, et \(u^k(x)=\sum_{i\lt k}a_iu^i(x)\). Dans une base complétée, la matrice de \(u_F\) est une matrice compagnon de polynôme caractéristique \(P=X^k-\sum a_iX^i\), et \(P(u)(x)=0\). Comme \(P\) divise \(\chi_u\), \(\chi_u(u)(x)=0\), pour tout \(x\).</x-dem>`],
['Diagonalisation',R`
<x-def k="Définition">\(u\) est diagonalisable s'il existe une base de vecteurs propres, c'est-à-dire si \(E=\bigoplus_{\lambda\in\operatorname{Sp}u}E_\lambda\). Une matrice est diagonalisable si elle est semblable à une matrice diagonale.</x-def>
<x-thm k="Caractérisations">Les assertions suivantes sont équivalentes :<br>(i) \(u\) est diagonalisable ;<br>(ii) \(\sum_\lambda\dim E_\lambda=n\) ;<br>(iii) \(\chi_u\) est scindé et \(\dim E_\lambda=m(\lambda)\) pour toute valeur propre ;<br>(iv) \(u\) admet un polynôme annulateur scindé à racines simples ;<br>(v) \(\pi_u\) est scindé à racines simples.</x-thm>
<x-dem>(iv)⇒(i) : si \(P=\prod(X-\mu_j)\) à racines simples annule \(u\), le lemme des noyaux donne \(E=\ker P(u)=\bigoplus\ker(u-\mu_j\mathrm{id})\). (i)⇒(v) : \(\prod_{\lambda\in\operatorname{Sp}u}(X-\lambda)\) annule \(u\) sur chaque sous-espace propre, donc sur \(E\).</x-dem>
<p>Condition suffisante : si \(\chi_u\) est scindé à racines simples, \(u\) est diagonalisable avec des sous-espaces propres de dimension 1.</p>
<x-thm k="Restriction">Si \(u\) est diagonalisable et \(F\) stable par \(u\), alors \(u_F\) est diagonalisable (son polynôme minimal divise \(\pi_u\)).</x-thm>
<x-met>Pour diagonaliser \(A\) : calculer \(\chi_A\), ses racines, puis une base de chaque \(\ker(A-\lambda I)\). Si les dimensions totalisent \(n\), \(P\) a ces vecteurs en colonnes et \(P^{-1}AP=D\), d'où \(A^k=PD^kP^{-1}\). Penser aussi à chercher un polynôme annulateur simple (\(A^2=A\), \(A^3=A\)…), souvent plus rapide.</x-met>`],
['Trigonalisation',R`
<x-thm k="Théorème">\(u\) est trigonalisable si et seulement si \(\chi_u\) est scindé, si et seulement s'il admet un polynôme annulateur scindé. En particulier toute matrice de \(\mathcal M_n(\mathbb C)\) est trigonalisable.</x-thm>
<x-dem>Si \(\chi_u\) est scindé, il a une racine \(\lambda\) et un vecteur propre \(e_1\). Dans une base \((e_1,\dots)\), la matrice est \(\begin{pmatrix}\lambda&*\\0&B\end{pmatrix}\) avec \(\chi_B\) scindé (il divise \(\chi_u\)). On trigonalise \(B\) par récurrence.</x-dem>
<p>Si \(A\) est trigonalisable, de valeurs propres \(\lambda_1,\dots,\lambda_n\) comptées avec multiplicité : \(\operatorname{tr}A=\sum\lambda_i\), \(\det A=\prod\lambda_i\), et les valeurs propres de \(P(A)\) sont les \(P(\lambda_i)\). Ces relations restent vraies pour une matrice réelle en raisonnant dans \(\mathbb C\).</p>`],
['Nilpotence et sous-espaces caractéristiques',R`
<x-def k="Nilpotent">\(u\) est nilpotent s'il existe \(k\) avec \(u^k=0\) ; le plus petit tel \(k\) est l'indice de nilpotence, et il est au plus \(n\).</x-def>
<x-thm k="Théorème">\(u\) est nilpotent si et seulement s'il est trigonalisable avec une seule valeur propre, 0, c'est-à-dire si \(\chi_u=X^n\). Il est alors semblable à une matrice triangulaire supérieure stricte.</x-thm>
<x-thm k="Sous-espaces caractéristiques">Si \(\chi_u=\prod_{i=1}^p(X-\lambda_i)^{m_i}\) est scindé, on pose \(N_i=\ker(u-\lambda_i\mathrm{id})^{m_i}\). Alors \(E=\bigoplus N_i\), chaque \(N_i\) est stable, de dimension \(m_i\), et \(u_{N_i}=\lambda_i\mathrm{id}+n_i\) avec \(n_i\) nilpotent.</x-thm>
<x-dem>Lemme des noyaux appliqué à \(\chi_u\) (Cayley-Hamilton). La restriction de \(u\) à \(N_i\) est annulée par \((X-\lambda_i)^{m_i}\), donc n'a que \(\lambda_i\) comme valeur propre, et la somme des dimensions est \(n\), ce qui force \(\dim N_i=m_i\).</x-dem>
<p>Conséquence : tout endomorphisme à polynôme caractéristique scindé est semblable à une matrice diagonale par blocs, chaque bloc étant de la forme \(\lambda_iI+T_i\) avec \(T_i\) triangulaire stricte.</p>`],
['Applications classiques',R`
<x-met>Suites récurrentes linéaires : \(X_{n+1}=AX_n\) donne \(X_n=A^nX_0\), et \(A^n\) se calcule par diagonalisation, ou par la division euclidienne \(X^n=Q\pi_A+R\) qui donne \(A^n=R(A)\) avec \(\deg R\lt\deg\pi_A\).</x-met>
<x-met>Systèmes différentiels \(X'=AX\) : si \(A=PDP^{-1}\), le changement d'inconnue \(Y=P^{-1}X\) découple le système en \(y_i'=\lambda_iy_i\).</x-met>
<x-met>Commutant : si \(u\) a \(n\) valeurs propres distinctes, les endomorphismes qui commutent avec \(u\) sont exactement les polynômes en \(u\), et ils forment un espace de dimension \(n\) (voir le DS « Commutant »).</x-met>`]]);

setSections('euclidien',{titre:'Espaces euclidiens et leurs endomorphismes'},[
['Produit scalaire et orthogonalité',R`
<x-def k="Définition">Un produit scalaire sur un \(\mathbb R\)-espace \(E\) est une forme bilinéaire symétrique, positive (\(\langle x,x\rangle\ge0\)) et définie (\(\langle x,x\rangle=0\Rightarrow x=0\)). Un espace euclidien est un espace préhilbertien réel de dimension finie.</x-def>
<x-thm k="Inégalité de Cauchy-Schwarz">\(|\langle x,y\rangle|\le\|x\|\,\|y\|\), avec égalité si et seulement si \(x\) et \(y\) sont liés.</x-thm>
<x-dem>Si \(y\ne0\), le trinôme \(t\mapsto\|x+ty\|^2=\|y\|^2t^2+2t\langle x,y\rangle+\|x\|^2\) est positif, donc son discriminant est négatif. L'égalité correspond à une racine double, soit \(x+ty=0\).</x-dem>
<p>Exemples : \(\langle X,Y\rangle=X^TY\) sur \(\mathbb R^n\) ; \(\langle A,B\rangle=\operatorname{tr}(A^TB)\) sur \(\mathcal M_n(\mathbb R)\) ; \(\langle f,g\rangle=\int_a^bfg\) sur \(\mathcal C([a,b],\mathbb R)\). Identités utiles : polarisation \(\langle x,y\rangle=\frac14(\|x+y\|^2-\|x-y\|^2)\), parallélogramme \(\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2\), Pythagore pour une famille orthogonale.</p>
<x-thm k="Gram-Schmidt">Toute famille libre \((e_1,\dots,e_p)\) se transforme en une famille orthonormée \((\varepsilon_1,\dots,\varepsilon_p)\) telle que \(\operatorname{Vect}(\varepsilon_1,\dots,\varepsilon_k)=\operatorname{Vect}(e_1,\dots,e_k)\) pour tout \(k\), et \(\langle e_k,\varepsilon_k\rangle\gt0\). Tout espace euclidien admet une base orthonormée.</x-thm>`],
['Projection orthogonale',R`
<x-thm k="Théorème">Si \(F\) est un sous-espace de dimension finie de \(E\) préhilbertien, alors \(E=F\oplus F^\perp\). Si \((e_1,\dots,e_p)\) est une base orthonormée de \(F\), le projeté orthogonal de \(x\) est $$p_F(x)=\sum_{i=1}^p\langle e_i,x\rangle e_i.$$</x-thm>
<x-thm k="Distance à un sous-espace">\(d(x,F)=\inf_{y\in F}\|x-y\|\) est atteinte en l'unique point \(p_F(x)\), et \(d(x,F)^2=\|x\|^2-\|p_F(x)\|^2\).</x-thm>
<x-dem>Pour \(y\in F\), \(x-y=(x-p_F(x))+(p_F(x)-y)\) avec le premier terme dans \(F^\perp\) et le second dans \(F\). Pythagore donne \(\|x-y\|^2=\|x-p_F(x)\|^2+\|p_F(x)-y\|^2\).</x-dem>
<x-met>Calculer \(\inf_{a,b}\int_0^1(x^2-ax-b)^2dx\) revient à projeter \(X^2\) sur \(\mathbb R_1[X]\) : chercher \(P=aX+b\) avec \(X^2-P\perp1\) et \(X^2-P\perp X\), deux équations linéaires.</x-met>
<x-thm k="Inégalité de Bessel">Pour une famille orthonormée \((e_i)\) quelconque, \(\sum_i\langle e_i,x\rangle^2\le\|x\|^2\).</x-thm>`],
['Matrices orthogonales et isométries',R`
<x-def k="Définition">\(u\in\mathcal L(E)\) est une isométrie (ou endomorphisme orthogonal) si \(\|u(x)\|=\|x\|\) pour tout \(x\), ce qui équivaut à \(\langle u(x),u(y)\rangle=\langle x,y\rangle\). Une matrice \(M\) est orthogonale si \(M^TM=I_n\) : ses colonnes forment une base orthonormée de \(\mathbb R^n\).</x-def>
<p>\(u\) est une isométrie si et seulement si sa matrice dans une base orthonormée est orthogonale, si et seulement si \(u\) envoie une (toute) base orthonormée sur une base orthonormée. Les isométries forment le groupe \(O(E)\) ; celles de déterminant 1 forment \(SO(E)\). Une isométrie a un déterminant égal à \(\pm1\) et ses valeurs propres réelles valent \(\pm1\).</p>
<x-thm k="Isométries du plan">Les matrices de \(SO_2(\mathbb R)\) sont les rotations \(R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}\), et \(R_\theta R_\varphi=R_{\theta+\varphi}\). Celles de \(O_2(\mathbb R)\setminus SO_2(\mathbb R)\) sont les réflexions \(\begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}\).</x-thm>
<x-thm k="Réduction des isométries">Pour \(u\in O(E)\), il existe une base orthonormée dans laquelle la matrice de \(u\) est diagonale par blocs, avec des blocs \((1)\), \((-1)\) et des rotations \(R_\theta\). En dimension 3, une isométrie directe est une rotation autour d'un axe.</x-thm>
<x-met>Pour une rotation de \(\mathbb R^3\) de matrice \(M\) : l'axe est \(\ker(M-I)\), et l'angle vérifie \(\operatorname{tr}M=1+2\cos\theta\). Le signe de \(\sin\theta\) est celui de \(\det(a,x,Mx)\) pour \(a\) dirigeant l'axe et \(x\) non colinéaire.</x-met>`],
['Adjoint et endomorphismes autoadjoints',R`
<x-thm k="Adjoint">Pour \(u\in\mathcal L(E)\), \(E\) euclidien, il existe un unique \(u^*\in\mathcal L(E)\) tel que \(\langle u(x),y\rangle=\langle x,u^*(y)\rangle\). Dans une base orthonormée, \(\operatorname{Mat}(u^*)=\operatorname{Mat}(u)^T\).</x-thm>
<p>Propriétés : \((u^*)^*=u\), \((uv)^*=v^*u^*\), \(\ker u^*=(\operatorname{Im}u)^\perp\), et si \(F\) est stable par \(u\), \(F^\perp\) est stable par \(u^*\).</p>
<x-def k="Autoadjoint">\(u\) est autoadjoint (ou symétrique) si \(u^*=u\), ce qui équivaut à une matrice symétrique en base orthonormée. Les projecteurs orthogonaux sont les projecteurs autoadjoints.</x-def>`],
['Théorème spectral',R`
<x-thm k="Théorème spectral">Tout endomorphisme autoadjoint d'un espace euclidien est diagonalisable dans une base orthonormée. Matriciellement : pour \(S\in\mathcal S_n(\mathbb R)\), il existe \(P\in O_n(\mathbb R)\) et \(D\) diagonale réelle avec \(S=PDP^T\).</x-thm>
<x-dem>Les valeurs propres complexes de \(S\) sont réelles : si \(SZ=\lambda Z\), \(Z\ne0\), alors \(\bar Z^TSZ=\lambda\|Z\|^2\) est réel car égal à son conjugué (\(S\) réelle symétrique). Donc \(u\) a un vecteur propre \(e_1\) unitaire. La droite \(\mathbb Re_1\) est stable, donc son orthogonal aussi (car \(u^*=u\)), et la restriction de \(u\) à cet hyperplan est encore autoadjointe : on conclut par récurrence.</x-dem>
<p>Conséquence : les sous-espaces propres d'un endomorphisme autoadjoint sont deux à deux orthogonaux et leur somme est \(E\).</p>`],
['Endomorphismes autoadjoints positifs',R`
<x-def k="Définition">\(u\) autoadjoint est positif si \(\langle u(x),x\rangle\ge0\) pour tout \(x\), défini positif si de plus l'égalité impose \(x=0\). On note \(\mathcal S_n^+(\mathbb R)\) et \(\mathcal S_n^{++}(\mathbb R)\) les ensembles de matrices correspondants.</x-def>
<x-thm k="Caractérisation spectrale">\(S\in\mathcal S_n(\mathbb R)\) est positive si et seulement si \(\operatorname{Sp}S\subset\mathbb R_+\), définie positive si et seulement si \(\operatorname{Sp}S\subset\mathbb R_+^*\).</x-thm>
<x-thm k="Encadrement de Rayleigh">Si \(\lambda_1\le\dots\le\lambda_n\) sont les valeurs propres de \(S\), alors \(\lambda_1\|X\|^2\le X^TSX\le\lambda_n\|X\|^2\), avec égalité pour des vecteurs propres associés.</x-thm>
<x-met>Pour toute \(A\in\mathcal M_{n,p}(\mathbb R)\), \(A^TA\) est symétrique positive (car \(X^TA^TAX=\|AX\|^2\)), et définie positive si et seulement si \(A\) est de rang \(p\). Toute \(S\in\mathcal S_n^+\) a une unique racine carrée dans \(\mathcal S_n^+\).</x-met>`]]);
/* ===================== COURS MP DÉTAILLÉS : ANALYSE 1 ===================== */
newChap({id:'denombrabilite',annee:2,fil:['MP'],titre:'Dénombrabilité et familles sommables',sous:'MP · Ensembles et analyse',
sections:[
['Rappels sur les ensembles finis',R`
<x-def k="Définition">Un ensemble \(E\) est fini s'il existe \(n\in\mathbb N\) et une bijection de \([\![1,n]\!]\) sur \(E\). L'entier \(n\), unique, est le cardinal de \(E\).</x-def>
<x-thm k="Principes de dénombrement">Pour \(E\), \(F\) finis : \(|E\cup F|=|E|+|F|-|E\cap F|\), \(|E\times F|=|E||F|\), \(|F^E|=|F|^{|E|}\), \(|\mathcal P(E)|=2^{|E|}\). Si \(|E|=|F|\), une application de \(E\) dans \(F\) est injective si et seulement si elle est surjective, si et seulement si elle est bijective.</x-thm>
<x-met>Principe des bergers : si chaque élément de \(F\) a exactement \(k\) antécédents par \(f:E\to F\), alors \(|E|=k|F|\). Principe des tiroirs : si \(|E|\gt|F|\), aucune application de \(E\) dans \(F\) n'est injective.</x-met>`],
['Ensembles dénombrables',R`
<x-def k="Définition">Un ensemble est dénombrable s'il est en bijection avec \(\mathbb N\), au plus dénombrable s'il est fini ou dénombrable.</x-def>
<x-thm k="Théorème">Toute partie de \(\mathbb N\) est au plus dénombrable. Un ensemble est au plus dénombrable si et seulement s'il s'injecte dans \(\mathbb N\), si et seulement s'il est vide ou image d'une surjection de \(\mathbb N\).</x-thm>
<x-dem>Une partie infinie \(A\) de \(\mathbb N\) s'énumère en ordre croissant : \(a_0=\min A\), \(a_{k+1}=\min(A\setminus\{a_0,\dots,a_k\})\). Cela définit une bijection strictement croissante de \(\mathbb N\) sur \(A\).</x-dem>
<x-thm k="Règles opératoires">Un produit fini d'ensembles dénombrables est dénombrable ; une réunion au plus dénombrable d'ensembles au plus dénombrables est au plus dénombrable. Ainsi \(\mathbb Z\), \(\mathbb N^2\), \(\mathbb Q\), \(\mathbb Q[X]\) et l'ensemble des nombres algébriques sont dénombrables.</x-thm>
<x-dem>\((p,q)\mapsto2^p3^q\) est une injection de \(\mathbb N^2\) dans \(\mathbb N\) (unicité de la décomposition en facteurs premiers). Pour \(\mathbb Q\), \(\frac pq\mapsto(p,q)\) avec la fraction irréductible et \(q\gt0\) injecte \(\mathbb Q\) dans \(\mathbb Z\times\mathbb N\).</x-dem>`],
['Ensembles non dénombrables',R`
<x-thm k="Théorème de Cantor">Il n'existe aucune surjection d'un ensemble \(E\) sur \(\mathcal P(E)\). En particulier \(\mathcal P(\mathbb N)\) et \(\{0,1\}^{\mathbb N}\) ne sont pas dénombrables.</x-thm>
<x-dem>Si \(f:E\to\mathcal P(E)\), la partie \(A=\{x\in E:x\notin f(x)\}\) n'a pas d'antécédent : si \(A=f(a)\), alors \(a\in A\iff a\notin f(a)=A\), absurde.</x-dem>
<x-thm k="Théorème">\(\mathbb R\) n'est pas dénombrable.</x-thm>
<x-dem>Argument diagonal : si \((x_n)\) énumérait \([0,1[\), on construit \(y\) dont la \(n\)-ième décimale diffère de celle de \(x_n\) et n'est ni 0 ni 9 (pour éviter les doubles écritures). Alors \(y\ne x_n\) pour tout \(n\).</x-dem>`],
['Familles sommables',R`
<x-def k="Famille positive">Pour une famille \((a_i)_{i\in I}\) de \([0,+\infty]\) indexée par un ensemble au plus dénombrable, on pose \(\sum_{i\in I}a_i=\sup\{\sum_{i\in J}a_i:J\subset I\text{ fini}\}\). La famille est sommable si cette somme est finie.</x-def>
<x-thm k="Sommation par paquets (cas positif)">Si \(I=\bigsqcup_{k\in K}I_k\) (partition), alors \(\sum_{i\in I}a_i=\sum_{k\in K}\sum_{i\in I_k}a_i\) dans \([0,+\infty]\). Aucune hypothèse de convergence n'est requise.</x-thm>
<x-def k="Famille complexe">\((a_i)\) est sommable si \((|a_i|)\) l'est. On définit alors la somme en séparant parties réelle et imaginaire, positives et négatives.</x-def>
<x-thm k="Théorème">Pour une famille sommable, la somme ne dépend pas de l'ordre de sommation, et la sommation par paquets est valable. Pour \(I=\mathbb N\), la sommabilité équivaut à la convergence absolue de la série.</x-thm>
<x-thm k="Théorème de Fubini">Si \((a_{m,n})\) est sommable (ce qui se vérifie par \(\sum_m\sum_n|a_{m,n}|\lt\infty\)), alors \(\sum_m\sum_na_{m,n}=\sum_n\sum_ma_{m,n}\).</x-thm>
<x-met>Produit de Cauchy : si \(\sum a_n\) et \(\sum b_n\) convergent absolument, la série de terme \(c_n=\sum_{k=0}^na_kb_{n-k}\) converge absolument et \(\sum c_n=\big(\sum a_n\big)\big(\sum b_n\big)\). C'est ce qui donne \(e^{a+b}=e^ae^b\).</x-met>`]],
exos:[
{t:'ℤ est dénombrable',s:1,e:R`Donner une bijection explicite de \(\mathbb N\) sur \(\mathbb Z\).`,h:R`Alterner les signes.`,c:R`\(f(2k)=k\) et \(f(2k+1)=-k-1\). Les entiers pairs donnent \(\mathbb N\), les impairs donnent les négatifs strictement, chacun une seule fois.`},
{t:'Une somme double',s:2,e:R`Calculer \(\sum_{(p,q)\in\mathbb N^{*2}}\frac1{2^{p+q}}\) et \(\sum_{n\ge2}\big(\zeta(n)-1\big)\).`,h:R`Sommation par paquets, terme positifs.`,c:R`La première somme vaut \(\big(\sum_{p\ge1}2^{-p}\big)^2=1\). Pour la seconde, \(\sum_{n\ge2}\sum_{k\ge2}\frac1{k^n}=\sum_{k\ge2}\frac{1/k^2}{1-1/k}=\sum_{k\ge2}\frac1{k(k-1)}=1\), l'interversion étant licite pour des termes positifs.`},
{t:'Partitions et somme infinie',s:2,e:R`Montrer que l'ensemble des parties finies de \(\mathbb N\) est dénombrable, alors que \(\mathcal P(\mathbb N)\) ne l'est pas.`,h:R`Écriture binaire.`,c:R`\(A\mapsto\sum_{k\in A}2^k\) est une bijection de l'ensemble des parties finies sur \(\mathbb N\) (unicité de l'écriture binaire). Pour \(\mathcal P(\mathbb N)\), c'est le théorème de Cantor.`},
{t:'Points de discontinuité d\'une fonction monotone',s:3,e:R`Soit \(f:\mathbb R\to\mathbb R\) croissante. Montrer que l'ensemble de ses points de discontinuité est au plus dénombrable.`,h:R`En un point de discontinuité \(a\), l'intervalle \(]f(a^-),f(a^+)[\) est non vide et contient un rationnel.`,c:R`En chaque point \(a\), \(f\) a des limites à gauche et à droite avec \(f(a^-)\le f(a)\le f(a^+)\), et \(f\) est discontinue en \(a\) si et seulement si \(f(a^-)\lt f(a^+)\). Choisissons alors \(q(a)\in\mathbb Q\cap]f(a^-),f(a^+)[\). Pour \(a\lt b\), \(f(a^+)\le f(b^-)\), donc les intervalles sont disjoints et \(q\) est injective. L'ensemble des discontinuités s'injecte dans \(\mathbb Q\).`}]});

setSections('evn',{},[
['Normes',R`
<x-def k="Définition">Une norme sur un \(\mathbb K\)-espace \(E\) est une application \(N:E\to\mathbb R_+\) telle que \(N(x)=0\Rightarrow x=0\), \(N(\lambda x)=|\lambda|N(x)\) et \(N(x+y)\le N(x)+N(y)\). On en déduit \(|N(x)-N(y)|\le N(x-y)\).</x-def>
<p>Normes de référence :</p>
<ul><li>sur \(\mathbb K^n\) : \(\|x\|_1=\sum|x_i|\), \(\|x\|_2=\sqrt{\sum|x_i|^2}\), \(\|x\|_\infty=\max|x_i|\) ;</li>
<li>sur \(\mathcal C([a,b],\mathbb K)\) : \(\|f\|_1=\int_a^b|f|\), \(\|f\|_2=\sqrt{\int_a^b|f|^2}\), \(\|f\|_\infty=\sup|f|\) ;</li>
<li>sur \(\mathcal B(X,\mathbb K)\), fonctions bornées sur un ensemble \(X\) : la norme uniforme \(\|f\|_\infty\) ;</li>
<li>sur \(\mathcal M_n(\mathbb K)\) : toute norme de \(\mathbb K^{n^2}\), et les normes subordonnées \(\|A\|=\sup_{\|x\|=1}\|Ax\|\), qui vérifient \(\|AB\|\le\|A\|\|B\|\).</li></ul>
<p>Sur un produit \(E_1\times\dots\times E_p\) d'espaces normés, on utilise \(\|(x_1,\dots,x_p)\|=\max\|x_i\|_i\).</p>`],
['Boules, ouverts, fermés',R`
<x-def k="Définitions">Boule ouverte \(B(a,r)=\{x:\|x-a\|\lt r\}\), boule fermée \(B_f(a,r)\) avec \(\le\). Une partie \(U\) est ouverte si elle contient une boule ouverte autour de chacun de ses points. Une partie est fermée si son complémentaire est ouvert. Une partie est bornée si elle est contenue dans une boule.</x-def>
<p>Une réunion quelconque d'ouverts et une intersection finie d'ouverts sont des ouverts. Une intersection quelconque de fermés et une réunion finie de fermés sont des fermés. Une boule ouverte est ouverte, une boule fermée est fermée.</p>
<x-thm k="Caractérisation séquentielle des fermés">\(F\) est fermé si et seulement si toute suite d'éléments de \(F\) qui converge dans \(E\) a sa limite dans \(F\).</x-thm>
<x-def k="Adhérence, intérieur">L'adhérence \(\bar A\) est le plus petit fermé contenant \(A\) ; c'est l'ensemble des limites de suites de \(A\). L'intérieur \(\mathring A\) est le plus grand ouvert contenu dans \(A\). \(A\) est dense dans \(E\) si \(\bar A=E\).</x-def>`],
['Comparaison de normes',R`
<x-def k="Définition">\(N_2\) domine \(N_1\) s'il existe \(C\gt0\) avec \(N_1\le CN_2\). Les deux normes sont équivalentes si chacune domine l'autre.</x-def>
<p>Si \(N_1\le CN_2\), toute suite qui converge pour \(N_2\) converge pour \(N_1\) vers la même limite, et tout ouvert pour \(N_1\) est ouvert pour \(N_2\). Deux normes équivalentes définissent donc les mêmes suites convergentes, les mêmes ouverts, fermés, parties bornées et fonctions continues.</p>
<x-met>Pour montrer que \(N_1\) ne domine pas \(N_2\), exhiber une suite \((x_n)\) avec \(\frac{N_2(x_n)}{N_1(x_n)}\to+\infty\). Sur \(\mathcal C([0,1])\), \(f_n(t)=t^n\) donne \(\|f_n\|_1=\frac1{n+1}\) et \(\|f_n\|_\infty=1\) : la norme \(\|\cdot\|_1\) ne domine pas \(\|\cdot\|_\infty\).</x-met>
<x-thm k="Théorème (admis ici, prouvé dans le chapitre de topologie)">En dimension finie, toutes les normes sont équivalentes.</x-thm>`],
['Suites et séries dans un espace normé',R`
<x-def k="Définition">\((u_n)\) converge vers \(\ell\) si \(\|u_n-\ell\|\to0\). La limite est unique, une suite convergente est bornée, et les opérations usuelles (somme, produit par un scalaire convergent) passent à la limite.</x-def>
<p>En dimension finie, une suite converge si et seulement si chacune de ses coordonnées dans une base converge. Une série \(\sum u_n\) converge si la suite de ses sommes partielles converge ; elle converge absolument si \(\sum\|u_n\|\) converge.</p>
<x-thm k="Théorème">En dimension finie, une série absolument convergente est convergente, et \(\big\|\sum u_n\big\|\le\sum\|u_n\|\).</x-thm>
<x-met>Exemple essentiel : dans \(\mathcal M_n(\mathbb K)\) avec une norme sous-multiplicative, \(\sum\frac{A^k}{k!}\) converge absolument car \(\big\|\frac{A^k}{k!}\big\|\le\frac{\|A\|^k}{k!}\). Sa somme est \(\exp(A)\). De même \(\sum A^k\) converge si \(\|A\|\lt1\), vers \((I-A)^{-1}\).</x-met>`],
['Limites et continuité',R`
<x-def k="Définition">\(f:A\subset E\to F\) tend vers \(\ell\) en \(a\in\bar A\) si \(\forall\varepsilon\gt0,\ \exists\eta\gt0,\ \forall x\in A,\ \|x-a\|\le\eta\Rightarrow\|f(x)-\ell\|\le\varepsilon\). \(f\) est continue en \(a\in A\) si elle tend vers \(f(a)\).</x-def>
<x-thm k="Caractérisation séquentielle">\(f\) tend vers \(\ell\) en \(a\) si et seulement si \(f(x_n)\to\ell\) pour toute suite \((x_n)\) de \(A\) tendant vers \(a\).</x-thm>
<x-def k="Lipschitz">\(f\) est \(k\)-lipschitzienne si \(\|f(x)-f(y)\|\le k\|x-y\|\). Une fonction lipschitzienne est continue. La norme est 1-lipschitzienne, la distance à une partie aussi.</x-def>
<x-thm k="Image réciproque">\(f:E\to F\) est continue si et seulement si l'image réciproque de tout ouvert (resp. fermé) est un ouvert (resp. fermé).</x-thm>
<x-met>Conséquence pratique : \(\{x:f(x)=0\}\) et \(\{x:f(x)\le0\}\) sont fermés et \(\{x:f(x)\gt0\}\) est ouvert dès que \(f\) est continue. Ainsi \(GL_n(\mathbb K)=\det^{-1}(\mathbb K^*)\) est ouvert et \(O_n(\mathbb R)\) est fermé.</x-met>`],
['Fonctions vectorielles d\'une variable réelle',R`
<p>Pour \(f:I\to F\), \(F\) de dimension finie, on dérive et on intègre coordonnée par coordonnée dans une base. Les règles usuelles restent vraies, avec une précaution pour les produits : si \(B\) est bilinéaire, \(B(f,g)'=B(f',g)+B(f,g')\). Ainsi \((\langle f,g\rangle)'=\langle f',g\rangle+\langle f,g'\rangle\) et \((AB)'=A'B+AB'\) pour des fonctions matricielles.</p>
<x-thm k="Inégalité des accroissements finis">Si \(f\) est de classe \(\mathcal C^1\) sur \([a,b]\) et \(\|f'\|\le k\), alors \(\|f(b)-f(a)\|\le k(b-a)\). L'égalité des accroissements finis, elle, est fausse pour les fonctions vectorielles : \(t\mapsto e^{it}\) sur \([0,2\pi]\).</x-thm>
<x-thm k="Formules de Taylor">Taylor avec reste intégral et l'inégalité de Taylor-Lagrange restent valables ; Taylor-Young aussi : \(f(a+h)=\sum_{k=0}^n\frac{h^k}{k!}f^{(k)}(a)+o(h^n)\) pour \(f\) de classe \(\mathcal C^n\).</x-thm>`]]);

newChap({id:'topologie',annee:2,fil:['MP'],titre:'Compléments de topologie',sous:'MP · Analyse',
sections:[
['Densité et topologie relative',R`
<x-def k="Densité">\(A\) est dense dans \(B\) si \(B\subset\bar A\), c'est-à-dire si tout élément de \(B\) est limite d'une suite de \(A\). Exemples : \(\mathbb Q\) et \(\mathbb R\setminus\mathbb Q\) sont denses dans \(\mathbb R\) ; \(GL_n(\mathbb K)\) est dense dans \(\mathcal M_n(\mathbb K)\).</x-def>
<x-dem>Pour \(GL_n\) : \(A-\frac1kI_n\) est inversible dès que \(\frac1k\) n'est pas valeur propre de \(A\), donc pour \(k\) assez grand (il y a au plus \(n\) valeurs propres), et \(A-\frac1kI_n\to A\).</x-dem>
<x-thm k="Prolongement des égalités">Deux fonctions continues qui coïncident sur une partie dense sont égales. Exemple : \(\chi_{AB}=\chi_{BA}\) se démontre pour \(A\) inversible (\(AB\) et \(BA\) sont alors semblables), puis s'étend par densité et continuité.</x-thm>
<p>Topologie relative : pour \(A\subset E\), un ouvert de \(A\) est l'intersection de \(A\) avec un ouvert de \(E\). Une fonction \(f:A\to F\) est continue si et seulement si l'image réciproque de tout ouvert de \(F\) est un ouvert relatif de \(A\).</p>`],
['Valeurs d\'adhérence et compacité',R`
<x-def k="Valeur d'adhérence">\(\ell\) est valeur d'adhérence de \((u_n)\) si c'est la limite d'une suite extraite \((u_{\varphi(n)})\). Une suite qui converge a une seule valeur d'adhérence, sa limite ; une suite qui a deux valeurs d'adhérence diverge.</x-def>
<x-def k="Partie compacte">\(K\subset E\) est compacte si toute suite de \(K\) admet une valeur d'adhérence dans \(K\) (propriété de Bolzano-Weierstrass).</x-def>
<x-thm k="Propriétés">Une partie compacte est fermée et bornée. Un fermé contenu dans un compact est compact. Un produit fini de compacts est compact. Une suite d'un compact converge si et seulement si elle a une unique valeur d'adhérence.</x-thm>
<x-thm k="Théorème">En dimension finie, les compacts sont exactement les fermés bornés. En particulier les segments de \(\mathbb R\), les sphères et boules fermées de \(\mathbb K^n\), et \(O_n(\mathbb R)\) sont compacts.</x-thm>
<x-dem>Une suite bornée de \(\mathbb K^n\) a des coordonnées bornées ; on extrait successivement (Bolzano-Weierstrass dans \(\mathbb R\) ou \(\mathbb C\)) une sous-suite dont la première coordonnée converge, puis la deuxième, etc. \(O_n(\mathbb R)\) est fermé (image réciproque de \(\{I_n\}\) par \(M\mapsto M^TM\)) et borné (colonnes unitaires).</x-dem>`],
['Continuité sur un compact',R`
<x-thm k="Théorème des bornes atteintes">L'image d'un compact par une fonction continue est compacte. En particulier une fonction continue d'un compact non vide dans \(\mathbb R\) est bornée et atteint ses bornes.</x-thm>
<x-thm k="Théorème de Heine">Une fonction continue sur un compact y est uniformément continue : \[\forall\varepsilon>0,\ \exists\eta>0,\ \forall x,y\in K,\quad \|x-y\|\le\eta\Rightarrow\|f(x)-f(y)\|\le\varepsilon.\]</x-thm>
<x-dem>Sinon, il existe \(\varepsilon\) et des suites \(x_n,y_n\) avec \(\|x_n-y_n\|\le\frac1n\) et \(\|f(x_n)-f(y_n)\|\gt\varepsilon\). Quitte à extraire, \(x_n\to a\in K\), donc \(y_n\to a\), et la continuité en \(a\) donne \(f(x_n)-f(y_n)\to0\) : contradiction.</x-dem>
<x-thm k="Équivalence des normes en dimension finie">Sur un espace de dimension finie, toutes les normes sont équivalentes.</x-thm>
<x-dem>Fixons une base et \(\|\cdot\|_\infty\) associée. Toute norme \(N\) vérifie \(N(x)\le\big(\sum N(e_i)\big)\|x\|_\infty\), donc est continue pour \(\|\cdot\|_\infty\). Sur la sphère unité de \(\|\cdot\|_\infty\), compacte, \(N\) atteint un minimum \(m\gt0\) (elle ne s'y annule pas). Par homogénéité, \(N(x)\ge m\|x\|_\infty\).</x-dem>`],
['Connexité par arcs',R`
<x-def k="Définition">\(A\) est connexe par arcs si deux points quelconques de \(A\) sont reliés par un chemin continu \(\gamma:[0,1]\to A\). Une partie convexe, ou étoilée, est connexe par arcs. Les connexes par arcs de \(\mathbb R\) sont les intervalles.</x-def>
<x-thm k="Théorème des valeurs intermédiaires généralisé">L'image d'une partie connexe par arcs par une fonction continue est connexe par arcs. En particulier une fonction continue réelle sur un connexe par arcs qui prend deux valeurs prend toutes les valeurs intermédiaires.</x-thm>
<x-met>Pour montrer qu'une partie n'est pas connexe par arcs, trouver une fonction continue qui n'y prend que deux valeurs, ou qui y prend des valeurs de signes opposés sans s'annuler. Exemple : \(\det\) sur \(GL_n(\mathbb R)\), qui ne s'annule pas mais prend les signes \(+\) et \(-\). En revanche \(GL_n(\mathbb C)\) est connexe par arcs.</x-met>`],
['Applications linéaires continues',R`
<x-thm k="Théorème">Pour \(u\in\mathcal L(E,F)\), il y a équivalence entre : \(u\) est continue ; \(u\) est continue en 0 ; il existe \(C\) tel que \(\|u(x)\|\le C\|x\|\) pour tout \(x\) ; \(u\) est lipschitzienne.</x-thm>
<x-def k="Norme subordonnée">Pour \(u\) continue, \(|\!|\!|u|\!|\!|=\sup_{x\ne0}\frac{\|u(x)\|}{\|x\|}\). C'est une norme sur l'espace des applications linéaires continues, sous-multiplicative : \[|\!|\!|v\circ u|\!|\!|\le|\!|\!|v|\!|\!|\,|\!|\!|u|\!|\!|.\]</x-def>
<x-thm k="Dimension finie">Si \(E\) est de dimension finie, toute application linéaire, et plus généralement toute application multilinéaire, de \(E\) (ou d'un produit de tels espaces) est continue. Les fonctions polynomiales en les coordonnées sont continues (déterminant, produit matriciel, comatrice).</x-thm>
<x-met>En dimension infinie, la dérivation \(D:P\mapsto P'\) sur \((\mathbb R[X],\|\cdot\|_\infty\text{ sur }[0,1])\) n'est pas continue : \(\|X^n\|=1\) mais \(\|D(X^n)\|=n\).</x-met>`],
['Approximation uniforme',R`
<x-thm k="Théorème (fonctions en escalier)">Toute fonction continue par morceaux sur un segment est limite uniforme de fonctions en escalier.</x-thm>
<x-thm k="Théorème de Weierstrass">Toute fonction continue sur un segment \([a,b]\) est limite uniforme d'une suite de polynômes.</x-thm>
<x-met>Application classique : si \(f\) est continue sur \([0,1]\) et \(\int_0^1f(t)t^n\,dt=0\) pour tout \(n\), alors \(f=0\). En effet \(\int fP=0\) pour tout polynôme \(P\) ; avec \(P_k\to f\) uniformément, \(\int f^2=\lim\int fP_k=0\).</x-met>`]],
exos:[
{t:'Une partie fermée',s:1,e:R`Montrer que l'ensemble des matrices de \(\mathcal M_n(\mathbb R)\) de trace nulle est fermé, et que \(\mathcal S_n^+(\mathbb R)\) est fermé.`,h:R`Images réciproques par des applications continues.`,c:R`Le premier est \(\operatorname{tr}^{-1}(\{0\})\), avec \(\operatorname{tr}\) linéaire en dimension finie, donc continue. Le second est \(\mathcal S_n(\mathbb R)\cap\bigcap_X\{S:X^TSX\ge0\}\), intersection de fermés (chaque \(S\mapsto X^TSX\) est linéaire continue).`},
{t:'Densité des matrices diagonalisables',s:2,e:R`Montrer que les matrices diagonalisables sont denses dans \(\mathcal M_n(\mathbb C)\).`,h:R`Trigonaliser, puis perturber la diagonale pour rendre les valeurs propres distinctes.`,c:R`Écrivons \(A=PTP^{-1}\) avec \(T\) triangulaire de diagonale \((\lambda_i)\). Soit \(D_k=\operatorname{diag}(\frac1k,\frac2k,\dots,\frac nk)\). Pour \(k\) assez grand, les \(\lambda_i+\frac ik\) sont deux à deux distincts (il n'y a qu'un nombre fini de \(k\) où deux d'entre eux coïncident). Alors \(A_k=P(T+D_k)P^{-1}\) a \(n\) valeurs propres distinctes, est diagonalisable, et tend vers \(A\).`},
{t:'Une distance atteinte',s:2,e:R`Soit \(F\) une partie fermée non vide de \(\mathbb R^n\) et \(a\in\mathbb R^n\). Montrer qu'il existe \(b\in F\) tel que \(\|a-b\|=d(a,F)\).`,h:R`Se ramener à un compact.`,c:R`Soit \(b_0\in F\) et \(r=\|a-b_0\|\). L'ensemble \(K=F\cap B_f(a,r)\) est fermé et borné en dimension finie, donc compact, et non vide. \(d(a,F)=\inf_{x\in K}\|a-x\|\) (les points de \(F\) hors de \(K\) sont plus loin que \(b_0\)). La fonction continue \(x\mapsto\|a-x\|\) atteint son minimum sur \(K\).`},
{t:'GLₙ(ℝ) n\'est pas connexe par arcs',s:3,e:R`Montrer que \(GL_n(\mathbb R)\) n'est pas connexe par arcs, et que \(GL_n^+(\mathbb R)=\{\det\gt0\}\) l'est pour \(n=2\).`,h:R`Pour la seconde partie, utiliser la décomposition \(A=QR\) (Gram-Schmidt) avec \(Q\in SO_2\) et \(R\) triangulaire à diagonale positive.`,c:R`\(\det\) est continue, ne s'annule pas sur \(GL_n(\mathbb R)\) et y prend les valeurs 1 et \(-1\) : par le théorème des valeurs intermédiaires, aucun chemin ne relie \(I_n\) à \(\operatorname{diag}(-1,1,\dots,1)\). Pour \(n=2\) et \(\det A\gt0\), Gram-Schmidt donne \(A=QR\) avec \(R\) triangulaire supérieure à diagonale \(\gt0\) et \(Q\) orthogonale, de déterminant \(\gt0\), donc \(Q=R_\theta\). Le chemin \(t\mapsto R_{t\theta}\big((1-t)I+tR\big)\) reste inversible (produit d'une rotation et d'une triangulaire à diagonale \(\gt0\)) et relie \(I\) à \(A\).`}]});

setSections('series',{titre:'Séries numériques et familles sommables'},[
['Séries à termes positifs',R`
<x-thm k="Théorème">Une série à termes positifs converge si et seulement si ses sommes partielles sont majorées.</x-thm>
<x-thm k="Comparaison">Soient \(u_n,v_n\ge0\). Si \(u_n\le v_n\) (ou \(u_n=O(v_n)\)) et \(\sum v_n\) converge, alors \(\sum u_n\) converge. Si \(u_n\sim v_n\), les deux séries sont de même nature.</x-thm>
<p>Séries de référence : \(\sum\frac1{n^\alpha}\) converge si et seulement si \(\alpha\gt1\) ; \(\sum q^n\) si et seulement si \(|q|\lt1\) ; séries de Bertrand \(\sum\frac1{n^\alpha\ln^\beta n}\) : convergence si \(\alpha\gt1\), ou \(\alpha=1\) et \(\beta\gt1\).</p>
<x-thm k="Règle de d'Alembert">Si \(u_n\gt0\) et \(\frac{u_{n+1}}{u_n}\to\ell\) : convergence si \(\ell\lt1\), divergence grossière si \(\ell\gt1\), aucune conclusion si \(\ell=1\).</x-thm>
<x-met>Règle « \(n^\alpha u_n\) » : si \(n^\alpha u_n\to0\) avec \(\alpha\gt1\), alors \(u_n=O(\frac1{n^\alpha})\) et la série converge. Exemple : \(\sum e^{-\sqrt n}\).</x-met>`],
['Comparaison série-intégrale',R`
<x-thm k="Théorème">Si \(f\) est continue, positive et décroissante sur \([n_0,+\infty[\), alors pour \(k\ge n_0+1\) : \(\int_k^{k+1}f\le f(k)\le\int_{k-1}^kf\). La série \(\sum f(n)\) et l'intégrale \(\int^{+\infty}f\) sont de même nature, et la suite \(\sum_{k=n_0}^nf(k)-\int_{n_0}^nf\) converge.</x-thm>
<x-met>On obtient des encadrements de sommes partielles ou de restes. Exemples : \(\sum_{k=1}^n\frac1k=\ln n+\gamma+o(1)\) ; pour \(\alpha\gt1\), \(\sum_{k\gt n}\frac1{k^\alpha}\sim\frac1{(\alpha-1)n^{\alpha-1}}\).</x-met>`],
['Séries absolument convergentes et semi-convergence',R`
<x-thm k="Théorème">Une série absolument convergente de réels ou de complexes converge, et \(\big|\sum u_n\big|\le\sum|u_n|\).</x-thm>
<x-thm k="Critère spécial des séries alternées">Si \((a_n)\) est décroissante de limite nulle, \(\sum(-1)^na_n\) converge. Son reste \(R_n=\sum_{k\gt n}(-1)^ka_k\) est du signe de \((-1)^{n+1}\) et \(|R_n|\le a_{n+1}\).</x-thm>
<x-dem>Les suites \(S_{2n}\) et \(S_{2n+1}\) sont adjacentes : \(S_{2n+2}-S_{2n}=a_{2n+2}-a_{2n+1}\le0\), \(S_{2n+3}-S_{2n+1}=a_{2n+2}-a_{2n+3}\ge0\), et \(S_{2n+1}-S_{2n}=-a_{2n+1}\to0\). La limite est encadrée par deux sommes partielles consécutives, d'où la majoration du reste.</x-dem>
<x-met>Quand le critère ne s'applique pas directement (\(\sum\frac{(-1)^n}{\sqrt n+(-1)^n}\)), on fait un développement asymptotique : \(\frac{(-1)^n}{\sqrt n}-\frac1n+O(\frac1{n^{3/2}})\). Somme d'une série convergente, d'une divergente et d'une absolument convergente : la série diverge. Les équivalents ne conservent pas la nature des séries de signe non constant.</x-met>
<p>Transformation d'Abel : \(\sum_{k=0}^na_kb_k=A_nb_n-\sum_{k=0}^{n-1}A_k(b_{k+1}-b_k)\) avec \(A_n=\sum_{k\le n}a_k\). Elle prouve la convergence de \(\sum\frac{\cos(n\theta)}n\) pour \(\theta\notin2\pi\mathbb Z\).</p>`],
['Sommation des relations de comparaison',R`
<x-thm k="Cas convergent">Si \(v_n\ge0\), \(\sum v_n\) converge et \(u_n=o(v_n)\) (resp. \(O\), \(\sim\)), alors \(\sum_{k\gt n}u_k=o\big(\sum_{k\gt n}v_k\big)\) (resp. \(O\), \(\sim\)) : on compare les restes.</x-thm>
<x-thm k="Cas divergent">Si \(v_n\ge0\), \(\sum v_n\) diverge et \(u_n=o(v_n)\) (resp. \(O\), \(\sim\)), alors \(\sum_{k\le n}u_k=o\big(\sum_{k\le n}v_k\big)\) (resp. \(O\), \(\sim\)) : on compare les sommes partielles.</x-thm>
<p>Le théorème de Cesàro en est un cas particulier : si \(u_n\to\ell\), alors \(\frac1n\sum_{k=1}^nu_k\to\ell\).</p>`],
['Suites récurrentes et séries',R`
<x-met>Lien suite-série : \((u_n)\) converge si et seulement si \(\sum(u_{n+1}-u_n)\) converge. On l'utilise pour prouver l'existence de \(\gamma\) ou de la constante de Stirling.</x-met>
<x-met>Étude asymptotique de \(u_{n+1}=f(u_n)\) quand \(u_n\to0\) avec \(f(x)=x-ax^p+o(x^p)\) : chercher \(\beta\) tel que \(u_{n+1}^\beta-u_n^\beta\) ait une limite non nulle \(c\) (ici \(\beta=1-p\)). Cesàro donne alors \(u_n^\beta\sim cn\). Exemple : \(u_{n+1}=\sin u_n\) donne \(u_n\sim\sqrt{3/n}\).</x-met>
<x-thm k="Point fixe attractif">Si \(f\) est de classe \(\mathcal C^1\) près d'un point fixe \(\ell\) avec \(|f'(\ell)|\lt1\), toute suite \(u_{n+1}=f(u_n)\) partant assez près de \(\ell\) converge vers \(\ell\), géométriquement. Si \(|f'(\ell)|\gt1\), aucune suite non stationnaire ne converge vers \(\ell\).</x-thm>`],
['Produit de Cauchy et familles sommables',R`
<x-thm k="Produit de Cauchy">Si \(\sum a_n\) et \(\sum b_n\) convergent absolument, \(c_n=\sum_{k=0}^na_kb_{n-k}\) définit une série absolument convergente, de somme \(\big(\sum a_n\big)\big(\sum b_n\big)\).</x-thm>
<p>Plus généralement, une famille \((a_i)_{i\in I}\) indexée par un ensemble dénombrable est sommable si \(\sum|a_i|\lt\infty\) ; sa somme ne dépend alors pas de l'ordre et se calcule par paquets (voir le chapitre « Dénombrabilité et familles sommables »). Une série seulement semi-convergente peut, réordonnée, converger vers n'importe quel réel (théorème de Riemann).</p>`]]);

setSections('series-fonctions',{},[
['Convergence simple et uniforme',R`
<x-def k="Définitions">\((f_n)\) converge simplement vers \(f\) sur \(A\) si \(f_n(x)\to f(x)\) pour chaque \(x\in A\). Elle converge uniformément si \(\|f_n-f\|_{\infty,A}=\sup_{x\in A}|f_n(x)-f(x)|\to0\).</x-def>
<p>La convergence uniforme entraîne la convergence simple. Pour l'établir : majorer \(|f_n(x)-f(x)|\) par un \(\alpha_n\to0\) indépendant de \(x\), ou étudier les variations de \(f_n-f\). Pour la nier : trouver \(x_n\in A\) avec \(|f_n(x_n)-f(x_n)|\not\to0\).</p>
<x-def k="Convergence uniforme locale">\((f_n)\) converge uniformément sur tout segment de \(I\) : c'est souvent tout ce qui est disponible, et c'est suffisant pour la continuité et la dérivation sur \(I\).</x-def>
<x-thm k="Critère de Cauchy uniforme">\((f_n)\) converge uniformément sur \(A\) si et seulement si \(\forall\varepsilon,\exists N,\forall p,q\ge N,\ \|f_p-f_q\|_\infty\le\varepsilon\).</x-thm>`],
['Régularité de la limite',R`
<x-thm k="Continuité">Si les \(f_n\) sont continues en \(a\) et convergent uniformément vers \(f\) sur un voisinage de \(a\), alors \(f\) est continue en \(a\). Une limite uniforme (ou uniforme sur tout segment) de fonctions continues est continue.</x-thm>
<x-dem>\(|f(x)-f(a)|\le|f(x)-f_n(x)|+|f_n(x)-f_n(a)|+|f_n(a)-f(a)|\). On fixe \(n\) tel que \(\|f-f_n\|_\infty\le\varepsilon\), puis \(\eta\) donné par la continuité de \(f_n\) : le tout est \(\le3\varepsilon\).</x-dem>
<x-thm k="Double limite">Si \(f_n\to f\) uniformément sur \(A\) et si \(f_n(x)\to\ell_n\) quand \(x\to a\), alors \((\ell_n)\) converge vers un \(\ell\) et \(f(x)\to\ell\) : \(\lim_n\lim_xf_n(x)=\lim_x\lim_nf_n(x)\).</x-thm>
<x-thm k="Intégration sur un segment">Si \(f_n\to f\) uniformément sur \([a,b]\), les \(f_n\) étant continues, alors \(\int_a^bf_n\to\int_a^bf\).</x-thm>
<x-thm k="Dérivation">Si les \(f_n\) sont de classe \(\mathcal C^1\) sur \(I\), si \((f_n)\) converge simplement vers \(f\) et si \((f_n')\) converge uniformément sur tout segment vers \(g\), alors \(f\) est de classe \(\mathcal C^1\) et \(f'=g\). Généralisation à \(\mathcal C^k\) : convergence simple des \(f_n^{(j)}\) pour \(j\lt k\) et uniforme locale de \(f_n^{(k)}\).</x-thm>`],
['Séries de fonctions',R`
<x-def k="Modes de convergence">\(\sum f_n\) converge simplement, uniformément, ou normalement sur \(A\). La convergence normale signifie que \(\sum\|f_n\|_{\infty,A}\) converge.</x-def>
<x-thm k="Hiérarchie">Normale ⇒ uniforme ⇒ simple. Pour la convergence uniforme d'une série qui converge simplement, il faut et il suffit que le reste \(R_n=\sum_{k\gt n}f_k\) tende uniformément vers 0.</x-thm>
<x-met>Ordre d'attaque : 1) convergence normale, en majorant \(|f_n(x)|\le\alpha_n\) indépendamment de \(x\) ; 2) si la série est alternée en chaque \(x\), majorer le reste par \(|f_{n+1}(x)|\) (critère spécial) pour obtenir la convergence uniforme ; 3) sinon, revenir au reste.</x-met>
<p>Les théorèmes de régularité se transposent aux sommes : continuité par convergence uniforme locale, dérivation terme à terme si \(\sum f_n'\) converge uniformément localement, intégration terme à terme sur un segment si la convergence est uniforme, double limite terme à terme.</p>`],
['Études asymptotiques',R`
<x-met>Pour un équivalent de \(S(x)=\sum f_n(x)\) en un bord, deux voies : 1) comparer à une intégrale quand \(n\mapsto f_n(x)\) est monotone ; par exemple \(\sum_{n\ge1}\frac1{n^2+x^2}\sim\frac\pi{2x}\) en \(+\infty\) ; 2) isoler un terme dominant et montrer que le reste est négligeable : \(\zeta(x)-1\sim2^{-x}\) en \(+\infty\).</x-met>
<x-thm k="Exemple : la fonction zêta">\(\zeta(x)=\sum_{n\ge1}n^{-x}\) est de classe \(\mathcal C^\infty\) sur \(]1,+\infty[\), décroissante, convexe, avec \(\zeta(x)\to1\) en \(+\infty\) et \(\zeta(x)\sim\frac1{x-1}\) en \(1^+\).</x-thm>
<x-dem>Convergence normale de chaque série dérivée \(\sum\frac{(-\ln n)^k}{n^x}\) sur \([a,+\infty[\), \(a\gt1\). En \(1^+\), la comparaison série-intégrale donne \(\int_1^{+\infty}\frac{dt}{t^x}\le\zeta(x)\le1+\int_1^{+\infty}\frac{dt}{t^x}\), soit \(\frac1{x-1}\le\zeta(x)\le1+\frac1{x-1}\).</x-dem>`]]);

setSections('series-entieres',{},[
['Rayon de convergence',R`
<x-thm k="Lemme d'Abel">Si \((a_nz_0^n)\) est bornée, alors \(\sum a_nz^n\) converge absolument pour \(|z|\lt|z_0|\).</x-thm>
<x-dem>Si \(|a_nz_0^n|\le M\), alors \(|a_nz^n|\le M\big|\frac z{z_0}\big|^n\), terme d'une série géométrique convergente.</x-dem>
<x-def k="Rayon de convergence">\(R=\sup\{r\ge0:(a_nr^n)\text{ bornée}\}\in[0,+\infty]\). La série converge absolument pour \(|z|\lt R\) et diverge grossièrement pour \(|z|\gt R\). Sur le cercle \(|z|=R\), tout peut arriver.</x-def>
<x-met>Calcul du rayon : règle de d'Alembert appliquée à \(|a_nz^n|\) ; comparaison (si \(a_n=O(b_n)\), \(R_a\ge R_b\) ; si \(a_n\sim b_n\), \(R_a=R_b\)) ; recherche d'un \(z\) où la série converge mais pas absolument (alors \(|z|=R\)). \(\sum a_nz^n\) et \(\sum na_nz^n\) ont le même rayon.</x-met>
<x-thm k="Opérations">\(\sum(a_n+b_n)z^n\) a un rayon \(\ge\min(R_a,R_b)\), avec égalité si \(R_a\ne R_b\). Le produit de Cauchy \(\sum c_nz^n\) a un rayon \(\ge\min(R_a,R_b)\), et sa somme est le produit des sommes.</x-thm>`],
['Régularité de la somme',R`
<x-thm k="Convergence normale">La série converge normalement sur tout disque fermé \(\bar D(0,r)\) avec \(r\lt R\). Sa somme est donc continue sur le disque ouvert de convergence.</x-thm>
<x-thm k="Dérivation terme à terme">Sur \(]-R,R[\), \(f(x)=\sum a_nx^n\) est de classe \(\mathcal C^\infty\), et ses dérivées s'obtiennent en dérivant terme à terme. En particulier $$a_n=\frac{f^{(n)}(0)}{n!}.$$ Une primitive s'obtient en intégrant terme à terme, avec le même rayon.</x-thm>
<x-thm k="Unicité">Si deux séries entières ont la même somme sur un voisinage de 0, elles ont les mêmes coefficients. Une somme paire n'a que des coefficients d'indice pair.</x-thm>
<x-thm k="Théorème d'Abel radial">Si \(\sum a_nR^n\) converge, alors \(\sum a_nx^n\to\sum a_nR^n\) quand \(x\to R^-\).</x-thm>
<x-met>Ce théorème donne \(\ln2=\sum_{n\ge1}\frac{(-1)^{n-1}}n\) et \(\frac\pi4=\sum_{n\ge0}\frac{(-1)^n}{2n+1}\). Attention, la réciproque est fausse : \(\sum(-1)^nx^n\to\frac12\) en \(1^-\) alors que \(\sum(-1)^n\) diverge.</x-met>`],
['Développements en série entière',R`
<x-def k="Définition">\(f\) est développable en série entière (DSE) sur \(]-r,r[\) s'il existe une série entière de rayon \(\ge r\) dont la somme vaut \(f\) sur cet intervalle. Elle est alors \(\mathcal C^\infty\) et la série est sa série de Taylor.</x-def>
<p>Une fonction \(\mathcal C^\infty\) n'est pas toujours DSE : \(f(x)=e^{-1/x^2}\), \(f(0)=0\), a toutes ses dérivées nulles en 0 mais n'est pas nulle.</p>
<x-thm k="Développements usuels">$$e^x=\sum_{n\ge0}\frac{x^n}{n!},\quad\cos x=\sum_{n\ge0}\frac{(-1)^nx^{2n}}{(2n)!},\quad\sin x=\sum_{n\ge0}\frac{(-1)^nx^{2n+1}}{(2n+1)!}\quad(R=+\infty)$$ $$\frac1{1-x}=\sum_{n\ge0}x^n,\quad\ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n-1}}nx^n,\quad\arctan x=\sum_{n\ge0}\frac{(-1)^n}{2n+1}x^{2n+1}\quad(R=1)$$ $$(1+x)^\alpha=1+\sum_{n\ge1}\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n\quad(R=1\text{ si }\alpha\notin\mathbb N)$$</x-thm>
<x-met>Trois méthodes pour obtenir un DSE : 1) opérations sur les développements connus (somme, produit, dérivation, primitive) ; 2) équation différentielle : chercher une solution DSE, identifier une récurrence sur les coefficients, calculer le rayon, puis invoquer l'unicité du problème de Cauchy ; 3) Taylor avec reste intégral, en montrant que le reste tend vers 0.</x-met>
<x-dem>Pour \((1+x)^\alpha\) : \(f\) est l'unique solution de \((1+x)y'=\alpha y\), \(y(0)=1\). Une série \(\sum a_nx^n\) est solution si et seulement si \((n+1)a_{n+1}=(\alpha-n)a_n\), ce qui donne les coefficients annoncés, de rayon 1 par d'Alembert si \(\alpha\notin\mathbb N\).</x-dem>`],
['Exponentielle complexe et matricielle',R`
<p>Pour \(z\in\mathbb C\), \(e^z=\sum\frac{z^n}{n!}\) (rayon infini). Le produit de Cauchy donne \(e^{z+w}=e^ze^w\), d'où \(e^{x+iy}=e^x(\cos y+i\sin y)\).</p>
<p>Pour une matrice, \(\exp(A)=\sum\frac{A^n}{n!}\) converge dans \(\mathcal M_n(\mathbb K)\). Si \(AB=BA\), \(\exp(A+B)=\exp A\exp B\) ; en particulier \(\exp A\) est inversible d'inverse \(\exp(-A)\). Si \(A=PDP^{-1}\), \(\exp A=P\exp(D)P^{-1}\), avec \(\exp D\) diagonale de coefficients \(e^{d_i}\). On a \(\det\exp A=e^{\operatorname{tr}A}\).</p>`]]);
/* ===================== COURS MP DÉTAILLÉS : ANALYSE 2 ===================== */
setSections('integration',{},[
['Intégrales généralisées',R`
<x-def k="Définition">Soit \(f\) continue par morceaux sur \([a,b[\) (\(b\) fini ou \(+\infty\)). L'intégrale \(\int_a^bf\) converge si \(x\mapsto\int_a^xf\) a une limite finie quand \(x\to b^-\). On définit de même sur \(]a,b]\), et sur \(]a,b[\) en coupant en un point \(c\) : les deux morceaux doivent converger.</x-def>
<x-thm k="Intégrales de référence">\(\int_1^{+\infty}\frac{dt}{t^\alpha}\) converge si et seulement si \(\alpha\gt1\) ; \(\int_0^1\frac{dt}{t^\alpha}\) converge si et seulement si \(\alpha\lt1\) ; \(\int_0^{+\infty}e^{-\lambda t}dt\) converge si et seulement si \(\lambda\gt0\) ; \(\int_0^1\ln t\,dt=-1\).</x-thm>
<x-met>Faux prolongement : si \(f\) a une limite finie en \(b\) fini, l'intégrale converge. C'est le cas de \(\int_0^1\frac{\sin t}t\,dt\).</x-met>`],
['Fonctions positives et intégrabilité',R`
<x-thm k="Théorème de comparaison">Pour \(f,g\) positives sur \([a,b[\) : si \(f\le g\) (ou \(f=O(g)\) au voisinage de \(b\)) et \(\int_a^bg\) converge, alors \(\int_a^bf\) converge. Si \(f\sim g\) en \(b\), les intégrales sont de même nature.</x-thm>
<x-def k="Intégrabilité">\(f\) est intégrable sur \(I\) si \(\int_I|f|\) converge. Une fonction intégrable a une intégrale convergente, et \(\big|\int_If\big|\le\int_I|f|\). L'espace \(L^1(I)\) des fonctions continues intégrables est normé par \(\|f\|_1=\int_I|f|\).</x-def>
<x-met>Bilan pour étudier \(\int_If\) : 1) repérer les bornes problématiques et couper ; 2) en chaque borne, chercher un équivalent ou une domination par une fonction de référence (souvent \(t^\alpha|f(t)|\to0\)) ; 3) si \(f\) change de signe sans être intégrable, intégrer par parties pour faire apparaître une fonction intégrable (\(\int_1^{+\infty}\frac{\sin t}t\,dt\)).</x-met>
<x-thm k="Intégration des relations de comparaison">Si \(g\ge0\) est intégrable sur \([a,b[\) et \(f=o(g)\) en \(b\), alors \(\int_x^bf=o\big(\int_x^bg\big)\). Si \(g\) n'est pas intégrable, \(\int_a^xf=o\big(\int_a^xg\big)\). Idem avec \(O\) et \(\sim\).</x-thm>`],
['Changement de variable et intégration par parties',R`
<x-thm k="Changement de variable">Si \(\varphi:]\alpha,\beta[\to]a,b[\) est une bijection de classe \(\mathcal C^1\) strictement croissante, alors \(\int_a^bf(x)\,dx\) et \(\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,dt\) sont de même nature et égales en cas de convergence.</x-thm>
<x-thm k="Intégration par parties">Si \(u\) et \(v\) sont \(\mathcal C^1\) sur \(]a,b[\) et si \(uv\) a des limites finies en \(a\) et \(b\), alors \(\int_a^bu'v\) et \(\int_a^buv'\) sont de même nature, et \(\int_a^bu'v=[uv]_a^b-\int_a^buv'\).</x-thm>
<x-met>Toujours vérifier l'existence du crochet avant d'écrire une intégration par parties généralisée. En cas de doute, travailler sur un segment \([x,y]\) puis passer à la limite.</x-met>`],
['Suites et séries d\'intégrales',R`
<x-thm k="Théorème de convergence dominée">Soit \((f_n)\) une suite de fonctions continues par morceaux sur \(I\), convergeant simplement vers \(f\) continue par morceaux. S'il existe \(\varphi\) intégrable sur \(I\) avec \(|f_n|\le\varphi\) pour tout \(n\) (hypothèse de domination), alors les \(f_n\) et \(f\) sont intégrables et $$\int_If_n\xrightarrow[n\to\infty]{}\int_If.$$</x-thm>
<x-met>Exemple : \(\int_0^n\big(1-\frac tn\big)^ne^{t/2}\,dt\). On pose \(f_n(t)=\big(1-\frac tn\big)^ne^{t/2}\mathbf 1_{[0,n]}(t)\to e^{-t/2}\), et \(\ln(1-u)\le-u\) donne \(0\le f_n(t)\le e^{-t/2}\), intégrable. La limite est \(\int_0^{+\infty}e^{-t/2}dt=2\).</x-met>
<x-thm k="Intégration terme à terme">Si les \(f_n\) sont intégrables sur \(I\), si \(\sum f_n\) converge simplement vers \(f\) continue par morceaux et si \(\sum\int_I|f_n|\) converge, alors \(f\) est intégrable et \(\int_If=\sum\int_If_n\).</x-thm>
<x-met>Exemple : \(\int_0^1\frac{\ln t}{1-t}\,dt=-\sum_{n\ge0}\int_0^1t^n|\ln t|\,dt=-\sum_{n\ge1}\frac1{n^2}=-\frac{\pi^2}6\), car \(\int_0^1t^n|\ln t|\,dt=\frac1{(n+1)^2}\). Si l'hypothèse \(\sum\int|f_n|\lt\infty\) échoue, revenir aux sommes partielles et à la convergence dominée.</x-met>`]]);

setSections('integrales-parametre',{},[
['Continuité',R`
<x-thm k="Théorème de continuité">Soit \(f:A\times I\to\mathbb K\), \(A\) partie d'un espace normé. On suppose : pour tout \(t\), \(x\mapsto f(x,t)\) est continue ; pour tout \(x\), \(t\mapsto f(x,t)\) est continue par morceaux ; et il existe \(\varphi\) intégrable avec \(|f(x,t)|\le\varphi(t)\) pour tous \(x,t\). Alors \(F(x)=\int_If(x,t)\,dt\) est définie et continue sur \(A\).</x-thm>
<p>La domination peut n'être que locale : il suffit qu'elle ait lieu pour \(x\) dans chaque compact (ou chaque segment) de \(A\), avec une fonction \(\varphi_K\) qui dépend du compact.</p>
<x-thm k="Limite">Si de plus \(f(x,t)\to\ell(t)\) quand \(x\to a\) (avec domination au voisinage de \(a\)), alors \(F(x)\to\int_I\ell\). C'est la convergence dominée « à paramètre continu ».</x-thm>`],
['Dérivation',R`
<x-thm k="Théorème de Leibniz">Soit \(f:J\times I\to\mathbb K\), \(J\) intervalle. On suppose que \(t\mapsto f(x,t)\) est intégrable pour tout \(x\), que \(\frac{\partial f}{\partial x}\) existe, est continue en \(x\) et continue par morceaux en \(t\), et qu'elle est dominée sur tout segment \(K\subset J\) : \(\big|\frac{\partial f}{\partial x}(x,t)\big|\le\varphi_K(t)\) intégrable. Alors \(F\) est de classe \(\mathcal C^1\) sur \(J\) et \(F'(x)=\int_I\frac{\partial f}{\partial x}(x,t)\,dt\).</x-thm>
<p>Version \(\mathcal C^k\) : domination locale de la dérivée \(k\)-ième, et intégrabilité des dérivées d'ordre \(\lt k\).</p>
<x-met>Calcul d'une intégrale par dérivation : \(F(x)=\int_0^{+\infty}\frac{e^{-xt}\sin t}t\,dt\) pour \(x\gt0\). On trouve \(F'(x)=-\int_0^{+\infty}e^{-xt}\sin t\,dt=-\frac1{1+x^2}\), et \(F(x)\to0\) en \(+\infty\), d'où \(F(x)=\frac\pi2-\arctan x\).</x-met>`],
['La fonction Gamma',R`
<x-def k="Définition">Pour \(x\gt0\), \(\Gamma(x)=\int_0^{+\infty}t^{x-1}e^{-t}\,dt\). L'intégrale converge : en 0, \(t^{x-1}e^{-t}\sim t^{x-1}\) avec \(x-1\gt-1\) ; en \(+\infty\), \(t^{x-1}e^{-t}=o(\frac1{t^2})\).</x-def>
<x-thm k="Propriétés">\(\Gamma(x+1)=x\Gamma(x)\), \(\Gamma(n+1)=n!\), \(\Gamma(\frac12)=\sqrt\pi\). \(\Gamma\) est de classe \(\mathcal C^\infty\) sur \(\mathbb R_+^*\), avec \(\Gamma^{(k)}(x)=\int_0^{+\infty}(\ln t)^kt^{x-1}e^{-t}\,dt\), et elle est convexe. \(\Gamma(x)\sim\frac1x\) en \(0^+\).</x-thm>
<x-dem>Pour la classe \(\mathcal C^\infty\), sur \([a,b]\subset\mathbb R_+^*\) : \(|(\ln t)^kt^{x-1}e^{-t}|\le|\ln t|^k(t^{a-1}+t^{b-1})e^{-t}\), intégrable. La convexité vient de \(\Gamma''\ge0\). Enfin \(\Gamma(x)=\frac{\Gamma(x+1)}x\) et \(\Gamma(x+1)\to\Gamma(1)=1\).</x-dem>`],
['Méthodes classiques',R`
<x-met>Obtenir une équation différentielle vérifiée par \(F\), puis la résoudre : \(F(x)=\int_0^{+\infty}e^{-t^2}\cos(xt)\,dt\) vérifie \(F'(x)=-\frac x2F(x)\) (intégration par parties), d'où \(F(x)=\frac{\sqrt\pi}2e^{-x^2/4}\).</x-met>
<x-met>Équivalent de \(F\) en une borne : changement de variable pour faire sortir la dépendance en \(x\), puis convergence dominée. Exemple : \(\int_0^{+\infty}\frac{e^{-xt}}{1+t}\,dt=\frac1x\int_0^{+\infty}\frac{e^{-u}}{1+u/x}\,du\sim\frac1x\) en \(+\infty\).</x-met>
<x-met>Transformée de Laplace : pour \(f\) continue bornée sur \(\mathbb R_+\), \(\mathcal Lf(x)=\int_0^{+\infty}f(t)e^{-xt}\,dt\) est \(\mathcal C^\infty\) sur \(\mathbb R_+^*\) et \(x\mathcal Lf(x)\to f(0)\) en \(+\infty\).</x-met>`]]);

setSections('equations-differentielles',{},[
['Cadre et théorème de Cauchy',R`
<x-def k="Équation linéaire d'ordre 1">On considère \(X'(t)=A(t)X(t)+B(t)\) avec \(A:I\to\mathcal M_n(\mathbb K)\) et \(B:I\to\mathbb K^n\) continues, ou plus abstraitement \(x'=a(t)(x)+b(t)\) avec \(a(t)\in\mathcal L(E)\).</x-def>
<x-thm k="Théorème de Cauchy linéaire">Pour tout \(t_0\in I\) et tout \(X_0\in\mathbb K^n\), il existe une unique solution définie sur tout \(I\) vérifiant \(X(t_0)=X_0\).</x-thm>
<x-thm k="Structure des solutions">L'ensemble \(\mathcal S_0\) des solutions de l'équation homogène est un sous-espace de dimension \(n\) de \(\mathcal C^1(I,\mathbb K^n)\), et \(X\mapsto X(t_0)\) en est un isomorphisme sur \(\mathbb K^n\). Les solutions de l'équation complète forment l'espace affine \(X_p+\mathcal S_0\).</x-thm>
<x-def k="Wronskien">Pour \(n\) solutions \(X_1,\dots,X_n\) du système homogène, \(W(t)=\det(X_1(t),\dots,X_n(t))\) vérifie \(W'=\operatorname{tr}(A)W\). Il est donc nul partout ou nulle part ; dans le second cas, \((X_1,\dots,X_n)\) est un système fondamental de solutions.</x-def>`],
['Coefficients constants et exponentielle',R`
<x-thm k="Théorème">Pour \(A\in\mathcal M_n(\mathbb K)\) constante, \(t\mapsto\exp(tA)\) est dérivable de dérivée \(A\exp(tA)=\exp(tA)A\). Les solutions de \(X'=AX\) sont les \(X(t)=\exp\big((t-t_0)A\big)X_0\).</x-thm>
<x-met>En pratique : si \(A=PDP^{-1}\) est diagonalisable, on pose \(Y=P^{-1}X\), d'où \(y_i'=\lambda_iy_i\), \(y_i=c_ie^{\lambda_it}\), puis \(X=PY\). Si \(A\) est seulement trigonalisable, \(Y'=TY\) se résout en remontant de la dernière équation à la première.</x-met>
<x-thm k="Variation de la constante">Une solution de \(X'=AX+B(t)\) est \(X(t)=\exp(tA)\Big(X_0+\int_{t_0}^t\exp(-sA)B(s)\,ds\Big)\) (à \(t_0=0\)). Pour \(A(t)\) variable, on cherche \(X=\sum c_i(t)X_i\) avec \((X_i)\) système fondamental, ce qui donne \(\sum c_i'X_i=B\).</x-thm>`],
['Équations scalaires d\'ordre 2',R`
<p>L'équation \(y''+a(t)y'+b(t)y=c(t)\) se ramène au système d'ordre 1 sur \(Y=(y,y')\). Le problème de Cauchy \((y(t_0),y'(t_0))\) a une unique solution, et les solutions homogènes forment un plan.</p>
<x-thm k="Coefficients constants">Pour \(y''+ay'+by=0\), soit \(r^2+ar+b=0\) l'équation caractéristique. Deux racines distinctes \(r_1,r_2\) : \(y=\lambda e^{r_1t}+\mu e^{r_2t}\). Racine double \(r\) : \(y=(\lambda+\mu t)e^{rt}\). Sur \(\mathbb R\) avec racines \(\alpha\pm i\beta\) : \(y=e^{\alpha t}(\lambda\cos\beta t+\mu\sin\beta t)\).</x-thm>
<x-met>Second membre \(P(t)e^{mt}\) : chercher \(Q(t)e^{mt}\) avec \(\deg Q=\deg P\), \(+1\) si \(m\) est racine simple, \(+2\) si racine double.</x-met>
<x-met>Coefficients variables : 1) chercher une solution particulière simple (polynôme, exponentielle, série entière) ; 2) méthode d'abaissement de l'ordre : si \(y_1\) ne s'annule pas, poser \(y=zy_1\), ce qui donne une équation d'ordre 1 en \(z'\) ; 3) le wronskien \(W=y_1y_2'-y_1'y_2\) vérifie \(W'=-aW\), ce qui donne \(\big(\frac{y_2}{y_1}\big)'=\frac W{y_1^2}\).</x-met>`],
['Raccordement et équations non normalisées',R`
<p>Pour \(\alpha(t)y'+\beta(t)y=\gamma(t)\) avec \(\alpha\) qui s'annule, on résout sur chaque intervalle où \(\alpha\ne0\), puis on étudie à quelles conditions une solution sur chaque morceau se prolonge en une fonction dérivable au point de raccord. Le théorème de Cauchy ne s'applique plus en ce point : l'espace des solutions sur \(\mathbb R\) peut être de dimension 0, 1 ou 2 pour une équation d'ordre 1.</p>
<x-met>Exemple : \(ty'-2y=0\). Sur \(\mathbb R_+^*\) et \(\mathbb R_-^*\), \(y=\lambda t^2\) et \(y=\mu t^2\). Toute fonction \(y=\lambda t^2\mathbf 1_{t\gt0}+\mu t^2\mathbf 1_{t\lt0}\) est dérivable en 0 et solution : l'espace des solutions sur \(\mathbb R\) est de dimension 2.</x-met>`]]);

setSections('calcul-differentiel',{},[
['Dérivées partielles et différentielle',R`
<x-def k="Dérivée selon un vecteur">Pour \(f:U\to F\), \(U\) ouvert de \(E\) (dimension finie), la dérivée de \(f\) en \(a\) selon \(v\) est \(D_vf(a)=\lim_{t\to0}\frac{f(a+tv)-f(a)}t\) si elle existe. Les dérivées partielles sont les dérivées selon les vecteurs d'une base.</x-def>
<x-def k="Différentielle">\(f\) est différentiable en \(a\) s'il existe \(\ell\in\mathcal L(E,F)\) telle que \(f(a+h)=f(a)+\ell(h)+o(h)\). On note \(\ell=df(a)\). Alors \(f\) est continue en \(a\), admet des dérivées selon tout vecteur, et \(D_vf(a)=df(a)(v)\).</x-def>
<p>En coordonnées : \(df(a)(h)=\sum_j\frac{\partial f}{\partial x_j}(a)h_j\), et la matrice de \(df(a)\) est la jacobienne \(J_f(a)=\big(\frac{\partial f_i}{\partial x_j}(a)\big)\). L'existence des dérivées partielles ne suffit pas pour la différentiabilité (ni même pour la continuité).</p>
<x-def k="Gradient">Si \(E\) est euclidien et \(f\) à valeurs réelles, le gradient est l'unique vecteur tel que \(df(a)(h)=\langle\nabla f(a),h\rangle\). Il indique la direction de plus forte croissance de \(f\).</x-def>`],
['Règles de calcul et classe C¹',R`
<x-thm k="Règle de la chaîne">Si \(f\) est différentiable en \(a\) et \(g\) en \(f(a)\), \(g\circ f\) est différentiable en \(a\) et \(d(g\circ f)(a)=dg(f(a))\circ df(a)\). Matriciellement \(J_{g\circ f}(a)=J_g(f(a))J_f(a)\).</x-thm>
<x-met>Cas le plus utilisé : pour \(\gamma\) dérivable à valeurs dans \(U\), \(\frac d{dt}f(\gamma(t))=df(\gamma(t))(\gamma'(t))=\sum_j\frac{\partial f}{\partial x_j}(\gamma(t))\gamma_j'(t)\). Passage en polaires : \(\frac{\partial g}{\partial r}=\cos\theta\,\partial_xf+\sin\theta\,\partial_yf\) et \(\frac{\partial g}{\partial\theta}=-r\sin\theta\,\partial_xf+r\cos\theta\,\partial_yf\).</x-met>
<x-thm k="Théorème">\(f\) est de classe \(\mathcal C^1\) sur \(U\) (différentiable, \(df\) continue) si et seulement si ses dérivées partielles existent et sont continues sur \(U\).</x-thm>
<x-thm k="Fonctions constantes">Si \(U\) est connexe par arcs et \(df=0\) sur \(U\), \(f\) est constante.</x-thm>`],
['Dérivées d\'ordre 2',R`
<x-thm k="Théorème de Schwarz">Si \(f\) est de classe \(\mathcal C^2\) sur \(U\), alors \(\frac{\partial^2f}{\partial x_i\partial x_j}=\frac{\partial^2f}{\partial x_j\partial x_i}\).</x-thm>
<x-def k="Hessienne">Pour \(f\) réelle de classe \(\mathcal C^2\), \(H_f(a)=\big(\frac{\partial^2f}{\partial x_i\partial x_j}(a)\big)\) est une matrice symétrique, et la formule de Taylor-Young s'écrit $$f(a+h)=f(a)+\langle\nabla f(a),h\rangle+\frac12h^TH_f(a)h+o(\|h\|^2).$$</x-def>
<x-met>Équations aux dérivées partielles : un changement de variables linéaire bien choisi les ramène à une équation simple. Pour \(\frac{\partial^2f}{\partial t^2}=c^2\frac{\partial^2f}{\partial x^2}\), poser \(u=x+ct\), \(v=x-ct\) : l'équation devient \(\frac{\partial^2g}{\partial u\partial v}=0\), d'où \(f=\varphi(x+ct)+\psi(x-ct)\).</x-met>`],
['Optimisation',R`
<x-thm k="Condition nécessaire d'ordre 1">Si \(f\) différentiable sur un ouvert \(U\) admet un extremum local en \(a\), alors \(df(a)=0\) : \(a\) est un point critique.</x-thm>
<x-thm k="Conditions d'ordre 2">Soit \(a\) un point critique de \(f\) de classe \(\mathcal C^2\). Si \(H_f(a)\in\mathcal S_n^{++}\), \(f\) a un minimum local strict en \(a\) ; si \(H_f(a)\) a une valeur propre strictement négative, ce n'est pas un minimum. Si \(f\) a un minimum local en \(a\), \(H_f(a)\) est positive. En dimension 2, avec \(r,s,t\) les dérivées secondes : \(rt-s^2\gt0\) et \(r\gt0\) donne un minimum, \(rt-s^2\lt0\) un point col.</x-thm>
<x-met>Extremum global sur un compact \(K\) : il existe (bornes atteintes). On cherche les points critiques à l'intérieur, puis on étudie \(f\) sur le bord, souvent paramétré. On compare toutes les valeurs obtenues.</x-met>
<x-thm k="Optimisation sous contrainte">Soit \(X=g^{-1}(\{0\})\) avec \(g\) de classe \(\mathcal C^1\) et \(dg(a)\ne0\). Si \(f|_X\) a un extremum local en \(a\), alors \(\nabla f(a)\) est colinéaire à \(\nabla g(a)\) : il existe \(\lambda\) avec \(\nabla f(a)=\lambda\nabla g(a)\) (multiplicateur de Lagrange).</x-thm>
<x-dem>Pour toute courbe \(\gamma\) tracée sur \(X\) avec \(\gamma(0)=a\), \(t\mapsto f(\gamma(t))\) a un extremum en 0, donc \(\langle\nabla f(a),\gamma'(0)\rangle=0\). Les vecteurs \(\gamma'(0)\) décrivent l'espace tangent \(\ker dg(a)=\nabla g(a)^\perp\), donc \(\nabla f(a)\in(\nabla g(a)^\perp)^\perp=\mathbb R\nabla g(a)\).</x-dem>`]]);
/* ===================== COURS MP DÉTAILLÉS : PROBABILITÉS ===================== */
newChap({id:'espaces-probabilises',annee:2,fil:['MP','PSI'],titre:'Espaces probabilisés',sous:'MP · PSI · Probabilités',
sections:[
['Tribus et probabilités',R`
<x-def k="Tribu">Une tribu sur \(\Omega\) est une partie \(\mathcal A\subset\mathcal P(\Omega)\) qui contient \(\Omega\), est stable par passage au complémentaire et par réunion dénombrable. Elle est alors stable par intersection dénombrable. Les éléments de \(\mathcal A\) sont les événements.</x-def>
<x-def k="Probabilité">Une probabilité sur \((\Omega,\mathcal A)\) est une application \(P:\mathcal A\to[0,1]\) telle que \(P(\Omega)=1\) et, pour toute suite \((A_n)\) d'événements deux à deux incompatibles, \(P\big(\bigcup A_n\big)=\sum P(A_n)\) (\(\sigma\)-additivité).</x-def>
<p>Conséquences : \(P(\varnothing)=0\), \(P(\bar A)=1-P(A)\), \(A\subset B\Rightarrow P(A)\le P(B)\), \(P(A\cup B)=P(A)+P(B)-P(A\cap B)\), et la formule du crible pour \(n\) événements.</p>
<x-thm k="Univers dénombrable">Si \(\Omega\) est au plus dénombrable et \(\mathcal A=\mathcal P(\Omega)\), une probabilité est entièrement déterminée par les \(p_\omega=P(\{\omega\})\), qui sont positifs de somme 1. Réciproquement, toute telle famille définit une probabilité par \(P(A)=\sum_{\omega\in A}p_\omega\).</x-thm>`],
['Continuité monotone et négligeabilité',R`
<x-thm k="Continuité monotone">Si \((A_n)\) est croissante, \(P\big(\bigcup A_n\big)=\lim P(A_n)\). Si \((A_n)\) est décroissante, \(P\big(\bigcap A_n\big)=\lim P(A_n)\).</x-thm>
<x-dem>Pour une suite croissante, les \(B_n=A_n\setminus A_{n-1}\) sont deux à deux incompatibles, de réunion \(\bigcup A_n\), et \(\sum_{k\le n}P(B_k)=P(A_n)\). Le cas décroissant s'obtient par passage au complémentaire.</x-dem>
<x-thm k="Sous-additivité">\(P\big(\bigcup A_n\big)\le\sum P(A_n)\) pour toute suite d'événements.</x-thm>
<x-met>Pour calculer la probabilité d'un événement « infini » (obtenir pile au moins une fois, ne jamais revenir…), l'écrire comme réunion croissante ou intersection décroissante d'événements « finis » dont la probabilité se calcule, puis passer à la limite. Exemple : la probabilité de n'obtenir que des faces dans une suite infinie de lancers est \(\lim(1/2)^n=0\).</x-met>
<x-def k="Négligeabilité">Un événement est négligeable si sa probabilité est nulle, presque sûr si elle vaut 1. Une réunion dénombrable d'événements négligeables est négligeable ; une intersection dénombrable d'événements presque sûrs est presque sûre.</x-def>`],
['Conditionnement',R`
<x-def k="Probabilité conditionnelle">Si \(P(B)\gt0\), \(P_B(A)=P(A\mid B)=\frac{P(A\cap B)}{P(B)}\). L'application \(P_B\) est une probabilité.</x-def>
<x-thm k="Formule des probabilités composées">Si \(P(A_1\cap\dots\cap A_{n-1})\gt0\) : $$P(A_1\cap\dots\cap A_n)=P(A_1)P(A_2\mid A_1)\cdots P(A_n\mid A_1\cap\dots\cap A_{n-1}).$$</x-thm>
<x-thm k="Formule des probabilités totales">Si \((B_n)\) est un système complet (ou quasi complet) d'événements, \(P(A)=\sum_nP(A\cap B_n)=\sum_nP(A\mid B_n)P(B_n)\), en omettant les termes où \(P(B_n)=0\).</x-thm>
<x-thm k="Formule de Bayes">\(P(B_k\mid A)=\dfrac{P(A\mid B_k)P(B_k)}{\sum_nP(A\mid B_n)P(B_n)}\).</x-thm>
<x-met>Repérer la structure de l'expérience : succession d'étapes ⇒ probabilités composées ; disjonction de cas sur le résultat d'une étape ⇒ probabilités totales ; recherche d'une cause connaissant l'effet ⇒ Bayes.</x-met>`],
['Indépendance',R`
<x-def k="Définition">\(A\) et \(B\) sont indépendants si \(P(A\cap B)=P(A)P(B)\). Une famille \((A_i)\) est mutuellement indépendante si, pour toute sous-famille finie \(J\), \(P\big(\bigcap_{i\in J}A_i\big)=\prod_{i\in J}P(A_i)\).</x-def>
<p>L'indépendance mutuelle entraîne l'indépendance deux à deux, mais pas l'inverse : avec deux lancers de pièce, « 1er pile », « 2e pile » et « les deux lancers sont identiques » sont deux à deux indépendants mais pas mutuellement. Si une famille est indépendante, elle le reste quand on remplace certains événements par leurs complémentaires.</p>
<x-thm k="Lemme de Borel-Cantelli (cas simple)">Si \(\sum P(A_n)\lt\infty\), alors presque sûrement seul un nombre fini des \(A_n\) se réalisent.</x-thm>
<x-dem>L'événement « une infinité des \(A_n\) se réalisent » est \(\bigcap_n\bigcup_{k\ge n}A_k\), intersection décroissante, de probabilité \(\le\lim_n\sum_{k\ge n}P(A_k)=0\).</x-dem>`]],
exos:[
{t:'Au moins un six',s:1,e:R`On lance un dé équilibré indéfiniment. Montrer qu'on obtient presque sûrement au moins un six.`,h:R`Continuité décroissante.`,c:R`Soit \(B_n\) : « pas de six lors des \(n\) premiers lancers ». \((B_n)\) décroît et \(P(B_n)=(5/6)^n\to0\). L'événement « jamais de six » est \(\bigcap B_n\), de probabilité nulle.`},
{t:'Premier pile à un rang pair',s:1,e:R`On lance indéfiniment une pièce qui donne pile avec probabilité \(p\in\,]0,1[\), les lancers étant indépendants. Quelle est la probabilité que le premier pile ait lieu à un rang pair ?`,h:R`Décomposer selon le rang \(2k\) du premier pile, puis utiliser la \(\sigma\)-additivité.`,c:R`Soit \(A_n\) l'événement « le premier pile a lieu au rang \(n\) » : \(P(A_n)=(1-p)^{n-1}p\). Les \(A_{2k}\) sont deux à deux incompatibles, donc par \(\sigma\)-additivité la probabilité cherchée vaut \(\sum_{k\ge1}(1-p)^{2k-1}p=\frac{p(1-p)}{1-(1-p)^2}=\frac{1-p}{2-p}\). Elle est toujours \(\lt\frac12\) : un rang impair est plus probable, puisque le rang 1 passe en premier.`},
{t:'Urne de Pólya',s:2,e:R`Une urne contient une boule blanche et une noire. À chaque tirage, on remet la boule tirée et on en ajoute une de la même couleur. Montrer que la probabilité de tirer une blanche au \(n\)-ième tirage vaut \(\frac12\).`,h:R`Par symétrie, ou en montrant que la loi du nombre de blanches après \(n\) tirages est uniforme.`,c:R`Montrons par récurrence qu'après \(n\) tirages le nombre \(B_n\) de blanches ajoutées est uniforme sur \(\{0,\dots,n\}\). Pour \(n=0\), c'est vrai. Par probabilités totales, \(P(B_{n+1}=k)=P(B_n=k-1)\frac k{n+2}+P(B_n=k)\frac{n+1-k}{n+2}=\frac1{n+1}\cdot\frac{n+1}{n+2}=\frac1{n+2}\). Alors la probabilité de tirer une blanche au tirage \(n+1\) vaut \(\sum_k\frac1{n+1}\frac{k+1}{n+2}=\frac1{(n+1)(n+2)}\cdot\frac{(n+1)(n+2)}2=\frac12\).`},
{t:'Une infinité de piles',s:3,e:R`On lance indéfiniment une pièce telle que la probabilité de pile au \(n\)-ième lancer est \(p_n\), les lancers étant indépendants. Montrer que si \(\sum p_n\lt\infty\), on n'obtient presque sûrement qu'un nombre fini de piles, et que si \(\sum p_n=+\infty\), on en obtient presque sûrement une infinité.`,h:R`Borel-Cantelli pour le premier point ; pour le second, minorer la probabilité de « au moins un pile après le rang \(n\) » avec \(1-x\le e^{-x}\).`,c:R`Premier point : Borel-Cantelli. Second : soit \(C_n\) : « aucun pile entre les rangs \(n\) et \(m\) » ; par indépendance, \(P(C_n)=\prod_{k=n}^m(1-p_k)\le\exp\big(-\sum_{k=n}^mp_k\big)\to0\) quand \(m\to\infty\). Donc « aucun pile après le rang \(n\) » est négligeable pour chaque \(n\), et leur réunion sur \(n\) aussi. Son complémentaire, « une infinité de piles », est presque sûr.`}]});

setSections('probabilites',{titre:'Variables aléatoires discrètes'},[
['Variables aléatoires et lois',R`
<x-def k="Définition">Une variable aléatoire discrète est une application \(X:\Omega\to E\) dont l'image \(X(\Omega)\) est au plus dénombrable et telle que \(\{X=x\}\) est un événement pour tout \(x\). Sa loi est la probabilité \(P_X\) sur \(X(\Omega)\) définie par \(P_X(\{x\})=P(X=x)\).</x-def>
<p>Pour \(f\) quelconque, \(f(X)\) est une variable aléatoire discrète et \(P(f(X)=y)=\sum_{x:f(x)=y}P(X=x)\). Un couple \((X,Y)\) a une loi conjointe ; les lois marginales s'en déduisent par \(P(X=x)=\sum_yP(X=x,Y=y)\), mais la réciproque est fausse en général.</p>
<x-def k="Indépendance">\(X\) et \(Y\) sont indépendantes si \(P(X=x,Y=y)=P(X=x)P(Y=y)\) pour tous \(x,y\). Alors \(f(X)\) et \(g(Y)\) sont indépendantes. Lemme des coalitions : des fonctions de paquets disjoints d'une famille indépendante sont indépendantes.</x-def>`],
['Espérance',R`
<x-def k="Définition">Si \(X\) est à valeurs dans \(\mathbb R_+\cup\{+\infty\}\), \(E(X)=\sum_xxP(X=x)\in[0,+\infty]\). Si \(X\) est réelle ou complexe, \(X\) est d'espérance finie si \(E(|X|)\lt\infty\), et \(E(X)=\sum_xxP(X=x)\), famille sommable.</x-def>
<x-thm k="Formule de transfert">\(f(X)\) est d'espérance finie si et seulement si \((f(x)P(X=x))_x\) est sommable, et alors \(E(f(X))=\sum_xf(x)P(X=x)\).</x-thm>
<p>L'espérance est linéaire, positive, croissante. Si \(X\ge0\) et \(E(X)=0\), alors \(X=0\) presque sûrement. Si \(X\) et \(Y\) sont indépendantes et d'espérance finie, \(E(XY)=E(X)E(Y)\).</p>
<x-thm k="Variables à valeurs dans ℕ">\(E(X)=\sum_{n\ge1}P(X\ge n)\).</x-thm>
<x-dem>\(\sum_{n\ge1}P(X\ge n)=\sum_{n\ge1}\sum_{k\ge n}P(X=k)=\sum_{k\ge1}kP(X=k)\), l'interversion étant licite pour des termes positifs.</x-dem>`],
['Variance et covariance',R`
<x-def k="Définitions">Si \(E(X^2)\lt\infty\), \(X\) admet une variance \(V(X)=E\big((X-E(X))^2\big)=E(X^2)-E(X)^2\), et un écart type \(\sigma(X)=\sqrt{V(X)}\). La covariance est \(\operatorname{Cov}(X,Y)=E\big((X-EX)(Y-EY)\big)=E(XY)-E(X)E(Y)\).</x-def>
<p>\(V(aX+b)=a^2V(X)\). L'inégalité de Cauchy-Schwarz \(E(XY)^2\le E(X^2)E(Y^2)\) donne \(|\operatorname{Cov}(X,Y)|\le\sigma(X)\sigma(Y)\).</p>
<x-thm k="Variance d'une somme">\(V\big(\sum X_i\big)=\sum V(X_i)+2\sum_{i\lt j}\operatorname{Cov}(X_i,X_j)\). Si les \(X_i\) sont deux à deux indépendantes, \(V\big(\sum X_i\big)=\sum V(X_i)\).</x-thm>
<x-met>Variables indicatrices : pour compter un nombre d'événements réalisés, écrire \(N=\sum\mathbf 1_{A_i}\), d'où \(E(N)=\sum P(A_i)\), même sans indépendance. Exemple : le nombre moyen de points fixes d'une permutation aléatoire de \(\{1,\dots,n\}\) vaut \(n\times\frac1n=1\).</x-met>`],
['Lois usuelles',R`
<x-thm k="Lois finies">Bernoulli \(\mathcal B(p)\) : \(E=p\), \(V=p(1-p)\). Binomiale \(\mathcal B(n,p)\) (nombre de succès en \(n\) épreuves indépendantes) : \(P(X=k)=\binom nkp^k(1-p)^{n-k}\), \(E=np\), \(V=np(1-p)\). Uniforme sur \(\{1,\dots,n\}\) : \(E=\frac{n+1}2\), \(V=\frac{n^2-1}{12}\).</x-thm>
<x-thm k="Loi géométrique">\(\mathcal G(p)\), rang du premier succès : \(P(X=k)=p(1-p)^{k-1}\) pour \(k\ge1\), \(E=\frac1p\), \(V=\frac{1-p}{p^2}\). Elle est sans mémoire : \(P(X\gt n+k\mid X\gt n)=P(X\gt k)\), et c'est la seule loi à valeurs dans \(\mathbb N^*\) qui ait cette propriété.</x-thm>
<x-thm k="Loi de Poisson">\(\mathcal P(\lambda)\) : \(P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}\), \(E=V=\lambda\). Si \(X\sim\mathcal P(\lambda)\) et \(Y\sim\mathcal P(\mu)\) sont indépendantes, \(X+Y\sim\mathcal P(\lambda+\mu)\). Approximation : si \(np_n\to\lambda\), \(P(X_n=k)\to e^{-\lambda}\frac{\lambda^k}{k!}\) pour \(X_n\sim\mathcal B(n,p_n)\).</x-thm>`],
['Fonctions génératrices',R`
<x-def k="Définition">Pour \(X\) à valeurs dans \(\mathbb N\), \(G_X(t)=E(t^X)=\sum P(X=n)t^n\). Son rayon est au moins 1, et elle caractérise la loi : \(P(X=n)=\frac{G_X^{(n)}(0)}{n!}\).</x-def>
<x-thm k="Moments">\(X\) est d'espérance finie si et seulement si \(G_X\) est dérivable en 1, et alors \(E(X)=G_X'(1)\). \(X\) admet une variance si et seulement si \(G_X\) est deux fois dérivable en 1, et \(V(X)=G_X''(1)+G_X'(1)-G_X'(1)^2\).</x-thm>
<x-thm k="Sommes indépendantes">Si \(X\) et \(Y\) sont indépendantes, \(G_{X+Y}=G_XG_Y\).</x-thm>
<p>Exemples : \(G=(1-p+pt)^n\) pour \(\mathcal B(n,p)\), \(G=e^{\lambda(t-1)}\) pour \(\mathcal P(\lambda)\), \(G=\frac{pt}{1-(1-p)t}\) pour \(\mathcal G(p)\). On retrouve immédiatement la stabilité des lois binomiales et de Poisson par somme indépendante.</p>`],
['Inégalités et loi des grands nombres',R`
<x-thm k="Inégalité de Markov">Si \(X\ge0\) est d'espérance finie et \(a\gt0\), \(P(X\ge a)\le\frac{E(X)}a\).</x-thm>
<x-dem>\(a\mathbf 1_{X\ge a}\le X\), et on prend l'espérance.</x-dem>
<x-thm k="Inégalité de Bienaymé-Tchebychev">Si \(X\) admet une variance, \(P(|X-E(X)|\ge\varepsilon)\le\frac{V(X)}{\varepsilon^2}\).</x-thm>
<x-thm k="Loi faible des grands nombres">Si \((X_n)\) est une suite de variables deux à deux indépendantes de même loi, admettant une variance, et \(S_n=X_1+\dots+X_n\), alors pour tout \(\varepsilon\gt0\) : $$P\Big(\Big|\frac{S_n}n-E(X_1)\Big|\ge\varepsilon\Big)\le\frac{V(X_1)}{n\varepsilon^2}\xrightarrow[n\to\infty]{}0.$$</x-thm>
<x-met>Application statistique : pour estimer une proportion \(p\) à \(\pm0{,}01\) avec un risque d'au plus 5 %, comme \(V\le\frac14\), il suffit que \(\frac1{4n\times10^{-4}}\le0{,}05\), soit \(n\ge50\,000\). (Le théorème central limite, hors programme, montre qu'environ 10 000 suffisent.)</x-met>`]]);
}
